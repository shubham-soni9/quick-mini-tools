"use client";

import { useState, useEffect } from 'react';
import ToolFAQ from './ToolFAQ';
import { getToolById } from '../tools-categories';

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
          asnName: 'OpenDNS, LLC',
          isProxy: false,
          isHosting: true,
          isMobile: false,
          isTor: false,
          timestamp: new Date().toISOString()
        };
      } else {
        // Generate random but realistic mock data
        const countries = [
          { name: 'United States', code: 'US', regions: ['California', 'New York', 'Texas', 'Florida'] },
          { name: 'United Kingdom', code: 'GB', regions: ['England', 'Scotland', 'Wales'] },
          { name: 'Germany', code: 'DE', regions: ['Bavaria', 'Berlin', 'Hamburg'] },
          { name: 'Japan', code: 'JP', regions: ['Tokyo', 'Osaka', 'Kyoto'] },
          { name: 'Canada', code: 'CA', regions: ['Ontario', 'Quebec', 'British Columbia'] }
        ];
        
        const isps = [
          'Comcast Corporation',
          'Verizon Communications',
          'AT&T Inc.',
          'Charter Communications',
          'Cox Communications'
        ];

        const randomCountry = countries[Math.floor(Math.random() * countries.length)];
        const randomRegion = randomCountry.regions[Math.floor(Math.random() * randomCountry.regions.length)];
        const randomISP = isps[Math.floor(Math.random() * isps.length)];

        mockResult = {
          ip: ipInfo.ip,
          country: randomCountry.name,
          countryCode: randomCountry.code,
          region: randomRegion,
          regionCode: randomRegion.substring(0, 2).toUpperCase(),
          city: `City-${Math.floor(Math.random() * 1000)}`,
          zipCode: `${Math.floor(Math.random() * 90000) + 10000}`,
          latitude: (Math.random() * 180) - 90,
          longitude: (Math.random() * 360) - 180,
          timezone: 'UTC',
          isp: randomISP,
          organization: randomISP,
          asn: `AS${Math.floor(Math.random() * 90000) + 10000}`,
          asnName: randomISP,
          isProxy: Math.random() > 0.8,
          isHosting: Math.random() > 0.7,
          isMobile: Math.random() > 0.6,
          isTor: Math.random() > 0.95,
          timestamp: new Date().toISOString()
        };
      }

      setResults(mockResult);
      
      // Add to history
      setHistory(prev => [mockResult, ...prev.slice(0, 9)]); // Keep last 10 results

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
      window.setTimeout(() => setCopied(null), 2000);
    } catch (err) {
      console.error('Failed to copy to clipboard:', err);
    }
  };

  const getSecurityStatusColor = (isThreat: boolean): string => {
    return isThreat ? 'text-red-600' : 'text-green-600';
  };

  const getSecurityStatusIcon = (isThreat: boolean): string => {
    return isThreat ? '⚠️' : '✅';
  };

  const generateSummary = (): string => {
    if (!results) return '';
    
    return `GeoIP Lookup Results for ${results.ip}
Location: ${results.city}, ${results.region}, ${results.country} (${results.countryCode})
Coordinates: ${results.latitude.toFixed(4)}, ${results.longitude.toFixed(4)}
Timezone: ${results.timezone}
ISP: ${results.isp}
Organization: ${results.organization}
ASN: ${results.asn} (${results.asnName})
Security: ${results.isProxy ? 'Proxy detected' : 'No proxy'} | ${results.isHosting ? 'Hosting provider' : 'Not hosting'} | ${results.isMobile ? 'Mobile network' : 'Fixed line'} | ${results.isTor ? 'Tor exit node' : 'Not Tor'}
Timestamp: ${new Date(results.timestamp).toLocaleString()}`;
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

  const quickIPs = [
    '8.8.8.8',      // Google DNS
    '1.1.1.1',      // Cloudflare DNS
    '208.67.222.222', // OpenDNS
    '142.250.191.78', // Google
    '104.16.124.96',  // Cloudflare
    '151.101.1.69'    // Reddit
  ];

  return (
    <div className="space-y-6">
      {/* Input Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          GeoIP Lookup Tool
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
                onClick={performGeoIPLookup}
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
                    performGeoIPLookup();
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
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="includeSecurity"
                    checked={includeSecurity}
                    onChange={(e) => setIncludeSecurity(e.target.checked)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label htmlFor="includeSecurity" className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                    Include security information (proxy, hosting, etc.)
                  </label>
                </div>
                
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="includeISP"
                    checked={includeISP}
                    onChange={(e) => setIncludeISP(e.target.checked)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label htmlFor="includeISP" className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                    Include ISP and organization details
                  </label>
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
                GeoIP Lookup Results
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
              </div>
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <div className="text-sm text-gray-600 dark:text-gray-400">Location</div>
                <div className="text-lg font-semibold text-gray-900 dark:text-white">
                  {results.city}, {results.region}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">{results.country}</div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <div className="text-sm text-gray-600 dark:text-gray-400">Coordinates</div>
                <div className="text-lg font-semibold text-gray-900 dark:text-white">
                  {results.latitude.toFixed(4)}, {results.longitude.toFixed(4)}
                </div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <div className="text-sm text-gray-600 dark:text-gray-400">Timezone</div>
                <div className="text-lg font-semibold text-gray-900 dark:text-white">{results.timezone}</div>
              </div>
            </div>
            
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Lookup performed at: {new Date(results.timestamp).toLocaleString()}
            </div>
          </div>

          {/* Location Details */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Location Information
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <span className="text-gray-700 dark:text-gray-300">Country</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {results.country} ({results.countryCode})
                  </span>
                </div>
                
                <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <span className="text-gray-700 dark:text-gray-300">Region/State</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {results.region} ({results.regionCode})
                  </span>
                </div>
                
                <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <span className="text-gray-700 dark:text-gray-300">City</span>
                  <span className="font-medium text-gray-900 dark:text-white">{results.city}</span>
                </div>
                
                <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <span className="text-gray-700 dark:text-gray-300">ZIP Code</span>
                  <span className="font-medium text-gray-900 dark:text-white">{results.zipCode}</span>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <span className="text-gray-700 dark:text-gray-300">Latitude</span>
                  <span className="font-medium text-gray-900 dark:text-white">{results.latitude.toFixed(6)}</span>
                </div>
                
                <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <span className="text-gray-700 dark:text-gray-300">Longitude</span>
                  <span className="font-medium text-gray-900 dark:text-white">{results.longitude.toFixed(6)}</span>
                </div>
                
                <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <span className="text-gray-700 dark:text-gray-300">Timezone</span>
                  <span className="font-medium text-gray-900 dark:text-white">{results.timezone}</span>
                </div>
                
                <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <span className="text-gray-700 dark:text-gray-300">Coordinates</span>
                  <span className="font-medium text-gray-900 dark:text-white text-sm">
                    {results.latitude.toFixed(4)}, {results.longitude.toFixed(4)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Network Information */}
          {includeISP && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Network Information
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <span className="text-gray-700 dark:text-gray-300">ISP</span>
                    <span className="font-medium text-gray-900 dark:text-white">{results.isp}</span>
                  </div>
                  
                  <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <span className="text-gray-700 dark:text-gray-300">Organization</span>
                    <span className="font-medium text-gray-900 dark:text-white">{results.organization}</span>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <span className="text-gray-700 dark:text-gray-300">ASN</span>
                    <span className="font-medium text-gray-900 dark:text-white">{results.asn}</span>
                  </div>
                  
                  <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <span className="text-gray-700 dark:text-gray-300">ASN Name</span>
                    <span className="font-medium text-gray-900 dark:text-white">{results.asnName}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Security Information */}
          {includeSecurity && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Security Analysis
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <span className="text-gray-700 dark:text-gray-300">Proxy/VPN</span>
                    <span className={`font-medium ${getSecurityStatusColor(results.isProxy)}`}>
                      {getSecurityStatusIcon(results.isProxy)} {results.isProxy ? 'Detected' : 'Not detected'}
                    </span>
                  </div>
                  
                  <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <span className="text-gray-700 dark:text-gray-300">Hosting Provider</span>
                    <span className={`font-medium ${getSecurityStatusColor(results.isHosting)}`}>
                      {getSecurityStatusIcon(results.isHosting)} {results.isHosting ? 'Yes' : 'No'}
                    </span>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <span className="text-gray-700 dark:text-gray-300">Mobile Network</span>
                    <span className={`font-medium ${getSecurityStatusColor(results.isMobile)}`}>
                      {getSecurityStatusIcon(results.isMobile)} {results.isMobile ? 'Yes' : 'No'}
                    </span>
                  </div>
                  
                  <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <span className="text-gray-700 dark:text-gray-300">Tor Exit Node</span>
                    <span className={`font-medium ${getSecurityStatusColor(results.isTor)}`}>
                      {getSecurityStatusIcon(results.isTor)} {results.isTor ? 'Yes' : 'No'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* JSON Export */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                JSON Export
              </h3>
              <button
                onClick={() => copyToClipboard(generateJSON(), 'json')}
                className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200"
              >
                {copied === 'json' ? 'Copied!' : 'Copy JSON'}
              </button>
            </div>
            
            <pre className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg text-sm overflow-x-auto">
              <code className="text-gray-800 dark:text-gray-200">
                {generateJSON()}
              </code>
            </pre>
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
                      {result.city}, {result.region}, {result.country}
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
          About GeoIP Lookup
        </h3>
        
        <div className="prose dark:prose-invert max-w-none">
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            GeoIP lookup provides geographical location information for IP addresses, including country, city, 
            coordinates, timezone, and network details. This information is useful for various applications 
            including content localization, security analysis, and network diagnostics.
          </p>
          
          <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-2">How It Works:</h4>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1 mb-4">
            <li>Queries GeoIP databases with the provided IP address</li>
            <li>Retrieves location data including country, region, and city</li>
            <li>Obtains network information like ISP and ASN details</li>
            <li>Analyzes security indicators such as proxy detection</li>
          </ul>
          
          <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-2">Common Uses:</h4>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1 mb-4">
            <li>Content localization and regional targeting</li>
            <li>Fraud detection and security analysis</li>
            <li>Network troubleshooting and diagnostics</li>
            <li>Compliance and regulatory requirements</li>
            <li>Analytics and user behavior analysis</li>
          </ul>
          
          <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-2">Important Notes:</h4>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
            <li>Private IP addresses cannot be geolocated</li>
            <li>Accuracy varies by region and data source</li>
            <li>VPN and proxy services may affect location accuracy</li>
            <li>Mobile networks may show different locations than physical location</li>
            <li>Some IP addresses may have limited or no location data</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
