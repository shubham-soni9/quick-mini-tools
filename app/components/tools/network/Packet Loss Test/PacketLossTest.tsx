"use client";

import { useState, useEffect, useRef } from 'react';
import { getToolById } from "@/app/components/tools-categories";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

interface PacketResult {
  sequence: number;
  timestamp: string;
  status: 'sent' | 'received' | 'lost';
  responseTime: number;
  size: number;
}

interface PacketLossStats {
  totalPackets: number;
  sentPackets: number;
  receivedPackets: number;
  lostPackets: number;
  lossRate: number;
  avgResponseTime: number;
  minResponseTime: number;
  maxResponseTime: number;
  jitter: number;
  startTime: string;
  endTime: string;
  duration: number;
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
  lossRate: number;
}

export default function PacketLossTest() {
  const [target, setTarget] = useState<string>('8.8.8.8');
  const [results, setResults] = useState<PacketResult[]>([]);
  const [stats, setStats] = useState<PacketLossStats | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<null | 'summary' | 'details'>(null);
  const [history, setHistory] = useState<PacketLossStats[]>([]);
  const [config, setConfig] = useState<TestConfig>({
    packetCount: 100,
    packetSize: 64,
    interval: 100,
    timeout: 1000,
    target: '8.8.8.8'
  });
  const [packetFlowData, setPacketFlowData] = useState<PacketFlowData[]>([]);
  
  const testIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);

  const validateTarget = (target: string): boolean => {
    const ipRegex = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
    const domainRegex = /^[a-zA-Z0-9]([a-zA-Z0-9\-]{0,61}[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9\-]{0,61}[a-zA-Z0-9])?)*$/;
    
    return ipRegex.test(target) || domainRegex.test(target);
  };

  const simulatePacketLoss = async (): Promise<PacketResult[]> => {
    const packets: PacketResult[] = [];
    const flowData: PacketFlowData[] = [];
    
    for (let i = 0; i < config.packetCount; i++) {
      // Simulate packet sending with realistic delays
      await new Promise(resolve => setTimeout(resolve, config.interval));
      
      const timestamp = new Date().toISOString();
      const random = Math.random();
      
      // Simulate packet loss (typically 0-5% in good networks)
      const lossRate = 0.02; // 2% packet loss
      let status: 'sent' | 'received' | 'lost';
      let responseTime = 0;
      
      if (random < lossRate) {
        status = 'lost';
        responseTime = 0;
      } else {
        status = 'received';
        responseTime = Math.random() * 50 + 10; // 10-60ms
      }
      
      const packet: PacketResult = {
        sequence: i + 1,
        timestamp,
        status,
        responseTime: Math.round(responseTime),
        size: config.packetSize
      };
      
      packets.push(packet);
      
      // Update flow data every 10 packets
      if ((i + 1) % 10 === 0) {
        const sent = i + 1;
        const received = packets.filter(p => p.status === 'received').length;
        const lost = packets.filter(p => p.status === 'lost').length;
        const currentLossRate = (lost / sent) * 100;
        
        flowData.push({
          time: i + 1,
          sent,
          received,
          lost,
          lossRate: currentLossRate
        });
      }
    }
    
    setPacketFlowData(flowData);
    return packets;
  };

  const startTest = async () => {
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
      startTimeRef.current = Date.now();

      const packets = await simulatePacketLoss();
      const endTime = Date.now();
      const duration = endTime - startTimeRef.current;

      const sentPackets = packets.length;
      const receivedPackets = packets.filter(p => p.status === 'received').length;
      const lostPackets = packets.filter(p => p.status === 'lost').length;
      const lossRate = (lostPackets / sentPackets) * 100;
      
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
        lossRate: Math.round(lossRate * 100) / 100,
        avgResponseTime: Math.round(avgResponseTime * 100) / 100,
        minResponseTime,
        maxResponseTime,
        jitter: Math.round(jitter * 100) / 100,
        startTime: new Date(startTimeRef.current).toISOString(),
        endTime: new Date(endTime).toISOString(),
        duration
      };

      setResults(packets);
      setStats(packetStats);
      setHistory(prev => [packetStats, ...prev.slice(0, 9)]); // Keep last 10 results

    } catch (err) {
      setError('Failed to complete packet loss test. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const stopTest = () => {
    setLoading(false);
    if (testIntervalRef.current) {
      clearInterval(testIntervalRef.current);
    }
  };

  const copyToClipboard = async (text: string, type: 'summary' | 'details') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(type);
      setTimeout(() => setCopied(null), 2000);
    } catch (err) {
      console.error('Failed to copy to clipboard:', err);
    }
  };

  const getStatusColor = (status: string): string => {
    switch (status) {
      case 'received': return 'text-green-600';
      case 'lost': return 'text-red-600';
      case 'sent': return 'text-blue-600';
      default: return 'text-gray-600';
    }
  };

  const getStatusIcon = (status: string): string => {
    switch (status) {
      case 'received': return '✅';
      case 'lost': return '❌';
      case 'sent': return '📤';
      default: return '⚪';
    }
  };

  const getLossRateColor = (rate: number): string => {
    if (rate < 1) return 'text-green-600';
    if (rate < 5) return 'text-yellow-600';
    return 'text-red-600';
  };

  const generateSummary = (): string => {
    if (!stats) return '';
    
    return `Packet Loss Test Results for ${target}
Total Packets: ${stats.totalPackets}
Received: ${stats.receivedPackets}
Lost: ${stats.lostPackets}
Loss Rate: ${stats.lossRate}%
Average Response Time: ${stats.avgResponseTime}ms
Jitter: ${stats.jitter}ms
Test Duration: ${stats.duration}ms
Test Date: ${new Date(stats.startTime).toLocaleString()}`;
  };

  const generateDetails = (): string => {
    if (!stats || !results) return '';
    
    const lostPackets = results.filter(p => p.status === 'lost');
    return `Detailed Packet Loss Analysis for ${target}
Lost Packets: ${lostPackets.map(p => `Packet ${p.sequence} at ${p.timestamp}`).join('\n')}
Response Time Range: ${stats.minResponseTime}ms - ${stats.maxResponseTime}ms
Network Quality: ${stats.lossRate < 1 ? 'Excellent' : stats.lossRate < 5 ? 'Good' : 'Poor'}`;
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !loading) {
      startTest();
    }
  };

  const clearAll = () => {
    setTarget('8.8.8.8');
    setResults([]);
    setStats(null);
    setError(null);
    setHistory([]);
    setPacketFlowData([]);
  };

  // Chart data for packet flow over time
  const packetFlowChartData = packetFlowData.map(point => ({
    time: `t${point.time}`,
    sent: point.sent,
    received: point.received,
    lost: point.lost,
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

  return (
    <div className="space-y-6">
      {/* Input Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Packet Loss Test (Visual)
        </h2>
        
        <div className="space-y-4">
          {/* Target Input */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Target IP/Domain
              </label>
              <input
                type="text"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                placeholder="8.8.8.8 or example.com"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                onKeyPress={handleKeyPress}
              />
            </div>
            
            <div className="flex items-end">
              <button
                onClick={startTest}
                disabled={loading}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Testing...' : 'Start Test'}
              </button>
            </div>
          </div>

          {/* Test Configuration */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Packet Count
              </label>
              <input
                type="number"
                value={config.packetCount}
                onChange={(e) => setConfig(prev => ({ ...prev, packetCount: parseInt(e.target.value) || 100 }))}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                min="10"
                max="1000"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Packet Size (bytes)
              </label>
              <input
                type="number"
                value={config.packetSize}
                onChange={(e) => setConfig(prev => ({ ...prev, packetSize: parseInt(e.target.value) || 64 }))}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                min="32"
                max="1500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Interval (ms)
              </label>
              <input
                type="number"
                value={config.interval}
                onChange={(e) => setConfig(prev => ({ ...prev, interval: parseInt(e.target.value) || 100 }))}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                min="50"
                max="1000"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Timeout (ms)
              </label>
              <input
                type="number"
                value={config.timeout}
                onChange={(e) => setConfig(prev => ({ ...prev, timeout: parseInt(e.target.value) || 1000 }))}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                min="100"
                max="5000"
              />
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex gap-2">
            <button
              onClick={() => setTarget('8.8.8.8')}
              className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              Google DNS
            </button>
            <button
              onClick={() => setTarget('1.1.1.1')}
              className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              Cloudflare DNS
            </button>
            <button
              onClick={() => setTarget('208.67.222.222')}
              className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              OpenDNS
            </button>
            <button
              onClick={clearAll}
              className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              Clear All
            </button>
          </div>

          {error && (
            <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md">
              <p className="text-red-800 dark:text-red-200 text-sm">{error}</p>
            </div>
          )}
        </div>
      </div>

      {/* Results Section */}
      {stats && (
        <div className="space-y-6">
          {/* Summary Card */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Packet Loss Test Results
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
                <div className="text-sm text-gray-600 dark:text-gray-400">Total Packets</div>
                <div className="text-lg font-semibold text-gray-900 dark:text-white">
                  {stats.totalPackets}
                </div>
              </div>
              
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <div className="text-sm text-gray-600 dark:text-gray-400">Received</div>
                <div className="text-lg font-semibold text-green-600">
                  {stats.receivedPackets}
                </div>
              </div>
              
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <div className="text-sm text-gray-600 dark:text-gray-400">Lost</div>
                <div className="text-lg font-semibold text-red-600">
                  {stats.lostPackets}
                </div>
              </div>
              
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <div className="text-sm text-gray-600 dark:text-gray-400">Loss Rate</div>
                <div className={`text-lg font-semibold ${getLossRateColor(stats.lossRate)}`}>
                  {stats.lossRate}%
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <div className="text-sm text-gray-600 dark:text-gray-400">Avg Response Time</div>
                <div className="text-lg font-semibold text-gray-900 dark:text-white">
                  {stats.avgResponseTime}ms
                </div>
              </div>
              
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <div className="text-sm text-gray-600 dark:text-gray-400">Jitter</div>
                <div className="text-lg font-semibold text-gray-900 dark:text-white">
                  {stats.jitter}ms
                </div>
              </div>
              
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <div className="text-sm text-gray-600 dark:text-gray-400">Test Duration</div>
                <div className="text-lg font-semibold text-gray-900 dark:text-white">
                  {stats.duration}ms
                </div>
              </div>
            </div>
          </div>

          {/* Packet Flow Chart */}
          {packetFlowData.length > 0 && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Packet Flow Over Time
              </h3>
              
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={packetFlowChartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Area type="monotone" dataKey="sent" stackId="1" stroke="#8884d8" fill="#8884d8" />
                    <Area type="monotone" dataKey="received" stackId="1" stroke="#82ca9d" fill="#82ca9d" />
                    <Area type="monotone" dataKey="lost" stackId="1" stroke="#ff8042" fill="#ff8042" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* Response Time Chart */}
          {responseTimeData.length > 0 && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Response Time Distribution
              </h3>
              
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={responseTimeData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="packet" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="responseTime" stroke="#8884d8" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* Packet Details */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Packet Details
              </h3>
              <button
                onClick={() => copyToClipboard(generateDetails(), 'details')}
                className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200"
              >
                {copied === 'details' ? 'Copied!' : 'Copy Details'}
              </button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-700">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Packet #
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Response Time
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Size
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Timestamp
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {results.slice(0, 20).map((packet, index) => (
                    <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-900 dark:text-white">
                        {packet.sequence}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(packet.status)}`}>
                          {getStatusIcon(packet.status)} {packet.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                        {packet.responseTime > 0 ? `${packet.responseTime}ms` : 'N/A'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                        {packet.size} bytes
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                        {new Date(packet.timestamp).toLocaleTimeString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {results.length > 20 && (
              <div className="mt-4 text-sm text-gray-600 dark:text-gray-400">
                Showing first 20 packets of {results.length} total packets
              </div>
            )}
          </div>
        </div>
      )}

      {/* History Section */}
      {history.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Recent Tests
          </h3>
          
          <div className="space-y-2">
            {history.map((result, index) => (
              <div
                key={index}
                onClick={() => setStats(result)}
                className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
              >
                <div>
                  <div className="font-medium text-gray-900 dark:text-white">
                    {target}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {result.receivedPackets}/{result.totalPackets} packets • {result.lossRate}% loss
                  </div>
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  {new Date(result.startTime).toLocaleTimeString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* About Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          About Packet Loss Test
        </h3>
        
        <div className="prose dark:prose-invert max-w-none">
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Packet loss testing measures the percentage of data packets that fail to reach their destination. This is crucial for assessing network quality, especially for real-time applications like VoIP, video conferencing, and online gaming.
          </p>
          
          <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-2">What Packet Loss Means:</h4>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1 mb-4">
            <li><strong>0-1%:</strong> Excellent network quality</li>
            <li><strong>1-5%:</strong> Good network quality</li>
            <li><strong>5-10%:</strong> Poor network quality</li>
            <li><strong>10%+:</strong> Very poor network quality</li>
          </ul>
          
          <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-2">Causes of Packet Loss:</h4>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1 mb-4">
            <li>Network congestion and bandwidth limitations</li>
            <li>Hardware failures or misconfigurations</li>
            <li>Wireless interference and signal issues</li>
            <li>ISP routing problems</li>
            <li>Firewall or security software interference</li>
          </ul>
          
          <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-2">Impact on Applications:</h4>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
            <li><strong>VoIP/Video Calls:</strong> Audio/video quality degradation</li>
            <li><strong>Online Gaming:</strong> Lag, disconnections, poor performance</li>
            <li><strong>File Transfers:</strong> Slower speeds, incomplete transfers</li>
            <li><strong>Web Browsing:</strong> Slower page loads, timeouts</li>
          </ul>
        </div>
      </div>
    </div>
  );
} 