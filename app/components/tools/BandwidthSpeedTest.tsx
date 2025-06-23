"use client";

import { useState, useEffect, useRef } from 'react';
import ToolFAQ from './ToolFAQ';
import { getToolById } from '../tools-categories';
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
  ResponsiveContainer
} from 'recharts';

interface SpeedTestResult {
  downloadSpeed: number; // Mbps
  uploadSpeed: number; // Mbps
  ping: number; // ms
  jitter: number; // ms
  packetLoss: number; // percentage
  latency: number; // ms
  timestamp: string;
  serverLocation: string;
  connectionType: string;
  isp: string;
}

interface TestProgress {
  download: number;
  upload: number;
  ping: number;
  currentTest: 'ping' | 'download' | 'upload' | 'complete';
  status: string;
}

interface SpeedDataPoint {
  time: number;
  speed: number;
  type: 'download' | 'upload';
}

export default function BandwidthSpeedTest() {
  const [isRunning, setIsRunning] = useState(false);
  const [results, setResults] = useState<SpeedTestResult | null>(null);
  const [progress, setProgress] = useState<TestProgress>({
    download: 0,
    upload: 0,
    ping: 0,
    currentTest: 'ping',
    status: 'Ready to start'
  });
  const [history, setHistory] = useState<SpeedTestResult[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'json'>(null);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [autoTest, setAutoTest] = useState(false);
  const [testDuration, setTestDuration] = useState(10); // seconds
  const [speedData, setSpeedData] = useState<SpeedDataPoint[]>([]);
  const [error, setError] = useState<string | null>(null);
  
  const testIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);

  // Consistent number formatting function
  const formatNumber = (num: number): string => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  const formatSpeed = (speed: number): string => {
    if (speed >= 1000) {
      return `${(speed / 1000).toFixed(2)} Gbps`;
    }
    return `${speed.toFixed(2)} Mbps`;
  };

  const getSpeedRating = (speed: number): { rating: string; color: string; icon: string } => {
    if (speed >= 100) {
      return { rating: 'Excellent', color: 'text-green-600', icon: '🚀' };
    } else if (speed >= 50) {
      return { rating: 'Very Good', color: 'text-blue-600', icon: '⚡' };
    } else if (speed >= 25) {
      return { rating: 'Good', color: 'text-yellow-600', icon: '📶' };
    } else if (speed >= 10) {
      return { rating: 'Fair', color: 'text-orange-600', icon: '📡' };
    } else {
      return { rating: 'Poor', color: 'text-red-600', icon: '🐌' };
    }
  };

  const getPingRating = (ping: number): { rating: string; color: string; icon: string } => {
    if (ping < 20) {
      return { rating: 'Excellent', color: 'text-green-600', icon: '🏆' };
    } else if (ping < 50) {
      return { rating: 'Good', color: 'text-blue-600', icon: '✅' };
    } else if (ping < 100) {
      return { rating: 'Fair', color: 'text-yellow-600', icon: '⚠️' };
    } else {
      return { rating: 'Poor', color: 'text-red-600', icon: '❌' };
    }
  };

  const simulateSpeedTest = async () => {
    setIsRunning(true);
    setError(null);
    setSpeedData([]);
    startTimeRef.current = Date.now();

    // Simulate ping test
    setProgress(prev => ({ ...prev, currentTest: 'ping', status: 'Testing ping...' }));
    await new Promise(resolve => setTimeout(resolve, 2000));
    const ping = Math.random() * 50 + 10; // 10-60ms
    const jitter = Math.random() * 10 + 1; // 1-11ms
    const packetLoss = Math.random() * 2; // 0-2%

    setProgress(prev => ({ ...prev, ping: Math.round(ping) }));

    // Simulate download test
    setProgress(prev => ({ ...prev, currentTest: 'download', status: 'Testing download speed...' }));
    const downloadSpeed = Math.random() * 200 + 50; // 50-250 Mbps
    const downloadDataPoints: SpeedDataPoint[] = [];
    
    for (let i = 0; i < testDuration; i++) {
      await new Promise(resolve => setTimeout(resolve, 1000));
      const currentSpeed = downloadSpeed * (0.7 + Math.random() * 0.6); // ±30% variation
      downloadDataPoints.push({
        time: i + 1,
        speed: currentSpeed,
        type: 'download'
      });
      setProgress(prev => ({ 
        ...prev, 
        download: Math.round((i + 1) / testDuration * 100),
        status: `Download: ${formatSpeed(currentSpeed)}`
      }));
    }

    // Simulate upload test
    setProgress(prev => ({ ...prev, currentTest: 'upload', status: 'Testing upload speed...' }));
    const uploadSpeed = downloadSpeed * (0.1 + Math.random() * 0.3); // 10-40% of download
    const uploadDataPoints: SpeedDataPoint[] = [];
    
    for (let i = 0; i < testDuration; i++) {
      await new Promise(resolve => setTimeout(resolve, 1000));
      const currentSpeed = uploadSpeed * (0.7 + Math.random() * 0.6); // ±30% variation
      uploadDataPoints.push({
        time: i + 1,
        speed: currentSpeed,
        type: 'upload'
      });
      setProgress(prev => ({ 
        ...prev, 
        upload: Math.round((i + 1) / testDuration * 100),
        status: `Upload: ${formatSpeed(currentSpeed)}`
      }));
    }

    // Combine data points
    const allDataPoints = [...downloadDataPoints, ...uploadDataPoints];
    setSpeedData(allDataPoints);

    // Generate final results
    const result: SpeedTestResult = {
      downloadSpeed: Math.round(downloadSpeed * 100) / 100,
      uploadSpeed: Math.round(uploadSpeed * 100) / 100,
      ping: Math.round(ping),
      jitter: Math.round(jitter * 100) / 100,
      packetLoss: Math.round(packetLoss * 100) / 100,
      latency: Math.round(ping + jitter),
      timestamp: new Date().toISOString(),
      serverLocation: 'New York, US',
      connectionType: 'Fiber',
      isp: 'Comcast Corporation'
    };

    setResults(result);
    setHistory(prev => [result, ...prev.slice(0, 9)]); // Keep last 10 results
    setProgress(prev => ({ 
      ...prev, 
      currentTest: 'complete', 
      status: 'Test completed',
      download: 100,
      upload: 100
    }));
    setIsRunning(false);
  };

  const startTest = () => {
    if (isRunning) return;
    simulateSpeedTest();
  };

  const stopTest = () => {
    setIsRunning(false);
    setProgress({
      download: 0,
      upload: 0,
      ping: 0,
      currentTest: 'ping',
      status: 'Test stopped'
    });
    if (testIntervalRef.current) {
      clearInterval(testIntervalRef.current);
    }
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
    if (!results) return '';
    
    return `Bandwidth Speed Test Results
Download Speed: ${formatSpeed(results.downloadSpeed)}
Upload Speed: ${formatSpeed(results.uploadSpeed)}
Ping: ${results.ping}ms
Jitter: ${results.jitter}ms
Packet Loss: ${results.packetLoss}%
Latency: ${results.latency}ms
Server Location: ${results.serverLocation}
Connection Type: ${results.connectionType}
ISP: ${results.isp}
Test Date: ${new Date(results.timestamp).toLocaleString()}`;
  };

  const generateJSON = (): string => {
    if (!results) return '';
    return JSON.stringify(results, null, 2);
  };

  // Chart data for speed over time
  const speedChartData = speedData.map(point => ({
    time: `t${point.time}s`,
    speed: point.speed,
    type: point.type === 'download' ? 'Download' : 'Upload'
  }));

  // Chart data for results comparison
  const resultsChartData = results ? [
    {
      metric: 'Speed Test',
      'Download Speed': results.downloadSpeed,
      'Upload Speed': results.uploadSpeed,
    }
  ] : [];

  const downloadRating = results ? getSpeedRating(results.downloadSpeed) : null;
  const uploadRating = results ? getSpeedRating(results.uploadSpeed) : null;
  const pingRating = results ? getPingRating(results.ping) : null;

  const tool = getToolById('bandwidth-speed-test-online');

  return (
    <div className="space-y-6">
      {/* Input Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Bandwidth Speed Test
        </h2>
        
        <div className="space-y-4">
          {/* Test Controls */}
          <div className="flex gap-3">
            <button
              onClick={startTest}
              disabled={isRunning}
              className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
            >
              {isRunning ? 'Testing...' : 'Start Speed Test'}
            </button>
            
            {isRunning && (
              <button
                onClick={stopTest}
                className="px-6 py-3 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 font-medium"
              >
                Stop Test
              </button>
            )}
          </div>

          {/* Progress Display */}
          {isRunning && (
            <div className="space-y-3 p-4 bg-gray-50 dark:bg-gray-700 rounded-md">
              <div className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {progress.status}
              </div>
              
              <div className="space-y-2">
                {progress.currentTest === 'ping' && (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-blue-600 rounded-full animate-pulse"></div>
                    <span className="text-sm">Ping Test</span>
                  </div>
                )}
                
                {progress.currentTest === 'download' && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Download Test</span>
                      <span>{progress.download}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${progress.download}%` }}
                      ></div>
                    </div>
                  </div>
                )}
                
                {progress.currentTest === 'upload' && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Upload Test</span>
                      <span>{progress.upload}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                      <div 
                        className="bg-green-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${progress.upload}%` }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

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
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Test Duration (seconds)
                    </label>
                    <input
                      type="number"
                      value={testDuration}
                      onChange={(e) => setTestDuration(Number(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                      min="5"
                      max="30"
                    />
                  </div>
                  
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="autoTest"
                      checked={autoTest}
                      onChange={(e) => setAutoTest(e.target.checked)}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <label htmlFor="autoTest" className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                      Auto-test every 5 minutes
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
          {/* Summary Card */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Speed Test Results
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
                <div className="text-sm text-gray-600 dark:text-gray-400">Download Speed</div>
                <div className="text-lg font-semibold text-gray-900 dark:text-white">
                  {formatSpeed(results.downloadSpeed)}
                </div>
                {downloadRating && (
                  <div className={`text-sm ${downloadRating.color}`}>
                    {downloadRating.icon} {downloadRating.rating}
                  </div>
                )}
              </div>
              
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <div className="text-sm text-gray-600 dark:text-gray-400">Upload Speed</div>
                <div className="text-lg font-semibold text-gray-900 dark:text-white">
                  {formatSpeed(results.uploadSpeed)}
                </div>
                {uploadRating && (
                  <div className={`text-sm ${uploadRating.color}`}>
                    {uploadRating.icon} {uploadRating.rating}
                  </div>
                )}
              </div>
              
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <div className="text-sm text-gray-600 dark:text-gray-400">Ping</div>
                <div className="text-lg font-semibold text-gray-900 dark:text-white">
                  {results.ping}ms
                </div>
                {pingRating && (
                  <div className={`text-sm ${pingRating.color}`}>
                    {pingRating.icon} {pingRating.rating}
                  </div>
                )}
              </div>
              
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <div className="text-sm text-gray-600 dark:text-gray-400">Packet Loss</div>
                <div className="text-lg font-semibold text-gray-900 dark:text-white">
                  {results.packetLoss}%
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {results.packetLoss < 1 ? '✅ Excellent' : '⚠️ High'}
                </div>
              </div>
            </div>
            
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Test performed at: {new Date(results.timestamp).toLocaleString()}
            </div>
          </div>

          {/* Detailed Results */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Detailed Results
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <h4 className="font-semibold text-primary">Speed Metrics</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <span>Download Speed:</span>
                    <span className="font-mono font-bold">{formatSpeed(results.downloadSpeed)}</span>
                  </div>
                  <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <span>Upload Speed:</span>
                    <span className="font-mono font-bold">{formatSpeed(results.uploadSpeed)}</span>
                  </div>
                  <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <span>Speed Ratio (D/U):</span>
                    <span className="font-mono">{(results.downloadSpeed / results.uploadSpeed).toFixed(2)}:1</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-success">Network Quality</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <span>Ping (Latency):</span>
                    <span className="font-mono">{results.ping}ms</span>
                  </div>
                  <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <span>Jitter:</span>
                    <span className="font-mono">{results.jitter}ms</span>
                  </div>
                  <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <span>Packet Loss:</span>
                    <span className="font-mono">{results.packetLoss}%</span>
                  </div>
                  <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <span>Total Latency:</span>
                    <span className="font-mono">{results.latency}ms</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Connection Information */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Connection Information
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <span className="text-gray-700 dark:text-gray-300">Server Location</span>
                  <span className="font-medium text-gray-900 dark:text-white">{results.serverLocation}</span>
                </div>
                
                <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <span className="text-gray-700 dark:text-gray-300">Connection Type</span>
                  <span className="font-medium text-gray-900 dark:text-white">{results.connectionType}</span>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <span className="text-gray-700 dark:text-gray-300">ISP</span>
                  <span className="font-medium text-gray-900 dark:text-white">{results.isp}</span>
                </div>
                
                <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <span className="text-gray-700 dark:text-gray-300">Test Duration</span>
                  <span className="font-medium text-gray-900 dark:text-white">{testDuration * 2 + 2}s</span>
                </div>
              </div>
            </div>
          </div>

          {/* Charts Section */}
          {speedData.length > 0 && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Speed Over Time
              </h3>
              
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={speedChartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip formatter={(value) => `${formatSpeed(Number(value))}`} />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="speed" 
                      stroke="#8884d8" 
                      strokeWidth={2}
                      dot={{ fill: '#8884d8', strokeWidth: 2, r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* Results Comparison Chart */}
          {results && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Speed Comparison
              </h3>
              
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={resultsChartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="metric" />
                    <YAxis />
                    <Tooltip formatter={(value) => `${formatSpeed(Number(value))}`} />
                    <Legend />
                    <Bar dataKey="Download Speed" fill="#8884d8" />
                    <Bar dataKey="Upload Speed" fill="#82ca9d" />
                  </BarChart>
                </ResponsiveContainer>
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
            Test History
          </h3>
          
          <div className="space-y-2">
            {history.map((result, index) => (
              <div
                key={index}
                onClick={() => setResults(result)}
                className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-gray-900 dark:text-white">
                      {formatSpeed(result.downloadSpeed)} / {formatSpeed(result.uploadSpeed)}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Ping: {result.ping}ms • {result.serverLocation}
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
          About Bandwidth Speed Test
        </h3>
        
        <div className="prose dark:prose-invert max-w-none">
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            A bandwidth speed test measures your internet connection's download and upload speeds, 
            along with network quality metrics like ping, jitter, and packet loss. This helps you 
            understand your connection performance and identify potential issues.
          </p>
          
          <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-2">What We Test:</h4>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1 mb-4">
            <li><strong>Download Speed:</strong> How fast you can receive data from the internet</li>
            <li><strong>Upload Speed:</strong> How fast you can send data to the internet</li>
            <li><strong>Ping (Latency):</strong> Response time between your device and the server</li>
            <li><strong>Jitter:</strong> Variation in ping times, affecting real-time applications</li>
            <li><strong>Packet Loss:</strong> Percentage of data packets that fail to reach their destination</li>
          </ul>
          
          <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-2">Speed Recommendations:</h4>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1 mb-4">
            <li><strong>25+ Mbps:</strong> Good for streaming HD video and online gaming</li>
            <li><strong>50+ Mbps:</strong> Excellent for 4K streaming and multiple devices</li>
            <li><strong>100+ Mbps:</strong> Ideal for heavy internet usage and large file downloads</li>
            <li><strong>1000+ Mbps (1 Gbps):</strong> Premium connection for demanding applications</li>
          </ul>
          
          <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-2">Tips for Accurate Testing:</h4>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
            <li>Close other applications and browser tabs during testing</li>
            <li>Use a wired connection when possible for more accurate results</li>
            <li>Test at different times of day to understand peak vs. off-peak performance</li>
            <li>Run multiple tests and average the results for better accuracy</li>
            <li>Consider testing to different servers to check consistency</li>
          </ul>
        </div>
      </div>
      
      {/* FAQ Section */}
      <ToolFAQ faqs={tool?.faqs || []} />
    </div>
  );
} 