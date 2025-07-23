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
  ResponsiveContainer
} from 'recharts';

// --- TYPE DEFINITIONS ---

interface JumpParams {
  velocity: number;
  angle: number;
  height: number;
  gravity: number;
  velocityUnit: 'kmh' | 'mph';
  heightUnit: 'm' | 'ft';
}

interface JumpResults {
  distance: number;
  timeOfFlight: number;
  maxHeight: number;
  landingVelocity: number;
  landingAngle: number;
}

interface TrajectoryPoint {
  x: number; // Horizontal distance
  y: number; // Vertical height
}

// --- MAIN COMPONENT ---

export default function CarJumpCalculator() {
  const [params, setParams] = useState<JumpParams>({
    velocity: 100,
    angle: 20,
    height: 10,
    gravity: 9.81,
    velocityUnit: 'kmh',
    heightUnit: 'm',
  });

  const [results, setResults] = useState<JumpResults | null>(null);
  const [trajectory, setTrajectory] = useState<TrajectoryPoint[]>([]);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);
  const [copied, setCopied] = useState<'summary' | 'table' | null>(null);


  // --- PHYSICS & CALCULATION LOGIC ---

  const calculateJump = () => {
    // 1. Convert all inputs to a standard unit system (SI: meters and m/s)
    const velocityInMS = params.velocityUnit === 'kmh'
      ? params.velocity * (1000 / 3600)
      : params.velocity * 0.44704;
    
    const heightInM = params.heightUnit === 'm'
      ? params.height
      : params.height * 0.3048;

    const angleInRad = params.angle * (Math.PI / 180);
    const g = params.gravity;

    // 2. Calculate initial velocity components
    const vx = velocityInMS * Math.cos(angleInRad);
    const vy = velocityInMS * Math.sin(angleInRad);

    // 3. Calculate time of flight using the quadratic formula for vertical motion:
    // 0 = h + vy*t - 0.5*g*t^2
    const timeOfFlight = (vy + Math.sqrt(vy * vy + 2 * g * heightInM)) / g;

    // 4. Calculate primary results in SI units
    const distanceInM = vx * timeOfFlight;
    const maxHeightInM = heightInM + (vy > 0 ? (vy * vy) / (2 * g) : 0);

    // 5. Calculate landing velocity and angle
    const vy_final = vy - g * timeOfFlight;
    const landingVelocityInMS = Math.sqrt(vx * vx + vy_final * vy_final);
    const landingAngleDeg = Math.atan2(vy_final, vx) * (180 / Math.PI);

    // 6. Convert results back to user-selected units for display
    const finalResults: JumpResults = {
      timeOfFlight: timeOfFlight,
      distance: params.heightUnit === 'm' ? distanceInM : distanceInM / 0.3048,
      maxHeight: params.heightUnit === 'm' ? maxHeightInM : maxHeightInM / 0.3048,
      landingVelocity: params.velocityUnit === 'kmh' ? landingVelocityInMS * 3.6 : landingVelocityInMS / 0.44704,
      landingAngle: Math.abs(landingAngleDeg),
    };
    setResults(finalResults);

    // 7. Generate trajectory data for the chart
    const trajectoryData: TrajectoryPoint[] = [];
    const timeStep = timeOfFlight / 100; // 100 points for a smooth curve
    for (let t = 0; t <= timeOfFlight; t += timeStep) {
      const x = vx * t;
      const y = heightInM + vy * t - 0.5 * g * t * t;

      trajectoryData.push({
        x: params.heightUnit === 'm' ? x : x / 0.3048,
        y: params.heightUnit === 'm' ? y : y / 0.3048,
      });
    }
    // Ensure the final point is exactly on the ground
    trajectoryData.push({ x: finalResults.distance, y: 0 });
    setTrajectory(trajectoryData);
    setIsCalculated(true);
  };
  
  // --- UTILITY & HELPER FUNCTIONS ---

  const handleClear = () => {
    setParams({
      velocity: 0,
      angle: 0,
      height: 0,
      gravity: 9.81,
      velocityUnit: 'kmh',
      heightUnit: 'm',
    });
    setResults(null);
    setTrajectory([]);
    setIsCalculated(false);
  };

  const copyToClipboard = (content: string, type: 'summary' | 'table') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  const downloadCSV = () => {
    const headers = `Distance (${params.heightUnit}),Height (${params.heightUnit})\n`;
    const csvContent = headers + trajectory.map(point => 
      `${point.x.toFixed(2)},${point.y.toFixed(2)}`
    ).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `jump_trajectory_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const CustomTooltip = ({ active, payload }: {
    active?: boolean;
    payload?: Array<{ payload: { x: number }; value: number }>;
  }) => {
    if (active && payload && payload.length) {
      const heightUnit = params.heightUnit === 'm' ? 'm' : 'ft';
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Flight Path</p>
          <p className="text-sm">
            {`Distance: ${payload[0].payload.x.toFixed(1)} ${heightUnit}`}
          </p>
          <p className="text-sm">
            {`Height: ${payload[0].value.toFixed(1)} ${heightUnit}`}
          </p>
        </div>
      );
    }
    return null;
  };

  // --- RENDER ---
  
  return (
    <div className="space-y-3">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            <h2 className="card-title text-xl">Input Parameters</h2>
            
            {/* Initial Speed */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Initial Speed</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <div className="join w-full">
                <input
                  type="number"
                  value={params.velocity}
                  onChange={(e) => setParams({ ...params, velocity: Number(e.target.value) })}
                  className="input input-bordered join-item w-full"
                  placeholder="Enter initial speed"
                  min="0"
                  step="1"
                />
                <select
                  value={params.velocityUnit}
                  onChange={(e) => setParams({ ...params, velocityUnit: e.target.value as 'kmh' | 'mph' })}
                  className="select select-bordered join-item"
                >
                  <option value="kmh">km/h</option>
                  <option value="mph">mph</option>
                </select>
              </div>
              <div className="mt-2 text-sm text-base-content/50">
                The speed of the vehicle as it leaves the ramp
              </div>
            </div>

            {/* Ramp Angle */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Ramp Angle</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min="0"
                  max="90"
                  value={params.angle}
                  onChange={(e) => setParams({ ...params, angle: Number(e.target.value) })}
                  className="range range-primary flex-grow"
                />
                <input
                  type="number"
                  value={params.angle}
                  onChange={(e) => setParams({ ...params, angle: Number(e.target.value) })}
                  className="input input-bordered w-24 text-center"
                  placeholder="deg"
                  min="0"
                  max="90"
                />
                <span className="font-mono text-lg">°</span>
              </div>
              <div className="mt-2 text-sm text-base-content/50">
                Launch angle of the ramp (0-90 degrees)
              </div>
            </div>
            
            {/* Ramp/Cliff Height */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Ramp/Cliff Height</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <div className="join w-full">
                <input
                  type="number"
                  value={params.height}
                  onChange={(e) => setParams({ ...params, height: Number(e.target.value) })}
                  className="input input-bordered join-item w-full"
                  placeholder="Enter height"
                  min="0"
                  step="0.1"
                />
                <select
                  value={params.heightUnit}
                  onChange={(e) => setParams({ ...params, heightUnit: e.target.value as 'm' | 'ft' })}
                  className="select select-bordered join-item"
                >
                  <option value="m">meters</option>
                  <option value="ft">feet</option>
                </select>
              </div>
              <div className="mt-2 text-sm text-base-content/50">
                Height of the ramp or cliff above the landing area
              </div>
            </div>
            
            {/* Advanced Options */}
            <div className="form-control">
              <button
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="btn btn-ghost btn-sm justify-start"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
                Advanced Options
              </button>
            </div>

            {showAdvanced && (
              <div className="space-y-4 p-4 bg-base-200/50 rounded-lg">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Gravity</span>
                  </label>
                  <input
                    type="number"
                    value={params.gravity}
                    onChange={(e) => setParams({ ...params, gravity: Number(e.target.value) })}
                    className="input input-bordered w-full"
                    placeholder="Enter gravity value"
                    min="0"
                    step="0.01"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    Earth: 9.81 m/s², Moon: 1.62 m/s², Mars: 3.72 m/s²
                  </div>
                </div>
              </div>
            )}

            {/* Action buttons */}
            <div className="flex justify-end gap-2 pt-4">
              <button 
                onClick={() => copyToClipboard(
                  `Initial Speed: ${params.velocity} ${params.velocityUnit}\nRamp Angle: ${params.angle}°\nHeight: ${params.height} ${params.heightUnit}\nGravity: ${params.gravity} m/s²`,
                  'summary'
                )}
                disabled={!isCalculated}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>{copied === 'summary' ? 'Copied!' : 'Copy Summary'}</span>
              </button>
              <button 
                onClick={handleClear}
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
                onClick={calculateJump}
                className="btn btn-primary w-full btn-lg"
                disabled={params.velocity <= 0 || params.height <= 0 || params.gravity <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Jump
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter jump parameters and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Jump Summary - Only show when calculated */}
          {isCalculated && results && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Jump Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Jump Distance:</span>
                    <span className="font-bold text-lg text-primary">{results.distance.toFixed(2)} {params.heightUnit}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Time in Air:</span>
                    <span className="font-semibold">{results.timeOfFlight.toFixed(2)} seconds</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Maximum Height:</span>
                    <span className="font-semibold">{results.maxHeight.toFixed(2)} {params.heightUnit}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Landing Velocity:</span>
                    <span className="font-semibold">{results.landingVelocity.toFixed(1)} {params.velocityUnit}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Landing Angle:</span>
                    <span className="font-semibold">{results.landingAngle.toFixed(1)}°</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Initial Speed:</span>
                    <span className="font-semibold">{params.velocity} {params.velocityUnit}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Ramp Angle:</span>
                    <span className="font-semibold">{params.angle}°</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Trajectory Chart - Only show when calculated */}
          {isCalculated && trajectory.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Trajectory Visualization</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={trajectory}
                      margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                      <XAxis
                        dataKey="x"
                        type="number"
                        name="Distance"
                        label={{ value: `Distance (${params.heightUnit})`, position: 'insideBottom', offset: -15 }}
                        domain={[0, 'dataMax']}
                        tickFormatter={(val) => val.toFixed(0)}
                      />
                      <YAxis
                        dataKey="y"
                        type="number"
                        name="Height"
                        label={{ value: `Height (${params.heightUnit})`, angle: -90, position: 'insideLeft' }}
                        domain={[0, 'dataMax']}
                        tickFormatter={(val) => val.toFixed(0)}
                      />
                      <Tooltip content={<CustomTooltip />} />
                      <Legend verticalAlign="top" height={36}/>
                      <Line
                        type="monotone"
                        dataKey="y"
                        name="Trajectory"
                        stroke="#8884d8"
                        strokeWidth={3}
                        dot={false}
                        activeDot={{ r: 6 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {/* Quick Actions - Only show when calculated */}
          {isCalculated && trajectory.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Quick Actions</h3>
                <div className="space-y-2">
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={downloadCSV}
                      disabled={trajectory.length === 0}
                      className="btn btn-outline btn-sm"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      Download CSV
                    </button>
                    <button
                      onClick={() => copyToClipboard(
                        trajectory.map(point => 
                          `Distance: ${point.x.toFixed(2)}${params.heightUnit}, Height: ${point.y.toFixed(2)}${params.heightUnit}`
                        ).join('\n'),
                        'table'
                      )}
                      disabled={trajectory.length === 0}
                      className="btn btn-outline btn-sm"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      {copied === 'table' ? 'Copied!' : 'Copy Trajectory'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}