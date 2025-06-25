'use client';

import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Calculator, History, Info, Zap, Zap as VoltageIcon } from 'lucide-react';

interface VoltageUnit {
  name: string;
  symbol: string;
  toV: number; // Conversion factor to Volts
}

interface ConversionHistory {
  id: string;
  fromValue: number;
  fromUnit: string;
  toUnit: string;
  result: number;
  timestamp: Date;
}

const voltageUnits: VoltageUnit[] = [
  { name: 'Volts', symbol: 'V', toV: 1 },
  { name: 'Millivolts', symbol: 'mV', toV: 0.001 },
  { name: 'Microvolts', symbol: 'μV', toV: 0.000001 },
  { name: 'Kilovolts', symbol: 'kV', toV: 1000 },
  { name: 'Megavolts', symbol: 'MV', toV: 1000000 },
  { name: 'Gigavolts', symbol: 'GV', toV: 1000000000 },
  { name: 'Nanovolts', symbol: 'nV', toV: 0.000000001 },
  { name: 'Picovolts', symbol: 'pV', toV: 0.000000000001 },
  { name: 'Statvolts', symbol: 'statV', toV: 299.792458 },
  { name: 'Abvolts', symbol: 'abV', toV: 0.00000001 },
];

export default function VoltageConverter() {
  const [fromValue, setFromValue] = useState('');
  const [fromUnit, setFromUnit] = useState('V');
  const [toUnit, setToUnit] = useState('mV');
  const [result, setResult] = useState<number | null>(null);
  const [history, setHistory] = useState<ConversionHistory[]>([]);

  // Sample data for charts
  const voltageComparisons = [
    { source: 'AA Battery', V: 1.5, mV: 1500, kV: 0.0015 },
    { source: 'Car Battery', V: 12, mV: 12000, kV: 0.012 },
    { source: 'Household Outlet', V: 120, mV: 120000, kV: 0.12 },
    { source: 'High Voltage Line', V: 110000, mV: 110000000, kV: 110 },
    { source: 'Lightning', V: 100000000, mV: 100000000000, kV: 100000 },
  ];

  const voltageTrends = [
    { V: 1, mV: 1000, kV: 0.001 },
    { V: 10, mV: 10000, kV: 0.01 },
    { V: 100, mV: 100000, kV: 0.1 },
    { V: 1000, mV: 1000000, kV: 1 },
    { V: 10000, mV: 10000000, kV: 10 },
    { V: 100000, mV: 100000000, kV: 100 },
  ];

  useEffect(() => {
    const savedHistory = localStorage.getItem('voltageConverterHistory');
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
    localStorage.setItem('voltageConverterHistory', JSON.stringify(updatedHistory));
  };

  const convertVoltage = () => {
    const value = parseFloat(fromValue);
    if (isNaN(value)) return;

    const fromUnitData = voltageUnits.find(unit => unit.symbol === fromUnit);
    const toUnitData = voltageUnits.find(unit => unit.symbol === toUnit);

    if (!fromUnitData || !toUnitData) return;

    // Convert to Volts first, then to target unit
    const vValue = value * fromUnitData.toV;
    const convertedValue = vValue / toUnitData.toV;

    setResult(convertedValue);
    saveToHistory(value, fromUnit, toUnit, convertedValue);
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('voltageConverterHistory');
  };

  const quickExamples = [
    { value: '1', fromUnit: 'V', toUnit: 'mV', result: '1,000 mV' },
    { value: '1000', fromUnit: 'mV', toUnit: 'V', result: '1 V' },
    { value: '1', fromUnit: 'kV', toUnit: 'V', result: '1,000 V' },
    { value: '1', fromUnit: 'MV', toUnit: 'kV', result: '1,000 kV' },
    { value: '1', fromUnit: 'μV', toUnit: 'V', result: '0.000001 V' },
    { value: '1', fromUnit: 'GV', toUnit: 'MV', result: '1,000 MV' },
  ];

  const handleQuickExample = (example: any) => {
    setFromValue(example.value);
    setFromUnit(example.fromUnit);
    setToUnit(example.toUnit);
    convertVoltage();
  };

  return (
    <div className="space-y-6">
      {/* Main Converter */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            <VoltageIcon className="h-5 w-5" />
            Voltage Converter
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Convert voltage measurements between different units with high precision
          </p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label htmlFor="from-value" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Voltage Value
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
                {voltageUnits.map((unit) => (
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
                {voltageUnits.map((unit) => (
                  <option key={unit.symbol} value={unit.symbol}>
                    {unit.symbol} - {unit.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          
          <button
            onClick={convertVoltage}
            className="w-full mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Convert Voltage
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
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Voltage Comparisons</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Common voltage levels in different units</p>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={voltageComparisons}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="source" />
                <YAxis />
                <Tooltip formatter={(value) => [value, 'Voltage']} />
                <Bar dataKey="V" fill="#3b82f6" name="V" />
                <Bar dataKey="mV" fill="#10b981" name="mV" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Voltage Trends</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">How voltage units relate to each other</p>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={voltageTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="V" />
                <YAxis />
                <Tooltip formatter={(value) => [value, 'Voltage']} />
                <Line type="monotone" dataKey="mV" stroke="#10b981" strokeWidth={2} name="mV" />
                <Line type="monotone" dataKey="kV" stroke="#f59e0b" strokeWidth={2} name="kV" />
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
            Voltage Units Information
          </h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3">Common Units:</h4>
              <div className="space-y-2 text-sm">
                <div><strong>V (Volts):</strong> SI unit, used for most electrical measurements</div>
                <div><strong>mV (Millivolts):</strong> Used for small voltage measurements</div>
                <div><strong>kV (Kilovolts):</strong> Used for high voltage power transmission</div>
                <div><strong>μV (Microvolts):</strong> Used for very small voltage measurements</div>
                <div><strong>MV (Megavolts):</strong> Used for very high voltage applications</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Conversion Factors:</h4>
              <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                <div>• 1 V = 1,000 mV</div>
                <div>• 1 kV = 1,000 V</div>
                <div>• 1 mV = 0.001 V</div>
                <div>• 1 μV = 0.000001 V</div>
                <div>• 1 MV = 1,000,000 V</div>
              </div>
            </div>
          </div>
          <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg mt-4">
            <h4 className="font-semibold mb-2">Tips:</h4>
            <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
              <li>• Use V for most electrical measurements and calculations</li>
              <li>• mV is common for small signals and sensors</li>
              <li>• kV is used for power transmission and high voltage equipment</li>
              <li>• μV is used for very sensitive measurements</li>
              <li>• The tool automatically handles all conversion factors with high precision</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
} 