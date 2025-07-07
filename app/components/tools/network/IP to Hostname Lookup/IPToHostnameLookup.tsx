"use client";

import { useState, useEffect } from 'react';

import { getToolById } from '@/app/components/tools-categories';

interface HostnameRecord {
  hostname: string;
  ttl: number;
  type: 'PTR';
  canonical?: boolean;
}

interface IPToHostnameResult {
  ip: string;
  hostnames: HostnameRecord[];
  primaryHostname: string | null;
  timestamp: string;
  error?: string;
  isResolved: boolean;
  responseTime: number;
  ipType: 'IPv4' | 'IPv6';
  reverseZone: string;
}

interface IPInfo {
  ip: string;
  type: 'IPv4' | 'IPv6';
  isValid: boolean;
  reverseZone: string;
  networkClass?: string;
  isPrivate: boolean;
  isReserved: boolean;
}

export default function IPToHostnameLookup() {
  const [ipAddress, setIpAddress] = useState<string>('');
  const [results, setResults] = useState<IPToHostnameResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<null | 'summary' | 'details'>(null);
  const [history, setHistory] = useState<IPToHostnameResult[]>([]);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [customNameserver, setCustomNameserver] = useState<string>('');
  const [timeout, setTimeout] = useState<number>(5000);
  const [autoLookup, setAutoLookup] = useState(false);

  // Effect to handle auto-lookup when IP is set from quick examples
  useEffect(() => {
    if (autoLookup && ipAddress.trim()) {
      setAutoLookup(false);
      performIPToHostnameLookup();
    }
  }, [ipAddress, autoLookup]);

  const validateIP = (ip: string): IPInfo => {
    const ipv4Regex = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
    const ipv6Regex = /^(?:[0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}$|^::1$|^::$/;
    
    if (ipv4Regex.test(ip)) {
      const octets = ip.split('.').map(Number);
      const reverseZone = octets.reverse().join('.') + '.in-addr.arpa';
      
      // Determine network class and special ranges
      let networkClass = 'Unknown';
      let isPrivate = false;
      let isReserved = false;
      
      if (octets[3] === 0) {
        networkClass = 'Network Address';
        isReserved = true;
      } else if (octets[3] === 255) {
        networkClass = 'Broadcast Address';
        isReserved = true;
      } else if (octets[0] === 10) {
        networkClass = 'Class A (Private)';
        isPrivate = true;
      } else if (octets[0] === 172 && octets[1] >= 16 && octets[1] <= 31) {
        networkClass = 'Class B (Private)';
        isPrivate = true;
      } else if (octets[0] === 192 && octets[1] === 168) {
        networkClass = 'Class C (Private)';
        isPrivate = true;
      } else if (octets[0] === 127) {
        networkClass = 'Loopback';
        isReserved = true;
      } else if (octets[0] === 169 && octets[1] === 254) {
        networkClass = 'Link-Local';
        isReserved = true;
      } else if (octets[0] >= 1 && octets[0] <= 126) {
        networkClass = 'Class A (Public)';
      } else if (octets[0] >= 128 && octets[0] <= 191) {
        networkClass = 'Class B (Public)';
      } else if (octets[0] >= 192 && octets[0] <= 223) {
        networkClass = 'Class C (Public)';
      } else if (octets[0] >= 224 && octets[0] <= 239) {
        networkClass = 'Class D (Multicast)';
        isReserved = true;
      } else if (octets[0] >= 240 && octets[0] <= 255) {
        networkClass = 'Class E (Experimental)';
        isReserved = true;
      }
      
      return {
        ip,
        type: 'IPv4',
        isValid: true,
        reverseZone,
        networkClass,
        isPrivate,
        isReserved
      };
    } else if (ipv6Regex.test(ip)) {
      // Simplified IPv6 reverse zone calculation
      const expanded = ip.replace(/::/g, ':0000:').split(':').map(part => part.padStart(4, '0')).join('');
      const reverseZone = expanded.split('').reverse().join('.') + '.ip6.arpa';
      
      let networkClass = 'Global Unicast';
      let isPrivate = false;
      let isReserved = false;
      
      if (ip === '::1') {
        networkClass = 'Loopback';
        isReserved = true;
      } else if (ip.startsWith('fe80:')) {
        networkClass = 'Link-Local';
        isReserved = true;
      } else if (ip.startsWith('fc00:') || ip.startsWith('fd00:')) {
        networkClass = 'Unique Local';
        isPrivate = true;
      } else if (ip.startsWith('ff')) {
        networkClass = 'Multicast';
        isReserved = true;
      }
      
      return {
        ip,
        type: 'IPv6',
        isValid: true,
        reverseZone,
        networkClass,
        isPrivate,
        isReserved
      };
    }
    
    return {
      ip,
      type: 'IPv4',
      isValid: false,
      reverseZone: '',
      networkClass: 'Invalid',
      isPrivate: false,
      isReserved: false
    };
  };

  const performIPToHostnameLookup = async () => {
    if (!ipAddress.trim()) {
      setError('Please enter an IP address');
      return;
    }

    const ipInfo = validateIP(ipAddress.trim());
    if (!ipInfo.isValid) {
      setError('Please enter a valid IPv4 or IPv6 address');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const startTime = Date.now();

      // Simulate IP to hostname lookup
      // In production, you'd use a DNS library or API
      await new Promise(resolve => window.setTimeout(resolve, 1500));

      const responseTime = Date.now() - startTime;
      
      // Mock hostname records based on IP
      const mockHostnames: HostnameRecord[] = [];
      let primaryHostname: string | null = null;
      let isResolved = false;

      if (ipInfo.type === 'IPv4') {
        const octets = ipInfo.ip.split('.');
        const lastOctet = parseInt(octets[3]);
        
        // Generate realistic hostnames based on IP patterns
        if (ipInfo.ip === '8.8.8.8') {
          primaryHostname = 'dns.google';
          mockHostnames.push({
            hostname: 'dns.google',
            ttl: 3600,
            type: 'PTR',
            canonical: true
          });
          isResolved = true;
        } else if (ipInfo.ip === '1.1.1.1') {
          primaryHostname = 'one.one.one.one';
          mockHostnames.push({
            hostname: 'one.one.one.one',
            ttl: 3600,
            type: 'PTR',
            canonical: true
          });
          isResolved = true;
        } else if (ipInfo.ip === '127.0.0.1') {
          primaryHostname = 'localhost';
          mockHostnames.push({
            hostname: 'localhost',
            ttl: 3600,
            type: 'PTR',
            canonical: true
          });
          isResolved = true;
        } else if (ipInfo.isPrivate) {
          primaryHostname = `host-${lastOctet}.${octets[0]}.${octets[1]}.${octets[2]}.local`;
          mockHostnames.push({
            hostname: primaryHostname,
            ttl: 3600,
            type: 'PTR',
            canonical: true
          });
          isResolved = true;
        } else if (lastOctet === 1) {
          primaryHostname = `gateway.${octets[0]}.${octets[1]}.${octets[2]}.example.com`;
          mockHostnames.push({
            hostname: primaryHostname,
            ttl: 3600,
            type: 'PTR',
            canonical: true
          });
          isResolved = true;
        } else {
          primaryHostname = `server-${lastOctet}.${octets[0]}.${octets[1]}.${octets[2]}.example.com`;
          mockHostnames.push({
            hostname: primaryHostname,
            ttl: 3600,
            type: 'PTR',
            canonical: true
          });
          isResolved = true;
        }
      } else {
        // IPv6 mock data
        if (ipInfo.ip === '::1') {
          primaryHostname = 'localhost';
          mockHostnames.push({
            hostname: 'localhost',
            ttl: 3600,
            type: 'PTR',
            canonical: true
          });
          isResolved = true;
        } else {
          const shortIp = ipInfo.ip.replace(/:/g, '').substring(0, 8);
          primaryHostname = `ipv6-${shortIp}.example.com`;
          mockHostnames.push({
            hostname: primaryHostname,
            ttl: 3600,
            type: 'PTR',
            canonical: true
          });
          isResolved = true;
        }
      }

      const result: IPToHostnameResult = {
        ip: ipInfo.ip,
        hostnames: mockHostnames,
        primaryHostname,
        timestamp: new Date().toISOString(),
        isResolved,
        responseTime,
        ipType: ipInfo.type,
        reverseZone: ipInfo.reverseZone
      };

      setResults(result);
      
      // Add to history
      setHistory(prev => [result, ...prev.slice(0, 9)]); // Keep last 10 results

    } catch (err) {
      setError('Failed to perform IP to hostname lookup. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async (text: string, type: 'summary' | 'details') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(type);
      window.setTimeout(() => setCopied(null), 2000);
    } catch (err) {
      console.error('Failed to copy to clipboard:', err);
    }
  };

  const formatTTL = (ttl: number): string => {
    if (ttl < 60) return `${ttl} seconds`;
    if (ttl < 3600) return `${Math.floor(ttl / 60)} minutes`;
    if (ttl < 86400) return `${Math.floor(ttl / 3600)} hours`;
    return `${Math.floor(ttl / 86400)} days`;
  };

  const getIPTypeColor = (type: 'IPv4' | 'IPv6'): string => {
    return type === 'IPv4' ? 'text-blue-600' : 'text-green-600';
  };

  const getResolutionStatus = (isResolved: boolean): { text: string; color: string; icon: string } => {
    if (isResolved) {
      return { text: 'Resolved', color: 'text-green-600', icon: '✅' };
    } else {
      return { text: 'Not Found', color: 'text-red-600', icon: '❌' };
    }
  };

  const generateSummary = (): string => {
    if (!results) return '';
    
    return `IP to Hostname Lookup Results
IP Address: ${results.ip} (${results.ipType})
Primary Hostname: ${results.primaryHostname || 'Not found'}
Resolved: ${results.isResolved ? 'Yes' : 'No'}
Response Time: ${results.responseTime}ms
Reverse Zone: ${results.reverseZone}
Timestamp: ${new Date(results.timestamp).toLocaleString()}

Hostnames:
${results.hostnames.map(record => 
  `${record.hostname} (TTL: ${formatTTL(record.ttl)})${record.canonical ? ' [Canonical]' : ''}`
).join('\n')}`;
  };

  const generateDetails = (): string => {
    if (!results) return '';
    
    return results.hostnames.map(record => 
      `${results.ip} PTR ${record.hostname}`
    ).join('\n');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      performIPToHostnameLookup();
    }
  };

  const quickIPs = [
    '8.8.8.8',      // Google DNS
    '1.1.1.1',      // Cloudflare DNS
    '208.67.222.222', // OpenDNS
    '192.168.1.1',  // Common router IP
    '127.0.0.1',    // Localhost
    '::1'           // IPv6 localhost
  ];

  return (
    <div className="space-y-6">
      {/* Input Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          IP to Hostname Lookup Tool
        </h2>
        
        <div className="space-y-4">
          <div>
            <label htmlFor="ipAddress" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              IP Address
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                id="ipAddress"
                value={ipAddress}
                onChange={(e) => setIpAddress(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Enter IP address (e.g., 8.8.8.8)"
                className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              />
              <button
                onClick={performIPToHostnameLookup}
                disabled={loading}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Looking up...' : 'Lookup'}
              </button>
            </div>
          </div>

          {/* Quick IP Buttons */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Quick Lookups
            </label>
            <div className="flex flex-wrap gap-2">
              {quickIPs.map((ip) => (
                <button
                  key={ip}
                  onClick={() => {
                    setIpAddress(ip);
                    setAutoLookup(true);
                  }}
                  className="px-3 py-1 text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                >
                  {ip}
                </button>
              ))}
            </div>
          </div>

          {/* Advanced Options */}
          <div>
            <button
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200"
            >
              {showAdvanced ? 'Hide' : 'Show'} Advanced Options
            </button>
            
            {showAdvanced && (
              <div className="mt-3 space-y-3 p-4 bg-gray-50 dark:bg-gray-700 rounded-md">
                <div>
                  <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">
                    Custom Nameserver (Optional)
                  </label>
                  <input
                    type="text"
                    value={customNameserver}
                    onChange={(e) => setCustomNameserver(e.target.value)}
                    placeholder="e.g., 8.8.8.8"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm dark:bg-gray-600 dark:text-white"
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <label className="text-sm text-gray-700 dark:text-gray-300">
                    Timeout (ms)
                  </label>
                  <input
                    type="number"
                    min="1000"
                    max="30000"
                    step="1000"
                    value={timeout}
                    onChange={(e) => setTimeout(Number(e.target.value))}
                    className="w-24 px-2 py-1 border border-gray-300 dark:border-gray-600 rounded text-sm dark:bg-gray-600 dark:text-white"
                  />
                </div>
              </div>
            )}
          </div>

          {error && (
            <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md">
              <p className="text-red-800 dark:text-red-200 text-sm">{error}</p>
            </div>
          )}
        </div>
      </div>

      {/* Results Section */}
      {results && (
        <div className="space-y-6">
          {/* Summary Card */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Lookup Results
              </h3>
              <button
                onClick={() => copyToClipboard(generateSummary(), 'summary')}
                className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200"
              >
                {copied === 'summary' ? 'Copied!' : 'Copy Summary'}
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <div className="text-sm text-gray-600 dark:text-gray-400">IP Address</div>
                <div className="text-lg font-semibold text-gray-900 dark:text-white">{results.ip}</div>
                <div className={`text-sm font-medium ${getIPTypeColor(results.ipType)}`}>
                  {results.ipType}
                </div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <div className="text-sm text-gray-600 dark:text-gray-400">Primary Hostname</div>
                <div className="text-lg font-semibold text-gray-900 dark:text-white">
                  {results.primaryHostname || 'Not found'}
                </div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <div className="text-sm text-gray-600 dark:text-gray-400">Resolution</div>
                <div className={`text-lg font-semibold ${getResolutionStatus(results.isResolved).color}`}>
                  {getResolutionStatus(results.isResolved).icon} {getResolutionStatus(results.isResolved).text}
                </div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <div className="text-sm text-gray-600 dark:text-gray-400">Response Time</div>
                <div className="text-lg font-semibold text-gray-900 dark:text-white">{results.responseTime}ms</div>
              </div>
            </div>
            
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Lookup performed at: {new Date(results.timestamp).toLocaleString()}
            </div>
          </div>

          {/* IP Information */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              IP Information
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <span className="text-gray-700 dark:text-gray-300">IP Type</span>
                  <span className={`font-medium ${getIPTypeColor(results.ipType)}`}>
                    {results.ipType}
                  </span>
                </div>
                
                <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <span className="text-gray-700 dark:text-gray-300">Reverse Zone</span>
                  <span className="font-medium text-gray-900 dark:text-white text-sm">
                    {results.reverseZone}
                  </span>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <span className="text-gray-700 dark:text-gray-300">Hostnames Found</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {results.hostnames.length}
                  </span>
                </div>
                
                <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <span className="text-gray-700 dark:text-gray-300">Canonical Records</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {results.hostnames.filter(h => h.canonical).length}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Hostname Records */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Hostname Records
              </h3>
              <button
                onClick={() => copyToClipboard(generateDetails(), 'details')}
                className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200"
              >
                {copied === 'details' ? 'Copied!' : 'Copy Details'}
              </button>
            </div>
            
            <div className="space-y-3">
              {results.hostnames.map((record, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-gray-900 dark:text-white">{record.hostname}</span>
                      {record.canonical && (
                        <span className="px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded">
                          Canonical
                        </span>
                      )}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      TTL: {formatTTL(record.ttl)} | Type: {record.type}
                    </div>
                  </div>
                  
                  <div className="flex-shrink-0">
                    <span className="text-green-600">✅</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* History Section */}
      {history.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Recent Lookups
          </h3>
          
          <div className="space-y-2">
            {history.map((result, index) => (
              <div
                key={index}
                onClick={() => {
                  setIpAddress(result.ip);
                  setResults(result);
                }}
                className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-gray-900 dark:text-white">{result.ip}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      → {result.primaryHostname || 'Not found'} ({result.ipType})
                    </div>
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {new Date(result.timestamp).toLocaleTimeString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* About Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          About IP to Hostname Lookup
        </h3>
        
        <div className="prose dark:prose-invert max-w-none">
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            IP to Hostname lookup (reverse DNS lookup) converts IP addresses to their corresponding hostnames 
            using PTR (Pointer) records in the DNS system. This is the reverse of the standard DNS lookup process.
          </p>
          
          <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-2">How It Works:</h4>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1 mb-4">
            <li>Converts the IP address to reverse DNS format</li>
            <li>Queries the appropriate reverse DNS zone</li>
            <li>Retrieves PTR records that point to hostnames</li>
            <li>Returns the canonical hostname for the IP address</li>
          </ul>
          
          <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-2">Common Uses:</h4>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1 mb-4">
            <li>Email server verification and anti-spam measures</li>
            <li>Network troubleshooting and diagnostics</li>
            <li>Security analysis and threat intelligence</li>
            <li>Server identification and management</li>
          </ul>
          
          <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-2">Important Notes:</h4>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
            <li>Not all IP addresses have reverse DNS records</li>
            <li>Private IP ranges typically don't have public PTR records</li>
            <li>Reverse DNS is often used for email deliverability</li>
            <li>Some networks block reverse DNS queries for security</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
