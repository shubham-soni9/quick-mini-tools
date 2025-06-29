'use client';

import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ConversionHistory {
  fromValue: number;
  fromType: string;
  compoundingFrequency: number;
  toType: string;
  result: number;
  timestamp: Date;
}

const InterestRateConverter: React.FC = () => {
  const [fromValue, setFromValue] = useState<string>('');
  const [fromType, setFromType] = useState<string>('nominal');
  const [compoundingFrequency, setCompoundingFrequency] = useState<number>(12);
  const [toType, setToType] = useState<string>('effective');
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [history, setHistory] = useState<ConversionHistory[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);

  const rateTypes = [
    { value: 'nominal', name: 'Nominal Annual Rate' },
    { value: 'effective', name: 'Effective Annual Rate' }
  ];

  const compoundingFrequencies = [
    { value: 1, name: 'Annually (1x per year)' },
    { value: 2, name: 'Semi-annually (2x per year)' },
    { value: 4, name: 'Quarterly (4x per year)' },
    { value: 12, name: 'Monthly (12x per year)' },
    { value: 26, name: 'Bi-weekly (26x per year)' },
    { value: 52, name: 'Weekly (52x per year)' },
    { value: 365, name: 'Daily (365x per year)' },
    { value: 365.25, name: 'Daily (365.25x per year)' }
  ];

  // Convert between nominal and effective rates
  const convertInterestRate = (rate: number, fromType: string, compoundingFreq: number, toType: string): number => {
    if (fromType === toType) return rate;
    
    if (fromType === 'nominal' && toType === 'effective') {
      // Convert nominal to effective: EAR = (1 + r/n)^n - 1
      return Math.pow(1 + rate / 100 / compoundingFreq, compoundingFreq) - 1;
    } else if (fromType === 'effective' && toType === 'nominal') {
      // Convert effective to nominal: r = n * ((1 + EAR)^(1/n) - 1)
      return compoundingFreq * (Math.pow(1 + rate / 100, 1 / compoundingFreq) - 1);
    }
    
    throw new Error('Invalid conversion');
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
      setError('Interest rate cannot be negative');
      setResult('');
      return;
    }

    if (numValue > 1000) {
      setError('Interest rate seems too high. Please check your input.');
      setResult('');
      return;
    }

    try {
      const converted = convertInterestRate(numValue, fromType, compoundingFrequency, toType);
      setResult((converted * 100).toFixed(4));
      
      // Add to history
      const newHistory = [
        {
          fromValue: numValue,
          fromType,
          compoundingFrequency,
          toType,
          result: converted * 100,
          timestamp: new Date()
        },
        ...history.slice(0, 9)
      ];
      setHistory(newHistory);
      localStorage.setItem('interestRateConverterHistory', JSON.stringify(newHistory));
    } catch (error) {
      setError('Conversion failed. Please check your input.');
      setResult('');
    }
  };

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('interestRateConverterHistory');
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
  }, [fromValue, fromType, compoundingFrequency, toType]);

  // Clear history
  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('interestRateConverterHistory');
  };

  // Quick examples
  const quickExamples = [
    { fromValue: '12', fromType: 'nominal', compoundingFrequency: 12, toType: 'effective', description: '12% Nominal (Monthly) to Effective' },
    { fromValue: '8', fromType: 'effective', compoundingFrequency: 4, toType: 'nominal', description: '8% Effective to Nominal (Quarterly)' },
    { fromValue: '6', fromType: 'nominal', compoundingFrequency: 2, toType: 'effective', description: '6% Nominal (Semi-annual) to Effective' },
    { fromValue: '15', fromType: 'nominal', compoundingFrequency: 365, toType: 'effective', description: '15% Nominal (Daily) to Effective' }
  ];

  const handleQuickExample = (example: typeof quickExamples[0]) => {
    setFromValue(example.fromValue);
    setFromType(example.fromType);
    setCompoundingFrequency(example.compoundingFrequency);
    setToType(example.toType);
  };

  // Chart data for interest rate conversion visualization
  const chartData = Array.from({ length: 21 }, (_, i) => {
    const nominalRate = i * 0.5; // 0% to 10%
    const effectiveRate = convertInterestRate(nominalRate, 'nominal', 12, 'effective') * 100;
    const quarterlyEffective = convertInterestRate(nominalRate, 'nominal', 4, 'effective') * 100;
    
    return {
      nominalRate: parseFloat(nominalRate.toFixed(1)),
      monthlyEffective: parseFloat(effectiveRate.toFixed(2)),
      quarterlyEffective: parseFloat(quarterlyEffective.toFixed(2))
    };
  });

  const getCurrentTypeName = (type: string) => {
    return rateTypes.find(t => t.value === type)?.name || '';
  };

  const getCompoundingName = (freq: number) => {
    return compoundingFrequencies.find(f => f.value === freq)?.name || '';
  };

  return (
    <div className="space-y-6">
      {/* Main Converter */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Interest Rate Converter
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          {/* From Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              From Type
            </label>
            <select
              value={fromType}
              onChange={(e) => setFromType(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            >
              {rateTypes.map(type => (
                <option key={type.value} value={type.value}>
                  {type.name}
                </option>
              ))}
            </select>
          </div>

          {/* Input Value */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Interest Rate (%)
            </label>
            <div className="relative">
              <input
                type="text"
                value={fromValue}
                onChange={(e) => setFromValue(e.target.value)}
                placeholder="Enter interest rate"
                className="w-full px-3 py-2 pr-8 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              />
              <span className="absolute right-3 top-2 text-gray-500 dark:text-gray-400 text-sm">
                %
              </span>
            </div>
          </div>

          {/* Compounding Frequency */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Compounding Frequency
            </label>
            <select
              value={compoundingFrequency}
              onChange={(e) => setCompoundingFrequency(Number(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            >
              {compoundingFrequencies.map(freq => (
                <option key={freq.value} value={freq.value}>
                  {freq.name}
                </option>
              ))}
            </select>
          </div>

          {/* To Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              To Type
            </label>
            <select
              value={toType}
              onChange={(e) => setToType(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            >
              {rateTypes.map(type => (
                <option key={type.value} value={type.value}>
                  {type.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Result */}
        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
          <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Result:</div>
          <div className="text-2xl font-mono text-gray-900 dark:text-white">
            {result ? `${result}%` : 'Enter a value to convert'}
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
                {example.fromValue}% {example.fromType} → {example.toType}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Interest Rate Conversion Chart (0-10% Nominal)
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="nominalRate" 
                label={{ value: 'Nominal Rate (%)', position: 'insideBottom', offset: -5 }}
              />
              <YAxis 
                label={{ value: 'Effective Rate (%)', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip 
                formatter={(value: number, name: string) => [
                  value.toFixed(2) + '%', 
                  name.charAt(0).toUpperCase() + name.slice(1)
                ]}
                labelFormatter={(label) => `${label}% Nominal`}
              />
              <Line 
                type="monotone" 
                dataKey="monthlyEffective" 
                stroke="#3b82f6" 
                strokeWidth={2}
                dot={false}
                name="monthlyEffective"
              />
              <Line 
                type="monotone" 
                dataKey="quarterlyEffective" 
                stroke="#10b981" 
                strokeWidth={2}
                dot={false}
                name="quarterlyEffective"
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
                        {item.fromValue}% {getCurrentTypeName(item.fromType)} → {item.result.toFixed(4)}% {getCurrentTypeName(item.toType)}
                      </div>
                      <div className="text-gray-500 dark:text-gray-400 text-xs mt-1">
                        {getCompoundingName(item.compoundingFrequency)} • {item.timestamp.toLocaleString()}
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setFromValue(item.fromValue.toString());
                        setFromType(item.fromType);
                        setCompoundingFrequency(item.compoundingFrequency);
                        setToType(item.toType);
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
          About Interest Rate Types
        </h3>
        <div className="prose dark:prose-invert max-w-none">
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Interest rates can be expressed in different ways depending on how frequently interest is compounded:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Nominal Annual Rate:</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-600 dark:text-gray-400 text-sm">
                <li>Stated annual interest rate</li>
                <li>Does not account for compounding frequency</li>
                <li>Common in loan agreements and advertisements</li>
                <li>Example: 12% APR (Annual Percentage Rate)</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Effective Annual Rate:</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-600 dark:text-gray-400 text-sm">
                <li>Actual annual rate after compounding</li>
                <li>Accounts for compounding frequency</li>
                <li>More accurate for comparison</li>
                <li>Example: 12.68% EAR (monthly compounding)</li>
              </ul>
            </div>
          </div>
          <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Key Formulas:</h4>
            <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
              <li>• <strong>Nominal to Effective:</strong> EAR = (1 + r/n)^n - 1</li>
              <li>• <strong>Effective to Nominal:</strong> r = n × ((1 + EAR)^(1/n) - 1)</li>
              <li>• Where r = nominal rate, n = compounding frequency, EAR = effective rate</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InterestRateConverter; 