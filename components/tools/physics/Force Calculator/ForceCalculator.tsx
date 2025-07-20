"use client";

import { useState, useMemo } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

// --- Type Definitions ---
type MassUnit = 'kg' | 'g' | 'lb';
type AccelerationUnit = 'mps2' | 'fps2';

// --- Conversion Factors to SI units ---
const MASS_CONVERSIONS = {
  kg: 1,
  g: 0.001,
  lb: 0.453592,
};
const ACCELERATION_CONVERSIONS = {
  mps2: 1, // meters per second squared
  fps2: 0.3048, // feet per second squared
};
const FORCE_CONVERSIONS = {
  kN: 0.001,
  lbf: 0.224809, // pound-force
};

// --- Main Component ---
export default function ForceCalculator() {
  // --- State Management ---
  // Inputs
  const [mass, setMass] = useState<number>(10);
  const [massUnit, setMassUnit] = useState<MassUnit>('kg');
  const [acceleration, setAcceleration] = useState<number>(5);
  const [accelerationUnit, setAccelerationUnit] = useState<AccelerationUnit>('mps2');

  // Outputs
  const [results, setResults] = useState({
    N: 0,
    kN: 0,
    lbf: 0,
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'force_vs_mass' | 'force_vs_accel'>('force_vs_mass');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateForce = () => {
    // 1. Convert inputs to SI units (kg and m/s²)
    const massInKg = mass * MASS_CONVERSIONS[massUnit];
    const accelerationInMps2 = acceleration * ACCELERATION_CONVERSIONS[accelerationUnit];

    // Validate inputs
    if (mass <= 0) {
      setIsCalculated(false);
      return;
    }

    // 2. Calculate Force in Newtons (F = ma)
    const forceInN = massInKg * accelerationInMps2;

    // 3. Convert Newtons to other result units
    const newResults = {
      N: forceInN,
      kN: forceInN * FORCE_CONVERSIONS.kN,
      lbf: forceInN * FORCE_CONVERSIONS.lbf,
    };

    setResults(newResults);
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    
    const data = [];
    const points = 100;
    const massInKg = mass * MASS_CONVERSIONS[massUnit];
    const accelerationInMps2 = acceleration * ACCELERATION_CONVERSIONS[accelerationUnit];

    if (activeChart === 'force_vs_mass') {
      const maxMass = massInKg * 1.5 > 1 ? massInKg * 1.5 : 20;
      const interval = maxMass / points;
      for (let i = 0; i <= points; i++) {
        const m = i * interval;
        const force = m * accelerationInMps2;
        data.push({ xValue: parseFloat(m.toFixed(2)), force: parseFloat(force.toFixed(2)) });
      }
    } else { // activeChart === 'force_vs_accel'
      const maxAccel = accelerationInMps2 * 1.5 > 1 ? accelerationInMps2 * 1.5 : 10;
      const interval = maxAccel / points;
      for (let i = 0; i <= points; i++) {
        const a = i * interval;
        const force = massInKg * a;
        data.push({ xValue: parseFloat(a.toFixed(2)), force: parseFloat(force.toFixed(2)) });
      }
    }
    return data;
  }, [isCalculated, mass, massUnit, acceleration, accelerationUnit, activeChart]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setMass(10);
    setMassUnit('kg');
    setAcceleration(5);
    setAccelerationUnit('mps2');
    setResults({ N: 0, kN: 0, lbf: 0 });
    setIsCalculated(false);
  };
  
  const getChartDetails = () => {
    if(activeChart === 'force_vs_mass') {
      return { xLabel: 'Mass (kg)', yLabel: 'Force (N)', name: 'Force vs. Mass' };
    }
    return { xLabel: 'Acceleration (m/s²)', yLabel: 'Force (N)', name: 'Force vs. Acceleration' };
  };

  const formatResult = (value: number) => {
    if (!isFinite(value)) return 'N/A';
    return value.toLocaleString(undefined, { maximumFractionDigits: 4 });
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
              <label className="label"><span className="label-text font-medium">Mass (m)</span></label>
              <div className="flex gap-2">
                <input type="number" value={mass} onChange={(e) => setMass(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={massUnit} onChange={(e) => setMassUnit(e.target.value as MassUnit)} className="select select-bordered">
                  <option value="kg">kg</option>
                  <option value="g">g</option>
                  <option value="lb">lb</option>
                </select>
              </div>
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Acceleration (a)</span></label>
              <div className="flex gap-2">
                <input type="number" value={acceleration} onChange={(e) => setAcceleration(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={accelerationUnit} onChange={(e) => setAccelerationUnit(e.target.value as AccelerationUnit)} className="select select-bordered">
                  <option value="mps2">m/s²</option>
                  <option value="fps2">ft/s²</option>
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
                        <p>This calculator is based on Newton's Second Law of Motion, a fundamental principle in classical mechanics that describes the relationship between an object's mass, its acceleration, and the force applied to it. [1, 2]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>The Law:</strong> The acceleration of an object is directly proportional to the net force acting upon it and inversely proportional to its mass. [3, 4]</li>
                            <li><strong>Force:</strong> An influence that can change the motion of an object. The SI unit of force is the Newton (N). [1, 5]</li>
                        </ul>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">F = m × a</p>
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
              <button onClick={calculateForce} className="btn btn-primary w-full btn-lg">
                 Calculate Force
              </button>
              {!isCalculated && <p className="text-sm text-base-content/60 text-center mt-2">Enter parameters and click Calculate</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Force Calculation Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Newtons (N):</span>
                    <span className="font-bold text-primary">{formatResult(results.N)} N</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Kilonewtons (kN):</span>
                    <span className="font-semibold">{formatResult(results.kN)} kN</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Pound-force (lbf):</span>
                    <span className="font-semibold">{formatResult(results.lbf)} lbf</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                 <div className="tabs tabs-boxed">
                    <a className={`tab ${activeChart === 'force_vs_mass' ? 'tab-active' : ''}`} onClick={() => setActiveChart('force_vs_mass')}>Force vs. Mass</a> 
                    <a className={`tab ${activeChart === 'force_vs_accel' ? 'tab-active' : ''}`} onClick={() => setActiveChart('force_vs_accel')}>Force vs. Acceleration</a>
                  </div>
                
                <div className="h-72 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                         <AreaChart data={chartData} margin={{ top: 5, right: 30, left: 10, bottom: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis 
                                type="number"
                                dataKey="xValue"
                                name={getChartDetails().xLabel.split(' ')[0]}
                                label={{ value: getChartDetails().xLabel, position: 'insideBottom', offset: -10 }}
                                domain={['dataMin', 'dataMax']}
                            />
                            <YAxis 
                                name="Force"
                                unit=" N"
                                tickFormatter={(value) => new Intl.NumberFormat('en-US', { notation: 'compact', compactDisplay: 'short' }).format(value)}
                                label={{ value: getChartDetails().yLabel, angle: -90, position: 'insideLeft' }}
                            />
                            <Tooltip formatter={(value: number) => [`${value.toLocaleString()} N`]} />
                            <Legend verticalAlign="top"/>
                            <Area 
                                type="monotone" 
                                dataKey="force"
                                name={getChartDetails().name}
                                stroke="#82ca9d"
                                fill="#82ca9d"
                                fillOpacity={0.3}
                            />
                        </AreaChart>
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