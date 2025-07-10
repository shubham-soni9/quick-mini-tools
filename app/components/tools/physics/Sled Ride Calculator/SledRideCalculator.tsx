"use client";

import { useState, useEffect } from 'react';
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

interface SledRideResult {
  finalSpeed: number;
  rideTime: number;
  distance: number;
  acceleration: number;
  safetyFactor: number;
  isSafe: boolean;
  maxSafeAngle: number;
}

interface RideData {
  time: number;
  speed: number;
  distance: number;
  acceleration: number;
}

export default function SledRideCalculator() {
  const [inputs, setInputs] = useState({
    slopeAngle: 15, // degrees
    slopeLength: 100, // meters
    frictionCoefficient: 0.1, // snow/ice friction
    riderWeight: 70, // kg
    sledWeight: 5, // kg
    airResistance: 0.5, // drag coefficient
    slopeCondition: 'packed-snow', // packed-snow, ice, powder, wet
    temperature: -5, // °C
    windSpeed: 0, // km/h
    slopeObstacles: 'none' // none, few, many
  });

  const [result, setResult] = useState<SledRideResult | null>(null);
  const [rideData, setRideData] = useState<RideData[]>([]);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [activeChart, setActiveChart] = useState<'speed' | 'distance' | 'acceleration'>('speed');

  // Friction coefficients for different slope conditions
  const frictionCoefficients = {
    'packed-snow': 0.1,
    'ice': 0.05,
    'powder': 0.15,
    'wet': 0.2
  };

  // Safety thresholds
  const safetyThresholds = {
    maxSpeed: 30, // m/s (about 108 km/h)
    maxAcceleration: 15, // m/s²
    maxAngle: 45 // degrees
  };

  // Calculate sled ride physics
  const calculateSledRide = () => {
    const { 
      slopeAngle, slopeLength, frictionCoefficient, riderWeight, sledWeight,
      airResistance, slopeCondition, temperature, windSpeed, slopeObstacles 
    } = inputs;

    // Convert angles to radians
    const angleRad = (slopeAngle * Math.PI) / 180;

    // Total mass
    const totalMass = riderWeight + sledWeight;

    // Gravity component along slope
    const gravityComponent = 9.81 * Math.sin(angleRad);

    // Friction force
    const frictionForce = frictionCoefficients[slopeCondition as keyof typeof frictionCoefficients] * 9.81 * Math.cos(angleRad);

    // Net acceleration
    const acceleration = gravityComponent - frictionForce;

    // Air density (varies with temperature)
    const airDensity = 1.225 * (1 - (temperature + 273.15 - 288.15) / 288.15);

    // Time to reach bottom (simplified calculation)
    const rideTime = Math.sqrt((2 * slopeLength) / acceleration);

    // Final speed (without air resistance)
    const finalSpeedNoAir = acceleration * rideTime;

    // Air resistance effect (simplified)
    const airResistanceFactor = 1 - (airResistance * airDensity * finalSpeedNoAir * finalSpeedNoAir) / (2 * totalMass * 9.81);
    const finalSpeed = Math.min(finalSpeedNoAir * airResistanceFactor, finalSpeedNoAir);

    // Distance traveled
    const distance = slopeLength;

    // Safety assessment
    const speedSafety = finalSpeed <= safetyThresholds.maxSpeed;
    const accelerationSafety = acceleration <= safetyThresholds.maxAcceleration;
    const angleSafety = slopeAngle <= safetyThresholds.maxAngle;

    // Obstacle factor
    const obstacleFactor = slopeObstacles === 'none' ? 1 : slopeObstacles === 'few' ? 0.8 : 0.5;

    // Wind factor
    const windFactor = 1 - (windSpeed / 100);

    // Overall safety factor (0-1, higher is safer)
    const safetyFactor = (speedSafety ? 0.4 : 0) + 
                        (accelerationSafety ? 0.3 : 0) + 
                        (angleSafety ? 0.3 : 0) * 
                        obstacleFactor * 
                        windFactor;

    const isSafe = safetyFactor > 0.6;

    // Maximum safe angle calculation
    const maxSafeAngle = Math.min(
      Math.asin(safetyThresholds.maxAcceleration / 9.81) * 180 / Math.PI,
      safetyThresholds.maxAngle
    );

    setResult({
      finalSpeed,
      rideTime,
      distance,
      acceleration,
      safetyFactor,
      isSafe,
      maxSafeAngle
    });

    // Generate ride data for charts
    const data: RideData[] = [];
    const timeSteps = 50;
    
    for (let i = 0; i <= timeSteps; i++) {
      const time = (rideTime * i) / timeSteps;
      const speed = acceleration * time;
      const distance = 0.5 * acceleration * time * time;
      
      if (distance <= slopeLength) {
        data.push({
          time,
          speed: Math.min(speed, finalSpeed),
          distance,
          acceleration
        });
      }
    }

    setRideData(data);
  };

  // Clear all
  const clearAll = () => {
    setInputs({
      slopeAngle: 15,
      slopeLength: 100,
      frictionCoefficient: 0.1,
      riderWeight: 70,
      sledWeight: 5,
      airResistance: 0.5,
      slopeCondition: 'packed-snow',
      temperature: -5,
      windSpeed: 0,
      slopeObstacles: 'none'
    });
    setResult(null);
    setRideData([]);
  };

  // Auto-calculate when inputs change
  useEffect(() => {
    if (inputs.slopeAngle > 0 && inputs.slopeLength > 0) {
      calculateSledRide();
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
              {entry.name}: {entry.value.toFixed(2)} {entry.dataKey === 'speed' ? 'm/s' : entry.dataKey === 'distance' ? 'm' : 'm/s²'}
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
            {/* Slope Angle and Length - Side by side on larger screens */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Slope Angle */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Slope Angle</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={inputs.slopeAngle}
                    onChange={(e) => setInputs({ ...inputs, slopeAngle: Number(e.target.value) })}
                    placeholder="Enter slope angle"
                    className="input input-bordered w-full"
                    min="1"
                    max="60"
                    step="1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    Slope angle in degrees
                  </div>
                </div>
              </div>

              {/* Slope Length */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Slope Length</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={inputs.slopeLength}
                    onChange={(e) => setInputs({ ...inputs, slopeLength: Number(e.target.value) })}
                    placeholder="Enter slope length"
                    className="input input-bordered w-full"
                    min="10"
                    max="1000"
                    step="10"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    Slope length in meters
                  </div>
                </div>
              </div>
            </div>

            {/* Rider Weight and Sled Weight */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Rider Weight</span>
                  </label>
                  <input
                    type="number"
                    value={inputs.riderWeight}
                    onChange={(e) => setInputs({ ...inputs, riderWeight: Number(e.target.value) })}
                    placeholder="Enter rider weight"
                    className="input input-bordered w-full"
                    min="20"
                    max="150"
                    step="1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    Rider weight in kilograms
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Sled Weight</span>
                  </label>
                  <input
                    type="number"
                    value={inputs.sledWeight}
                    onChange={(e) => setInputs({ ...inputs, sledWeight: Number(e.target.value) })}
                    placeholder="Enter sled weight"
                    className="input input-bordered w-full"
                    min="1"
                    max="20"
                    step="0.5"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    Sled weight in kilograms
                  </div>
                </div>
              </div>
            </div>

            {/* Slope Condition */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Slope Condition</span>
              </label>
              <select
                value={inputs.slopeCondition}
                onChange={(e) => setInputs({ ...inputs, slopeCondition: e.target.value })}
                className="select select-bordered w-full"
              >
                <option value="packed-snow">Packed Snow</option>
                <option value="ice">Ice</option>
                <option value="powder">Powder Snow</option>
                <option value="wet">Wet Snow</option>
              </select>
              <div className="mt-2 text-sm text-base-content/50">
                Surface condition of the slope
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
                {/* Temperature and Wind Speed */}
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
                        min="-40"
                        max="10"
                        step="1"
                      />
                      <div className="mt-2 text-sm text-base-content/50">
                        Temperature in °C
                      </div>
                    </div>
                  </div>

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
                        step="1"
                      />
                      <div className="mt-2 text-sm text-base-content/50">
                        Wind speed in km/h
                      </div>
                    </div>
                  </div>
                </div>

                {/* Slope Obstacles */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Slope Obstacles</span>
                  </label>
                  <select
                    value={inputs.slopeObstacles}
                    onChange={(e) => setInputs({ ...inputs, slopeObstacles: e.target.value })}
                    className="select select-bordered w-full"
                  >
                    <option value="none">None</option>
                    <option value="few">Few Obstacles</option>
                    <option value="many">Many Obstacles</option>
                  </select>
                  <div className="mt-2 text-sm text-base-content/50">
                    Presence of obstacles on the slope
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
                <h3 className="card-title text-base">Sled Ride Analysis</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Final Speed:</span>
                    <span className="font-bold text-lg text-primary">{result.finalSpeed.toFixed(1)} m/s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Ride Time:</span>
                    <span className="font-semibold">{result.rideTime.toFixed(1)}s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Distance:</span>
                    <span className="font-semibold">{result.distance.toFixed(0)} m</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Acceleration:</span>
                    <span className="font-semibold">{result.acceleration.toFixed(2)} m/s²</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Safety Status:</span>
                    <span className={`font-semibold ${result.isSafe ? 'text-success' : 'text-error'}`}>
                      {result.isSafe ? 'SAFE' : 'UNSAFE'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Safety Factor:</span>
                    <span className="font-semibold text-warning">{(result.safetyFactor * 100).toFixed(0)}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Max Safe Angle:</span>
                    <span className="font-semibold">{result.maxSafeAngle.toFixed(1)}°</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {result && rideData.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="card-title text-base">Ride Analysis</h3>
                  <div className="flex gap-1">
                    <button
                      onClick={() => setActiveChart('speed')}
                      className={`btn btn-xs ${activeChart === 'speed' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Speed
                    </button>
                    <button
                      onClick={() => setActiveChart('distance')}
                      className={`btn btn-xs ${activeChart === 'distance' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Distance
                    </button>
                    <button
                      onClick={() => setActiveChart('acceleration')}
                      className={`btn btn-xs ${activeChart === 'acceleration' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Acceleration
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {activeChart === 'speed' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={rideData}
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
                        <Line type="monotone" dataKey="speed" stroke="#0088FE" strokeWidth={2} dot={false} />
                        <Legend />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'distance' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={rideData}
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
                        <Area type="monotone" dataKey="distance" stroke="#FF8042" fill="#FF8042" />
                        <Legend />
                      </AreaChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'acceleration' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={rideData.filter((_, index) => index % 5 === 0)}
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
                          tickFormatter={(value) => `${value.toFixed(1)} m/s²`}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Bar dataKey="acceleration" fill="#8884d8" />
                        <Legend />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Safety Warning */}
          {result && !result.isSafe && (
            <div className="alert alert-warning">
              <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              <div>
                <h3 className="font-bold">Safety Warning!</h3>
                <div className="text-xs">This slope may be unsafe for sledding. Consider finding a gentler slope or using safety equipment.</div>
              </div>
            </div>
          )}

          {/* Instructions */}
          {!result && (
            <div className="card bg-base-100">
              <div className="card-body">
                <h3 className="card-title text-base">Instructions</h3>
                <div className="space-y-2 text-sm text-base-content/70">
                  <p>• Enter slope angle and length to assess sledding safety</p>
                  <p>• Adjust rider weight, sled weight, and slope conditions</p>
                  <p>• Use advanced options for environmental factors</p>
                  <p>• Results show speed, time, and safety assessment</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}