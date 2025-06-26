'use client';

import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Calculator, History, Info, Zap, RotateCw } from 'lucide-react';

interface AngleUnit {
  name: string;
  symbol: string;
  toRad: number; // Conversion factor to Radians
}

interface ConversionHistory {
  id: string;
  fromValue: number;
  fromUnit: string;
  toUnit: string;
  result: number;
  timestamp: Date;
}

const angleUnits: AngleUnit[] = [
  { name: 'Degrees', symbol: '°', toRad: Math.PI / 180 },
  { name: 'Radians', symbol: 'rad', toRad: 1 },
  { name: 'Gradians', symbol: 'grad', toRad: Math.PI / 200 },
  { name: 'Arcminutes', symbol: 'arcmin', toRad: Math.PI / (180 * 60) },
  { name: 'Arcseconds', symbol: 'arcsec', toRad: Math.PI / (180 * 3600) },
  { name: 'Revolutions', symbol: 'rev', toRad: 2 * Math.PI },
  { name: 'Turns', symbol: 'turn', toRad: 2 * Math.PI },
  { name: 'Quadrants', symbol: 'quad', toRad: Math.PI / 2 },
  { name: 'Sextants', symbol: 'sextant', toRad: Math.PI / 3 },
  { name: 'Octants', symbol: 'octant', toRad: Math.PI / 4 },
];

const AngleConverter: React.FC = () => {
  const [fromValue, setFromValue] = useState('');
  const [fromUnit, setFromUnit] = useState('°');
  const [toUnit, setToUnit] = useState('rad');
  const [result, setResult] = useState<number | null>(null);
  const [history, setHistory] = useState<ConversionHistory[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);

  // Sample data for charts
  const angleComparisons = [
    { source: 'Right Angle', deg: 90, rad: 1.571, grad: 100 },
    { source: 'Straight Angle', deg: 180, rad: 3.142, grad: 200 },
    { source: 'Full Circle', deg: 360, rad: 6.283, grad: 400 },
    { source: 'Acute Angle', deg: 45, rad: 0.785, grad: 50 },
    { source: 'Obtuse Angle', deg: 135, rad: 2.356, grad: 150 },
  ];

  const angleTrends = [
    { deg: 0, rad: 0, grad: 0 },
    { deg: 45, rad: 0.785, grad: 50 },
    { deg: 90, rad: 1.571, grad: 100 },
    { deg: 135, rad: 2.356, grad: 150 },
    { deg: 180, rad: 3.142, grad: 200 },
    { deg: 225, rad: 3.927, grad: 250 },
    { deg: 270, rad: 4.712, grad: 300 },
    { deg: 315, rad: 5.498, grad: 350 },
    { deg: 360, rad: 6.283, grad: 400 },
  ];

  useEffect(() => {
    const savedHistory = localStorage.getItem('angleConverterHistory');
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
    localStorage.setItem('angleConverterHistory', JSON.stringify(updatedHistory));
  };

  const convertAngle = () => {
    const value = parseFloat(fromValue);
    if (isNaN(value)) return;

    const fromUnitData = angleUnits.find(unit => unit.symbol === fromUnit);
    const toUnitData = angleUnits.find(unit => unit.symbol === toUnit);

    if (!fromUnitData || !toUnitData) return;

    // Convert to Radians first, then to target unit
    const radValue = value * fromUnitData.toRad;
    const convertedValue = radValue / toUnitData.toRad;

    setResult(convertedValue);
    saveToHistory(value, fromUnit, toUnit, convertedValue);
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('angleConverterHistory');
  };

  const quickExamples = [
    { value: '90', fromUnit: '°', toUnit: 'rad', result: '1.571 rad' },
    { value: '180', fromUnit: '°', toUnit: 'grad', result: '200 grad' },
    { value: '1', fromUnit: 'rad', toUnit: '°', result: '57.30°' },
    { value: '1', fromUnit: 'rev', toUnit: '°', result: '360°' },
    { value: '60', fromUnit: 'arcmin', toUnit: '°', result: '1°' },
    { value: '3600', fromUnit: 'arcsec', toUnit: '°', result: '1°' },
  ];

  const handleQuickExample = (example: any) => {
    setFromValue(example.value);
    setFromUnit(example.fromUnit);
    setToUnit(example.toUnit);
    convertAngle();
  };

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Main Converter */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                <RotateCw className="h-5 w-5" />
                Angle Converter
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Convert angle measurements between different units with high precision
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Angle Value</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g., 90"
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
                  {angleUnits.map((unit) => (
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
                  {angleUnits.map((unit) => (
                    <option key={unit.symbol} value={unit.symbol}>
                      {unit.symbol} - {unit.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            
            <button
              onClick={convertAngle}
              className="btn btn-primary w-full"
            >
              Convert Angle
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
                <h3 className="card-title text-base">Angle Comparisons</h3>
                <p className="text-sm text-base-content/70">Common angle levels in different units</p>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={angleComparisons}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="source" />
                      <YAxis />
                      <Tooltip formatter={(value) => [value, 'Angle']} />
                      <Bar dataKey="deg" fill="#3b82f6" name="°" />
                      <Bar dataKey="rad" fill="#10b981" name="rad" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Angle Trends</h3>
                <p className="text-sm text-base-content/70">How angle units relate to each other</p>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={angleTrends}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="deg" />
                      <YAxis />
                      <Tooltip formatter={(value) => [value, 'Angle']} />
                      <Line type="monotone" dataKey="rad" stroke="#10b981" strokeWidth={2} name="rad" />
                      <Line type="monotone" dataKey="grad" stroke="#f59e0b" strokeWidth={2} name="grad" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Conversion History */}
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

      {/* Unit Information */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">
            <Info className="h-5 w-5" />
            Angle Units Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3">Common Units:</h4>
              <div className="space-y-2 text-sm">
                <div><strong>° (Degrees):</strong> Most common unit, used in everyday measurements</div>
                <div><strong>rad (Radians):</strong> SI unit, used in mathematics and physics</div>
                <div><strong>grad (Gradians):</strong> Used in some engineering applications</div>
                <div><strong>arcmin (Arcminutes):</strong> Used for precise astronomical measurements</div>
                <div><strong>arcsec (Arcseconds):</strong> Used for very precise measurements</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Conversion Factors:</h4>
              <div className="space-y-1 text-sm text-base-content/70">
                <div>• 1° = π/180 rad ≈ 0.0175 rad</div>
                <div>• 1 rad = 180°/π ≈ 57.30°</div>
                <div>• 1 grad = 0.9°</div>
                <div>• 1 arcmin = 1/60°</div>
                <div>• 1 arcsec = 1/3600°</div>
              </div>
            </div>
          </div>
          <div className="bg-base-200 p-4 rounded-lg mt-4">
            <h4 className="font-semibold mb-2">Tips:</h4>
            <ul className="space-y-1 text-sm text-base-content/70">
              <li>• Use degrees for most everyday measurements and navigation</li>
              <li>• Radians are preferred in mathematics, physics, and programming</li>
              <li>• Gradians are used in some surveying and engineering applications</li>
              <li>• Arcminutes and arcseconds are used in astronomy and precision work</li>
              <li>• The tool automatically handles all conversion factors with high precision</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AngleConverter; 