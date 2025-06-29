'use client';

import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Calculator, History, Info, Zap, Gauge } from 'lucide-react';

interface SpeedUnit {
  name: string;
  symbol: string;
  toMps: number; // Conversion factor to meters per second
}

interface ConversionHistory {
  id: string;
  fromValue: number;
  fromUnit: string;
  toUnit: string;
  result: number;
  timestamp: Date;
}

const speedUnits: SpeedUnit[] = [
  { name: 'Meters per second', symbol: 'm/s', toMps: 1 },
  { name: 'Kilometers per hour', symbol: 'km/h', toMps: 1/3.6 },
  { name: 'Miles per hour', symbol: 'mph', toMps: 0.44704 },
  { name: 'Knots', symbol: 'knots', toMps: 0.514444 },
  { name: 'Feet per second', symbol: 'ft/s', toMps: 0.3048 },
  { name: 'Kilometers per second', symbol: 'km/s', toMps: 1000 },
  { name: 'Miles per second', symbol: 'mi/s', toMps: 1609.344 },
  { name: 'Mach (at sea level)', symbol: 'Mach', toMps: 340.29 },
];

export default function SpeedConverter() {
  const [fromValue, setFromValue] = useState('');
  const [fromUnit, setFromUnit] = useState('km/h');
  const [toUnit, setToUnit] = useState('mph');
  const [result, setResult] = useState<number | null>(null);
  const [history, setHistory] = useState<ConversionHistory[]>([]);

  // Sample data for charts
  const speedComparisons = [
    { unit: 'Walking', kmh: 5, mph: 3.1, mps: 1.4 },
    { unit: 'Cycling', kmh: 25, mph: 15.5, mps: 6.9 },
    { unit: 'City Driving', kmh: 50, mph: 31.1, mps: 13.9 },
    { unit: 'Highway', kmh: 120, mph: 74.6, mps: 33.3 },
    { unit: 'Commercial Jet', kmh: 800, mph: 497.1, mps: 222.2 },
    { unit: 'Speed of Sound', kmh: 1235, mph: 767.3, mps: 343.1 },
  ];

  const conversionTrends = [
    { kmh: 10, mph: 6.21, mps: 2.78 },
    { kmh: 20, mph: 12.43, mps: 5.56 },
    { kmh: 30, mph: 18.64, mps: 8.33 },
    { kmh: 40, mph: 24.85, mps: 11.11 },
    { kmh: 50, mph: 31.07, mps: 13.89 },
    { kmh: 60, mph: 37.28, mps: 16.67 },
    { kmh: 70, mph: 43.5, mps: 19.44 },
    { kmh: 80, mph: 49.71, mps: 22.22 },
    { kmh: 90, mph: 55.92, mps: 25 },
    { kmh: 100, mph: 62.14, mps: 27.78 },
  ];

  useEffect(() => {
    const savedHistory = localStorage.getItem('speedConverterHistory');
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
    localStorage.setItem('speedConverterHistory', JSON.stringify(updatedHistory));
  };

  const convertSpeed = () => {
    const value = parseFloat(fromValue);
    if (isNaN(value)) return;

    const fromUnitData = speedUnits.find(unit => unit.symbol === fromUnit);
    const toUnitData = speedUnits.find(unit => unit.symbol === toUnit);

    if (!fromUnitData || !toUnitData) return;

    // Convert to meters per second first, then to target unit
    const mpsValue = value * fromUnitData.toMps;
    const convertedValue = mpsValue / toUnitData.toMps;

    setResult(convertedValue);
    saveToHistory(value, fromUnit, toUnit, convertedValue);
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('speedConverterHistory');
  };

  const quickExamples = [
    { value: '100', fromUnit: 'km/h', toUnit: 'mph', result: '62.14 mph' },
    { value: '60', fromUnit: 'mph', toUnit: 'km/h', result: '96.56 km/h' },
    { value: '10', fromUnit: 'm/s', toUnit: 'km/h', result: '36 km/h' },
    { value: '30', fromUnit: 'knots', toUnit: 'km/h', result: '55.56 km/h' },
    { value: '340', fromUnit: 'm/s', toUnit: 'Mach', result: '1 Mach' },
    { value: '1000', fromUnit: 'km/h', toUnit: 'm/s', result: '277.78 m/s' },
  ];

  const handleQuickExample = (example: any) => {
    setFromValue(example.value);
    setFromUnit(example.fromUnit);
    setToUnit(example.toUnit);
    convertSpeed();
  };

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Main Converter */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                <Gauge className="h-5 w-5" />
                Speed Converter
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Convert speed measurements between different units with high precision
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Speed Value</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g., 100"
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
                  {speedUnits.map((unit) => (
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
                  {speedUnits.map((unit) => (
                    <option key={unit.symbol} value={unit.symbol}>
                      {unit.symbol} - {unit.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            
            <button
              onClick={convertSpeed}
              className="btn btn-primary w-full"
            >
              Convert Speed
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
                <h3 className="card-title text-base">Speed Comparisons</h3>
                <p className="text-sm text-base-content/70">Common speeds in different units</p>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={speedComparisons}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="unit" />
                      <YAxis />
                      <Tooltip formatter={(value) => [value, 'Speed']} />
                      <Bar dataKey="kmh" fill="#3b82f6" name="km/h" />
                      <Bar dataKey="mph" fill="#10b981" name="mph" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Conversion Trends</h3>
                <p className="text-sm text-base-content/70">How speeds convert between km/h, mph, and m/s</p>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={conversionTrends}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="kmh" />
                      <YAxis />
                      <Tooltip formatter={(value) => [value, 'Speed']} />
                      <Line type="monotone" dataKey="mph" stroke="#10b981" strokeWidth={2} name="mph" />
                      <Line type="monotone" dataKey="mps" stroke="#f59e0b" strokeWidth={2} name="m/s" />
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
            Speed Units Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3">Common Units:</h4>
              <div className="space-y-2 text-sm">
                <div><strong>km/h (Kilometers per hour):</strong> Most common worldwide, used for road speeds</div>
                <div><strong>mph (Miles per hour):</strong> Used in US and UK for road speeds</div>
                <div><strong>m/s (Meters per second):</strong> Scientific and engineering applications</div>
                <div><strong>knots:</strong> Aviation and maritime navigation</div>
                <div><strong>ft/s (Feet per second):</strong> Some engineering applications</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Conversion Factors:</h4>
              <div className="space-y-1 text-sm text-base-content/70">
                <div>• 1 km/h = 0.621371 mph</div>
                <div>• 1 mph = 1.60934 km/h</div>
                <div>• 1 m/s = 3.6 km/h</div>
                <div>• 1 knot = 1.15078 mph</div>
                <div>• 1 Mach ≈ 340.29 m/s (at sea level)</div>
              </div>
            </div>
          </div>
          <div className="bg-base-200 p-4 rounded-lg mt-4">
            <h4 className="font-semibold mb-2">Tips:</h4>
            <ul className="space-y-1 text-sm text-base-content/70">
              <li>• Use km/h for most international speed measurements</li>
              <li>• Knots are essential for aviation and maritime applications</li>
              <li>• m/s is preferred for scientific and engineering calculations</li>
              <li>• The tool automatically handles all conversion factors with high precision</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
} 