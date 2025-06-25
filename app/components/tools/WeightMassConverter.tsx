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

const WeightMassConverter: React.FC = () => {
  const [fromValue, setFromValue] = useState<string>('');
  const [fromUnit, setFromUnit] = useState<string>('kilograms');
  const [toUnit, setToUnit] = useState<string>('pounds');
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [history, setHistory] = useState<ConversionHistory[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);

  const units = [
    { value: 'kilograms', name: 'Kilograms (kg)', symbol: 'kg' },
    { value: 'grams', name: 'Grams (g)', symbol: 'g' },
    { value: 'milligrams', name: 'Milligrams (mg)', symbol: 'mg' },
    { value: 'pounds', name: 'Pounds (lb)', symbol: 'lb' },
    { value: 'ounces', name: 'Ounces (oz)', symbol: 'oz' },
    { value: 'metric_tons', name: 'Metric Tons (t)', symbol: 't' },
    { value: 'us_tons', name: 'US Tons (short ton)', symbol: 'ton' },
    { value: 'uk_tons', name: 'UK Tons (long ton)', symbol: 'ton' },
    { value: 'stones', name: 'Stones (st)', symbol: 'st' },
    { value: 'carats', name: 'Carats (ct)', symbol: 'ct' },
    { value: 'grains', name: 'Grains (gr)', symbol: 'gr' },
    { value: 'troy_ounces', name: 'Troy Ounces (oz t)', symbol: 'oz t' },
    { value: 'troy_pounds', name: 'Troy Pounds (lb t)', symbol: 'lb t' }
  ];

  // Conversion factors to kilograms
  const conversionFactors = {
    kilograms: 1,
    grams: 0.001,
    milligrams: 0.000001,
    pounds: 0.45359237,
    ounces: 0.028349523125,
    metric_tons: 1000,
    us_tons: 907.18474,
    uk_tons: 1016.0469088,
    stones: 6.35029318,
    carats: 0.0002,
    grains: 0.00006479891,
    troy_ounces: 0.0311034768,
    troy_pounds: 0.3732417216
  };

  // Convert weight from one unit to another
  const convertWeight = (value: number, fromUnit: string, toUnit: string): number => {
    if (fromUnit === toUnit) return value;
    
    // Convert to kilograms first, then to target unit
    const kilograms = value * conversionFactors[fromUnit as keyof typeof conversionFactors];
    return kilograms / conversionFactors[toUnit as keyof typeof conversionFactors];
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
      setError('Weight cannot be negative');
      setResult('');
      return;
    }

    try {
      const converted = convertWeight(numValue, fromUnit, toUnit);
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
      localStorage.setItem('weightMassConverterHistory', JSON.stringify(newHistory));
    } catch (error) {
      setError('Conversion failed. Please check your input.');
      setResult('');
    }
  };

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('weightMassConverterHistory');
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
    localStorage.removeItem('weightMassConverterHistory');
  };

  // Quick examples
  const quickExamples = [
    { fromValue: '1', fromUnit: 'kilograms', toUnit: 'pounds', description: '1 kg to Pounds' },
    { fromValue: '1000', fromUnit: 'grams', toUnit: 'kilograms', description: '1000g to kg' },
    { fromValue: '16', fromUnit: 'ounces', toUnit: 'pounds', description: '16 oz to Pounds' },
    { value: '1', fromUnit: 'metric_tons', toUnit: 'us_tons', description: '1 Metric Ton to US Tons' }
  ];

  const handleQuickExample = (example: typeof quickExamples[0]) => {
    setFromValue(example.fromValue);
    setFromUnit(example.fromUnit);
    setToUnit(example.toUnit);
  };

  // Chart data for weight conversion visualization
  const chartData = Array.from({ length: 21 }, (_, i) => {
    const kilograms = i * 0.5;
    const pounds = convertWeight(kilograms, 'kilograms', 'pounds');
    const ounces = convertWeight(kilograms, 'kilograms', 'ounces');
    
    return {
      kilograms: parseFloat(kilograms.toFixed(1)),
      pounds: parseFloat(pounds.toFixed(2)),
      ounces: parseFloat(ounces.toFixed(1))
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
          Weight/Mass Converter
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
                placeholder={`Enter weight in ${fromUnit}`}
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
          Weight Conversion Chart (0-10 kg)
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="kilograms" 
                label={{ value: 'Kilograms', position: 'insideBottom', offset: -5 }}
              />
              <YAxis 
                label={{ value: 'Weight', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip 
                formatter={(value: number, name: string) => [
                  value.toFixed(2), 
                  name.charAt(0).toUpperCase() + name.slice(1)
                ]}
                labelFormatter={(label) => `${label} kg`}
              />
              <Line 
                type="monotone" 
                dataKey="pounds" 
                stroke="#3b82f6" 
                strokeWidth={2}
                dot={false}
                name="pounds"
              />
              <Line 
                type="monotone" 
                dataKey="ounces" 
                stroke="#10b981" 
                strokeWidth={2}
                dot={false}
                name="ounces"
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
          About Weight/Mass Units
        </h3>
        <div className="prose dark:prose-invert max-w-none">
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Weight and mass are fundamental measurements used in science, commerce, and everyday life. 
            Different units are used depending on the context and region:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Metric Units:</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-600 dark:text-gray-400 text-sm">
                <li><strong>Kilograms (kg):</strong> SI unit for mass</li>
                <li><strong>Grams (g):</strong> Common unit, 1000 g = 1 kg</li>
                <li><strong>Metric Tons (t):</strong> 1000 kg, used for large quantities</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Imperial/US Units:</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-600 dark:text-gray-400 text-sm">
                <li><strong>Pounds (lb):</strong> Common US unit, 1 lb ≈ 0.454 kg</li>
                <li><strong>Ounces (oz):</strong> 16 oz = 1 lb</li>
                <li><strong>Stones (st):</strong> UK unit, 1 st = 14 lb</li>
              </ul>
            </div>
          </div>
          <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Common Conversions:</h4>
            <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
              <li>• 1 kilogram = 2.20462 pounds = 35.274 ounces</li>
              <li>• 1 pound = 0.453592 kilograms = 16 ounces</li>
              <li>• 1 metric ton = 1000 kilograms = 2204.62 pounds</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeightMassConverter; 