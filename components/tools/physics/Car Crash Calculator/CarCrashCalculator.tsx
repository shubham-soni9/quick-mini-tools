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
type MassUnit = 'kg' | 'lb';
type VelocityUnit = 'kph' | 'mph';
type DistanceUnit = 'm' | 'ft' | 'cm';

// --- Conversion Factors to SI units ---
const MASS_CONVERSIONS = { kg: 1, lb: 0.453592 };
const VELOCITY_CONVERSIONS = { kph: 1 / 3.6, mph: 0.44704 };
const DISTANCE_CONVERSIONS = { m: 1, ft: 0.3048, cm: 0.01 };
const G_ACCELERATION = 9.807; // m/s²
const JOULES_PER_GRAM_TNT = 4184;

// --- Main Component ---
export default function CarCrashCalculator() {
  // --- State Management ---
  // Inputs
  const [mass, setMass] = useState<number>(1500);
  const [massUnit, setMassUnit] = useState<MassUnit>('kg');
  const [velocity, setVelocity] = useState<number>(60);
  const [velocityUnit, setVelocityUnit] = useState<VelocityUnit>('kph');
  const [stoppingDistance, setStoppingDistance] = useState<number>(1);
  const [distanceUnit, setDistanceUnit] = useState<DistanceUnit>('m');

  // Outputs
  const [results, setResults] = useState({
    kineticEnergy: 0,
    impactForce: 0,
    gForce: 0,
    tntEquivalentKg: 0,
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'energy_vs_vel' | 'force_vs_vel'>('energy_vs_vel');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateCrashForces = () => {
    // 1. Convert all inputs to SI units (kg, m/s, m)
    const massInKg = mass * MASS_CONVERSIONS[massUnit];
    const velocityInMps = velocity * VELOCITY_CONVERSIONS[velocityUnit];
    const distanceInM = stoppingDistance * DISTANCE_CONVERSIONS[distanceUnit];

    // Validate inputs
    if (mass <= 0 || velocity < 0 || stoppingDistance <= 0) {
      setIsCalculated(false);
      return;
    }

    // 2. Calculate Kinetic Energy (KE = ½mv²)
    const energy = 0.5 * massInKg * Math.pow(velocityInMps, 2);
    
    // 3. Calculate Average Impact Force using the Work-Energy Theorem (F = KE / d)
    const force = energy / distanceInM;
    
    // 4. Calculate g-force (a = F/m, then g's = a/g)
    const acceleration = force / massInKg;
    const gForce = acceleration / G_ACCELERATION;

    // 5. Calculate TNT equivalent
    const tntGrams = energy / JOULES_PER_GRAM_TNT;
    const tntKgs = tntGrams / 1000;

    setResults({
        kineticEnergy: energy,
        impactForce: force,
        gForce: gForce,
        tntEquivalentKg: tntKgs,
    });
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    
    const data = [];
    const points = 100;
    const massInKg = mass * MASS_CONVERSIONS[massUnit];
    const distanceInM = stoppingDistance * DISTANCE_CONVERSIONS[distanceUnit];
    const velocityInMps = velocity * VELOCITY_CONVERSIONS[velocityUnit];
    const maxVelocity = velocityInMps * 1.5 > 1 ? velocityInMps * 1.5 : 40;
    const interval = maxVelocity / points;

    for (let i = 0; i <= points; i++) {
        const v = i * interval;
        const energy = 0.5 * massInKg * Math.pow(v, 2);
        const force = energy / distanceInM;
        data.push({ 
            velocity: parseFloat(v.toFixed(2)), 
            energy: parseFloat(energy.toFixed(2)),
            force: parseFloat(force.toFixed(2)),
        });
    }
    return data;
  }, [isCalculated, mass, massUnit, velocity, velocityUnit, stoppingDistance, distanceUnit]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setMass(1500); setMassUnit('kg');
    setVelocity(60); setVelocityUnit('kph');
    setStoppingDistance(1); setDistanceUnit('m');
    setResults({ kineticEnergy: 0, impactForce: 0, gForce: 0, tntEquivalentKg: 0 });
    setIsCalculated(false);
  };
  
  const getChartDetails = () => {
    if(activeChart === 'energy_vs_vel') {
      return { dataKey: 'energy', name: 'Kinetic Energy', yLabel: 'Energy (J)' };
    }
    return { dataKey: 'force', name: 'Impact Force', yLabel: 'Force (N)' };
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Crash Parameters</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Vehicle Mass</span></label>
              <div className="flex gap-2">
                <input type="number" value={mass} onChange={(e) => setMass(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={massUnit} onChange={(e) => setMassUnit(e.target.value as MassUnit)} className="select select-bordered">
                  <option value="kg">kg</option>
                  <option value="lb">lb</option>
                </select>
              </div>
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Impact Velocity</span></label>
              <div className="flex gap-2">
                <input type="number" value={velocity} onChange={(e) => setVelocity(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={velocityUnit} onChange={(e) => setVelocityUnit(e.target.value as VelocityUnit)} className="select select-bordered">
                  <option value="kph">km/h</option>
                  <option value="mph">mph</option>
                </select>
              </div>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Stopping Distance (Crumple Zone)</span></label>
              <div className="flex gap-2">
                <input type="number" value={stoppingDistance} onChange={(e) => setStoppingDistance(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={distanceUnit} onChange={(e) => setDistanceUnit(e.target.value as DistanceUnit)} className="select select-bordered">
                  <option value="m">meters</option>
                  <option value="cm">cm</option>
                  <option value="ft">feet</option>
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
                        <p>This calculator estimates the immense energy and forces involved in a car crash based on the principles of kinetic energy and work. [1, 2]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Kinetic Energy (KE):</strong> The energy of motion. It increases with the square of the velocity, meaning doubling your speed quadruples the crash energy. [3, 4]</li>
                            <li><strong>Stopping Distance:</strong> This is the distance the car's structure crumples during the crash. A longer crumple zone increases the time of impact, which significantly reduces the peak force felt by occupants. [5]</li>
                            <li><strong>G-Force:</strong> A measure of the acceleration felt during the crash, relative to the force of gravity. High g-forces are what cause injuries. [6]</li>
                        </ul>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">KE = ½mv²</p>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Force = KE / Distance</p>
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
              <button onClick={calculateCrashForces} className="btn btn-error w-full btn-lg">
                 Calculate Crash Forces
              </button>
              {!isCalculated && <p className="text-sm text-base-content/60 text-center mt-2">Enter parameters and click Calculate</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Crash Analysis</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Average G-Force:</span>
                    <span className="font-bold text-error text-lg">{results.gForce.toFixed(2)} g</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Average Impact Force:</span>
                    <span className="font-semibold">{results.impactForce.toLocaleString(undefined, {maximumFractionDigits: 0})} N</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Kinetic Energy:</span>
                    <span className="font-semibold">{results.kineticEnergy.toLocaleString(undefined, {maximumFractionDigits: 0})} J</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">TNT Equivalent:</span>
                    <span className="font-semibold">{results.tntEquivalentKg.toFixed(2)} kg</span>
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
                    <a className={`tab ${activeChart === 'energy_vs_vel' ? 'tab-active' : ''}`} onClick={() => setActiveChart('energy_vs_vel')}>Energy vs. Velocity</a> 
                    <a className={`tab ${activeChart === 'force_vs_vel' ? 'tab-active' : ''}`} onClick={() => setActiveChart('force_vs_vel')}>Force vs. Velocity</a>
                  </div>
                
                <div className="h-72 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                         <AreaChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis 
                                type="number"
                                dataKey="velocity"
                                name="Velocity"
                                unit=" m/s"
                                domain={['dataMin', 'dataMax']}
                                label={{ value: "Velocity (m/s)", position: 'insideBottom', offset: -10 }}/>
                            <YAxis 
                                name={getChartDetails().name}
                                label={{ value: getChartDetails().yLabel, angle: -90, position: 'insideLeft', offset: -5 }}
                                tickFormatter={(value) => new Intl.NumberFormat('en-US', { notation: 'compact', compactDisplay: 'short' }).format(value)}
                            />
                            <Tooltip formatter={(value: number) => [value.toLocaleString()]} />
                            <Legend verticalAlign="top"/>
                            <Area 
                                type="monotone" 
                                dataKey={getChartDetails().dataKey}
                                name={getChartDetails().name}
                                stroke={activeChart === 'energy_vs_vel' ? '#82ca9d' : '#ff7300'}
                                fill={activeChart === 'energy_vs_vel' ? '#82ca9d' : '#ff7300'}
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