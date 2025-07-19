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
  AreaChart,
  Area
} from 'recharts';

interface RangeData {
  initialVelocity: number;
  angle: number;
  initialHeight: number;
  gravity: number;
  range: number;
  timeOfFlight: number;
  maximumHeight: number;
  optimalAngle: number;
  maxRange: number;
}

interface RangeComparison {
  angle: number;
  range: number;
  time: number;
  height: number;
}

export default function ProjectileRangeCalculator() {
  const [rangeData, setRangeData] = useState<RangeData>({
    initialVelocity: 50,
    angle: 45,
    initialHeight: 0,
    gravity: 9.81,
    range: 0,
    timeOfFlight: 0,
    maximumHeight: 0,
    optimalAngle: 0,
    maxRange: 0
  });

  const [rangeComparison, setRangeComparison] = useState<RangeComparison[]>([]);
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'range' | 'time' | 'height'>('range');
  const [copied, setCopied] = useState(false);

  // Calculate range: R = v_0 * cos(θ) * t_total
  const calculateRange = (v0: number, angle: number, h0: number, g: number): number => {
    const angleRad = (angle * Math.PI) / 180;
    const v0Sin = v0 * Math.sin(angleRad);
    const discriminant = Math.pow(v0Sin, 2) + 2 * g * h0;
    const totalTime = (v0Sin + Math.sqrt(discriminant)) / g;
    const range = v0 * Math.cos(angleRad) * totalTime;
    return Math.round(range * 100) / 100;
  };

  // Calculate time of flight
  const calculateTimeOfFlight = (v0: number, angle: number, h0: number, g: number): number => {
    const angleRad = (angle * Math.PI) / 180;
    const v0Sin = v0 * Math.sin(angleRad);
    const discriminant = Math.pow(v0Sin, 2) + 2 * g * h0;
    const totalTime = (v0Sin + Math.sqrt(discriminant)) / g;
    return Math.round(totalTime * 100) / 100;
  };

  // Calculate maximum height
  const calculateMaximumHeight = (v0: number, angle: number, h0: number, g: number): number => {
    const angleRad = (angle * Math.PI) / 180;
    const sinSquared = Math.pow(Math.sin(angleRad), 2);
    const maxHeight = h0 + (Math.pow(v0, 2) * sinSquared) / (2 * g);
    return Math.round(maxHeight * 100) / 100;
  };

  // Find optimal angle for maximum range
  const findOptimalAngle = (v0: number, h0: number, g: number): { angle: number; range: number } => {
    let maxRange = 0;
    let optimalAngle = 45; // Default for level ground
    
    // For level ground (h0 = 0), optimal angle is 45°
    if (h0 === 0) {
      optimalAngle = 45;
      maxRange = calculateRange(v0, 45, 0, g);
    } else {
      // For elevated launch, find optimal angle numerically
      for (let angle = 0; angle <= 90; angle += 0.1) {
        const range = calculateRange(v0, angle, h0, g);
        if (range > maxRange) {
          maxRange = range;
          optimalAngle = angle;
        }
      }
    }
    
    return {
      angle: Math.round(optimalAngle * 10) / 10,
      range: Math.round(maxRange * 100) / 100
    };
  };

  // Generate range comparison data for different angles
  const generateRangeComparison = (v0: number, h0: number, g: number): RangeComparison[] => {
    const data: RangeComparison[] = [];
    
    for (let angle = 0; angle <= 90; angle += 5) {
      const range = calculateRange(v0, angle, h0, g);
      const time = calculateTimeOfFlight(v0, angle, h0, g);
      const height = calculateMaximumHeight(v0, angle, h0, g);
      
      data.push({
        angle: angle,
        range: range,
        time: time,
        height: height
      });
    }
    
    return data;
  };

  // Calculate projectile range
  const calculateRangeAnalysis = () => {
    const { initialVelocity, angle, initialHeight, gravity } = rangeData;
    
    if (initialVelocity <= 0 || angle < 0 || angle > 90) {
      return;
    }

    const range = calculateRange(initialVelocity, angle, initialHeight, gravity);
    const timeOfFlight = calculateTimeOfFlight(initialVelocity, angle, initialHeight, gravity);
    const maximumHeight = calculateMaximumHeight(initialVelocity, angle, initialHeight, gravity);
    const optimal = findOptimalAngle(initialVelocity, initialHeight, gravity);
    const comparison = generateRangeComparison(initialVelocity, initialHeight, gravity);

    setRangeData(prev => ({
      ...prev,
      range: range,
      timeOfFlight: timeOfFlight,
      maximumHeight: maximumHeight,
      optimalAngle: optimal.angle,
      maxRange: optimal.range
    }));

    setRangeComparison(comparison);
    setIsCalculated(true);
  };

  // Copy results to clipboard
  const copyToClipboard = () => {
    const content = `Projectile Range Analysis Results:
Initial Velocity: ${rangeData.initialVelocity} m/s
Launch Angle: ${rangeData.angle}°
Initial Height: ${rangeData.initialHeight} m
Range: ${rangeData.range} m
Time of Flight: ${rangeData.timeOfFlight} s
Maximum Height: ${rangeData.maximumHeight} m
Optimal Angle for Max Range: ${rangeData.optimalAngle}°
Maximum Possible Range: ${rangeData.maxRange} m`;
    
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Clear all
  const clearAll = () => {
    setRangeData({
      initialVelocity: 0,
      angle: 0,
      initialHeight: 0,
      gravity: 9.81,
      range: 0,
      timeOfFlight: 0,
      maximumHeight: 0,
      optimalAngle: 0,
      maxRange: 0
    });
    setRangeComparison([]);
    setIsCalculated(false);
  };

  // Custom tooltip for range chart
  const RangeTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Angle: {label}°</p>
          <p className="text-sm">Range: {payload[0].value} m</p>
        </div>
      );
    }
    return null;
  };

  // Custom tooltip for time chart
  const TimeTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Angle: {label}°</p>
          <p className="text-sm">Time of Flight: {payload[0].value} s</p>
        </div>
      );
    }
    return null;
  };

  // Custom tooltip for height chart
  const HeightTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Angle: {label}°</p>
          <p className="text-sm">Maximum Height: {payload[0].value} m</p>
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
            {/* Initial Velocity and Angle - Side by side on larger screens */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Initial Velocity */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Initial Velocity (m/s)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={rangeData.initialVelocity}
                    onChange={(e) => setRangeData({ ...rangeData, initialVelocity: Number(e.target.value) })}
                    placeholder="Enter initial velocity"
                    className="input input-bordered w-full"
                    min="0"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Speed at which the projectile is launched
                    </span>
                  </div>
                </div>
              </div>

              {/* Launch Angle */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Launch Angle (degrees)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={rangeData.angle}
                    onChange={(e) => setRangeData({ ...rangeData, angle: Number(e.target.value) })}
                    placeholder="Enter launch angle"
                    className="input input-bordered w-full"
                    min="0"
                    max="90"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Angle from horizontal (0-90°)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Initial Height and Gravity */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Initial Height */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Initial Height (m)</span>
                  </label>
                  <input
                    type="number"
                    value={rangeData.initialHeight}
                    onChange={(e) => setRangeData({ ...rangeData, initialHeight: Number(e.target.value) })}
                    placeholder="Enter initial height"
                    className="input input-bordered w-full"
                    min="0"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Starting height above ground level
                    </span>
                  </div>
                </div>
              </div>

              {/* Gravity */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Gravity (m/s²)</span>
                  </label>
                  <input
                    type="number"
                    value={rangeData.gravity}
                    onChange={(e) => setRangeData({ ...rangeData, gravity: Number(e.target.value) })}
                    placeholder="Enter gravity"
                    className="input input-bordered w-full"
                    min="0"
                    step="0.01"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Gravitational acceleration (Earth: 9.81)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={copyToClipboard}
                disabled={!isCalculated}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>{copied ? 'Copied!' : 'Copy Results'}</span>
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
                onClick={calculateRangeAnalysis}
                className="btn btn-primary w-full btn-lg"
                disabled={rangeData.initialVelocity <= 0 || rangeData.angle < 0 || rangeData.angle > 90}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Calculate Range
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter projectile parameters and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Results Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Range Analysis Results</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Range:</span>
                    <span className="font-bold text-lg text-primary">{rangeData.range} m</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Time of Flight:</span>
                    <span className="font-semibold">{rangeData.timeOfFlight} s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Maximum Height:</span>
                    <span className="font-semibold">{rangeData.maximumHeight} m</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Optimal Angle:</span>
                    <span className="font-semibold text-warning">{rangeData.optimalAngle}°</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Maximum Range:</span>
                    <span className="font-semibold text-success">{rangeData.maxRange} m</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Initial Velocity:</span>
                    <span className="font-semibold">{rangeData.initialVelocity} m/s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Launch Angle:</span>
                    <span className="font-semibold">{rangeData.angle}°</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Initial Height:</span>
                    <span className="font-semibold">{rangeData.initialHeight} m</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Physics Formulas */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Physics Formulas</h3>
                <div className="space-y-3 text-sm">
                  <div className="bg-base-200 p-3 rounded-lg">
                    <p className="font-semibold mb-2">Range Formula:</p>
                    <p className="font-mono">R = v₀ × cos(θ) × t_total</p>
                    <p className="text-base-content/60 mt-1">
                      Where t_total is the total time of flight
                    </p>
                  </div>
                  <div className="bg-base-200 p-3 rounded-lg">
                    <p className="font-semibold mb-2">Time of Flight:</p>
                    <p className="font-mono">t_total = (v₀ × sin(θ) + √((v₀ × sin(θ))² + 2gh₀)) / g</p>
                    <p className="text-base-content/60 mt-1">
                      For elevated launch points
                    </p>
                  </div>
                  <div className="bg-base-200 p-3 rounded-lg">
                    <p className="font-semibold mb-2">Optimal Angle:</p>
                    <p className="font-mono">θ_optimal = 45° (level ground)</p>
                    <p className="text-base-content/60 mt-1">
                      For elevated launch, optimal angle is less than 45°
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Charts Section - Only show when calculated */}
      {isCalculated && rangeComparison.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <div className="flex justify-between items-center mb-4">
              <h3 className="card-title text-base">Range Analysis by Angle</h3>
              <div className="flex gap-1">
                <button
                  onClick={() => setActiveChart('range')}
                  className={`btn btn-xs ${activeChart === 'range' ? 'btn-primary' : 'btn-ghost'}`}
                >
                  Range
                </button>
                <button
                  onClick={() => setActiveChart('time')}
                  className={`btn btn-xs ${activeChart === 'time' ? 'btn-primary' : 'btn-ghost'}`}
                >
                  Time
                </button>
                <button
                  onClick={() => setActiveChart('height')}
                  className={`btn btn-xs ${activeChart === 'height' ? 'btn-primary' : 'btn-ghost'}`}
                >
                  Height
                </button>
              </div>
            </div>
            
            <div className="h-64">
              {activeChart === 'range' && (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={rangeComparison}
                    margin={{
                      top: 10,
                      right: 30,
                      left: 0,
                      bottom: 0,
                    }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="angle" name="Angle (degrees)" />
                    <YAxis name="Range (m)" />
                    <Tooltip content={<RangeTooltip />} />
                    <Line type="monotone" dataKey="range" stroke="#8884d8" strokeWidth={2} dot={false} name="Range" />
                    <Legend />
                  </LineChart>
                </ResponsiveContainer>
              )}
              
              {activeChart === 'time' && (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={rangeComparison}
                    margin={{
                      top: 10,
                      right: 30,
                      left: 0,
                      bottom: 0,
                    }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="angle" name="Angle (degrees)" />
                    <YAxis name="Time (s)" />
                    <Tooltip content={<TimeTooltip />} />
                    <Line type="monotone" dataKey="time" stroke="#82ca9d" strokeWidth={2} dot={false} name="Time of Flight" />
                    <Legend />
                  </LineChart>
                </ResponsiveContainer>
              )}
              
              {activeChart === 'height' && (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={rangeComparison}
                    margin={{
                      top: 10,
                      right: 30,
                      left: 0,
                      bottom: 0,
                    }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="angle" name="Angle (degrees)" />
                    <YAxis name="Height (m)" />
                    <Tooltip content={<HeightTooltip />} />
                    <Area type="monotone" dataKey="height" stroke="#FF8042" fill="#FF8042" fillOpacity={0.3} name="Maximum Height" />
                    <Legend />
                  </AreaChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Physics Explanation */}
      {isCalculated && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Physics Explanation</h3>
            <div className="space-y-3 text-sm">
              <p className="text-base-content/80">
                <strong>Projectile Range</strong> is the horizontal distance a projectile travels before hitting the ground. It depends on initial velocity, launch angle, initial height, and gravitational acceleration.
              </p>
              <p className="text-base-content/80">
                <strong>Key Concepts:</strong>
              </p>
              <ul className="list-disc list-inside space-y-1 text-base-content/70">
                <li>For level ground (h₀ = 0), the optimal launch angle is 45°</li>
                <li>For elevated launch points, the optimal angle is less than 45°</li>
                <li>Range increases with initial velocity</li>
                <li>Range is maximum when launch angle is optimal</li>
                <li>Air resistance is neglected in these calculations</li>
                <li>Range is zero at 0° and 90° launch angles</li>
              </ul>
              <p className="text-base-content/80">
                <strong>Applications:</strong> Ballistics, sports analysis, engineering design, artillery calculations, and understanding projectile motion in physics.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}