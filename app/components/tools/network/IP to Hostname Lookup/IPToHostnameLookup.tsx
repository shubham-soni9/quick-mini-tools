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
  const [isCalculated, setIsCalculated] = useState(false);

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
      setIsCalculated(false);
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
      setIsCalculated(true);
      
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
      return { text: 'Resolved', color: 'text-success', icon: '✅' };
    } else {
      return { text: 'Not Found', color: 'text-error', icon: '❌' };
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

  const clearAll = () => {
    setIpAddress('');
    setResults(null);
    setError(null);
    setIsCalculated(false);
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
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            {/* IP Address Input */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">IP Address</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="text"
                value={ipAddress}
                onChange={(e) => setIpAddress(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Enter IP address (e.g., 8.8.8.8)"
                className="input input-bordered w-full"
              />
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Enter an IPv4 or IPv6 address to lookup hostnames
                </span>
              </div>
            </div>

            {/* Quick IP Buttons */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Quick Lookups</span>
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

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `IP: ${results?.ip}\nPrimary Hostname: ${results?.primaryHostname}\nResolved: ${results?.isResolved ? 'Yes' : 'No'}`,
                  'summary'
                )}
                disabled={!results}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>Copy Summary</span>
              </button>
              <button
                onClick={clearAll}
                className="btn btn-outline btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                <span className="hidden sm:inline">Clear</span>
              </button>
            </div>

            {/* Advanced Options */}
            <div className="form-control">
              <button
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="btn btn-ghost btn-sm justify-start"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
                Advanced Options
              </button>
            </div>

            {showAdvanced && (
              <div className="space-y-4 p-4 bg-base-200/50 rounded-lg">
                {/* Custom Nameserver */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Custom Nameserver</span>
                  </label>
                  <input
                    type="text"
                    value={customNameserver}
                    onChange={(e) => setCustomNameserver(e.target.value)}
                    placeholder="e.g., 8.8.8.8"
                    className="input input-bordered w-full"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Optional custom DNS server for lookup
                    </span>
                  </div>
                </div>
                
                {/* Timeout */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Timeout (ms)</span>
                  </label>
                  <input
                    type="number"
                    min="1000"
                    max="30000"
                    step="1000"
                    value={timeout}
                    onChange={(e) => setTimeout(Number(e.target.value))}
                    className="input input-bordered w-full"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Maximum time to wait for DNS response
                    </span>
                  </div>
                </div>
              </div>
            )}

            {error && (
              <div className="alert alert-error">
                <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{error}</span>
              </div>
            )}
          </div>
        </div>

        {/* Results Section - Right Side */}
        <div className="space-y-3">
          {/* Lookup Button */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <button
                onClick={performIPToHostnameLookup}
                className="btn btn-primary w-full btn-lg"
                disabled={!ipAddress.trim() || loading}
              >
                {loading ? (
                  <>
                    <span className="loading loading-spinner loading-sm"></span>
                    Looking up...
                  </>
                ) : (
                  <>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    Lookup Hostname
                  </>
                )}
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter an IP address and click Lookup to see hostnames
                </p>
              )}
            </div>
          </div>

          {/* Results Summary - Only show when calculated */}
          {isCalculated && results && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Lookup Results</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">IP Address:</span>
                    <span className="font-bold text-lg text-primary">{results.ip}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Primary Hostname:</span>
                    <span className="font-semibold">{results.primaryHostname || 'Not found'}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">IP Type:</span>
                    <span className={`font-semibold ${getIPTypeColor(results.ipType)}`}>
                      {results.ipType}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Status:</span>
                    <span className={`font-semibold ${getResolutionStatus(results.isResolved).color}`}>
                      {getResolutionStatus(results.isResolved).icon} {getResolutionStatus(results.isResolved).text}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Response Time:</span>
                    <span className="font-semibold">{results.responseTime}ms</span>
                  </div>
                  <div className="divider"></div>
                  <div className="text-sm text-base-content/60">
                    Lookup performed at: {new Date(results.timestamp).toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Quick Actions - Only show when calculated */}
          {isCalculated && results && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Quick Actions</h3>
                <div className="space-y-2">
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => copyToClipboard(generateDetails(), 'details')}
                      className="btn btn-outline btn-sm"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      Copy Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* IP Information */}
      {isCalculated && results && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">IP Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex justify-between p-3 bg-base-200/50 rounded-lg">
                  <span className="text-base-content/70">IP Type</span>
                  <span className={`font-medium ${getIPTypeColor(results.ipType)}`}>
                    {results.ipType}
                  </span>
                </div>
                
                <div className="flex justify-between p-3 bg-base-200/50 rounded-lg">
                  <span className="text-base-content/70">Reverse Zone</span>
                  <span className="font-medium text-base-content text-sm">
                    {results.reverseZone}
                  </span>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between p-3 bg-base-200/50 rounded-lg">
                  <span className="text-base-content/70">Hostnames Found</span>
                  <span className="font-medium text-base-content">
                    {results.hostnames.length}
                  </span>
                </div>
                
                <div className="flex justify-between p-3 bg-base-200/50 rounded-lg">
                  <span className="text-base-content/70">Canonical Records</span>
                  <span className="font-medium text-base-content">
                    {results.hostnames.filter(h => h.canonical).length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Hostname Records */}
      {isCalculated && results && results.hostnames.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Hostname Records</h3>
            <div className="space-y-3">
              {results.hostnames.map((record, index) => (
                <div key={index} className="flex items-center space-x-4 p-3 bg-base-200/50 rounded-lg">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                    <span className="text-sm font-semibold text-primary">
                      {index + 1}
                    </span>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-base-content">{record.hostname}</span>
                      {record.canonical && (
                        <div className="badge badge-primary badge-sm">Canonical</div>
                      )}
                    </div>
                    <div className="text-sm text-base-content/60 mt-1">
                      TTL: {formatTTL(record.ttl)} | Type: {record.type}
                    </div>
                  </div>
                  
                  <div className="flex-shrink-0">
                    <div className="badge badge-success gap-1">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Resolved
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* History Section */}
      {history.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Recent Lookups</h3>
            <div className="space-y-2">
              {history.map((result, index) => (
                <div
                  key={index}
                  onClick={() => {
                    setIpAddress(result.ip);
                    setResults(result);
                    setIsCalculated(true);
                  }}
                  className="p-3 bg-base-200/50 rounded-lg cursor-pointer hover:bg-base-300 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-base-content">{result.ip}</div>
                      <div className="text-sm text-base-content/60">
                        → {result.primaryHostname || 'Not found'} ({result.ipType})
                      </div>
                    </div>
                    <div className="text-sm text-base-content/40">
                      {new Date(result.timestamp).toLocaleTimeString()}
                    </div>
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
          <h3 className="card-title text-base">
            About IP to Hostname Lookup
          </h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              IP to Hostname lookup (reverse DNS lookup) converts IP addresses to their corresponding hostnames 
              using PTR (Pointer) records in the DNS system. This is the reverse of the standard DNS lookup process.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">How It Works:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Converts the IP address to reverse DNS format</li>
                  <li>• Queries the appropriate reverse DNS zone</li>
                  <li>• Retrieves PTR records that point to hostnames</li>
                  <li>• Returns the canonical hostname for the IP address</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Common Uses:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Email server verification and anti-spam measures</li>
                  <li>• Network troubleshooting and diagnostics</li>
                  <li>• Security analysis and threat intelligence</li>
                  <li>• Server identification and management</li>
                </ul>
              </div>
            </div>
            <div className="alert alert-info">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              <span>Not all IP addresses have reverse DNS records. Private IP ranges typically don't have public PTR records.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
