'use client';

import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Calculator, History, Info, Zap, Square } from 'lucide-react';

interface AreaUnit {
  name: string;
  symbol: string;
  toSqm: number; // Conversion factor to square meters
}

interface ConversionHistory {
  id: string;
  fromValue: number;
  fromUnit: string;
  toUnit: string;
  result: number;
  timestamp: Date;
}

const areaUnits: AreaUnit[] = [
  { name: 'Square meters', symbol: 'm²', toSqm: 1 },
  { name: 'Square feet', symbol: 'ft²', toSqm: 0.092903 },
  { name: 'Square inches', symbol: 'in²', toSqm: 0.00064516 },
  { name: 'Square yards', symbol: 'yd²', toSqm: 0.836127 },
  { name: 'Acres', symbol: 'acres', toSqm: 4046.86 },
  { name: 'Hectares', symbol: 'ha', toSqm: 10000 },
  { name: 'Square kilometers', symbol: 'km²', toSqm: 1000000 },
  { name: 'Square miles', symbol: 'mi²', toSqm: 2589988.11 },
];

export default function AreaConverter() {
  const [fromValue, setFromValue] = useState('');
  const [fromUnit, setFromUnit] = useState('m²');
  const [toUnit, setToUnit] = useState('ft²');
  const [result, setResult] = useState<number | null>(null);
  const [history, setHistory] = useState<ConversionHistory[]>([]);

  // Sample data for charts
  const areaComparisons = [
    { unit: 'Postage Stamp', m2: 0.0001, ft2: 0.001, in2: 0.155 },
    { unit: 'Credit Card', m2: 0.0085, ft2: 0.091, in2: 13.2 },
    { unit: 'A4 Paper', m2: 0.062, ft2: 0.667, in2: 96.1 },
    { unit: 'Parking Space', m2: 12.5, ft2: 134.5, in2: 19368 },
    { unit: 'Tennis Court', m2: 260, ft2: 2800, in2: 403200 },
    { unit: 'Football Field', m2: 5351, ft2: 57600, in2: 8294400 },
  ];

  const conversionTrends = [
    { m2: 1, ft2: 10.764, acres: 0.000247 },
    { m2: 10, ft2: 107.64, acres: 0.00247 },
    { m2: 100, ft2: 1076.4, acres: 0.0247 },
    { m2: 1000, ft2: 10764, acres: 0.247 },
    { m2: 10000, ft2: 107640, acres: 2.47 },
    { m2: 100000, ft2: 1076400, acres: 24.7 },
  ];

  useEffect(() => {
    const savedHistory = localStorage.getItem('areaConverterHistory');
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
    localStorage.setItem('areaConverterHistory', JSON.stringify(updatedHistory));
  };

  const convertArea = () => {
    const value = parseFloat(fromValue);
    if (isNaN(value)) return;

    const fromUnitData = areaUnits.find(unit => unit.symbol === fromUnit);
    const toUnitData = areaUnits.find(unit => unit.symbol === toUnit);

    if (!fromUnitData || !toUnitData) return;

    // Convert to square meters first, then to target unit
    const sqmValue = value * fromUnitData.toSqm;
    const convertedValue = sqmValue / toUnitData.toSqm;

    setResult(convertedValue);
    saveToHistory(value, fromUnit, toUnit, convertedValue);
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('areaConverterHistory');
  };

  const quickExamples = [
    { value: '100', fromUnit: 'm²', toUnit: 'ft²', result: '1,076.4 ft²' },
    { value: '1000', fromUnit: 'ft²', toUnit: 'm²', result: '92.9 m²' },
    { value: '1', fromUnit: 'acres', toUnit: 'ha', result: '0.405 ha' },
    { value: '100', fromUnit: 'm²', toUnit: 'acres', result: '0.025 acres' },
    { value: '1', fromUnit: 'km²', toUnit: 'mi²', result: '0.386 mi²' },
    { value: '144', fromUnit: 'in²', toUnit: 'ft²', result: '1 ft²' },
  ];

  const handleQuickExample = (example: any) => {
    setFromValue(example.value);
    setFromUnit(example.fromUnit);
    setToUnit(example.toUnit);
    convertArea();
  };

  return (
    <div className="space-y-6">
      {/* Main Converter */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            <Square className="h-5 w-5" />
            Area Converter
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Convert area measurements between different units with high precision
          </p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label htmlFor="from-value" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Area Value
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
                {areaUnits.map((unit) => (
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
                {areaUnits.map((unit) => (
                  <option key={unit.symbol} value={unit.symbol}>
                    {unit.symbol} - {unit.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          
          <button
            onClick={convertArea}
            className="w-full mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Convert Area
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
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Area Comparisons</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Common areas in different units</p>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={areaComparisons}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="unit" />
                <YAxis />
                <Tooltip formatter={(value) => [value, 'Area']} />
                <Bar dataKey="m2" fill="#3b82f6" name="m²" />
                <Bar dataKey="ft2" fill="#10b981" name="ft²" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Conversion Trends</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">How areas convert between m², ft², and acres</p>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={conversionTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="m2" />
                <YAxis />
                <Tooltip formatter={(value) => [value, 'Area']} />
                <Line type="monotone" dataKey="ft2" stroke="#10b981" strokeWidth={2} name="ft²" />
                <Line type="monotone" dataKey="acres" stroke="#f59e0b" strokeWidth={2} name="acres" />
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
            Area Units Information
          </h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3">Common Units:</h4>
              <div className="space-y-2 text-sm">
                <div><strong>m² (Square meters):</strong> SI unit, used worldwide for most measurements</div>
                <div><strong>ft² (Square feet):</strong> Used in US/UK for real estate and construction</div>
                <div><strong>acres:</strong> Used for land measurement in US/UK</div>
                <div><strong>ha (Hectares):</strong> Used for large land areas worldwide</div>
                <div><strong>km² (Square kilometers):</strong> Used for very large areas</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Conversion Factors:</h4>
              <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                <div>• 1 m² = 10.764 ft²</div>
                <div>• 1 ft² = 0.092903 m²</div>
                <div>• 1 acre = 4,046.86 m²</div>
                <div>• 1 ha = 10,000 m²</div>
                <div>• 1 km² = 1,000,000 m²</div>
              </div>
            </div>
          </div>
          <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg mt-4">
            <h4 className="font-semibold mb-2">Tips:</h4>
            <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
              <li>• Use m² for most international area measurements</li>
              <li>• ft² is common in US real estate and construction</li>
              <li>• Acres are essential for land surveying and agriculture</li>
              <li>• The tool automatically handles all conversion factors with high precision</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
} 