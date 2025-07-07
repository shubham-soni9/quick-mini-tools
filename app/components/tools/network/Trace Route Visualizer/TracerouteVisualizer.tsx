"use client";

import { useState, useEffect, useRef } from 'react';

import { getToolById } from '@/app/components/tools-categories';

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
  const [isCalculated, setIsCalculated] = useState(false);
  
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
      setIsCalculated(false);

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
      setIsCalculated(true);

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
      case 'success': return 'text-success';
      case 'timeout': return 'text-warning';
      case 'error': return 'text-error';
      default: return 'text-base-content/60';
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

  const clearAll = () => {
    setTarget('');
    setResults(null);
    setError(null);
    setIsCalculated(false);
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
    <div className="space-y-3 mx-auto">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            {/* Target Input */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Target Hostname or IP Address</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="text"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Enter target (e.g., google.com or 8.8.8.8)"
                className="input input-bordered w-full"
                disabled={isRunning}
              />
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Enter a hostname or IP address to trace the network path
                </span>
              </div>
            </div>

            {/* Quick Target Buttons */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Quick Targets</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {quickTargets.map((quickTarget) => (
                  <button
                    key={quickTarget}
                    onClick={() => {
                      setTarget(quickTarget);
                      // Start traceroute immediately when clicking on quick target
                      setTimeout(() => {
                        if (!isRunning) {
                          startTraceroute();
                        }
                      }, 100);
                    }}
                    disabled={isRunning}
                    className="btn btn-outline btn-xs"
                  >
                    {quickTarget}
                  </button>
                ))}
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Target: ${results?.target}\nHops: ${results?.successfulHops}/${results?.totalHops}\nAvg: ${results?.avgResponseTime}ms`,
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
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Max Hops</span>
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="64"
                      value={config.maxHops}
                      onChange={(e) => setConfig(prev => ({ ...prev, maxHops: Number(e.target.value) }))}
                      className="input input-bordered w-full"
                    />
                  </div>
                  
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Timeout (ms)</span>
                    </label>
                    <input
                      type="number"
                      min="1000"
                      max="30000"
                      step="1000"
                      value={config.timeout}
                      onChange={(e) => setConfig(prev => ({ ...prev, timeout: Number(e.target.value) }))}
                      className="input input-bordered w-full"
                    />
                  </div>
                  
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Retries</span>
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="10"
                      value={config.retries}
                      onChange={(e) => setConfig(prev => ({ ...prev, retries: Number(e.target.value) }))}
                      className="input input-bordered w-full"
                    />
                  </div>
                  
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Packet Size (bytes)</span>
                    </label>
                    <input
                      type="number"
                      min="32"
                      max="65507"
                      step="1"
                      value={config.packetSize}
                      onChange={(e) => setConfig(prev => ({ ...prev, packetSize: Number(e.target.value) }))}
                      className="input input-bordered w-full"
                    />
                  </div>
                </div>
                
                <div className="flex flex-wrap items-center gap-4">
                  <div className="form-control">
                    <label className="label cursor-pointer">
                      <span className="label-text font-medium text-base-content">Show location info</span>
                      <input
                        type="checkbox"
                        checked={config.showLocation}
                        onChange={(e) => setConfig(prev => ({ ...prev, showLocation: e.target.checked }))}
                        className="checkbox checkbox-primary"
                      />
                    </label>
                  </div>
                  
                  <div className="form-control">
                    <label className="label cursor-pointer">
                      <span className="label-text font-medium text-base-content">Show ISP info</span>
                      <input
                        type="checkbox"
                        checked={config.showISP}
                        onChange={(e) => setConfig(prev => ({ ...prev, showISP: e.target.checked }))}
                        className="checkbox checkbox-primary"
                      />
                    </label>
                  </div>
                  
                  <div className="form-control">
                    <label className="label cursor-pointer">
                      <span className="label-text font-medium text-base-content">Show path visualization</span>
                      <input
                        type="checkbox"
                        checked={showMap}
                        onChange={(e) => setShowMap(e.target.checked)}
                        className="checkbox checkbox-primary"
                      />
                    </label>
                  </div>
                  
                  <div className="form-control">
                    <label className="label cursor-pointer">
                      <span className="label-text font-medium text-base-content">Auto-scroll results</span>
                      <input
                        type="checkbox"
                        checked={autoScroll}
                        onChange={(e) => setAutoScroll(e.target.checked)}
                        className="checkbox checkbox-primary"
                      />
                    </label>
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
          {/* Traceroute Button */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <button
                onClick={isRunning ? stopTraceroute : startTraceroute}
                className={`btn w-full btn-lg ${
                  isRunning 
                    ? 'btn-error' 
                    : 'btn-primary'
                }`}
                disabled={!target.trim()}
              >
                {isRunning ? (
                  <>
                    <span className="loading loading-spinner loading-sm"></span>
                    Stop Traceroute
                  </>
                ) : (
                  <>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    Start Traceroute
                  </>
                )}
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter a target and click Start Traceroute to begin
                </p>
              )}
            </div>
          </div>

          {/* Results Summary - Only show when calculated */}
          {isCalculated && results && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Traceroute Statistics</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Target:</span>
                    <span className="font-bold text-lg text-primary">{results.target}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Hops:</span>
                    <span className="font-semibold">{results.successfulHops}/{results.totalHops} ({results.failedHops} failed)</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Avg Response:</span>
                    <span className="font-semibold">{results.avgResponseTime}ms</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Duration:</span>
                    <span className="font-semibold">{Math.round(results.duration / 1000)}s</span>
                  </div>
                  <div className="divider"></div>
                  <div className="text-sm text-base-content/60">
                    Trace completed at: {new Date(results.endTime).toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Quick Actions - Only show when calculated */}
          {isCalculated && results && results.hops.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Quick Actions</h3>
                <div className="space-y-2">
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => copyToClipboard(generatePath(), 'path')}
                      className="btn btn-outline btn-sm"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      Copy Path
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Statistics Details */}
      {isCalculated && results && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Detailed Statistics</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex justify-between p-3 bg-base-200/50 rounded-lg">
                <span className="text-base-content/70">Max Response Time</span>
                <span className="font-medium text-base-content">{results.maxResponseTime}ms</span>
              </div>
              <div className="flex justify-between p-3 bg-base-200/50 rounded-lg">
                <span className="text-base-content/70">Failed Hops</span>
                <span className="font-medium text-base-content">{results.failedHops}</span>
              </div>
              <div className="flex justify-between p-3 bg-base-200/50 rounded-lg">
                <span className="text-base-content/70">Success Rate</span>
                <span className="font-medium text-base-content">
                  {Math.round((results.successfulHops / results.totalHops) * 100)}%
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Network Path Visualization */}
      {isCalculated && showMap && results && results.hops.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Network Path Visualization</h3>
            
            <div className="bg-base-200/50 rounded-lg p-6">
              <div className="flex flex-col space-y-4">
                {results.hops.map((hop, index) => (
                  <div key={index} className="flex items-center">
                    {/* Hop Number */}
                    <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mr-4">
                      <span className="text-sm font-semibold text-primary">
                        {hop.number}
                      </span>
                    </div>
                    
                    {/* Connection Line */}
                    {index < results.hops.length - 1 && (
                      <div className="w-0.5 h-8 bg-base-content/20 mx-6"></div>
                    )}
                    
                    {/* Hop Details */}
                    <div className="flex-1 bg-base-100 rounded-lg p-4 border border-base-300">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <span className={`text-lg ${getStatusColor(hop.status)}`}>
                            {getStatusIcon(hop.status)}
                          </span>
                          <div>
                            <div className="font-medium text-base-content">
                              {hop.ip === '*' ? 'No response' : hop.ip}
                            </div>
                            {hop.hostname && hop.ip !== '*' && (
                              <div className="text-sm text-base-content/60">
                                {hop.hostname}
                              </div>
                            )}
                          </div>
                        </div>
                        
                        <div className="text-right">
                          {hop.status === 'success' ? (
                            <div className="text-success font-medium">{hop.responseTime}ms</div>
                          ) : hop.status === 'timeout' ? (
                            <div className="text-warning font-medium">Timeout</div>
                          ) : (
                            <div className="text-error font-medium">Failed</div>
                          )}
                          
                          {hop.status === 'success' && (
                            <div className="text-xs text-base-content/40">
                              TTL: {hop.ttl}
                            </div>
                          )}
                        </div>
                      </div>
                      
                      {/* Additional Info */}
                      {(hop.country || hop.isp || hop.location) && (
                        <div className="mt-2 pt-2 border-t border-base-300">
                          <div className="flex flex-wrap gap-2 text-xs text-base-content/60">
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
        </div>
      )}

      {/* Traceroute Results */}
      {isCalculated && results && results.hops.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Traceroute Results</h3>
            
            <div className="max-h-96 overflow-y-auto bg-base-200/50 rounded-lg p-4">
              <div className="space-y-2">
                {results.hops.map((hop, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-base-100 rounded">
                    <div className="flex items-center space-x-3">
                      <span className={`text-sm font-medium ${getStatusColor(hop.status)}`}>
                        {getStatusIcon(hop.status)}
                      </span>
                      <span className="text-sm text-base-content">
                        #{hop.number}
                      </span>
                      <span className="text-sm text-base-content/60">
                        {hop.ip === '*' ? 'No response' : hop.ip}
                      </span>
                      {hop.hostname && hop.ip !== '*' && (
                        <span className="text-sm text-base-content/40">
                          ({hop.hostname})
                        </span>
                      )}
                    </div>
                    
                    <div className="text-sm text-base-content/60">
                      {hop.status === 'success' ? (
                        <>
                          <span className="text-success">{hop.responseTime}ms</span>
                          <span className="ml-2">TTL={hop.ttl}</span>
                        </>
                      ) : hop.status === 'timeout' ? (
                        <span className="text-warning">Request timed out</span>
                      ) : (
                        <span className="text-error">Request failed</span>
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

      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">
            About Traceroute Visualizer
          </h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Traceroute visualizer maps the network path between your location and a target host, showing 
              each hop (router) along the way. This tool helps diagnose network routing issues, identify 
              bottlenecks, and understand network topology.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">How It Works:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Sends packets with incrementing TTL values to trace the route</li>
                  <li>• Each router decrements TTL and sends back an ICMP error when TTL reaches zero</li>
                  <li>• Records the IP address and response time of each hop</li>
                  <li>• Visualizes the complete network path to the target</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Common Uses:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Network troubleshooting and diagnostics</li>
                  <li>• Identifying routing bottlenecks and congestion</li>
                  <li>• Understanding network topology and ISP routing</li>
                  <li>• Detecting network security issues and firewalls</li>
                  <li>• Monitoring network performance and latency</li>
                </ul>
              </div>
            </div>
            <div className="alert alert-info">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              <span>This is a simulation - real traceroute requires system-level access. Some routers may not respond to traceroute packets.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 
