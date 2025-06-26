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
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Main Converter */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                <Battery className="h-5 w-5" />
                Energy Converter
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Convert energy measurements between different units with high precision
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Energy Value</span>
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
                  {energyUnits.map((unit) => (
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
              className="btn btn-primary w-full"
            >
              Convert Energy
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
                <h3 className="card-title text-base">Energy Comparisons</h3>
                <p className="text-sm text-base-content/70">Common energy levels in different units</p>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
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
            </div>

            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Energy Trends</h3>
                <p className="text-sm text-base-content/70">How energy units relate to each other</p>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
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
            Energy Units Information
          </h3>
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
              <div className="space-y-1 text-sm text-base-content/70">
                <div>• 1 kWh = 3,600,000 J</div>
                <div>• 1 cal = 4.184 J</div>
                <div>• 1 BTU = 1,055.06 J</div>
                <div>• 1 eV = 1.60218e-19 J</div>
                <div>• 1 therm = 105,505,585 J</div>
              </div>
            </div>
          </div>
          <div className="bg-base-200 p-4 rounded-lg mt-4">
            <h4 className="font-semibold mb-2">Tips:</h4>
            <ul className="space-y-1 text-sm text-base-content/70">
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