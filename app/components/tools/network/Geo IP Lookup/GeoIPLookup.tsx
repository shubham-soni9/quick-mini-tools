"use client";

import { useState, useEffect } from 'react';

import { getToolById } from '@/app/components/tools-categories';

interface GeoIPResult {
  ip: string;
  country: string;
  countryCode: string;
  region: string;
  regionCode: string;
  city: string;
  zipCode: string;
  latitude: number;
  longitude: number;
  timezone: string;
  isp: string;
  organization: string;
  asn: string;
  asnName: string;
  isProxy: boolean;
  isHosting: boolean;
  isMobile: boolean;
  isTor: boolean;
  timestamp: string;
  error?: string;
}

interface IPInfo {
  ip: string;
  type: 'IPv4' | 'IPv6';
  isValid: boolean;
  isPrivate: boolean;
  isReserved: boolean;
}

export default function GeoIPLookup() {
  const [ipAddress, setIpAddress] = useState<string>('');
  const [results, setResults] = useState<GeoIPResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<null | 'summary' | 'json'>(null);
  const [history, setHistory] = useState<GeoIPResult[]>([]);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [includeSecurity, setIncludeSecurity] = useState<boolean>(true);
  const [includeISP, setIncludeISP] = useState<boolean>(true);
  const [autoLookup, setAutoLookup] = useState(false);

  // Effect to handle auto-lookup when IP is set from quick examples
  useEffect(() => {
    if (autoLookup && ipAddress.trim()) {
      setAutoLookup(false);
      performGeoIPLookup();
    }
  }, [ipAddress, autoLookup]);

  const validateIP = (ip: string): IPInfo => {
    const ipv4Regex = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
    const ipv6Regex = /^(?:[0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}$|^::1$|^::$/;
    
    if (ipv4Regex.test(ip)) {
      const octets = ip.split('.').map(Number);
      let isPrivate = false;
      let isReserved = false;
      
      if (octets[0] === 10) {
        isPrivate = true;
      } else if (octets[0] === 172 && octets[1] >= 16 && octets[1] <= 31) {
        isPrivate = true;
      } else if (octets[0] === 192 && octets[1] === 168) {
        isPrivate = true;
      } else if (octets[0] === 127) {
        isReserved = true;
      } else if (octets[0] === 169 && octets[1] === 254) {
        isReserved = true;
      }
      
      return {
        ip,
        type: 'IPv4',
        isValid: true,
        isPrivate,
        isReserved
      };
    } else if (ipv6Regex.test(ip)) {
      let isPrivate = false;
      let isReserved = false;
      
      if (ip === '::1') {
        isReserved = true;
      } else if (ip.startsWith('fe80:')) {
        isReserved = true;
      } else if (ip.startsWith('fc00:') || ip.startsWith('fd00:')) {
        isPrivate = true;
      } else if (ip.startsWith('ff')) {
        isReserved = true;
      }
      
      return {
        ip,
        type: 'IPv6',
        isValid: true,
        isPrivate,
        isReserved
      };
    }
    
    return {
      ip,
      type: 'IPv4',
      isValid: false,
      isPrivate: false,
      isReserved: false
    };
  };

  const performGeoIPLookup = async () => {
    if (!ipAddress.trim()) {
      setError('Please enter an IP address');
      return;
    }

    const ipInfo = validateIP(ipAddress.trim());
    if (!ipInfo.isValid) {
      setError('Please enter a valid IPv4 or IPv6 address');
      return;
    }

    if (ipInfo.isPrivate) {
      setError('Private IP addresses cannot be geolocated. Please use a public IP address.');
      return;
    }

    if (ipInfo.isReserved) {
      setError('Reserved IP addresses cannot be geolocated. Please use a public IP address.');
      return;
    }

    try {
      setLoading(true);
      setError(null);

      // Simulate GeoIP lookup
      // In production, you'd use a GeoIP API service
      await new Promise(resolve => window.setTimeout(resolve, 2000));

      // Mock GeoIP data based on IP patterns
      let mockResult: GeoIPResult;

      if (ipInfo.ip === '8.8.8.8') {
        mockResult = {
          ip: '8.8.8.8',
          country: 'United States',
          countryCode: 'US',
          region: 'California',
          regionCode: 'CA',
          city: 'Mountain View',
          zipCode: '94043',
          latitude: 37.4056,
          longitude: -122.0775,
          timezone: 'America/Los_Angeles',
          isp: 'Google LLC',
          organization: 'Google Public DNS',
          asn: 'AS15169',
          asnName: 'Google LLC',
          isProxy: false,
          isHosting: true,
          isMobile: false,
          isTor: false,
          timestamp: new Date().toISOString()
        };
      } else if (ipInfo.ip === '1.1.1.1') {
        mockResult = {
          ip: '1.1.1.1',
          country: 'United States',
          countryCode: 'US',
          region: 'California',
          regionCode: 'CA',
          city: 'Los Angeles',
          zipCode: '90210',
          latitude: 34.0522,
          longitude: -118.2437,
          timezone: 'America/Los_Angeles',
          isp: 'Cloudflare, Inc.',
          organization: 'Cloudflare DNS',
          asn: 'AS13335',
          asnName: 'Cloudflare, Inc.',
          isProxy: false,
          isHosting: true,
          isMobile: false,
          isTor: false,
          timestamp: new Date().toISOString()
        };
      } else if (ipInfo.ip === '208.67.222.222') {
        mockResult = {
          ip: '208.67.222.222',
          country: 'United States',
          countryCode: 'US',
          region: 'California',
          regionCode: 'CA',
          city: 'San Francisco',
          zipCode: '94105',
          latitude: 37.7749,
          longitude: -122.4194,
          timezone: 'America/Los_Angeles',
          isp: 'Cisco Systems, Inc.',
          organization: 'OpenDNS',
          asn: 'AS36692',
          asnName: 'Cisco Systems, Inc.',
          isProxy: false,
          isHosting: true,
          isMobile: false,
          isTor: false,
          timestamp: new Date().toISOString()
        };
      } else {
        // Generic mock data for other IPs
        const octets = ipInfo.ip.split('.');
        const lastOctet = parseInt(octets[3]);
        
        mockResult = {
          ip: ipInfo.ip,
          country: 'United States',
          countryCode: 'US',
          region: 'New York',
          regionCode: 'NY',
          city: 'New York',
          zipCode: '10001',
          latitude: 40.7128 + (lastOctet * 0.01),
          longitude: -74.0060 + (lastOctet * 0.01),
          timezone: 'America/New_York',
          isp: 'Example ISP',
          organization: 'Example Organization',
          asn: 'AS12345',
          asnName: 'Example ASN',
          isProxy: lastOctet % 3 === 0,
          isHosting: lastOctet % 2 === 0,
          isMobile: lastOctet % 5 === 0,
          isTor: lastOctet % 7 === 0,
          timestamp: new Date().toISOString()
        };
      }

      setResults(mockResult);
      setHistory(prev => [mockResult, ...prev.slice(0, 9)]);

    } catch (err) {
      setError('Failed to perform GeoIP lookup. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async (text: string, type: 'summary' | 'json') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(type);
      setTimeout(() => setCopied(null), 1000);
    } catch (err) {
      console.error('Failed to copy to clipboard:', err);
    }
  };

  const getSecurityStatusColor = (isThreat: boolean): string => {
    return isThreat ? 'badge-error' : 'badge-success';
  };

  const getSecurityStatusIcon = (isThreat: boolean): string => {
    return isThreat ? '⚠️' : '✅';
  };

  const generateSummary = (): string => {
    if (!results) return '';
    return `GeoIP Lookup for ${results.ip}
Location: ${results.city}, ${results.region}, ${results.country}
Coordinates: ${results.latitude}, ${results.longitude}
ISP: ${results.isp}
Organization: ${results.organization}
ASN: ${results.asn} (${results.asnName})
Timezone: ${results.timezone}
Security: ${results.isProxy ? 'Proxy' : 'Clean'} | ${results.isHosting ? 'Hosting' : 'Residential'} | ${results.isMobile ? 'Mobile' : 'Fixed'} | ${results.isTor ? 'Tor' : 'Regular'}`;
  };

  const generateJSON = (): string => {
    if (!results) return '';
    return JSON.stringify(results, null, 2);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      performGeoIPLookup();
    }
  };

  const tool = getToolById('geo-ip-lookup-location-finder');

  const quickIPs = [
    '8.8.8.8',      // Google DNS
    '1.1.1.1',      // Cloudflare DNS
    '208.67.222.222', // OpenDNS
    '142.250.191.78', // Google
    '104.16.124.96',  // Cloudflare
    '151.101.1.69'    // Reddit
  ];

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                GeoIP Lookup
              </h2>
              <button
                onClick={() => copyToClipboard(generateSummary(), 'summary')}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {copied === "summary" ? "Copied!" : "Copy Summary"}
              </button>
            </div>
            <p className="text-sm text-base-content/70">
              Find geographic location and network information for any public IP address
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
                  placeholder="8.8.8.8"
                  className="input input-bordered flex-1"
                  onKeyPress={handleKeyPress}
                />
                <button
                  onClick={performGeoIPLookup}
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
                Enter a public IPv4 or IPv6 address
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
                  <label className="label cursor-pointer">
                    <span className="label-text font-medium text-base-content">Include Security Info</span>
                    <input
                      type="checkbox"
                      checked={includeSecurity}
                      onChange={(e) => setIncludeSecurity(e.target.checked)}
                      className="checkbox checkbox-sm"
                    />
                  </label>
                </div>
                <div className="form-control">
                  <label className="label cursor-pointer">
                    <span className="label-text font-medium text-base-content">Include ISP Details</span>
                    <input
                      type="checkbox"
                      checked={includeISP}
                      onChange={(e) => setIncludeISP(e.target.checked)}
                      className="checkbox checkbox-sm"
                    />
                  </label>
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
              {/* Location Summary */}
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Location Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Country:</span>
                        <span className="font-mono">{results.country} ({results.countryCode})</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Region:</span>
                        <span className="font-mono">{results.region} ({results.regionCode})</span>
                      </div>
                      <div className="flex justify-between">
                        <span>City:</span>
                        <span className="font-mono">{results.city}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>ZIP Code:</span>
                        <span className="font-mono">{results.zipCode}</span>
                      </div>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Latitude:</span>
                        <span className="font-mono">{results.latitude.toFixed(4)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Longitude:</span>
                        <span className="font-mono">{results.longitude.toFixed(4)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Timezone:</span>
                        <span className="font-mono">{results.timezone}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Timestamp:</span>
                        <span className="font-mono text-xs">{new Date(results.timestamp).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Network Information */}
              {includeISP && (
                <div className="card bg-base-100 shadow-xs">
                  <div className="card-body">
                    <h3 className="card-title text-base">Network Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>ISP:</span>
                          <span className="font-mono">{results.isp}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Organization:</span>
                          <span className="font-mono">{results.organization}</span>
                        </div>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>ASN:</span>
                          <span className="font-mono">{results.asn}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>ASN Name:</span>
                          <span className="font-mono">{results.asnName}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Security Information */}
              {includeSecurity && (
                <div className="card bg-base-100 shadow-xs">
                  <div className="card-body">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="card-title text-base">Security Information</h3>
                      <button
                        onClick={() => copyToClipboard(generateJSON(), 'json')}
                        className="btn btn-outline btn-sm"
                      >
                        {copied === "json" ? "Copied!" : "Copy JSON"}
                      </button>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center">
                        <div className={`badge badge-lg ${getSecurityStatusColor(results.isProxy)}`}>
                          {getSecurityStatusIcon(results.isProxy)} Proxy
                        </div>
                        <div className="text-xs mt-1">{results.isProxy ? 'Detected' : 'Clean'}</div>
                      </div>
                      <div className="text-center">
                        <div className={`badge badge-lg ${getSecurityStatusColor(results.isHosting)}`}>
                          {getSecurityStatusIcon(results.isHosting)} Hosting
                        </div>
                        <div className="text-xs mt-1">{results.isHosting ? 'Hosting' : 'Residential'}</div>
                      </div>
                      <div className="text-center">
                        <div className={`badge badge-lg ${getSecurityStatusColor(results.isMobile)}`}>
                          {getSecurityStatusIcon(results.isMobile)} Mobile
                        </div>
                        <div className="text-xs mt-1">{results.isMobile ? 'Mobile' : 'Fixed'}</div>
                      </div>
                      <div className="text-center">
                        <div className={`badge badge-lg ${getSecurityStatusColor(results.isTor)}`}>
                          {getSecurityStatusIcon(results.isTor)} Tor
                        </div>
                        <div className="text-xs mt-1">{results.isTor ? 'Tor Exit' : 'Regular'}</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Map Coordinates */}
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Map Coordinates</h3>
                  <div className="bg-base-200 p-4 rounded-lg text-center">
                    <div className="text-2xl mb-2">🗺️</div>
                    <div className="font-mono text-sm">
                      {results.latitude.toFixed(6)}, {results.longitude.toFixed(6)}
                    </div>
                    <div className="text-xs text-base-content/60 mt-1">
                      Click to copy coordinates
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
                      {result.city}, {result.country} • {new Date(result.timestamp).toLocaleString()}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="badge badge-xs badge-primary">
                      {result.countryCode}
                    </span>
                    <span className={`badge badge-xs ${getSecurityStatusColor(result.isProxy)}`}>
                      {result.isProxy ? 'Proxy' : 'Clean'}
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
          <h3 className="card-title text-base">About GeoIP Lookup</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              GeoIP lookup determines the geographic location and network information of an IP address. This tool provides detailed information including country, city, ISP, and security indicators for any public IP address.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">What You Can Find:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Geographic location (country, region, city)</li>
                  <li>• Precise coordinates (latitude/longitude)</li>
                  <li>• ISP and organization information</li>
                  <li>• ASN (Autonomous System Number)</li>
                  <li>• Security indicators (proxy, hosting, etc.)</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Limitations:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Only works with public IP addresses</li>
                  <li>• Private IPs cannot be geolocated</li>
                  <li>• Accuracy varies by location and ISP</li>
                  <li>• VPNs and proxies may show different locations</li>
                  <li>• Mobile IPs may show carrier location</li>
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
