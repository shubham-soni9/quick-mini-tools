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

interface ProjectileData {
  initialVelocity: number;
  angle: number;
  initialHeight: number;
  gravity: number;
  maximumHeight: number;
  timeToMaxHeight: number;
  totalTime: number;
  range: number;
  finalVelocity: number;
  horizontalVelocity: number;
  verticalVelocity: number;
}

interface TrajectoryPoint {
  time: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  velocity: number;
}

type ProjectileMotionCalculatorProps = {
  initialVelocity?: number;
  initialAngle?: number;
};

export default function ProjectileMotionCalculator({ 
  initialVelocity = 50,
  initialAngle = 45
}: ProjectileMotionCalculatorProps) {
  const [projectileData, setProjectileData] = useState<ProjectileData>({
    initialVelocity: initialVelocity,
    angle: initialAngle,
    initialHeight: 0,
    gravity: 9.81,
    maximumHeight: 0,
    timeToMaxHeight: 0,
    totalTime: 0,
    range: 0,
    finalVelocity: 0,
    horizontalVelocity: 0,
    verticalVelocity: 0
  });

  const [trajectoryData, setTrajectoryData] = useState<TrajectoryPoint[]>([]);
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'trajectory' | 'velocity' | 'components'>('trajectory');
  const [copied, setCopied] = useState(false);

  // Calculate maximum height: h_max = h_0 + (v_0^2 * sin^2(θ)) / (2g)
  const calculateMaximumHeight = (v0: number, angle: number, h0: number, g: number): number => {
    const angleRad = (angle * Math.PI) / 180;
    const sinSquared = Math.pow(Math.sin(angleRad), 2);
    const maxHeight = h0 + (Math.pow(v0, 2) * sinSquared) / (2 * g);
    return Math.round(maxHeight * 100) / 100;
  };

  // Calculate time to maximum height: t = (v_0 * sin(θ)) / g
  const calculateTimeToMaxHeight = (v0: number, angle: number, g: number): number => {
    const angleRad = (angle * Math.PI) / 180;
    const time = (v0 * Math.sin(angleRad)) / g;
    return Math.round(time * 100) / 100;
  };

  // Calculate total time of flight: t_total = (v_0 * sin(θ) + sqrt((v_0 * sin(θ))^2 + 2gh_0)) / g
  const calculateTotalTime = (v0: number, angle: number, h0: number, g: number): number => {
    const angleRad = (angle * Math.PI) / 180;
    const v0Sin = v0 * Math.sin(angleRad);
    const discriminant = Math.pow(v0Sin, 2) + 2 * g * h0;
    const totalTime = (v0Sin + Math.sqrt(discriminant)) / g;
    return Math.round(totalTime * 100) / 100;
  };

  // Calculate range: R = v_0 * cos(θ) * t_total
  const calculateRange = (v0: number, angle: number, totalTime: number): number => {
    const angleRad = (angle * Math.PI) / 180;
    const range = v0 * Math.cos(angleRad) * totalTime;
    return Math.round(range * 100) / 100;
  };

  // Calculate velocity components
  const calculateVelocityComponents = (v0: number, angle: number, g: number, totalTime: number) => {
    const angleRad = (angle * Math.PI) / 180;
    const vx = v0 * Math.cos(angleRad);
    const vy = v0 * Math.sin(angleRad) - g * totalTime;
    const finalVelocity = Math.sqrt(Math.pow(vx, 2) + Math.pow(vy, 2));
    
    return {
      horizontalVelocity: Math.round(vx * 100) / 100,
      verticalVelocity: Math.round(vy * 100) / 100,
      finalVelocity: Math.round(finalVelocity * 100) / 100
    };
  };

  // Generate trajectory data points
  const generateTrajectoryData = (v0: number, angle: number, h0: number, g: number, totalTime: number): TrajectoryPoint[] => {
    const angleRad = (angle * Math.PI) / 180;
    const v0x = v0 * Math.cos(angleRad);
    const v0y = v0 * Math.sin(angleRad);
    const points: TrajectoryPoint[] = [];
    
    const timeStep = totalTime / 100; // 100 points for smooth curve
    
    for (let i = 0; i <= 100; i++) {
      const time = i * timeStep;
      const x = v0x * time;
      const y = h0 + v0y * time - 0.5 * g * Math.pow(time, 2);
      const vy = v0y - g * time;
      const velocity = Math.sqrt(Math.pow(v0x, 2) + Math.pow(vy, 2));
      
      if (y >= 0) { // Only include points above ground
        points.push({
          time: Math.round(time * 100) / 100,
          x: Math.round(x * 100) / 100,
          y: Math.round(y * 100) / 100,
          vx: Math.round(v0x * 100) / 100,
          vy: Math.round(vy * 100) / 100,
          velocity: Math.round(velocity * 100) / 100
        });
      }
    }
    
    return points;
  };

  // Calculate projectile motion
  const calculateProjectile = () => {
    const { initialVelocity, angle, initialHeight, gravity } = projectileData;
    
    if (initialVelocity <= 0 || angle < 0 || angle > 90) {
      return;
    }

    const maxHeight = calculateMaximumHeight(initialVelocity, angle, initialHeight, gravity);
    const timeToMax = calculateTimeToMaxHeight(initialVelocity, angle, gravity);
    const totalTime = calculateTotalTime(initialVelocity, angle, initialHeight, gravity);
    const range = calculateRange(initialVelocity, angle, totalTime);
    const velocityComponents = calculateVelocityComponents(initialVelocity, angle, gravity, totalTime);
    
    const trajectory = generateTrajectoryData(initialVelocity, angle, initialHeight, gravity, totalTime);
    
    setProjectileData(prev => ({
      ...prev,
      maximumHeight: maxHeight,
      timeToMaxHeight: timeToMax,
      totalTime: totalTime,
      range: range,
      finalVelocity: velocityComponents.finalVelocity,
      horizontalVelocity: velocityComponents.horizontalVelocity,
      verticalVelocity: velocityComponents.verticalVelocity
    }));
    
    setTrajectoryData(trajectory);
    setIsCalculated(true);
  };

  // Copy results to clipboard
  const copyToClipboard = () => {
    const content = `Projectile Motion Analysis Results:
Initial Velocity: ${projectileData.initialVelocity} m/s
Launch Angle: ${projectileData.angle}°
Initial Height: ${projectileData.initialHeight} m
Maximum Height: ${projectileData.maximumHeight} m
Time to Max Height: ${projectileData.timeToMaxHeight} s
Total Time of Flight: ${projectileData.totalTime} s
Range: ${projectileData.range} m
Final Velocity: ${projectileData.finalVelocity} m/s
Horizontal Velocity: ${projectileData.horizontalVelocity} m/s
Vertical Velocity: ${projectileData.verticalVelocity} m/s`;
    
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Clear all
  const clearAll = () => {
    setProjectileData({
      initialVelocity: 0,
      angle: 0,
      initialHeight: 0,
      gravity: 9.81,
      maximumHeight: 0,
      timeToMaxHeight: 0,
      totalTime: 0,
      range: 0,
      finalVelocity: 0,
      horizontalVelocity: 0,
      verticalVelocity: 0
    });
    setTrajectoryData([]);
    setIsCalculated(false);
  };

  // Custom tooltip for trajectory chart
  const TrajectoryTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Time: {label} s</p>
          <p className="text-sm">X Position: {payload[0].value} m</p>
          <p className="text-sm">Y Position: {payload[1].value} m</p>
        </div>
      );
    }
    return null;
  };

  // Custom tooltip for velocity chart
  const VelocityTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Time: {label} s</p>
          <p className="text-sm">Velocity: {payload[0].value} m/s</p>
        </div>
      );
    }
    return null;
  };

  // Custom tooltip for velocity components chart
  const ComponentsTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Time: {label} s</p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-blue-500 mr-1"></span>
            Horizontal: {payload[0].value} m/s
          </p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-orange-500 mr-1"></span>
            Vertical: {payload[1].value} m/s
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
                    value={projectileData.initialVelocity}
                    onChange={(e) => setProjectileData({ ...projectileData, initialVelocity: Number(e.target.value) })}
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
                    value={projectileData.angle}
                    onChange={(e) => setProjectileData({ ...projectileData, angle: Number(e.target.value) })}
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
                    value={projectileData.initialHeight}
                    onChange={(e) => setProjectileData({ ...projectileData, initialHeight: Number(e.target.value) })}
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
                    value={projectileData.gravity}
                    onChange={(e) => setProjectileData({ ...projectileData, gravity: Number(e.target.value) })}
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
                onClick={calculateProjectile}
                className="btn btn-primary w-full btn-lg"
                disabled={projectileData.initialVelocity <= 0 || projectileData.angle < 0 || projectileData.angle > 90}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Analyze Projectile Motion
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter projectile parameters and click Analyze to see results
                </p>
              )}
            </div>
          </div>

          {/* Results Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Projectile Motion Analysis</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Maximum Height:</span>
                    <span className="font-bold text-lg text-primary">{projectileData.maximumHeight} m</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Range:</span>
                    <span className="font-semibold">{projectileData.range} m</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Time to Max Height:</span>
                    <span className="font-semibold">{projectileData.timeToMaxHeight} s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Time of Flight:</span>
                    <span className="font-semibold">{projectileData.totalTime} s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Final Velocity:</span>
                    <span className="font-semibold text-warning">{projectileData.finalVelocity} m/s</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Horizontal Velocity:</span>
                    <span className="font-semibold">{projectileData.horizontalVelocity} m/s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Vertical Velocity:</span>
                    <span className="font-semibold">{projectileData.verticalVelocity} m/s</span>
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
                    <p className="font-semibold mb-2">Maximum Height:</p>
                    <p className="font-mono">h_max = h₀ + (v₀² × sin²(θ)) / (2g)</p>
                    <p className="text-base-content/60 mt-1">
                      Where h₀ is initial height, v₀ is initial velocity, θ is launch angle, and g is gravity
                    </p>
                  </div>
                  <div className="bg-base-200 p-3 rounded-lg">
                    <p className="font-semibold mb-2">Range:</p>
                    <p className="font-mono">R = v₀ × cos(θ) × t_total</p>
                    <p className="text-base-content/60 mt-1">
                      Horizontal distance traveled before hitting the ground
                    </p>
                  </div>
                  <div className="bg-base-200 p-3 rounded-lg">
                    <p className="font-semibold mb-2">Time of Flight:</p>
                    <p className="font-mono">t_total = (v₀ × sin(θ) + √((v₀ × sin(θ))² + 2gh₀)) / g</p>
                    <p className="text-base-content/60 mt-1">
                      Total time from launch to impact
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Charts Section - Only show when calculated */}
      {isCalculated && trajectoryData.length > 0 && (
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
                  onClick={() => setActiveChart('components')}
                  className={`btn btn-xs ${activeChart === 'components' ? 'btn-primary' : 'btn-ghost'}`}
                >
                  Components
                </button>
              </div>
            </div>
            
            <div className="h-64">
              {activeChart === 'trajectory' && (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={trajectoryData}
                    margin={{
                      top: 10,
                      right: 30,
                      left: 0,
                      bottom: 0,
                    }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="x" name="Distance (m)" />
                    <YAxis dataKey="y" name="Height (m)" />
                    <Tooltip content={<TrajectoryTooltip />} />
                    <Line type="monotone" dataKey="y" stroke="#8884d8" strokeWidth={2} dot={false} name="Height" />
                    <Legend />
                  </LineChart>
                </ResponsiveContainer>
              )}
              
              {activeChart === 'velocity' && (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={trajectoryData}
                    margin={{
                      top: 10,
                      right: 30,
                      left: 0,
                      bottom: 0,
                    }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" name="Time (s)" />
                    <YAxis name="Velocity (m/s)" />
                    <Tooltip content={<VelocityTooltip />} />
                    <Line type="monotone" dataKey="velocity" stroke="#82ca9d" strokeWidth={2} dot={false} name="Velocity" />
                    <Legend />
                  </LineChart>
                </ResponsiveContainer>
              )}
              
              {activeChart === 'components' && (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={trajectoryData}
                    margin={{
                      top: 10,
                      right: 30,
                      left: 0,
                      bottom: 0,
                    }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" name="Time (s)" />
                    <YAxis name="Velocity (m/s)" />
                    <Tooltip content={<ComponentsTooltip />} />
                    <Line type="monotone" dataKey="vx" stroke="#0088FE" strokeWidth={2} dot={false} name="Horizontal" />
                    <Line type="monotone" dataKey="vy" stroke="#FF8042" strokeWidth={2} dot={false} name="Vertical" />
                    <Legend />
                  </LineChart>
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
                <strong>Projectile Motion</strong> is the motion of an object thrown or projected into the air, subject to only the acceleration of gravity. The path that the object follows is called its trajectory.
              </p>
              <p className="text-base-content/80">
                <strong>Key Concepts:</strong>
              </p>
              <ul className="list-disc list-inside space-y-1 text-base-content/70">
                <li>The horizontal and vertical motions are independent of each other</li>
                <li>Horizontal velocity remains constant (ignoring air resistance)</li>
                <li>Vertical velocity changes due to gravity</li>
                <li>Maximum height occurs when vertical velocity becomes zero</li>
                <li>The trajectory is a parabola</li>
                <li>For maximum range on level ground, the optimal launch angle is 45°</li>
              </ul>
              <p className="text-base-content/80">
                <strong>Applications:</strong> Ballistics, sports analysis, engineering design, and understanding motion in physics.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}