"use client";

import { useState } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ScatterChart,
  Scatter
} from 'recharts';

interface ProjectileInputs {
  initialHeight: number;
  initialVelocity: number;
  gravity: number;
}

interface ProjectileResults {
  timeOfFlight: number;
  range: number;
  impactVelocity: number;
  maxHeight: number;
  trajectory: Array<{ x: number; y: number; time: number }>;
}

type HorizontalProjectileMotionCalculatorProps = {
  initialVelocity?: number;
  initialHeight?: number;
};

export default function HorizontalProjectileMotionCalculator({ 
  initialVelocity = 20, 
  initialHeight = 100
}: HorizontalProjectileMotionCalculatorProps): React.JSX.Element {
  const [inputs, setInputs] = useState<ProjectileInputs>({
    initialHeight,
    initialVelocity,
    gravity: 9.81
  });

  const [results, setResults] = useState<ProjectileResults | null>(null);
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'trajectory' | 'velocity' | 'summary'>('trajectory');


  // Calculate projectile motion
  const calculateProjectile = () => {
    const { initialHeight, initialVelocity, gravity } = inputs;
    
    // Time of flight: t = sqrt(2h/g)
    const timeOfFlight = Math.sqrt((2 * initialHeight) / gravity);
    
    // Range: R = v0 * t
    const range = initialVelocity * timeOfFlight;
    
    // Impact velocity components
    const vx = initialVelocity; // Horizontal velocity remains constant
    const vy = gravity * timeOfFlight; // Vertical velocity at impact
    const impactVelocity = Math.sqrt(vx * vx + vy * vy);
    
    // Generate trajectory data points
    const trajectory: Array<{ x: number; y: number; time: number }> = [];
    const numPoints = 50;
    
    for (let i = 0; i <= numPoints; i++) {
      const t = (i / numPoints) * timeOfFlight;
      const x = initialVelocity * t;
      const y = initialHeight - (0.5 * gravity * t * t);
      
      if (y >= 0) {
        trajectory.push({
          x: parseFloat(x.toFixed(2)),
          y: parseFloat(y.toFixed(2)),
          time: parseFloat(t.toFixed(2))
        });
      }
    }
    
    setResults({
      timeOfFlight: parseFloat(timeOfFlight.toFixed(2)),
      range: parseFloat(range.toFixed(2)),
      impactVelocity: parseFloat(impactVelocity.toFixed(2)),
      maxHeight: parseFloat(initialHeight.toFixed(2)),
      trajectory
    });
    setIsCalculated(true);
  };

  const clearAll = () => {
    setInputs({
      initialHeight: 100,
      initialVelocity: 20,
      gravity: 9.81
    });
    setResults(null);
    setIsCalculated(false);
  };

  // Copy to clipboard
  const copyToClipboard = (content: string) => {
    navigator.clipboard.writeText(content);
  };

  // Data for velocity chart
  const velocityData = results ? results.trajectory.map(point => ({
    time: point.time,
    horizontal: parseFloat(inputs.initialVelocity.toFixed(2)),
    vertical: parseFloat((-inputs.gravity * point.time).toFixed(2)),
    magnitude: parseFloat(Math.sqrt(inputs.initialVelocity * inputs.initialVelocity + Math.pow(inputs.gravity * point.time, 2)).toFixed(2))
  })) : [];

  // Data for summary chart
  const summaryData = results ? [
    { name: 'Range', value: results.range, unit: 'm' },
    { name: 'Time of Flight', value: results.timeOfFlight, unit: 's' },
    { name: 'Impact Velocity', value: results.impactVelocity, unit: 'm/s' }
  ] : [];

  const CustomTooltip = ({ active, payload, label }: {
    active?: boolean;
    payload?: Array<{ name: string; value: number; color: string }>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-3 shadow-lg rounded-md bg-base-100 border border-base-300">
          <p className="font-semibold">Time: {Number(label).toFixed(2)} s</p>
          {payload.map((entry, index: number) => (
            <p key={index} style={{ color: entry.color }}>
              {`${entry.name}: ${entry.value.toFixed(2)} ${entry.unit || ''}`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const TrajectoryTooltip = ({ active, payload }: {
    active?: boolean;
    payload?: Array<{ 
      color: string; 
      payload: { x: number; y: number; time: number } 
    }>;
  }) => {
    if (active && payload && payload.length) {
      const point = payload[0];
      return (
        <div className="p-3 shadow-lg rounded-md bg-base-100 border border-base-300">
          <p className="font-semibold">Position</p>
          <p style={{ color: point.color }}>
            X: {point.payload.x.toFixed(2)} m
          </p>
          <p style={{ color: point.color }}>
            Y: {point.payload.y.toFixed(2)} m
          </p>
          <p style={{ color: point.color }}>
            Time: {point.payload.time.toFixed(2)} s
          </p>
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
          <div className="card-body space-y-4">
            <h2 className="card-title text-xl">Projectile Parameters</h2>
            <p className="text-sm text-base-content/70 -mt-2 mb-4">Calculate horizontal projectile motion.</p>

            {/* Initial Height */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Initial Height</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <div className="join w-full">
                <input
                  type="number"
                  value={inputs.initialHeight}
                  onChange={(e) => setInputs({ ...inputs, initialHeight: Number(e.target.value) })}
                  placeholder="Enter height"
                  className="input input-bordered join-item w-full"
                  min="0"
                  step="0.1"
                />
                <span className="btn join-item pointer-events-none">m</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="1000" 
                value={inputs.initialHeight} 
                onChange={(e) => setInputs({ ...inputs, initialHeight: Number(e.target.value) })}
                className="range range-primary mt-3" 
              />
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Initial height above ground level
                </span>
              </div>
            </div>

            {/* Initial Velocity */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Initial Velocity</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <div className="join w-full">
                <input
                  type="number"
                  value={inputs.initialVelocity}
                  onChange={(e) => setInputs({ ...inputs, initialVelocity: Number(e.target.value) })}
                  placeholder="Enter velocity"
                  className="input input-bordered join-item w-full"
                  min="0"
                  step="0.1"
                />
                <span className="btn join-item pointer-events-none">m/s</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={inputs.initialVelocity} 
                onChange={(e) => setInputs({ ...inputs, initialVelocity: Number(e.target.value) })}
                className="range range-secondary mt-3" 
              />
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Initial horizontal velocity
                </span>
              </div>
            </div>

            {/* Gravity */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Gravitational Acceleration</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <div className="join w-full">
                <input
                  type="number"
                  value={inputs.gravity}
                  onChange={(e) => setInputs({ ...inputs, gravity: Number(e.target.value) })}
                  placeholder="Enter gravity"
                  className="input input-bordered join-item w-full"
                  min="0"
                  step="0.01"
                />
                <span className="btn join-item pointer-events-none">m/s²</span>
              </div>
              <div className="dropdown dropdown-end w-full mt-2">
                <label tabIndex={0} className="btn btn-outline btn-sm w-full">Gravity Presets</label>
                <ul tabIndex={0} className="dropdown-content z-[1] menu p-2 shadow bg-base-200 rounded-box w-full">
                  <li><a onClick={() => setInputs({ ...inputs, gravity: 9.81 })}>Earth (9.81 m/s²)</a></li>
                  <li><a onClick={() => setInputs({ ...inputs, gravity: 1.62 })}>Moon (1.62 m/s²)</a></li>
                  <li><a onClick={() => setInputs({ ...inputs, gravity: 3.72 })}>Mars (3.72 m/s²)</a></li>
                  <li><a onClick={() => setInputs({ ...inputs, gravity: 24.79 })}>Jupiter (24.79 m/s²)</a></li>
                </ul>
              </div>
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Gravitational acceleration
                </span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Initial Height: ${inputs.initialHeight.toFixed(2)}m\nInitial Velocity: ${inputs.initialVelocity.toFixed(2)}m/s\nGravity: ${inputs.gravity.toFixed(2)}m/s²\nTime of Flight: ${results?.timeOfFlight.toFixed(2)}s\nRange: ${results?.range.toFixed(2)}m\nImpact Velocity: ${results?.impactVelocity.toFixed(2)}m/s\nMax Height: ${results?.maxHeight.toFixed(2)}m`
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
                onClick={clearAll}
                className="btn btn-outline btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                <span className="hidden sm:inline">Clear</span>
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
                onClick={calculateProjectile}
                className="btn btn-primary w-full btn-lg"
                disabled={inputs.initialHeight <= 0 || inputs.initialVelocity <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Calculate Projectile
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter parameters and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Results */}
          {!isCalculated ? (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body items-center text-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-base-content/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                <h2 className="card-title text-xl mt-4">Results will be shown here</h2>
                <p className="text-base-content/60">Enter your parameters and click "Calculate".</p>
              </div>
            </div>
          ) : (
            <>
              {/* Summary Results */}
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Projectile Analysis</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Time of Flight:</span>
                      <span className="font-bold text-lg text-primary">{results?.timeOfFlight.toFixed(2)} s</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Range:</span>
                      <span className="font-semibold text-secondary">{results?.range.toFixed(2)} m</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Impact Velocity:</span>
                      <span className="font-semibold">{results?.impactVelocity.toFixed(2)} m/s</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Max Height:</span>
                      <span className="font-semibold">{results?.maxHeight.toFixed(2)} m</span>
                    </div>
                    <div className="divider"></div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Initial Height:</span>
                      <span className="font-semibold">{inputs.initialHeight.toFixed(2)} m</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Initial Velocity:</span>
                      <span className="font-semibold">{inputs.initialVelocity.toFixed(2)} m/s</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Charts */}
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="card-title text-base">Visual Analysis</h3>
                    <div className="flex gap-1">
                      <button
                        onClick={() => setActiveChart('trajectory')}
                        className={`btn btn-xs ${activeChart === 'trajectory' ? 'btn-primary' : 'btn-ghost'}`}
                      >
                        Trajectory
                      </button>
                      <button
                        onClick={() => setActiveChart('velocity')}
                        className={`btn btn-xs ${activeChart === 'velocity' ? 'btn-primary' : 'btn-ghost'}`}
                      >
                        Velocity
                      </button>
                      <button
                        onClick={() => setActiveChart('summary')}
                        className={`btn btn-xs ${activeChart === 'summary' ? 'btn-primary' : 'btn-ghost'}`}
                      >
                        Summary
                      </button>
                    </div>
                  </div>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      {activeChart === 'trajectory' ? (
                        <ScatterChart data={results?.trajectory}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis 
                            dataKey="x" 
                            name="Distance" 
                            unit=" m"
                            tickFormatter={(value) => Number(value).toFixed(2)}
                            label={{ value: 'Horizontal Distance (m)', position: 'insideBottom', offset: -5 }}
                          />
                          <YAxis 
                            dataKey="y" 
                            name="Height" 
                            unit=" m"
                            tickFormatter={(value) => Number(value).toFixed(2)}
                            label={{ value: 'Height (m)', angle: -90, position: 'insideLeft' }}
                          />
                          <Tooltip content={<TrajectoryTooltip />} />
                          <Legend />
                          <Scatter dataKey="y" fill="#8884d8" />
                        </ScatterChart>
                      ) : activeChart === 'velocity' ? (
                        <LineChart data={velocityData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis 
                            dataKey="time" 
                            unit="s" 
                            tickFormatter={(value) => Number(value).toFixed(2)}
                            label={{ value: 'Time (s)', position: 'insideBottom', offset: -5 }} 
                          />
                          <YAxis 
                            unit=" m/s" 
                            tickFormatter={(value) => Number(value).toFixed(2)}
                            label={{ value: 'Velocity (m/s)', angle: -90, position: 'insideLeft' }} 
                          />
                          <Tooltip content={<CustomTooltip />} />
                          <Legend />
                          <Line type="monotone" dataKey="horizontal" stroke="#3B82F6" strokeWidth={2} dot={false} name="Horizontal Velocity" unit=" m/s" />
                          <Line type="monotone" dataKey="vertical" stroke="#EF4444" strokeWidth={2} dot={false} name="Vertical Velocity" unit=" m/s" />
                          <Line type="monotone" dataKey="magnitude" stroke="#10B981" strokeWidth={2} dot={false} name="Total Velocity" unit=" m/s" />
                        </LineChart>
                      ) : (
                        <BarChart data={summaryData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" />
                          <YAxis 
                            tickFormatter={(value) => Number(value).toFixed(2)}
                          />
                          <Tooltip formatter={(value, name) => [`${Number(value).toFixed(2)}`, name]} />
                          <Bar dataKey="value" fill="#8884d8" />
                        </BarChart>
                      )}
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              {isCalculated && (
                <div className="card bg-base-100 shadow-xs">
                  <div className="card-body">
                    <h3 className="card-title text-base">Quick Actions</h3>
                    <div className="space-y-2">
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={() => copyToClipboard(
                            summaryData.map(row => 
                              `${row.name}: ${row.value.toFixed(2)}${row.unit}`
                            ).join('\n'),
                            'data'
                          )}
                          disabled={summaryData.length === 0}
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
          <h3 className="card-title text-base">About Horizontal Projectile Motion</h3>
          <div className="space-y-3 text-sm">
            <div className="alert alert-info">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              <div>
                <h4 className="font-bold">Key Principles</h4>
                <div className="text-xs">Horizontal velocity remains constant, while vertical velocity changes due to gravity. The path forms a parabola.</div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-base-200 p-3 rounded-lg">
                <h4 className="font-semibold text-primary">Key Formulas</h4>
                <ul className="text-xs space-y-1 mt-2">
                  <li>• Time of Flight: t = √(2h/g)</li>
                  <li>• Range: R = v₀ × t</li>
                  <li>• Horizontal: x = v₀t</li>
                  <li>• Vertical: y = h - ½gt²</li>
                </ul>
              </div>
              <div className="bg-base-200 p-3 rounded-lg">
                <h4 className="font-semibold text-secondary">Applications</h4>
                <ul className="text-xs space-y-1 mt-2">
                  <li>• Ballistics & Artillery</li>
                  <li>• Sports (golf, baseball)</li>
                  <li>• Water fountains</li>
                  <li>• Particle physics</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}