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
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Main Converter */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                <Radio className="h-5 w-5" />
                Frequency Converter
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Convert frequency measurements between different units with high precision
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Frequency Value</span>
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
                  {frequencyUnits.map((unit) => (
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
              className="btn btn-primary w-full"
            >
              Convert Frequency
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
                <h3 className="card-title text-base">Frequency Comparisons</h3>
                <p className="text-sm text-base-content/70">Common frequency levels in different units</p>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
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
            </div>

            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Frequency Trends</h3>
                <p className="text-sm text-base-content/70">How frequency units relate to each other</p>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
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
            Frequency Units Information
          </h3>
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
              <div className="space-y-1 text-sm text-base-content/70">
                <div>• 1 kHz = 1,000 Hz</div>
                <div>• 1 MHz = 1,000,000 Hz</div>
                <div>• 1 GHz = 1,000,000,000 Hz</div>
                <div>• 1 rpm = 0.0167 Hz</div>
                <div>• 1 rad/s = 0.159 Hz</div>
              </div>
            </div>
          </div>
          <div className="bg-base-200 p-4 rounded-lg mt-4">
            <h4 className="font-semibold mb-2">Tips:</h4>
            <ul className="space-y-1 text-sm text-base-content/70">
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