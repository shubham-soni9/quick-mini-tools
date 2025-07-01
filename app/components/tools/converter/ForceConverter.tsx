'use client';

import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Calculator, History, Info, Zap, Zap as ForceIcon } from 'lucide-react';

interface ForceUnit {
  name: string;
  symbol: string;
  toN: number; // Conversion factor to Newtons
}

interface ConversionHistory {
  id: string;
  fromValue: number;
  fromUnit: string;
  toUnit: string;
  result: number;
  timestamp: Date;
}

const forceUnits: ForceUnit[] = [
  { name: 'Newtons', symbol: 'N', toN: 1 },
  { name: 'Dynes', symbol: 'dyn', toN: 0.00001 },
  { name: 'Pound-force', symbol: 'lbf', toN: 4.44822 },
  { name: 'Kilogram-force', symbol: 'kgf', toN: 9.80665 },
  { name: 'Kilonewtons', symbol: 'kN', toN: 1000 },
  { name: 'Meganewtons', symbol: 'MN', toN: 1000000 },
  { name: 'Poundals', symbol: 'pdl', toN: 0.138255 },
  { name: 'Kips', symbol: 'kip', toN: 4448.22 },
  { name: 'Ton-force (metric)', symbol: 'tf', toN: 9806.65 },
  { name: 'Ounce-force', symbol: 'ozf', toN: 0.278014 },
];

export default function ForceConverter() {
  const [fromValue, setFromValue] = useState('');
  const [fromUnit, setFromUnit] = useState('N');
  const [toUnit, setToUnit] = useState('lbf');
  const [result, setResult] = useState<number | null>(null);
  const [history, setHistory] = useState<ConversionHistory[]>([]);

  // Sample data for charts
  const forceComparisons = [
    { source: 'Apple Weight', N: 1, lbf: 0.225, kgf: 0.102 },
    { source: 'Book Weight', N: 5, lbf: 1.124, kgf: 0.510 },
    { source: 'Person Weight', N: 700, lbf: 157.4, kgf: 71.4 },
    { source: 'Car Weight', N: 15000, lbf: 3372, kgf: 1530 },
    { source: 'Truck Weight', N: 50000, lbf: 11241, kgf: 5100 },
  ];

  const forceTrends = [
    { N: 1, lbf: 0.225, kgf: 0.102 },
    { N: 10, lbf: 2.248, kgf: 1.020 },
    { N: 100, lbf: 22.48, kgf: 10.20 },
    { N: 1000, lbf: 224.8, kgf: 102.0 },
    { N: 10000, lbf: 2248, kgf: 1020 },
    { N: 100000, lbf: 22480, kgf: 10200 },
  ];

  useEffect(() => {
    const savedHistory = localStorage.getItem('forceConverterHistory');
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
    localStorage.setItem('forceConverterHistory', JSON.stringify(updatedHistory));
  };

  const convertForce = () => {
    const value = parseFloat(fromValue);
    if (isNaN(value)) return;

    const fromUnitData = forceUnits.find(unit => unit.symbol === fromUnit);
    const toUnitData = forceUnits.find(unit => unit.symbol === toUnit);

    if (!fromUnitData || !toUnitData) return;

    // Convert to Newtons first, then to target unit
    const nValue = value * fromUnitData.toN;
    const convertedValue = nValue / toUnitData.toN;

    setResult(convertedValue);
    saveToHistory(value, fromUnit, toUnit, convertedValue);
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('forceConverterHistory');
  };

  const quickExamples = [
    { value: '1', fromUnit: 'N', toUnit: 'lbf', result: '0.225 lbf' },
    { value: '10', fromUnit: 'lbf', toUnit: 'N', result: '44.48 N' },
    { value: '1', fromUnit: 'kgf', toUnit: 'N', result: '9.81 N' },
    { value: '1000', fromUnit: 'dyn', toUnit: 'N', result: '0.01 N' },
    { value: '1', fromUnit: 'kN', toUnit: 'lbf', result: '224.8 lbf' },
    { value: '1', fromUnit: 'kip', toUnit: 'N', result: '4,448 N' },
  ];

  const handleQuickExample = (example: any) => {
    setFromValue(example.value);
    setFromUnit(example.fromUnit);
    setToUnit(example.toUnit);
    convertForce();
  };

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Main Converter */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                <ForceIcon className="h-5 w-5" />
                Force Converter
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Convert force measurements between different units with high precision
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Force Value</span>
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
                  {forceUnits.map((unit) => (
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
                  {forceUnits.map((unit) => (
                    <option key={unit.symbol} value={unit.symbol}>
                      {unit.symbol} - {unit.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            
            <button
              onClick={convertForce}
              className="btn btn-primary w-full"
            >
              Convert Force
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
                <h3 className="card-title text-base">Force Comparisons</h3>
                <p className="text-sm text-base-content/70">Common force levels in different units</p>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={forceComparisons}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="source" />
                      <YAxis />
                      <Tooltip formatter={(value) => [value, 'Force']} />
                      <Bar dataKey="N" fill="#3b82f6" name="N" />
                      <Bar dataKey="lbf" fill="#10b981" name="lbf" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Force Trends</h3>
                <p className="text-sm text-base-content/70">How force units relate to each other</p>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={forceTrends}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="N" />
                      <YAxis />
                      <Tooltip formatter={(value) => [value, 'Force']} />
                      <Line type="monotone" dataKey="lbf" stroke="#10b981" strokeWidth={2} name="lbf" />
                      <Line type="monotone" dataKey="kgf" stroke="#f59e0b" strokeWidth={2} name="kgf" />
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
            Force Units Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3">Common Units:</h4>
              <div className="space-y-2 text-sm">
                <div><strong>N (Newtons):</strong> SI unit, used in physics and engineering</div>
                <div><strong>lbf (Pound-force):</strong> Used in US engineering and automotive</div>
                <div><strong>kgf (Kilogram-force):</strong> Used in some engineering applications</div>
                <div><strong>dyn (Dynes):</strong> CGS unit, used in some scientific applications</div>
                <div><strong>kN (Kilonewtons):</strong> Used for large forces in engineering</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Conversion Factors:</h4>
              <div className="space-y-1 text-sm text-base-content/70">
                <div>• 1 N = 0.225 lbf</div>
                <div>• 1 lbf = 4.448 N</div>
                <div>• 1 kgf = 9.807 N</div>
                <div>• 1 dyn = 0.00001 N</div>
                <div>• 1 kN = 1,000 N</div>
              </div>
            </div>
          </div>
          <div className="bg-base-200 p-4 rounded-lg mt-4">
            <h4 className="font-semibold mb-2">Tips:</h4>
            <ul className="space-y-1 text-sm text-base-content/70">
              <li>• Use N for scientific and engineering calculations</li>
              <li>• lbf is common in US automotive and industrial applications</li>
              <li>• kN is used for large forces like structural loads</li>
              <li>• kgf is sometimes used in mechanical engineering</li>
              <li>• The tool automatically handles all conversion factors with high precision</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
} 