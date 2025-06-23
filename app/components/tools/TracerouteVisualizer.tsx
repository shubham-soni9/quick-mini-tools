"use client";

import { useState, useEffect, useRef } from 'react';
import ToolFAQ from './ToolFAQ';
import { getToolById } from '../tools-categories';

interface Hop {
  number: number;
  ip: string;
  hostname: string | null;
  responseTime: number;
  status: 'success' | 'timeout' | 'error';
  ttl: number;
  country?: string;
  isp?: string;
  location?: string;
}

interface TracerouteResult {
  target: string;
  hops: Hop[];
  totalHops: number;
  successfulHops: number;
  failedHops: number;
  startTime: string;
  endTime: string;
  duration: number;
  maxResponseTime: number;
  avgResponseTime: number;
}

interface TracerouteConfig {
  maxHops: number;
  timeout: number;
  retries: number;
  packetSize: number;
  showLocation: boolean;
  showISP: boolean;
}

export default function TracerouteVisualizer() {
  const [target, setTarget] = useState<string>('');
  const [isRunning, setIsRunning] = useState(false);
  const [results, setResults] = useState<TracerouteResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<null | 'summary' | 'path'>(null);
  const [history, setHistory] = useState<TracerouteResult[]>([]);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [config, setConfig] = useState<TracerouteConfig>({
    maxHops: 30,
    timeout: 5000,
    retries: 3,
    packetSize: 64,
    showLocation: true,
    showISP: true
  });
  const [showMap, setShowMap] = useState(true);
  const [autoScroll, setAutoScroll] = useState(true);
  
  const resultsEndRef = useRef<HTMLDivElement>(null);

  const validateTarget = (target: string): boolean => {
    if (!target.trim()) return false;
    
    // Basic validation for IP addresses and hostnames
    const ipv4Regex = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
    const hostnameRegex = /^[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
    
    return ipv4Regex.test(target) || hostnameRegex.test(target);
  };

  const simulateHop = async (hopNumber: number, target: string): Promise<Hop> => {
    // Simulate network hop with realistic characteristics
    const baseLatency = hopNumber * 10 + Math.random() * 20; // Latency increases with hop distance
    const jitter = (Math.random() - 0.5) * 10; // ±5ms jitter
    const responseTime = Math.max(1, baseLatency + jitter);
    
    // Simulate packet loss (higher chance for distant hops)
    const packetLoss = Math.random() < (0.02 + hopNumber * 0.01);
    
    // Simulate timeout (higher chance for distant hops)
    const timeout = Math.random() < (0.01 + hopNumber * 0.005);
    
    await new Promise(resolve => window.setTimeout(resolve, Math.min(responseTime, 100)));
    
    if (timeout) {
      return {
        number: hopNumber,
        ip: '*',
        hostname: null,
        responseTime: config.timeout,
        status: 'timeout',
        ttl: 255 - hopNumber
      };
    }
    
    if (packetLoss) {
      return {
        number: hopNumber,
        ip: '*',
        hostname: null,
        responseTime: 0,
        status: 'error',
        ttl: 255 - hopNumber
      };
    }
    
    // Generate realistic hop data
    const hopIPs = [
      '192.168.1.1', '10.0.0.1', '172.16.0.1', '192.168.0.1',
      '203.0.113.1', '198.51.100.1', '192.0.2.1', '203.0.113.2',
      '198.51.100.2', '192.0.2.2', '203.0.113.3', '198.51.100.3',
      '192.0.2.3', '203.0.113.4', '198.51.100.4', '192.0.2.4'
    ];
    
    const isps = [
      'Comcast Corporation', 'Verizon Communications', 'AT&T Inc.',
      'Charter Communications', 'Cox Communications', 'CenturyLink',
      'Frontier Communications', 'Windstream Communications'
    ];
    
    const countries = ['United States', 'Canada', 'United Kingdom', 'Germany', 'France'];
    const cities = ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia'];
    
    const ip = hopIPs[hopNumber % hopIPs.length] || `192.168.${Math.floor(hopNumber / 256)}.${hopNumber % 256}`;
    const hostname = hopNumber === config.maxHops ? target : `router-${hopNumber}.isp.com`;
    
    return {
      number: hopNumber,
      ip,
      hostname,
      responseTime: Math.round(responseTime),
      status: 'success',
      ttl: 255 - hopNumber,
      country: config.showLocation ? countries[hopNumber % countries.length] : undefined,
      isp: config.showISP ? isps[hopNumber % isps.length] : undefined,
      location: config.showLocation ? cities[hopNumber % cities.length] : undefined
    };
  };

  const startTraceroute = async () => {
    if (!target.trim()) {
      setError('Please enter a target hostname or IP address');
      return;
    }

    if (!validateTarget(target.trim())) {
      setError('Please enter a valid hostname or IP address');
      return;
    }

    try {
      setIsRunning(true);
      setError(null);
      setResults(null);

      const startTime = new Date();
      const hops: Hop[] = [];
      const normalizedTarget = target.trim();

      for (let hopNumber = 1; hopNumber <= config.maxHops; hopNumber++) {
        if (!isRunning) break; // Allow stopping mid-traceroute

        const hop = await simulateHop(hopNumber, normalizedTarget);
        hops.push(hop);
        
        // Update results in real-time
        setResults({
          target: normalizedTarget,
          hops: [...hops],
          totalHops: hops.length,
          successfulHops: hops.filter(h => h.status === 'success').length,
          failedHops: hops.filter(h => h.status !== 'success').length,
          startTime: startTime.toISOString(),
          endTime: new Date().toISOString(),
          duration: new Date().getTime() - startTime.getTime(),
          maxResponseTime: Math.max(...hops.filter(h => h.status === 'success').map(h => h.responseTime)),
          avgResponseTime: Math.round(
            hops.filter(h => h.status === 'success')
              .reduce((sum, h) => sum + h.responseTime, 0) / 
            Math.max(1, hops.filter(h => h.status === 'success').length)
          )
        });

        // Auto-scroll to bottom
        if (autoScroll && resultsEndRef.current) {
          resultsEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }

        // Stop if we reached the target
        if (hop.hostname === normalizedTarget || hop.ip === normalizedTarget) {
          break;
        }

        // Wait between hops
        await new Promise(resolve => window.setTimeout(resolve, 200));
      }

      const endTime = new Date();
      const finalResult: TracerouteResult = {
        target: normalizedTarget,
        hops,
        totalHops: hops.length,
        successfulHops: hops.filter(h => h.status === 'success').length,
        failedHops: hops.filter(h => h.status !== 'success').length,
        startTime: startTime.toISOString(),
        endTime: endTime.toISOString(),
        duration: endTime.getTime() - startTime.getTime(),
        maxResponseTime: Math.max(...hops.filter(h => h.status === 'success').map(h => h.responseTime)),
        avgResponseTime: Math.round(
          hops.filter(h => h.status === 'success')
            .reduce((sum, h) => sum + h.responseTime, 0) / 
          Math.max(1, hops.filter(h => h.status === 'success').length)
        )
      };

      setResults(finalResult);
      
      // Add to history
      setHistory(prev => [finalResult, ...prev.slice(0, 9)]); // Keep last 10 results

    } catch (err) {
      setError('Failed to perform traceroute. Please try again.');
    } finally {
      setIsRunning(false);
    }
  };

  const stopTraceroute = () => {
    setIsRunning(false);
  };

  const copyToClipboard = async (text: string, type: 'summary' | 'path') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(type);
      window.setTimeout(() => setCopied(null), 2000);
    } catch (err) {
      console.error('Failed to copy to clipboard:', err);
    }
  };

  const getStatusColor = (status: string): string => {
    switch (status) {
      case 'success': return 'text-green-600';
      case 'timeout': return 'text-yellow-600';
      case 'error': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getStatusIcon = (status: string): string => {
    switch (status) {
      case 'success': return '✅';
      case 'timeout': return '⏰';
      case 'error': return '❌';
      default: return '❓';
    }
  };

  const generateSummary = (): string => {
    if (!results) return '';
    
    return `Traceroute to ${results.target}
Hops: ${results.totalHops} total, ${results.successfulHops} successful, ${results.failedHops} failed
Max Response Time: ${results.maxResponseTime}ms
Average Response Time: ${results.avgResponseTime}ms
Duration: ${Math.round(results.duration / 1000)}s
Start: ${new Date(results.startTime).toLocaleString()}
End: ${new Date(results.endTime).toLocaleString()}`;
  };

  const generatePath = (): string => {
    if (!results) return '';
    
    return results.hops.map(hop => {
      if (hop.status === 'success') {
        return `${hop.number}  ${hop.ip} (${hop.hostname || 'unknown'})  ${hop.responseTime}ms`;
      } else if (hop.status === 'timeout') {
        return `${hop.number}  *  Request timed out.`;
      } else {
        return `${hop.number}  *  Request failed.`;
      }
    }).join('\n');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !isRunning) {
      startTraceroute();
    }
  };

  const quickTargets = [
    '8.8.8.8',      // Google DNS
    '1.1.1.1',      // Cloudflare DNS
    '208.67.222.222', // OpenDNS
    'google.com',   // Google
    'github.com',   // GitHub
    'stackoverflow.com' // Stack Overflow
  ];

  return (
    <div className="space-y-6">
      {/* Input Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Traceroute Visualizer Tool
        </h2>
        
        <div className="space-y-4">
          <div>
            <label htmlFor="target" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Target Hostname or IP Address
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                id="target"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Enter target (e.g., google.com or 8.8.8.8)"
                className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                disabled={isRunning}
              />
              <button
                onClick={isRunning ? stopTraceroute : startTraceroute}
                className={`px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                  isRunning 
                    ? 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500' 
                    : 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500'
                }`}
              >
                {isRunning ? 'Stop' : 'Start Traceroute'}
              </button>
            </div>
          </div>

          {/* Quick Target Buttons */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Quick Targets
            </label>
            <div className="flex flex-wrap gap-2">
              {quickTargets.map((quickTarget) => (
                <button
                  key={quickTarget}
                  onClick={() => {
                    setTarget(quickTarget);
                    if (!isRunning) {
                      startTraceroute();
                    }
                  }}
                  disabled={isRunning}
                  className="px-3 py-1 text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors disabled:opacity-50"
                >
                  {quickTarget}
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
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">
                      Max Hops
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="64"
                      value={config.maxHops}
                      onChange={(e) => setConfig(prev => ({ ...prev, maxHops: Number(e.target.value) }))}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm dark:bg-gray-600 dark:text-white"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">
                      Timeout (ms)
                    </label>
                    <input
                      type="number"
                      min="1000"
                      max="30000"
                      step="1000"
                      value={config.timeout}
                      onChange={(e) => setConfig(prev => ({ ...prev, timeout: Number(e.target.value) }))}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm dark:bg-gray-600 dark:text-white"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">
                      Retries
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="10"
                      value={config.retries}
                      onChange={(e) => setConfig(prev => ({ ...prev, retries: Number(e.target.value) }))}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm dark:bg-gray-600 dark:text-white"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">
                      Packet Size (bytes)
                    </label>
                    <input
                      type="number"
                      min="32"
                      max="65507"
                      step="1"
                      value={config.packetSize}
                      onChange={(e) => setConfig(prev => ({ ...prev, packetSize: Number(e.target.value) }))}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm dark:bg-gray-600 dark:text-white"
                    />
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="showLocation"
                      checked={config.showLocation}
                      onChange={(e) => setConfig(prev => ({ ...prev, showLocation: e.target.checked }))}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <label htmlFor="showLocation" className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                      Show location information
                    </label>
                  </div>
                  
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="showISP"
                      checked={config.showISP}
                      onChange={(e) => setConfig(prev => ({ ...prev, showISP: e.target.checked }))}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <label htmlFor="showISP" className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                      Show ISP information
                    </label>
                  </div>
                  
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="showMap"
                      checked={showMap}
                      onChange={(e) => setShowMap(e.target.checked)}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <label htmlFor="showMap" className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                      Show network path visualization
                    </label>
                  </div>
                  
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="autoScroll"
                      checked={autoScroll}
                      onChange={(e) => setAutoScroll(e.target.checked)}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <label htmlFor="autoScroll" className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                      Auto-scroll results
                    </label>
                  </div>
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
          {/* Statistics Card */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Traceroute Statistics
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
                <div className="text-sm text-gray-600 dark:text-gray-400">Target</div>
                <div className="text-lg font-semibold text-gray-900 dark:text-white">{results.target}</div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <div className="text-sm text-gray-600 dark:text-gray-400">Hops</div>
                <div className="text-lg font-semibold text-gray-900 dark:text-white">
                  {results.successfulHops}/{results.totalHops} ({results.failedHops} failed)
                </div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <div className="text-sm text-gray-600 dark:text-gray-400">Avg Response</div>
                <div className="text-lg font-semibold text-gray-900 dark:text-white">{results.avgResponseTime}ms</div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <div className="text-sm text-gray-600 dark:text-gray-400">Duration</div>
                <div className="text-lg font-semibold text-gray-900 dark:text-white">{Math.round(results.duration / 1000)}s</div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="text-gray-700 dark:text-gray-300">Max Response Time</span>
                <span className="font-medium text-gray-900 dark:text-white">{results.maxResponseTime}ms</span>
              </div>
              <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="text-gray-700 dark:text-gray-300">Failed Hops</span>
                <span className="font-medium text-gray-900 dark:text-white">{results.failedHops}</span>
              </div>
              <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="text-gray-700 dark:text-gray-300">Success Rate</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {Math.round((results.successfulHops / results.totalHops) * 100)}%
                </span>
              </div>
            </div>
          </div>

          {/* Network Path Visualization */}
          {showMap && results.hops.length > 0 && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Network Path Visualization
              </h3>
              
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6">
                <div className="flex flex-col space-y-4">
                  {results.hops.map((hop, index) => (
                    <div key={index} className="flex items-center">
                      {/* Hop Number */}
                      <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mr-4">
                        <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                          {hop.number}
                        </span>
                      </div>
                      
                      {/* Connection Line */}
                      {index < results.hops.length - 1 && (
                        <div className="w-0.5 h-8 bg-gray-300 dark:bg-gray-600 mx-6"></div>
                      )}
                      
                      {/* Hop Details */}
                      <div className="flex-1 bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-600">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <span className={`text-lg ${getStatusColor(hop.status)}`}>
                              {getStatusIcon(hop.status)}
                            </span>
                            <div>
                              <div className="font-medium text-gray-900 dark:text-white">
                                {hop.ip === '*' ? 'No response' : hop.ip}
                              </div>
                              {hop.hostname && hop.ip !== '*' && (
                                <div className="text-sm text-gray-600 dark:text-gray-400">
                                  {hop.hostname}
                                </div>
                              )}
                            </div>
                          </div>
                          
                          <div className="text-right">
                            {hop.status === 'success' ? (
                              <div className="text-green-600 font-medium">{hop.responseTime}ms</div>
                            ) : hop.status === 'timeout' ? (
                              <div className="text-yellow-600 font-medium">Timeout</div>
                            ) : (
                              <div className="text-red-600 font-medium">Failed</div>
                            )}
                            
                            {hop.status === 'success' && (
                              <div className="text-xs text-gray-500 dark:text-gray-400">
                                TTL: {hop.ttl}
                              </div>
                            )}
                          </div>
                        </div>
                        
                        {/* Additional Info */}
                        {(hop.country || hop.isp || hop.location) && (
                          <div className="mt-2 pt-2 border-t border-gray-200 dark:border-gray-600">
                            <div className="flex flex-wrap gap-2 text-xs text-gray-600 dark:text-gray-400">
                              {hop.country && <span>🌍 {hop.country}</span>}
                              {hop.location && <span>📍 {hop.location}</span>}
                              {hop.isp && <span>🏢 {hop.isp}</span>}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Traceroute Results */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Traceroute Results
              </h3>
              <button
                onClick={() => copyToClipboard(generatePath(), 'path')}
                className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200"
              >
                {copied === 'path' ? 'Copied!' : 'Copy Path'}
              </button>
            </div>
            
            <div className="max-h-96 overflow-y-auto bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
              <div className="space-y-2">
                {results.hops.map((hop, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-white dark:bg-gray-800 rounded">
                    <div className="flex items-center space-x-3">
                      <span className={`text-sm font-medium ${getStatusColor(hop.status)}`}>
                        {getStatusIcon(hop.status)}
                      </span>
                      <span className="text-sm text-gray-900 dark:text-white">
                        #{hop.number}
                      </span>
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {hop.ip === '*' ? 'No response' : hop.ip}
                      </span>
                      {hop.hostname && hop.ip !== '*' && (
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          ({hop.hostname})
                        </span>
                      )}
                    </div>
                    
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {hop.status === 'success' ? (
                        <>
                          <span className="text-green-600">{hop.responseTime}ms</span>
                          <span className="ml-2">TTL={hop.ttl}</span>
                        </>
                      ) : hop.status === 'timeout' ? (
                        <span className="text-yellow-600">Request timed out</span>
                      ) : (
                        <span className="text-red-600">Request failed</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <div ref={resultsEndRef} />
            </div>
          </div>
        </div>
      )}

      {/* History Section */}
      {history.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Recent Traceroutes
          </h3>
          
          <div className="space-y-2">
            {history.map((tracerouteResult, index) => (
              <div
                key={index}
                onClick={() => {
                  setTarget(tracerouteResult.target);
                  if (!isRunning) {
                    startTraceroute();
                  }
                }}
                className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-gray-900 dark:text-white">{tracerouteResult.target}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {tracerouteResult.successfulHops}/{tracerouteResult.totalHops} hops - Avg: {tracerouteResult.avgResponseTime}ms
                    </div>
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {new Date(tracerouteResult.startTime).toLocaleTimeString()}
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
          About Traceroute Visualizer
        </h3>
        
        <div className="prose dark:prose-invert max-w-none">
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Traceroute visualizer maps the network path between your location and a target host, showing 
            each hop (router) along the way. This tool helps diagnose network routing issues, identify 
            bottlenecks, and understand network topology.
          </p>
          
          <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-2">How It Works:</h4>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1 mb-4">
            <li>Sends packets with incrementing TTL values to trace the route</li>
            <li>Each router decrements TTL and sends back an ICMP error when TTL reaches zero</li>
            <li>Records the IP address and response time of each hop</li>
            <li>Visualizes the complete network path to the target</li>
          </ul>
          
          <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-2">Common Uses:</h4>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1 mb-4">
            <li>Network troubleshooting and diagnostics</li>
            <li>Identifying routing bottlenecks and congestion</li>
            <li>Understanding network topology and ISP routing</li>
            <li>Detecting network security issues and firewalls</li>
            <li>Monitoring network performance and latency</li>
          </ul>
          
          <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-2">Important Notes:</h4>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
            <li>This is a simulation - real traceroute requires system-level access</li>
            <li>Some routers may not respond to traceroute packets</li>
            <li>Firewalls and security policies may block traceroute</li>
            <li>Response times may vary based on network conditions</li>
            <li>Not all hops may be visible due to network configuration</li>
          </ul>
        </div>
      </div>
    </div>
  );
} 