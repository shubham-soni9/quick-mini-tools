'use client';

import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Calculator, History, Info, Zap, Radio } from 'lucide-react';

interface FrequencyUnit {
  name: string;
  symbol: string;
  toHz: number; // Conversion factor to Hertz
}

interface ConversionHistory {
  id: string;
  fromValue: number;
  fromUnit: string;
  toUnit: string;
  result: number;
  timestamp: Date;
}

const frequencyUnits: FrequencyUnit[] = [
  { name: 'Hertz', symbol: 'Hz', toHz: 1 },
  { name: 'Kilohertz', symbol: 'kHz', toHz: 1000 },
  { name: 'Megahertz', symbol: 'MHz', toHz: 1000000 },
  { name: 'Gigahertz', symbol: 'GHz', toHz: 1000000000 },
  { name: 'Terahertz', symbol: 'THz', toHz: 1000000000000 },
  { name: 'Millihertz', symbol: 'mHz', toHz: 0.001 },
  { name: 'Microhertz', symbol: 'μHz', toHz: 0.000001 },
  { name: 'Nanohertz', symbol: 'nHz', toHz: 0.000000001 },
  { name: 'Picohertz', symbol: 'pHz', toHz: 0.000000000001 },
  { name: 'Revolutions per minute', symbol: 'rpm', toHz: 0.0166667 },
  { name: 'Revolutions per second', symbol: 'rps', toHz: 1 },
  { name: 'Radians per second', symbol: 'rad/s', toHz: 0.159155 },
];

export default function FrequencyConverter() {
  const [fromValue, setFromValue] = useState('');
  const [fromUnit, setFromUnit] = useState('MHz');
  const [toUnit, setToUnit] = useState('kHz');
  const [result, setResult] = useState<number | null>(null);
  const [history, setHistory] = useState<ConversionHistory[]>([]);

  // Sample data for charts
  const frequencyComparisons = [
    { source: 'Human Heartbeat', Hz: 1.2, kHz: 0.0012, MHz: 0.0000012 },
    { source: 'AC Power (US)', Hz: 60, kHz: 0.06, MHz: 0.00006 },
    { source: 'AM Radio', Hz: 1000000, kHz: 1000, MHz: 1 },
    { source: 'FM Radio', Hz: 100000000, kHz: 100000, MHz: 100 },
    { source: 'WiFi 2.4GHz', Hz: 2400000000, kHz: 2400000, MHz: 2400 },
  ];

  const frequencyTrends = [
    { MHz: 1, kHz: 1000, GHz: 0.001 },
    { MHz: 10, kHz: 10000, GHz: 0.01 },
    { MHz: 100, kHz: 100000, GHz: 0.1 },
    { MHz: 1000, kHz: 1000000, GHz: 1 },
    { MHz: 10000, kHz: 10000000, GHz: 10 },
    { MHz: 100000, kHz: 100000000, GHz: 100 },
  ];

  useEffect(() => {
    const savedHistory = localStorage.getItem('frequencyConverterHistory');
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
    localStorage.setItem('frequencyConverterHistory', JSON.stringify(updatedHistory));
  };

  const convertFrequency = () => {
    const value = parseFloat(fromValue);
    if (isNaN(value)) return;

    const fromUnitData = frequencyUnits.find(unit => unit.symbol === fromUnit);
    const toUnitData = frequencyUnits.find(unit => unit.symbol === toUnit);

    if (!fromUnitData || !toUnitData) return;

    // Convert to Hertz first, then to target unit
    const hzValue = value * fromUnitData.toHz;
    const convertedValue = hzValue / toUnitData.toHz;

    setResult(convertedValue);
    saveToHistory(value, fromUnit, toUnit, convertedValue);
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('frequencyConverterHistory');
  };

  const quickExamples = [
    { value: '1', fromUnit: 'MHz', toUnit: 'kHz', result: '1,000 kHz' },
    { value: '100', fromUnit: 'kHz', toUnit: 'Hz', result: '100,000 Hz' },
    { value: '1', fromUnit: 'GHz', toUnit: 'MHz', result: '1,000 MHz' },
    { value: '60', fromUnit: 'rpm', toUnit: 'Hz', result: '1 Hz' },
    { value: '1', fromUnit: 'THz', toUnit: 'GHz', result: '1,000 GHz' },
    { value: '1000', fromUnit: 'Hz', toUnit: 'kHz', result: '1 kHz' },
  ];

  const handleQuickExample = (example: any) => {
    setFromValue(example.value);
    setFromUnit(example.fromUnit);
    setToUnit(example.toUnit);
    convertFrequency();
  };

  return (
    <div className="space-y-6">
      {/* Main Converter */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            <Radio className="h-5 w-5" />
            Frequency Converter
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Convert frequency measurements between different units with high precision
          </p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label htmlFor="from-value" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Frequency Value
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
                {frequencyUnits.map((unit) => (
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
                {frequencyUnits.map((unit) => (
                  <option key={unit.symbol} value={unit.symbol}>
                    {unit.symbol} - {unit.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          
          <button
            onClick={convertFrequency}
            className="w-full mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Convert Frequency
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
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Frequency Comparisons</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Common frequency levels in different units</p>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={frequencyComparisons}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="source" />
                <YAxis />
                <Tooltip formatter={(value) => [value, 'Frequency']} />
                <Bar dataKey="Hz" fill="#3b82f6" name="Hz" />
                <Bar dataKey="kHz" fill="#10b981" name="kHz" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Frequency Trends</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">How frequency units relate to each other</p>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={frequencyTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="MHz" />
                <YAxis />
                <Tooltip formatter={(value) => [value, 'Frequency']} />
                <Line type="monotone" dataKey="kHz" stroke="#10b981" strokeWidth={2} name="kHz" />
                <Line type="monotone" dataKey="GHz" stroke="#f59e0b" strokeWidth={2} name="GHz" />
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
            Frequency Units Information
          </h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3">Common Units:</h4>
              <div className="space-y-2 text-sm">
                <div><strong>Hz (Hertz):</strong> SI unit, used for low-frequency measurements</div>
                <div><strong>kHz (Kilohertz):</strong> Used for audio and radio frequencies</div>
                <div><strong>MHz (Megahertz):</strong> Used for radio and television broadcasting</div>
                <div><strong>GHz (Gigahertz):</strong> Used for computer processors and wireless communication</div>
                <div><strong>rpm (Revolutions per minute):</strong> Used for rotational speed</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Conversion Factors:</h4>
              <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                <div>• 1 kHz = 1,000 Hz</div>
                <div>• 1 MHz = 1,000,000 Hz</div>
                <div>• 1 GHz = 1,000,000,000 Hz</div>
                <div>• 1 rpm = 0.0167 Hz</div>
                <div>• 1 rad/s = 0.159 Hz</div>
              </div>
            </div>
          </div>
          <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg mt-4">
            <h4 className="font-semibold mb-2">Tips:</h4>
            <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
              <li>• Use Hz for low-frequency measurements like heart rate</li>
              <li>• kHz is common for audio frequencies and AM radio</li>
              <li>• MHz is used for FM radio and television</li>
              <li>• GHz is standard for computer processors and WiFi</li>
              <li>• The tool automatically handles all conversion factors with high precision</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
} 