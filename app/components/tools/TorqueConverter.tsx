'use client';

import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Calculator, History, Info, Zap, RotateCcw } from 'lucide-react';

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
  { name: 'Millinewton-meters', symbol: 'mN⋅m', toNm: 0.001 },
  { name: 'Micronewton-meters', symbol: 'μN⋅m', toNm: 0.000001 },
  { name: 'Ounce-force inches', symbol: 'ozf⋅in', toNm: 0.007062 },
];

export default function TorqueConverter() {
  const [fromValue, setFromValue] = useState('');
  const [fromUnit, setFromUnit] = useState('N⋅m');
  const [toUnit, setToUnit] = useState('ft-lb');
  const [result, setResult] = useState<number | null>(null);
  const [history, setHistory] = useState<ConversionHistory[]>([]);

  // Sample data for charts
  const torqueComparisons = [
    { source: 'Small Screw', Nm: 0.1, ft_lb: 0.074, in_lb: 0.885 },
    { source: 'Bicycle Pedal', Nm: 30, ft_lb: 22.1, in_lb: 265 },
    { source: 'Car Wheel Nut', Nm: 100, ft_lb: 73.8, in_lb: 885 },
    { source: 'Engine Crankshaft', Nm: 300, ft_lb: 221, in_lb: 2655 },
    { source: 'Industrial Motor', Nm: 1000, ft_lb: 738, in_lb: 8850 },
  ];

  const torqueTrends = [
    { Nm: 1, ft_lb: 0.738, in_lb: 8.85 },
    { Nm: 10, ft_lb: 7.38, in_lb: 88.5 },
    { Nm: 100, ft_lb: 73.8, in_lb: 885 },
    { Nm: 1000, ft_lb: 738, in_lb: 8850 },
    { Nm: 10000, ft_lb: 7380, in_lb: 88500 },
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
    { value: '1', fromUnit: 'N⋅m', toUnit: 'ft-lb', result: '0.738 ft-lb' },
    { value: '100', fromUnit: 'ft-lb', toUnit: 'N⋅m', result: '135.6 N⋅m' },
    { value: '1', fromUnit: 'kgf⋅m', toUnit: 'N⋅m', result: '9.81 N⋅m' },
    { value: '12', fromUnit: 'in-lb', toUnit: 'ft-lb', result: '1 ft-lb' },
    { value: '1', fromUnit: 'kN⋅m', toUnit: 'ft-lb', result: '738 ft-lb' },
    { value: '1', fromUnit: 'lbf⋅ft', toUnit: 'N⋅m', result: '1.36 N⋅m' },
  ];

  const handleQuickExample = (example: any) => {
    setFromValue(example.value);
    setFromUnit(example.fromUnit);
    setToUnit(example.toUnit);
    convertTorque();
  };

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Main Converter */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                <RotateCcw className="h-5 w-5" />
                Torque Converter
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Convert torque measurements between different units with high precision
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Torque Value</span>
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
                  {torqueUnits.map((unit) => (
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
              className="btn btn-primary w-full"
            >
              Convert Torque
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
                <h3 className="card-title text-base">Torque Comparisons</h3>
                <p className="text-sm text-base-content/70">Common torque levels in different units</p>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={torqueComparisons}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="source" />
                      <YAxis />
                      <Tooltip formatter={(value) => [value, 'Torque']} />
                      <Bar dataKey="Nm" fill="#3b82f6" name="N⋅m" />
                      <Bar dataKey="ft_lb" fill="#10b981" name="ft-lb" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Torque Trends</h3>
                <p className="text-sm text-base-content/70">How torque units relate to each other</p>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={torqueTrends}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="Nm" />
                      <YAxis />
                      <Tooltip formatter={(value) => [value, 'Torque']} />
                      <Line type="monotone" dataKey="ft_lb" stroke="#10b981" strokeWidth={2} name="ft-lb" />
                      <Line type="monotone" dataKey="in_lb" stroke="#f59e0b" strokeWidth={2} name="in-lb" />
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
            Torque Units Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3">Common Units:</h4>
              <div className="space-y-2 text-sm">
                <div><strong>N⋅m (Newton-meters):</strong> SI unit, used in engineering and physics</div>
                <div><strong>ft-lb (Foot-pounds):</strong> Used in US automotive and mechanical applications</div>
                <div><strong>in-lb (Inch-pounds):</strong> Used for smaller torque measurements</div>
                <div><strong>kgf⋅m (Kilogram-force meters):</strong> Used in some engineering applications</div>
                <div><strong>lbf⋅ft (Pound-force feet):</strong> Alternative to ft-lb in some contexts</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Conversion Factors:</h4>
              <div className="space-y-1 text-sm text-base-content/70">
                <div>• 1 ft-lb = 1.356 N⋅m</div>
                <div>• 1 in-lb = 0.113 N⋅m</div>
                <div>• 1 kgf⋅m = 9.807 N⋅m</div>
                <div>• 1 lbf⋅ft = 1.356 N⋅m</div>
                <div>• 12 in-lb = 1 ft-lb</div>
              </div>
            </div>
          </div>
          <div className="bg-base-200 p-4 rounded-lg mt-4">
            <h4 className="font-semibold mb-2">Tips:</h4>
            <ul className="space-y-1 text-sm text-base-content/70">
              <li>• Use N⋅m for scientific and engineering calculations</li>
              <li>• ft-lb is common in US automotive and mechanical applications</li>
              <li>• in-lb is used for smaller fasteners and precision work</li>
              <li>• kgf⋅m is sometimes used in mechanical engineering</li>
              <li>• The tool automatically handles all conversion factors with high precision</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
} 