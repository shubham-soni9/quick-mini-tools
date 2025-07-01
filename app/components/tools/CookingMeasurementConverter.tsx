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

const CookingMeasurementConverter: React.FC = () => {
  const [fromValue, setFromValue] = useState<string>('');
  const [fromUnit, setFromUnit] = useState<string>('cups');
  const [toUnit, setToUnit] = useState<string>('tablespoons');
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [history, setHistory] = useState<ConversionHistory[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);

  const units = [
    { value: 'teaspoons', name: 'Teaspoons (tsp)', symbol: 'tsp' },
    { value: 'tablespoons', name: 'Tablespoons (tbsp)', symbol: 'tbsp' },
    { value: 'cups', name: 'Cups (cup)', symbol: 'cup' },
    { value: 'fluid_ounces', name: 'Fluid Ounces (fl oz)', symbol: 'fl oz' },
    { value: 'pints', name: 'Pints (pt)', symbol: 'pt' },
    { value: 'quarts', name: 'Quarts (qt)', symbol: 'qt' },
    { value: 'gallons', name: 'Gallons (gal)', symbol: 'gal' },
    { value: 'milliliters', name: 'Milliliters (mL)', symbol: 'mL' },
    { value: 'liters', name: 'Liters (L)', symbol: 'L' },
    { value: 'grams', name: 'Grams (g)', symbol: 'g' },
    { value: 'ounces', name: 'Ounces (oz)', symbol: 'oz' },
    { value: 'pounds', name: 'Pounds (lb)', symbol: 'lb' }
  ];

  // Conversion factors to milliliters (for volume) and grams (for weight)
  const volumeConversionFactors = {
    teaspoons: 4.92892,
    tablespoons: 14.7868,
    cups: 236.588,
    fluid_ounces: 29.5735,
    pints: 473.176,
    quarts: 946.353,
    gallons: 3785.41,
    milliliters: 1,
    liters: 1000
  };

  const weightConversionFactors = {
    grams: 1,
    ounces: 28.3495,
    pounds: 453.592
  };

  // Convert cooking measurement from one unit to another
  const convertCookingMeasurement = (value: number, fromUnit: string, toUnit: string): number => {
    if (fromUnit === toUnit) return value;
    
    // Check if both units are volume units
    const isFromVolume = fromUnit in volumeConversionFactors;
    const isToVolume = toUnit in volumeConversionFactors;
    
    if (isFromVolume && isToVolume) {
      // Volume to volume conversion
      const milliliters = value * volumeConversionFactors[fromUnit as keyof typeof volumeConversionFactors];
      return milliliters / volumeConversionFactors[toUnit as keyof typeof volumeConversionFactors];
    } else if (!isFromVolume && !isToVolume) {
      // Weight to weight conversion
      const grams = value * weightConversionFactors[fromUnit as keyof typeof weightConversionFactors];
      return grams / weightConversionFactors[toUnit as keyof typeof weightConversionFactors];
    } else {
      // Cannot convert between volume and weight without density
      throw new Error('Cannot convert between volume and weight units without knowing the ingredient density');
    }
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
      setError('Measurement cannot be negative');
      setResult('');
      return;
    }

    try {
      const converted = convertCookingMeasurement(numValue, fromUnit, toUnit);
      setResult(converted.toFixed(3));
      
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
      localStorage.setItem('cookingMeasurementConverterHistory', JSON.stringify(newHistory));
    } catch (error) {
      setError('Conversion failed. Cannot convert between volume and weight units.');
      setResult('');
    }
  };

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('cookingMeasurementConverterHistory');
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
    localStorage.removeItem('cookingMeasurementConverterHistory');
  };

  // Quick examples
  const quickExamples = [
    { fromValue: '1', fromUnit: 'cups', toUnit: 'tablespoons', description: '1 Cup to Tablespoons' },
    { fromValue: '3', fromUnit: 'teaspoons', toUnit: 'tablespoons', description: '3 Teaspoons to Tablespoons' },
    { fromValue: '16', fromUnit: 'tablespoons', toUnit: 'cups', description: '16 Tablespoons to Cups' },
    { fromValue: '8', fromUnit: 'fluid_ounces', toUnit: 'cups', description: '8 fl oz to Cups' }
  ];

  const handleQuickExample = (example: typeof quickExamples[0]) => {
    setFromValue(example.fromValue);
    setFromUnit(example.fromUnit);
    setToUnit(example.toUnit);
  };

  // Chart data for cooking measurement conversion visualization
  const chartData = Array.from({ length: 21 }, (_, i) => {
    const cups = i * 0.1; // 0 to 2 cups
    const tablespoons = convertCookingMeasurement(cups, 'cups', 'tablespoons');
    const fluidOunces = convertCookingMeasurement(cups, 'cups', 'fluid_ounces');
    
    return {
      cups: parseFloat(cups.toFixed(1)),
      tablespoons: parseFloat(tablespoons.toFixed(1)),
      fluidOunces: parseFloat(fluidOunces.toFixed(1))
    };
  });

  const getCurrentUnitSymbol = (unit: string) => {
    return units.find(u => u.value === unit)?.symbol || '';
  };

  const isVolumeUnit = (unit: string) => {
    return unit in volumeConversionFactors;
  };

  return (
    <div className="space-y-6">
      {/* Main Converter */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Cooking Measurement Converter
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
              <optgroup label="Volume Units">
                {units.filter(u => isVolumeUnit(u.value)).map(unit => (
                  <option key={unit.value} value={unit.value}>
                    {unit.name}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Weight Units">
                {units.filter(u => !isVolumeUnit(u.value)).map(unit => (
                  <option key={unit.value} value={unit.value}>
                    {unit.name}
                  </option>
                ))}
              </optgroup>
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
                placeholder={`Enter measurement in ${fromUnit}`}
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
              <optgroup label="Volume Units">
                {units.filter(u => isVolumeUnit(u.value)).map(unit => (
                  <option key={unit.value} value={unit.value}>
                    {unit.name}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Weight Units">
                {units.filter(u => !isVolumeUnit(u.value)).map(unit => (
                  <option key={unit.value} value={unit.value}>
                    {unit.name}
                  </option>
                ))}
              </optgroup>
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
          Cooking Measurement Chart (0-2 Cups)
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="cups" 
                label={{ value: 'Cups', position: 'insideBottom', offset: -5 }}
              />
              <YAxis 
                label={{ value: 'Measurement', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip 
                formatter={(value: number, name: string) => [
                  value.toFixed(1), 
                  name.charAt(0).toUpperCase() + name.slice(1)
                ]}
                labelFormatter={(label) => `${label} cups`}
              />
              <Line 
                type="monotone" 
                dataKey="tablespoons" 
                stroke="#3b82f6" 
                strokeWidth={2}
                dot={false}
                name="tablespoons"
              />
              <Line 
                type="monotone" 
                dataKey="fluidOunces" 
                stroke="#10b981" 
                strokeWidth={2}
                dot={false}
                name="fluidOunces"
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
                        {item.fromValue} {getCurrentUnitSymbol(item.fromUnit)} → {item.result.toFixed(3)} {getCurrentUnitSymbol(item.toUnit)}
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
          About Cooking Measurements
        </h3>
        <div className="prose dark:prose-invert max-w-none">
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Cooking measurements can be divided into volume and weight units. Volume measurements are used for liquids 
            and some dry ingredients, while weight measurements are more accurate for dry ingredients:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Volume Units:</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-600 dark:text-gray-400 text-sm">
                <li><strong>Teaspoons (tsp):</strong> Smallest common unit, 3 tsp = 1 tbsp</li>
                <li><strong>Tablespoons (tbsp):</strong> 16 tbsp = 1 cup</li>
                <li><strong>Cups (cup):</strong> Standard cooking measure</li>
                <li><strong>Fluid Ounces (fl oz):</strong> 8 fl oz = 1 cup</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Weight Units:</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-600 dark:text-gray-400 text-sm">
                <li><strong>Grams (g):</strong> Metric weight unit</li>
                <li><strong>Ounces (oz):</strong> Imperial weight unit, 16 oz = 1 lb</li>
                <li><strong>Pounds (lb):</strong> Larger weight unit</li>
              </ul>
            </div>
          </div>
          <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Common Conversions:</h4>
            <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
              <li>• 1 cup = 16 tablespoons = 48 teaspoons = 8 fluid ounces</li>
              <li>• 1 tablespoon = 3 teaspoons = 0.5 fluid ounces</li>
              <li>• 1 pound = 16 ounces = 453.592 grams</li>
              <li>• 1 ounce = 28.3495 grams</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookingMeasurementConverter; 