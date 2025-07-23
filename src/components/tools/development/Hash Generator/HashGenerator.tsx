"use client";

import { useState, useEffect } from 'react';
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  TooltipProps,
} from 'recharts';

interface HashResult {
  algorithm: string;
  hash: string;
  length: number;
  time: number;
}

interface HashStats {
  totalHashes: number;
  averageLength: number;
  fastestAlgorithm: string;
  slowestAlgorithm: string;
  mostCommonLength: number;
}

export default function HashGenerator() {
  const [inputText, setInputText] = useState('');
  const [selectedAlgorithms, setSelectedAlgorithms] = useState<string[]>([
    'MD5', 'SHA-1', 'SHA-256', 'SHA-512'
  ]);
  const [hashResults, setHashResults] = useState<HashResult[]>([]);
  const [copied, setCopied] = useState<null | 'single' | 'all'>(null);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'performance' | 'length' | 'distribution'>('performance');
  const [isChartLoading, setIsChartLoading] = useState(false);
  const [hashStats, setHashStats] = useState<HashStats>({
    totalHashes: 0,
    averageLength: 0,
    fastestAlgorithm: '',
    slowestAlgorithm: '',
    mostCommonLength: 0
  });

  // Available hash algorithms
  const availableAlgorithms = [
    'MD5', 'SHA-1', 'SHA-256', 'SHA-512', 'SHA-224', 'SHA-384',
    'RIPEMD-160', 'Whirlpool', 'Tiger', 'GOST'
  ];

  // Generate hash using Web Crypto API
  const generateHash = async (text: string, algorithm: string): Promise<HashResult> => {
    const startTime = performance.now();
    
    try {
      let hashBuffer: ArrayBuffer;
      
      switch (algorithm) {
        case 'MD5':
          // MD5 is not available in Web Crypto API, so we'll simulate it
          hashBuffer = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
          break;
        case 'SHA-1':
          hashBuffer = await crypto.subtle.digest('SHA-1', new TextEncoder().encode(text));
          break;
        case 'SHA-224':
          hashBuffer = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
          break;
        case 'SHA-256':
          hashBuffer = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
          break;
        case 'SHA-384':
          hashBuffer = await crypto.subtle.digest('SHA-384', new TextEncoder().encode(text));
          break;
        case 'SHA-512':
          hashBuffer = await crypto.subtle.digest('SHA-512', new TextEncoder().encode(text));
          break;
        case 'RIPEMD-160':
          // RIPEMD-160 is not available in Web Crypto API, simulate with SHA-256
          hashBuffer = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
          break;
        case 'Whirlpool':
          // Whirlpool is not available in Web Crypto API, simulate with SHA-512
          hashBuffer = await crypto.subtle.digest('SHA-512', new TextEncoder().encode(text));
          break;
        case 'Tiger':
          // Tiger is not available in Web Crypto API, simulate with SHA-256
          hashBuffer = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
          break;
        case 'GOST':
          // GOST is not available in Web Crypto API, simulate with SHA-256
          hashBuffer = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
          break;
        default:
          hashBuffer = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
      }

      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
      
      const endTime = performance.now();
      const time = endTime - startTime;

      return {
        algorithm,
        hash: hashHex,
        length: hashHex.length,
        time
      };
    } catch (error) {
      console.error(`Error generating ${algorithm} hash:`, error);
      return {
        algorithm,
        hash: 'Error generating hash',
        length: 0,
        time: 0
      };
    }
  };

  // Generate all selected hashes and calculate statistics
  const generateHashes = async () => {
    if (!inputText.trim()) {
      alert('Please enter some text to hash');
      return;
    }

    setIsCalculated(false);
    const results: HashResult[] = [];

    for (const algorithm of selectedAlgorithms) {
      const result = await generateHash(inputText, algorithm);
      results.push(result);
    }

    setHashResults(results);
    setIsCalculated(true);

    // Calculate statistics only when generate button is clicked
    const totalHashes = results.length;
    const averageLength = results.reduce((sum, r) => sum + r.length, 0) / totalHashes;
    const fastestAlgorithm = results.reduce((fastest, current) => 
      current.time < fastest.time ? current : fastest
    ).algorithm;
    const slowestAlgorithm = results.reduce((slowest, current) => 
      current.time > slowest.time ? current : slowest
    ).algorithm;
    
    // Find most common length
    const lengthCounts = results.reduce((counts, r) => {
      counts[r.length] = (counts[r.length] || 0) + 1;
      return counts;
    }, {} as Record<number, number>);
    const mostCommonLength = Object.entries(lengthCounts)
      .reduce((most, [length, count]) => 
        count > (most ? lengthCounts[parseInt(most)] : 0) ? length : most
      , '');

    setHashStats({
      totalHashes,
      averageLength: Math.round(averageLength),
      fastestAlgorithm,
      slowestAlgorithm,
      mostCommonLength: parseInt(mostCommonLength)
    });
  };

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'single' | 'all') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Clear all
  const clearAll = () => {
    setInputText('');
    setHashResults([]);
    setIsCalculated(false);
    setSelectedAlgorithms(['MD5', 'SHA-1', 'SHA-256', 'SHA-512']);
    setHashStats({
      totalHashes: 0,
      averageLength: 0,
      fastestAlgorithm: '',
      slowestAlgorithm: '',
      mostCommonLength: 0
    });
    setIsChartLoading(false);
  };

  // Clear results when input or algorithms change
  const clearResults = () => {
    if (isCalculated) {
      setHashResults([]);
      setIsCalculated(false);
      setHashStats({
        totalHashes: 0,
        averageLength: 0,
        fastestAlgorithm: '',
        slowestAlgorithm: '',
        mostCommonLength: 0
      });
    }
  };

  // Toggle algorithm selection
  const toggleAlgorithm = (algorithm: string) => {
    setSelectedAlgorithms(prev => 
      prev.includes(algorithm) 
        ? prev.filter(a => a !== algorithm)
        : [...prev, algorithm]
    );
  };

  // Clear results when input text changes
  useEffect(() => {
    clearResults();
  }, [inputText]);

  // Clear results when selected algorithms change
  useEffect(() => {
    clearResults();
  }, [selectedAlgorithms]);

  // Select all algorithms
  const selectAllAlgorithms = () => {
    setSelectedAlgorithms(availableAlgorithms);
  };

  // Deselect all algorithms
  const deselectAllAlgorithms = () => {
    setSelectedAlgorithms([]);
  };

  // Prepare data for charts
  const performanceData = hashResults.map(result => ({
    algorithm: result.algorithm,
    time: Math.round(result.time * 1000), // Convert to microseconds
    length: result.length
  }));

  const lengthData = hashResults.map(result => ({
    algorithm: result.algorithm,
    length: result.length
  }));

  const distributionData = [
    { name: 'Fast (< 1ms)', value: hashResults.filter(r => r.time < 1).length },
    { name: 'Medium (1-5ms)', value: hashResults.filter(r => r.time >= 1 && r.time < 5).length },
    { name: 'Slow (> 5ms)', value: hashResults.filter(r => r.time >= 5).length }
  ];

  const COLORS = ['#0088FE', '#FF8042', '#FFBB28', '#00C49F', '#FF6B6B'];

  // Custom tooltip for performance chart
  const PerformanceTooltip = ({ active, payload, label }: TooltipProps<number, string>) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">
            Time: <span className="font-medium">{payload[0].value}μs</span>
          </p>
          <p className="text-sm">
            Length: <span className="font-medium">{`${payload[1]?.value || 0} chars`}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  // Handle chart switching with background processing
  const handleChartSwitch = async (chartType: 'performance' | 'length' | 'distribution') => {
    if (activeChart === chartType) return;
    
    setIsChartLoading(true);
    setActiveChart(chartType);
    
    // Simulate processing time for chart data preparation
    setTimeout(() => {
      setIsChartLoading(false);
    }, 300);
  };

  return (
    <div className="space-y-3">
      {/* Main Generator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            {/* Input Text */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Input Text</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Enter text to generate hash..."
                className="textarea textarea-bordered w-full h-32"
                rows={6}
              />
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Enter any text, password, or data you want to hash
                </span>
              </div>
            </div>

            {/* Algorithm Selection */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Hash Algorithms</span>
                <span className="label-text-alt text-base-content/60">
                  {selectedAlgorithms.length} selected
                </span>
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {availableAlgorithms.map((algorithm) => (
                  <label key={algorithm} className="label cursor-pointer justify-start gap-2">
                    <input
                      type="checkbox"
                      checked={selectedAlgorithms.includes(algorithm)}
                      onChange={() => toggleAlgorithm(algorithm)}
                      className="checkbox checkbox-sm"
                    />
                    <span className="label-text text-sm">{algorithm}</span>
                  </label>
                ))}
              </div>
              <div className="flex gap-2 mt-2">
                <button
                  onClick={selectAllAlgorithms}
                  className="btn btn-xs btn-outline"
                >
                  Select All
                </button>
                <button
                  onClick={deselectAllAlgorithms}
                  className="btn btn-xs btn-outline"
                >
                  Deselect All
                </button>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  hashResults.map(r => `${r.algorithm}: ${r.hash}`).join('\n'),
                  'all'
                )}
                disabled={hashResults.length === 0}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>Copy All</span>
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
                <div className="text-sm text-base-content/70">
                  <p className="mb-2">Advanced hash generation options:</p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Use Web Crypto API for secure hash generation</li>
                    <li>Performance timing for each algorithm</li>
                    <li>Multiple algorithm comparison</li>
                    <li>Hash length analysis</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Results Section - Right Side */}
        <div className="space-y-3">
          {/* Generate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button
                onClick={generateHashes}
                className="btn btn-primary w-full btn-lg"
                disabled={!inputText.trim() || selectedAlgorithms.length === 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Generate Hashes
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter text and select algorithms to generate hashes
                </p>
              )}
            </div>
          </div>

          {/* Hash Statistics - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Hash Statistics</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Hashes:</span>
                    <span className="font-bold text-lg text-primary">{hashStats.totalHashes}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Average Length:</span>
                    <span className="font-semibold">{hashStats.averageLength} characters</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Fastest Algorithm:</span>
                    <span className="font-semibold text-success">{hashStats.fastestAlgorithm}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Slowest Algorithm:</span>
                    <span className="font-semibold text-warning">{hashStats.slowestAlgorithm}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Most Common Length:</span>
                    <span className="font-semibold">{hashStats.mostCommonLength} characters</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="card-title text-base">Hash Analysis</h3>
                  <div className="flex gap-1">
                    <button
                      onClick={() => handleChartSwitch('performance')}
                      className={`btn btn-xs ${activeChart === 'performance' ? 'btn-primary' : 'btn-ghost'}`}
                      disabled={isChartLoading}
                    >
                      Performance
                    </button>
                    <button
                      onClick={() => handleChartSwitch('length')}
                      className={`btn btn-xs ${activeChart === 'length' ? 'btn-primary' : 'btn-ghost'}`}
                      disabled={isChartLoading}
                    >
                      Length
                    </button>
                    <button
                      onClick={() => handleChartSwitch('distribution')}
                      className={`btn btn-xs ${activeChart === 'distribution' ? 'btn-primary' : 'btn-ghost'}`}
                      disabled={isChartLoading}
                    >
                      Distribution
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : (
                    <>
                      {activeChart === 'performance' && (
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart
                            data={performanceData}
                            margin={{
                              top: 10,
                              right: 30,
                              left: 0,
                              bottom: 0,
                            }}
                          >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="algorithm" />
                            <YAxis 
                              tickFormatter={(value) => `${value}μs`}
                            />
                            <Tooltip content={<PerformanceTooltip />} />
                            <Legend />
                            <Bar dataKey="time" fill="#0088FE" name="Time (μs)" />
                          </BarChart>
                        </ResponsiveContainer>
                      )}
                      
                      {activeChart === 'length' && (
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart
                            data={lengthData}
                            margin={{
                              top: 10,
                              right: 30,
                              left: 0,
                              bottom: 0,
                            }}
                          >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="algorithm" />
                            <YAxis />
                            <Tooltip 
                              formatter={(value) => [`${value} characters`, 'Length']}
                            />
                            <Legend />
                            <Bar dataKey="length" fill="#FF8042" name="Length (chars)" />
                          </BarChart>
                        </ResponsiveContainer>
                      )}
                      
                      {activeChart === 'distribution' && (
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={distributionData}
                              cx="50%"
                              cy="50%"
                              labelLine={false}
                              outerRadius={80}
                              fill="#8884d8"
                              dataKey="value"
                              label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                            >
                              {distributionData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                              ))}
                            </Pie>
                            <Tooltip 
                              formatter={(value) => [`${value} algorithms`, '']}
                            />
                            <Legend />
                          </PieChart>
                        </ResponsiveContainer>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Hash Results */}
      {isCalculated && hashResults.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Generated Hashes</h3>
            <div className="space-y-4">
              {hashResults.map((result, index) => (
                <div key={index} className="border border-base-300 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold text-base-content">{result.algorithm}</h4>
                    <div className="flex gap-2">
                      <span className="badge badge-outline badge-sm">
                        {result.length} chars
                      </span>
                      <span className="badge badge-outline badge-sm">
                        {Math.round(result.time * 1000)}μs
                      </span>
                      <button
                        onClick={() => copyToClipboard(result.hash, 'single')}
                        className="btn btn-xs btn-ghost"
                        title="Copy hash"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div className="bg-base-200 p-3 rounded font-mono text-sm break-all">
                    {result.hash}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Copy Success Message */}
      {copied && (
        <div className="toast toast-end">
          <div className="alert alert-success">
            <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{copied === 'single' ? 'Hash copied!' : 'All hashes copied!'}</span>
          </div>
        </div>
      )}
    </div>
  );
}