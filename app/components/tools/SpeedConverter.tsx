'use client';

import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Calculator, History, Info, Zap, Gauge } from 'lucide-react';

interface SpeedUnit {
  name: string;
  symbol: string;
  toMps: number; // Conversion factor to meters per second
}

interface ConversionHistory {
  id: string;
  fromValue: number;
  fromUnit: string;
  toUnit: string;
  result: number;
  timestamp: Date;
}

const speedUnits: SpeedUnit[] = [
  { name: 'Meters per second', symbol: 'm/s', toMps: 1 },
  { name: 'Kilometers per hour', symbol: 'km/h', toMps: 1/3.6 },
  { name: 'Miles per hour', symbol: 'mph', toMps: 0.44704 },
  { name: 'Knots', symbol: 'knots', toMps: 0.514444 },
  { name: 'Feet per second', symbol: 'ft/s', toMps: 0.3048 },
  { name: 'Kilometers per second', symbol: 'km/s', toMps: 1000 },
  { name: 'Miles per second', symbol: 'mi/s', toMps: 1609.344 },
  { name: 'Mach (at sea level)', symbol: 'Mach', toMps: 340.29 },
];

export default function SpeedConverter() {
  const [fromValue, setFromValue] = useState('');
  const [fromUnit, setFromUnit] = useState('km/h');
  const [toUnit, setToUnit] = useState('mph');
  const [result, setResult] = useState<number | null>(null);
  const [history, setHistory] = useState<ConversionHistory[]>([]);

  // Sample data for charts
  const speedComparisons = [
    { unit: 'Walking', kmh: 5, mph: 3.1, mps: 1.4 },
    { unit: 'Cycling', kmh: 25, mph: 15.5, mps: 6.9 },
    { unit: 'City Driving', kmh: 50, mph: 31.1, mps: 13.9 },
    { unit: 'Highway', kmh: 120, mph: 74.6, mps: 33.3 },
    { unit: 'Commercial Jet', kmh: 800, mph: 497.1, mps: 222.2 },
    { unit: 'Speed of Sound', kmh: 1235, mph: 767.3, mps: 343.1 },
  ];

  const conversionTrends = [
    { kmh: 10, mph: 6.21, mps: 2.78 },
    { kmh: 20, mph: 12.43, mps: 5.56 },
    { kmh: 30, mph: 18.64, mps: 8.33 },
    { kmh: 40, mph: 24.85, mps: 11.11 },
    { kmh: 50, mph: 31.07, mps: 13.89 },
    { kmh: 60, mph: 37.28, mps: 16.67 },
    { kmh: 70, mph: 43.5, mps: 19.44 },
    { kmh: 80, mph: 49.71, mps: 22.22 },
    { kmh: 90, mph: 55.92, mps: 25 },
    { kmh: 100, mph: 62.14, mps: 27.78 },
  ];

  useEffect(() => {
    const savedHistory = localStorage.getItem('speedConverterHistory');
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  const saveToHistory = (fromValue: number, fromUnit: string, toUnit: string, result: number) => {
    const newEntry: ConversionHistory = {
      id: Date.now().toString(),
      fromValue,
      fromUnit,
      toUnit,
      result,
      timestamp: new Date(),
    };
    const updatedHistory = [newEntry, ...history.slice(0, 9)];
    setHistory(updatedHistory);
    localStorage.setItem('speedConverterHistory', JSON.stringify(updatedHistory));
  };

  const convertSpeed = () => {
    const value = parseFloat(fromValue);
    if (isNaN(value)) return;

    const fromUnitData = speedUnits.find(unit => unit.symbol === fromUnit);
    const toUnitData = speedUnits.find(unit => unit.symbol === toUnit);

    if (!fromUnitData || !toUnitData) return;

    // Convert to meters per second first, then to target unit
    const mpsValue = value * fromUnitData.toMps;
    const convertedValue = mpsValue / toUnitData.toMps;

    setResult(convertedValue);
    saveToHistory(value, fromUnit, toUnit, convertedValue);
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('speedConverterHistory');
  };

  const quickExamples = [
    { value: '100', fromUnit: 'km/h', toUnit: 'mph', result: '62.14 mph' },
    { value: '60', fromUnit: 'mph', toUnit: 'km/h', result: '96.56 km/h' },
    { value: '10', fromUnit: 'm/s', toUnit: 'km/h', result: '36 km/h' },
    { value: '30', fromUnit: 'knots', toUnit: 'km/h', result: '55.56 km/h' },
    { value: '340', fromUnit: 'm/s', toUnit: 'Mach', result: '1 Mach' },
    { value: '1000', fromUnit: 'km/h', toUnit: 'm/s', result: '277.78 m/s' },
  ];

  const handleQuickExample = (example: any) => {
    setFromValue(example.value);
    setFromUnit(example.fromUnit);
    setToUnit(example.toUnit);
    convertSpeed();
  };

  return (
    <div className="space-y-6">
      {/* Main Converter */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            <Gauge className="h-5 w-5" />
            Speed Converter
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Convert speed measurements between different units with high precision
          </p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label htmlFor="from-value" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Speed Value
              </label>
              <input
                id="from-value"
                type="text"
                placeholder="e.g., 100"
                value={fromValue}
                onChange={(e) => setFromValue(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="from-unit" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                From Unit
              </label>
              <select
                id="from-unit"
                value={fromUnit}
                onChange={(e) => setFromUnit(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              >
                {speedUnits.map((unit) => (
                  <option key={unit.symbol} value={unit.symbol}>
                    {unit.symbol} - {unit.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label htmlFor="to-unit" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                To Unit
              </label>
              <select
                id="to-unit"
                value={toUnit}
                onChange={(e) => setToUnit(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              >
                {speedUnits.map((unit) => (
                  <option key={unit.symbol} value={unit.symbol}>
                    {unit.symbol} - {unit.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          
          <button
            onClick={convertSpeed}
            className="w-full mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Convert Speed
          </button>
          
          {result !== null && (
            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg mt-4">
              <div className="text-sm text-green-600 dark:text-green-400 mb-1">Result:</div>
              <div className="text-2xl font-mono text-green-800 dark:text-green-200">
                {result.toFixed(4)} {toUnit}
              </div>
              <div className="text-sm text-green-600 dark:text-green-400 mt-1">
                {fromValue} {fromUnit} = {result.toFixed(4)} {toUnit}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Quick Examples */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            <Zap className="h-5 w-5" />
            Quick Examples
          </h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {quickExamples.map((example, index) => (
              <div
                key={index}
                className="p-3 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer"
                onClick={() => handleQuickExample(example)}
              >
                <div className="text-sm text-gray-500 mb-1">
                  {example.value} {example.fromUnit} → {example.toUnit}
                </div>
                <div className="font-mono text-lg font-semibold">{example.result}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Speed Comparisons</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Common speeds in different units</p>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={speedComparisons}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="unit" />
                <YAxis />
                <Tooltip formatter={(value) => [value, 'Speed']} />
                <Bar dataKey="kmh" fill="#3b82f6" name="km/h" />
                <Bar dataKey="mph" fill="#10b981" name="mph" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Conversion Trends</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">How speeds convert between km/h, mph, and m/s</p>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={conversionTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="kmh" />
                <YAxis />
                <Tooltip formatter={(value) => [value, 'Speed']} />
                <Line type="monotone" dataKey="mph" stroke="#10b981" strokeWidth={2} name="mph" />
                <Line type="monotone" dataKey="mps" stroke="#f59e0b" strokeWidth={2} name="m/s" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Conversion History */}
      {history.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <History className="h-5 w-5" />
                Recent Conversions
              </h3>
              <button
                onClick={clearHistory}
                className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                Clear History
              </button>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-2">
              {history.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-1 text-xs border border-gray-300 dark:border-gray-600 rounded-md">
                      {entry.fromUnit} → {entry.toUnit}
                    </span>
                    <div>
                      <div className="font-mono">{entry.fromValue} {entry.fromUnit}</div>
                      <div className="text-sm text-gray-500">
                        {entry.timestamp.toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <div className="font-mono font-semibold">
                    {entry.result.toFixed(4)} {entry.toUnit}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Unit Information */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            <Info className="h-5 w-5" />
            Speed Units Information
          </h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3">Common Units:</h4>
              <div className="space-y-2 text-sm">
                <div><strong>km/h (Kilometers per hour):</strong> Most common worldwide, used for road speeds</div>
                <div><strong>mph (Miles per hour):</strong> Used in US and UK for road speeds</div>
                <div><strong>m/s (Meters per second):</strong> Scientific and engineering applications</div>
                <div><strong>knots:</strong> Aviation and maritime navigation</div>
                <div><strong>ft/s (Feet per second):</strong> Some engineering applications</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Conversion Factors:</h4>
              <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                <div>• 1 km/h = 0.621371 mph</div>
                <div>• 1 mph = 1.60934 km/h</div>
                <div>• 1 m/s = 3.6 km/h</div>
                <div>• 1 knot = 1.15078 mph</div>
                <div>• 1 Mach ≈ 340.29 m/s (at sea level)</div>
              </div>
            </div>
          </div>
          <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg mt-4">
            <h4 className="font-semibold mb-2">Tips:</h4>
            <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
              <li>• Use km/h for most international speed measurements</li>
              <li>• Knots are essential for aviation and maritime applications</li>
              <li>• m/s is preferred for scientific and engineering calculations</li>
              <li>• The tool automatically handles all conversion factors with high precision</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
} 