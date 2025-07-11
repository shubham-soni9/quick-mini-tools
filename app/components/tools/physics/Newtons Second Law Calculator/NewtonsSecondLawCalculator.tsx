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
type CalculationMode = 'force' | 'mass' | 'acceleration';
type ForceUnit = 'N' | 'kN' | 'lbf';
type MassUnit = 'kg' | 'g' | 'lb';
type AccelerationUnit = 'mps2' | 'fps2';

// --- Conversion Factors to SI units ---
const FORCE_CONVERSIONS = { N: 1, kN: 1000, lbf: 4.44822 };
const MASS_CONVERSIONS = { kg: 1, g: 0.001, lb: 0.453592 };
const ACCELERATION_CONVERSIONS = { mps2: 1, fps2: 0.3048 };

// --- Main Component ---
export default function NewtonsSecondLawCalculator() {
  // --- State Management ---
  // Inputs & Calculation Mode
  const [mode, setMode] = useState<CalculationMode>('force');
  const [force, setForce] = useState<number>(100);
  const [forceUnit, setForceUnit] = useState<ForceUnit>('N');
  const [mass, setMass] = useState<number>(20);
  const [massUnit, setMassUnit] = useState<MassUnit>('kg');
  const [acceleration, setAcceleration] = useState<number>(5);
  const [accelerationUnit, setAccelerationUnit] = useState<AccelerationUnit>('mps2');

  // Outputs
  const [results, setResults] = useState({ calculatedValue: 0 });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'force_vs_mass' | 'force_vs_accel'>('force_vs_mass');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculate = () => {
    // Convert all inputs to base SI units for calculation
    const forceInN = force * FORCE_CONVERSIONS[forceUnit];
    const massInKg = mass * MASS_CONVERSIONS[massUnit];
    const accelerationInMps2 = acceleration * ACCELERATION_CONVERSIONS[accelerationUnit];
    
    let calcValue = 0;
    try {
        switch (mode) {
          case 'force':
            calcValue = massInKg * accelerationInMps2; // F = ma
            break;
          case 'mass':
            if (accelerationInMps2 === 0) throw new Error("Acceleration cannot be zero.");
            calcValue = forceInN / accelerationInMps2; // m = F/a
            break;
          case 'acceleration':
            if (massInKg === 0) throw new Error("Mass cannot be zero.");
            calcValue = forceInN / massInKg; // a = F/m
            break;
        }
        setResults({ calculatedValue: calcValue });
        setIsCalculated(true);
    } catch (e) {
        setIsCalculated(false);
        console.error(e);
    }
  };

  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    
    const data = [];
    const points = 100;
    const forceInN = mode === 'force' ? results.calculatedValue : force * FORCE_CONVERSIONS[forceUnit];
    const massInKg = mode === 'mass' ? results.calculatedValue : mass * MASS_CONVERSIONS[massUnit];
    const accelerationInMps2 = mode === 'acceleration' ? results.calculatedValue : acceleration * ACCELERATION_CONVERSIONS[accelerationUnit];

    if (activeChart === 'force_vs_mass') {
      const maxMass = massInKg * 1.5 > 1 ? massInKg * 1.5 : 20;
      const interval = maxMass / points;
      for (let i = 0; i <= points; i++) {
        const m = i * interval;
        const f = m * accelerationInMps2;
        data.push({ xValue: parseFloat(m.toFixed(2)), force: parseFloat(f.toFixed(2)) });
      }
    } else { // activeChart === 'force_vs_accel'
      const maxAccel = accelerationInMps2 * 1.5 > 1 ? accelerationInMps2 * 1.5 : 10;
      const interval = maxAccel / points;
      for (let i = 0; i <= points; i++) {
        const a = i * interval;
        const f = massInKg * a;
        data.push({ xValue: parseFloat(a.toFixed(2)), force: parseFloat(f.toFixed(2)) });
      }
    }
    return data;
  }, [isCalculated, results, force, forceUnit, mass, massUnit, acceleration, accelerationUnit, mode, activeChart]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setForce(100); setForceUnit('N');
    setMass(20); setMassUnit('kg');
    setAcceleration(5); setAccelerationUnit('mps2');
    setResults({ calculatedValue: 0 });
    setIsCalculated(false);
  };
  
  const getChartDetails = () => {
    if(activeChart === 'force_vs_mass') {
      return { xLabel: 'Mass (kg)', yLabel: 'Force (N)', name: 'Force vs. Mass' };
    }
    return { xLabel: 'Acceleration (m/s²)', yLabel: 'Force (N)', name: 'Force vs. Acceleration' };
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/f5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Parameters</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Calculate for</span></label>
              <select value={mode} onChange={(e) => setMode(e.target.value as CalculationMode)} className="select select-bordered">
                <option value="force">Force (F)</option>
                <option value="mass">Mass (m)</option>
                <option value="acceleration">Acceleration (a)</option>
              </select>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Force (F)</span></label>
              <div className="flex gap-2">
                <input type="number" value={force} onChange={(e) => setForce(Number(e.target.value))} disabled={mode === 'force'} className="input input-bordered flex-1" />
                <select value={forceUnit} onChange={(e) => setForceUnit(e.target.value as ForceUnit)} disabled={mode === 'force'} className="select select-bordered"><option value="N">N</option><option value="kN">kN</option><option value="lbf">lbf</option></select>
              </div>
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Mass (m)</span></label>
              <div className="flex gap-2">
                <input type="number" value={mass} onChange={(e) => setMass(Number(e.target.value))} disabled={mode === 'mass'} className="input input-bordered flex-1" />
                <select value={massUnit} onChange={(e) => setMassUnit(e.target.value as MassUnit)} disabled={mode === 'mass'} className="select select-bordered"><option value="kg">kg</option><option value="g">g</option><option value="lb">lb</option></select>
              </div>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Acceleration (a)</span></label>
              <div className="flex gap-2">
                <input type="number" value={acceleration} onChange={(e) => setAcceleration(Number(e.target.value))} disabled={mode === 'acceleration'} className="input input-bordered flex-1" />
                <select value={accelerationUnit} onChange={(e) => setAccelerationUnit(e.target.value as AccelerationUnit)} disabled={mode === 'acceleration'} className="select select-bordered"><option value="mps2">m/s²</option><option value="fps2">ft/s²</option></select>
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
                        <p>This calculator is built on Newton's Second Law of Motion, a cornerstone of classical physics. [1, 2] The law describes how the velocity of an object changes when it is subjected to a net external force. [1]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>The Law:</strong> The force acting on an object is equal to the product of its mass and acceleration. [3] This shows that force is directly proportional to both mass and acceleration. [4]</li>
                            <li><strong>Vector Quantities:</strong> Force and acceleration are vector quantities, meaning they have both magnitude and direction. The direction of the force vector is the same as the direction of the acceleration vector. [5]</li>
                        </ul>
                         <p className="font-mono text-xl text-center bg-base-200 p-2 rounded-md">F = ma</p>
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
              <button onClick={calculate} className="btn btn-primary w-full btn-lg">
                 Calculate
              </button>
              {!isCalculated && <p className="text-sm text-base-content/60 text-center mt-2">Enter parameters and click Calculate</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Result</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-2xl">
                    <span className="text-base-content/70 capitalize">{mode}:</span>
                    <span className="font-bold text-primary">
                      {results.calculatedValue.toLocaleString(undefined, { maximumFractionDigits: 4 })}
                      {mode === 'force' && " N"}
                      {mode === 'mass' && " kg"}
                      {mode === 'acceleration' && " m/s²"}
                    </span>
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
                                unit="N"
                                label={{ value: getChartDetails().yLabel, angle: -90, position: 'insideLeft' }}
                                tickFormatter={(value) => new Intl.NumberFormat('en-US', { notation: 'compact', compactDisplay: 'short' }).format(value)}
                            />
                            <Tooltip formatter={(value: number) => [`${value.toLocaleString()} N`]} />
                            <Legend verticalAlign="top"/>
                            <Area 
                                type="monotone" 
                                dataKey="force"
                                name={getChartDetails().name}
                                stroke="#8884d8"
                                fill="#8884d8"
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