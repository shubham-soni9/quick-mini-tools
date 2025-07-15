'use client';

import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Calculator, History, Info, Zap, Zap as ResistanceIcon } from 'lucide-react';

interface ResistanceUnit {
  name: string;
  symbol: string;
  toOhm: number; // Conversion factor to Ohms
}

interface ConversionHistory {
  id: string;
  fromValue: number;
  fromUnit: string;
  toUnit: string;
  result: number;
  timestamp: Date;
}

const resistanceUnits: ResistanceUnit[] = [
  { name: 'Ohms', symbol: 'Ω', toOhm: 1 },
  { name: 'Milliohms', symbol: 'mΩ', toOhm: 0.001 },
  { name: 'Microohms', symbol: 'μΩ', toOhm: 0.000001 },
  { name: 'Kiloohms', symbol: 'kΩ', toOhm: 1000 },
  { name: 'Megaohms', symbol: 'MΩ', toOhm: 1000000 },
  { name: 'Gigaohms', symbol: 'GΩ', toOhm: 1000000000 },
  { name: 'Nanoohms', symbol: 'nΩ', toOhm: 0.000000001 },
  { name: 'Picoohms', symbol: 'pΩ', toOhm: 0.000000000001 },
  { name: 'Teraohms', symbol: 'TΩ', toOhm: 1000000000000 },
];

type ResistanceConverterProps = {
  value: number;
  onChange: (value: number) => void;
};

export default function ResistanceConverter({ value, onChange }: ResistanceConverterProps) {
  const [fromValue, setFromValue] = useState('');
  const [fromUnit, setFromUnit] = useState('Ω');
  const [toUnit, setToUnit] = useState('kΩ');
  const [result, setResult] = useState<number | null>(null);
  const [history, setHistory] = useState<ConversionHistory[]>([]);

  // Sample data for charts
  const resistanceComparisons = [
    { source: 'Copper Wire', Ω: 0.001, mΩ: 1, kΩ: 0.000001 },
    { source: 'LED Resistor', Ω: 220, mΩ: 220000, kΩ: 0.22 },
    { source: 'Speaker', Ω: 8, mΩ: 8000, kΩ: 0.008 },
    { source: 'High Power Resistor', Ω: 10000, mΩ: 10000000, kΩ: 10 },
    { source: 'Insulator', Ω: 1000000000, mΩ: 1000000000000, kΩ: 1000000 },
  ];

  const resistanceTrends = [
    { Ω: 1, mΩ: 1000, kΩ: 0.001 },
    { Ω: 10, mΩ: 10000, kΩ: 0.01 },
    { Ω: 100, mΩ: 100000, kΩ: 0.1 },
    { Ω: 1000, mΩ: 1000000, kΩ: 1 },
    { Ω: 10000, mΩ: 10000000, kΩ: 10 },
    { Ω: 100000, mΩ: 100000000, kΩ: 100 },
  ];

  useEffect(() => {
    const savedHistory = localStorage.getItem('resistanceConverterHistory');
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
    localStorage.setItem('resistanceConverterHistory', JSON.stringify(updatedHistory));
  };

  const convertResistance = () => {
    const value = parseFloat(fromValue);
    if (isNaN(value)) return;

    const fromUnitData = resistanceUnits.find(unit => unit.symbol === fromUnit);
    const toUnitData = resistanceUnits.find(unit => unit.symbol === toUnit);

    if (!fromUnitData || !toUnitData) return;

    // Convert to Ohms first, then to target unit
    const ohmValue = value * fromUnitData.toOhm;
    const convertedValue = ohmValue / toUnitData.toOhm;

    setResult(convertedValue);
    saveToHistory(value, fromUnit, toUnit, convertedValue);
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('resistanceConverterHistory');
  };

  const quickExamples = [
    { value: '1', fromUnit: 'Ω', toUnit: 'mΩ', result: '1,000 mΩ' },
    { value: '1000', fromUnit: 'mΩ', toUnit: 'Ω', result: '1 Ω' },
    { value: '1', fromUnit: 'kΩ', toUnit: 'Ω', result: '1,000 Ω' },
    { value: '1', fromUnit: 'MΩ', toUnit: 'kΩ', result: '1,000 kΩ' },
    { value: '1', fromUnit: 'μΩ', toUnit: 'Ω', result: '0.000001 Ω' },
    { value: '1', fromUnit: 'GΩ', toUnit: 'MΩ', result: '1,000 MΩ' },
  ];

  const handleQuickExample = (example: any) => {
    setFromValue(example.value);
    setFromUnit(example.fromUnit);
    setToUnit(example.toUnit);
    convertResistance();
  };

  return (
    <div className="space-y-6">
      {/* Main Converter */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            <ResistanceIcon className="h-5 w-5" />
            Resistance Converter
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Convert resistance measurements between different units with high precision
          </p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label htmlFor="from-value" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Resistance Value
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
                {resistanceUnits.map((unit) => (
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
                {resistanceUnits.map((unit) => (
                  <option key={unit.symbol} value={unit.symbol}>
                    {unit.symbol} - {unit.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          
          <button
            onClick={convertResistance}
            className="w-full mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Convert Resistance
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
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Resistance Comparisons</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Common resistance levels in different units</p>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={resistanceComparisons}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="source" />
                <YAxis />
                <Tooltip formatter={(value) => [value, 'Resistance']} />
                <Bar dataKey="Ω" fill="#3b82f6" name="Ω" />
                <Bar dataKey="mΩ" fill="#10b981" name="mΩ" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Resistance Trends</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">How resistance units relate to each other</p>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={resistanceTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="Ω" />
                <YAxis />
                <Tooltip formatter={(value) => [value, 'Resistance']} />
                <Line type="monotone" dataKey="mΩ" stroke="#10b981" strokeWidth={2} name="mΩ" />
                <Line type="monotone" dataKey="kΩ" stroke="#f59e0b" strokeWidth={2} name="kΩ" />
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
            Resistance Units Information
          </h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3">Common Units:</h4>
              <div className="space-y-2 text-sm">
                <div><strong>Ω (Ohms):</strong> SI unit, used for most electrical measurements</div>
                <div><strong>mΩ (Milliohms):</strong> Used for very low resistance measurements</div>
                <div><strong>kΩ (Kiloohms):</strong> Used for higher resistance values</div>
                <div><strong>MΩ (Megaohms):</strong> Used for very high resistance measurements</div>
                <div><strong>μΩ (Microohms):</strong> Used for extremely low resistance measurements</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Conversion Factors:</h4>
              <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                <div>• 1 Ω = 1,000 mΩ</div>
                <div>• 1 kΩ = 1,000 Ω</div>
                <div>• 1 mΩ = 0.001 Ω</div>
                <div>• 1 MΩ = 1,000,000 Ω</div>
                <div>• 1 μΩ = 0.000001 Ω</div>
              </div>
            </div>
          </div>
          <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg mt-4">
            <h4 className="font-semibold mb-2">Tips:</h4>
            <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
              <li>• Use Ω for most electrical measurements and calculations</li>
              <li>• mΩ is used for very low resistance like wire resistance</li>
              <li>• kΩ is common for electronic components and circuits</li>
              <li>• MΩ is used for insulation resistance and high impedance circuits</li>
              <li>• The tool automatically handles all conversion factors with high precision</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}