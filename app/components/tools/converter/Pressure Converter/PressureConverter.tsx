'use client';

import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Calculator, History, Info, Zap, Gauge } from 'lucide-react';

interface PressureUnit {
  name: string;
  symbol: string;
  toPa: number; // Conversion factor to Pascals
}

interface ConversionHistory {
  id: string;
  fromValue: number;
  fromUnit: string;
  toUnit: string;
  result: number;
  timestamp: Date;
}

const pressureUnits: PressureUnit[] = [
  { name: 'Pascals', symbol: 'Pa', toPa: 1 },
  { name: 'Atmospheres', symbol: 'atm', toPa: 101325 },
  { name: 'Pounds per square inch', symbol: 'psi', toPa: 6894.76 },
  { name: 'Bars', symbol: 'bar', toPa: 100000 },
  { name: 'Torr', symbol: 'Torr', toPa: 133.322 },
  { name: 'Millimeters of mercury', symbol: 'mmHg', toPa: 133.322 },
  { name: 'Kilopascals', symbol: 'kPa', toPa: 1000 },
  { name: 'Megapascals', symbol: 'MPa', toPa: 1000000 },
  { name: 'Inches of mercury', symbol: 'inHg', toPa: 3386.39 },
  { name: 'Kilograms per square centimeter', symbol: 'kg/cm²', toPa: 98066.5 },
];

export default function PressureConverter() {
  const [fromValue, setFromValue] = useState('');
  const [fromUnit, setFromUnit] = useState('bar');
  const [toUnit, setToUnit] = useState('psi');
  const [result, setResult] = useState<number | null>(null);
  const [history, setHistory] = useState<ConversionHistory[]>([]);

  // Sample data for charts
  const pressureComparisons = [
    { source: 'Atmospheric', bar: 1, psi: 14.5, pa: 100000 },
    { source: 'Tire Pressure', bar: 2.1, psi: 30.5, pa: 210000 },
    { source: 'Scuba Tank', bar: 200, psi: 2900, pa: 20000000 },
    { source: 'Hydraulic System', bar: 350, psi: 5076, pa: 35000000 },
    { source: 'Industrial', bar: 700, psi: 10152, pa: 70000000 },
  ];

  const pressureTrends = [
    { bar: 1, psi: 14.5, atm: 0.987 },
    { bar: 2, psi: 29.0, atm: 1.974 },
    { bar: 5, psi: 72.5, atm: 4.935 },
    { bar: 10, psi: 145.0, atm: 9.870 },
    { bar: 20, psi: 290.0, atm: 19.740 },
    { bar: 50, psi: 725.0, atm: 49.350 },
    { bar: 100, psi: 1450.0, atm: 98.700 },
  ];

  useEffect(() => {
    const savedHistory = localStorage.getItem('pressureConverterHistory');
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
    localStorage.setItem('pressureConverterHistory', JSON.stringify(updatedHistory));
  };

  const convertPressure = () => {
    const value = parseFloat(fromValue);
    if (isNaN(value)) return;

    const fromUnitData = pressureUnits.find(unit => unit.symbol === fromUnit);
    const toUnitData = pressureUnits.find(unit => unit.symbol === toUnit);

    if (!fromUnitData || !toUnitData) return;

    // Convert to Pascals first, then to target unit
    const paValue = value * fromUnitData.toPa;
    const convertedValue = paValue / toUnitData.toPa;

    setResult(convertedValue);
    saveToHistory(value, fromUnit, toUnit, convertedValue);
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('pressureConverterHistory');
  };

  const quickExamples = [
    { value: '1', fromUnit: 'bar', toUnit: 'psi', result: '14.5 psi' },
    { value: '30', fromUnit: 'psi', toUnit: 'bar', result: '2.07 bar' },
    { value: '1', fromUnit: 'atm', toUnit: 'Pa', result: '101,325 Pa' },
    { value: '760', fromUnit: 'mmHg', toUnit: 'atm', result: '1 atm' },
    { value: '100', fromUnit: 'kPa', toUnit: 'bar', result: '1 bar' },
    { value: '1', fromUnit: 'MPa', toUnit: 'bar', result: '10 bar' },
  ];

  const handleQuickExample = (example: any) => {
    setFromValue(example.value);
    setFromUnit(example.fromUnit);
    setToUnit(example.toUnit);
    convertPressure();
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
                Pressure Converter
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Convert pressure measurements between different units with high precision
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Pressure Value</span>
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
                  {pressureUnits.map((unit) => (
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
                  {pressureUnits.map((unit) => (
                    <option key={unit.symbol} value={unit.symbol}>
                      {unit.symbol} - {unit.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            
            <button
              onClick={convertPressure}
              className="btn btn-primary w-full"
            >
              Convert Pressure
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
                <h3 className="card-title text-base">Pressure Comparisons</h3>
                <p className="text-sm text-base-content/70">Common pressure levels in different units</p>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={pressureComparisons}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="source" />
                      <YAxis />
                      <Tooltip formatter={(value) => [value, 'Pressure']} />
                      <Bar dataKey="bar" fill="#3b82f6" name="bar" />
                      <Bar dataKey="psi" fill="#10b981" name="psi" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Pressure Trends</h3>
                <p className="text-sm text-base-content/70">How pressure units relate to each other</p>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={pressureTrends}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="bar" />
                      <YAxis />
                      <Tooltip formatter={(value) => [value, 'Pressure']} />
                      <Line type="monotone" dataKey="psi" stroke="#10b981" strokeWidth={2} name="psi" />
                      <Line type="monotone" dataKey="atm" stroke="#f59e0b" strokeWidth={2} name="atm" />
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
            Pressure Units Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3">Common Units:</h4>
              <div className="space-y-2 text-sm">
                <div><strong>Pa (Pascals):</strong> SI unit, used in scientific applications</div>
                <div><strong>atm (Atmospheres):</strong> Standard atmospheric pressure</div>
                <div><strong>psi (PSI):</strong> Used in US engineering and automotive</div>
                <div><strong>bar:</strong> Common in European engineering</div>
                <div><strong>mmHg:</strong> Used in medical and weather applications</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Conversion Factors:</h4>
              <div className="space-y-1 text-sm text-base-content/70">
                <div>• 1 atm = 101,325 Pa</div>
                <div>• 1 bar = 100,000 Pa</div>
                <div>• 1 psi = 6,894.76 Pa</div>
                <div>• 1 mmHg = 133.322 Pa</div>
                <div>• 1 MPa = 1,000,000 Pa</div>
              </div>
            </div>
          </div>
          <div className="bg-base-200 p-4 rounded-lg mt-4">
            <h4 className="font-semibold mb-2">Tips:</h4>
            <ul className="space-y-1 text-sm text-base-content/70">
              <li>• Use Pa for scientific and engineering calculations</li>
              <li>• PSI is common in US automotive and industrial applications</li>
              <li>• Bar is widely used in European countries</li>
              <li>• mmHg is essential for medical and weather measurements</li>
              <li>• The tool automatically handles all conversion factors with high precision</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
} 