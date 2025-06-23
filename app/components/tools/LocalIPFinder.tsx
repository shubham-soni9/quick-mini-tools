"use client";

import { useState, useEffect } from 'react';
import ToolFAQ from './ToolFAQ';
import { getToolById } from '../tools-categories';

interface NetworkInfo {
  localIP: string;
  publicIP: string;
  networkType: string;
  connectionSpeed: string;
  isp: string;
  hostname: string;
  networkInterfaces: NetworkInterface[];
}

interface NetworkInterface {
  name: string;
  ip: string;
  type: 'local' | 'public' | 'loopback';
  status: 'active' | 'inactive';
}

interface ConnectionInfo {
  effectiveType: string;
  downlink: number;
  rtt: number;
  saveData: boolean;
}

export default function LocalIPFinder() {
  const [networkInfo, setNetworkInfo] = useState<NetworkInfo | null>(null);
  const [connectionInfo, setConnectionInfo] = useState<ConnectionInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<null | 'local' | 'public' | 'all'>(null);
  const [detectionMethod, setDetectionMethod] = useState<string>('');

  const detectLocalIP = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const networkInterfaces: NetworkInterface[] = [];
      let localIP = 'Unable to detect';
      let publicIP = 'Unknown';
      let detectionMethodUsed = '';

      // Method 1: WebRTC STUN (Most reliable)
      try {
        const RTCPeerConnection = window.RTCPeerConnection || 
          (window as any).webkitRTCPeerConnection || 
          (window as any).mozRTCPeerConnection;

        if (RTCPeerConnection) {
          const pc = new RTCPeerConnection({
            iceServers: [
              { urls: 'stun:stun.l.google.com:19302' },
              { urls: 'stun:stun1.l.google.com:19302' },
              { urls: 'stun:stun2.l.google.com:19302' }
            ]
          });

          pc.createDataChannel('');
          const offer = await pc.createOffer();
          await pc.setLocalDescription(offer);

          const candidates: string[] = [];
          
          pc.onicecandidate = (event) => {
            if (event.candidate) {
              const candidate = event.candidate.candidate;
              candidates.push(candidate);
              
              // Extract IP addresses from candidate
              const ipMatch = candidate.match(/([0-9]{1,3}(\.[0-9]{1,3}){3})/);
              if (ipMatch) {
                const ip = ipMatch[1];
                
                // Check if it's a private IP
                if (isPrivateIP(ip)) {
                  localIP = ip;
                  detectionMethodUsed = 'WebRTC STUN';
                  
                  networkInterfaces.push({
                    name: 'Local Network',
                    ip: ip,
                    type: 'local',
                    status: 'active'
                  });
                } else if (isPublicIP(ip)) {
                  publicIP = ip;
                  networkInterfaces.push({
                    name: 'Public Network',
                    ip: ip,
                    type: 'public',
                    status: 'active'
                  });
                }
              }
            }
          };

          // Wait for candidates to be gathered
          await new Promise(resolve => setTimeout(resolve, 3000));
          pc.close();
        }
      } catch (err) {
        console.log('WebRTC method failed:', err);
      }

      // Method 2: Try to get public IP as fallback
      if (publicIP === 'Unknown') {
        try {
          const response = await fetch('https://api.ipify.org?format=json');
          const data = await response.json();
          publicIP = data.ip;
          detectionMethodUsed += detectionMethodUsed ? ' + Public IP API' : 'Public IP API';
        } catch (err) {
          console.log('Public IP detection failed:', err);
        }
      }

      // Method 3: Network Information API
      let networkType = 'Unknown';
      let connectionSpeed = 'Unknown';
      
      if ('connection' in navigator) {
        const connection = (navigator as any).connection;
        if (connection) {
          networkType = connection.effectiveType || connection.type || 'Unknown';
          connectionSpeed = connection.downlink ? `${connection.downlink} Mbps` : 'Unknown';
          
          setConnectionInfo({
            effectiveType: connection.effectiveType || 'Unknown',
            downlink: connection.downlink || 0,
            rtt: connection.rtt || 0,
            saveData: connection.saveData || false
          });
        }
      }

      // Method 4: Try to get hostname
      let hostname = 'Unknown';
      try {
        hostname = window.location.hostname || 'Unknown';
      } catch (err) {
        console.log('Hostname detection failed:', err);
      }

      // Add loopback interface
      networkInterfaces.push({
        name: 'Loopback',
        ip: '127.0.0.1',
        type: 'loopback',
        status: 'active'
      });

      setNetworkInfo({
        localIP,
        publicIP,
        networkType,
        connectionSpeed,
        isp: 'Unknown', // Would need additional API calls
        hostname,
        networkInterfaces
      });
      
      setDetectionMethod(detectionMethodUsed);
      
    } catch (err) {
      setError('Failed to detect network information');
    } finally {
      setLoading(false);
    }
  };

  const isPrivateIP = (ip: string): boolean => {
    const parts = ip.split('.').map(Number);
    
    // Private IP ranges
    return (
      (parts[0] === 10) ||
      (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) ||
      (parts[0] === 192 && parts[1] === 168) ||
      (parts[0] === 127) // Loopback
    );
  };

  const isPublicIP = (ip: string): boolean => {
    return !isPrivateIP(ip) && ip !== '127.0.0.1';
  };

  const getIPType = (ip: string): string => {
    if (ip === '127.0.0.1') return 'Loopback';
    if (isPrivateIP(ip)) return 'Private';
    if (isPublicIP(ip)) return 'Public';
    return 'Unknown';
  };

  const getIPClass = (ip: string): string => {
    const firstOctet = parseInt(ip.split('.')[0]);
    if (firstOctet >= 1 && firstOctet <= 126) return 'A';
    if (firstOctet >= 128 && firstOctet <= 191) return 'B';
    if (firstOctet >= 192 && firstOctet <= 223) return 'C';
    if (firstOctet >= 224 && firstOctet <= 239) return 'D';
    if (firstOctet >= 240 && firstOctet <= 255) return 'E';
    return 'Unknown';
  };

  useEffect(() => {
    detectLocalIP();
  }, []);

  const copyToClipboard = (content: string, type: 'local' | 'public' | 'all') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  const tool = getToolById('local-ip-finder-private-ip-detector');

  if (loading) {
    return (
      <div className="space-y-3 mx-auto">
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body text-center">
            <div className="loading loading-spinner loading-lg"></div>
            <p className="mt-4">Detecting your local IP address...</p>
            <p className="text-sm text-base-content/70">This may take a few seconds</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-3 mx-auto">
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body text-center">
            <div className="text-error text-4xl mb-4">⚠️</div>
            <h3 className="text-lg font-semibold mb-2">Error</h3>
            <p className="text-base-content/70 mb-4">{error}</p>
            <button 
              onClick={detectLocalIP}
              className="btn btn-primary"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Local IP Information */}
        <div className="card bg-base-100 shadow-xs flex-1">
          <div className="card-body">
            <div className="flex justify-between items-start gap-4 mb-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Local IP Information
              </h2>
              <button
                onClick={() => copyToClipboard(
                  `Local IP: ${networkInfo?.localIP}\nPublic IP: ${networkInfo?.publicIP}\nNetwork Type: ${networkInfo?.networkType}`,
                  'local'
                )}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {copied === "local" ? "Copied!" : "Copy"}
              </button>
            </div>
            
            {networkInfo && (
              <div className="space-y-4">
                {/* Local IP Display */}
                <div className="text-center p-4 bg-primary/10 rounded-lg">
                  <div className="text-2xl font-mono font-bold text-primary">
                    {networkInfo.localIP}
                  </div>
                  <div className="text-sm text-base-content/70 mt-1">
                    Your Local IP Address
                  </div>
                  <div className="text-xs text-base-content/60 mt-1">
                    Detected via: {detectionMethod}
                  </div>
                </div>

                {/* Network Details */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-base-content">Network Details</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Local IP:</span>
                      <span className="font-mono">{networkInfo.localIP}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Public IP:</span>
                      <span className="font-mono">{networkInfo.publicIP}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Network Type:</span>
                      <span className="font-mono">{networkInfo.networkType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Connection Speed:</span>
                      <span className="font-mono">{networkInfo.connectionSpeed}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Hostname:</span>
                      <span className="font-mono">{networkInfo.hostname}</span>
                    </div>
                  </div>
                </div>

                {/* IP Analysis */}
                {networkInfo.localIP !== 'Unable to detect' && (
                  <div className="space-y-3">
                    <h3 className="font-semibold text-base-content">IP Analysis</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>IP Type:</span>
                        <span className="font-mono">{getIPType(networkInfo.localIP)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>IP Class:</span>
                        <span className="font-mono">{getIPClass(networkInfo.localIP)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Private Range:</span>
                        <span className="font-mono">
                          {isPrivateIP(networkInfo.localIP) ? 'Yes' : 'No'}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Connection Information */}
        <div className="card bg-base-100 shadow-xs flex-1">
          <div className="card-body">
            <div className="flex justify-between items-start gap-4 mb-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Connection Information
              </h2>
              <button
                onClick={() => copyToClipboard(
                  `Network Type: ${connectionInfo?.effectiveType}\nSpeed: ${connectionInfo?.downlink} Mbps\nRTT: ${connectionInfo?.rtt}ms`,
                  'public'
                )}
                className="btn btn-outline btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {copied === "public" ? "Copied!" : "Copy"}
              </button>
            </div>
            
            {connectionInfo && (
              <div className="space-y-4">
                {/* Connection Type Display */}
                <div className="text-center p-4 bg-secondary/10 rounded-lg">
                  <div className="text-xl font-mono font-bold text-secondary">
                    {connectionInfo.effectiveType}
                  </div>
                  <div className="text-sm text-base-content/70 mt-1">
                    Connection Type
                  </div>
                </div>

                {/* Connection Details */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-base-content">Connection Details</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Effective Type:</span>
                      <span className="font-mono">{connectionInfo.effectiveType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Download Speed:</span>
                      <span className="font-mono">{connectionInfo.downlink} Mbps</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Round Trip Time:</span>
                      <span className="font-mono">{connectionInfo.rtt}ms</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Data Saver:</span>
                      <span className="font-mono">{connectionInfo.saveData ? 'Enabled' : 'Disabled'}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Network Interfaces */}
            {networkInfo && networkInfo.networkInterfaces.length > 0 && (
              <div className="space-y-3">
                <h3 className="font-semibold text-base-content">Network Interfaces</h3>
                <div className="space-y-2">
                  {networkInfo.networkInterfaces.map((iface, index) => (
                    <div key={index} className="flex justify-between items-center p-2 bg-base-200 rounded">
                      <div>
                        <div className="font-medium text-sm">{iface.name}</div>
                        <div className="text-xs text-base-content/70">{iface.ip}</div>
                      </div>
                      <div className="text-right">
                        <div className={`badge badge-xs ${iface.type === 'local' ? 'badge-primary' : iface.type === 'public' ? 'badge-secondary' : 'badge-accent'}`}>
                          {iface.type}
                        </div>
                        <div className={`badge badge-xs ${iface.status === 'active' ? 'badge-success' : 'badge-warning'} ml-1`}>
                          {iface.status}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Copy All Information */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <div className="flex justify-between items-center">
            <h3 className="card-title text-base">Export Information</h3>
            <button
              onClick={() => copyToClipboard(
                `Local IP Information\n\nLocal IP: ${networkInfo?.localIP}\nPublic IP: ${networkInfo?.publicIP}\nNetwork Type: ${networkInfo?.networkType}\nConnection Speed: ${networkInfo?.connectionSpeed}\nHostname: ${networkInfo?.hostname}\n\nConnection Details\nEffective Type: ${connectionInfo?.effectiveType}\nDownload Speed: ${connectionInfo?.downlink} Mbps\nRTT: ${connectionInfo?.rtt}ms`,
                'all'
              )}
              className="btn btn-primary btn-sm"
            >
              {copied === "all" ? "Copied!" : "Copy All Info"}
            </button>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About Local IP Detection</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              This tool detects your local (private) IP address using WebRTC technology. Local IP addresses are used within your home or office network and are not directly accessible from the internet.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Private IP Ranges:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• 10.0.0.0 - 10.255.255.255 (Class A)</li>
                  <li>• 172.16.0.0 - 172.31.255.255 (Class B)</li>
                  <li>• 192.168.0.0 - 192.168.255.255 (Class C)</li>
                  <li>• 127.0.0.1 (Loopback)</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Detection Methods:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• WebRTC STUN servers</li>
                  <li>• Network Information API</li>
                  <li>• Browser connection data</li>
                  <li>• Multiple fallback methods</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* FAQ Section */}
      <ToolFAQ faqs={tool?.faqs || []} />
    </div>
  );
} 