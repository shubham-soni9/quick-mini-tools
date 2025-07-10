"use client";

import { useState, useEffect } from 'react';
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
  Area,
  ScatterChart,
  Scatter
} from 'recharts';

interface ProjectileResult {
  timeOfFlight: number;
  maximumHeight: number;
  horizontalRange: number;
  finalVelocity: number;
  impactAngle: number;
  peakTime: number;
}

interface TrajectoryData {
  time: number;
  x: number;
  y: number;
  velocity: number;
  angle: number;
}

export default function TimeOfFlightCalculator() {
  const [inputs, setInputs] = useState({
    initialVelocity: 50, // m/s
    launchAngle: 45, // degrees
    initialHeight: 0, // m
    gravity: 9.81, // m/s²
    airResistance: 0, // drag coefficient
    windSpeed: 0, // m/s
    windDirection: 0, // degrees
    temperature: 15, // °C
    altitude: 0 // meters above sea level
  });

  const [result, setResult] = useState<ProjectileResult | null>(null);
  const [trajectoryData, setTrajectoryData] = useState<TrajectoryData[]>([]);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [activeChart, setActiveChart] = useState<'trajectory' | 'velocity' | 'height'>('trajectory');

  // Calculate projectile motion
  const calculateProjectileMotion = () => {
    const { 
      initialVelocity, launchAngle, initialHeight, gravity, 
      windSpeed, windDirection, temperature, altitude 
    } = inputs;

    // Convert angles to radians
    const angleRad = (launchAngle * Math.PI) / 180;
    const windDirectionRad = (windDirection * Math.PI) / 180;

    // Adjust gravity for altitude
    const adjustedGravity = gravity * Math.pow(6371000 / (6371000 + altitude), 2);

    // Air density adjustment for temperature and altitude (not used in current calculation)
    // const airDensity = 1.225 * Math.exp(-altitude / 8000) * 
    //                   (1 - (temperature - 15) * 0.003);

    // Initial velocity components
    const v0x = initialVelocity * Math.cos(angleRad);
    const v0y = initialVelocity * Math.sin(angleRad);

    // Wind effect on horizontal velocity
    const windEffectX = windSpeed * Math.cos(windDirectionRad);
    const windEffectY = windSpeed * Math.sin(windDirectionRad);

    // Time to reach maximum height
    const peakTime = v0y / adjustedGravity;

    // Maximum height
    const maximumHeight = initialHeight + (v0y * v0y) / (2 * adjustedGravity);

    // Time of flight (time to return to initial height)
    const timeOfFlight = (2 * v0y) / adjustedGravity + 
                        Math.sqrt(2 * initialHeight / adjustedGravity);

    // Horizontal range (simplified without air resistance)
    const horizontalRange = v0x * timeOfFlight + windEffectX * timeOfFlight;

    // Final velocity components
    const vfx = v0x + windEffectX;
    const vfy = v0y - adjustedGravity * timeOfFlight;

    // Final velocity magnitude
    const finalVelocity = Math.sqrt(vfx * vfx + vfy * vfy);

    // Impact angle
    const impactAngle = Math.atan2(Math.abs(vfy), vfx) * 180 / Math.PI;

    setResult({
      timeOfFlight,
      maximumHeight,
      horizontalRange,
      finalVelocity,
      impactAngle,
      peakTime
    });

    // Generate trajectory data for charts
    generateTrajectoryData(v0x, v0y, initialHeight, adjustedGravity, timeOfFlight, windEffectX, windEffectY);
  };

  // Generate trajectory data for charts
  const generateTrajectoryData = (
    v0x: number, v0y: number, initialHeight: number, gravity: number, 
    timeOfFlight: number, windEffectX: number, windEffectY: number
  ) => {
    const data: TrajectoryData[] = [];
    const timeSteps = 100;
    
    for (let i = 0; i <= timeSteps; i++) {
      const time = (timeOfFlight * i) / timeSteps;
      
      // Position components
      const x = (v0x + windEffectX) * time;
      const y = initialHeight + (v0y + windEffectY) * time - 0.5 * gravity * time * time;
      
      // Velocity components
      const vx = v0x + windEffectX;
      const vy = v0y + windEffectY - gravity * time;
      
      // Velocity magnitude
      const velocity = Math.sqrt(vx * vx + vy * vy);
      
      // Velocity angle
      const angle = Math.atan2(vy, vx) * 180 / Math.PI;
      
      if (y >= 0) { // Only include points above ground
        data.push({
          time,
          x,
          y,
          velocity,
          angle
        });
      }
    }

    setTrajectoryData(data);
  };

  // Clear all
  const clearAll = () => {
    setInputs({
      initialVelocity: 50,
      launchAngle: 45,
      initialHeight: 0,
      gravity: 9.81,
      airResistance: 0,
      windSpeed: 0,
      windDirection: 0,
      temperature: 15,
      altitude: 0
    });
    setResult(null);
    setTrajectoryData([]);
  };

  // Auto-calculate when inputs change
  useEffect(() => {
    if (inputs.initialVelocity > 0 && inputs.launchAngle >= 0 && inputs.launchAngle <= 90) {
      calculateProjectileMotion();
    }
  }, [inputs]);

  // Custom tooltip for charts
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Time: {label.toFixed(2)}s</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.value.toFixed(2)} {entry.dataKey === 'x' || entry.dataKey === 'y' ? 'm' : entry.dataKey === 'velocity' ? 'm/s' : '°'}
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
          <div className="card-body space-y-4">
            {/* Initial Velocity and Launch Angle - Side by side on larger screens */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Initial Velocity */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Initial Velocity</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={inputs.initialVelocity}
                    onChange={(e) => setInputs({ ...inputs, initialVelocity: Number(e.target.value) })}
                    placeholder="Enter initial velocity"
                    className="input input-bordered w-full"
                    min="1"
                    max="1000"
                    step="1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    Initial velocity in m/s
                  </div>
                </div>
              </div>

              {/* Launch Angle */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Launch Angle</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={inputs.launchAngle}
                    onChange={(e) => setInputs({ ...inputs, launchAngle: Number(e.target.value) })}
                    placeholder="Enter launch angle"
                    className="input input-bordered w-full"
                    min="0"
                    max="90"
                    step="1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    Launch angle in degrees (0-90°)
                  </div>
                </div>
              </div>
            </div>

            {/* Initial Height and Gravity */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Initial Height</span>
                  </label>
                  <input
                    type="number"
                    value={inputs.initialHeight}
                    onChange={(e) => setInputs({ ...inputs, initialHeight: Number(e.target.value) })}
                    placeholder="Enter initial height"
                    className="input input-bordered w-full"
                    min="0"
                    max="10000"
                    step="1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    Starting height in meters
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Gravity</span>
                  </label>
                  <input
                    type="number"
                    value={inputs.gravity}
                    onChange={(e) => setInputs({ ...inputs, gravity: Number(e.target.value) })}
                    placeholder="Enter gravity"
                    className="input input-bordered w-full"
                    min="1"
                    max="20"
                    step="0.01"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    Gravitational acceleration in m/s²
                  </div>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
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
                {/* Wind Speed and Direction */}
                <div className="flex flex-col lg:flex-row gap-4">
                  <div className="w-full lg:w-1/2">
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-medium text-base-content">Wind Speed</span>
                      </label>
                      <input
                        type="number"
                        value={inputs.windSpeed}
                        onChange={(e) => setInputs({ ...inputs, windSpeed: Number(e.target.value) })}
                        placeholder="Enter wind speed"
                        className="input input-bordered w-full"
                        min="0"
                        max="50"
                        step="0.1"
                      />
                      <div className="mt-2 text-sm text-base-content/50">
                        Wind speed in m/s
                      </div>
                    </div>
                  </div>

                  <div className="w-full lg:w-1/2">
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-medium text-base-content">Wind Direction</span>
                      </label>
                      <input
                        type="number"
                        value={inputs.windDirection}
                        onChange={(e) => setInputs({ ...inputs, windDirection: Number(e.target.value) })}
                        placeholder="Enter wind direction"
                        className="input input-bordered w-full"
                        min="0"
                        max="360"
                        step="1"
                      />
                      <div className="mt-2 text-sm text-base-content/50">
                        Wind direction in degrees (0-360°)
                      </div>
                    </div>
                  </div>
                </div>

                {/* Temperature and Altitude */}
                <div className="flex flex-col lg:flex-row gap-4">
                  <div className="w-full lg:w-1/2">
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-medium text-base-content">Temperature</span>
                      </label>
                      <input
                        type="number"
                        value={inputs.temperature}
                        onChange={(e) => setInputs({ ...inputs, temperature: Number(e.target.value) })}
                        placeholder="Enter temperature"
                        className="input input-bordered w-full"
                        min="-50"
                        max="50"
                        step="1"
                      />
                      <div className="mt-2 text-sm text-base-content/50">
                        Air temperature in °C
                      </div>
                    </div>
                  </div>

                  <div className="w-full lg:w-1/2">
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-medium text-base-content">Altitude</span>
                      </label>
                      <input
                        type="number"
                        value={inputs.altitude}
                        onChange={(e) => setInputs({ ...inputs, altitude: Number(e.target.value) })}
                        placeholder="Enter altitude"
                        className="input input-bordered w-full"
                        min="0"
                        max="10000"
                        step="100"
                      />
                      <div className="mt-2 text-sm text-base-content/50">
                        Altitude above sea level in meters
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Results Section - Right Side */}
        <div className="space-y-3">
          {/* Results Summary */}
          {result && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Projectile Motion Results</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Time of Flight:</span>
                    <span className="font-bold text-lg text-primary">{result.timeOfFlight.toFixed(2)}s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Maximum Height:</span>
                    <span className="font-semibold">{result.maximumHeight.toFixed(1)} m</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Horizontal Range:</span>
                    <span className="font-semibold">{result.horizontalRange.toFixed(1)} m</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Final Velocity:</span>
                    <span className="font-semibold">{result.finalVelocity.toFixed(1)} m/s</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Peak Time:</span>
                    <span className="font-semibold text-warning">{result.peakTime.toFixed(2)}s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Impact Angle:</span>
                    <span className="font-semibold">{result.impactAngle.toFixed(1)}°</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {result && trajectoryData.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="card-title text-base">Trajectory Analysis</h3>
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
                      onClick={() => setActiveChart('height')}
                      className={`btn btn-xs ${activeChart === 'height' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Height
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {activeChart === 'trajectory' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <ScatterChart
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis 
                          dataKey="x" 
                          type="number"
                          tickFormatter={(value) => `${value.toFixed(0)} m`}
                        />
                        <YAxis 
                          dataKey="y" 
                          type="number"
                          tickFormatter={(value) => `${value.toFixed(0)} m`}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Scatter data={trajectoryData} fill="#0088FE" />
                        <Legend />
                      </ScatterChart>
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
                        <XAxis dataKey="time" />
                        <YAxis 
                          tickFormatter={(value) => `${value.toFixed(1)} m/s`}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Line type="monotone" dataKey="velocity" stroke="#FF8042" strokeWidth={2} dot={false} />
                        <Legend />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'height' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={trajectoryData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="time" />
                        <YAxis 
                          tickFormatter={(value) => `${value.toFixed(0)} m`}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Area type="monotone" dataKey="y" stroke="#8884d8" fill="#8884d8" />
                        <Legend />
                      </AreaChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Instructions */}
          {!result && (
            <div className="card bg-base-100">
              <div className="card-body">
                <h3 className="card-title text-base">Instructions</h3>
                <div className="space-y-2 text-sm text-base-content/70">
                  <p>• Enter initial velocity and launch angle</p>
                  <p>• Adjust initial height and gravity as needed</p>
                  <p>• Use advanced options for wind and environmental factors</p>
                  <p>• Results show time of flight, range, and trajectory analysis</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}