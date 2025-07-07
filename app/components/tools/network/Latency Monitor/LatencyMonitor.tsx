"use client";

import { useState, useEffect, useRef } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { Activity, Clock, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react';

interface LatencyDataPoint {
  timestamp: number;
  latency: number;
  jitter: number;
  packetLoss: number;
  target: string;
  status: 'success' | 'timeout' | 'error';
}

interface LatencyStats {
  currentLatency: number;
  averageLatency: number;
  minLatency: number;
  maxLatency: number;
  jitter: number;
  packetLoss: number;
  totalTests: number;
  successfulTests: number;
  failedTests: number;
  startTime: number;
  lastUpdate: number;
}

interface MonitorConfig {
  target: string;
  interval: number; // seconds
  timeout: number; // milliseconds
  maxDataPoints: number;
  autoStart: boolean;
}

export default function LatencyMonitor() {
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [latencyData, setLatencyData] = useState<LatencyDataPoint[]>([]);
  const [stats, setStats] = useState<LatencyStats>({
    currentLatency: 0,
    averageLatency: 0,
    minLatency: 0,
    maxLatency: 0,
    jitter: 0,
    packetLoss: 0,
    totalTests: 0,
    successfulTests: 0,
    failedTests: 0,
    startTime: 0,
    lastUpdate: 0
  });
  const [config, setConfig] = useState<MonitorConfig>({
    target: '8.8.8.8',
    interval: 5,
    timeout: 5000,
    maxDataPoints: 100,
    autoStart: false
  });
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<null | 'summary' | 'json'>(null);
  
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);

  // Simulate ping test
  const simulatePing = async (target: string): Promise<LatencyDataPoint> => {
    const startTime = Date.now();
    
    // Simulate network delay
    const baseLatency = Math.random() * 50 + 10; // 10-60ms base
    const jitter = Math.random() * 10; // 0-10ms jitter
    const actualLatency = baseLatency + jitter;
    
    // Simulate occasional timeouts/errors
    const shouldFail = Math.random() < 0.05; // 5% failure rate
    const shouldTimeout = Math.random() < 0.02; // 2% timeout rate
    
    await new Promise(resolve => setTimeout(resolve, Math.min(actualLatency, config.timeout)));
    
    const timestamp = Date.now();
    let status: 'success' | 'timeout' | 'error' = 'success';
    let latency = actualLatency;
    
    if (shouldTimeout) {
      status = 'timeout';
      latency = config.timeout;
    } else if (shouldFail) {
      status = 'error';
      latency = 0;
    }
    
    return {
      timestamp,
      latency: Math.round(latency),
      jitter: Math.round(jitter * 100) / 100,
      packetLoss: status !== 'success' ? 1 : 0,
      target,
      status
    };
  };

  const updateStats = (data: LatencyDataPoint[]) => {
    if (data.length === 0) return;
    
    const successfulData = data.filter(d => d.status === 'success');
    const failedData = data.filter(d => d.status !== 'success');
    
    const latencies = successfulData.map(d => d.latency);
    const currentLatency = latencies[latencies.length - 1] || 0;
    const averageLatency = latencies.length > 0 ? latencies.reduce((a, b) => a + b, 0) / latencies.length : 0;
    const minLatency = latencies.length > 0 ? Math.min(...latencies) : 0;
    const maxLatency = latencies.length > 0 ? Math.max(...latencies) : 0;
    
    // Calculate jitter (standard deviation of latency)
    const jitter = latencies.length > 1 
      ? Math.sqrt(latencies.reduce((sum, lat) => sum + Math.pow(lat - averageLatency, 2), 0) / (latencies.length - 1))
      : 0;
    
    const packetLoss = (failedData.length / data.length) * 100;
    
    setStats({
      currentLatency: Math.round(currentLatency),
      averageLatency: Math.round(averageLatency * 100) / 100,
      minLatency: Math.round(minLatency),
      maxLatency: Math.round(maxLatency),
      jitter: Math.round(jitter * 100) / 100,
      packetLoss: Math.round(packetLoss * 100) / 100,
      totalTests: data.length,
      successfulTests: successfulData.length,
      failedTests: failedData.length,
      startTime: startTimeRef.current,
      lastUpdate: Date.now()
    });
  };

  const performLatencyTest = async () => {
    try {
      const dataPoint = await simulatePing(config.target);
      setLatencyData(prev => {
        const newData = [...prev, dataPoint];
        // Keep only the last maxDataPoints
        if (newData.length > config.maxDataPoints) {
          return newData.slice(-config.maxDataPoints);
        }
        return newData;
      });
      setError(null);
    } catch (err) {
      setError('Failed to perform latency test');
    }
  };

  const startMonitoring = () => {
    if (isMonitoring) return;
    
    setIsMonitoring(true);
    setError(null);
    startTimeRef.current = Date.now();
    
    // Perform initial test
    performLatencyTest();
    
    // Set up interval
    intervalRef.current = setInterval(performLatencyTest, config.interval * 1000);
  };

  const stopMonitoring = () => {
    setIsMonitoring(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const clearData = () => {
    setLatencyData([]);
    setStats({
      currentLatency: 0,
      averageLatency: 0,
      minLatency: 0,
      maxLatency: 0,
      jitter: 0,
      packetLoss: 0,
      totalTests: 0,
      successfulTests: 0,
      failedTests: 0,
      startTime: 0,
      lastUpdate: 0
    });
  };

  const copyToClipboard = async (text: string, type: 'summary' | 'json') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(type);
      setTimeout(() => setCopied(null), 2000);
    } catch (err) {
      console.error('Failed to copy to clipboard:', err);
    }
  };

  const generateSummary = (): string => {
    const duration = stats.lastUpdate - stats.startTime;
    const minutes = Math.floor(duration / 60000);
    const seconds = Math.floor((duration % 60000) / 1000);
    
    return `Latency Monitor Results
Target: ${config.target}
Duration: ${minutes}m ${seconds}s
Current Latency: ${stats.currentLatency}ms
Average Latency: ${stats.averageLatency}ms
Min Latency: ${stats.minLatency}ms
Max Latency: ${stats.maxLatency}ms
Jitter: ${stats.jitter}ms
Packet Loss: ${stats.packetLoss}%
Total Tests: ${stats.totalTests}
Successful Tests: ${stats.successfulTests}
Failed Tests: ${stats.failedTests}
Success Rate: ${stats.totalTests > 0 ? ((stats.successfulTests / stats.totalTests) * 100).toFixed(2) : 0}%`;
  };

  const generateJSON = (): string => {
    return JSON.stringify({
      config,
      stats,
      dataPoints: latencyData.slice(-50) // Last 50 data points
    }, null, 2);
  };

  const getLatencyStatus = (latency: number): { status: string; color: string; icon: string } => {
    if (latency < 20) return { status: 'Excellent', color: 'text-green-600', icon: '🏆' };
    if (latency < 50) return { status: 'Good', color: 'text-blue-600', icon: '✅' };
    if (latency < 100) return { status: 'Fair', color: 'text-yellow-600', icon: '⚠️' };
    return { status: 'Poor', color: 'text-red-600', icon: '❌' };
  };

  const getPacketLossStatus = (loss: number): { status: string; color: string; icon: string } => {
    if (loss < 1) return { status: 'Excellent', color: 'text-green-600', icon: '✅' };
    if (loss < 5) return { status: 'Good', color: 'text-blue-600', icon: '⚠️' };
    if (loss < 10) return { status: 'Fair', color: 'text-yellow-600', icon: '⚠️' };
    return { status: 'Poor', color: 'text-red-600', icon: '❌' };
  };

  // Chart data
  const chartData = latencyData.map(point => ({
    time: new Date(point.timestamp).toLocaleTimeString(),
    latency: point.latency,
    jitter: point.jitter,
    packetLoss: point.packetLoss * 100
  }));

  // Update stats when data changes
  useEffect(() => {
    updateStats(latencyData);
  }, [latencyData]);

  // Auto-start if configured
  useEffect(() => {
    if (config.autoStart && !isMonitoring) {
      startMonitoring();
    }
  }, [config.autoStart]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const latencyStatus = getLatencyStatus(stats.currentLatency);
  const packetLossStatus = getPacketLossStatus(stats.packetLoss);

  return (
    <div className="space-y-6">
      {/* Control Panel */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Latency Monitor
          </h2>
          <div className="flex gap-2">
            <button
              onClick={isMonitoring ? stopMonitoring : startMonitoring}
              className={`px-4 py-2 rounded-md font-medium ${
                isMonitoring 
                  ? 'bg-red-600 text-white hover:bg-red-700' 
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {isMonitoring ? 'Stop Monitoring' : 'Start Monitoring'}
            </button>
            <button
              onClick={clearData}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              Clear Data
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Target Host
            </label>
            <input
              type="text"
              value={config.target}
              onChange={(e) => setConfig(prev => ({ ...prev, target: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              placeholder="e.g., 8.8.8.8"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Test Interval (seconds)
            </label>
            <input
              type="number"
              value={config.interval}
              onChange={(e) => setConfig(prev => ({ ...prev, interval: Number(e.target.value) }))}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              min="1"
              max="60"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Timeout (ms)
            </label>
            <input
              type="number"
              value={config.timeout}
              onChange={(e) => setConfig(prev => ({ ...prev, timeout: Number(e.target.value) }))}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              min="1000"
              max="30000"
            />
          </div>
        </div>

        {error && (
          <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md">
            <p className="text-red-800 dark:text-red-200 text-sm">{error}</p>
          </div>
        )}
      </div>

      {/* Current Status */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Current Latency</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.currentLatency}ms
              </p>
            </div>
            <div className={`text-2xl ${latencyStatus.color}`}>
              {latencyStatus.icon}
            </div>
          </div>
          <p className={`text-sm ${latencyStatus.color}`}>
            {latencyStatus.status}
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Average Latency</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.averageLatency}ms
              </p>
            </div>
            <div className="text-2xl text-blue-600">
              <TrendingUp className="h-6 w-6" />
            </div>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Min: {stats.minLatency}ms / Max: {stats.maxLatency}ms
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Packet Loss</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.packetLoss}%
              </p>
            </div>
            <div className={`text-2xl ${packetLossStatus.color}`}>
              {packetLossStatus.icon}
            </div>
          </div>
          <p className={`text-sm ${packetLossStatus.color}`}>
            {packetLossStatus.status}
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Success Rate</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.totalTests > 0 ? ((stats.successfulTests / stats.totalTests) * 100).toFixed(1) : 0}%
              </p>
            </div>
            <div className="text-2xl text-green-600">
              <CheckCircle className="h-6 w-6" />
            </div>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {stats.successfulTests}/{stats.totalTests} tests
          </p>
        </div>
      </div>

      {/* Latency Chart */}
      {latencyData.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Latency Over Time
          </h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip formatter={(value) => [`${value}ms`, 'Latency']} />
                <Legend />
                <Area 
                  type="monotone" 
                  dataKey="latency" 
                  stroke="#3b82f6" 
                  fill="#3b82f6" 
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Detailed Stats */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Detailed Statistics
          </h3>
          <div className="flex gap-2">
            <button
              onClick={() => copyToClipboard(generateSummary(), 'summary')}
              className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200"
            >
              {copied === 'summary' ? 'Copied!' : 'Copy Summary'}
            </button>
            <button
              onClick={() => copyToClipboard(generateJSON(), 'json')}
              className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200"
            >
              {copied === 'json' ? 'Copied!' : 'Copy JSON'}
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold mb-3">Latency Metrics</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between p-2 bg-gray-50 dark:bg-gray-700 rounded">
                <span>Current Latency:</span>
                <span className="font-mono">{stats.currentLatency}ms</span>
              </div>
              <div className="flex justify-between p-2 bg-gray-50 dark:bg-gray-700 rounded">
                <span>Average Latency:</span>
                <span className="font-mono">{stats.averageLatency}ms</span>
              </div>
              <div className="flex justify-between p-2 bg-gray-50 dark:bg-gray-700 rounded">
                <span>Minimum Latency:</span>
                <span className="font-mono">{stats.minLatency}ms</span>
              </div>
              <div className="flex justify-between p-2 bg-gray-50 dark:bg-gray-700 rounded">
                <span>Maximum Latency:</span>
                <span className="font-mono">{stats.maxLatency}ms</span>
              </div>
              <div className="flex justify-between p-2 bg-gray-50 dark:bg-gray-700 rounded">
                <span>Jitter:</span>
                <span className="font-mono">{stats.jitter}ms</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-3">Test Statistics</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between p-2 bg-gray-50 dark:bg-gray-700 rounded">
                <span>Total Tests:</span>
                <span className="font-mono">{stats.totalTests}</span>
              </div>
              <div className="flex justify-between p-2 bg-gray-50 dark:bg-gray-700 rounded">
                <span>Successful Tests:</span>
                <span className="font-mono text-green-600">{stats.successfulTests}</span>
              </div>
              <div className="flex justify-between p-2 bg-gray-50 dark:bg-gray-700 rounded">
                <span>Failed Tests:</span>
                <span className="font-mono text-red-600">{stats.failedTests}</span>
              </div>
              <div className="flex justify-between p-2 bg-gray-50 dark:bg-gray-700 rounded">
                <span>Success Rate:</span>
                <span className="font-mono">
                  {stats.totalTests > 0 ? ((stats.successfulTests / stats.totalTests) * 100).toFixed(2) : 0}%
                </span>
              </div>
              <div className="flex justify-between p-2 bg-gray-50 dark:bg-gray-700 rounded">
                <span>Packet Loss:</span>
                <span className="font-mono">{stats.packetLoss}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Data Points */}
      {latencyData.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Recent Data Points
          </h3>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Time
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Latency
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Jitter
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {latencyData.slice(-10).reverse().map((point, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {new Date(point.timestamp).toLocaleTimeString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-900 dark:text-white">
                      {point.latency}ms
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-900 dark:text-white">
                      {point.jitter}ms
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        point.status === 'success' 
                          ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                          : point.status === 'timeout'
                          ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                          : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                      }`}>
                        {point.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
} 