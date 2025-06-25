'use client';

import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Calculator, History, Info, Zap, Zap as PowerIcon } from 'lucide-react';

interface PowerUnit {
  name: string;
  symbol: string;
  toW: number; // Conversion factor to Watts
}

interface ConversionHistory {
  id: string;
  fromValue: number;
  fromUnit: string;
  toUnit: string;
  result: number;
  timestamp: Date;
}

const powerUnits: PowerUnit[] = [
  { name: 'Watts', symbol: 'W', toW: 1 },
  { name: 'Kilowatts', symbol: 'kW', toW: 1000 },
  { name: 'Megawatts', symbol: 'MW', toW: 1000000 },
  { name: 'Horsepower (mechanical)', symbol: 'hp', toW: 745.7 },
  { name: 'Horsepower (metric)', symbol: 'PS', toW: 735.5 },
  { name: 'British Thermal Units per hour', symbol: 'BTU/h', toW: 0.293071 },
  { name: 'Kilocalories per hour', symbol: 'kcal/h', toW: 1.163 },
  { name: 'Foot-pounds per second', symbol: 'ft-lb/s', toW: 1.35582 },
  { name: 'Ergs per second', symbol: 'erg/s', toW: 1e-7 },
  { name: 'Milliwatts', symbol: 'mW', toW: 0.001 },
  { name: 'Gigawatts', symbol: 'GW', toW: 1000000000 },
  { name: 'Terawatts', symbol: 'TW', toW: 1000000000000 },
];

export default function PowerConverter() {
  const [fromValue, setFromValue] = useState('');
  const [fromUnit, setFromUnit] = useState('kW');
  const [toUnit, setToUnit] = useState('hp');
  const [result, setResult] = useState<number | null>(null);
  const [history, setHistory] = useState<ConversionHistory[]>([]);

  // Sample data for charts
  const powerComparisons = [
    { source: 'LED Bulb', W: 10, kW: 0.01, hp: 0.013 },
    { source: 'Laptop', W: 65, kW: 0.065, hp: 0.087 },
    { source: 'Microwave', W: 1000, kW: 1, hp: 1.34 },
    { source: 'Car Engine', W: 100000, kW: 100, hp: 134 },
    { source: 'Power Plant', W: 1000000000, kW: 1000000, hp: 1341022 },
  ];

  const powerTrends = [
    { kW: 1, hp: 1.34, BTU_h: 3412 },
    { kW: 2, hp: 2.68, BTU_h: 6824 },
    { kW: 5, hp: 6.70, BTU_h: 17060 },
    { kW: 10, hp: 13.4, BTU_h: 34120 },
    { kW: 20, hp: 26.8, BTU_h: 68240 },
    { kW: 50, hp: 67.0, BTU_h: 170600 },
    { kW: 100, hp: 134, BTU_h: 341200 },
  ];

  useEffect(() => {
    const savedHistory = localStorage.getItem('powerConverterHistory');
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
    localStorage.setItem('powerConverterHistory', JSON.stringify(updatedHistory));
  };

  const convertPower = () => {
    const value = parseFloat(fromValue);
    if (isNaN(value)) return;

    const fromUnitData = powerUnits.find(unit => unit.symbol === fromUnit);
    const toUnitData = powerUnits.find(unit => unit.symbol === toUnit);

    if (!fromUnitData || !toUnitData) return;

    // Convert to Watts first, then to target unit
    const wValue = value * fromUnitData.toW;
    const convertedValue = wValue / toUnitData.toW;

    setResult(convertedValue);
    saveToHistory(value, fromUnit, toUnit, convertedValue);
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('powerConverterHistory');
  };

  const quickExamples = [
    { value: '1', fromUnit: 'kW', toUnit: 'hp', result: '1.34 hp' },
    { value: '100', fromUnit: 'W', toUnit: 'BTU/h', result: '341.2 BTU/h' },
    { value: '1', fromUnit: 'hp', toUnit: 'kW', result: '0.746 kW' },
    { value: '1', fromUnit: 'MW', toUnit: 'kW', result: '1,000 kW' },
    { value: '1', fromUnit: 'PS', toUnit: 'hp', result: '0.986 hp' },
    { value: '1', fromUnit: 'GW', toUnit: 'MW', result: '1,000 MW' },
  ];

  const handleQuickExample = (example: any) => {
    setFromValue(example.value);
    setFromUnit(example.fromUnit);
    setToUnit(example.toUnit);
    convertPower();
  };

  return (
    <div className="space-y-6">
      {/* Main Converter */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            <PowerIcon className="h-5 w-5" />
            Power Converter
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Convert power measurements between different units with high precision
          </p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label htmlFor="from-value" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Power Value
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
                {powerUnits.map((unit) => (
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
                {powerUnits.map((unit) => (
                  <option key={unit.symbol} value={unit.symbol}>
                    {unit.symbol} - {unit.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          
          <button
            onClick={convertPower}
            className="w-full mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Convert Power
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
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Power Comparisons</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Common power levels in different units</p>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={powerComparisons}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="source" />
                <YAxis />
                <Tooltip formatter={(value) => [value, 'Power']} />
                <Bar dataKey="W" fill="#3b82f6" name="W" />
                <Bar dataKey="kW" fill="#10b981" name="kW" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Power Trends</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">How power units relate to each other</p>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={powerTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="kW" />
                <YAxis />
                <Tooltip formatter={(value) => [value, 'Power']} />
                <Line type="monotone" dataKey="hp" stroke="#10b981" strokeWidth={2} name="hp" />
                <Line type="monotone" dataKey="BTU_h" stroke="#f59e0b" strokeWidth={2} name="BTU/h" />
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
            Power Units Information
          </h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3">Common Units:</h4>
              <div className="space-y-2 text-sm">
                <div><strong>W (Watts):</strong> SI unit, used in electrical and mechanical systems</div>
                <div><strong>kW (Kilowatts):</strong> Used for larger electrical appliances and motors</div>
                <div><strong>hp (Horsepower):</strong> Used in automotive and mechanical engineering</div>
                <div><strong>BTU/h:</strong> Used in heating and air conditioning systems</div>
                <div><strong>MW (Megawatts):</strong> Used for power plants and large industrial systems</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Conversion Factors:</h4>
              <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                <div>• 1 kW = 1,000 W</div>
                <div>• 1 hp = 745.7 W</div>
                <div>• 1 BTU/h = 0.293 W</div>
                <div>• 1 MW = 1,000,000 W</div>
                <div>• 1 PS = 735.5 W</div>
              </div>
            </div>
          </div>
          <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg mt-4">
            <h4 className="font-semibold mb-2">Tips:</h4>
            <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
              <li>• Use W for small electrical devices and calculations</li>
              <li>• kW is standard for household appliances and motors</li>
              <li>• hp is common in automotive and mechanical applications</li>
              <li>• BTU/h is used in HVAC systems and heating</li>
              <li>• The tool automatically handles all conversion factors with high precision</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
} 