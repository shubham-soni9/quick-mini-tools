"use client";

import { useState, useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
  AreaChart,
  Area,
} from 'recharts';

// --- Constants ---
const G_ACCELERATION = 9.807; // m/s²

// --- Main Component ---
export default function FreeFallWithAirResistanceCalculator() {
  // --- State Management ---
  // Inputs
  const [mass, setMass] = useState<number>(80); // kg
  const [dragCoefficient, setDragCoefficient] = useState<number>(0.7); // Dimensionless (typical for skydiver)
  const [area, setArea] = useState<number>(0.5); // m² (cross-sectional area)
  const [airDensity, setAirDensity] = useState<number>(1.225); // kg/m³ (at sea level)
  const [height, setHeight] = useState<number>(4000); // m

  // Outputs
  const [results, setResults] = useState({
    fallTime: 0,
    impactVelocity: 0,
    terminalVelocity: 0,
  });
  
  // Chart Data
  const [chartData, setChartData] = useState<Array<{time: number; velocity: number; altitude: number;}>>([]);

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'velocity' | 'altitude'>('velocity');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateFall = () => {
    // Validate inputs
    if (mass <= 0 || dragCoefficient < 0 || area <= 0 || airDensity <= 0 || height <= 0) {
      setIsCalculated(false);
      return;
    }

    // 1. Calculate Terminal Velocity directly
    // v_t = sqrt((2 * mg) / (ρ * C * A))
    const termVel = Math.sqrt((2 * mass * G_ACCELERATION) / (airDensity * dragCoefficient * area));

    // 2. Numerical Simulation for fall time and impact velocity
    let t = 0;
    let y = height;
    let v = 0;
    const dt = 0.05; // Time step for simulation
    const simulationData = [{ time: 0, velocity: 0, altitude: height }];

    while (y > 0) {
      // Drag Force: F_drag = 0.5 * ρ * v² * C * A
      const dragForce = 0.5 * airDensity * Math.pow(v, 2) * dragCoefficient * area;
      // Net Force: F_net = mg - F_drag
      const netForce = (mass * G_ACCELERATION) - dragForce;
      // Acceleration: a = F_net / m
      const a = netForce / mass;
      
      // Update velocity and position using Euler's method
      v += a * dt;
      y -= v * dt;
      t += dt;
      
      // Cap altitude at 0 for the last step
      simulationData.push({ time: t, velocity: v, altitude: Math.max(0, y) });
    }

    setResults({
      fallTime: t,
      impactVelocity: v,
      terminalVelocity: termVel,
    });
    setChartData(simulationData);
    setIsCalculated(true);
  };

  // --- UI Helper Functions ---
  const clearAll = () => {
    setMass(80);
    setDragCoefficient(0.7);
    setArea(0.5);
    setAirDensity(1.225);
    setHeight(4000);
    setResults({ fallTime: 0, impactVelocity: 0, terminalVelocity: 0 });
    setChartData([]);
    setIsCalculated(false);
  };
  
  const getChartDetails = () => {
    if(activeChart === 'velocity') {
      return { dataKey: 'velocity', name: 'Velocity', yLabel: 'Velocity (m/s)', stroke: '#8884d8' };
    }
    return { dataKey: 'altitude', name: 'Altitude', yLabel: 'Altitude (m)', stroke: '#82ca9d' };
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/f5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Object and Environment Parameters</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Mass of Object (m)</span></label>
              <div className="join w-full"><input type="number" value={mass} onChange={(e) => setMass(Number(e.target.value))} className="input input-bordered join-item w-full" /><span className="join-item btn btn-ghost mr-2">kg</span></div>
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Drag Coefficient (C)</span></label>
              <div className="join w-full"><input type="number" value={dragCoefficient} onChange={(e) => setDragCoefficient(Number(e.target.value))} className="input input-bordered join-item w-full" /><span className="join-item btn btn-ghost mr-2"></span></div>
              <label className="label"><span className="label-text-alt">Dimensionless. ~0.5 for a sphere, ~0.7-1.3 for skydiver.</span></label>
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Cross-Sectional Area (A)</span></label>
              <div className="join w-full"><input type="number" value={area} onChange={(e) => setArea(Number(e.target.value))} className="input input-bordered join-item w-full" /><span className="join-item btn btn-ghost mr-2">m²</span></div>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Air Density (ρ)</span></label>
              <div className="join w-full"><input type="number" value={airDensity} onChange={(e) => setAirDensity(Number(e.target.value))} className="input input-bordered join-item w-full" /><span className="join-item btn btn-ghost mr-2">kg/m³</span></div>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Fall Height (h)</span></label>
              <div className="join w-full"><input type="number" value={height} onChange={(e) => setHeight(Number(e.target.value))} className="input input-bordered join-item w-full" /><span className="join-item btn btn-ghost mr-2">m</span></div>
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
                        <p>This calculator models the free fall of an object, including the crucial effect of air resistance (drag). Unlike a simple vacuum free fall, air resistance opposes the motion and increases with velocity. [1, 2]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Drag Force:</strong> The force of air resistance depends on the object's speed, area, and shape, as well as the density of the air. [3]</li>
                            <li><strong>Terminal Velocity:</strong> As an object falls, its speed increases until the upward drag force equals the downward force of gravity. At this point, the net force is zero, acceleration stops, and the object falls at a constant maximum speed called terminal velocity. [4, 5]</li>
                        </ul>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">F<sub>drag</sub> = ½ρv²CA</p>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">v<sub>t</sub> = √((2mg)/(ρCA))</p>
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
              <button onClick={calculateFall} className="btn btn-primary w-full btn-lg">
                 Calculate Fall
              </button>
              {!isCalculated && <p className="text-sm text-base-content/60 text-center mt-2">Enter parameters and click Calculate</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Fall Analysis</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Time of Fall:</span>
                    <span className="font-bold text-primary">{results.fallTime.toFixed(2)} s</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Impact Velocity:</span>
                    <span className="font-semibold">{results.impactVelocity.toFixed(2)} m/s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Terminal Velocity:</span>
                    <span className="font-semibold">{results.terminalVelocity.toFixed(2)} m/s</span>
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
                    <a className={`tab ${activeChart === 'velocity' ? 'tab-active' : ''}`} onClick={() => setActiveChart('velocity')}>Velocity vs. Time</a> 
                    <a className={`tab ${activeChart === 'altitude' ? 'tab-active' : ''}`} onClick={() => setActiveChart('altitude')}>Altitude vs. Time</a>
                  </div>
                
                <div className="h-72 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                         <AreaChart data={chartData} margin={{ top: 5, right: 30, left: 10, bottom: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis 
                                type="number"
                                dataKey="time"
                                name="Time"
                                unit="s"
                                domain={['dataMin', 'dataMax']}
                                label={{ value: "Time (s)", position: 'insideBottom', offset: -10 }}/>
                            <YAxis 
                                name={getChartDetails().name}
                                label={{ value: getChartDetails().yLabel, angle: -90, position: 'insideLeft' }}
                                domain={['auto', 'auto']}
                                tickFormatter={(tick) => tick.toLocaleString()}
                            />
                            <Tooltip formatter={(value: number) => [value.toFixed(2)]} />
                            <Legend verticalAlign="top"/>
                            {activeChart === 'velocity' && (
                                <ReferenceLine y={results.terminalVelocity} label={{value: 'Terminal V', position: 'insideTopLeft'}} stroke="#ff7300" strokeDasharray="4 4" />
                            )}
                            <Area 
                                type="monotone" 
                                dataKey={getChartDetails().dataKey}
                                name={getChartDetails().name}
                                stroke={getChartDetails().stroke}
                                fill={getChartDetails().stroke}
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