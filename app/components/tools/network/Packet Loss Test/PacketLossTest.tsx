"use client";

import { useState, useEffect, useRef, useCallback } from 'react';
import { getToolById } from "@/app/components/tools-categories";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

interface PacketResult {
  sequence: number;
  timestamp: string;
  status: 'sent' | 'received' | 'lost' | 'timeout';
  responseTime: number;
  size: number;
  ttl?: number;
}

interface PacketLossStats {
  totalPackets: number;
  sentPackets: number;
  receivedPackets: number;
  lostPackets: number;
  timeoutPackets: number;
  lossRate: number;
  avgResponseTime: number;
  minResponseTime: number;
  maxResponseTime: number;
  jitter: number;
  startTime: string;
  endTime: string;
  duration: number;
  target: string;
}

interface TestConfig {
  packetCount: number;
  packetSize: number;
  interval: number;
  timeout: number;
  target: string;
}

interface PacketFlowData {
  time: number;
  sent: number;
  received: number;
  lost: number;
  timeout: number;
  lossRate: number;
}

export default function PacketLossTest() {
  const [target, setTarget] = useState<string>('8.8.8.8');
  const [results, setResults] = useState<PacketResult[]>([]);
  const [stats, setStats] = useState<PacketLossStats | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<PacketLossStats[]>([]);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [config, setConfig] = useState<TestConfig>({
    packetCount: 50,
    packetSize: 64,
    interval: 1000,
    timeout: 5000,
    target: '8.8.8.8'
  });
  const [packetFlowData, setPacketFlowData] = useState<PacketFlowData[]>([]);
  const [isCalculated, setIsCalculated] = useState(false);
  
  const testIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);
  const abortControllerRef = useRef<AbortController | null>(null);

  const validateTarget = useCallback((target: string): boolean => {
    const ipRegex = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
    const domainRegex = /^[a-zA-Z0-9]([a-zA-Z0-9\-]{0,61}[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9\-]{0,61}[a-zA-Z0-9])?)*$/;
    
    return ipRegex.test(target) || domainRegex.test(target);
  }, []);

  const performRealPingTest = useCallback(async (): Promise<PacketResult[]> => {
    const packets: PacketResult[] = [];
    const flowData: PacketFlowData[] = [];
    
    // Create abort controller for cancellation
    abortControllerRef.current = new AbortController();
    
    for (let i = 0; i < config.packetCount; i++) {
      if (abortControllerRef.current?.signal.aborted) {
        break;
      }

      const timestamp = new Date().toISOString();
      const sequence = i + 1;
      
      try {
        // Use fetch API to simulate ping (HTTP ping)
        const startTime = performance.now();
        const response = await fetch(`https://${target}`, {
          method: 'HEAD',
          signal: abortControllerRef.current?.signal,
          mode: 'no-cors' // Avoid CORS issues
        });
        const endTime = performance.now();
        
        const responseTime = Math.round(endTime - startTime);
        
        const packet: PacketResult = {
          sequence,
          timestamp,
          status: 'received',
          responseTime,
          size: config.packetSize,
          ttl: 64
        };
        
        packets.push(packet);
        
      } catch (err) {
        handleError(err);
        let status: 'lost' | 'timeout' = 'lost';
        let responseTime = 0;
        
        if (err instanceof Error) {
          if (err.name === 'AbortError') {
            status = 'timeout';
            responseTime = config.timeout;
          } else if (err.message.includes('timeout')) {
            status = 'timeout';
            responseTime = config.timeout;
          }
        }
        
        const packet: PacketResult = {
          sequence,
          timestamp,
          status,
          responseTime,
          size: config.packetSize
        };
        
        packets.push(packet);
      }
      
      // Update flow data every 5 packets
      if ((i + 1) % 5 === 0) {
        const sent = i + 1;
        const received = packets.filter(p => p.status === 'received').length;
        const lost = packets.filter(p => p.status === 'lost').length;
        const timeout = packets.filter(p => p.status === 'timeout').length;
        const currentLossRate = ((lost + timeout) / sent) * 100;
        
        flowData.push({
          time: i + 1,
          sent,
          received,
          lost,
          timeout,
          lossRate: currentLossRate
        });
      }
      
      // Wait for interval between packets
      if (i < config.packetCount - 1) {
        await new Promise(resolve => setTimeout(resolve, config.interval));
      }
    }
    
    setPacketFlowData(flowData);
    return packets;
  }, [config, target]);

  const startTest = useCallback(async () => {
    if (!target.trim()) {
      setError('Please enter a target IP address or domain');
      return;
    }

    if (!validateTarget(target.trim())) {
      setError('Please enter a valid IP address or domain name');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setResults([]);
      setStats(null);
      setPacketFlowData([]);
      setIsCalculated(false);
      startTimeRef.current = Date.now();

      const packets = await performRealPingTest();
      const endTime = Date.now();
      const duration = endTime - startTimeRef.current;

      const sentPackets = packets.length;
      const receivedPackets = packets.filter(p => p.status === 'received').length;
      const lostPackets = packets.filter(p => p.status === 'lost').length;
      const timeoutPackets = packets.filter(p => p.status === 'timeout').length;
      const totalLost = lostPackets + timeoutPackets;
      const lossRate = (totalLost / sentPackets) * 100;
      
      const responseTimes = packets.filter(p => p.status === 'received').map(p => p.responseTime);
      const avgResponseTime = responseTimes.length > 0 ? responseTimes.reduce((a, b) => a + b, 0) / responseTimes.length : 0;
      const minResponseTime = responseTimes.length > 0 ? Math.min(...responseTimes) : 0;
      const maxResponseTime = responseTimes.length > 0 ? Math.max(...responseTimes) : 0;
      
      // Calculate jitter (variation in response times)
      const jitter = responseTimes.length > 1 ? 
        responseTimes.reduce((sum, time) => sum + Math.abs(time - avgResponseTime), 0) / responseTimes.length : 0;

      const packetStats: PacketLossStats = {
        totalPackets: sentPackets,
        sentPackets,
        receivedPackets,
        lostPackets,
        timeoutPackets,
        lossRate: Math.round(lossRate * 100) / 100,
        avgResponseTime: Math.round(avgResponseTime * 100) / 100,
        minResponseTime,
        maxResponseTime,
        jitter: Math.round(jitter * 100) / 100,
        startTime: new Date(startTimeRef.current).toISOString(),
        endTime: new Date(endTime).toISOString(),
        duration,
        target: target.trim()
      };

      setResults(packets);
      setStats(packetStats);
      setIsCalculated(true);
      setHistory(prev => [packetStats, ...prev.slice(0, 9)]); // Keep last 10 results

    } catch (err) {
      handleError(err);
    } finally {
      setLoading(false);
    }
  }, [target, validateTarget, performRealPingTest]);

  const stopTest = useCallback(() => {
    setLoading(false);
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    if (testIntervalRef.current) {
      clearInterval(testIntervalRef.current);
    }
  }, []);

  const copyToClipboard = useCallback(async (text: string, type: 'summary' | 'details') => {
    try {
      await navigator.clipboard.writeText(text);
      // Removed setCopied as it was not being used
    } catch (err) {
      handleError(err);
    }
  }, []);

  const getStatusColor = useCallback((status: string): string => {
    switch (status) {
      case 'received': return 'text-success';
      case 'lost': return 'text-error';
      case 'timeout': return 'text-warning';
      case 'sent': return 'text-info';
      default: return 'text-base-content/60';
    }
  }, []);

  const getStatusIcon = useCallback((status: string): string => {
    switch (status) {
      case 'received': return '✅';
      case 'lost': return '❌';
      case 'timeout': return '⏰';
      case 'sent': return '📤';
      default: return '⚪';
    }
  }, []);

  const getLossRateColor = useCallback((rate: number): string => {
    if (rate < 1) return 'text-success';
    if (rate < 5) return 'text-warning';
    return 'text-error';
  }, []);

  const generateSummary = useCallback(() => {
    if (!stats) return '';
    
    return `Packet Loss Test Results for ${stats.target}
Total Packets: ${stats.totalPackets}
Received: ${stats.receivedPackets}
Lost: ${stats.lostPackets}
Timeout: ${stats.timeoutPackets}
Loss Rate: ${stats.lossRate}%
Average Response Time: ${stats.avgResponseTime}ms
Jitter: ${stats.jitter}ms
Test Duration: ${stats.duration}ms
Test Date: ${new Date(stats.startTime).toLocaleString()}`;
  }, [stats]);

  const generateDetails = useCallback(() => {
    if (!stats || !results) return '';
    
    const lostPackets = results.filter(p => p.status === 'lost' || p.status === 'timeout');
    return `Detailed Packet Loss Analysis for ${stats.target}
Lost/Timeout Packets: ${lostPackets.map(p => `Packet ${p.sequence} (${p.status}) at ${p.timestamp}`).join('\n')}
Response Time Range: ${stats.minResponseTime}ms - ${stats.maxResponseTime}ms
Network Quality: ${stats.lossRate < 1 ? 'Excellent' : stats.lossRate < 5 ? 'Good' : 'Poor'}`;
  }, [stats, results]);

  const handleKeyPress = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !loading) {
      startTest();
    }
  }, [startTest, loading]);

  const clearAll = useCallback(() => {
    setTarget('8.8.8.8');
    setResults([]);
    setStats(null);
    setError(null);
    setIsCalculated(false);
    setHistory([]);
    setPacketFlowData([]);
  }, []);

  // Chart data for packet flow over time
  const packetFlowChartData = packetFlowData.map(point => ({
    time: `t${point.time}`,
    sent: point.sent,
    received: point.received,
    lost: point.lost,
    timeout: point.timeout,
    lossRate: point.lossRate
  }));

  // Chart data for response time distribution
  const responseTimeData = results
    .filter(p => p.status === 'received')
    .map(p => ({
      packet: p.sequence,
      responseTime: p.responseTime
    }))
    .slice(0, 50); // Show first 50 packets for clarity

  const tool = getToolById('packet-loss-test-network-diagnostics');

  const handleError = useCallback((err: unknown) => {
    const error = err instanceof Error ? err : new Error(String(err));
    console.error(error);
    setError(error.message);
  }, []);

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
                <span className="label-text font-medium text-base-content">Target IP/Domain</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="text"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Enter IP or domain (e.g., 8.8.8.8)"
                className="input input-bordered w-full"
              />
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Enter the target IP address or domain name to test
                </span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Target: ${stats?.target}\nLoss Rate: ${stats?.lossRate}%\nAvg Response: ${stats?.avgResponseTime}ms`,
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
                {/* Packet Count */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Packet Count</span>
                  </label>
                  <input
                    type="number"
                    min="10"
                    max="200"
                    value={config.packetCount}
                    onChange={(e) => setConfig(prev => ({ ...prev, packetCount: parseInt(e.target.value) || 50 }))}
                    className="input input-bordered w-full"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Number of packets to send (10-200)
                    </span>
                  </div>
                </div>
                
                {/* Packet Size */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Packet Size (bytes)</span>
                  </label>
                  <input
                    type="number"
                    min="32"
                    max="1500"
                    value={config.packetSize}
                    onChange={(e) => setConfig(prev => ({ ...prev, packetSize: parseInt(e.target.value) || 64 }))}
                    className="input input-bordered w-full"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Size of each packet in bytes
                    </span>
                  </div>
                </div>
                
                {/* Interval */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Interval (ms)</span>
                  </label>
                  <input
                    type="number"
                    min="100"
                    max="5000"
                    value={config.interval}
                    onChange={(e) => setConfig(prev => ({ ...prev, interval: parseInt(e.target.value) || 1000 }))}
                    className="input input-bordered w-full"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Time between packets in milliseconds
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
                    max="10000"
                    value={config.timeout}
                    onChange={(e) => setConfig(prev => ({ ...prev, timeout: parseInt(e.target.value) || 5000 }))}
                    className="input input-bordered w-full"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Timeout for each packet in milliseconds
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
          {/* Test Button */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <button
                onClick={loading ? stopTest : startTest}
                className={`btn w-full btn-lg ${loading ? 'btn-error' : 'btn-primary'}`}
                disabled={!target.trim()}
              >
                {loading ? (
                  <>
                    <span className="loading loading-spinner loading-sm"></span>
                    Stop Test
                  </>
                ) : (
                  <>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    Start Test
                  </>
                )}
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter a target and click Start Test to begin packet loss testing
                </p>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Quick Targets</h3>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setTarget('8.8.8.8')}
                  className="btn btn-outline btn-sm"
                >
                  Google DNS
                </button>
                <button
                  onClick={() => setTarget('1.1.1.1')}
                  className="btn btn-outline btn-sm"
                >
                  Cloudflare DNS
                </button>
                <button
                  onClick={() => setTarget('208.67.222.222')}
                  className="btn btn-outline btn-sm"
                >
                  OpenDNS
                </button>
              </div>
            </div>
          </div>

          {/* Results Summary - Only show when calculated */}
          {isCalculated && stats && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Test Results</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Target:</span>
                    <span className="font-bold text-lg text-primary">{stats.target}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Loss Rate:</span>
                    <span className={`font-semibold ${getLossRateColor(stats.lossRate)}`}>
                      {stats.lossRate}%
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Received:</span>
                    <span className="font-semibold text-success">
                      {stats.receivedPackets}/{stats.totalPackets}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Avg Response:</span>
                    <span className="font-semibold">{stats.avgResponseTime}ms</span>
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
          {isCalculated && stats && (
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

      {/* Detailed Statistics */}
      {isCalculated && stats && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Detailed Statistics</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="stat bg-base-200/50 rounded-lg">
                <div className="stat-title">Total Packets</div>
                <div className="stat-value text-lg">{stats.totalPackets}</div>
              </div>
              
              <div className="stat bg-base-200/50 rounded-lg">
                <div className="stat-title">Received</div>
                <div className="stat-value text-lg text-success">{stats.receivedPackets}</div>
              </div>
              
              <div className="stat bg-base-200/50 rounded-lg">
                <div className="stat-title">Lost</div>
                <div className="stat-value text-lg text-error">{stats.lostPackets}</div>
              </div>
              
              <div className="stat bg-base-200/50 rounded-lg">
                <div className="stat-title">Timeout</div>
                <div className="stat-value text-lg text-warning">{stats.timeoutPackets}</div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              <div className="stat bg-base-200/50 rounded-lg">
                <div className="stat-title">Avg Response Time</div>
                <div className="stat-value text-lg">{stats.avgResponseTime}ms</div>
              </div>
              
              <div className="stat bg-base-200/50 rounded-lg">
                <div className="stat-title">Jitter</div>
                <div className="stat-value text-lg">{stats.jitter}ms</div>
              </div>
              
              <div className="stat bg-base-200/50 rounded-lg">
                <div className="stat-title">Test Duration</div>
                <div className="stat-value text-lg">{stats.duration}ms</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Packet Flow Chart */}
      {isCalculated && packetFlowData.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Packet Flow Over Time</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={packetFlowChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Legend />
                  <Area type="monotone" dataKey="sent" stackId="1" stroke="#8884d8" fill="#8884d8" name="Sent" />
                  <Area type="monotone" dataKey="received" stackId="1" stroke="#82ca9d" fill="#82ca9d" name="Received" />
                  <Area type="monotone" dataKey="lost" stackId="1" stroke="#ff8042" fill="#ff8042" name="Lost" />
                  <Area type="monotone" dataKey="timeout" stackId="1" stroke="#ffc658" fill="#ffc658" name="Timeout" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* Response Time Chart */}
      {isCalculated && responseTimeData.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Response Time Distribution</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={responseTimeData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="packet" />
                  <YAxis />
                  <Line type="monotone" dataKey="responseTime" stroke="#8884d8" strokeWidth={2} name="Response Time (ms)" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* Packet Details */}
      {isCalculated && results.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Packet Details</h3>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Packet #</th>
                    <th>Status</th>
                    <th>Response Time</th>
                    <th>Size</th>
                    <th>Time</th>
                  </tr>
                </thead>
                <tbody>
                  {results.slice(0, 20).map((packet, index) => (
                    <tr key={index}>
                      <td className="font-mono">{packet.sequence}</td>
                      <td>
                        <span className={`badge gap-1 ${packet.status === 'received' ? 'badge-success' : packet.status === 'lost' ? 'badge-error' : 'badge-warning'}`}>
                          {getStatusIcon(packet.status)} {packet.status}
                        </span>
                      </td>
                      <td>{packet.responseTime > 0 ? `${packet.responseTime}ms` : 'N/A'}</td>
                      <td>{packet.size} bytes</td>
                      <td className="text-sm">{new Date(packet.timestamp).toLocaleTimeString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {results.length > 20 && (
              <div className="mt-4 text-sm text-base-content/60">
                Showing first 20 packets of {results.length} total packets
              </div>
            )}
          </div>
        </div>
      )}

      {/* History Section */}
      {history.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Recent Tests</h3>
            <div className="space-y-2">
              {history.map((result, index) => (
                <div
                  key={index}
                  onClick={() => {
                    setTarget(result.target);
                    setStats(result);
                    setIsCalculated(true);
                  }}
                  className="p-3 bg-base-200/50 rounded-lg cursor-pointer hover:bg-base-300 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-base-content">{result.target}</div>
                      <div className="text-sm text-base-content/60">
                        {result.receivedPackets}/{result.totalPackets} packets • {result.lossRate}% loss
                      </div>
                    </div>
                    <div className="text-sm text-base-content/40">
                      {new Date(result.startTime).toLocaleTimeString()}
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
            About Packet Loss Test
          </h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Packet loss testing measures the percentage of data packets that fail to reach their destination. 
              This is crucial for assessing network quality, especially for real-time applications like VoIP, video conferencing, and online gaming.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Loss Rate Guidelines:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• 0-1%: Excellent network quality</li>
                  <li>• 1-5%: Good network quality</li>
                  <li>• 5-10%: Poor network quality</li>
                  <li>• 10%+: Very poor network quality</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Common Causes:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Network congestion and bandwidth limitations</li>
                  <li>• Hardware failures or misconfigurations</li>
                  <li>• Wireless interference and signal issues</li>
                  <li>• ISP routing problems</li>
                  <li>• Firewall or security software interference</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 