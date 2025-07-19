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
  const [copied, setCopied] = useState<null | 'summary' | 'data'>(null);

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

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'data') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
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
    <div className="space-y-3">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            <h2 className="card-title text-xl">Free Fall Parameters</h2>
            <p className="text-sm text-base-content/70 -mt-2 mb-4">Set the initial conditions for the object.</p>

            {/* Initial Height */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Initial Height</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={fallDetails.initialHeight}
                onChange={(e) => setFallDetails({ ...fallDetails, initialHeight: Number(e.target.value) })}
                placeholder="Enter initial height"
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
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Starting height of the object in meters
                </span>
              </div>
            </div>

            {/* Initial Velocity */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Initial Velocity</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={fallDetails.initialVelocity}
                onChange={(e) => setFallDetails({ ...fallDetails, initialVelocity: Number(e.target.value) })}
                placeholder="Enter initial velocity"
                className="input input-bordered w-full"
                step="1"
              />
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Initial velocity in m/s (positive for up, negative for down)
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
                  value={fallDetails.gravity}
                  onChange={(e) => setFallDetails({ ...fallDetails, gravity: Number(e.target.value) })}
                  placeholder="Enter gravity"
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
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Gravitational acceleration in m/s²
                </span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Initial Height: ${fallDetails.initialHeight}m\nInitial Velocity: ${fallDetails.initialVelocity}m/s\nGravity: ${fallDetails.gravity}m/s²\nTime to Ground: ${fallDetails.timeToGround.toFixed(2)}s\nImpact Velocity: ${Math.abs(fallDetails.impactVelocity).toFixed(2)}m/s`,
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
                onClick={calculateFreeFall}
                className="btn btn-primary w-full btn-lg"
                disabled={fallDetails.initialHeight <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Calculate Free Fall
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter parameters and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Summary Results - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Fall Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Time to Ground:</span>
                    <span className="font-bold text-lg text-primary">{fallDetails.timeToGround.toFixed(2)} s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Impact Velocity:</span>
                    <span className="font-semibold text-secondary">{Math.abs(fallDetails.impactVelocity).toFixed(2)} m/s</span>
                  </div>
                  {fallDetails.initialVelocity > 0 && (
                    <>
                      <div className="flex justify-between items-center">
                        <span className="text-base-content/70">Max Height Reached:</span>
                        <span className="font-semibold">{fallDetails.maxHeight.toFixed(2)} m</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-base-content/70">Time to Peak:</span>
                        <span className="font-semibold">{fallDetails.timeToPeak.toFixed(2)} s</span>
                      </div>
                    </>
                  )}
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Initial Height:</span>
                    <span className="font-semibold">{fallDetails.initialHeight} m</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Initial Velocity:</span>
                    <span className="font-semibold">{fallDetails.initialVelocity} m/s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Gravity:</span>
                    <span className="font-semibold">{fallDetails.gravity} m/s²</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="card-title text-base">Visual Analysis</h3>
                  <div className="flex gap-1">
                    <button
                      onClick={() => setActiveChart('height')}
                      className={`btn btn-xs ${activeChart === 'height' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Height
                    </button>
                    <button
                      onClick={() => setActiveChart('velocity')}
                      className={`btn btn-xs ${activeChart === 'velocity' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Velocity
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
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
          )}

          {/* Quick Actions - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Quick Actions</h3>
                <div className="space-y-2">
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => copyToClipboard(
                        timeSeriesData.map(row => 
                          `Time: ${row.time}s, Height: ${row.height}m, Velocity: ${row.velocity}m/s`
                        ).join('\n'),
                        'data'
                      )}
                      disabled={timeSeriesData.length === 0}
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
        </div>
      </div>

      {/* Detailed Data Table - Full Width Bottom */}
      {isCalculated && timeSeriesData.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Detailed Time Series Data</h3>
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

      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About Free Fall Motion</h3>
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