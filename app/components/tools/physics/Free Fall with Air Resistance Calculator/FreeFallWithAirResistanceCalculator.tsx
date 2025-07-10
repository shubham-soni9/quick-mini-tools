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
  const [copied, setCopied] = useState<null | 'summary' | 'data'>(null);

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
      data.push({ 
        time: parseFloat(time.toFixed(2)), 
        height: parseFloat(Math.max(0, height).toFixed(2)), 
        velocity: parseFloat(velocity.toFixed(2)), 
        acceleration: parseFloat(acceleration.toFixed(2)) 
      });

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
        impactTime: parseFloat(time.toFixed(2)),
        impactVelocity: parseFloat(velocity.toFixed(2)),
        terminalVelocity: parseFloat(terminalVelocity.toFixed(2)),
        timeInVacuum: parseFloat(timeInVacuum.toFixed(2)),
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

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'data') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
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
    <div className="space-y-3">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-6">
            <h2 className="card-title text-xl">Simulation Inputs</h2>
            <p className="text-sm text-base-content/70 -mt-2 mb-4">Set the object properties and environment conditions.</p>
            
            {/* Presets */}
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-medium text-base-content">Object Presets</span>
                <span className="label-text-alt text-base-content/60">Optional</span>
              </label>
              <select onChange={(e) => handlePresetChange(e.target.value as keyof typeof objectPresets)} className="select select-bordered w-full">
                <option value="custom">Custom Object</option>
                <option value="skydiver">Skydiver (Belly-to-Earth)</option>
                <option value="bowlingBall">Bowling Ball</option>
                <option value="basketball">Basketball</option>
                <option value="raindrop">Large Raindrop</option>
              </select>
              <div className="mt-3 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Choose a preset or customize the object properties
                </span>
              </div>
            </div>

            {/* Mass */}
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-medium text-base-content">Mass</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <div className="join w-full">
                <input 
                  type="number" 
                  placeholder="e.g., 80" 
                  value={inputs.mass} 
                  onChange={e => setInputs({...inputs, mass: Number(e.target.value)})} 
                  className="input input-bordered join-item w-full" 
                  min="0"
                  step="0.01"
                />
                <span className="btn join-item pointer-events-none">kg</span>
              </div>
              <div className="mt-3 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Mass of the falling object in kilograms
                </span>
              </div>
            </div>

            {/* Area */}
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-medium text-base-content">Cross-Sectional Area</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <div className="join w-full">
                <input 
                  type="number" 
                  placeholder="e.g., 0.7" 
                  value={inputs.area} 
                  onChange={e => setInputs({...inputs, area: Number(e.target.value)})} 
                  className="input input-bordered join-item w-full" 
                  min="0"
                  step="0.01"
                />
                <span className="btn join-item pointer-events-none">m²</span>
              </div>
              <div className="mt-3 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Projected area perpendicular to motion direction
                </span>
              </div>
            </div>

            {/* Drag Coefficient */}
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-medium text-base-content">Drag Coefficient</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input 
                type="number" 
                placeholder="e.g., 1.2" 
                value={inputs.dragCoefficient} 
                onChange={e => setInputs({...inputs, dragCoefficient: Number(e.target.value)})} 
                className="input input-bordered w-full" 
                min="0"
                step="0.01"
              />
              <div className="mt-3 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Dimensionless drag coefficient (Sphere: ~0.5, Skydiver: ~1.2)
                </span>
              </div>
            </div>

            {/* Initial Height */}
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-medium text-base-content">Initial Height</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <div className="join w-full">
                <input 
                  type="number" 
                  placeholder="e.g., 1000" 
                  value={inputs.initialHeight} 
                  onChange={e => setInputs({...inputs, initialHeight: Number(e.target.value)})} 
                  className="input input-bordered join-item w-full" 
                  min="0"
                  step="0.1"
                />
                <span className="btn join-item pointer-events-none">m</span>
              </div>
              <div className="mt-3 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Starting height of the object in meters
                </span>
              </div>
            </div>
            
            <div className="divider text-sm">Environment</div>
             
            {/* Gravity */}
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-medium text-base-content">Gravity</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <div className="join w-full">
                <input 
                  type="number" 
                  value={inputs.gravity} 
                  onChange={e => setInputs({...inputs, gravity: Number(e.target.value)})} 
                  className="input input-bordered join-item w-full" 
                  min="0"
                  step="0.01"
                />
                <span className="btn join-item pointer-events-none">m/s²</span>
              </div>
              <div className="mt-3 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Gravitational acceleration in m/s²
                </span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => copyToClipboard(
                  `Mass: ${inputs.mass.toFixed(2)}kg\nArea: ${inputs.area.toFixed(2)}m²\nDrag Coefficient: ${inputs.dragCoefficient.toFixed(2)}\nInitial Height: ${inputs.initialHeight.toFixed(2)}m\nGravity: ${inputs.gravity.toFixed(2)}m/s²\nImpact Time: ${results?.impactTime.toFixed(2)}s\nImpact Velocity: ${results?.impactVelocity.toFixed(2)}m/s\nTerminal Velocity: ${results?.terminalVelocity.toFixed(2)}m/s`,
                  'summary'
                )}
                disabled={!isCalculated}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>Copy Summary</span>
              </button>
              <button
                onClick={resetCalculator}
                className="btn btn-outline btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h5M20 20v-5h-5M4 4l16 16" />
                </svg>
                <span className="hidden sm:inline">Reset</span>
              </button>
            </div>
          </div>
        </div>

        {/* Results Section - Right Side */}
        <div className="space-y-3">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button
                onClick={runSimulation}
                className="btn btn-primary w-full btn-lg"
                disabled={inputs.mass <= 0 || inputs.area <= 0 || inputs.initialHeight <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Simulate Fall
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter parameters and click Simulate to see results
                </p>
              )}
            </div>
          </div>
          
          {/* Placeholder or Results */}
          {!isCalculated ? (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body items-center text-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-base-content/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                <h2 className="card-title text-xl mt-4">Results will be shown here</h2>
                <p className="text-base-content/60">Adjust the inputs and click "Simulate Fall".</p>
              </div>
            </div>
          ) : (
            <>
              {/* Summary Card */}
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Simulation Summary</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Time to Impact:</span>
                      <span className="font-bold text-lg text-primary">{results?.impactTime.toFixed(2)} s</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Impact Velocity:</span>
                      <span className="font-semibold text-secondary">{results?.impactVelocity.toFixed(2)} m/s</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Terminal Velocity:</span>
                      <span className="font-semibold">{results?.terminalVelocity.toFixed(2)} m/s</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Time in Vacuum:</span>
                      <span className="font-semibold">{results?.timeInVacuum.toFixed(2)} s</span>
                    </div>
                    <div className="divider"></div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Mass:</span>
                      <span className="font-semibold">{inputs.mass.toFixed(2)} kg</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Area:</span>
                      <span className="font-semibold">{inputs.area.toFixed(2)} m²</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Drag Coefficient:</span>
                      <span className="font-semibold">{inputs.dragCoefficient.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Initial Height:</span>
                      <span className="font-semibold">{inputs.initialHeight.toFixed(2)} m</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Charts Card */}
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="card-title text-base">Visual Analysis</h3>
                    <div className="flex gap-1">
                      <button
                        onClick={() => setActiveChart('velocity')}
                        className={`btn btn-xs ${activeChart === 'velocity' ? 'btn-primary' : 'btn-ghost'}`}
                      >
                        Velocity
                      </button>
                      <button
                        onClick={() => setActiveChart('height')}
                        className={`btn btn-xs ${activeChart === 'height' ? 'btn-primary' : 'btn-ghost'}`}
                      >
                        Height
                      </button>
                      <button
                        onClick={() => setActiveChart('acceleration')}
                        className={`btn btn-xs ${activeChart === 'acceleration' ? 'btn-primary' : 'btn-ghost'}`}
                      >
                        Acceleration
                      </button>
                    </div>
                  </div>
                  
                  <div className="h-64">
                    <ResponsiveContainer>
                      <LineChart data={simulationData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis 
                          dataKey="time" 
                          unit="s" 
                          name="Time" 
                          label={{ value: 'Time (s)', position: 'insideBottomRight', offset: -5 }}
                          tickFormatter={(value) => Number(value).toFixed(2)}
                        />
                        
                        {activeChart === 'velocity' && (
                          <YAxis 
                            unit=" m/s" 
                            name="Velocity" 
                            domain={['auto', 'auto']}
                            tickFormatter={(value) => Number(value).toFixed(2)}
                          />
                        )}
                        {activeChart === 'height' && (
                          <YAxis 
                            unit=" m" 
                            name="Height" 
                            domain={['auto', 'auto']}
                            tickFormatter={(value) => Number(value).toFixed(2)}
                          />
                        )}
                        {activeChart === 'acceleration' && (
                          <YAxis 
                            unit=" m/s²" 
                            name="Acceleration" 
                            domain={[0, 'dataMax + 1']}
                            tickFormatter={(value) => Number(value).toFixed(2)}
                          />
                        )}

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

              {/* Quick Actions - Only show when calculated */}
              {isCalculated && (
                <div className="card bg-base-100 shadow-xs">
                  <div className="card-body">
                    <h3 className="card-title text-base">Quick Actions</h3>
                    <div className="space-y-2">
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={() => copyToClipboard(
                            simulationData.map(row => 
                              `Time: ${row.time.toFixed(2)}s, Height: ${row.height.toFixed(2)}m, Velocity: ${row.velocity.toFixed(2)}m/s, Acceleration: ${row.acceleration.toFixed(2)}m/s²`
                            ).join('\n'),
                            'data'
                          )}
                          disabled={simulationData.length === 0}
                          className="btn btn-outline btn-sm"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                          Copy Data
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About Free Fall with Air Resistance</h3>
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
    </div>
  );
}