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

const VolumeConverter: React.FC = () => {
  const [fromValue, setFromValue] = useState<string>('');
  const [fromUnit, setFromUnit] = useState<string>('liters');
  const [toUnit, setToUnit] = useState<string>('gallons');
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [history, setHistory] = useState<ConversionHistory[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);

  const units = [
    { value: 'cubic_meters', name: 'Cubic Meters (m³)', symbol: 'm³' },
    { value: 'liters', name: 'Liters (L)', symbol: 'L' },
    { value: 'milliliters', name: 'Milliliters (mL)', symbol: 'mL' },
    { value: 'gallons_us', name: 'US Gallons (gal)', symbol: 'gal' },
    { value: 'gallons_uk', name: 'UK Gallons (gal)', symbol: 'gal' },
    { value: 'cubic_feet', name: 'Cubic Feet (ft³)', symbol: 'ft³' },
    { value: 'cubic_inches', name: 'Cubic Inches (in³)', symbol: 'in³' },
    { value: 'cubic_yards', name: 'Cubic Yards (yd³)', symbol: 'yd³' },
    { value: 'cups', name: 'Cups (cup)', symbol: 'cup' },
    { value: 'pints', name: 'Pints (pt)', symbol: 'pt' },
    { value: 'quarts', name: 'Quarts (qt)', symbol: 'qt' },
    { value: 'fluid_ounces', name: 'Fluid Ounces (fl oz)', symbol: 'fl oz' },
    { value: 'tablespoons', name: 'Tablespoons (tbsp)', symbol: 'tbsp' },
    { value: 'teaspoons', name: 'Teaspoons (tsp)', symbol: 'tsp' }
  ];

  // Conversion factors to cubic meters
  const conversionFactors = {
    cubic_meters: 1,
    liters: 0.001,
    milliliters: 0.000001,
    gallons_us: 0.00378541,
    gallons_uk: 0.00454609,
    cubic_feet: 0.0283168,
    cubic_inches: 0.0000163871,
    cubic_yards: 0.764555,
    cups: 0.000236588,
    pints: 0.000473176,
    quarts: 0.000946353,
    fluid_ounces: 0.0000295735,
    tablespoons: 0.0000147868,
    teaspoons: 0.00000492892
  };

  // Convert volume from one unit to another
  const convertVolume = (value: number, fromUnit: string, toUnit: string): number => {
    if (fromUnit === toUnit) return value;
    
    // Convert to cubic meters first, then to target unit
    const cubicMeters = value * conversionFactors[fromUnit as keyof typeof conversionFactors];
    return cubicMeters / conversionFactors[toUnit as keyof typeof conversionFactors];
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
      setError('Volume cannot be negative');
      setResult('');
      return;
    }

    try {
      const converted = convertVolume(numValue, fromUnit, toUnit);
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
      localStorage.setItem('volumeConverterHistory', JSON.stringify(newHistory));
    } catch (error) {
      setError('Conversion failed. Please check your input.');
      setResult('');
    }
  };

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('volumeConverterHistory');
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
    localStorage.removeItem('volumeConverterHistory');
  };

  // Quick examples
  const quickExamples = [
    { fromValue: '1', fromUnit: 'liters', toUnit: 'gallons_us', description: '1 Liter to US Gallons' },
    { fromValue: '1000', fromUnit: 'milliliters', toUnit: 'liters', description: '1000 mL to Liters' },
    { fromValue: '1', fromUnit: 'cubic_meters', toUnit: 'cubic_feet', description: '1 m³ to Cubic Feet' },
    { fromValue: '16', fromUnit: 'cups', toUnit: 'gallons_us', description: '16 Cups to US Gallons' }
  ];

  const handleQuickExample = (example: typeof quickExamples[0]) => {
    setFromValue(example.fromValue);
    setFromUnit(example.fromUnit);
    setToUnit(example.toUnit);
  };

  // Chart data for volume conversion visualization
  const chartData = Array.from({ length: 21 }, (_, i) => {
    const liters = i * 0.5;
    const gallons = convertVolume(liters, 'liters', 'gallons_us');
    const cubicFeet = convertVolume(liters, 'liters', 'cubic_feet');
    
    return {
      liters: parseFloat(liters.toFixed(1)),
      gallons: parseFloat(gallons.toFixed(3)),
      cubicFeet: parseFloat(cubicFeet.toFixed(3))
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
          Volume Converter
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
                placeholder={`Enter volume in ${fromUnit}`}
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
          Volume Conversion Chart (0-10 Liters)
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="liters" 
                label={{ value: 'Liters', position: 'insideBottom', offset: -5 }}
              />
              <YAxis 
                label={{ value: 'Volume', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip 
                formatter={(value: number, name: string) => [
                  value.toFixed(3), 
                  name.charAt(0).toUpperCase() + name.slice(1)
                ]}
                labelFormatter={(label) => `${label} L`}
              />
              <Line 
                type="monotone" 
                dataKey="gallons" 
                stroke="#3b82f6" 
                strokeWidth={2}
                dot={false}
                name="gallons"
              />
              <Line 
                type="monotone" 
                dataKey="cubicFeet" 
                stroke="#10b981" 
                strokeWidth={2}
                dot={false}
                name="cubicFeet"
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
          About Volume Units
        </h3>
        <div className="prose dark:prose-invert max-w-none">
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Volume is the amount of space occupied by a three-dimensional object. Different units are used 
            depending on the context and region:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Metric Units:</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-600 dark:text-gray-400 text-sm">
                <li><strong>Cubic Meters (m³):</strong> SI unit for volume</li>
                <li><strong>Liters (L):</strong> Common unit for liquids, 1 L = 0.001 m³</li>
                <li><strong>Milliliters (mL):</strong> Small volumes, 1000 mL = 1 L</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Imperial/US Units:</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-600 dark:text-gray-400 text-sm">
                <li><strong>Gallons:</strong> US (3.785 L) vs UK (4.546 L)</li>
                <li><strong>Cubic Feet (ft³):</strong> Common in construction</li>
                <li><strong>Cups, Pints, Quarts:</strong> Cooking measurements</li>
              </ul>
            </div>
          </div>
          <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Common Conversions:</h4>
            <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
              <li>• 1 liter = 0.264 US gallons = 0.220 UK gallons</li>
              <li>• 1 US gallon = 3.785 liters = 0.133 cubic feet</li>
              <li>• 1 cubic meter = 1000 liters = 264.172 US gallons</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VolumeConverter; 