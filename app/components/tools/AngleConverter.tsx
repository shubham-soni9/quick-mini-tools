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

const AngleConverter: React.FC = () => {
  const [fromValue, setFromValue] = useState<string>('');
  const [fromUnit, setFromUnit] = useState<string>('degrees');
  const [toUnit, setToUnit] = useState<string>('radians');
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [history, setHistory] = useState<ConversionHistory[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);

  const units = [
    { value: 'degrees', name: 'Degrees (°)', symbol: '°' },
    { value: 'radians', name: 'Radians (rad)', symbol: 'rad' },
    { value: 'gradians', name: 'Gradians (grad)', symbol: 'grad' }
  ];

  // Conversion factors
  const conversionFactors = {
    degrees: {
      radians: Math.PI / 180,
      gradians: 400 / 360
    },
    radians: {
      degrees: 180 / Math.PI,
      gradians: 400 / (2 * Math.PI)
    },
    gradians: {
      degrees: 360 / 400,
      radians: (2 * Math.PI) / 400
    }
  };

  // Convert angle from one unit to another
  const convertAngle = (value: number, fromUnit: string, toUnit: string): number => {
    if (fromUnit === toUnit) return value;
    
    if (conversionFactors[fromUnit as keyof typeof conversionFactors]?.[toUnit as keyof typeof conversionFactors.degrees]) {
      return value * conversionFactors[fromUnit as keyof typeof conversionFactors][toUnit as keyof typeof conversionFactors.degrees];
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

    try {
      const converted = convertAngle(numValue, fromUnit, toUnit);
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
      localStorage.setItem('angleConverterHistory', JSON.stringify(newHistory));
    } catch (error) {
      setError('Conversion failed. Please check your input.');
      setResult('');
    }
  };

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('angleConverterHistory');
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
    localStorage.removeItem('angleConverterHistory');
  };

  // Quick examples
  const quickExamples = [
    { fromValue: '90', fromUnit: 'degrees', toUnit: 'radians', description: '90° to Radians' },
    { fromValue: 'π', fromUnit: 'radians', toUnit: 'degrees', description: 'π Radians to Degrees' },
    { fromValue: '100', fromUnit: 'gradians', toUnit: 'degrees', description: '100 Gradians to Degrees' },
    { fromValue: '180', fromUnit: 'degrees', toUnit: 'gradians', description: '180° to Gradians' }
  ];

  const handleQuickExample = (example: typeof quickExamples[0]) => {
    setFromValue(example.fromValue);
    setFromUnit(example.fromUnit);
    setToUnit(example.toUnit);
  };

  // Chart data for angle conversion visualization
  const chartData = Array.from({ length: 37 }, (_, i) => {
    const degrees = i * 10;
    const radians = convertAngle(degrees, 'degrees', 'radians');
    const gradians = convertAngle(degrees, 'degrees', 'gradians');
    
    return {
      degrees,
      radians: parseFloat(radians.toFixed(3)),
      gradians: parseFloat(gradians.toFixed(1))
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
          Angle Converter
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
                placeholder={`Enter angle in ${fromUnit}`}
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
          Angle Conversion Chart (0° to 360°)
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="degrees" 
                label={{ value: 'Degrees', position: 'insideBottom', offset: -5 }}
              />
              <YAxis 
                label={{ value: 'Value', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip 
                formatter={(value: number, name: string) => [
                  value.toFixed(3), 
                  name.charAt(0).toUpperCase() + name.slice(1)
                ]}
                labelFormatter={(label) => `${label}°`}
              />
              <Line 
                type="monotone" 
                dataKey="radians" 
                stroke="#3b82f6" 
                strokeWidth={2}
                dot={false}
                name="radians"
              />
              <Line 
                type="monotone" 
                dataKey="gradians" 
                stroke="#10b981" 
                strokeWidth={2}
                dot={false}
                name="gradians"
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
          About Angle Units
        </h3>
        <div className="prose dark:prose-invert max-w-none">
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Angles can be measured in different units depending on the application and region:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400">
            <li><strong>Degrees (°):</strong> Most common unit, with 360° in a full circle. Used in navigation, construction, and everyday measurements.</li>
            <li><strong>Radians (rad):</strong> Mathematical unit where 2π radians = 360°. Used in calculus, physics, and computer graphics.</li>
            <li><strong>Gradians (grad):</strong> Metric unit with 400 gradians in a full circle. Used in surveying and some European countries.</li>
          </ul>
          <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Key Relationships:</h4>
            <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
              <li>• 360° = 2π radians = 400 gradians</li>
              <li>• 180° = π radians = 200 gradians</li>
              <li>• 90° = π/2 radians = 100 gradians</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AngleConverter; 