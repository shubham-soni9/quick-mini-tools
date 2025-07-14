"use client";

import { useState } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

interface ViscosityInputs {
  shearStress: number; // Pa
  shearRate: number; // s⁻¹
  velocity: number; // m/s
  distance: number; // m
  mode: "stress_rate" | "velocity_distance" | "poiseuille";
  fluidType: string;
  temperature: number; // °C
  pressure: number; // Pa
}

interface CalculationResult {
  viscosity: number;
  shearStress: number;
  shearRate: number;
  velocity: number;
  distance: number;
  temperature: number;
  pressure: number;
  viscosityInCentiPoise: number;
  viscosityInPoise: number;
  reynoldsNumber: number;
  fluidType: string;
}

interface TooltipProps {
  active?: boolean;
  payload?: Array<{
    value: number;
    dataKey: string;
  }>;
  label?: string;
}

interface HistoryItem {
  mode: string;
  viscosity: number;
  shearStress: number;
  shearRate: number;
  velocity: number;
  distance: number;
  temperature: number;
  viscosityInCentiPoise: number;
  reynoldsNumber: number;
  fluidType: string;
  timestamp: Date;
}

export default function ViscosityCalculator() {
  const [inputs, setInputs] = useState<ViscosityInputs>({
    shearStress: 1,
    shearRate: 1,
    velocity: 1,
    distance: 0.01,
    mode: "stress_rate",
    fluidType: "water",
    temperature: 20,
    pressure: 101325
  });
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [error, setError] = useState("");
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'history'>(null);
  const [activeChart, setActiveChart] = useState<'viscosity_temperature' | 'fluid_comparison' | 'shear_analysis'>('viscosity_temperature');
  const [isCalculated, setIsCalculated] = useState(false);

  // Constants
  const fluids = {
    water: { name: "Water", baseViscosity: 0.001, tempCoeff: -0.00002 },
    oil: { name: "Oil", baseViscosity: 0.1, tempCoeff: -0.005 },
    honey: { name: "Honey", baseViscosity: 10, tempCoeff: -0.1 },
    air: { name: "Air", baseViscosity: 0.000018, tempCoeff: 0.000001 },
    glycerin: { name: "Glycerin", baseViscosity: 1.5, tempCoeff: -0.02 },
    ethanol: { name: "Ethanol", baseViscosity: 0.0012, tempCoeff: -0.00003 },
    mercury: { name: "Mercury", baseViscosity: 0.0015, tempCoeff: -0.00001 }
  };

  // Calculate viscosity: μ = τ/γ̇
  function calculateViscosity(shearStress: number, shearRate: number): number {
    return shearStress / shearRate;
  }

  // Calculate shear rate from velocity and distance: γ̇ = v/d
  function calculateShearRate(velocity: number, distance: number): number {
    return velocity / distance;
  }

  // Calculate shear stress from viscosity and shear rate: τ = μγ̇
  function calculateShearStress(viscosity: number, shearRate: number): number {
    return viscosity * shearRate;
  }

  // Temperature-dependent viscosity (simplified model)
  function temperatureDependentViscosity(baseViscosity: number, tempCoeff: number, temperature: number): number {
    return baseViscosity * (1 + tempCoeff * (temperature - 20));
  }

  // Convert viscosity to centipoise
  function viscosityToCentiPoise(viscosity: number): number {
    return viscosity * 1000;
  }

  // Convert viscosity to poise
  function viscosityToPoise(viscosity: number): number {
    return viscosity * 10;
  }

  // Calculate Reynolds number: Re = ρvL/μ
  function calculateReynoldsNumber(density: number, velocity: number, characteristicLength: number, viscosity: number): number {
    return density * velocity * characteristicLength / viscosity;
  }

  // Get fluid type based on viscosity
  function getFluidType(viscosity: number): string {
    if (viscosity < 0.001) return "Very Low (Gases)";
    if (viscosity < 0.01) return "Low (Water-like)";
    if (viscosity < 0.1) return "Medium (Oil-like)";
    if (viscosity < 1) return "High (Syrup-like)";
    if (viscosity < 10) return "Very High (Honey-like)";
    return "Extremely High (Paste-like)";
  }

  // Handle calculation
  function handleCalculate() {
    setError("");
    let viscosity = 0;
    let shearStress = inputs.shearStress;
    let shearRate = inputs.shearRate;
    let velocity = inputs.velocity;
    let distance = inputs.distance;
    
    if (inputs.mode === "stress_rate") {
      if (inputs.shearStress <= 0 || inputs.shearRate <= 0) {
        setError("Shear stress and shear rate must be positive");
        setResult(null);
        return;
      }
      shearStress = inputs.shearStress;
      shearRate = inputs.shearRate;
      viscosity = calculateViscosity(shearStress, shearRate);
    } else if (inputs.mode === "velocity_distance") {
      if (inputs.velocity <= 0 || inputs.distance <= 0) {
        setError("Velocity and distance must be positive");
        setResult(null);
        return;
      }
      velocity = inputs.velocity;
      distance = inputs.distance;
      shearRate = calculateShearRate(velocity, distance);
      // Assume a typical shear stress for the fluid type
      const fluid = fluids[inputs.fluidType as keyof typeof fluids];
      const baseViscosity = temperatureDependentViscosity(fluid.baseViscosity, fluid.tempCoeff, inputs.temperature);
      shearStress = calculateShearStress(baseViscosity, shearRate);
      viscosity = baseViscosity;
    } else {
      // Poiseuille flow calculation (simplified)
      if (inputs.velocity <= 0 || inputs.distance <= 0) {
        setError("Velocity and distance must be positive");
        setResult(null);
        return;
      }
      velocity = inputs.velocity;
      distance = inputs.distance;
      shearRate = calculateShearRate(velocity, distance);
      const fluid = fluids[inputs.fluidType as keyof typeof fluids];
      viscosity = temperatureDependentViscosity(fluid.baseViscosity, fluid.tempCoeff, inputs.temperature);
      shearStress = calculateShearStress(viscosity, shearRate);
    }

    const viscosityInCentiPoise = viscosityToCentiPoise(viscosity);
    const viscosityInPoise = viscosityToPoise(viscosity);
    const reynoldsNumber = calculateReynoldsNumber(1000, velocity, distance, viscosity); // Assume water density
    const fluidType = getFluidType(viscosity);
    
    const calculationResult: CalculationResult = { 
      viscosity, 
      shearStress, 
      shearRate, 
      velocity, 
      distance,
      temperature: inputs.temperature,
      pressure: inputs.pressure,
      viscosityInCentiPoise,
      viscosityInPoise,
      reynoldsNumber,
      fluidType
    };
    setResult(calculationResult);
    setIsCalculated(true);
    
    setHistory([
      { 
        mode: inputs.mode, 
        viscosity, 
        shearStress, 
        shearRate, 
        velocity, 
        distance,
        temperature: inputs.temperature,
        viscosityInCentiPoise,
        reynoldsNumber,
        fluidType,
        timestamp: new Date()
      },
      ...history.slice(0, 9)
    ]);
  }

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'history') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Clear all
  const clearAll = () => {
    setInputs({
      shearStress: 1,
      shearRate: 1,
      velocity: 1,
      distance: 0.01,
      mode: "stress_rate",
      fluidType: "water",
      temperature: 20,
      pressure: 101325
    });
    setResult(null);
    setError("");
    setHistory([]);
    setIsCalculated(false);
  };

  // Chart data: viscosity vs temperature
  const viscosityTemperatureData = Array.from({ length: 21 }, (_, i) => {
    const temperature = i * 5; // 0 to 100 °C
    const fluid = fluids[inputs.fluidType as keyof typeof fluids];
    const viscosity = temperatureDependentViscosity(fluid.baseViscosity, fluid.tempCoeff, temperature);
    return {
      temperature: Number(temperature.toFixed(0)),
      viscosity: Number((viscosity * 1000).toFixed(2)) // in centipoise
    };
  });

  // Chart data: fluid comparison
  const fluidComparisonData = Object.entries(fluids).map(([key, fluid]) => {
    const viscosity = temperatureDependentViscosity(fluid.baseViscosity, fluid.tempCoeff, inputs.temperature);
    return {
      fluid: fluid.name,
      viscosity: Number((viscosity * 1000).toFixed(2)), // in centipoise
      baseViscosity: fluid.baseViscosity
    };
  });

  // Chart data: shear analysis
  const shearAnalysisData = result ? [
    { 
      component: 'Shear Stress', 
      value: result.shearStress, 
      color: '#0088FE'
    },
    { 
      component: 'Shear Rate', 
      value: result.shearRate, 
      color: '#00C49F'
    }
  ] : [];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  // Custom tooltips
  const ViscosityTemperatureTooltip = ({ active, payload, label }: TooltipProps) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Temperature: {label}°C</p>
          <p className="text-sm">
            Viscosity: <span className="font-medium">{payload[0].value.toFixed(2)} cP</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const FluidTooltip = ({ active, payload, label }: TooltipProps) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">
            Viscosity: <span className="font-medium">{payload[0].value.toFixed(2)} cP</span>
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
            <h3 className="card-title">Viscosity Calculator</h3>
            <p className="text-base-content/70">Calculate fluid viscosity using different methods and parameters</p>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Calculation Mode</span>
              </label>
              <select
                className="select select-bordered w-full"
                value={inputs.mode}
                onChange={e => setInputs({ ...inputs, mode: e.target.value as "stress_rate" | "velocity_distance" | "poiseuille" })}
              >
                <option value="stress_rate">Shear Stress & Rate</option>
                <option value="velocity_distance">Velocity & Distance</option>
                <option value="poiseuille">Poiseuille Flow</option>
              </select>
            </div>

            <div className="form-control">
              <label className="label justify-between">
                <span className="label-text font-medium">Temperature</span>
                <span className="label-text-alt">°C</span>
              </label>
              <input
                type="number"
                className="input input-bordered w-full"
                value={inputs.temperature}
                min={-50}
                max={200}
                step={1}
                onChange={e => setInputs({ ...inputs, temperature: Number(e.target.value) })}
              />
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Temperature of the fluid (affects viscosity)
                </span>
              </div>
            </div>

            <div className="form-control">
              <label className="label justify-between">
                <span className="label-text font-medium">Pressure</span>
                <span className="label-text-alt">Pa</span>
              </label>
              <input
                type="number"
                className="input input-bordered w-full"
                value={inputs.pressure}
                min={0}
                step={1000}
                onChange={e => setInputs({ ...inputs, pressure: Number(e.target.value) })}
              />
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Pressure of the fluid (1 atm = 101,325 Pa)
                </span>
              </div>
            </div>

            {inputs.mode === "stress_rate" && (
              <>
                <div className="form-control">
                  <label className="label justify-between">
                    <span className="label-text font-medium">Shear Stress</span>
                    <span className="label-text-alt">Pa</span>
                  </label>
                  <input
                    type="number"
                    className="input input-bordered w-full"
                    value={inputs.shearStress}
                    min={1e-6}
                    step={0.1}
                    onChange={e => setInputs({ ...inputs, shearStress: Number(e.target.value) })}
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Applied shear stress on the fluid
                    </span>
                  </div>
                </div>
                <div className="form-control">
                  <label className="label justify-between">
                    <span className="label-text font-medium">Shear Rate</span>
                    <span className="label-text-alt">s⁻¹</span>
                  </label>
                  <input
                    type="number"
                    className="input input-bordered w-full"
                    value={inputs.shearRate}
                    min={1e-6}
                    step={0.1}
                    onChange={e => setInputs({ ...inputs, shearRate: Number(e.target.value) })}
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Rate of shear deformation
                    </span>
                  </div>
                </div>
              </>
            )}

            {(inputs.mode === "velocity_distance" || inputs.mode === "poiseuille") && (
              <>
                <div className="form-control">
                  <label className="label justify-between">
                    <span className="label-text font-medium">Velocity</span>
                    <span className="label-text-alt">m/s</span>
                  </label>
                  <input
                    type="number"
                    className="input input-bordered w-full"
                    value={inputs.velocity}
                    min={1e-6}
                    step={0.1}
                    onChange={e => setInputs({ ...inputs, velocity: Number(e.target.value) })}
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Flow velocity of the fluid
                    </span>
                  </div>
                </div>
                <div className="form-control">
                  <label className="label justify-between">
                    <span className="label-text font-medium">Distance</span>
                    <span className="label-text-alt">m</span>
                  </label>
                  <input
                    type="number"
                    className="input input-bordered w-full"
                    value={inputs.distance}
                    min={1e-6}
                    step={0.001}
                    onChange={e => setInputs({ ...inputs, distance: Number(e.target.value) })}
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Characteristic length or gap distance
                    </span>
                  </div>
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium">Fluid Type</span>
                  </label>
                  <select
                    className="select select-bordered w-full"
                    value={inputs.fluidType}
                    onChange={e => setInputs({ ...inputs, fluidType: e.target.value })}
                  >
                    {Object.entries(fluids).map(([key, fluid]) => (
                      <option key={key} value={key}>
                        {fluid.name}
                      </option>
                    ))}
                  </select>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Select fluid type for reference viscosity
                    </span>
                  </div>
                </div>
              </>
            )}

            {error && (
              <div className="alert alert-error mt-2">
                <span>{error}</span>
              </div>
            )}

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Viscosity: ${result?.viscosity.toFixed(6)} Pa·s\nShear Stress: ${result?.shearStress.toFixed(2)} Pa\nShear Rate: ${result?.shearRate.toFixed(2)} s⁻¹\nReynolds Number: ${result?.reynoldsNumber.toFixed(0)}`,
                  'summary'
                )}
                disabled={!result}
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
                onClick={handleCalculate}
                className="btn btn-primary w-full btn-lg"
                disabled={
                  inputs.temperature < -50 || inputs.temperature > 200 || inputs.pressure < 0 ||
                  (inputs.mode === "stress_rate" && (inputs.shearStress <= 0 || inputs.shearRate <= 0)) ||
                  ((inputs.mode === "velocity_distance" || inputs.mode === "poiseuille") && (inputs.velocity <= 0 || inputs.distance <= 0))
                }
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Viscosity
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter fluid parameters and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Results Summary - Only show when calculated */}
          {isCalculated && result && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Viscosity:</span>
                    <span className="font-bold text-lg text-primary">{result.viscosity.toFixed(6)} Pa·s</span>
                  </div>
                  <div className="text-sm text-base-content/60 text-center">
                    ({result.viscosityInCentiPoise.toFixed(2)} cP, {result.viscosityInPoise.toFixed(4)} P)
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Shear Stress:</span>
                    <span className="font-semibold">{result.shearStress.toFixed(2)} Pa</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Shear Rate:</span>
                    <span className="font-semibold">{result.shearRate.toFixed(2)} s⁻¹</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Velocity:</span>
                    <span className="font-semibold">{result.velocity.toFixed(2)} m/s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Distance:</span>
                    <span className="font-semibold">{result.distance.toFixed(4)} m</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Reynolds Number:</span>
                    <span className="font-semibold text-warning">{result.reynoldsNumber.toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Fluid Type:</span>
                    <span className="font-semibold">{result.fluidType}</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Temperature:</span>
                    <span className="font-semibold">{result.temperature}°C</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Pressure:</span>
                    <span className="font-semibold">{result.pressure.toFixed(0)} Pa</span>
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
                      onClick={() => setActiveChart('viscosity_temperature')}
                      className={`btn btn-xs ${activeChart === 'viscosity_temperature' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      μ vs T
                    </button>
                    <button
                      onClick={() => setActiveChart('fluid_comparison')}
                      className={`btn btn-xs ${activeChart === 'fluid_comparison' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Fluids
                    </button>
                    <button
                      onClick={() => setActiveChart('shear_analysis')}
                      className={`btn btn-xs ${activeChart === 'shear_analysis' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Shear
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {activeChart === 'viscosity_temperature' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={viscosityTemperatureData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="temperature" label={{ value: "Temperature (°C)", position: "insideBottom", offset: -5 }} />
                        <YAxis label={{ value: "Viscosity (cP)", angle: -90, position: "insideLeft" }} />
                        <Tooltip content={<ViscosityTemperatureTooltip />} />
                        <Line type="monotone" dataKey="viscosity" stroke="#3b82f6" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'fluid_comparison' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={fluidComparisonData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="fluid" />
                        <YAxis label={{ value: "Viscosity (cP)", angle: -90, position: "insideLeft" }} />
                        <Tooltip content={<FluidTooltip />} />
                        <Bar dataKey="viscosity" fill="#8884d8" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'shear_analysis' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={shearAnalysisData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                        >
                          {shearAnalysisData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value, name) => [name === 'Shear Rate' ? `${Number(value).toFixed(2)} s⁻¹` : `${Number(value).toFixed(2)} Pa`, name]} />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* History */}
      {history.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <div className="flex justify-between items-center mb-4">
              <h3 className="card-title text-base">Calculation History</h3>
              <button
                onClick={() => copyToClipboard(
                  history.map(item => 
                    `${item.mode.replace('_', ' ')}: μ=${item.viscosity.toFixed(6)} Pa·s, τ=${item.shearStress.toFixed(2)} Pa, γ̇=${item.shearRate.toFixed(2)} s⁻¹, Re=${item.reynoldsNumber.toFixed(0)}`
                  ).join('\n'),
                  'history'
                )}
                className="btn btn-outline btn-sm"
              >
                {copied === 'history' ? 'Copied!' : 'Copy History'}
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Mode</th>
                    <th>Viscosity (Pa·s)</th>
                    <th>Shear Stress (Pa)</th>
                    <th>Shear Rate (s⁻¹)</th>
                    <th>Temperature (°C)</th>
                    <th>Re</th>
                    <th>Type</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((item, idx) => (
                    <tr key={idx}>
                      <td className="capitalize">{item.mode.replace('_', ' ')}</td>
                      <td className="font-mono">{item.viscosity.toFixed(6)}</td>
                      <td className="font-mono">{item.shearStress.toFixed(2)}</td>
                      <td className="font-mono">{item.shearRate.toFixed(2)}</td>
                      <td className="font-mono">{item.temperature}</td>
                      <td className="font-mono">{item.reynoldsNumber.toFixed(0)}</td>
                      <td className="text-sm">{item.fluidType}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}