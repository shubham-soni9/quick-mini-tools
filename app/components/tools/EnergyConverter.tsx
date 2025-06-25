'use client';

import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Calculator, History, Info, Zap, Battery } from 'lucide-react';

interface EnergyUnit {
  name: string;
  symbol: string;
  toJ: number; // Conversion factor to Joules
}

interface ConversionHistory {
  id: string;
  fromValue: number;
  fromUnit: string;
  toUnit: string;
  result: number;
  timestamp: Date;
}

const energyUnits: EnergyUnit[] = [
  { name: 'Joules', symbol: 'J', toJ: 1 },
  { name: 'Calories', symbol: 'cal', toJ: 4.184 },
  { name: 'Kilocalories', symbol: 'kcal', toJ: 4184 },
  { name: 'British Thermal Units', symbol: 'BTU', toJ: 1055.06 },
  { name: 'Kilowatt-hours', symbol: 'kWh', toJ: 3600000 },
  { name: 'Watt-hours', symbol: 'Wh', toJ: 3600 },
  { name: 'Electronvolts', symbol: 'eV', toJ: 1.60218e-19 },
  { name: 'Kiloelectronvolts', symbol: 'keV', toJ: 1.60218e-16 },
  { name: 'Megaelectronvolts', symbol: 'MeV', toJ: 1.60218e-13 },
  { name: 'Foot-pounds', symbol: 'ft-lb', toJ: 1.35582 },
  { name: 'Therms', symbol: 'therm', toJ: 105505585.262 },
  { name: 'Ergs', symbol: 'erg', toJ: 1e-7 },
];

export default function EnergyConverter() {
  const [fromValue, setFromValue] = useState('');
  const [fromUnit, setFromUnit] = useState('kWh');
  const [toUnit, setToUnit] = useState('BTU');
  const [result, setResult] = useState<number | null>(null);
  const [history, setHistory] = useState<ConversionHistory[]>([]);

  // Sample data for charts
  const energyComparisons = [
    { source: 'Apple (100g)', J: 52, cal: 12.4, kcal: 0.0124 },
    { source: 'Banana (100g)', J: 89, cal: 21.3, kcal: 0.0213 },
    { source: 'Chocolate Bar', J: 545, cal: 130, kcal: 0.13 },
    { source: 'Light Bulb (1hr)', J: 36000, cal: 8604, kcal: 8.604 },
    { source: 'Car Battery', J: 43200000, cal: 10325000, kcal: 10325 },
  ];

  const energyTrends = [
    { kWh: 1, BTU: 3412, kcal: 860 },
    { kWh: 2, BTU: 6824, kcal: 1720 },
    { kWh: 5, BTU: 17060, kcal: 4300 },
    { kWh: 10, BTU: 34120, kcal: 8600 },
    { kWh: 20, BTU: 68240, kcal: 17200 },
    { kWh: 50, BTU: 170600, kcal: 43000 },
    { kWh: 100, BTU: 341200, kcal: 86000 },
  ];

  useEffect(() => {
    const savedHistory = localStorage.getItem('energyConverterHistory');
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
    localStorage.setItem('energyConverterHistory', JSON.stringify(updatedHistory));
  };

  const convertEnergy = () => {
    const value = parseFloat(fromValue);
    if (isNaN(value)) return;

    const fromUnitData = energyUnits.find(unit => unit.symbol === fromUnit);
    const toUnitData = energyUnits.find(unit => unit.symbol === toUnit);

    if (!fromUnitData || !toUnitData) return;

    // Convert to Joules first, then to target unit
    const jValue = value * fromUnitData.toJ;
    const convertedValue = jValue / toUnitData.toJ;

    setResult(convertedValue);
    saveToHistory(value, fromUnit, toUnit, convertedValue);
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('energyConverterHistory');
  };

  const quickExamples = [
    { value: '1', fromUnit: 'kWh', toUnit: 'BTU', result: '3,412 BTU' },
    { value: '1000', fromUnit: 'cal', toUnit: 'J', result: '4,184 J' },
    { value: '1', fromUnit: 'BTU', toUnit: 'kWh', result: '0.000293 kWh' },
    { value: '1', fromUnit: 'kcal', toUnit: 'J', result: '4,184 J' },
    { value: '1', fromUnit: 'Wh', toUnit: 'J', result: '3,600 J' },
    { value: '1', fromUnit: 'therm', toUnit: 'kWh', result: '29.3 kWh' },
  ];

  const handleQuickExample = (example: any) => {
    setFromValue(example.value);
    setFromUnit(example.fromUnit);
    setToUnit(example.toUnit);
    convertEnergy();
  };

  return (
    <div className="space-y-6">
      {/* Main Converter */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            <Battery className="h-5 w-5" />
            Energy Converter
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Convert energy measurements between different units with high precision
          </p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label htmlFor="from-value" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Energy Value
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
                {energyUnits.map((unit) => (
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
                {energyUnits.map((unit) => (
                  <option key={unit.symbol} value={unit.symbol}>
                    {unit.symbol} - {unit.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          
          <button
            onClick={convertEnergy}
            className="w-full mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Convert Energy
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
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Energy Comparisons</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Common energy levels in different units</p>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={energyComparisons}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="source" />
                <YAxis />
                <Tooltip formatter={(value) => [value, 'Energy']} />
                <Bar dataKey="J" fill="#3b82f6" name="J" />
                <Bar dataKey="cal" fill="#10b981" name="cal" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Energy Trends</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">How energy units relate to each other</p>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={energyTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="kWh" />
                <YAxis />
                <Tooltip formatter={(value) => [value, 'Energy']} />
                <Line type="monotone" dataKey="BTU" stroke="#10b981" strokeWidth={2} name="BTU" />
                <Line type="monotone" dataKey="kcal" stroke="#f59e0b" strokeWidth={2} name="kcal" />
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
            Energy Units Information
          </h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3">Common Units:</h4>
              <div className="space-y-2 text-sm">
                <div><strong>J (Joules):</strong> SI unit, used in physics and engineering</div>
                <div><strong>cal (Calories):</strong> Used in nutrition and chemistry</div>
                <div><strong>kWh (Kilowatt-hours):</strong> Used for electrical energy billing</div>
                <div><strong>BTU (British Thermal Units):</strong> Used in HVAC and heating</div>
                <div><strong>eV (Electronvolts):</strong> Used in particle physics</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Conversion Factors:</h4>
              <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                <div>• 1 kWh = 3,600,000 J</div>
                <div>• 1 cal = 4.184 J</div>
                <div>• 1 BTU = 1,055.06 J</div>
                <div>• 1 eV = 1.60218e-19 J</div>
                <div>• 1 therm = 105,505,585 J</div>
              </div>
            </div>
          </div>
          <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg mt-4">
            <h4 className="font-semibold mb-2">Tips:</h4>
            <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
              <li>• Use J for scientific and engineering calculations</li>
              <li>• kWh is standard for electrical energy consumption</li>
              <li>• cal is used for food energy and chemical reactions</li>
              <li>• BTU is common in heating and air conditioning</li>
              <li>• The tool automatically handles all conversion factors with high precision</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
} 