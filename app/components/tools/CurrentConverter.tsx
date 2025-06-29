'use client';

import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Calculator, History, Info, Zap, Zap as CurrentIcon } from 'lucide-react';

interface CurrentUnit {
  name: string;
  symbol: string;
  toA: number; // Conversion factor to Amperes
}

interface ConversionHistory {
  id: string;
  fromValue: number;
  fromUnit: string;
  toUnit: string;
  result: number;
  timestamp: Date;
}

const currentUnits: CurrentUnit[] = [
  { name: 'Amperes', symbol: 'A', toA: 1 },
  { name: 'Milliamperes', symbol: 'mA', toA: 0.001 },
  { name: 'Microamperes', symbol: 'μA', toA: 0.000001 },
  { name: 'Kiloamperes', symbol: 'kA', toA: 1000 },
  { name: 'Megaamperes', symbol: 'MA', toA: 1000000 },
  { name: 'Nanoamperes', symbol: 'nA', toA: 0.000000001 },
  { name: 'Picoamperes', symbol: 'pA', toA: 0.000000000001 },
  { name: 'Statamperes', symbol: 'statA', toA: 3.335641e-10 },
  { name: 'Abamperes', symbol: 'abA', toA: 10 },
  { name: 'Biot', symbol: 'Bi', toA: 10 },
];

