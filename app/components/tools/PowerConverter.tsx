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
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Main Converter */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                <PowerIcon className="h-5 w-5" />
                Power Converter
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Convert power measurements between different units with high precision
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Power Value</span>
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
                  {powerUnits.map((unit) => (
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
              className="btn btn-primary w-full"
            >
              Convert Power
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
                <h3 className="card-title text-base">Power Comparisons</h3>
                <p className="text-sm text-base-content/70">Common power levels in different units</p>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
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
            </div>

            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Power Trends</h3>
                <p className="text-sm text-base-content/70">How power units relate to each other</p>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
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
            Power Units Information
          </h3>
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
              <div className="space-y-1 text-sm text-base-content/70">
                <div>• 1 kW = 1,000 W</div>
                <div>• 1 hp = 745.7 W</div>
                <div>• 1 BTU/h = 0.293 W</div>
                <div>• 1 MW = 1,000,000 W</div>
                <div>• 1 PS = 735.5 W</div>
              </div>
            </div>
          </div>
          <div className="bg-base-200 p-4 rounded-lg mt-4">
            <h4 className="font-semibold mb-2">Tips:</h4>
            <ul className="space-y-1 text-sm text-base-content/70">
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