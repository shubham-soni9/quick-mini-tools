"use client";

import { useState, useMemo } from 'react';
import {
  AreaChart,
  Area,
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

// --- Type Definitions ---
type MassUnit = 'kg' | 'g' | 'amu';

// --- Conversion Factors to SI units (kg) ---
const CONVERSIONS = {
  kg: 1,
  g: 0.001,
  amu: 1.660539e-27, // Atomic Mass Unit to kg
};

// --- Main Component ---
export default function ReducedMassCalculator() {
  // --- State Management ---
  // Inputs
  const [mass1, setMass1] = useState<number>(10);
  const [unit1, setUnit1] = useState<MassUnit>('kg');
  const [mass2, setMass2] = useState<number>(5);
  const [unit2, setUnit2] = useState<MassUnit>('kg');

  // Outputs
  const [results, setResults] = useState({
    reducedMass: 0,
    totalMass: 0,
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'comparison' | 'relation'>('comparison');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateReducedMass = () => {
    // 1. Convert inputs to standard SI units (kg)
    const mass1InKg = mass1 * CONVERSIONS[unit1];
    const mass2InKg = mass2 * CONVERSIONS[unit2];

    // Validate inputs
    if (mass1 <= 0 || mass2 <= 0) {
      setIsCalculated(false);
      return;
    }

    // 2. Calculate reduced mass
    // μ = (m1 * m2) / (m1 + m2)
    const reducedMassInKg = (mass1InKg * mass2InKg) / (mass1InKg + mass2InKg);
    const totalMassInKg = mass1InKg + mass2InKg;

    setResults({
      reducedMass: reducedMassInKg,
      totalMass: totalMassInKg,
    });
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const comparisonChartData = useMemo(() => {
    if (!isCalculated) return [];
    const mass1InKg = mass1 * CONVERSIONS[unit1];
    const mass2InKg = mass2 * CONVERSIONS[unit2];
    return [
      { name: 'Mass 1', value: mass1InKg },
      { name: 'Mass 2', value: mass2InKg },
      { name: 'Reduced Mass (μ)', value: results.reducedMass },
      { name: 'Total Mass', value: results.totalMass },
    ].sort((a,b) => b.value - a.value);
  }, [isCalculated, results, mass1, unit1, mass2, unit2]);
  
  const relationChartData = useMemo(() => {
    if (!isCalculated) return [];
    const data = [];
    const points = 100;
    const m1_kg = mass1 * CONVERSIONS[unit1];
    const max_m2 = (mass2 * CONVERSIONS[unit2]) * 5;
    const interval = max_m2 / points;
    
    for (let i = 1; i <= points; i++) {
        const m2_kg = i * interval;
        const mu = (m1_kg * m2_kg) / (m1_kg + m2_kg);
        data.push({
            mass2: parseFloat(m2_kg.toPrecision(3)),
            reducedMass: parseFloat(mu.toPrecision(3))
        });
    }
    return data;
  }, [isCalculated, mass1, unit1, mass2, unit2]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setMass1(10);
    setUnit1('kg');
    setMass2(5);
    setUnit2('kg');
    setResults({ reducedMass: 0, totalMass: 0 });
    setIsCalculated(false);
  };

  const formatResult = (value: number) => {
    if (!isFinite(value) || value === 0) return '0.00';
    if (Math.abs(value) < 1e-3) return value.toExponential(3);
    return value.toLocaleString(undefined, { maximumFractionDigits: 3 });
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Body Parameters</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Mass of Body 1 (m₁)</span></label>
              <div className="flex gap-2">
                <input type="number" value={mass1} onChange={(e) => setMass1(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={unit1} onChange={(e) => setUnit1(e.target.value as MassUnit)} className="select select-bordered">
                  <option value="kg">kg</option>
                  <option value="g">g</option>
                  <option value="amu">amu</option>
                </select>
              </div>
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Mass of Body 2 (m₂)</span></label>
              <div className="flex gap-2">
                <input type="number" value={mass2} onChange={(e) => setMass2(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={unit2} onChange={(e) => setUnit2(e.target.value as MassUnit)} className="select select-bordered">
                  <option value="kg">kg</option>
                  <option value="g">g</option>
                  <option value="amu">amu</option>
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
                        <p>Reduced mass is the &quot;effective&quot; inertial mass that appears in the two-body problem of Newtonian mechanics. [1, 2] It allows the complex motion of two interacting bodies to be analyzed as a simpler one-body problem. [2]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Key Property:</strong> The reduced mass is always smaller than the smallest of the two masses. [3]</li>
                            <li><strong>Limiting Case:</strong> If one mass is much larger than the other (m₁ &apos; m₂), the reduced mass is approximately equal to the smaller mass (μ &apos; m₂). [4, 5] This is why we can approximate the Earth orbiting a stationary Sun.</li>
                        </ul>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">μ = (m₁ × m₂) / (m₁ + m₂)</p>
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
              <button onClick={calculateReducedMass} className="btn btn-primary w-full btn-lg">
                 Calculate Reduced Mass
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
                    <span className="text-base-content/70">Reduced Mass (μ):</span>
                    <span className="font-bold text-primary">{formatResult(results.reducedMass)} kg</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Mass:</span>
                    <span className="font-semibold">{formatResult(results.totalMass)} kg</span>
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
                    <a className={`tab ${activeChart === 'comparison' ? 'tab-active' : ''}`} onClick={() => setActiveChart('comparison')}>Mass Comparison</a> 
                    <a className={`tab ${activeChart === 'relation' ? 'tab-active' : ''}`} onClick={() => setActiveChart('relation')}>μ vs. m₂ Relation</a>
                  </div>
                
                <div className="h-72 mt-4">
                    {activeChart === 'comparison' && (
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={comparisonChartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                               <CartesianGrid strokeDasharray="3 3" />
                               <XAxis dataKey="name" />
                               <YAxis 
                                  label={{ value: 'Mass (kg)', angle: -90, position: 'insideLeft' }}
                                  tickFormatter={(tick) => tick.toExponential(1)}
                                  scale="log"
                                  domain={['auto', 'auto']}
                                />
                               <Tooltip formatter={(value:number) => [`${formatResult(value)} kg`]}/>
                               <Legend verticalAlign='top'/>
                               <Bar dataKey="value" name="Mass (kg) Log Scale">
                                   {comparisonChartData.map((entry, index) => (
                                       <Cell key={`cell-${index}`} fill={entry.name.includes('Reduced') ? '#ff7300' : '#82ca9d'} />
                                   ))}
                               </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    )}
                   {activeChart === 'relation' && (
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={relationChartData} margin={{ top: 5, right: 30, left: 10, bottom: 20 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis 
                                    type="number"
                                    dataKey="mass2"
                                    name="Mass 2"
                                    label={{ value: `Mass 2 (kg) - (m₁ = ${formatResult(mass1 * CONVERSIONS[unit1])} kg)`, position: 'insideBottom', offset: -10 }}
                                    domain={['dataMin', 'dataMax']}
                                    tickFormatter={(tick) => tick.toExponential(1)}
                                />
                                <YAxis 
                                    name="Reduced Mass"
                                    unit="kg"
                                    label={{ value: 'Reduced Mass (kg)', angle: -90, position: 'insideLeft' }}
                                    tickFormatter={(tick) => tick.toExponential(1)}
                                />
                                <Tooltip formatter={(value: number) => [`${value.toLocaleString()} kg`]} />
                                <Legend verticalAlign="top"/>
                                <Area 
                                    type="monotone" 
                                    dataKey="reducedMass"
                                    name="Reduced Mass (μ)"
                                    stroke="#8884d8"
                                    fill="#8884d8"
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