export default function CurrentConverter() {
  const [fromValue, setFromValue] = useState('');
  const [fromUnit, setFromUnit] = useState('A');
  const [toUnit, setToUnit] = useState('mA');
  const [result, setResult] = useState<number | null>(null);
  const [history, setHistory] = useState<ConversionHistory[]>([]);

  // Sample data for charts
  const currentComparisons = [
    { source: 'LED Light', A: 0.02, mA: 20, μA: 20000 },
    { source: 'USB Device', A: 0.5, mA: 500, μA: 500000 },
    { source: 'Laptop Charger', A: 2, mA: 2000, μA: 2000000 },
    { source: 'Car Starter', A: 100, mA: 100000, μA: 100000000 },
    { source: 'Lightning Bolt', A: 30000, mA: 30000000, μA: 30000000000 },
  ];

  const currentTrends = [
    { A: 1, mA: 1000, μA: 1000000 },
    { A: 10, mA: 10000, μA: 10000000 },
    { A: 100, mA: 100000, μA: 100000000 },
    { A: 1000, mA: 1000000, μA: 1000000000 },
    { A: 10000, mA: 10000000, μA: 10000000000 },
  ];

  useEffect(() => {
    const savedHistory = localStorage.getItem('currentConverterHistory');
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
    localStorage.setItem('currentConverterHistory', JSON.stringify(updatedHistory));
  };

  const convertCurrent = () => {
    const value = parseFloat(fromValue);
    if (isNaN(value)) return;

    const fromUnitData = currentUnits.find(unit => unit.symbol === fromUnit);
    const toUnitData = currentUnits.find(unit => unit.symbol === toUnit);

    if (!fromUnitData || !toUnitData) return;

    // Convert to Amperes first, then to target unit
    const aValue = value * fromUnitData.toA;
    const convertedValue = aValue / toUnitData.toA;

    setResult(convertedValue);
    saveToHistory(value, fromUnit, toUnit, convertedValue);
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('currentConverterHistory');
  };

  const quickExamples = [
    { value: '1', fromUnit: 'A', toUnit: 'mA', result: '1,000 mA' },
    { value: '1000', fromUnit: 'mA', toUnit: 'A', result: '1 A' },
    { value: '1', fromUnit: 'kA', toUnit: 'A', result: '1,000 A' },
    { value: '1', fromUnit: 'MA', toUnit: 'kA', result: '1,000 kA' },
    { value: '1', fromUnit: 'μA', toUnit: 'nA', result: '1,000 nA' },
    { value: '1', fromUnit: 'statA', toUnit: 'A', result: '3.34e-10 A' },
  ];

  const handleQuickExample = (example: any) => {
    setFromValue(example.value);
    setFromUnit(example.fromUnit);
    setToUnit(example.toUnit);
    convertCurrent();
  };

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Main Converter */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                <CurrentIcon className="h-5 w-5" />
                Current Converter
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Convert current measurements between different units with high precision
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Current Value</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g., 1"
                  value={fromValue}
                  onChange={(e) => setFromValue(e.target.value)}
                  className="input input-bordered w-full"
                />
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">From Unit</span>
                </label>
                <select
                  value={fromUnit}
                  onChange={(e) => setFromUnit(e.target.value)}
                  className="select select-bordered w-full"
                >
                  {currentUnits.map((unit) => (
                    <option key={unit.symbol} value={unit.symbol}>
                      {unit.symbol} - {unit.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">To Unit</span>
                </label>
                <select
                  value={toUnit}
                  onChange={(e) => setToUnit(e.target.value)}
                  className="select select-bordered w-full"
                >
                  {currentUnits.map((unit) => (
                    <option key={unit.symbol} value={unit.symbol}>
                      {unit.symbol} - {unit.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            
            <button
              onClick={convertCurrent}
              className="btn btn-primary w-full"
            >
              Convert Current
            </button>
            
            {result !== null && (
              <div className="alert alert-success">
                <div>
                  <div className="text-sm">Result:</div>
                  <div className="text-2xl font-mono">
                    {result.toFixed(4)} {toUnit}
                  </div>
                  <div className="text-sm mt-1">
                    {fromValue} {fromUnit} = {result.toFixed(4)} {toUnit}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          {/* Quick Examples */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">
                <Zap className="h-5 w-5" />
                Quick Examples
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {quickExamples.map((example, index) => (
                  <div
                    key={index}
                    className="card bg-base-200 hover:bg-base-300 cursor-pointer transition-colors"
                    onClick={() => handleQuickExample(example)}
                  >
                    <div className="card-body p-4">
                      <div className="text-sm text-base-content/50 mb-1">
                        {example.value} {example.fromUnit} → {example.toUnit}
                      </div>
                      <div className="font-mono text-lg font-semibold">{example.result}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Current Comparisons</h3>
                <p className="text-sm text-base-content/70">Common current levels in different units</p>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={currentComparisons}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="source" />
                      <YAxis />
                      <Tooltip formatter={(value) => [value, 'Current']} />
                      <Bar dataKey="A" fill="#3b82f6" name="A" />
                      <Bar dataKey="mA" fill="#10b981" name="mA" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Current Trends</h3>
                <p className="text-sm text-base-content/70">How current units relate to each other</p>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={currentTrends}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="A" />
                      <YAxis />
                      <Tooltip formatter={(value) => [value, 'Current']} />
                      <Line type="monotone" dataKey="mA" stroke="#10b981" strokeWidth={2} name="mA" />
                      <Line type="monotone" dataKey="μA" stroke="#f59e0b" strokeWidth={2} name="μA" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Conversion History */}
      {history.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <div className="flex items-center justify-between mb-4">
              <h3 className="card-title text-base">
                <History className="h-5 w-5" />
                Recent Conversions
              </h3>
              <button
                onClick={clearHistory}
                className="btn btn-sm btn-outline"
              >
                Clear History
              </button>
            </div>
            <div className="space-y-2">
              {history.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 bg-base-200 rounded-lg">
                  <div className="flex items-center gap-3">
                    <span className="badge badge-outline">
                      {entry.fromUnit} → {entry.toUnit}
                    </span>
                    <div>
                      <div className="font-mono">{entry.fromValue} {entry.fromUnit}</div>
                      <div className="text-sm text-base-content/50">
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
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">
            <Info className="h-5 w-5" />
            Current Units Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3">Common Units:</h4>
              <div className="space-y-2 text-sm">
                <div><strong>A (Amperes):</strong> SI unit, used for most electrical measurements</div>
                <div><strong>mA (Milliamperes):</strong> Used for small current measurements</div>
                <div><strong>kA (Kiloamperes):</strong> Used for high current applications</div>
                <div><strong>μA (Microamperes):</strong> Used for very small current measurements</div>
                <div><strong>MA (Megaamperes):</strong> Used for very high current applications</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Conversion Factors:</h4>
              <div className="space-y-1 text-sm text-base-content/70">
                <div>• 1 mA = 0.001 A</div>
                <div>• 1 kA = 1,000 A</div>
                <div>• 1 μA = 0.000001 A</div>
                <div>• 1 MA = 1,000,000 A</div>
                <div>• 1 statA = 3.34e-10 A</div>
              </div>
            </div>
          </div>
          <div className="bg-base-200 p-4 rounded-lg mt-4">
            <h4 className="font-semibold mb-2">Tips:</h4>
            <ul className="space-y-1 text-sm text-base-content/70">
              <li>• Use A for most electrical measurements and calculations</li>
              <li>• mA is common for small devices and electronics</li>
              <li>• kA is used for power distribution and industrial applications</li>
              <li>• μA is used for very sensitive measurements</li>
              <li>• The tool automatically handles all conversion factors with high precision</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
} 