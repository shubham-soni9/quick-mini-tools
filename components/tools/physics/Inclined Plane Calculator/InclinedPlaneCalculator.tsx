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

interface InclinedPlaneData {
  mass: number;
  angle: number;
  coefficientOfFriction: number;
  height: number;
  length: number;
  gravity: number;
  normalForce: number;
  parallelForce: number;
  frictionalForce: number;
  netForce: number;
  acceleration: number;
  timeToBottom: number;
  finalVelocity: number;
}

interface ChartData {
  distance: number;
  velocity: number;
  acceleration: number;
  force: number;
  height: number;
}

type InclinedPlaneCalculatorProps = {
  initialAngle?: number;
  initialMass?: number;
};

export default function InclinedPlaneCalculator({ 
  initialAngle = 30,
  initialMass = 1
}: InclinedPlaneCalculatorProps): React.JSX.Element {
  const [data, setData] = useState<InclinedPlaneData>({
    mass: initialMass,
    angle: initialAngle,
    coefficientOfFriction: 0.2,
    height: 2,
    length: 4,
    gravity: 9.81,
    normalForce: 0,
    parallelForce: 0,
    frictionalForce: 0,
    netForce: 0,
    acceleration: 0,
    timeToBottom: 0,
    finalVelocity: 0
  });

  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'velocity' | 'acceleration' | 'force' | 'height'>('velocity');


  // Calculate inclined plane physics
  const calculateInclinedPlane = () => {
    const angleRad = (data.angle * Math.PI) / 180;
    const gravity = data.gravity;
    
    // Calculate forces
    const normalForce = data.mass * gravity * Math.cos(angleRad);
    const parallelForce = data.mass * gravity * Math.sin(angleRad);
    const frictionalForce = data.coefficientOfFriction * normalForce;
    const netForce = parallelForce - frictionalForce;
    
    // Calculate acceleration
    const acceleration = netForce / data.mass;
    
    // Calculate time to bottom using kinematic equation
    // s = ut + (1/2)at², where u = 0 (starting from rest)
    // s = (1/2)at²
    // t = √(2s/a)
    const timeToBottom = Math.sqrt((2 * data.length) / Math.abs(acceleration));
    
    // Calculate final velocity using v = u + at
    const finalVelocity = acceleration * timeToBottom;

    setData(prev => ({
      ...prev,
      normalForce,
      parallelForce,
      frictionalForce,
      netForce,
      acceleration,
      timeToBottom,
      finalVelocity
    }));

    // Generate chart data
    const distanceSteps = 20;
    const chartDataPoints: ChartData[] = [];
    
    for (let i = 0; i <= distanceSteps; i++) {
      const distance = (i / distanceSteps) * data.length;
      const time = Math.sqrt((2 * distance) / Math.abs(acceleration));
      const velocity = acceleration * time;
      const height = data.height - (distance * Math.sin(angleRad));
      
      chartDataPoints.push({
        distance: Math.round(distance * 100) / 100,
        velocity: Math.round(velocity * 100) / 100,
        acceleration: Math.round(acceleration * 100) / 100,
        force: Math.round(netForce * 100) / 100,
        height: Math.round(height * 100) / 100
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
      mass: initialMass,
      angle: initialAngle,
      coefficientOfFriction: 0.2,
      height: 2,
      length: 4,
      gravity: 9.81,
      normalForce: 0,
      parallelForce: 0,
      frictionalForce: 0,
      netForce: 0,
      acceleration: 0,
      timeToBottom: 0,
      finalVelocity: 0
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
          <p className="font-semibold">Distance: {label} m</p>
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
          <p className="font-semibold">Distance: {label} m</p>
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
          <p className="font-semibold">Distance: {label} m</p>
          <p className="text-sm">
            Net Force: <span className="font-medium">{payload[0].value} N</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const HeightTooltip = ({ active, payload, label }: {
    active?: boolean;
    payload?: Array<{ value: number }>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Distance: {label} m</p>
          <p className="text-sm">
            Height: <span className="font-medium">{payload[0].value} m</span>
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
            <h3 className="card-title">Inclined Plane Calculator</h3>
            <p className="text-base-content/70">Calculate motion on an inclined plane with friction</p>
            
            {/* Mass */}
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

            {/* Angle */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Angle (degrees)</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={data.angle}
                onChange={(e) => setData({ ...data, angle: Number(e.target.value) })}
                placeholder="Enter angle"
                className="input input-bordered w-full"
                min="0"
                max="90"
                step="0.1"
              />
              <div className="mt-2 text-sm text-base-content/50">
                Angle of the inclined plane in degrees
              </div>
            </div>

            {/* Coefficient of Friction */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Coefficient of Friction</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={data.coefficientOfFriction}
                onChange={(e) => setData({ ...data, coefficientOfFriction: Number(e.target.value) })}
                placeholder="Enter coefficient of friction"
                className="input input-bordered w-full"
                min="0"
                max="2"
                step="0.01"
              />
              <div className="mt-2 text-sm text-base-content/50">
                Friction coefficient between object and surface
              </div>
            </div>

            {/* Height */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Height (m)</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={data.height}
                onChange={(e) => setData({ ...data, height: Number(e.target.value) })}
                placeholder="Enter height"
                className="input input-bordered w-full"
                min="0.001"
                step="0.001"
              />
              <div className="mt-2 text-sm text-base-content/50">
                Vertical height of the inclined plane
              </div>
            </div>

            {/* Length */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Length (m)</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={data.length}
                onChange={(e) => setData({ ...data, length: Number(e.target.value) })}
                placeholder="Enter length"
                className="input input-bordered w-full"
                min="0.001"
                step="0.001"
              />
              <div className="mt-2 text-sm text-base-content/50">
                Length of the inclined plane surface
              </div>
            </div>

            {/* Gravity */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Gravity (m/s²)</span>
              </label>
              <input
                type="number"
                value={data.gravity}
                onChange={(e) => setData({ ...data, gravity: Number(e.target.value) })}
                placeholder="Enter gravity"
                className="input input-bordered w-full"
                min="0.1"
                step="0.01"
              />
              <div className="mt-2 text-sm text-base-content/50">
                Gravitational acceleration (9.81 m/s² on Earth)
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Mass: ${data.mass} kg\nAngle: ${data.angle}°\nCoefficient of Friction: ${data.coefficientOfFriction}\nHeight: ${data.height} m\nLength: ${data.length} m\nNormal Force: ${data.normalForce.toFixed(3)} N\nParallel Force: ${data.parallelForce.toFixed(3)} N\nFrictional Force: ${data.frictionalForce.toFixed(3)} N\nNet Force: ${data.netForce.toFixed(3)} N\nAcceleration: ${data.acceleration.toFixed(3)} m/s²\nTime to Bottom: ${data.timeToBottom.toFixed(3)} s\nFinal Velocity: ${data.finalVelocity.toFixed(3)} m/s`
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
                onClick={calculateInclinedPlane}
                className="btn btn-primary w-full btn-lg"
                disabled={data.mass <= 0 || data.angle <= 0 || data.angle >= 90 || data.height <= 0 || data.length <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Motion
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter plane details and click Calculate to see results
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
                    <span className="text-base-content/70">Acceleration:</span>
                    <span className="font-bold text-lg text-primary">{data.acceleration.toFixed(3)} m/s²</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Time to Bottom:</span>
                    <span className="font-semibold text-success">{data.timeToBottom.toFixed(3)} s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Final Velocity:</span>
                    <span className="font-semibold text-warning">{data.finalVelocity.toFixed(3)} m/s</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Normal Force:</span>
                    <span className="font-semibold">{data.normalForce.toFixed(3)} N</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Parallel Force:</span>
                    <span className="font-semibold">{data.parallelForce.toFixed(3)} N</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Frictional Force:</span>
                    <span className="font-semibold text-error">{data.frictionalForce.toFixed(3)} N</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Net Force:</span>
                    <span className="font-semibold text-info">{data.netForce.toFixed(3)} N</span>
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
                    <button
                      onClick={() => setActiveChart('height')}
                      className={`btn btn-xs ${activeChart === 'height' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Height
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
                        <XAxis dataKey="distance" />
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
                        <XAxis dataKey="distance" />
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
                        <XAxis dataKey="distance" />
                        <YAxis />
                        <Tooltip content={<ForceTooltip />} />
                        <Bar dataKey="force" fill="#ffc658" />
                        <Legend />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'height' && (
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
                        <XAxis dataKey="distance" />
                        <YAxis />
                        <Tooltip content={<HeightTooltip />} />
                        <Line type="monotone" dataKey="height" stroke="#ff7300" strokeWidth={2} dot={false} />
                        <Legend />
                      </LineChart>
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
                <h4 className="font-semibold mb-2">Forces on Inclined Plane</h4>
                <p className="text-base-content/80">
                  The object experiences three main forces:
                </p>
                <ul className="list-disc list-inside text-base-content/80 space-y-1 mt-2">
                  <li>Normal Force (N) = mg cos(θ)</li>
                  <li>Parallel Force (F_parallel) = mg sin(θ)</li>
                  <li>Frictional Force (F_friction) = μN</li>
                </ul>
                <p className="font-mono text-primary mt-2">F_net = F_parallel - F_friction</p>
              </div>
              
              <div className="bg-base-200/50 p-3 rounded-lg">
                <h4 className="font-semibold mb-2">Acceleration</h4>
                <p className="text-base-content/80">
                  Using Newton's Second Law: F = ma
                </p>
                <p className="font-mono text-primary mt-2">a = F_net / m</p>
                <p className="text-base-content/70 mt-2">
                  Where a is acceleration, F_net is net force, and m is mass.
                </p>
              </div>
              
              <div className="bg-base-200/50 p-3 rounded-lg">
                <h4 className="font-semibold mb-2">Motion Equations</h4>
                <p className="text-base-content/80">
                  For motion starting from rest:
                </p>
                <p className="font-mono text-primary mt-2">s = (1/2)at²</p>
                <p className="font-mono text-primary">v = at</p>
                <p className="text-base-content/70 mt-2">
                  Where s is distance, t is time, and v is velocity.
                </p>
              </div>
              
              <div className="bg-base-200/50 p-3 rounded-lg">
                <h4 className="font-semibold mb-2">Key Relationships</h4>
                <ul className="list-disc list-inside text-base-content/80 space-y-1">
                  <li>As angle increases, parallel force increases</li>
                  <li>As friction increases, net force decreases</li>
                  <li>If μ ≥ tan(θ), object won't slide (static friction)</li>
                  <li>Time to bottom depends on length and acceleration</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}