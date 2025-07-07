"use client";

import { useState, useEffect, useRef } from 'react';

import { getToolById } from '@/app/components/tools-categories';

interface PingResult {
  sequence: number;
  target: string;
  responseTime: number;
  status: 'success' | 'timeout' | 'error';
  timestamp: string;
  ttl?: number;
  bytes?: number;
}

interface PingStats {
  target: string;
  totalPings: number;
  successfulPings: number;
  failedPings: number;
  minResponseTime: number;
  maxResponseTime: number;
  avgResponseTime: number;
  packetLoss: number;
  startTime: string;
  endTime: string;
  duration: number;
}

interface PingConfig {
  count: number;
  interval: number;
  timeout: number;
  packetSize: number;
  ttl: number;
}

export default function PingSimulator() {
  const [target, setTarget] = useState<string>('');
  const [isRunning, setIsRunning] = useState(false);
  const [results, setResults] = useState<PingResult[]>([]);
  const [stats, setStats] = useState<PingStats | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<null | 'summary' | 'results'>(null);
  const [history, setHistory] = useState<PingStats[]>([]);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [config, setConfig] = useState<PingConfig>({
    count: 10,
    interval: 1000,
    timeout: 5000,
    packetSize: 64,
    ttl: 64
  });
  const [showChart, setShowChart] = useState(true);
  const [autoScroll, setAutoScroll] = useState(true);
  const [isCalculated, setIsCalculated] = useState(false);
  
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const resultsEndRef = useRef<HTMLDivElement>(null);

  const validateTarget = (target: string): boolean => {
    if (!target.trim()) return false;
    
    // Basic validation for IP addresses and hostnames
    const ipv4Regex = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
    const hostnameRegex = /^[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
    
    return ipv4Regex.test(target) || hostnameRegex.test(target);
  };

  const simulatePing = async (target: string, sequence: number): Promise<PingResult> => {
    const startTime = Date.now();
    
    // Simulate network latency and potential failures
    const baseLatency = Math.random() * 50 + 10; // 10-60ms base latency
    const jitter = (Math.random() - 0.5) * 20; // ±10ms jitter
    const responseTime = Math.max(1, baseLatency + jitter);
    
    // Simulate packet loss (5% chance)
    const packetLoss = Math.random() < 0.05;
    
    // Simulate timeout (2% chance)
    const timeout = Math.random() < 0.02;
    
    await new Promise(resolve => window.setTimeout(resolve, Math.min(responseTime, 100)));
    
    if (timeout) {
      return {
        sequence,
        target,
        responseTime: config.timeout,
        status: 'timeout',
        timestamp: new Date().toISOString()
      };
    }
    
    if (packetLoss) {
      return {
        sequence,
        target,
        responseTime: 0,
        status: 'error',
        timestamp: new Date().toISOString()
      };
    }
    
    return {
      sequence,
      target,
      responseTime: Math.round(responseTime),
      status: 'success',
      timestamp: new Date().toISOString(),
      ttl: config.ttl,
      bytes: config.packetSize
    };
  };

  const startPing = async () => {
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
      setResults([]);
      setStats(null);
      setIsCalculated(false);

      const startTime = new Date();
      const pingResults: PingResult[] = [];
      const normalizedTarget = target.trim();

      for (let i = 1; i <= config.count; i++) {
        if (!isRunning) break; // Allow stopping mid-ping

        const result = await simulatePing(normalizedTarget, i);
        pingResults.push(result);
        setResults([...pingResults]);

        // Auto-scroll to bottom
        if (autoScroll && resultsEndRef.current) {
          resultsEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }

        // Wait for interval (except for last ping)
        if (i < config.count) {
          await new Promise(resolve => window.setTimeout(resolve, config.interval));
        }
      }

      const endTime = new Date();
      const duration = endTime.getTime() - startTime.getTime();
      
      // Calculate statistics
      const successfulPings = pingResults.filter(r => r.status === 'success');
      const failedPings = pingResults.filter(r => r.status !== 'success');
      const responseTimes = successfulPings.map(r => r.responseTime);
      
      const pingStats: PingStats = {
        target: normalizedTarget,
        totalPings: pingResults.length,
        successfulPings: successfulPings.length,
        failedPings: failedPings.length,
        minResponseTime: responseTimes.length > 0 ? Math.min(...responseTimes) : 0,
        maxResponseTime: responseTimes.length > 0 ? Math.max(...responseTimes) : 0,
        avgResponseTime: responseTimes.length > 0 ? Math.round(responseTimes.reduce((a, b) => a + b, 0) / responseTimes.length) : 0,
        packetLoss: Math.round((failedPings.length / pingResults.length) * 100),
        startTime: startTime.toISOString(),
        endTime: endTime.toISOString(),
        duration
      };

      setStats(pingStats);
      setIsCalculated(true);
      
      // Add to history
      setHistory(prev => [pingStats, ...prev.slice(0, 9)]); // Keep last 10 results

    } catch (err) {
      setError('Failed to perform ping test. Please try again.');
    } finally {
      setIsRunning(false);
    }
  };

  const stopPing = () => {
    setIsRunning(false);
  };

  const copyToClipboard = async (text: string, type: 'summary' | 'results') => {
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
    if (!stats) return '';
    
    return `Ping Statistics for ${stats.target}
Packets: Sent = ${stats.totalPings}, Received = ${stats.successfulPings}, Lost = ${stats.failedPings} (${stats.packetLoss}% loss)
Approximate round trip times in milliseconds:
    Minimum = ${stats.minResponseTime}ms, Maximum = ${stats.maxResponseTime}ms, Average = ${stats.avgResponseTime}ms
Duration: ${Math.round(stats.duration / 1000)}s
Start: ${new Date(stats.startTime).toLocaleString()}
End: ${new Date(stats.endTime).toLocaleString()}`;
  };

  const generateResults = (): string => {
    if (!results.length) return '';
    
    return results.map(result => {
      if (result.status === 'success') {
        return `Reply from ${result.target}: bytes=${result.bytes} time=${result.responseTime}ms TTL=${result.ttl}`;
      } else if (result.status === 'timeout') {
        return `Request timed out.`;
      } else {
        return `Request failed.`;
      }
    }).join('\n');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !isRunning) {
      startPing();
    }
  };

  const clearAll = () => {
    setTarget('');
    setResults([]);
    setStats(null);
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

  // Calculate chart data
  const chartData = results.map((result, index) => ({
    sequence: result.sequence,
    responseTime: result.status === 'success' ? result.responseTime : 0,
    status: result.status
  }));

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
                  Enter a hostname or IP address to ping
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
                      // Start ping immediately when clicking on quick target
                      setTimeout(() => {
                        if (!isRunning) {
                          startPing();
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
                  `Target: ${stats?.target}\nPackets: ${stats?.successfulPings}/${stats?.totalPings} (${stats?.packetLoss}% loss)\nAvg: ${stats?.avgResponseTime}ms`,
                  'summary'
                )}
                disabled={!stats}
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
                      <span className="label-text font-medium text-base-content">Number of Pings</span>
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="100"
                      value={config.count}
                      onChange={(e) => setConfig(prev => ({ ...prev, count: Number(e.target.value) }))}
                      className="input input-bordered w-full"
                    />
                  </div>
                  
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Interval (ms)</span>
                    </label>
                    <input
                      type="number"
                      min="100"
                      max="10000"
                      step="100"
                      value={config.interval}
                      onChange={(e) => setConfig(prev => ({ ...prev, interval: Number(e.target.value) }))}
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
                
                <div className="flex items-center space-x-4">
                  <div className="form-control">
                    <label className="label cursor-pointer">
                      <span className="label-text font-medium text-base-content">Show response time chart</span>
                      <input
                        type="checkbox"
                        checked={showChart}
                        onChange={(e) => setShowChart(e.target.checked)}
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
          {/* Ping Button */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <button
                onClick={isRunning ? stopPing : startPing}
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
                    Stop Ping
                  </>
                ) : (
                  <>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    Start Ping
                  </>
                )}
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter a target and click Start Ping to begin
                </p>
              )}
            </div>
          </div>

          {/* Results Summary - Only show when calculated */}
          {isCalculated && stats && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Ping Statistics</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Target:</span>
                    <span className="font-bold text-lg text-primary">{stats.target}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Packets:</span>
                    <span className="font-semibold">{stats.successfulPings}/{stats.totalPings} ({stats.packetLoss}% loss)</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Avg Response:</span>
                    <span className="font-semibold">{stats.avgResponseTime}ms</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Duration:</span>
                    <span className="font-semibold">{Math.round(stats.duration / 1000)}s</span>
                  </div>
                  <div className="divider"></div>
                  <div className="text-sm text-base-content/60">
                    Test completed at: {new Date(stats.endTime).toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Quick Actions - Only show when calculated */}
          {isCalculated && results.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Quick Actions</h3>
                <div className="space-y-2">
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => copyToClipboard(generateResults(), 'results')}
                      className="btn btn-outline btn-sm"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      Copy Results
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Statistics Details */}
      {isCalculated && stats && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Detailed Statistics</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex justify-between p-3 bg-base-200/50 rounded-lg">
                <span className="text-base-content/70">Min Response Time</span>
                <span className="font-medium text-base-content">{stats.minResponseTime}ms</span>
              </div>
              <div className="flex justify-between p-3 bg-base-200/50 rounded-lg">
                <span className="text-base-content/70">Max Response Time</span>
                <span className="font-medium text-base-content">{stats.maxResponseTime}ms</span>
              </div>
              <div className="flex justify-between p-3 bg-base-200/50 rounded-lg">
                <span className="text-base-content/70">Packet Loss</span>
                <span className="font-medium text-base-content">{stats.packetLoss}%</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Response Time Chart */}
      {isCalculated && showChart && chartData.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Response Time Chart</h3>
            
            <div className="h-64 bg-base-200/50 rounded-lg p-4 overflow-x-auto">
              <div className="flex items-end h-full space-x-1 min-w-max">
                {chartData.map((data, index) => {
                  const maxResponseTime = Math.max(...chartData.map(d => d.responseTime));
                  const height = maxResponseTime > 0 ? (data.responseTime / maxResponseTime) * 100 : 0;
                  
                  return (
                    <div key={index} className="flex flex-col items-center">
                      <div 
                        className={`w-8 rounded-t ${
                          data.status === 'success' 
                            ? 'bg-success' 
                            : data.status === 'timeout' 
                              ? 'bg-warning' 
                              : 'bg-error'
                        }`}
                        style={{ height: `${Math.max(height, 4)}%` }}
                      />
                      <div className="text-xs text-base-content/60 mt-1">
                        {data.sequence}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            
            <div className="flex justify-center space-x-6 mt-4 text-sm text-base-content/60">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-success rounded mr-2"></div>
                Success
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-warning rounded mr-2"></div>
                Timeout
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-error rounded mr-2"></div>
                Failed
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Ping Results */}
      {isCalculated && results.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Ping Results</h3>
            
            <div className="max-h-96 overflow-y-auto bg-base-200/50 rounded-lg p-4">
              <div className="space-y-2">
                {results.map((result, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-base-100 rounded">
                    <div className="flex items-center space-x-3">
                      <span className={`text-sm font-medium ${getStatusColor(result.status)}`}>
                        {getStatusIcon(result.status)}
                      </span>
                      <span className="text-sm text-base-content">
                        #{result.sequence}
                      </span>
                      <span className="text-sm text-base-content/60">
                        {result.target}
                      </span>
                    </div>
                    
                    <div className="text-sm text-base-content/60">
                      {result.status === 'success' ? (
                        <>
                          <span className="text-success">{result.responseTime}ms</span>
                          <span className="ml-2">TTL={result.ttl}</span>
                        </>
                      ) : result.status === 'timeout' ? (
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

      {/* History Section */}
      {history.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Recent Ping Tests</h3>
            <div className="space-y-2">
              {history.map((pingStat, index) => (
                <div
                  key={index}
                  onClick={() => {
                    setTarget(pingStat.target);
                    // Start ping immediately when clicking on history item
                    setTimeout(() => {
                      if (!isRunning) {
                        startPing();
                      }
                    }, 100);
                  }}
                  className="p-3 bg-base-200/50 rounded-lg cursor-pointer hover:bg-base-300 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-base-content">{pingStat.target}</div>
                      <div className="text-sm text-base-content/60">
                        {pingStat.successfulPings}/{pingStat.totalPings} packets ({pingStat.packetLoss}% loss) - Avg: {pingStat.avgResponseTime}ms
                      </div>
                    </div>
                    <div className="text-sm text-base-content/40">
                      {new Date(pingStat.startTime).toLocaleTimeString()}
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
            About Ping Simulator
          </h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Ping simulator tests network connectivity by sending ICMP echo request packets to a target host 
              and measuring the response times. This tool helps diagnose network issues, measure latency, 
              and assess network performance.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">How It Works:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Sends ICMP echo request packets to the target host</li>
                  <li>• Measures round-trip time for each packet</li>
                  <li>• Calculates packet loss percentage</li>
                  <li>• Provides statistical analysis of response times</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Common Uses:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Network connectivity testing and troubleshooting</li>
                  <li>• Measuring network latency and performance</li>
                  <li>• Detecting network congestion and packet loss</li>
                  <li>• Monitoring network stability over time</li>
                  <li>• Testing DNS resolution and routing</li>
                </ul>
              </div>
            </div>
            <div className="alert alert-info">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              <span>This is a simulation - real ping requires system-level access. Some networks may block ICMP packets.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
