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
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const heightUnit = params.heightUnit === 'm' ? 'm' : 'ft';
      return (
        <div className="p-3 bg-base-100/80 backdrop-blur-sm shadow-lg rounded-md border border-base-300">
          <p className="font-bold text-base-content">Flight Path</p>
          <p className="text-sm text-base-content/80">{`Distance: ${payload[0].payload.x.toFixed(1)} ${heightUnit}`}</p>
          <p className="text-sm text-base-content/80">{`Height: ${payload[0].value.toFixed(1)} ${heightUnit}`}</p>
        </div>
      );
    }
    return null;
  };

  // --- RENDER ---
  
  return (
    <div className="w-full bg-base-200 p-4 rounded-xl space-y-4">
      {/* --- HEADER --- */}
      <div className="text-center">
        <h1 className="text-2xl md:text-4xl font-bold">Car Jump Distance Calculator</h1>
        <p className="text-base-content/70 mt-1">
          Calculate the trajectory of a projectile based on initial conditions.
        </p>
      </div>

      {/* --- MAIN LAYOUT (INPUTS & RESULTS) --- */}
      <div className="flex flex-col lg:flex-row gap-4">
        {/* LEFT SIDE - INPUTS */}
        <div className="card bg-base-100 shadow-md w-full lg:w-1/3">
          <div className="card-body">
            <h2 className="card-title">Input Parameters</h2>

            {/* Velocity Input */}
            <div className="form-control">
              <label className="label"><span className="label-text">Initial Speed</span></label>
              <div className="join">
                <input
                  type="number"
                  value={params.velocity}
                  onChange={(e) => setParams({ ...params, velocity: Number(e.target.value) })}
                  className="input input-bordered join-item w-full"
                  placeholder="e.g., 100"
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
            </div>

            {/* Angle Input with Slider */}
            <div className="form-control">
              <label className="label"><span className="label-text">Ramp Angle</span></label>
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
                />
                 <span className="font-mono text-lg">°</span>
              </div>
            </div>
            
            {/* Height Input */}
            <div className="form-control">
              <label className="label"><span className="label-text">Ramp/Cliff Height</span></label>
              <div className="join">
                <input
                  type="number"
                  value={params.height}
                  onChange={(e) => setParams({ ...params, height: Number(e.target.value) })}
                  className="input input-bordered join-item w-full"
                  placeholder="e.g., 10"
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
            </div>
            
            {/* Advanced Options */}
            <div className="collapse bg-base-200/50">
                <input type="checkbox" checked={showAdvanced} onChange={() => setShowAdvanced(!showAdvanced)} /> 
                <div className="collapse-title text-sm font-medium">
                    Advanced Options
                </div>
                <div className="collapse-content"> 
                    <div className="form-control">
                        <label className="label"><span className="label-text">Gravity (m/s²)</span></label>
                        <input
                            type="number"
                            value={params.gravity}
                            onChange={(e) => setParams({ ...params, gravity: Number(e.target.value) })}
                            className="input input-bordered w-full"
                            placeholder="e.g., 9.81"
                        />
                        <label className="label">
                            <span className="label-text-alt">Earth: 9.81, Moon: 1.62, Mars: 3.72</span>
                        </label>
                    </div>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="card-actions justify-end mt-4">
              <button onClick={handleClear} className="btn btn-ghost">Clear</button>
              <button onClick={calculateJump} className="btn btn-primary">Calculate Jump</button>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - RESULTS & CHART */}
        <div className="card bg-base-100 shadow-md w-full lg:w-2/3">
          <div className="card-body">
            {results ? (
              <div className="space-y-4">
                {/* Results Stats */}
                <h2 className="card-title">Jump Results</h2>
                <div className="stats stats-vertical lg:stats-horizontal shadow w-full">
                  <div className="stat">
                    <div className="stat-title">Jump Distance</div>
                    <div className="stat-value text-primary">{results.distance.toFixed(2)}</div>
                    <div className="stat-desc">{params.heightUnit === 'm' ? 'meters' : 'feet'}</div>
                  </div>
                  <div className="stat">
                    <div className="stat-title">Time in Air</div>
                    <div className="stat-value text-secondary">{results.timeOfFlight.toFixed(2)}</div>
                    <div className="stat-desc">seconds</div>
                  </div>
                  <div className="stat">
                    <div className="stat-title">Maximum Height</div>
                    <div className="stat-value">{results.maxHeight.toFixed(2)}</div>
                    <div className="stat-desc">from ground</div>
                  </div>
                </div>

                {/* Trajectory Chart */}
                <div className="w-full h-64 md:h-80 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={trajectory}
                      margin={{ top: 5, right: 30, left: 0, bottom: 20 }}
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
            ) : (
              // Placeholder when no results are calculated
              <div className="flex flex-col items-center justify-center h-full text-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-base-content/20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                <h2 className="text-xl font-bold mt-4">Awaiting Calculation</h2>
                <p className="text-base-content/60">
                  Enter your parameters and click "Calculate Jump" to see the results and trajectory plot.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}