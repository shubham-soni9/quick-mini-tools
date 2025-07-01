'use client';

import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Calculator, History, Info, Zap, Zap as CapacitanceIcon } from 'lucide-react';

interface CapacitanceUnit {
  name: string;
  symbol: string;
  toF: number; // Conversion factor to Farads
}

interface ConversionHistory {
  id: string;
  fromValue: number;
  fromUnit: string;
  toUnit: string;
  result: number;
  timestamp: Date;
}

const capacitanceUnits: CapacitanceUnit[] = [
  { name: 'Farads', symbol: 'F', toF: 1 },
  { name: 'Millifarads', symbol: 'mF', toF: 0.001 },
  { name: 'Microfarads', symbol: 'μF', toF: 0.000001 },
  { name: 'Nanofarads', symbol: 'nF', toF: 0.000000001 },
  { name: 'Picofarads', symbol: 'pF', toF: 0.000000000001 },
  { name: 'Femtofarads', symbol: 'fF', toF: 0.000000000000001 },
  { name: 'Attofarads', symbol: 'aF', toF: 0.000000000000000001 },
  { name: 'Kilofarads', symbol: 'kF', toF: 1000 },
  { name: 'Megafarads', symbol: 'MF', toF: 1000000 },
];

export default function CapacitanceConverter() {
  const [fromValue, setFromValue] = useState('');
  const [fromUnit, setFromUnit] = useState('μF');
  const [toUnit, setToUnit] = useState('nF');
  const [result, setResult] = useState<number | null>(null);
  const [history, setHistory] = useState<ConversionHistory[]>([]);

  // Sample data for charts
  const capacitanceComparisons = [
    { source: 'Electrolytic Cap', F: 0.0001, mF: 0.1, μF: 100 },
    { source: 'Ceramic Cap', F: 0.0000001, mF: 0.0001, μF: 0.1 },
    { source: 'Supercapacitor', F: 1, mF: 1000, μF: 1000000 },
    { source: 'Tantalum Cap', F: 0.00001, mF: 0.01, μF: 10 },
    { source: 'Film Cap', F: 0.000001, mF: 0.001, μF: 1 },
  ];

  const capacitanceTrends = [
    { μF: 1, nF: 1000, pF: 1000000 },
    { μF: 10, nF: 10000, pF: 10000000 },
    { μF: 100, nF: 100000, pF: 100000000 },
    { μF: 1000, nF: 1000000, pF: 1000000000 },
    { μF: 10000, nF: 10000000, pF: 10000000000 },
  ];

  useEffect(() => {
    const savedHistory = localStorage.getItem('capacitanceConverterHistory');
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
    localStorage.setItem('capacitanceConverterHistory', JSON.stringify(updatedHistory));
  };

  const convertCapacitance = () => {
    const value = parseFloat(fromValue);
    if (isNaN(value)) return;

    const fromUnitData = capacitanceUnits.find(unit => unit.symbol === fromUnit);
    const toUnitData = capacitanceUnits.find(unit => unit.symbol === toUnit);

    if (!fromUnitData || !toUnitData) return;

    // Convert to Farads first, then to target unit
    const fValue = value * fromUnitData.toF;
    const convertedValue = fValue / toUnitData.toF;

    setResult(convertedValue);
    saveToHistory(value, fromUnit, toUnit, convertedValue);
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('capacitanceConverterHistory');
  };

  const quickExamples = [
    { value: '1', fromUnit: 'μF', toUnit: 'nF', result: '1,000 nF' },
    { value: '1000', fromUnit: 'nF', toUnit: 'μF', result: '1 μF' },
    { value: '1', fromUnit: 'mF', toUnit: 'μF', result: '1,000 μF' },
    { value: '1', fromUnit: 'pF', toUnit: 'nF', result: '0.001 nF' },
    { value: '1', fromUnit: 'F', toUnit: 'μF', result: '1,000,000 μF' },
    { value: '1', fromUnit: 'kF', toUnit: 'F', result: '1,000 F' },
  ];

  const handleQuickExample = (example: any) => {
    setFromValue(example.value);
    setFromUnit(example.fromUnit);
    setToUnit(example.toUnit);
    convertCapacitance();
  };

  return (
    <div className="space-y-6">
      {/* Main Converter */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            <CapacitanceIcon className="h-5 w-5" />
            Capacitance Converter
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Convert capacitance measurements between different units with high precision
          </p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label htmlFor="from-value" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Capacitance Value
              </label>
              <input
                id="from-value"
                type="text"
                placeholder="e.g., 1"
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
                {capacitanceUnits.map((unit) => (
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
                {capacitanceUnits.map((unit) => (
                  <option key={unit.symbol} value={unit.symbol}>
                    {unit.symbol} - {unit.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          
          <button
            onClick={convertCapacitance}
            className="w-full mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Convert Capacitance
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
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Capacitance Comparisons</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Common capacitance levels in different units</p>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={capacitanceComparisons}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="source" />
                <YAxis />
                <Tooltip formatter={(value) => [value, 'Capacitance']} />
                <Bar dataKey="F" fill="#3b82f6" name="F" />
                <Bar dataKey="mF" fill="#10b981" name="mF" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Capacitance Trends</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">How capacitance units relate to each other</p>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={capacitanceTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="μF" />
                <YAxis />
                <Tooltip formatter={(value) => [value, 'Capacitance']} />
                <Line type="monotone" dataKey="nF" stroke="#10b981" strokeWidth={2} name="nF" />
                <Line type="monotone" dataKey="pF" stroke="#f59e0b" strokeWidth={2} name="pF" />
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
            Capacitance Units Information
          </h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3">Common Units:</h4>
              <div className="space-y-2 text-sm">
                <div><strong>F (Farads):</strong> SI unit, used for large capacitance measurements</div>
                <div><strong>μF (Microfarads):</strong> Most common unit for electronic capacitors</div>
                <div><strong>nF (Nanofarads):</strong> Used for smaller capacitors</div>
                <div><strong>pF (Picofarads):</strong> Used for very small capacitors</div>
                <div><strong>mF (Millifarads):</strong> Used for larger capacitors</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Conversion Factors:</h4>
              <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                <div>• 1 F = 1,000 mF</div>
                <div>• 1 mF = 1,000 μF</div>
                <div>• 1 μF = 1,000 nF</div>
                <div>• 1 nF = 1,000 pF</div>
                <div>• 1 pF = 1,000 fF</div>
              </div>
            </div>
          </div>
          <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg mt-4">
            <h4 className="font-semibold mb-2">Tips:</h4>
            <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
              <li>• Use F for large capacitors like supercapacitors</li>
              <li>• μF is the most common unit for electronic capacitors</li>
              <li>• nF is used for smaller ceramic and film capacitors</li>
              <li>• pF is used for very small capacitors and parasitic capacitance</li>
              <li>• The tool automatically handles all conversion factors with high precision</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
} 