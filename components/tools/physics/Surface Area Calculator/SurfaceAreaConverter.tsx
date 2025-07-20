"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface ConversionHistory {
  fromValue: number;
  fromUnit: string;
  toUnit: string;
  result: number;
  timestamp: Date;
}

interface SavedHistoryItem {
  fromValue: number;
  fromUnit: string;
  toUnit: string;
  result: number;
  timestamp: string;
}

const SurfaceAreaConverter: React.FC = () => {
  const [fromValue, setFromValue] = useState<string>('');
  const [fromUnit, setFromUnit] = useState<string>('square_meters');
  const [toUnit, setToUnit] = useState<string>('square_feet');
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [history, setHistory] = useState<ConversionHistory[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [copied, setCopied] = useState<null | "result" | "fromValue">(null);

  const units = [
    { value: 'square_meters', name: 'Square Meters (m²)', symbol: 'm²' },
    { value: 'square_centimeters', name: 'Square Centimeters (cm²)', symbol: 'cm²' },
    { value: 'square_millimeters', name: 'Square Millimeters (mm²)', symbol: 'mm²' },
    { value: 'square_kilometers', name: 'Square Kilometers (km²)', symbol: 'km²' },
    { value: 'square_feet', name: 'Square Feet (ft²)', symbol: 'ft²' },
    { value: 'square_inches', name: 'Square Inches (in²)', symbol: 'in²' },
    { value: 'square_yards', name: 'Square Yards (yd²)', symbol: 'yd²' },
    { value: 'square_miles', name: 'Square Miles (mi²)', symbol: 'mi²' },
    { value: 'acres', name: 'Acres (ac)', symbol: 'ac' },
    { value: 'hectares', name: 'Hectares (ha)', symbol: 'ha' },
    { value: 'square_nautical_miles', name: 'Square Nautical Miles (nmi²)', symbol: 'nmi²' },
    { value: 'square_rods', name: 'Square Rods (rd²)', symbol: 'rd²' },
    { value: 'square_chains', name: 'Square Chains (ch²)', symbol: 'ch²' }
  ];

  // Conversion factors to square meters
  const conversionFactors = {
    square_meters: 1,
    square_centimeters: 0.0001,
    square_millimeters: 0.000001,
    square_kilometers: 1000000,
    square_feet: 0.09290304,
    square_inches: 0.00064516,
    square_yards: 0.83612736,
    square_miles: 2589988.110336,
    acres: 4046.8564224,
    hectares: 10000,
    square_nautical_miles: 3429904,
    square_rods: 25.29285264,
    square_chains: 404.68564224
  };

  // Convert surface area from one unit to another
  const convertSurfaceArea = (value: number, fromUnit: string, toUnit: string): number => {
    if (fromUnit === toUnit) return value;
    
    // Convert to square meters first, then to target unit
    const squareMeters = value * conversionFactors[fromUnit as keyof typeof conversionFactors];
    return squareMeters / conversionFactors[toUnit as keyof typeof conversionFactors];
  };

  // Handle conversion
  const handleConvert = useCallback(() => {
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
      setError('Surface area cannot be negative');
      setResult('');
      return;
    }

    try {
      const converted = convertSurfaceArea(numValue, fromUnit, toUnit);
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
      localStorage.setItem('surfaceAreaConverterHistory', JSON.stringify(newHistory));
    } catch {
      setError('Conversion failed. Please check your input.');
      setResult('');
    }
  }, [fromValue, fromUnit, toUnit, convertSurfaceArea, history]);

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('surfaceAreaConverterHistory');
    if (savedHistory) {
      try {
        const parsed = JSON.parse(savedHistory);
        setHistory(parsed.map((item: SavedHistoryItem) => ({
          ...item,
          timestamp: new Date(item.timestamp)
        })));
      } catch {
        console.error('Failed to load history');
      }
    }
  }, []);

  // Auto-convert when inputs change
  useEffect(() => {
    handleConvert();
  }, [handleConvert]);

  // Clear history
  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('surfaceAreaConverterHistory');
  };

  // Copy to clipboard
  const copyToClipboard = (type: "result" | "fromValue") => {
    const text = type === "result" ? result : fromValue;
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Quick examples
  const quickExamples = [
    { fromValue: '100', fromUnit: 'square_meters', toUnit: 'square_feet', description: '100 m² to ft²' },
    { fromValue: '1', fromUnit: 'acres', toUnit: 'hectares', description: '1 acre to ha' },
    { fromValue: '1000', fromUnit: 'square_feet', toUnit: 'square_meters', description: '1000 ft² to m²' },
    { fromValue: '1', fromUnit: 'square_miles', toUnit: 'square_kilometers', description: '1 mi² to km²' }
  ];

  const handleQuickExample = (example: typeof quickExamples[0]) => {
    setFromValue(example.fromValue);
    setFromUnit(example.fromUnit);
    setToUnit(example.toUnit);
  };

  // Chart data for surface area conversion visualization
  const chartData = Array.from({ length: 21 }, (_, i) => {
    const squareMeters = i * 10;
    const squareFeet = convertSurfaceArea(squareMeters, 'square_meters', 'square_feet');
    const acres = convertSurfaceArea(squareMeters, 'square_meters', 'acres');
    
    return {
      squareMeters: parseFloat(squareMeters.toFixed(1)),
      squareFeet: parseFloat(squareFeet.toFixed(2)),
      acres: parseFloat(acres.toFixed(4))
    };
  });

  // Bar chart data for unit comparison
  const barChartData = units.slice(0, 8).map(unit => ({
    unit: unit.name.split(' ')[0],
    factor: Math.log10(conversionFactors[unit.value as keyof typeof conversionFactors])
  }));

  const getCurrentUnitSymbol = (unit: string) => {
    return units.find(u => u.value === unit)?.symbol || '';
  };

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Surface Area Converter
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Convert between different surface area units with comprehensive conversion factors
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* From Unit */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">From Unit</span>
                </label>
                <select
                  value={fromUnit}
                  onChange={(e) => setFromUnit(e.target.value)}
                  className="select select-bordered w-full"
                >
                  {units.map(unit => (
                    <option key={unit.value} value={unit.value}>
                      {unit.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Input Value */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Input Value</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={fromValue}
                    onChange={(e) => setFromValue(e.target.value)}
                    placeholder={`Enter area in ${fromUnit.replace('_', ' ')}`}
                    className="input input-bordered w-full pr-12"
                  />
                  <span className="absolute right-3 top-3 text-base-content/50 text-sm">
                    {getCurrentUnitSymbol(fromUnit)}
                  </span>
                </div>
              </div>

              {/* To Unit */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">To Unit</span>
                </label>
                <select
                  value={toUnit}
                  onChange={(e) => setToUnit(e.target.value)}
                  className="select select-bordered w-full"
                >
                  {units.map(unit => (
                    <option key={unit.value} value={unit.value}>
                      {unit.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {error && (
              <div className="alert alert-error">
                <span>{error}</span>
              </div>
            )}
            
            <div className="divider"></div>
            
            {/* Result */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Result</span>
              </label>
              <div className="bg-base-200 rounded-lg p-4">
                <div className="text-2xl font-mono text-base-content break-all">
                  {result ? `${result} ${getCurrentUnitSymbol(toUnit)}` : 'Enter a value to convert'}
                </div>
                {result && (
                  <button
                    onClick={() => copyToClipboard("result")}
                    className="btn btn-xs btn-ghost mt-2"
                  >
                    {copied === "result" ? "Copied!" : "Copy Result"}
                  </button>
                )}
              </div>
            </div>

            {/* Quick Examples */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Quick Examples</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {quickExamples.map((example, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickExample(example)}
                    className="btn btn-outline btn-xs"
                  >
                    {example.description}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          {/* Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Surface Area Conversion Chart (0-200 m²)</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis 
                      dataKey="squareMeters" 
                      label={{ value: 'Square Meters', position: 'insideBottom', offset: -5 }}
                    />
                    <YAxis 
                      label={{ value: 'Area', angle: -90, position: 'insideLeft' }}
                    />
                    <Tooltip 
                      formatter={(value: number, name: string) => [
                        value.toFixed(2), 
                        name.charAt(0).toUpperCase() + name.slice(1)
                      ]}
                      labelFormatter={(label) => `${label} m²`}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="squareFeet" 
                      stroke="#3b82f6" 
                      strokeWidth={2}
                      dot={false}
                      name="squareFeet"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="acres" 
                      stroke="#10b981" 
                      strokeWidth={2}
                      dot={false}
                      name="acres"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Unit Comparison */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Unit Scale Comparison (log scale)</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barChartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="unit" />
                    <YAxis />
                    <Tooltip 
                      formatter={(value: number) => [value.toFixed(2), 'Log Factor']}
                      labelFormatter={(label) => label}
                    />
                    <Bar dataKey="factor" fill="#8b5cf6" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Conversion History */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <div className="flex justify-between items-center mb-4">
                <h3 className="card-title text-base">Conversion History</h3>
                <div className="space-x-2">
                  <button
                    onClick={() => setShowHistory(!showHistory)}
                    className="btn btn-xs btn-outline"
                  >
                    {showHistory ? 'Hide' : 'Show'} History
                  </button>
                  {history.length > 0 && (
                    <button
                      onClick={clearHistory}
                      className="btn btn-xs btn-error"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>
              
              {showHistory && (
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {history.length === 0 ? (
                    <p className="text-base-content/50 text-sm">
                      No conversion history yet.
                    </p>
                  ) : (
                    history.map((item, index) => (
                      <div
                        key={index}
                        className="bg-base-200 p-3 rounded-lg text-sm"
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="font-mono">
                              {item.fromValue} {getCurrentUnitSymbol(item.fromUnit)} → {item.result.toFixed(6)} {getCurrentUnitSymbol(item.toUnit)}
                            </div>
                            <div className="text-base-content/50 text-xs mt-1">
                              {item.timestamp.toLocaleString()}
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              setFromValue(item.fromValue.toString());
                              setFromUnit(item.fromUnit);
                              setToUnit(item.toUnit);
                            }}
                            className="ml-2 btn btn-xs btn-ghost"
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
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About Surface Area Units</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Surface area is the measure of the total area of a two-dimensional surface. 
              Different units are used depending on the context and region:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Metric Units:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Square Meters (m²):</strong> SI unit for area</li>
                  <li>• <strong>Square Centimeters (cm²):</strong> 10,000 cm² = 1 m²</li>
                  <li>• <strong>Hectares (ha):</strong> 1 ha = 10,000 m²</li>
                  <li>• <strong>Square Kilometers (km²):</strong> 1 km² = 1,000,000 m²</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Imperial/US Units:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Square Feet (ft²):</strong> Common US unit, 1 ft² ≈ 0.093 m²</li>
                  <li>• <strong>Acres (ac):</strong> 1 ac = 43,560 ft² ≈ 4,047 m²</li>
                  <li>• <strong>Square Miles (mi²):</strong> 1 mi² = 640 ac</li>
                  <li>• <strong>Square Yards (yd²):</strong> 1 yd² = 9 ft²</li>
                </ul>
              </div>
            </div>
            <div className="bg-base-200 p-3 rounded-lg">
              <h4 className="font-medium mb-2">Common Conversions:</h4>
              <ul className="space-y-1 text-xs">
                <li>• 1 square meter = 10.764 square feet = 1.196 square yards</li>
                <li>• 1 acre = 43,560 square feet = 4,047 square meters</li>
                <li>• 1 hectare = 2.471 acres = 10,000 square meters</li>
                <li>• 1 square mile = 640 acres = 2.59 square kilometers</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SurfaceAreaConverter; 