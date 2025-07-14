"use client";

import { useState, useEffect, useCallback } from 'react';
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

interface RollingResistanceResult {
  rollingResistance: number;
  powerLoss: number;
  fuelConsumption: number;
  energyLoss: number;
  forceRequired: number;
}

interface ResistanceData {
  speed: number;
  resistance: number;
  power: number;
  fuel: number;
}

export default function RollingResistanceCalculator() {
  const [inputs, setInputs] = useState({
    vehicleWeight: 1500, // kg
    speed: 60, // km/h
    tirePressure: 32, // psi
    roadCondition: 'asphalt', // asphalt, concrete, gravel, dirt
    tireType: 'radial', // radial, bias, run-flat
    temperature: 20, // °C
    humidity: 50, // %
    elevation: 0, // meters above sea level
    loadFactor: 1.0, // additional load factor
    aerodynamicDrag: 0.35 // drag coefficient
  });

  const [result, setResult] = useState<RollingResistanceResult | null>(null);
  const [resistanceData, setResistanceData] = useState<ResistanceData[]>([]);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [activeChart, setActiveChart] = useState<'resistance' | 'power' | 'fuel'>('resistance');

  // Rolling resistance coefficients for different conditions
  const rollingCoefficients = {
    asphalt: { radial: 0.008, bias: 0.012, 'run-flat': 0.010 },
    concrete: { radial: 0.010, bias: 0.014, 'run-flat': 0.012 },
    gravel: { radial: 0.020, bias: 0.025, 'run-flat': 0.022 },
    dirt: { radial: 0.030, bias: 0.035, 'run-flat': 0.032 }
  };

  // Calculate rolling resistance
  const calculateRollingResistance = useCallback(() => {
    const { 
      vehicleWeight, speed, tirePressure, roadCondition, tireType, 
      temperature, humidity, elevation, loadFactor, aerodynamicDrag 
    } = inputs;

    // Base rolling resistance coefficient
    const baseCoefficient = rollingCoefficients[roadCondition as keyof typeof rollingCoefficients][tireType as keyof typeof rollingCoefficients.asphalt];

    // Temperature correction (higher temperature = lower resistance)
    const tempCorrection = 1 - (temperature - 20) * 0.001;

    // Humidity correction (higher humidity = higher resistance)
    const humidityCorrection = 1 + (humidity - 50) * 0.0005;

    // Elevation correction (higher elevation = lower air density = lower resistance)
    const elevationCorrection = 1 - (elevation / 10000);

    // Tire pressure correction (higher pressure = lower resistance)
    const pressureCorrection = Math.pow(32 / tirePressure, 0.3);

    // Final rolling resistance coefficient
    const finalCoefficient = baseCoefficient * tempCorrection * humidityCorrection * elevationCorrection * pressureCorrection;

    // Convert speed from km/h to m/s
    const speedMs = speed / 3.6;

    // Calculate rolling resistance force
    const rollingResistance = finalCoefficient * vehicleWeight * 9.81 * loadFactor;

    // Calculate aerodynamic drag force
    const airDensity = 1.225 * elevationCorrection; // kg/m³
    const frontalArea = vehicleWeight * 0.002; // Approximate frontal area based on weight
    const dragForce = 0.5 * airDensity * speedMs * speedMs * frontalArea * aerodynamicDrag;

    // Total resistance force
    const totalResistance = rollingResistance + dragForce;

    // Power loss due to rolling resistance
    const powerLoss = totalResistance * speedMs;

    // Fuel consumption (approximate)
    const engineEfficiency = 0.25; // 25% typical efficiency
    const fuelEnergyDensity = 46.4e6; // J/kg for gasoline
    const fuelConsumption = (powerLoss / engineEfficiency) / fuelEnergyDensity * 3600; // kg/h

    // Energy loss per 100 km
    const energyLoss = powerLoss * (100 / speed); // J per 100 km

    // Force required to overcome resistance
    const forceRequired = totalResistance;

    setResult({
      rollingResistance,
      powerLoss,
      fuelConsumption,
      energyLoss,
      forceRequired
    });

    // Generate data for charts
    const data: ResistanceData[] = [];
    for (let s = 10; s <= 120; s += 5) {
      const speedMs = s / 3.6;
      const resistance = finalCoefficient * vehicleWeight * 9.81 * loadFactor;
      const dragForce = 0.5 * airDensity * speedMs * speedMs * frontalArea * aerodynamicDrag;
      const totalResistance = resistance + dragForce;
      const power = totalResistance * speedMs;
      const fuel = (power / engineEfficiency) / fuelEnergyDensity * 3600;

      data.push({
        speed: s,
        resistance: totalResistance,
        power: power / 1000, // Convert to kW
        fuel: fuel * 1000 // Convert to g/h
      });
    }

    setResistanceData(data);
  }, [inputs]);

  // Clear all
  const clearAll = () => {
    setInputs({
      vehicleWeight: 1500,
      speed: 60,
      tirePressure: 32,
      roadCondition: 'asphalt',
      tireType: 'radial',
      temperature: 20,
      humidity: 50,
      elevation: 0,
      loadFactor: 1.0,
      aerodynamicDrag: 0.35
    });
    setResult(null);
    setResistanceData([]);
  };

  // Auto-calculate when inputs change
  useEffect(() => {
    if (inputs.vehicleWeight > 0 && inputs.speed > 0) {
      calculateRollingResistance();
    }
  }, [inputs, calculateRollingResistance]);

  // Custom tooltip for charts
  const CustomTooltip = ({ active, payload, label }: {
    active?: boolean;
    payload?: Array<{ value: number; color: string; name: string; dataKey: string }>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Speed: {label} km/h</p>
          {payload.map((entry, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.value.toFixed(2)} {entry.dataKey === 'resistance' ? 'N' : entry.dataKey === 'power' ? 'kW' : 'g/h'}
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
            {/* Vehicle Weight and Speed - Side by side on larger screens */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Vehicle Weight */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Vehicle Weight</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={inputs.vehicleWeight}
                    onChange={(e) => setInputs({ ...inputs, vehicleWeight: Number(e.target.value) })}
                    placeholder="Enter vehicle weight"
                    className="input input-bordered w-full"
                    min="500"
                    max="5000"
                    step="50"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    Vehicle weight in kilograms (kg)
                  </div>
                </div>
              </div>

              {/* Speed */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Speed</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={inputs.speed}
                    onChange={(e) => setInputs({ ...inputs, speed: Number(e.target.value) })}
                    placeholder="Enter speed"
                    className="input input-bordered w-full"
                    min="1"
                    max="200"
                    step="5"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    Speed in kilometers per hour (km/h)
                  </div>
                </div>
              </div>
            </div>

            {/* Tire Pressure and Road Condition */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Tire Pressure</span>
                  </label>
                  <input
                    type="number"
                    value={inputs.tirePressure}
                    onChange={(e) => setInputs({ ...inputs, tirePressure: Number(e.target.value) })}
                    placeholder="Enter tire pressure"
                    className="input input-bordered w-full"
                    min="20"
                    max="50"
                    step="1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    Tire pressure in PSI
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Road Condition</span>
                  </label>
                  <select
                    value={inputs.roadCondition}
                    onChange={(e) => setInputs({ ...inputs, roadCondition: e.target.value })}
                    className="select select-bordered w-full"
                  >
                    <option value="asphalt">Asphalt</option>
                    <option value="concrete">Concrete</option>
                    <option value="gravel">Gravel</option>
                    <option value="dirt">Dirt</option>
                  </select>
                  <div className="mt-2 text-sm text-base-content/50">
                    Road surface type
                  </div>
                </div>
              </div>
            </div>

            {/* Tire Type */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Tire Type</span>
              </label>
              <select
                value={inputs.tireType}
                onChange={(e) => setInputs({ ...inputs, tireType: e.target.value })}
                className="select select-bordered w-full"
              >
                <option value="radial">Radial</option>
                <option value="bias">Bias</option>
                <option value="run-flat">Run-Flat</option>
              </select>
              <div className="mt-2 text-sm text-base-content/50">
                Tire construction type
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
                {/* Temperature and Humidity */}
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
                        max="60"
                        step="1"
                      />
                      <div className="mt-2 text-sm text-base-content/50">
                        Ambient temperature in °C
                      </div>
                    </div>
                  </div>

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
                </div>

                {/* Elevation and Load Factor */}
                <div className="flex flex-col lg:flex-row gap-4">
                  <div className="w-full lg:w-1/2">
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-medium text-base-content">Elevation</span>
                      </label>
                      <input
                        type="number"
                        value={inputs.elevation}
                        onChange={(e) => setInputs({ ...inputs, elevation: Number(e.target.value) })}
                        placeholder="Enter elevation"
                        className="input input-bordered w-full"
                        min="0"
                        max="5000"
                        step="100"
                      />
                      <div className="mt-2 text-sm text-base-content/50">
                        Elevation above sea level in meters
                      </div>
                    </div>
                  </div>

                  <div className="w-full lg:w-1/2">
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-medium text-base-content">Load Factor</span>
                      </label>
                      <input
                        type="number"
                        value={inputs.loadFactor}
                        onChange={(e) => setInputs({ ...inputs, loadFactor: Number(e.target.value) })}
                        placeholder="Enter load factor"
                        className="input input-bordered w-full"
                        min="0.5"
                        max="2.0"
                        step="0.1"
                      />
                      <div className="mt-2 text-sm text-base-content/50">
                        Additional load factor (1.0 = no extra load)
                      </div>
                    </div>
                  </div>
                </div>

                {/* Aerodynamic Drag */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Drag Coefficient</span>
                  </label>
                  <input
                    type="number"
                    value={inputs.aerodynamicDrag}
                    onChange={(e) => setInputs({ ...inputs, aerodynamicDrag: Number(e.target.value) })}
                    placeholder="Enter drag coefficient"
                    className="input input-bordered w-full"
                    min="0.1"
                    max="1.0"
                    step="0.01"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    Vehicle aerodynamic drag coefficient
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
                <h3 className="card-title text-base">Rolling Resistance Results</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Resistance:</span>
                    <span className="font-bold text-lg text-primary">{result.forceRequired.toFixed(1)} N</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Power Loss:</span>
                    <span className="font-semibold">{(result.powerLoss / 1000).toFixed(2)} kW</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Fuel Consumption:</span>
                    <span className="font-semibold">{(result.fuelConsumption * 1000).toFixed(1)} g/h</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Energy Loss:</span>
                    <span className="font-semibold">{(result.energyLoss / 1000000).toFixed(2)} MJ/100km</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Rolling Resistance:</span>
                    <span className="font-semibold text-warning">{result.rollingResistance.toFixed(1)} N</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {result && resistanceData.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="card-title text-base">Performance Analysis</h3>
                  <div className="flex gap-1">
                    <button
                      onClick={() => setActiveChart('resistance')}
                      className={`btn btn-xs ${activeChart === 'resistance' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Resistance
                    </button>
                    <button
                      onClick={() => setActiveChart('power')}
                      className={`btn btn-xs ${activeChart === 'power' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Power
                    </button>
                    <button
                      onClick={() => setActiveChart('fuel')}
                      className={`btn btn-xs ${activeChart === 'fuel' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Fuel
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {activeChart === 'resistance' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={resistanceData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="speed" />
                        <YAxis 
                          tickFormatter={(value) => `${value.toFixed(0)} N`}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Line type="monotone" dataKey="resistance" stroke="#0088FE" strokeWidth={2} dot={false} />
                        <Legend />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'power' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={resistanceData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="speed" />
                        <YAxis 
                          tickFormatter={(value) => `${value.toFixed(1)} kW`}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Area type="monotone" dataKey="power" stroke="#FF8042" fill="#FF8042" />
                        <Legend />
                      </AreaChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'fuel' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={resistanceData.filter((_, index) => index % 3 === 0)}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="speed" />
                        <YAxis 
                          tickFormatter={(value) => `${value.toFixed(0)} g/h`}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Bar dataKey="fuel" fill="#8884d8" />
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
                  <p>• Enter vehicle weight and speed to calculate rolling resistance</p>
                  <p>• Adjust tire pressure, road condition, and tire type for accuracy</p>
                  <p>• Use advanced options for environmental factors</p>
                  <p>• Results show total resistance, power loss, and fuel consumption</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}