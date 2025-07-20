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
  AreaChart,
  Area
} from 'recharts';

interface AccelerationData {
  method: 'force' | 'velocity' | 'components';
  mass: number;
  force: number;
  initialVelocity: number;
  finalVelocity: number;
  timeInterval: number;
  accelerationX: number;
  accelerationY: number;
  accelerationZ: number;
  magnitude: number;
}

interface ChartData {
  time: number;
  velocity: number;
  acceleration: number;
  force: number;
}

export default function MagnitudeOfAccelerationCalculator() {
  const [data, setData] = useState<AccelerationData>({
    method: 'force',
    mass: 1,
    force: 10,
    initialVelocity: 0,
    finalVelocity: 10,
    timeInterval: 1,
    accelerationX: 0,
    accelerationY: 0,
    accelerationZ: 0,
    magnitude: 0
  });

  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'velocity' | 'acceleration' | 'force'>('velocity');


  // Calculate acceleration magnitude
  const calculateAcceleration = () => {
    let magnitude = 0;

    if (data.method === 'force') {
      // Using Newton's Second Law: F = ma, so a = F/m
      magnitude = data.force / data.mass;
    } else if (data.method === 'velocity') {
      // Using kinematic equation: a = (v_f - v_i) / t
      magnitude = Math.abs(data.finalVelocity - data.initialVelocity) / data.timeInterval;
    } else if (data.method === 'components') {
      // Using vector components: |a| = √(a_x² + a_y² + a_z²)
      magnitude = Math.sqrt(
        Math.pow(data.accelerationX, 2) + 
        Math.pow(data.accelerationY, 2) + 
        Math.pow(data.accelerationZ, 2)
      );
    }

    setData(prev => ({
      ...prev,
      magnitude
    }));

    // Generate chart data
    const timeSteps = 20;
    const chartDataPoints: ChartData[] = [];
    
    for (let i = 0; i <= timeSteps; i++) {
      const time = (i / timeSteps) * data.timeInterval;
      let velocity = 0;
      let acceleration = 0;
      let force = 0;
      
      if (data.method === 'force') {
        acceleration = magnitude;
        velocity = data.initialVelocity + acceleration * time;
        force = data.force;
      } else if (data.method === 'velocity') {
        acceleration = magnitude;
        velocity = data.initialVelocity + acceleration * time;
        force = data.mass * acceleration;
      } else if (data.method === 'components') {
        acceleration = magnitude;
        velocity = data.initialVelocity + acceleration * time;
        force = data.mass * acceleration;
      }
      
      chartDataPoints.push({
        time: Math.round(time * 100) / 100,
        velocity: Math.round(velocity * 100) / 100,
        acceleration: Math.round(acceleration * 100) / 100,
        force: Math.round(force * 100) / 100
      });
    }
    
    setChartData(chartDataPoints);
    setIsCalculated(true);
  };

  // Copy to clipboard
  const copyToClipboard = (content: string) => {
    navigator.clipboard.writeText(content);
  };

  // Clear all
  const clearAll = () => {
    setData({
      method: 'force',
      mass: 1,
      force: 10,
      initialVelocity: 0,
      finalVelocity: 10,
      timeInterval: 1,
      accelerationX: 0,
      accelerationY: 0,
      accelerationZ: 0,
      magnitude: 0
    });
    setChartData([]);
    setIsCalculated(false);
  };

  // Custom tooltips
  const VelocityTooltip = ({ active, payload, label }: {
    active?: boolean;
    payload?: Array<{ value: number }>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Time: {label} s</p>
          <p className="text-sm">
            Velocity: <span className="font-medium">{payload[0].value} m/s</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const AccelerationTooltip = ({ active, payload, label }: {
    active?: boolean;
    payload?: Array<{ value: number }>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Time: {label} s</p>
          <p className="text-sm">
            Acceleration: <span className="font-medium">{payload[0].value} m/s²</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const ForceTooltip = ({ active, payload, label }: {
    active?: boolean;
    payload?: Array<{ value: number }>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Time: {label} s</p>
          <p className="text-sm">
            Force: <span className="font-medium">{payload[0].value} N</span>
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
            <h3 className="card-title">Magnitude of Acceleration Calculator</h3>
            <p className="text-base-content/70">Calculate acceleration magnitude using force, velocity change, or vector components</p>
            
            {/* Calculation Method */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Calculation Method</span>
              </label>
              <select
                value={data.method}
                onChange={(e) => setData({ ...data, method: e.target.value as 'force' | 'velocity' | 'components' })}
                className="select select-bordered w-full"
              >
                <option value="force">Force and Mass (F = ma)</option>
                <option value="velocity">Velocity Change (a = Δv/Δt)</option>
                <option value="components">Vector Components</option>
              </select>
              <div className="mt-2 text-sm text-base-content/50">
                Choose the method based on available data
              </div>
            </div>

            {/* Mass - shown for force method */}
            {data.method === 'force' && (
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Mass (kg)</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="number"
                  value={data.mass}
                  onChange={(e) => setData({ ...data, mass: Number(e.target.value) })}
                  placeholder="Enter mass"
                  className="input input-bordered w-full"
                  min="0.001"
                  step="0.001"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  Mass of the object in kilograms
                </div>
              </div>
            )}

            {/* Force - shown for force method */}
            {data.method === 'force' && (
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Force (N)</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="number"
                  value={data.force}
                  onChange={(e) => setData({ ...data, force: Number(e.target.value) })}
                  placeholder="Enter force"
                  className="input input-bordered w-full"
                  step="0.1"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  Net force acting on the object
                </div>
              </div>
            )}

            {/* Initial Velocity - shown for velocity method */}
            {data.method === 'velocity' && (
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Initial Velocity (m/s)</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="number"
                  value={data.initialVelocity}
                  onChange={(e) => setData({ ...data, initialVelocity: Number(e.target.value) })}
                  placeholder="Enter initial velocity"
                  className="input input-bordered w-full"
                  step="0.1"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  Initial velocity of the object
                </div>
              </div>
            )}

            {/* Final Velocity - shown for velocity method */}
            {data.method === 'velocity' && (
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Final Velocity (m/s)</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="number"
                  value={data.finalVelocity}
                  onChange={(e) => setData({ ...data, finalVelocity: Number(e.target.value) })}
                  placeholder="Enter final velocity"
                  className="input input-bordered w-full"
                  step="0.1"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  Final velocity of the object
                </div>
              </div>
            )}

            {/* Time Interval - shown for velocity method */}
            {data.method === 'velocity' && (
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Time Interval (s)</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="number"
                  value={data.timeInterval}
                  onChange={(e) => setData({ ...data, timeInterval: Number(e.target.value) })}
                  placeholder="Enter time interval"
                  className="input input-bordered w-full"
                  min="0.001"
                  step="0.001"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  Time over which velocity changes
                </div>
              </div>
            )}

            {/* Vector Components - shown for components method */}
            {data.method === 'components' && (
              <div className="space-y-3">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Acceleration X (m/s²)</span>
                  </label>
                  <input
                    type="number"
                    value={data.accelerationX}
                    onChange={(e) => setData({ ...data, accelerationX: Number(e.target.value) })}
                    placeholder="Enter X component"
                    className="input input-bordered w-full"
                    step="0.1"
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Acceleration Y (m/s²)</span>
                  </label>
                  <input
                    type="number"
                    value={data.accelerationY}
                    onChange={(e) => setData({ ...data, accelerationY: Number(e.target.value) })}
                    placeholder="Enter Y component"
                    className="input input-bordered w-full"
                    step="0.1"
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Acceleration Z (m/s²)</span>
                  </label>
                  <input
                    type="number"
                    value={data.accelerationZ}
                    onChange={(e) => setData({ ...data, accelerationZ: Number(e.target.value) })}
                    placeholder="Enter Z component"
                    className="input input-bordered w-full"
                    step="0.1"
                  />
                </div>
                <div className="mt-2 text-sm text-base-content/50">
                  Vector components of acceleration
                </div>
              </div>
            )}

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Method: ${data.method}\nAcceleration Magnitude: ${data.magnitude.toFixed(3)} m/s²\n${data.method === 'force' ? `Mass: ${data.mass} kg\nForce: ${data.force} N` : ''}${data.method === 'velocity' ? `Initial Velocity: ${data.initialVelocity} m/s\nFinal Velocity: ${data.finalVelocity} m/s\nTime: ${data.timeInterval} s` : ''}${data.method === 'components' ? `X: ${data.accelerationX} m/s²\nY: ${data.accelerationY} m/s²\nZ: ${data.accelerationZ} m/s²` : ''}`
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
                onClick={calculateAcceleration}
                className="btn btn-primary w-full btn-lg"
                disabled={
                  (data.method === 'force' && (data.mass <= 0 || data.force === 0)) ||
                  (data.method === 'velocity' && data.timeInterval <= 0) ||
                  (data.method === 'components' && (data.accelerationX === 0 && data.accelerationY === 0 && data.accelerationZ === 0))
                }
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Acceleration
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter data and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Results Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Acceleration Magnitude:</span>
                    <span className="font-bold text-lg text-primary">{data.magnitude.toFixed(3)} m/s²</span>
                  </div>
                  
                  {data.method === 'force' && (
                    <>
                      <div className="flex justify-between items-center">
                        <span className="text-base-content/70">Mass:</span>
                        <span className="font-semibold">{data.mass} kg</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-base-content/70">Force:</span>
                        <span className="font-semibold">{data.force} N</span>
                      </div>
                    </>
                  )}
                  
                  {data.method === 'velocity' && (
                    <>
                      <div className="flex justify-between items-center">
                        <span className="text-base-content/70">Initial Velocity:</span>
                        <span className="font-semibold">{data.initialVelocity} m/s</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-base-content/70">Final Velocity:</span>
                        <span className="font-semibold">{data.finalVelocity} m/s</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-base-content/70">Time Interval:</span>
                        <span className="font-semibold">{data.timeInterval} s</span>
                      </div>
                    </>
                  )}
                  
                  {data.method === 'components' && (
                    <>
                      <div className="flex justify-between items-center">
                        <span className="text-base-content/70">X Component:</span>
                        <span className="font-semibold">{data.accelerationX} m/s²</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-base-content/70">Y Component:</span>
                        <span className="font-semibold">{data.accelerationY} m/s²</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-base-content/70">Z Component:</span>
                        <span className="font-semibold">{data.accelerationZ} m/s²</span>
                      </div>
                    </>
                  )}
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
                      onClick={() => setActiveChart('velocity')}
                      className={`btn btn-xs ${activeChart === 'velocity' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Velocity
                    </button>
                    <button
                      onClick={() => setActiveChart('acceleration')}
                      className={`btn btn-xs ${activeChart === 'acceleration' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Acceleration
                    </button>
                    <button
                      onClick={() => setActiveChart('force')}
                      className={`btn btn-xs ${activeChart === 'force' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Force
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {activeChart === 'velocity' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={chartData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="time" />
                        <YAxis />
                        <Tooltip content={<VelocityTooltip />} />
                        <Line type="monotone" dataKey="velocity" stroke="#8884d8" strokeWidth={2} dot={false} />
                        <Legend />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'acceleration' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={chartData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="time" />
                        <YAxis />
                        <Tooltip content={<AccelerationTooltip />} />
                        <Area type="monotone" dataKey="acceleration" stroke="#82ca9d" fill="#82ca9d" />
                        <Legend />
                      </AreaChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'force' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={chartData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="time" />
                        <YAxis />
                        <Tooltip content={<ForceTooltip />} />
                        <Bar dataKey="force" fill="#ffc658" />
                        <Legend />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Physics Explanation */}
      {isCalculated && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Physics Explanation</h3>
            <div className="space-y-3 text-sm">
              <div className="bg-base-200/50 p-3 rounded-lg">
                <h4 className="font-semibold mb-2">Newton's Second Law</h4>
                <p className="text-base-content/80">
                  When using force and mass: F = ma, therefore a = F/m
                </p>
                <p className="font-mono text-primary mt-2">a = F / m</p>
                <p className="text-base-content/70 mt-2">
                  Where a is acceleration, F is net force, and m is mass.
                </p>
              </div>
              
              <div className="bg-base-200/50 p-3 rounded-lg">
                <h4 className="font-semibold mb-2">Kinematic Equation</h4>
                <p className="text-base-content/80">
                  When using velocity change: a = (v_f - v_i) / t
                </p>
                <p className="font-mono text-primary mt-2">a = (v_f - v_i) / Δt</p>
                <p className="text-base-content/70 mt-2">
                  Where v_f is final velocity, v_i is initial velocity, and Δt is time interval.
                </p>
              </div>
              
              <div className="bg-base-200/50 p-3 rounded-lg">
                <h4 className="font-semibold mb-2">Vector Magnitude</h4>
                <p className="text-base-content/80">
                  When using vector components: |a| = √(a_x² + a_y² + a_z²)
                </p>
                <p className="font-mono text-primary mt-2">|a| = √(a_x² + a_y² + a_z²)</p>
                <p className="text-base-content/70 mt-2">
                  Where a_x, a_y, a_z are the vector components of acceleration.
                </p>
              </div>
              
              <div className="bg-base-200/50 p-3 rounded-lg">
                <h4 className="font-semibold mb-2">Key Relationships</h4>
                <ul className="list-disc list-inside text-base-content/80 space-y-1">
                  <li>Acceleration is the rate of change of velocity</li>
                  <li>Force equals mass times acceleration (F = ma)</li>
                  <li>Acceleration can be positive (speeding up) or negative (slowing down)</li>
                  <li>Vector magnitude is always positive</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}