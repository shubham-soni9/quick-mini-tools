"use client";

import { useState, useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell
} from 'recharts';

// Conversion factors
const WATT_TO_HP = 0.00134102;
const KG_TO_LB = 2.20462;
const HP_TO_WATT = 745.7;
const LB_TO_KG = 0.453592;

type PowerUnit = 'W' | 'kW' | 'hp';
type WeightUnit = 'kg' | 'lb';

// Main Component for the Power-to-Weight Ratio Calculator
export default function PowerToWeightRatioCalculator() {
  // --- State Management ---
  // Inputs
  const [power, setPower] = useState<number>(150);
  const [powerUnit, setPowerUnit] = useState<PowerUnit>('kW');
  const [weight, setWeight] = useState<number>(1200);
  const [weightUnit, setWeightUnit] = useState<WeightUnit>('kg');

  // Outputs
  const [results, setResults] = useState({
    wPerKg: 0,
    hpPerLb: 0,
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateRatio = () => {
    // 1. Convert all inputs to standard units (Watts and kg)
    let powerInWatts = 0;
    if (powerUnit === 'W') powerInWatts = power;
    else if (powerUnit === 'kW') powerInWatts = power * 1000;
    else if (powerUnit === 'hp') powerInWatts = power * HP_TO_WATT;

    let weightInKg = 0;
    if (weightUnit === 'kg') weightInKg = weight;
    else if (weightUnit === 'lb') weightInKg = weight * LB_TO_KG;

    // Validate inputs
    if (power <= 0 || weight <= 0) {
      setIsCalculated(false);
      return;
    }

    // 2. Calculate ratios
    const wPerKg = powerInWatts / weightInKg;
    const hp = powerInWatts * WATT_TO_HP;
    const lb = weightInKg * KG_TO_LB;
    const hpPerLb = hp / lb;

    setResults({
      wPerKg,
      hpPerLb,
    });
    setIsCalculated(true);
  };
  
  // --- Data for Chart (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    
    const data = [
      { name: 'Your Calculation', value: parseFloat(results.wPerKg.toFixed(2)) },
      { name: 'Family Car', value: 100 }, // e.g., ~130hp / 1300kg
      { name: 'Pro Cyclist (Sprint)', value: 20 }, // ~1400W / 70kg
      { name: 'Sports Car', value: 350 }, // e.g., ~500hp / 1500kg
      { name: 'Formula 1 Car', value: 1400 }, // ~1050hp / 798kg
    ];

    return data.sort((a,b) => a.value - b.value);

  }, [isCalculated, results.wPerKg]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setPower(150);
    setPowerUnit('kW');
    setWeight(1200);
    setWeightUnit('kg');
    setResults({ wPerKg: 0, hpPerLb: 0 });
    setIsCalculated(false);
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Input Parameters</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Power</span></label>
              <div className="flex gap-2">
                <input type="number" value={power} onChange={(e) => setPower(Number(e.target.value))} className="input input-bordered flex-1" placeholder="e.g., 150"/>
                <select value={powerUnit} onChange={(e) => setPowerUnit(e.target.value as PowerUnit)} className="select select-bordered">
                  <option value="W">Watts (W)</option>
                  <option value="kW">Kilowatts (kW)</option>
                  <option value="hp">Horsepower (hp)</option>
                </select>
              </div>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Weight (Mass)</span></label>
              <div className="flex gap-2">
                <input type="number" value={weight} onChange={(e) => setWeight(Number(e.target.value))} className="input input-bordered flex-1" placeholder="e.g., 1200"/>
                <select value={weightUnit} onChange={(e) => setWeightUnit(e.target.value as WeightUnit)} className="select select-bordered">
                  <option value="kg">Kilograms (kg)</option>
                  <option value="lb">Pounds (lb)</option>
                </select>
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="flex justify-end">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Clear All
                </button>
            </div>

            {/* About Section */}
            <div className="form-control">
              <div className="mb-2 mt-[-0.5rem]">
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start pl-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    About this tool
                </button>
              </div>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>The power-to-weight ratio is a measurement of an object&apos;s power divided by its mass. [1, 2] It is a common specification used to compare the performance of engines and vehicles, where a higher value indicates better performance. [1, 3]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>High Ratio:</strong> A higher power-to-weight ratio generally means greater acceleration. [2] This is why it&apos;s a critical metric for sports cars, aircraft, and competitive cyclists. [3]</li>
                            <li><strong>Units:</strong> The standard unit is watts per kilogram (W/kg), but other units like horsepower per pound (hp/lb) are also widely used. [4]</li>
                        </ul>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Ratio = Power / Weight</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Charts */}
        <div className="flex-1 flex flex-col gap-4">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateRatio} className="btn btn-primary w-full btn-lg">
                 Calculate
              </button>
              {!isCalculated && <p className="text-sm text-base-content/60 text-center mt-2">Enter parameters and click Calculate</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Ratio (W/kg):</span>
                    <span className="font-bold text-primary">{results.wPerKg.toFixed(3)} W/kg</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Ratio (hp/lb):</span>
                    <span className="font-semibold">{results.hpPerLb.toFixed(4)} hp/lb</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                 <h3 className="card-title text-base mb-2">Comparison (Watts per Kilogram)</h3>
                <div className="h-72 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                         <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis type="number" />
                            <YAxis type="category" dataKey="name" width={100} />
                            <Tooltip formatter={(value: number) => [`${value.toLocaleString()} W/kg`]}/>
                            <Legend />
                            <Bar dataKey="value" name="Power-to-Weight Ratio (W/kg)">
                                {chartData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.name === 'Your Calculation' ? '#8884d8' : '#82ca9d'} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}