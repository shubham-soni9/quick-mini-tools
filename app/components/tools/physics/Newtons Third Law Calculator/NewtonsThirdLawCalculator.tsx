"use client";

import { useState, useMemo } from 'react';
import {
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from 'recharts';

// --- Type Definitions ---
type MassUnit = 'kg' | 'g' | 'lb';
type ForceUnit = 'N' | 'kN';

// --- Conversion Factors to SI units ---
const MASS_CONVERSIONS = { kg: 1, g: 0.001, lb: 0.453592 };
const FORCE_CONVERSIONS = { N: 1, kN: 1000 };

// --- Main Component ---
export default function NewtonsThirdLawCalculator() {
  // --- State Management ---
  // Inputs
  const [mass1, setMass1] = useState<number>(5);
  const [mass1Unit, setMass1Unit] = useState<MassUnit>('kg');
  const [mass2, setMass2] = useState<number>(20);
  const [mass2Unit, setMass2Unit] = useState<MassUnit>('kg');
  const [actionForce, setActionForce] = useState<number>(100);
  const [forceUnit, setForceUnit] = useState<ForceUnit>('N');

  // Outputs
  const [results, setResults] = useState({
    reactionForce: 0,
    acceleration1: 0,
    acceleration2: 0,
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'comparison' | 'relation'>('comparison');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculate = () => {
    // 1. Convert inputs to SI units (kg, N)
    const m1_kg = mass1 * MASS_CONVERSIONS[mass1Unit];
    const m2_kg = mass2 * MASS_CONVERSIONS[mass2Unit];
    const f_N = actionForce * FORCE_CONVERSIONS[forceUnit];
    
    // Validate inputs
    if (m1_kg <= 0 || m2_kg <= 0 || f_N < 0) {
      setIsCalculated(false);
      return;
    }

    // 2. Apply Newton's Third Law
    const reactionF = f_N; // Magnitude is the same

    // 3. Apply Newton's Second Law (a = F/m) to find consequences
    const accel1 = f_N / m1_kg;
    const accel2 = f_N / m2_kg;

    setResults({
      reactionForce: reactionF,
      acceleration1: accel1,
      acceleration2: accel2,
    });
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const comparisonChartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Body 1', force: actionForce * FORCE_CONVERSIONS[forceUnit], acceleration: results.acceleration1 },
      { name: 'Body 2', force: results.reactionForce, acceleration: results.acceleration2 },
    ];
  }, [isCalculated, results, actionForce, forceUnit]);
  
  const relationChartData = useMemo(() => {
    if (!isCalculated) return [];
    const data = [];
    const points = 100;
    const forceInN = actionForce * FORCE_CONVERSIONS[forceUnit];
    const maxMass = (mass1 > mass2 ? mass1 * MASS_CONVERSIONS[mass1Unit] : mass2 * MASS_CONVERSIONS[mass2Unit]) * 1.5;
    if (maxMass <= 0) return [];
    const interval = maxMass / points;
    
    for (let i = 1; i <= points; i++) {
        const m = i * interval;
        const a = forceInN / m;
        data.push({ mass: parseFloat(m.toFixed(2)), acceleration: parseFloat(a.toFixed(2)) });
    }
    return data;
  }, [isCalculated, actionForce, forceUnit, mass1, mass1Unit, mass2, mass2Unit]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setMass1(5); setMass1Unit('kg');
    setMass2(20); setMass2Unit('kg');
    setActionForce(100); setForceUnit('N');
    setResults({ reactionForce: 0, acceleration1: 0, acceleration2: 0 });
    setIsCalculated(false);
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Interaction Parameters</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Mass of Body 1 (m₁)</span></label>
              <div className="flex gap-2">
                <input type="number" value={mass1} onChange={(e) => setMass1(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={mass1Unit} onChange={(e) => setMass1Unit(e.target.value as MassUnit)} className="select select-bordered"><option value="kg">kg</option><option value="g">g</option><option value="lb">lb</option></select>
              </div>
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Mass of Body 2 (m₂)</span></label>
              <div className="flex gap-2">
                <input type="number" value={mass2} onChange={(e) => setMass2(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={mass2Unit} onChange={(e) => setMass2Unit(e.target.value as MassUnit)} className="select select-bordered"><option value="kg">kg</option><option value="g">g</option><option value="lb">lb</option></select>
              </div>
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Interaction Force (F)</span></label>
              <div className="flex gap-2">
                <input type="number" value={actionForce} onChange={(e) => setActionForce(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={forceUnit} onChange={(e) => setForceUnit(e.target.value as ForceUnit)} className="select select-bordered"><option value="N">N</option><option value="kN">kN</option></select>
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
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                    About this tool
                </button>
              </div>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>This tool demonstrates Newton's Third Law of Motion, which states that for every action, there is an equal and opposite reaction. [1, 2] When two objects interact, the force exerted by the first object on the second is equal in magnitude and opposite in direction to the force exerted by the second on the first. [3]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Action-Reaction Pair:</strong> The forces are always equal, but the resulting accelerations depend on the mass of each object (from F=ma). [4]</li>
                            <li><strong>Consequences:</strong> A small object will experience a much greater acceleration than a large object when the same force is applied to both. This is why a person on roller skates moves backward when pushing against a wall. [5]</li>
                        </ul>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">F<sub>12</sub> = -F<sub>21</sub></p>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">a = F/m</p>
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
                <h3 className="card-title text-base">Consequences of the Interaction</h3>
                <p className="text-sm text-base-content/70">While the forces are equal ({results.reactionForce.toFixed(1)} N), the accelerations differ due to mass.</p>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Acceleration of Body 1:</span>
                    <span className="font-semibold text-lg">{results.acceleration1.toFixed(3)} m/s²</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Acceleration of Body 2:</span>
                    <span className="font-semibold text-lg">{results.acceleration2.toFixed(3)} m/s²</span>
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
                    <a className={`tab ${activeChart === 'comparison' ? 'tab-active' : ''}`} onClick={() => setActiveChart('comparison')}>Interaction Comparison</a> 
                    <a className={`tab ${activeChart === 'relation' ? 'tab-active' : ''}`} onClick={() => setActiveChart('relation')}>Acceleration vs. Mass</a>
                  </div>
                
                <div className="h-72 mt-4">
                    {activeChart === 'comparison' && (
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={comparisonChartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                               <CartesianGrid strokeDasharray="3 3" />
                               <XAxis dataKey="name" />
                               <YAxis yAxisId="left" orientation="left" stroke="#8884d8" label={{ value: 'Force (N)', angle: -90, position: 'insideLeft' }} />
                               <YAxis yAxisId="right" orientation="right" stroke="#82ca9d" label={{ value: 'Acceleration (m/s²)', angle: -90, position: 'insideRight' }}/>
                               <Tooltip formatter={(value:number, name) => [`${value.toFixed(2)} ${name === 'force' ? 'N' : 'm/s²'}`]}/>
                               <Legend verticalAlign="top"/>
                               <Bar yAxisId="left" dataKey="force" name="force" fill="#8884d8" />
                               <Bar yAxisId="right" dataKey="acceleration" name="acceleration" fill="#82ca9d" />
                            </BarChart>
                        </ResponsiveContainer>
                    )}
                   {activeChart === 'relation' && (
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={relationChartData} margin={{ top: 5, right: 30, left: 10, bottom: 20 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis 
                                    type="number"
                                    dataKey="mass"
                                    name="Mass"
                                    unit=" kg"
                                    domain={['dataMin', 'dataMax']}
                                    label={{ value: "Mass (kg)", position: 'insideBottom', offset: -10 }}/>
                                <YAxis 
                                    name="Acceleration"
                                    unit=" m/s²"
                                    label={{ value: "Acceleration (m/s²)", angle: -90, position: 'insideLeft' }}
                                    domain={['dataMin', 'dataMax']}
                                />
                                <Tooltip formatter={(value: number) => [value.toLocaleString(), 'Acceleration']} />
                                <Legend verticalAlign="top" payload={[{value: `For a constant force of ${actionForce} ${forceUnit}`, type:'line', color: '#ff7300'}]}/>
                                <Area 
                                    type="monotone" 
                                    dataKey="acceleration"
                                    name="Acceleration"
                                    stroke="#ff7300"
                                    fill="#ff7300"
                                    fillOpacity={0.3}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                   )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}