'use client';

import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ConversionHistory {
  fromValue: number;
  fromUnit: string;
  toUnit: string;
  result: number;
  timestamp: Date;
}

const TimeConverter: React.FC = () => {
  const [fromValue, setFromValue] = useState<string>('');
  const [fromUnit, setFromUnit] = useState<string>('hours');
  const [toUnit, setToUnit] = useState<string>('minutes');
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [history, setHistory] = useState<ConversionHistory[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);

  const units = [
    { value: 'seconds', name: 'Seconds (s)', symbol: 's' },
    { value: 'minutes', name: 'Minutes (min)', symbol: 'min' },
    { value: 'hours', name: 'Hours (h)', symbol: 'h' },
    { value: 'days', name: 'Days (d)', symbol: 'd' },
    { value: 'weeks', name: 'Weeks (wk)', symbol: 'wk' },
    { value: 'months', name: 'Months (mo)', symbol: 'mo' },
    { value: 'years', name: 'Years (yr)', symbol: 'yr' },
    { value: 'decades', name: 'Decades (dec)', symbol: 'dec' },
    { value: 'centuries', name: 'Centuries (cent)', symbol: 'cent' },
    { value: 'milliseconds', name: 'Milliseconds (ms)', symbol: 'ms' },
    { value: 'microseconds', name: 'Microseconds (μs)', symbol: 'μs' },
    { value: 'nanoseconds', name: 'Nanoseconds (ns)', symbol: 'ns' }
  ];

  // Conversion factors to seconds
  const conversionFactors = {
    nanoseconds: 0.000000001,
    microseconds: 0.000001,
    milliseconds: 0.001,
    seconds: 1,
    minutes: 60,
    hours: 3600,
    days: 86400,
    weeks: 604800,
    months: 2592000, // Average 30 days
    years: 31536000, // 365 days
    decades: 315360000,
    centuries: 3153600000
  };

  // Convert time from one unit to another
  const convertTime = (value: number, fromUnit: string, toUnit: string): number => {
    if (fromUnit === toUnit) return value;
    
    // Convert to seconds first, then to target unit
    const seconds = value * conversionFactors[fromUnit as keyof typeof conversionFactors];
    return seconds / conversionFactors[toUnit as keyof typeof conversionFactors];
  };

  // Handle conversion
  const handleConvert = () => {
    setError('');
    
    if (!fromValue.trim()) {
      setResult('');
      return;
    }

    const numValue = parseFloat(fromValue);
    if (isNaN(numValue)) {
      setError('Please enter a valid number');
      setResult('');
      return;
    }

    if (numValue < 0) {
      setError('Time cannot be negative');
      setResult('');
      return;
    }

    try {
      const converted = convertTime(numValue, fromUnit, toUnit);
      setResult(converted.toFixed(6));
      
      // Add to history
      const newHistory = [
        {
          fromValue: numValue,
          fromUnit,
          toUnit,
          result: converted,
          timestamp: new Date()
        },
        ...history.slice(0, 9)
      ];
      setHistory(newHistory);
      localStorage.setItem('timeConverterHistory', JSON.stringify(newHistory));
    } catch (error) {
      setError('Conversion failed. Please check your input.');
      setResult('');
    }
  };

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('timeConverterHistory');
    if (savedHistory) {
      try {
        const parsed = JSON.parse(savedHistory);
        setHistory(parsed.map((item: any) => ({
          ...item,
          timestamp: new Date(item.timestamp)
        })));
      } catch (error) {
        console.error('Failed to load history');
      }
    }
  }, []);

  // Auto-convert when inputs change
  useEffect(() => {
    handleConvert();
  }, [fromValue, fromUnit, toUnit]);

  // Clear history
  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('timeConverterHistory');
  };

  // Quick examples
  const quickExamples = [
    { fromValue: '1', fromUnit: 'hours', toUnit: 'minutes', description: '1 Hour to Minutes' },
    { fromValue: '24', fromUnit: 'hours', toUnit: 'days', description: '24 Hours to Days' },
    { fromValue: '7', fromUnit: 'days', toUnit: 'weeks', description: '7 Days to Weeks' },
    { fromValue: '365', fromUnit: 'days', toUnit: 'years', description: '365 Days to Years' }
  ];

  const handleQuickExample = (example: typeof quickExamples[0]) => {
    setFromValue(example.fromValue);
    setFromUnit(example.fromUnit);
    setToUnit(example.toUnit);
  };

  // Chart data for time conversion visualization
  const chartData = Array.from({ length: 21 }, (_, i) => {
    const hours = i * 0.5; // 0 to 10 hours
    const minutes = convertTime(hours, 'hours', 'minutes');
    const days = convertTime(hours, 'hours', 'days');
    
    return {
      hours: parseFloat(hours.toFixed(1)),
      minutes: parseFloat(minutes.toFixed(0)),
      days: parseFloat(days.toFixed(3))
    };
  });

  const getCurrentUnitSymbol = (unit: string) => {
    return units.find(u => u.value === unit)?.symbol || '';
  };

  return (
    <div className="space-y-6">
      {/* Main Converter */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Time Converter
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          {/* From Unit */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              From Unit
            </label>
            <select
              value={fromUnit}
              onChange={(e) => setFromUnit(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            >
              {units.map(unit => (
                <option key={unit.value} value={unit.value}>
                  {unit.name}
                </option>
              ))}
            </select>
          </div>

          {/* Input Value */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Input Value
            </label>
            <div className="relative">
              <input
                type="text"
                value={fromValue}
                onChange={(e) => setFromValue(e.target.value)}
                placeholder={`Enter time in ${fromUnit}`}
                className="w-full px-3 py-2 pr-8 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              />
              <span className="absolute right-3 top-2 text-gray-500 dark:text-gray-400 text-sm">
                {getCurrentUnitSymbol(fromUnit)}
              </span>
            </div>
          </div>

          {/* To Unit */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              To Unit
            </label>
            <select
              value={toUnit}
              onChange={(e) => setToUnit(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            >
              {units.map(unit => (
                <option key={unit.value} value={unit.value}>
                  {unit.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Result */}
        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
          <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Result:</div>
          <div className="text-2xl font-mono text-gray-900 dark:text-white">
            {result ? `${result} ${getCurrentUnitSymbol(toUnit)}` : 'Enter a value to convert'}
          </div>
          {error && (
            <div className="text-red-600 dark:text-red-400 text-sm mt-2">
              {error}
            </div>
          )}
        </div>
      </div>

      {/* Quick Examples */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Quick Examples
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {quickExamples.map((example, index) => (
            <button
              key={index}
              onClick={() => handleQuickExample(example)}
              className="p-3 text-left border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <div className="text-sm font-medium text-gray-900 dark:text-white">
                {example.description}
              </div>
              <div className="text-xs text-gray-600 dark:text-gray-400">
                {example.fromValue} {getCurrentUnitSymbol(example.fromUnit)} → {getCurrentUnitSymbol(example.toUnit)}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Time Conversion Chart (0-10 Hours)
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="hours" 
                label={{ value: 'Hours', position: 'insideBottom', offset: -5 }}
              />
              <YAxis 
                label={{ value: 'Time', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip 
                formatter={(value: number, name: string) => [
                  value.toFixed(1), 
                  name.charAt(0).toUpperCase() + name.slice(1)
                ]}
                labelFormatter={(label) => `${label} h`}
              />
              <Line 
                type="monotone" 
                dataKey="minutes" 
                stroke="#3b82f6" 
                strokeWidth={2}
                dot={false}
                name="minutes"
              />
              <Line 
                type="monotone" 
                dataKey="days" 
                stroke="#10b981" 
                strokeWidth={2}
                dot={false}
                name="days"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Conversion History */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Conversion History
          </h3>
          <div className="space-x-2">
            <button
              onClick={() => setShowHistory(!showHistory)}
              className="px-3 py-1 text-sm bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded hover:bg-blue-200 dark:hover:bg-blue-800"
            >
              {showHistory ? 'Hide' : 'Show'} History
            </button>
            {history.length > 0 && (
              <button
                onClick={clearHistory}
                className="px-3 py-1 text-sm bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 rounded hover:bg-red-200 dark:hover:bg-red-800"
              >
                Clear
              </button>
            )}
          </div>
        </div>
        
        {showHistory && (
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {history.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400 text-sm">
                No conversion history yet.
              </p>
            ) : (
              history.map((item, index) => (
                <div
                  key={index}
                  className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg text-sm"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="font-mono">
                        {item.fromValue} {getCurrentUnitSymbol(item.fromUnit)} → {item.result.toFixed(6)} {getCurrentUnitSymbol(item.toUnit)}
                      </div>
                      <div className="text-gray-500 dark:text-gray-400 text-xs mt-1">
                        {item.timestamp.toLocaleString()}
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setFromValue(item.fromValue.toString());
                        setFromUnit(item.fromUnit);
                        setToUnit(item.toUnit);
                      }}
                      className="ml-2 px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded hover:bg-blue-200 dark:hover:bg-blue-800"
                    >
                      Use
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Unit Information */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          About Time Units
        </h3>
        <div className="prose dark:prose-invert max-w-none">
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Time is measured in various units depending on the context and scale of measurement:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Small Time Units:</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-600 dark:text-gray-400 text-sm">
                <li><strong>Nanoseconds (ns):</strong> 1 billionth of a second</li>
                <li><strong>Microseconds (μs):</strong> 1 millionth of a second</li>
                <li><strong>Milliseconds (ms):</strong> 1 thousandth of a second</li>
                <li><strong>Seconds (s):</strong> Base unit of time</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Large Time Units:</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-600 dark:text-gray-400 text-sm">
                <li><strong>Minutes (min):</strong> 60 seconds</li>
                <li><strong>Hours (h):</strong> 60 minutes</li>
                <li><strong>Days (d):</strong> 24 hours</li>
                <li><strong>Weeks (wk):</strong> 7 days</li>
              </ul>
            </div>
          </div>
          <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Common Conversions:</h4>
            <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
              <li>• 1 minute = 60 seconds = 60,000 milliseconds</li>
              <li>• 1 hour = 60 minutes = 3,600 seconds</li>
              <li>• 1 day = 24 hours = 1,440 minutes = 86,400 seconds</li>
              <li>• 1 week = 7 days = 168 hours = 604,800 seconds</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimeConverter; 