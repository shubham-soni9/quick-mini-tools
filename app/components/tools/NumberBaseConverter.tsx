'use client';

import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ConversionHistory {
  fromValue: string;
  fromBase: number;
  toBase: number;
  result: string;
  timestamp: Date;
}

const NumberBaseConverter: React.FC = () => {
  const [fromValue, setFromValue] = useState<string>('');
  const [fromBase, setFromBase] = useState<number>(10);
  const [toBase, setToBase] = useState<number>(2);
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [history, setHistory] = useState<ConversionHistory[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);

  // Common bases with their names
  const commonBases = [
    { value: 2, name: 'Binary (Base 2)' },
    { value: 8, name: 'Octal (Base 8)' },
    { value: 10, name: 'Decimal (Base 10)' },
    { value: 16, name: 'Hexadecimal (Base 16)' },
    { value: 32, name: 'Base 32' },
    { value: 36, name: 'Base 36' }
  ];

  // Custom bases for dropdown
  const customBases = Array.from({ length: 35 }, (_, i) => i + 2).filter(base => 
    ![2, 8, 10, 16, 32, 36].includes(base)
  );

  // Convert number from one base to another
  const convertBase = (value: string, fromBase: number, toBase: number): string => {
    try {
      // Convert to decimal first
      const decimal = parseInt(value, fromBase);
      if (isNaN(decimal)) {
        throw new Error('Invalid input for the specified base');
      }
      
      // Convert from decimal to target base
      return decimal.toString(toBase).toUpperCase();
    } catch (error) {
      throw new Error('Conversion failed');
    }
  };

  // Validate input for a given base
  const validateInput = (value: string, base: number): boolean => {
    if (!value) return true;
    
    const validChars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'.slice(0, base);
    const regex = new RegExp(`^[${validChars}]+$`, 'i');
    return regex.test(value);
  };

  // Handle conversion
  const handleConvert = () => {
    setError('');
    
    if (!fromValue.trim()) {
      setResult('');
      return;
    }

    if (!validateInput(fromValue, fromBase)) {
      setError(`Invalid input for base ${fromBase}. Valid characters: ${'0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'.slice(0, fromBase)}`);
      setResult('');
      return;
    }

    try {
      const converted = convertBase(fromValue, fromBase, toBase);
      setResult(converted);
      
      // Add to history
      const newHistory = [
        {
          fromValue,
          fromBase,
          toBase,
          result: converted,
          timestamp: new Date()
        },
        ...history.slice(0, 9)
      ];
      setHistory(newHistory);
      localStorage.setItem('numberBaseConverterHistory', JSON.stringify(newHistory));
    } catch (error) {
      setError('Conversion failed. Please check your input.');
      setResult('');
    }
  };

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('numberBaseConverterHistory');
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
  }, [fromValue, fromBase, toBase]);

  // Clear history
  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('numberBaseConverterHistory');
  };

  // Quick examples
  const quickExamples = [
    { fromValue: '255', fromBase: 10, toBase: 16, description: 'Decimal to Hex' },
    { fromValue: '1010', fromBase: 2, toBase: 10, description: 'Binary to Decimal' },
    { fromValue: 'FF', fromBase: 16, toBase: 2, description: 'Hex to Binary' },
    { fromValue: '123', fromBase: 8, toBase: 10, description: 'Octal to Decimal' }
  ];

  const handleQuickExample = (example: typeof quickExamples[0]) => {
    setFromValue(example.fromValue);
    setFromBase(example.fromBase);
    setToBase(example.toBase);
  };

  // Chart data for base conversion visualization
  const chartData = commonBases.map(base => ({
    base: base.value,
    name: base.name,
    maxValue: Math.pow(base.value, 3) - 1,
    efficiency: Math.log2(base.value)
  }));

  return (
    <div className="space-y-6">
      {/* Main Converter */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Number Base Converter
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          {/* From Base */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              From Base
            </label>
            <select
              value={fromBase}
              onChange={(e) => setFromBase(Number(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            >
              {commonBases.map(base => (
                <option key={base.value} value={base.value}>
                  {base.name}
                </option>
              ))}
              {customBases.map(base => (
                <option key={base} value={base}>
                  Base {base}
                </option>
              ))}
            </select>
          </div>

          {/* Input Value */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Input Value
            </label>
            <input
              type="text"
              value={fromValue}
              onChange={(e) => setFromValue(e.target.value.toUpperCase())}
              placeholder={`Enter number in base ${fromBase}`}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            />
          </div>

          {/* To Base */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              To Base
            </label>
            <select
              value={toBase}
              onChange={(e) => setToBase(Number(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            >
              {commonBases.map(base => (
                <option key={base.value} value={base.value}>
                  {base.name}
                </option>
              ))}
              {customBases.map(base => (
                <option key={base} value={base}>
                  Base {base}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Result */}
        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
          <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Result:</div>
          <div className="text-2xl font-mono text-gray-900 dark:text-white break-all">
            {result || 'Enter a value to convert'}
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
                {example.fromValue} (base {example.fromBase}) → base {example.toBase}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Base Conversion Efficiency
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="base" 
                label={{ value: 'Base', position: 'insideBottom', offset: -5 }}
              />
              <YAxis 
                label={{ value: 'Efficiency (log₂)', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip 
                formatter={(value: number) => [value.toFixed(2), 'Efficiency']}
                labelFormatter={(label) => `Base ${label}`}
              />
              <Line 
                type="monotone" 
                dataKey="efficiency" 
                stroke="#3b82f6" 
                strokeWidth={2}
                dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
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
                        {item.fromValue} (base {item.fromBase}) → {item.result} (base {item.toBase})
                      </div>
                      <div className="text-gray-500 dark:text-gray-400 text-xs mt-1">
                        {item.timestamp.toLocaleString()}
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setFromValue(item.fromValue);
                        setFromBase(item.fromBase);
                        setToBase(item.toBase);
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
          About Number Base Conversion
        </h3>
        <div className="prose dark:prose-invert max-w-none">
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Number base conversion is the process of changing a number from one base (radix) to another. 
            The most common bases are:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400">
            <li><strong>Binary (Base 2):</strong> Uses only 0 and 1, fundamental in computer science</li>
            <li><strong>Octal (Base 8):</strong> Uses digits 0-7, useful in Unix file permissions</li>
            <li><strong>Decimal (Base 10):</strong> Standard number system using digits 0-9</li>
            <li><strong>Hexadecimal (Base 16):</strong> Uses digits 0-9 and letters A-F, common in programming</li>
            <li><strong>Base 32:</strong> Uses digits 0-9 and letters A-V, used in some encoding schemes</li>
            <li><strong>Base 36:</strong> Uses digits 0-9 and letters A-Z, maximum base for alphanumeric representation</li>
          </ul>
          <p className="text-gray-600 dark:text-gray-400 mt-4">
            This converter supports all bases from 2 to 36, allowing you to convert between any combination 
            of these number systems for programming, mathematics, and various technical applications.
          </p>
        </div>
      </div>
    </div>
  );
};

export default NumberBaseConverter; 