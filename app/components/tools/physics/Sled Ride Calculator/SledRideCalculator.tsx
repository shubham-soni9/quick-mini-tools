"use client";

import { useState, useMemo, useEffect } from 'react';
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
  Cell,
} from 'recharts';

// --- Type Definitions ---
type FrictionPreset = 'icy' | 'packed' | 'powder' | 'custom';

// --- Constants ---
const G_ACCELERATION = 9.807; // m/s²
const FRICTION_VALUES: Record<Exclude<FrictionPreset, 'custom'>, number> = {
  icy: 0.1,
  packed: 0.2,
  powder: 0.4,
};

// --- Main Component ---
export default function SledRideCalculator() {
  // --- State Management ---
  // Inputs
  const [mass, setMass] = useState<number>(50); // kg
  const [slopeAngle, setSlopeAngle] = useState<number>(20); // degrees
  const [slopeLength, setSlopeLength] = useState<number>(100); // meters
  const [frictionPreset, setFrictionPreset] = useState<FrictionPreset>('packed');
  const [customFriction, setCustomFriction] = useState(FRICTION_VALUES.packed);

  // Outputs
  const [results, setResults] = useState({
    acceleration: 0,
    finalVelocity: 0,
    rideTime: 0,
    forceParallel: 0,
    forceFriction: 0,
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'forces' | 'velocity'>('forces');
  const [showAbout, setShowAbout] = useState(true);

  // Memoized value for the actual friction coefficient to be used
  const frictionCoefficient = useMemo(() => {
    return frictionPreset === 'custom' ? customFriction : FRICTION_VALUES[frictionPreset];
  }, [frictionPreset, customFriction]);
  
  // Effect to update custom friction when preset changes
  useEffect(() => {
    if (frictionPreset !== 'custom') {
      setCustomFriction(FRICTION_VALUES[frictionPreset]);
    }
  }, [frictionPreset]);

  // --- Calculation Logic ---
  const calculateSledRide = () => {
    // Validate inputs
    if (mass <= 0 || slopeAngle <= 0 || slopeAngle >= 90 || slopeLength <= 0 || frictionCoefficient < 0) {
      setIsCalculated(false);
      return;
    }

    const angleInRadians = slopeAngle * (Math.PI / 180);
    
    // Calculate force components
    const fParallel = mass * G_ACCELERATION * Math.sin(angleInRadians);
    const normalForce = mass * G_ACCELERATION * Math.cos(angleInRadians);
    const fFriction = frictionCoefficient * normalForce;
    
    // Calculate net force and acceleration
    const netForce = fParallel - fFriction;
    const accel = netForce > 0 ? netForce / mass : 0; // Acceleration cannot be negative (sled won't go uphill)

    // Calculate final results
    let finalVel = 0;
    let time = Infinity;
    if (accel > 0) {
      finalVel = Math.sqrt(2 * accel * slopeLength);
      time = Math.sqrt((2 * slopeLength) / accel);
    }

    setResults({
      acceleration: accel,
      finalVelocity: finalVel,
      rideTime: time,
      forceParallel: fParallel,
      forceFriction: fFriction,
    });
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated) return { forces: [], velocity: [] };

    const forces = [
      { name: 'Driving Force (Gravity)', value: results.forceParallel },
      { name: 'Resisting Force (Friction)', value: results.forceFriction },
    ];
    
    const velocity = [];
    if (results.acceleration > 0 && isFinite(results.rideTime)) {
        const points = 100;
        const interval = results.rideTime / points;
        for (let i = 0; i <= points; i++) {
            const t = i * interval;
            const v = results.acceleration * t;
            velocity.push({ time: t, velocity: v });
        }
    }

    return { forces, velocity };
  }, [isCalculated, results]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setMass(50);
    setSlopeAngle(20);
    setSlopeLength(100);
    setFrictionPreset('packed');
    setCustomFriction(FRICTION_VALUES.packed);
    setResults({ acceleration: 0, finalVelocity: 0, rideTime: 0, forceParallel: 0, forceFriction: 0 });
    setIsCalculated(false);
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Sled Ride Parameters</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Mass (Sled + Rider)</span></label>
              <div className="join w-full"><input type="number" value={mass} onChange={(e) => setMass(Number(e.target.value))} className="input input-bordered join-item w-full" /><span className="join-item btn btn-ghost mr-2">kg</span></div>
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Slope Angle</span></label>
              <div className="join w-full"><input type="number" value={slopeAngle} onChange={(e) => setSlopeAngle(Number(e.target.value))} className="input input-bordered join-item w-full" /><span className="join-item btn btn-ghost mr-2">degrees</span></div>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Slope Length</span></label>
              <div className="join w-full"><input type="number" value={slopeLength} onChange={(e) => setSlopeLength(Number(e.target.value))} className="input input-bordered join-item w-full" /><span className="join-item btn btn-ghost mr-2">m</span></div>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Snow Condition (Friction)</span></label>
              <div className="flex gap-2">
                <select value={frictionPreset} onChange={(e) => setFrictionPreset(e.target.value as FrictionPreset)} className="select select-bordered flex-1">
                  <option value="icy">Icy (μ ≈ 0.1)</option>
                  <option value="packed">Packed Snow (μ ≈ 0.2)</option>
                  <option value="powder">Powder Snow (μ ≈ 0.4)</option>
                  <option value="custom">Custom</option>
                </select>
                {frictionPreset === 'custom' && (
                    <input type="number" step="0.01" value={customFriction} onChange={(e) => setCustomFriction(Number(e.target.value))} className="input input-bordered w-24" />
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end pt-4">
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
                        <p>This calculator applies the principles of an inclined plane with friction to a classic winter activity. The motion of the sled is a battle between two main forces. [1, 2]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Driving Force:</strong> A component of gravity pulls the sled down the slope (mg sinθ). This force increases with the steepness of the hill. [3]</li>
                            <li><strong>Resisting Force:</strong> Kinetic friction opposes the motion (μ mg cosθ). This force depends on the snow conditions (the coefficient of friction, μ) and the angle. [4, 5]</li>
                            <li><strong>Net Force & Acceleration:</strong> The sled accelerates if the driving force is greater than the friction. The net force (F<sub>net</sub> = F<sub>driving</sub> - F<sub>friction</sub>) determines the acceleration (a = F<sub>net</sub> / m). [6]</li>
                        </ul>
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
              <button onClick={calculateSledRide} className="btn btn-primary w-full btn-lg">
                 Calculate Ride!
              </button>
              {!isCalculated && <p className="text-sm text-base-content/60 text-center mt-2">Enter parameters and click Calculate</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Ride Analysis</h3>
                {results.acceleration === 0 && (
                    <div role="alert" className="alert alert-warning text-sm p-2">
                        <span>Friction is too high! The sled won't start moving.</span>
                    </div>
                )}
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Acceleration:</span>
                    <span className="font-semibold text-lg">{results.acceleration.toFixed(3)} m/s²</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Final Velocity:</span>
                    <span className="font-semibold text-lg">{results.finalVelocity.toFixed(2)} m/s</span>
                  </div>
                   <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Ride Time:</span>
                    <span className="font-semibold text-lg">{isFinite(results.rideTime) ? `${results.rideTime.toFixed(2)} s` : "Infinite"}</span>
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
                    <a className={`tab ${activeChart === 'forces' ? 'tab-active' : ''}`} onClick={() => setActiveChart('forces')}>Force Breakdown</a> 
                    <a className={`tab ${activeChart === 'velocity' ? 'tab-active' : ''}`} onClick={() => setActiveChart('velocity')}>Velocity vs. Time</a>
                  </div>
                
                <div className="h-72 mt-4">
                    {activeChart === 'forces' ? (
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartData.forces} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                               <CartesianGrid strokeDasharray="3 3" />
                               <XAxis dataKey="name" />
                               <YAxis unit=" N" label={{ value: 'Force (N)', angle: -90, position: 'insideLeft' }}/>
                               <Tooltip formatter={(value: number) => [`${value.toFixed(2)} N`]}/>
                               <Bar dataKey="value" name="Force">
                                   {chartData.forces.map((entry, index) => (
                                       <Cell key={`cell-${index}`} fill={index === 0 ? '#82ca9d' : '#ff7300'} />
                                   ))}
                               </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    ) : (
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData.velocity} margin={{ top: 5, right: 30, left: 10, bottom: 20 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis type="number" dataKey="time" name="Time" domain={['dataMin', 'dataMax']} label={{ value: "Time (s)", position: 'insideBottom', offset: -10 }}/>
                                <YAxis name="Velocity" unit=" m/s" label={{ value: "Velocity (m/s)", angle: -90, position: 'insideLeft' }}/>
                                <Tooltip formatter={(value: number) => [`${value.toFixed(2)} m/s`]} />
                                <Area type="monotone" dataKey="velocity" name="Velocity" stroke="#8884d8" fill="#8884d8" fillOpacity={0.3}/>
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