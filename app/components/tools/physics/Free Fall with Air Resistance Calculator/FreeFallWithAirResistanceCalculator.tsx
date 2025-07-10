"use client";

import { useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

// Define interfaces for our data structures
interface SimulationInputs {
  mass: number;
  area: number;
  dragCoefficient: number;
  initialHeight: number;
  initialVelocity: number;
  airDensity: number;
  gravity: number;
}

interface SimulationResults {
  impactTime: number;
  impactVelocity: number;
  terminalVelocity: number;
  timeInVacuum: number;
}

interface TimeStepData {
  time: number;
  height: number;
  velocity: number;
  acceleration: number;
}

// Preset values for common objects
const objectPresets = {
  custom: { mass: 80, area: 0.7, dragCoefficient: 1.2 },
  skydiver: { mass: 80, area: 0.7, dragCoefficient: 1.2 },
  bowlingBall: { mass: 7, area: 0.0366, dragCoefficient: 0.47 },
  basketball: { mass: 0.625, area: 0.045, dragCoefficient: 0.47 },
  raindrop: { mass: 0.000034, area: 0.0000125, dragCoefficient: 0.6 },
};

export default function FreeFallCalculator() {
  // State for user inputs
  const [inputs, setInputs] = useState<SimulationInputs>({
    mass: 80, // kg
    area: 0.7, // m^2
    dragCoefficient: 1.2, // Dimensionless
    initialHeight: 1000, // meters
    initialVelocity: 0, // m/s
    airDensity: 1.225, // kg/m^3 (at sea level)
    gravity: 9.81, // m/s^2
  });

  // State for calculation results and chart data
  const [results, setResults] = useState<SimulationResults | null>(null);
  const [simulationData, setSimulationData] = useState<TimeStepData[]>([]);
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'velocity' | 'height' | 'acceleration'>('velocity');

  // Handle preset changes
  const handlePresetChange = (presetKey: keyof typeof objectPresets) => {
    if (presetKey === 'custom') return;
    const preset = objectPresets[presetKey];
    setInputs(prev => ({ ...prev, ...preset }));
  };
  
  // The core physics simulation function
  const runSimulation = () => {
    const { mass, area, dragCoefficient, initialHeight, gravity, airDensity } = inputs;

    // A safety check for invalid inputs
    if (mass <= 0 || area <= 0 || initialHeight <= 0) {
        alert("Mass, Area, and Initial Height must be positive numbers.");
        return;
    }

    const data: TimeStepData[] = [];
    const dt = 0.02; // Time step in seconds for accuracy
    let time = 0;
    let height = initialHeight;
    let velocity = inputs.initialVelocity;
    
    // Drag constant k = 0.5 * p * A * Cd
    const k = 0.5 * airDensity * area * dragCoefficient;

    // Terminal velocity: F_drag = F_gravity => k * v^2 = m * g
    const terminalVelocity = Math.sqrt((mass * gravity) / k);

    let maxIterations = 50000; // Safety break to prevent infinite loops

    while (height > 0 && maxIterations > 0) {
      // 1. Calculate forces
      const forceGravity = mass * gravity;
      const forceDrag = k * Math.pow(velocity, 2);

      // 2. Calculate net force and acceleration
      const netForce = forceGravity - forceDrag;
      const acceleration = netForce / mass;

      // 3. Store data for this time step
      data.push({ time, height, velocity, acceleration });

      // 4. Update kinematics using Euler method
      velocity += acceleration * dt;
      height -= velocity * dt;
      time += dt;
      maxIterations--;
    }

    // Simple free fall (in vacuum) calculation for comparison
    const timeInVacuum = Math.sqrt((2 * initialHeight) / gravity);
    
    // Final results
    setResults({
        impactTime: time,
        impactVelocity: velocity,
        terminalVelocity,
        timeInVacuum,
    });
    setSimulationData(data);
    setIsCalculated(true);
  };
  
  // Reset all fields to their initial state
  const resetCalculator = () => {
    setInputs({
      mass: 80,
      area: 0.7,
      dragCoefficient: 1.2,
      initialHeight: 1000,
      initialVelocity: 0,
      airDensity: 1.225,
      gravity: 9.81,
    });
    setResults(null);
    setSimulationData([]);
    setIsCalculated(false);
    setActiveChart('velocity');
  };

  // Custom tooltip for better readability on charts
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-3 shadow-lg rounded-md bg-base-100 border border-base-300">
          <p className="label text-sm font-semibold">{`Time: ${Number(label).toFixed(2)} s`}</p>
          {payload.map((pld: any) => (
            <p key={pld.dataKey} style={{ color: pld.color }} className="text-sm">
                {`${pld.name}: ${Number(pld.value).toFixed(2)} ${pld.unit}`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full space-y-4">
      {/* Main container: Inputs on left, Results on right for large screens */}
      <div className="flex flex-col lg:flex-row gap-4">
        
        {/* === INPUTS PANE (LEFT) === */}
        <div className="card bg-base-100 border border-base-300/50 w-full lg:w-1/3 h-fit">
          <div className="card-body p-6">
            <h2 className="card-title text-xl mb-4">Simulation Inputs</h2>
            
            {/* Presets */}
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-medium">Object Presets</span>
              </label>
              <select onChange={(e) => handlePresetChange(e.target.value as keyof typeof objectPresets)} className="select select-bordered">
                <option value="custom">Custom Object</option>
                <option value="skydiver">Skydiver (Belly-to-Earth)</option>
                <option value="bowlingBall">Bowling Ball</option>
                <option value="basketball">Basketball</option>
                <option value="raindrop">Large Raindrop</option>
              </select>
            </div>

            {/* Mass */}
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-medium">Mass</span>
              </label>
              <div className="join">
                <input type="number" placeholder="e.g., 80" value={inputs.mass} onChange={e => setInputs({...inputs, mass: Number(e.target.value)})} className="input input-bordered join-item w-full" />
                <span className="btn join-item pointer-events-none">kg</span>
              </div>
            </div>

            {/* Area */}
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-medium">Cross-Sectional Area</span>
              </label>
              <div className="join">
                <input type="number" placeholder="e.g., 0.7" value={inputs.area} onChange={e => setInputs({...inputs, area: Number(e.target.value)})} className="input input-bordered join-item w-full" />
                <span className="btn join-item pointer-events-none">m²</span>
              </div>
            </div>

            {/* Drag Coefficient */}
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-medium">Drag Coefficient</span>
              </label>
              <input type="number" placeholder="e.g., 1.2" value={inputs.dragCoefficient} onChange={e => setInputs({...inputs, dragCoefficient: Number(e.target.value)})} className="input input-bordered w-full" />
              <label className="label">
                <span className="label-text-alt text-xs">A dimensionless value (e.g., Sphere: ~0.5, Skydiver: ~1.2)</span>
              </label>
            </div>

            {/* Initial Height */}
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-medium">Initial Height</span>
              </label>
               <div className="join">
                <input type="number" placeholder="e.g., 1000" value={inputs.initialHeight} onChange={e => setInputs({...inputs, initialHeight: Number(e.target.value)})} className="input input-bordered join-item w-full" />
                <span className="btn join-item pointer-events-none">m</span>
              </div>
            </div>
            
             <div className="divider text-sm">Environment</div>
             
              {/* Gravity */}
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-medium">Gravity</span>
              </label>
               <div className="join">
                <input type="number" value={inputs.gravity} onChange={e => setInputs({...inputs, gravity: Number(e.target.value)})} className="input input-bordered join-item w-full" />
                <span className="btn join-item pointer-events-none">m/s²</span>
              </div>
            </div>
          </div>
        </div>

        {/* === RESULTS & CHARTS PANE (RIGHT) === */}
        <div className="w-full lg:w-2/3 space-y-4">
          {/* Action Card */}
          <div className="card bg-base-100 border border-base-300/50">
            <div className="card-body p-6 flex-row items-center gap-4">
              <button onClick={runSimulation} className="btn btn-primary btn-lg flex-grow">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                Simulate Fall
              </button>
              <button onClick={resetCalculator} className="btn btn-ghost">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h5M20 20v-5h-5M4 4l16 16" /></svg>
                Reset
              </button>
            </div>
          </div>
          
          {/* Placeholder or Results */}
          {!isCalculated ? (
            <div className="card bg-base-100 border border-base-200">
                <div className="card-body items-center text-center">
                    <p className="text-lg text-base-content/70">Your simulation results will appear here.</p>
                    <p className="text-sm text-base-content/50">Adjust the inputs and click "Simulate Fall".</p>
                </div>
            </div>
          ) : (
            <>
              {/* Summary Card */}
              <div className="card bg-base-100 border border-base-300/50">
                <div className="card-body p-6">
                    <h3 className="card-title text-xl mb-4">Simulation Summary</h3>
                    <div className="stats stats-vertical lg:stats-horizontal shadow-sm bg-base-200/50 w-full">
                      <div className="stat">
                        <div className="stat-title">Time to Impact</div>
                        <div className="stat-value text-primary">{results?.impactTime.toFixed(2)}s</div>
                        <div className="stat-desc">Time in vacuum: {results?.timeInVacuum.toFixed(2)}s</div>
                      </div>
                      
                      <div className="stat">
                        <div className="stat-title">Impact Velocity</div>
                        <div className="stat-value text-secondary">{results?.impactVelocity.toFixed(2)} m/s</div>
                        <div className="stat-desc">~ {(results?.impactVelocity * 3.6).toFixed(1)} km/h</div>
                      </div>
                      
                      <div className="stat">
                        <div className="stat-title">Terminal Velocity</div>
                        <div className="stat-value">{results?.terminalVelocity.toFixed(2)} m/s</div>
                        <div className="stat-desc">Max speed in this fall</div>
                      </div>
                    </div>
                </div>
              </div>
              
              {/* Charts Card */}
              <div className="card bg-base-100 border border-base-300/50">
                <div className="card-body p-6">
                  <div className="flex justify-between items-center mb-4">
                      <h3 className="card-title text-xl">Visual Analysis</h3>
                      <div className="tabs tabs-boxed">
                        <a onClick={() => setActiveChart('velocity')} className={`tab ${activeChart === 'velocity' && 'tab-active'}`}>Velocity</a>
                        <a onClick={() => setActiveChart('height')} className={`tab ${activeChart === 'height' && 'tab-active'}`}>Height</a>
                        <a onClick={() => setActiveChart('acceleration')} className={`tab ${activeChart === 'acceleration' && 'tab-active'}`}>Acceleration</a>
                      </div>
                  </div>
                  
                  <div className="h-80 w-full">
                    <ResponsiveContainer>
                        <LineChart data={simulationData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="time" unit="s" name="Time" label={{ value: 'Time (s)', position: 'insideBottomRight', offset: -5 }} />
                            
                            {activeChart === 'velocity' && <YAxis unit=" m/s" name="Velocity" domain={['auto', 'auto']} />}
                            {activeChart === 'height' && <YAxis unit=" m" name="Height" domain={['auto', 'auto']} />}
                            {activeChart === 'acceleration' && <YAxis unit=" m/s²" name="Acceleration" domain={[0, 'dataMax + 1']} />}

                            <Tooltip content={<CustomTooltip />} />
                            <Legend />

                            {activeChart === 'velocity' && <Line type="monotone" dataKey="velocity" name="Velocity" stroke="#8884d8" strokeWidth={2} dot={false} unit="m/s" />}
                            {activeChart === 'height' && <Line type="monotone" dataKey="height" name="Height" stroke="#82ca9d" strokeWidth={2} dot={false} unit="m" />}
                            {activeChart === 'acceleration' && <Line type="monotone" dataKey="acceleration" name="Acceleration" stroke="#ffc658" strokeWidth={2} dot={false} unit="m/s²" />}
                        </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* Quick About Section */}
              <div className="card bg-base-100 border border-base-300/50">
                <div className="card-body p-6">
                  <h3 className="card-title text-xl mb-4">About Free Fall with Air Resistance</h3>
                  <div className="space-y-3 text-sm">
                    <div className="alert alert-info">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                      </svg>
                      <div>
                        <h4 className="font-bold">Realistic Physics</h4>
                        <div className="text-xs">This simulation includes air resistance (drag force), which becomes significant at higher speeds and for objects with large surface areas.</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-base-200 p-3 rounded-lg">
                        <h4 className="font-semibold text-primary">Key Concepts</h4>
                        <ul className="text-xs space-y-1 mt-2">
                          <li>• Drag Force: F = ½ρAv²Cd</li>
                          <li>• Terminal Velocity: v = √(2mg/ρACd)</li>
                          <li>• Net Force: F = mg - ½ρAv²Cd</li>
                          <li>• Acceleration: a = g - (ρAv²Cd)/(2m)</li>
                        </ul>
                      </div>
                      <div className="bg-base-200 p-3 rounded-lg">
                        <h4 className="font-semibold text-secondary">Factors Affecting Fall</h4>
                        <ul className="text-xs space-y-1 mt-2">
                          <li>• Object mass & shape</li>
                          <li>• Cross-sectional area</li>
                          <li>• Drag coefficient</li>
                          <li>• Air density</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}