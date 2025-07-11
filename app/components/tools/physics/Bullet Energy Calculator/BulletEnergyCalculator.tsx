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

// Conversion Factors
const GRAINS_TO_KG = 0.00006479891;
const GRAMS_TO_KG = 0.001;
const FPS_TO_MPS = 0.3048;
const JOULES_TO_FT_LBS = 0.73756;

type WeightUnit = 'grains' | 'grams';
type VelocityUnit = 'fps' | 'mps';

// Main Component for the Bullet Energy Calculator
export default function BulletEnergyCalculator() {
  // --- State Management ---
  // Inputs
  const [bulletWeight, setBulletWeight] = useState<number>(180);
  const [weightUnit, setWeightUnit] = useState<WeightUnit>('grains');
  const [bulletVelocity, setBulletVelocity] = useState<number>(2600);
  const [velocityUnit, setVelocityUnit] = useState<VelocityUnit>('fps');

  // Outputs
  const [results, setResults] = useState({
    energyJoules: 0,
    energyFtLbs: 0,
    momentum: 0,
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateEnergy = () => {
    // 1. Convert inputs to standard SI units (kg and m/s)
    const massInKg = weightUnit === 'grains' ? bulletWeight * GRAINS_TO_KG : bulletWeight * GRAMS_TO_KG;
    const velocityInMps = velocityUnit === 'fps' ? bulletVelocity * FPS_TO_MPS : bulletVelocity;
    
    // Validate inputs
    if (bulletWeight <= 0 || bulletVelocity <= 0) {
      setIsCalculated(false);
      return;
    }

    // 2. Calculate Kinetic Energy (KE = 0.5 * m * v^2)
    const energyInJoules = 0.5 * massInKg * Math.pow(velocityInMps, 2);
    
    // 3. Calculate Momentum (p = m * v)
    const momentumKgMps = massInKg * velocityInMps;

    // 4. Convert energy to foot-pounds for display
    const energyInFtLbs = energyInJoules * JOULES_TO_FT_LBS;

    setResults({
      energyJoules: energyInJoules,
      energyFtLbs: energyInFtLbs,
      momentum: momentumKgMps,
    });
    setIsCalculated(true);
  };

  // --- Data for Chart (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    
    // Data in Foot-Pounds (ft-lbs) for common comparison
    const data = [
      { name: 'Your Bullet', value: parseFloat(results.energyFtLbs.toFixed(1)) },
      { name: '.22 LR', value: 130 },
      { name: '9mm', value: 360 },
      { name: '5.56 NATO', value: 1300 },
      { name: '.308 Win', value: 2600 },
      { name: '.338 Lapua', value: 4800 },
      { name: '.50 BMG', value: 13000 },
    ];

    return data.sort((a,b) => a.value - b.value);

  }, [isCalculated, results.energyFtLbs]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setBulletWeight(180);
    setWeightUnit('grains');
    setBulletVelocity(2600);
    setVelocityUnit('fps');
    setResults({ energyJoules: 0, energyFtLbs: 0, momentum: 0 });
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
              <label className="label"><span className="label-text font-medium">Bullet Weight</span></label>
              <div className="flex gap-2">
                <input type="number" value={bulletWeight} onChange={(e) => setBulletWeight(Number(e.target.value))} className="input input-bordered flex-1" placeholder="e.g., 180"/>
                <select value={weightUnit} onChange={(e) => setWeightUnit(e.target.value as WeightUnit)} className="select select-bordered">
                  <option value="grains">Grains (gr)</option>
                  <option value="grams">Grams (g)</option>
                </select>
              </div>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Bullet Velocity (at muzzle)</span></label>
              <div className="flex gap-2">
                <input type="number" value={bulletVelocity} onChange={(e) => setBulletVelocity(Number(e.target.value))} className="input input-bordered flex-1" placeholder="e.g., 2600"/>
                <select value={velocityUnit} onChange={(e) => setVelocityUnit(e.target.value as VelocityUnit)} className="select select-bordered">
                  <option value="fps">Feet/sec (fps)</option>
                  <option value="mps">Meters/sec (m/s)</option>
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
                        <p>This calculator determines a bullet's kinetic energy, a key indicator of its destructive potential or "stopping power." [1, 2] It is the energy the bullet possesses due to its motion. [2]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Kinetic Energy:</strong> Proportional to the bullet's mass and the square of its velocity. This means velocity has a much greater impact on energy than weight. [3, 4]</li>
                            <li><strong>Momentum:</strong> A measure of mass in motion (mass × velocity). It relates to the bullet's ability to penetrate a target. [5]</li>
                            <li><strong>Units:</strong> Energy is typically measured in Joules (J) or foot-pounds (ft-lbs). [2]</li>
                        </ul>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">KE = ½mv²</p>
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
              <button onClick={calculateEnergy} className="btn btn-primary w-full btn-lg">
                 Calculate Energy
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
                    <span className="text-base-content/70">Energy (Foot-Pounds):</span>
                    <span className="font-bold text-primary">{results.energyFtLbs.toLocaleString(undefined, { maximumFractionDigits: 1 })} ft-lbs</span>
                  </div>
                   <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Energy (Joules):</span>
                    <span className="font-semibold">{results.energyJoules.toLocaleString(undefined, { maximumFractionDigits: 1 })} J</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Momentum:</span>
                    <span className="font-semibold">{results.momentum.toFixed(2)} kg·m/s</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                 <h3 className="card-title text-base mb-2">Energy Comparison (ft-lbs)</h3>
                <div className="h-72 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                         <BarChart 
                            data={chartData} 
                            layout="vertical" 
                            margin={{ top: 5, right: 30, left: 10, bottom: 5 }}
                         >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis 
                                type="number" 
                                tickFormatter={(tick) => new Intl.NumberFormat('en-US', { notation: 'compact', compactDisplay: 'short' }).format(tick)}
                            />
                            <YAxis type="category" dataKey="name" width={80} />
                            <Tooltip formatter={(value: number) => [`${value.toLocaleString()} ft-lbs`]}/>
                            <Legend verticalAlign="top"/>
                            <Bar dataKey="value" name="Muzzle Energy (ft-lbs)">
                                {chartData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.name === 'Your Bullet' ? '#8884d8' : '#82ca9d'} />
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