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

interface TerminalVelocityResult {
  terminalVelocity: number;
  timeToReach: number;
  distanceFallen: number;
  dragForce: number;
  weightForce: number;
  reynoldsNumber: number;
}

interface FallData {
  time: number;
  velocity: number;
  distance: number;
  acceleration: number;
}

export default function TerminalVelocityCalculator() {
  const [inputs, setInputs] = useState({
    mass: 70, // kg
    crossSectionalArea: 0.5, // m²
    dragCoefficient: 0.47, // sphere
    airDensity: 1.225, // kg/m³
    gravity: 9.81, // m/s²
    initialHeight: 1000, // m
    objectShape: 'sphere', // sphere, cylinder, flat-plate, streamlined
    altitude: 0, // meters above sea level
    temperature: 15, // °C
    humidity: 50 // %
  });

  const [result, setResult] = useState<TerminalVelocityResult | null>(null);
  const [fallData, setFallData] = useState<FallData[]>([]);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [activeChart, setActiveChart] = useState<'velocity' | 'distance' | 'acceleration'>('velocity');

  // Drag coefficients for different shapes
  const dragCoefficients = {
    'sphere': 0.47,
    'cylinder': 1.0,
    'flat-plate': 1.28,
    'streamlined': 0.04
  };

  // Calculate terminal velocity
  const calculateTerminalVelocity = () => {
    const { 
      mass, crossSectionalArea, dragCoefficient, airDensity, gravity,
      initialHeight, objectShape, altitude, temperature, humidity 
    } = inputs;

    // Update drag coefficient based on shape
    const actualDragCoefficient = dragCoefficients[objectShape as keyof typeof dragCoefficients];

    // Adjust air density for altitude and temperature
    const adjustedAirDensity = airDensity * Math.exp(-altitude / 8000) * 
                              (1 - (temperature - 15) * 0.003);

    // Terminal velocity formula: v = sqrt((2mg)/(ρACd))
    const terminalVelocity = Math.sqrt((2 * mass * gravity) / 
                                      (adjustedAirDensity * crossSectionalArea * actualDragCoefficient));

    // Time to reach terminal velocity (approximate)
    const timeToReach = terminalVelocity / gravity;

    // Distance fallen to reach terminal velocity
    const distanceFallen = 0.5 * gravity * timeToReach * timeToReach;

    // Forces at terminal velocity
    const weightForce = mass * gravity;
    const dragForce = 0.5 * adjustedAirDensity * terminalVelocity * terminalVelocity * 
                     crossSectionalArea * actualDragCoefficient;

    // Reynolds number
    const reynoldsNumber = (adjustedAirDensity * terminalVelocity * 
                           Math.sqrt(crossSectionalArea / Math.PI)) / 1.8e-5;

    setResult({
      terminalVelocity,
      timeToReach,
      distanceFallen,
      dragForce,
      weightForce,
      reynoldsNumber
    });

    // Generate fall data for charts
    generateFallData(terminalVelocity, timeToReach, initialHeight, gravity);
  };

  // Generate fall data for charts
  const generateFallData = (terminalVelocity: number, timeToReach: number, initialHeight: number, gravity: number) => {
    const data: FallData[] = [];
    const timeSteps = 100;
    const maxTime = Math.min(timeToReach * 3, Math.sqrt(2 * initialHeight / gravity));
    
    for (let i = 0; i <= timeSteps; i++) {
      const time = (maxTime * i) / timeSteps;
      
      // Velocity with air resistance (simplified model)
      let velocity;
      if (time < timeToReach) {
        velocity = gravity * time;
      } else {
        velocity = terminalVelocity * (1 - Math.exp(-gravity * (time - timeToReach) / terminalVelocity));
      }
      
      // Distance fallen
      let distance;
      if (time < timeToReach) {
        distance = 0.5 * gravity * time * time;
      } else {
        distance = 0.5 * gravity * timeToReach * timeToReach + 
                  terminalVelocity * (time - timeToReach) * 
                  (1 - Math.exp(-gravity * (time - timeToReach) / terminalVelocity));
      }
      
      // Acceleration (decreasing due to air resistance)
      const acceleration = gravity * Math.exp(-gravity * time / terminalVelocity);
      
      data.push({
        time,
        velocity: Math.min(velocity, terminalVelocity),
        distance,
        acceleration
      });
    }

    setFallData(data);
  };

  // Clear all
  const clearAll = () => {
    setInputs({
      mass: 70,
      crossSectionalArea: 0.5,
      dragCoefficient: 0.47,
      airDensity: 1.225,
      gravity: 9.81,
      initialHeight: 1000,
      objectShape: 'sphere',
      altitude: 0,
      temperature: 15,
      humidity: 50
    });
    setResult(null);
    setFallData([]);
  };

  // Auto-calculate when inputs change
  useEffect(() => {
    if (inputs.mass > 0 && inputs.crossSectionalArea > 0) {
      calculateTerminalVelocity();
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
              {entry.name}: {entry.value.toFixed(2)} {entry.dataKey === 'velocity' ? 'm/s' : entry.dataKey === 'distance' ? 'm' : 'm/s²'}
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
            {/* Mass and Cross-sectional Area - Side by side on larger screens */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Mass */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Object Mass</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={inputs.mass}
                    onChange={(e) => setInputs({ ...inputs, mass: Number(e.target.value) })}
                    placeholder="Enter mass"
                    className="input input-bordered w-full"
                    min="0.1"
                    max="1000"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    Mass of the falling object in kg
                  </div>
                </div>
              </div>

              {/* Cross-sectional Area */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Cross-sectional Area</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={inputs.crossSectionalArea}
                    onChange={(e) => setInputs({ ...inputs, crossSectionalArea: Number(e.target.value) })}
                    placeholder="Enter area"
                    className="input input-bordered w-full"
                    min="0.01"
                    max="10"
                    step="0.01"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    Frontal area in square meters
                  </div>
                </div>
              </div>
            </div>

            {/* Object Shape and Initial Height */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Object Shape</span>
                  </label>
                  <select
                    value={inputs.objectShape}
                    onChange={(e) => setInputs({ ...inputs, objectShape: e.target.value })}
                    className="select select-bordered w-full"
                  >
                    <option value="sphere">Sphere</option>
                    <option value="cylinder">Cylinder</option>
                    <option value="flat-plate">Flat Plate</option>
                    <option value="streamlined">Streamlined</option>
                  </select>
                  <div className="mt-2 text-sm text-base-content/50">
                    Shape affects drag coefficient
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Initial Height</span>
                  </label>
                  <input
                    type="number"
                    value={inputs.initialHeight}
                    onChange={(e) => setInputs({ ...inputs, initialHeight: Number(e.target.value) })}
                    placeholder="Enter height"
                    className="input input-bordered w-full"
                    min="10"
                    max="10000"
                    step="10"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    Starting height in meters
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
                {/* Altitude and Temperature */}
                <div className="flex flex-col lg:flex-row gap-4">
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
                </div>

                {/* Humidity and Gravity */}
                <div className="flex flex-col lg:flex-row gap-4">
                  <div className="w-full lg:w-1/2">
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-medium text-base-content">Humidity</span>
                      </label>
                      <input
                        type="number"
                        value={inputs.humidity}
                        onChange={(e) => setInputs({ ...inputs, humidity: Number(e.target.value) })}
                        placeholder="Enter humidity"
                        className="input input-bordered w-full"
                        min="0"
                        max="100"
                        step="1"
                      />
                      <div className="mt-2 text-sm text-base-content/50">
                        Relative humidity in %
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
                <h3 className="card-title text-base">Terminal Velocity Results</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Terminal Velocity:</span>
                    <span className="font-bold text-lg text-primary">{result.terminalVelocity.toFixed(1)} m/s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Time to Reach:</span>
                    <span className="font-semibold">{result.timeToReach.toFixed(1)}s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Distance Fallen:</span>
                    <span className="font-semibold">{result.distanceFallen.toFixed(1)} m</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Drag Force:</span>
                    <span className="font-semibold">{result.dragForce.toFixed(1)} N</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Weight Force:</span>
                    <span className="font-semibold text-warning">{result.weightForce.toFixed(1)} N</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Reynolds Number:</span>
                    <span className="font-semibold">{result.reynoldsNumber.toExponential(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Speed (km/h):</span>
                    <span className="font-semibold">{(result.terminalVelocity * 3.6).toFixed(1)} km/h</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {result && fallData.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="card-title text-base">Fall Analysis</h3>
                  <div className="flex gap-1">
                    <button
                      onClick={() => setActiveChart('velocity')}
                      className={`btn btn-xs ${activeChart === 'velocity' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Velocity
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
                  {activeChart === 'velocity' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={fallData}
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
                        <Line type="monotone" dataKey="velocity" stroke="#0088FE" strokeWidth={2} dot={false} />
                        <Legend />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'distance' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={fallData}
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
                        data={fallData.filter((_, index) => index % 10 === 0)}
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

          {/* Instructions */}
          {!result && (
            <div className="card bg-base-100">
              <div className="card-body">
                <h3 className="card-title text-base">Instructions</h3>
                <div className="space-y-2 text-sm text-base-content/70">
                  <p>• Enter object mass and cross-sectional area</p>
                  <p>• Select object shape for appropriate drag coefficient</p>
                  <p>• Use advanced options for environmental factors</p>
                  <p>• Results show terminal velocity and fall characteristics</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}