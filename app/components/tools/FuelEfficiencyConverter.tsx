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

const FuelEfficiencyConverter: React.FC = () => {
  const [fromValue, setFromValue] = useState<string>('');
  const [fromUnit, setFromUnit] = useState<string>('mpg-us');
  const [toUnit, setToUnit] = useState<string>('l-100km');
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [history, setHistory] = useState<ConversionHistory[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);

  const units = [
    { value: 'mpg-us', name: 'MPG (US)', symbol: 'mpg US', description: 'Miles per gallon (US gallon)' },
    { value: 'mpg-uk', name: 'MPG (UK)', symbol: 'mpg UK', description: 'Miles per gallon (UK gallon)' },
    { value: 'km-l', name: 'km/L', symbol: 'km/L', description: 'Kilometers per liter' },
    { value: 'l-100km', name: 'L/100km', symbol: 'L/100km', description: 'Liters per 100 kilometers' },
    { value: 'km-gal-us', name: 'km/gal (US)', symbol: 'km/gal US', description: 'Kilometers per US gallon' },
    { value: 'km-gal-uk', name: 'km/gal (UK)', symbol: 'km/gal UK', description: 'Kilometers per UK gallon' }
  ];

  // Conversion factors and formulas
  const conversionFactors = {
    // Base: km/L
    'km-l': 1,
    'mpg-us': 2.352145, // 1 km/L = 2.352145 mpg US
    'mpg-uk': 2.824809, // 1 km/L = 2.824809 mpg UK
    'l-100km': 100, // 1 km/L = 100 L/100km (inverse relationship)
    'km-gal-us': 3.785412, // 1 km/L = 3.785412 km/gal US
    'km-gal-uk': 4.54609 // 1 km/L = 4.54609 km/gal UK
  };

  // Convert fuel efficiency from one unit to another
  const convertFuelEfficiency = (value: number, fromUnit: string, toUnit: string): number => {
    if (fromUnit === toUnit) return value;
    
    // Convert to km/L first
    let kmPerLiter: number;
    
    switch (fromUnit) {
      case 'km-l':
        kmPerLiter = value;
        break;
      case 'mpg-us':
        kmPerLiter = value / conversionFactors['mpg-us'];
        break;
      case 'mpg-uk':
        kmPerLiter = value / conversionFactors['mpg-uk'];
        break;
      case 'l-100km':
        kmPerLiter = 100 / value; // Inverse relationship
        break;
      case 'km-gal-us':
        kmPerLiter = value / conversionFactors['km-gal-us'];
        break;
      case 'km-gal-uk':
        kmPerLiter = value / conversionFactors['km-gal-uk'];
        break;
      default:
        kmPerLiter = value;
    }
    
    // Convert from km/L to target unit
    switch (toUnit) {
      case 'km-l':
        return kmPerLiter;
      case 'mpg-us':
        return kmPerLiter * conversionFactors['mpg-us'];
      case 'mpg-uk':
        return kmPerLiter * conversionFactors['mpg-uk'];
      case 'l-100km':
        return 100 / kmPerLiter; // Inverse relationship
      case 'km-gal-us':
        return kmPerLiter * conversionFactors['km-gal-us'];
      case 'km-gal-uk':
        return kmPerLiter * conversionFactors['km-gal-uk'];
      default:
        return kmPerLiter;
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

    if (numValue <= 0) {
      setError('Fuel efficiency must be positive');
      setResult('');
      return;
    }

    try {
      const converted = convertFuelEfficiency(numValue, fromUnit, toUnit);
      setResult(converted.toFixed(2));
      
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
      localStorage.setItem('fuelEfficiencyConverterHistory', JSON.stringify(newHistory));
    } catch (error) {
      setError('Conversion failed. Please check your input.');
      setResult('');
    }
  };

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('fuelEfficiencyConverterHistory');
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
    localStorage.removeItem('fuelEfficiencyConverterHistory');
  };

  // Quick examples
  const quickExamples = [
    { fromValue: '30', fromUnit: 'mpg-us', toUnit: 'l-100km', description: '30 MPG US to L/100km' },
    { fromValue: '7.8', fromUnit: 'l-100km', toUnit: 'mpg-us', description: '7.8 L/100km to MPG US' },
    { fromValue: '15', fromUnit: 'km-l', toUnit: 'mpg-uk', description: '15 km/L to MPG UK' },
    { fromValue: '35', fromUnit: 'mpg-uk', toUnit: 'km-l', description: '35 MPG UK to km/L' }
  ];

  const handleQuickExample = (example: typeof quickExamples[0]) => {
    setFromValue(example.fromValue);
    setFromUnit(example.fromUnit);
    setToUnit(example.toUnit);
  };

  // Chart data for fuel efficiency visualization
  const chartData = Array.from({ length: 21 }, (_, i) => {
    const mpgUS = i * 2; // 0 to 40 MPG US
    const kmPerLiter = convertFuelEfficiency(mpgUS, 'mpg-us', 'km-l');
    const lPer100km = convertFuelEfficiency(mpgUS, 'mpg-us', 'l-100km');
    const mpgUK = convertFuelEfficiency(mpgUS, 'mpg-us', 'mpg-uk');
    
    return {
      mpgUS: parseFloat(mpgUS.toFixed(0)),
      kmPerLiter: parseFloat(kmPerLiter.toFixed(2)),
      lPer100km: parseFloat(lPer100km.toFixed(2)),
      mpgUK: parseFloat(mpgUK.toFixed(2))
    };
  });

  const getCurrentUnitSymbol = (unit: string) => {
    return units.find(u => u.value === unit)?.symbol || '';
  };

  const getCurrentUnitDescription = (unit: string) => {
    return units.find(u => u.value === unit)?.description || '';
  };

  return (
    <div className="space-y-6">
      {/* Main Converter */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Fuel Efficiency Converter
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
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {getCurrentUnitDescription(fromUnit)}
            </p>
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
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                placeholder="Enter value"
              />
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <span className="text-gray-500 dark:text-gray-400 text-sm">
                  {getCurrentUnitSymbol(fromUnit)}
                </span>
              </div>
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
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {getCurrentUnitDescription(toUnit)}
            </p>
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md">
            <p className="text-red-800 dark:text-red-200 text-sm">{error}</p>
          </div>
        )}

        {/* Result Display */}
        {result && (
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-md">
            <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">
              Conversion Result
            </h4>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                {result} {getCurrentUnitSymbol(toUnit)}
              </div>
              <div className="text-sm text-blue-700 dark:text-blue-300 mt-1">
                {fromValue} {getCurrentUnitSymbol(fromUnit)} = {result} {getCurrentUnitSymbol(toUnit)}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Quick Examples */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
          Quick Examples
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {quickExamples.map((example, index) => (
            <button
              key={index}
              onClick={() => handleQuickExample(example)}
              className="p-3 text-sm bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-md transition duration-200 text-gray-700 dark:text-gray-300 text-left"
            >
              <div className="font-medium">{example.description}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {example.fromValue} {getCurrentUnitSymbol(example.fromUnit)} → {getCurrentUnitSymbol(example.toUnit)}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Fuel Efficiency Chart */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
          Fuel Efficiency Comparison (MPG US vs Other Units)
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis 
                dataKey="mpgUS" 
                stroke="#6B7280"
                tick={{ fill: '#6B7280', fontSize: 12 }}
              />
              <YAxis 
                stroke="#6B7280"
                tick={{ fill: '#6B7280', fontSize: 12 }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  color: '#F9FAFB'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="kmPerLiter" 
                stroke="#3B82F6" 
                strokeWidth={2}
                name="km/L"
              />
              <Line 
                type="monotone" 
                dataKey="lPer100km" 
                stroke="#10B981" 
                strokeWidth={2}
                name="L/100km"
              />
              <Line 
                type="monotone" 
                dataKey="mpgUK" 
                stroke="#F59E0B" 
                strokeWidth={2}
                name="MPG UK"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Common Fuel Efficiency Reference */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
          Common Fuel Efficiency Values
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-md">
            <div className="text-sm font-medium text-gray-900 dark:text-white">Economy Car</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">30-40 MPG US, 7.8-5.9 L/100km</div>
          </div>
          <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-md">
            <div className="text-sm font-medium text-gray-900 dark:text-white">Hybrid Vehicle</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">45-55 MPG US, 5.2-4.3 L/100km</div>
          </div>
          <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-md">
            <div className="text-sm font-medium text-gray-900 dark:text-white">Electric Vehicle</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">100+ MPGe, 0 L/100km</div>
          </div>
          <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-md">
            <div className="text-sm font-medium text-gray-900 dark:text-white">SUV/Truck</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">15-25 MPG US, 15.7-9.4 L/100km</div>
          </div>
          <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-md">
            <div className="text-sm font-medium text-gray-900 dark:text-white">Sports Car</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">20-30 MPG US, 11.8-7.8 L/100km</div>
          </div>
          <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-md">
            <div className="text-sm font-medium text-gray-900 dark:text-white">Diesel Vehicle</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">35-45 MPG US, 6.7-5.2 L/100km</div>
          </div>
        </div>
      </div>

      {/* Conversion Tips */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
          Conversion Tips
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-md">
            <div className="text-sm font-medium text-blue-900 dark:text-blue-100 mb-2">
              MPG vs L/100km
            </div>
            <div className="text-xs text-blue-800 dark:text-blue-200">
              • Higher MPG = Lower L/100km (better efficiency)<br/>
              • Lower MPG = Higher L/100km (worse efficiency)<br/>
              • L/100km is inversely related to efficiency
            </div>
          </div>
          <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-md">
            <div className="text-sm font-medium text-green-900 dark:text-green-100 mb-2">
              US vs UK Gallons
            </div>
            <div className="text-xs text-green-800 dark:text-green-200">
              • UK gallon = 1.2 US gallons<br/>
              • UK MPG values are higher than US MPG<br/>
              • 30 MPG US ≈ 36 MPG UK
            </div>
          </div>
        </div>
      </div>

      {/* History */}
      {history.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
              Recent Conversions
            </h3>
            <button
              onClick={clearHistory}
              className="text-sm text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
            >
              Clear History
            </button>
          </div>
          <div className="space-y-2">
            {history.slice(0, 5).map((item, index) => (
              <div key={index} className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-md">
                <div className="text-sm">
                  <span className="font-medium text-gray-900 dark:text-white">
                    {item.fromValue} {getCurrentUnitSymbol(item.fromUnit)}
                  </span>
                  <span className="text-gray-500 dark:text-gray-400 mx-2">→</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {item.result.toFixed(2)} {getCurrentUnitSymbol(item.toUnit)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default FuelEfficiencyConverter; 