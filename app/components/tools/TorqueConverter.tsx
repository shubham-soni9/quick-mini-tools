'use client';

import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Calculator, History, Info, Zap, Settings } from 'lucide-react';

interface TorqueUnit {
  name: string;
  symbol: string;
  toNm: number; // Conversion factor to Newton-meters
}

interface ConversionHistory {
  id: string;
  fromValue: number;
  fromUnit: string;
  toUnit: string;
  result: number;
  timestamp: Date;
}

const torqueUnits: TorqueUnit[] = [
  { name: 'Newton-meters', symbol: 'N⋅m', toNm: 1 },
  { name: 'Foot-pounds', symbol: 'ft-lb', toNm: 1.35582 },
  { name: 'Inch-pounds', symbol: 'in-lb', toNm: 0.112985 },
  { name: 'Kilogram-force meters', symbol: 'kgf⋅m', toNm: 9.80665 },
  { name: 'Pound-force feet', symbol: 'lbf⋅ft', toNm: 1.35582 },
  { name: 'Pound-force inches', symbol: 'lbf⋅in', toNm: 0.112985 },
  { name: 'Dyne-centimeters', symbol: 'dyn⋅cm', toNm: 1e-7 },
  { name: 'Kilonewton-meters', symbol: 'kN⋅m', toNm: 1000 },
  { name: 'Meganewton-meters', symbol: 'MN⋅m', toNm: 1000000 },
  { name: 'Gram-force centimeters', symbol: 'gf⋅cm', toNm: 0.0000980665 },
  { name: 'Ounce-force inches', symbol: 'ozf⋅in', toNm: 0.00706155 },
  { name: 'Poundal-feet', symbol: 'pdl⋅ft', toNm: 0.0421401 },
];

