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
type MassUnit = 'kg' | 'g' | 't'; // kilograms, grams, metric tons
type DistanceUnit = 'm' | 'km';

type GravitationalForceCalculatorProps = {
  initialMass1?: number;
  initialMass2?: number;
  initialDistance?: number;
};

// --- Conversion Factors to SI units ---
const MASS_CONVERSIONS = {
  kg: 1,
  g: 0.001,
  t: 1000,
};
const DISTANCE_CONVERSIONS = {
  m: 1,
  km: 1000,
};

// --- Physical Constants ---
const G = 6.67430e-11; // Gravitational Constant in m³·kg⁻¹·s⁻²

// --- Main Component ---
export default function GravitationalForceCalculator({
  initialMass1 = 5.97e24, 
  initialMass2 = 7.35e22,
  initialDistance = 3.84e8
}: GravitationalForceCalculatorProps) {
  // --- State Management ---
  // Inputs
  const [mass1, setMass1] = useState<number>(initialMass1); 
  const [mass1Unit, setMass1Unit] = useState<MassUnit>('kg');
  const [mass2, setMass2] = useState<number>(initialMass2); 
  const [mass2Unit, setMass2Unit] = useState<MassUnit>('kg');
  const [distance, setDistance] = useState<number>(initialDistance); 
  const [distanceUnit, setDistanceUnit] = useState<DistanceUnit>('m');

  // Outputs
  const [results, setResults] = useState({
    gravitationalForce: 0,
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'force_vs_dist' | 'force_vs_mass'>('force_vs_dist');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateForce = () => {
    // 1. Convert inputs to SI units (kg and m)
    const mass1InKg = mass1 * MASS_CONVERSIONS[mass1Unit];
    const mass2InKg = mass2 * MASS_CONVERSIONS[mass2Unit];
    const distanceInM = distance * DISTANCE_CONVERSIONS[distanceUnit];

    // Validate inputs
    if (mass1 <= 0 || mass2 <= 0 || distance <= 0) {
      setIsCalculated(false);
      return;
    }

    // 2. Calculate Force using F = G * (m1 * m2) / r²
    const forceInN = G * (mass1InKg * mass2InKg) / Math.pow(distanceInM, 2);

    setResults({
      gravitationalForce: forceInN,
    });
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    
    const data = [];
    const points = 100;
    const mass1InKg = mass1 * MASS_CONVERSIONS[mass1Unit];
    const mass2InKg = mass2 * MASS_CONVERSIONS[mass2Unit];
    const distanceInM = distance * DISTANCE_CONVERSIONS[distanceUnit];

    if (activeChart === 'force_vs_dist') {
      const maxDistance = distanceInM * 1.5;
      const interval = maxDistance / points;
      for (let i = 1; i <= points; i++) {
        const d = i * interval;
        const force = G * (mass1InKg * mass2InKg) / Math.pow(d, 2);
        data.push({ xValue: parseFloat(d.toPrecision(4)), force: parseFloat(force.toPrecision(4)) });
      }
    } else { // activeChart === 'force_vs_mass'
      const maxMass = mass2InKg * 1.5;
      const interval = maxMass / points;
      for (let i = 0; i <= points; i++) {
        const m2 = i * interval;
        const force = G * (mass1InKg * m2) / Math.pow(distanceInM, 2);
        data.push({ xValue: parseFloat(m2.toPrecision(4)), force: parseFloat(force.toPrecision(4)) });
      }
    }
    return data;
  }, [isCalculated, mass1, mass1Unit, mass2, mass2Unit, distance, distanceUnit, activeChart]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setMass1(initialMass1); setMass1Unit('kg');
    setMass2(initialMass2); setMass2Unit('kg');
    setDistance(initialDistance); setDistanceUnit('m');
    setResults({ gravitationalForce: 0 });
    setIsCalculated(false);
  };
  
  const getChartDetails = () => {
    if(activeChart === 'force_vs_dist') {
      return { xLabel: 'Distance (m)', yLabel: 'Force (N)', name: 'Force vs. Distance' };
    }
    return { xLabel: 'Mass 2 (kg)', yLabel: 'Force (N)', name: 'Force vs. Mass' };
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Object Parameters</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Mass of Object 1 (m₁)</span></label>
              <div className="flex gap-2">
                <input type="number" value={mass1} onChange={(e) => setMass1(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={mass1Unit} onChange={(e) => setMass1Unit(e.target.value as MassUnit)} className="select select-bordered">
                  <option value="kg">kg</option><option value="g">g</option><option value="t">tons</option>
                </select>
              </div>
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Mass of Object 2 (m₂)</span></label>
              <div className="flex gap-2">
                <input type="number" value={mass2} onChange={(e) => setMass2(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={mass2Unit} onChange={(e) => setMass2Unit(e.target.value as MassUnit)} className="select select-bordered">
                  <option value="kg">kg</option><option value="g">g</option><option value="t">tons</option>
                </select>
              </div>
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Distance between centers (r)</span></label>
              <div className="flex gap-2">
                <input type="number" value={distance} onChange={(e) => setDistance(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={distanceUnit} onChange={(e) => setDistanceUnit(e.target.value as DistanceUnit)} className="select select-bordered">
                  <option value="m">meters</option><option value="km">kilometers</option>
                </select>
              </div>
            </div>
            
            <div className="form-control">
                <label className="label"><span className="label-text-alt">Gravitational Constant (G): {G.toExponential(4)} m³·kg⁻¹·s⁻²</span></label>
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
                        <p>This calculator determines the gravitational force between two objects according to Newton's Law of Universal Gravitation. [1, 2] This fundamental law states that every particle in the universe attracts every other particle with a force that is directly proportional to the product of their masses and inversely proportional to the square of the distance between their centers. [2, 3]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Inverse-Square Law:</strong> Doubling the distance between two objects reduces the gravitational force to one-quarter of its original value. [4]</li>
                            <li><strong>Universal Constant (G):</strong> The force is quantified by the gravitational constant, G, an empirical physical constant. [5]</li>
                        </ul>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">F = G (m₁m₂) / r²</p>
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
                 Calculate Gravitational Force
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
                  <div className="flex flex-col items-center text-center">
                    <span className="text-base-content/70">Gravitational Force (F)</span>
                    <span className="font-bold text-primary text-2xl mt-2">{results.gravitationalForce.toExponential(4)} N</span>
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
                    <a className={`tab ${activeChart === 'force_vs_dist' ? 'tab-active' : ''}`} onClick={() => setActiveChart('force_vs_dist')}>Force vs. Distance</a> 
                    <a className={`tab ${activeChart === 'force_vs_mass' ? 'tab-active' : ''}`} onClick={() => setActiveChart('force_vs_mass')}>Force vs. Mass</a>
                  </div>
                
                <div className="h-72 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                         <AreaChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis 
                                type="number"
                                dataKey="xValue"
                                name={getChartDetails().xLabel.split(' ')[0]}
                                label={{ value: getChartDetails().xLabel, position: 'insideBottom', offset: -10 }}
                                domain={['dataMin', 'dataMax']}
                                tickFormatter={(tick) => tick.toExponential(1)}
                            />
                            <YAxis 
                                name="Force"
                                unit=" N"
                                domain={['auto', 'auto']}
                                tickFormatter={(tick) => tick.toExponential(1)}
                                label={{ value: getChartDetails().yLabel, angle: -90, position: 'insideLeft', offset: 0 }}
                            />
                            <Tooltip formatter={(value: number) => [`${value.toExponential(4)} N`]} />
                            <Legend verticalAlign="top"/>
                            <Area 
                                type="monotone" 
                                dataKey="force"
                                name={getChartDetails().name}
                                stroke={activeChart === 'force_vs_dist' ? '#ff7300' : '#82ca9d'}
                                fill={activeChart === 'force_vs_dist' ? '#ff7300' : '#82ca9d'}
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