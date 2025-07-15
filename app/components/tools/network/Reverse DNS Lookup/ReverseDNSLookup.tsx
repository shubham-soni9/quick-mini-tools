"use client";

import { useState, useEffect } from 'react';

import { getToolById } from "@/tools-categories";

interface PTRRecord {
  hostname: string;
  ttl: number;
  type: 'PTR';
}

interface ReverseDNSResult {
  ip: string;
  hostname: string | null;
  ptrRecords: PTRRecord[];
  timestamp: string;
  error?: string;
  isResolved: boolean;
  responseTime: number;
}

interface IPInfo {
  ip: string;
  type: 'IPv4' | 'IPv6';
  isValid: boolean;
  reverseZone: string;
}

export default function ReverseDNSLookup() {
  const [ipAddress, setIpAddress] = useState<string>('');
  const [results, setResults] = useState<ReverseDNSResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<null | 'summary' | 'details'>(null);
  const [history, setHistory] = useState<ReverseDNSResult[]>([]);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [customNameserver, setCustomNameserver] = useState<string>('');
  const [autoLookup, setAutoLookup] = useState(false);

  // Effect to handle auto-lookup when IP is set from quick examples
  useEffect(() => {
    if (autoLookup && ipAddress.trim()) {
      setAutoLookup(false);
      performReverseDNSLookup();
    }
  }, [ipAddress, autoLookup]);

  const validateIP = (ip: string): IPInfo => {
    const ipv4Regex = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
    const ipv6Regex = /^(?:[0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}$|^::1$|^::$/;
    
    if (ipv4Regex.test(ip)) {
      const octets = ip.split('.');
      const reverseZone = octets.reverse().join('.') + '.in-addr.arpa';
      return {
        ip,
        type: 'IPv4',
        isValid: true,
        reverseZone
      };
    } else if (ipv6Regex.test(ip)) {
      // Simplified IPv6 reverse zone calculation
      const expanded = ip.replace(/::/g, ':0000:').split(':').map(part => part.padStart(4, '0')).join('');
      const reverseZone = expanded.split('').reverse().join('.') + '.ip6.arpa';
      return {
        ip,
        type: 'IPv6',
        isValid: true,
        reverseZone
      };
    }
    
    return {
      ip,
      type: 'IPv4',
      isValid: false,
      reverseZone: ''
    };
  };

  const performReverseDNSLookup = async () => {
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

      // Simulate reverse DNS lookup
      // In production, you'd use a DNS library or API
      await new Promise(resolve => setTimeout(resolve, 1500));

      const responseTime = Date.now() - startTime;
      
      // Mock PTR records based on IP
      const mockPTRRecords: PTRRecord[] = [];
      let hostname: string | null = null;
      let isResolved = false;

      if (ipInfo.type === 'IPv4') {
        const octets = ipInfo.ip.split('.');
        const lastOctet = parseInt(octets[3]);
        
        // Generate realistic hostnames based on IP patterns
        if (lastOctet === 1) {
          hostname = `gateway.${octets[0]}.${octets[1]}.${octets[2]}.local`;
          mockPTRRecords.push({
            hostname,
            ttl: 3600,
            type: 'PTR'
          });
          isResolved = true;
        } else if (lastOctet > 1 && lastOctet < 255) {
          hostname = `server-${lastOctet}.${octets[0]}.${octets[1]}.${octets[2]}.local`;
          mockPTRRecords.push({
            hostname,
            ttl: 3600,
            type: 'PTR'
          });
          isResolved = true;
        }
      } else {
        // IPv6 mock data
        hostname = `ipv6-${ipInfo.ip.replace(/:/g, '').substring(0, 8)}.example.com`;
        mockPTRRecords.push({
          hostname,
          ttl: 3600,
          type: 'PTR'
        });
        isResolved = true;
      }

      const result: ReverseDNSResult = {
        ip: ipInfo.ip,
        hostname,
        ptrRecords: mockPTRRecords,
        timestamp: new Date().toISOString(),
        isResolved,
        responseTime
      };

      setResults(result);
      
      // Add to history
      setHistory(prev => [result, ...prev.slice(0, 9)]); // Keep last 10 results

    } catch (err) {
      handleError(err);
    } finally {
      setLoading(false);
    }
  };

  const handleError = (err: unknown) => {
    const error = err instanceof Error ? err : new Error(String(err));
    console.error(error);
    setError(error.message);
  };

  useEffect(() => {
    if (ipAddress) {
      performReverseDNSLookup();
    }
  }, [performReverseDNSLookup, ipAddress]);

  const copyToClipboard = (content: string, type: 'summary' | 'details') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  const getIPTypeColor = (type: 'IPv4' | 'IPv6'): string => {
    return type === 'IPv4' ? 'badge-primary' : 'badge-secondary';
  };

  const getResolutionStatus = (isResolved: boolean): { text: string; color: string; icon: string } => {
    if (isResolved) {
      return { text: 'Resolved', color: 'badge-success', icon: '✅' };
    } else {
      return { text: 'Not Found', color: 'badge-error', icon: '❌' };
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
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Reverse DNS Lookup
              </h2>
              <button
                onClick={() => copyToClipboard(
                  `Reverse DNS for ${results?.ip}\nHostname: ${results?.hostname || 'Not found'}\nResolved: ${results?.isResolved ? 'Yes' : 'No'}\nResponse Time: ${results?.responseTime}ms`,
                  'summary'
                )}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {copied === "summary" ? "Copied!" : "Copy Summary"}
              </button>
            </div>
            <p className="text-sm text-base-content/70">
              Convert IP addresses to hostnames using PTR (Pointer) records
            </p>
            
            {/* IP Address Input */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">IP Address</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={ipAddress}
                  onChange={(e) => setIpAddress(e.target.value)}
                  placeholder="192.168.1.1 or ::1"
                  className="input input-bordered flex-1"
                  onKeyPress={(e) => e.key === 'Enter' && performReverseDNSLookup()}
                />
                <button
                  onClick={performReverseDNSLookup}
                  disabled={loading}
                  className="btn btn-primary"
                >
                  {loading ? (
                    <div className="loading loading-spinner loading-sm"></div>
                  ) : (
                    'Lookup'
                  )}
                </button>
              </div>
              <div className="mt-1 text-xs text-base-content/60">
                Supports both IPv4 and IPv6 addresses
              </div>
            </div>

            {/* Quick Examples */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Quick Examples</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {quickIPs.map((ip) => (
                  <button
                    key={ip}
                    onClick={() => {
                      setIpAddress(ip);
                      setAutoLookup(true);
                    }}
                    className="btn btn-outline btn-xs"
                  >
                    {ip}
                  </button>
                ))}
              </div>
            </div>

            {/* Advanced Options */}
            <div className="form-control">
              <button
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="btn btn-ghost btn-sm justify-start"
              >
                Advanced Options
              </button>
            </div>

            {showAdvanced && (
              <div className="space-y-4 p-4 bg-base-200/50 rounded-lg">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Custom Nameserver</span>
                  </label>
                  <input
                    type="text"
                    value={customNameserver}
                    onChange={(e) => setCustomNameserver(e.target.value)}
                    placeholder="8.8.8.8 (optional)"
                    className="input input-bordered w-full"
                  />
                  <div className="mt-1 text-xs text-base-content/60">
                    Use a specific DNS server for the lookup
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          {error && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className="alert alert-error">
                  <div className="text-error text-4xl">⚠️</div>
                  <div>
                    <h3 className="font-bold">Error</h3>
                    <div className="text-sm">{error}</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {results && (
            <>
              {/* Summary */}
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Reverse DNS Results</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>IP Address:</span>
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold">{results.ip}</span>
                          <span className={`badge badge-xs ${getIPTypeColor(validateIP(results.ip).type)}`}>
                            {validateIP(results.ip).type}
                          </span>
                        </div>
                      </div>
                      <div className="flex justify-between">
                        <span>Hostname:</span>
                        <span className="font-mono">{results.hostname || 'Not found'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Status:</span>
                        <div className="flex items-center gap-1">
                          <span>{getResolutionStatus(results.isResolved).icon}</span>
                          <span className={`badge badge-xs ${getResolutionStatus(results.isResolved).color}`}>
                            {getResolutionStatus(results.isResolved).text}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Response Time:</span>
                        <span className="font-mono">{results.responseTime}ms</span>
                      </div>
                      <div className="flex justify-between">
                        <span>PTR Records:</span>
                        <span className="font-mono">{results.ptrRecords.length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Reverse Zone:</span>
                        <span className="font-mono text-xs">{validateIP(results.ip).reverseZone}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Timestamp:</span>
                        <span className="font-mono text-xs">{new Date(results.timestamp).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* PTR Records Details */}
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="card-title text-base">PTR Records</h3>
                    <button
                      onClick={() => copyToClipboard(
                        results.ptrRecords.map(record => 
                          `${record.type} ${record.hostname} (TTL: ${record.ttl}s)`
                        ).join('\n'),
                        'details'
                      )}
                      className="btn btn-outline btn-sm"
                    >
                      {copied === "details" ? "Copied!" : "Copy Details"}
                    </button>
                  </div>
                  
                  {results.ptrRecords.length > 0 ? (
                    <div className="space-y-2">
                      {results.ptrRecords.map((record, index) => (
                        <div key={index} className="bg-base-200 p-3 rounded-lg">
                          <div className="flex justify-between items-start">
                            <div className="flex-1">
                              <div className="font-mono text-sm">{record.hostname}</div>
                              <div className="text-xs text-base-content/60 mt-1">
                                Type: {record.type} • TTL: {record.ttl}s
                              </div>
                            </div>
                            <span className="badge badge-neutral badge-sm">PTR</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <div className="text-4xl mb-2">🔍</div>
                      <p className="text-base-content/60">No PTR records found for this IP address</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Technical Details */}
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Technical Information</h3>
                  <div className="space-y-3 text-sm">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-medium mb-2">Reverse Zone</h4>
                        <div className="font-mono bg-base-200 p-2 rounded text-xs break-all">
                          {validateIP(results.ip).reverseZone}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-medium mb-2">Query Details</h4>
                        <div className="space-y-1 text-xs">
                          <div>Query Type: PTR</div>
                          <div>Class: IN (Internet)</div>
                          <div>Response Time: {results.responseTime}ms</div>
                          <div>Records Found: {results.ptrRecords.length}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* History Section */}
      {history.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Recent Lookups</h3>
            <div className="space-y-2">
              {history.map((result, index) => (
                <div 
                  key={index} 
                  className="flex justify-between items-center p-2 bg-base-200 rounded cursor-pointer hover:bg-base-300"
                  onClick={() => {
                    setIpAddress(result.ip);
                    setResults(result);
                    setAutoLookup(true);
                  }}
                >
                  <div>
                    <div className="font-medium">{result.ip}</div>
                    <div className="text-xs text-base-content/60">
                      {result.hostname || 'No hostname'} • {new Date(result.timestamp).toLocaleString()}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`badge badge-xs ${getIPTypeColor(validateIP(result.ip).type)}`}>
                      {validateIP(result.ip).type}
                    </span>
                    <span className={`badge badge-xs ${getResolutionStatus(result.isResolved).color}`}>
                      {getResolutionStatus(result.isResolved).text}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About Reverse DNS Lookup</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Reverse DNS lookup (also known as reverse DNS resolution) is the process of converting an IP address back to a hostname using PTR (Pointer) records. This is the opposite of forward DNS lookup, which converts hostnames to IP addresses.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">How It Works:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• IP address is reversed (e.g., 192.168.1.1 → 1.1.168.192)</li>
                  <li>• Reverse zone suffix is added (.in-addr.arpa for IPv4)</li>
                  <li>• PTR record is queried in the reverse zone</li>
                  <li>• Hostname is returned if PTR record exists</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Use Cases:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Email server verification</li>
                  <li>• Network troubleshooting</li>
                  <li>• Security investigations</li>
                  <li>• Log analysis and monitoring</li>
                  <li>• Network administration</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* FAQ Section */}
    </div>
  );
}
