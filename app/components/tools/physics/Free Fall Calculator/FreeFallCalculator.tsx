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

// --- Interfaces for State Management ---
interface FallDetails {
  initialHeight: number;      // meters
  initialVelocity: number;    // m/s (positive is up, negative is down)
  gravity: number;            // m/s^2 (always positive, treated as negative in formulas)
  // --- Calculated Results ---
  timeToGround: number;       // seconds
  impactVelocity: number;     // m/s
  timeToPeak: number;         // seconds (if thrown upwards)
  maxHeight: number;          // meters (if thrown upwards)
}

interface TimeDataPoint {
  time: number;               // seconds
  height: number;             // meters
  velocity: number;           // m/s
}

// --- Main Calculator Component ---
export default function FreeFallCalculator() {
  const [fallDetails, setFallDetails] = useState<FallDetails>({
    initialHeight: 100,
    initialVelocity: 0,
    gravity: 9.81, // Earth's gravity
    timeToGround: 0,
    impactVelocity: 0,
    timeToPeak: 0,
    maxHeight: 0,
  });

  const [timeSeriesData, setTimeSeriesData] = useState<TimeDataPoint[]>([]);
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'height' | 'velocity'>('height');

  // --- Core Physics Calculation ---
  const calculateFreeFall = () => {
    const y0 = fallDetails.initialHeight;
    const v0 = fallDetails.initialVelocity;
    const g = -fallDetails.gravity; // Use standard physics convention (down is negative)

    // --- Calculate Key Metrics ---
    
    // Time to ground using quadratic formula: 0 = y0 + v0*t + 0.5*g*t^2
    // a = 0.5g, b = v0, c = y0
    const a = 0.5 * g;
    const b = v0;
    const c = y0;
    const discriminant = b * b - 4 * a * c;

    // Object cannot reach the ground (e.g., thrown up from ground level and never comes back in this model)
    if (discriminant < 0) {
      alert("Error: Under these conditions, the object does not return to the ground.");
      return;
    }

    // Two possible solutions for time, we need the positive, real one.
    const t1 = (-b + Math.sqrt(discriminant)) / (2 * a);
    const t2 = (-b - Math.sqrt(discriminant)) / (2 * a);
    const timeToGround = Math.max(t1, t2);

    // Impact velocity: v = v0 + g*t
    const impactVelocity = v0 + g * timeToGround;

    // Maximum height calculation (only if thrown upwards)
    let timeToPeak = 0;
    let maxHeight = y0;
    if (v0 > 0) {
      timeToPeak = -v0 / g; // Time when velocity becomes 0
      // y_max = y0 + v0*t_peak + 0.5*g*t_peak^2
      maxHeight = y0 + v0 * timeToPeak + 0.5 * g * timeToPeak * timeToPeak;
    }

    // --- Generate Time Series Data for Charts ---
    const dataPoints = 101; // Create 101 points for a smooth curve
    const timeStep = timeToGround / (dataPoints - 1);
    const newTimeSeriesData: TimeDataPoint[] = [];

    for (let i = 0; i < dataPoints; i++) {
      const t = i * timeStep;
      const currentHeight = y0 + v0 * t + 0.5 * g * t * t;
      const currentVelocity = v0 + g * t;
      newTimeSeriesData.push({
        time: parseFloat(t.toFixed(2)),
        height: parseFloat(Math.max(0, currentHeight).toFixed(2)), // Height can't be negative
        velocity: parseFloat(currentVelocity.toFixed(2)),
      });
    }

    // Ensure the last point is exactly at ground level
    if (newTimeSeriesData.length > 0) {
      newTimeSeriesData[newTimeSeriesData.length - 1] = {
        time: parseFloat(timeToGround.toFixed(2)),
        height: 0,
        velocity: parseFloat(impactVelocity.toFixed(2)),
      };
    }
    
    // --- Update State ---
    setFallDetails(prev => ({
      ...prev,
      timeToGround,
      impactVelocity,
      timeToPeak,
      maxHeight,
    }));
    setTimeSeriesData(newTimeSeriesData);
    setIsCalculated(true);
  };

  // --- UI Helper Functions ---
  const clearAll = () => {
    setFallDetails({
      initialHeight: 100,
      initialVelocity: 0,
      gravity: 9.81,
      timeToGround: 0,
      impactVelocity: 0,
      timeToPeak: 0,
      maxHeight: 0,
    });
    setTimeSeriesData([]);
    setIsCalculated(false);
  };

  // --- Custom Tooltips for Charts ---
  const CustomTooltip = ({ active, payload, label, unit, name }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-3 shadow-lg rounded-md bg-base-100 border border-base-300">
          <p className="label font-semibold">{`Time: ${label} s`}</p>
          <p className="intro" style={{ color: payload[0].color }}>
            {`${name}: ${payload[0].value} ${unit}`}
          </p>
        </div>
      );
    }
    return null;
  };
  
  const handleGravityPreset = (g: number) => {
    setFallDetails(prev => ({ ...prev, gravity: g }));
  };

  // --- JSX Render ---
  return (
    <div className="container mx-auto p-2 sm:p-4">
      <div className="flex flex-col lg:flex-row gap-4">

        {/* --- LEFT COLUMN: INPUTS --- */}
        <div className="card bg-base-100 shadow-xl w-full lg:w-1/3 h-fit">
          <div className="card-body">
            <h2 className="card-title text-2xl">Free Fall Parameters</h2>
            <p className="text-sm text-base-content/70 -mt-2 mb-4">Set the initial conditions for the object.</p>

            {/* Initial Height */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Initial Height (meters)</span>
              </label>
              <input
                type="number"
                value={fallDetails.initialHeight}
                onChange={(e) => setFallDetails({ ...fallDetails, initialHeight: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                step="10"
              />
               <input 
                type="range" 
                min="0" 
                max="1000" 
                value={fallDetails.initialHeight} 
                onChange={(e) => setFallDetails({ ...fallDetails, initialHeight: Number(e.target.value) })}
                className="range range-primary mt-3" 
              />
            </div>

            {/* Initial Velocity */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Initial Velocity (m/s)</span>
              </label>
              <input
                type="number"
                value={fallDetails.initialVelocity}
                onChange={(e) => setFallDetails({ ...fallDetails, initialVelocity: Number(e.target.value) })}
                className="input input-bordered w-full"
                step="1"
              />
              <div className="label">
                <span className="label-text-alt text-base-content/60">Positive for up, negative for down.</span>
              </div>
            </div>

            {/* Gravity */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Gravitational Acceleration (m/s²)</span>
              </label>
               <div className="join w-full">
                <input
                    type="number"
                    value={fallDetails.gravity}
                    onChange={(e) => setFallDetails({ ...fallDetails, gravity: Number(e.target.value) })}
                    className="input input-bordered join-item w-full"
                    min="0"
                    step="0.1"
                />
                <div className="dropdown dropdown-end">
                    <label tabIndex={0} className="btn join-item">Presets</label>
                    <ul tabIndex={0} className="dropdown-content z-[1] menu p-2 shadow bg-base-200 rounded-box w-52">
                        <li><a onClick={() => handleGravityPreset(9.81)}>Earth (9.81)</a></li>
                        <li><a onClick={() => handleGravityPreset(1.62)}>Moon (1.62)</a></li>
                        <li><a onClick={() => handleGravityPreset(3.72)}>Mars (3.72)</a></li>
                        <li><a onClick={() => handleGravityPreset(24.79)}>Jupiter (24.79)</a></li>
                    </ul>
                </div>
               </div>
            </div>

            {/* Action Buttons */}
            <div className="card-actions justify-between items-center mt-6">
                <button onClick={clearAll} className="btn btn-ghost">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    Clear
                </button>
                <button
                    onClick={calculateFreeFall}
                    className="btn btn-primary btn-lg"
                    disabled={fallDetails.initialHeight <= 0}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    Calculate
                </button>
            </div>
          </div>
        </div>

        {/* --- RIGHT COLUMN: RESULTS --- */}
        <div className="flex-1 space-y-4">
          {!isCalculated ? (
            <div className="card bg-base-100 shadow-xl h-full">
                <div className="card-body items-center justify-center text-center">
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
              <div className="card bg-base-100 shadow-xl">
                <div className="card-body">
                  <h3 className="card-title">Summary</h3>
                  <div className="stats stats-vertical lg:stats-horizontal shadow-inner bg-base-200">
                    <div className="stat">
                      <div className="stat-title">Time to Ground</div>
                      <div className="stat-value text-primary">{fallDetails.timeToGround.toFixed(2)} s</div>
                      <div className="stat-desc">Total duration of the fall</div>
                    </div>
                    <div className="stat">
                      <div className="stat-title">Impact Velocity</div>
                      <div className="stat-value text-secondary">{Math.abs(fallDetails.impactVelocity).toFixed(2)} m/s</div>
                      <div className="stat-desc">Speed upon hitting the ground</div>
                    </div>
                    {fallDetails.initialVelocity > 0 && (
                      <div className="stat">
                        <div className="stat-title">Max Height Reached</div>
                        <div className="stat-value">{fallDetails.maxHeight.toFixed(2)} m</div>
                        <div className="stat-desc">Peak altitude at {fallDetails.timeToPeak.toFixed(2)}s</div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Charts */}
              <div className="card bg-base-100 shadow-xl">
                <div className="card-body">
                   <div className="flex justify-between items-center mb-4">
                     <h3 className="card-title">Analysis</h3>
                     <div className="tabs tabs-boxed">
                        <a className={`tab ${activeChart === 'height' ? 'tab-active' : ''}`} onClick={() => setActiveChart('height')}>Height</a> 
                        <a className={`tab ${activeChart === 'velocity' ? 'tab-active' : ''}`} onClick={() => setActiveChart('velocity')}>Velocity</a>
                    </div>
                   </div>
                  <div className="h-64 sm:h-80 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      {activeChart === 'height' ? (
                        <LineChart data={timeSeriesData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="time" unit="s" label={{ value: 'Time (s)', position: 'insideBottom', offset: -5 }} />
                          <YAxis unit="m" label={{ value: 'Height (m)', angle: -90, position: 'insideLeft' }} />
                          <Tooltip content={<CustomTooltip unit="m" name="Height" />} />
                          <Legend />
                          <Line type="monotone" dataKey="height" stroke="#36d399" strokeWidth={3} dot={false} />
                        </LineChart>
                      ) : (
                        <LineChart data={timeSeriesData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="time" unit="s" label={{ value: 'Time (s)', position: 'insideBottom', offset: -5 }} />
                          <YAxis unit="m/s" label={{ value: 'Velocity (m/s)', angle: -90, position: 'insideLeft' }} allowDataOverflow domain={['auto', 'auto']} />
                          <Tooltip content={<CustomTooltip unit="m/s" name="Velocity" />} />
                          <Legend />
                          <Line type="monotone" dataKey="velocity" stroke="#f87272" strokeWidth={3} dot={false} />
                        </LineChart>
                      )}
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* --- Detailed Data Table (Full Width Bottom) --- */}
      {isCalculated && timeSeriesData.length > 0 && (
        <div className="card bg-base-100 shadow-xl mt-4">
          <div className="card-body">
            <h3 className="card-title">Detailed Time Series Data</h3>
            <div className="overflow-x-auto h-96">
              <table className="table table-zebra table-pin-rows">
                <thead>
                  <tr>
                    <th>Time (s)</th>
                    <th>Height (m)</th>
                    <th>Velocity (m/s)</th>
                  </tr>
                </thead>
                <tbody>
                  {timeSeriesData.map((row) => (
                    <tr key={row.time}>
                      <td className="font-mono">{row.time.toFixed(2)}</td>
                      <td className="font-mono">{row.height.toFixed(2)}</td>
                      <td className="font-mono">{row.velocity.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* --- Quick About Section --- */}
      <div className="card bg-base-100 shadow-xl mt-4">
        <div className="card-body">
          <h3 className="card-title">About Free Fall Motion</h3>
          <div className="space-y-3 text-sm">
            <div className="alert alert-info">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              <div>
                <h4 className="font-bold">Gravitational Motion</h4>
                <div className="text-xs">Free fall is motion under the influence of gravity only, ignoring air resistance. All objects fall at the same rate in a vacuum.</div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-base-200 p-3 rounded-lg">
                <h4 className="font-semibold text-primary">Key Formulas</h4>
                <ul className="text-xs space-y-1 mt-2">
                  <li>• Height: h = h₀ + v₀t - ½gt²</li>
                  <li>• Velocity: v = v₀ - gt</li>
                  <li>• Time to ground: t = √(2h₀/g)</li>
                  <li>• Impact velocity: v = √(2gh₀)</li>
                </ul>
              </div>
              <div className="bg-base-200 p-3 rounded-lg">
                <h4 className="font-semibold text-secondary">Applications</h4>
                <ul className="text-xs space-y-1 mt-2">
                  <li>• Skydiving & parachuting</li>
                  <li>• Dropping objects</li>
                  <li>• Amusement park rides</li>
                  <li>• Physics experiments</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}