export default function TorqueConverter() {
  const [fromValue, setFromValue] = useState('');
  const [fromUnit, setFromUnit] = useState('ft-lb');
  const [toUnit, setToUnit] = useState('N⋅m');
  const [result, setResult] = useState<number | null>(null);
  const [history, setHistory] = useState<ConversionHistory[]>([]);

  // Sample data for charts
  const torqueComparisons = [
    { source: 'Bicycle Pedal', 'N⋅m': 30, 'ft-lb': 22.1, 'in-lb': 265.5 },
    { source: 'Car Wheel Nut', 'N⋅m': 100, 'ft-lb': 73.8, 'in-lb': 885.1 },
    { source: 'Engine Crankshaft', 'N⋅m': 300, 'ft-lb': 221.3, 'in-lb': 2655.2 },
    { source: 'Industrial Motor', 'N⋅m': 1000, 'ft-lb': 737.6, 'in-lb': 8850.7 },
    { source: 'Heavy Machinery', 'N⋅m': 5000, 'ft-lb': 3687.8, 'in-lb': 44253.7 },
  ];

  const torqueTrends = [
    { 'N⋅m': 1, 'ft-lb': 0.738, 'in-lb': 8.85 },
    { 'N⋅m': 10, 'ft-lb': 7.38, 'in-lb': 88.5 },
    { 'N⋅m': 100, 'ft-lb': 73.8, 'in-lb': 885.1 },
    { 'N⋅m': 1000, 'ft-lb': 737.6, 'in-lb': 8850.7 },
    { 'N⋅m': 10000, 'ft-lb': 7375.6, 'in-lb': 88507.4 },
  ];

  useEffect(() => {
    const savedHistory = localStorage.getItem('torqueConverterHistory');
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
    localStorage.setItem('torqueConverterHistory', JSON.stringify(updatedHistory));
  };

  const convertTorque = () => {
    const value = parseFloat(fromValue);
    if (isNaN(value)) return;

    const fromUnitData = torqueUnits.find(unit => unit.symbol === fromUnit);
    const toUnitData = torqueUnits.find(unit => unit.symbol === toUnit);

    if (!fromUnitData || !toUnitData) return;

    // Convert to Newton-meters first, then to target unit
    const nmValue = value * fromUnitData.toNm;
    const convertedValue = nmValue / toUnitData.toNm;

    setResult(convertedValue);
    saveToHistory(value, fromUnit, toUnit, convertedValue);
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('torqueConverterHistory');
  };

  const quickExamples = [
    { value: '1', fromUnit: 'ft-lb', toUnit: 'N⋅m', result: '1.36 N⋅m' },
    { value: '100', fromUnit: 'N⋅m', toUnit: 'ft-lb', result: '73.8 ft-lb' },
    { value: '1', fromUnit: 'in-lb', toUnit: 'N⋅m', result: '0.113 N⋅m' },
    { value: '1', fromUnit: 'kgf⋅m', toUnit: 'N⋅m', result: '9.81 N⋅m' },
    { value: '1', fromUnit: 'kN⋅m', toUnit: 'ft-lb', result: '737.6 ft-lb' },
    { value: '12', fromUnit: 'in-lb', toUnit: 'ft-lb', result: '1 ft-lb' },
  ];

  const handleQuickExample = (example: any) => {
    setFromValue(example.value);
    setFromUnit(example.fromUnit);
    setToUnit(example.toUnit);
    convertTorque();
  };

  return (
    <div className="space-y-6">
      {/* Main Converter */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Torque Converter
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Convert torque measurements between different units with high precision
          </p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label htmlFor="from-value" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Torque Value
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
                {torqueUnits.map((unit) => (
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
                {torqueUnits.map((unit) => (
                  <option key={unit.symbol} value={unit.symbol}>
                    {unit.symbol} - {unit.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          
          <button
            onClick={convertTorque}
            className="w-full mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Convert Torque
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
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Torque Comparisons</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Common torque levels in different units</p>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={torqueComparisons}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="source" />
                <YAxis />
                <Tooltip formatter={(value) => [value, 'Torque']} />
                <Bar dataKey="N⋅m" fill="#3b82f6" name="N⋅m" />
                <Bar dataKey="ft-lb" fill="#10b981" name="ft-lb" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Torque Trends</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">How torque units relate to each other</p>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={torqueTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="N⋅m" />
                <YAxis />
                <Tooltip formatter={(value) => [value, 'Torque']} />
                <Line type="monotone" dataKey="ft-lb" stroke="#10b981" strokeWidth={2} name="ft-lb" />
                <Line type="monotone" dataKey="in-lb" stroke="#f59e0b" strokeWidth={2} name="in-lb" />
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
            Torque Units Information
          </h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3">Common Units:</h4>
              <div className="space-y-2 text-sm">
                <div><strong>N⋅m (Newton-meters):</strong> SI unit, used in engineering and physics</div>
                <div><strong>ft-lb (Foot-pounds):</strong> Used in US automotive and mechanical applications</div>
                <div><strong>in-lb (Inch-pounds):</strong> Used for smaller torque measurements</div>
                <div><strong>kgf⋅m (Kilogram-force meters):</strong> Used in some engineering applications</div>
                <div><strong>kN⋅m (Kilonewton-meters):</strong> Used for large torque measurements</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Conversion Factors:</h4>
              <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                <div>• 1 ft-lb = 1.356 N⋅m</div>
                <div>• 1 in-lb = 0.113 N⋅m</div>
                <div>• 1 kgf⋅m = 9.807 N⋅m</div>
                <div>• 1 kN⋅m = 1,000 N⋅m</div>
                <div>• 12 in-lb = 1 ft-lb</div>
              </div>
            </div>
          </div>
          <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg mt-4">
            <h4 className="font-semibold mb-2">Tips:</h4>
            <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
              <li>• Use N⋅m for scientific and engineering calculations</li>
              <li>• ft-lb is common in US automotive and mechanical applications</li>
              <li>• in-lb is used for smaller torque measurements like electronics</li>
              <li>• kN⋅m is used for large industrial applications</li>
              <li>• The tool automatically handles all conversion factors with high precision</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
} 