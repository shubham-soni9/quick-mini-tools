"use client";

import { useState } from 'react';
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

interface BernoulliInputs {
  pressure1: number; // Pa
  velocity1: number; // m/s
  height1: number; // m
  pressure2: number; // Pa
  velocity2: number; // m/s
  height2: number; // m
  density: number; // kg/m³
  mode: "pressure" | "velocity" | "height";
}

interface CalculationResult {
  pressure1: number;
  velocity1: number;
  height1: number;
  pressure2: number;
  velocity2: number;
  height2: number;
  density: number;
  pressureDifference: number;
  velocityDifference: number;
  heightDifference: number;
  bernoulliConstant: number;
}

type BernoulliEquationCalculatorProps = {
  initialPressure?: number;
  initialVelocity?: number;
};

export default function BernoulliEquationCalculator({ 
  initialPressure = 101325, 
  initialVelocity = 0 
}: BernoulliEquationCalculatorProps): React.JSX.Element {
  const [inputs, setInputs] = useState<BernoulliInputs>({
    pressure1: initialPressure, 
    velocity1: initialVelocity,
    height1: 10,
    pressure2: 0,
    velocity2: 0,
    height2: 0,
    density: 1000, // water
    mode: "pressure"
  });
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [error, setError] = useState("");
  const [history, setHistory] = useState<Array<{
    mode: string;
    pressure1: number;
    velocity1: number;
    height1: number;
    pressure2: number;
    velocity2: number;
    height2: number;
    density: number;
    bernoulliConstant: number;
    timestamp: Date;
  }>>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'history'>(null);
  const [activeChart, setActiveChart] = useState<'pressure_flow' | 'velocity_profile' | 'energy_breakdown'>('pressure_flow');
  const [isCalculated, setIsCalculated] = useState(false);

  // Constants
  const g = 9.81; // gravitational acceleration m/s²

  // Calculate pressure from Bernoulli equation
  function calculatePressure(p1: number, v1: number, h1: number, v2: number, h2: number, ρ: number): number {
    return p1 + 0.5 * ρ * (v1 * v1 - v2 * v2) + ρ * g * (h1 - h2);
  }

  // Calculate velocity from Bernoulli equation
  function calculateVelocity(p1: number, v1: number, h1: number, p2: number, h2: number, ρ: number): number {
    const term = (p1 - p2) / ρ + 0.5 * v1 * v1 + g * (h1 - h2);
    return Math.sqrt(2 * term);
  }

  // Calculate height from Bernoulli equation
  function calculateHeight(p1: number, v1: number, h1: number, p2: number, v2: number, ρ: number): number {
    return h1 + (p1 - p2) / (ρ * g) + (v1 * v1 - v2 * v2) / (2 * g);
  }

  // Handle calculation
  function handleCalculate() {
    setError("");
    let pressure2 = inputs.pressure2;
    let velocity2 = inputs.velocity2;
    let height2 = inputs.height2;
    
    if (inputs.mode === "pressure") {
      if (inputs.pressure1 < 0 || inputs.velocity1 < 0 || inputs.height1 < 0 || inputs.velocity2 < 0 || inputs.height2 < 0 || inputs.density <= 0) {
        setError("All values must be positive");
        setResult(null);
        return;
      }
      pressure2 = calculatePressure(inputs.pressure1, inputs.velocity1, inputs.height1, inputs.velocity2, inputs.height2, inputs.density);
    } else if (inputs.mode === "velocity") {
      if (inputs.pressure1 < 0 || inputs.velocity1 < 0 || inputs.height1 < 0 || inputs.pressure2 < 0 || inputs.height2 < 0 || inputs.density <= 0) {
        setError("All values must be positive");
        setResult(null);
        return;
      }
      velocity2 = calculateVelocity(inputs.pressure1, inputs.velocity1, inputs.height1, inputs.pressure2, inputs.height2, inputs.density);
      if (isNaN(velocity2) || velocity2 < 0) {
        setError("Invalid velocity calculation - check input values");
        setResult(null);
        return;
      }
    } else {
      if (inputs.pressure1 < 0 || inputs.velocity1 < 0 || inputs.height1 < 0 || inputs.pressure2 < 0 || inputs.velocity2 < 0 || inputs.density <= 0) {
        setError("All values must be positive");
        setResult(null);
        return;
      }
      height2 = calculateHeight(inputs.pressure1, inputs.velocity1, inputs.height1, inputs.pressure2, inputs.velocity2, inputs.density);
    }

    const pressureDifference = inputs.pressure1 - pressure2;
    const velocityDifference = inputs.velocity1 - velocity2;
    const heightDifference = inputs.height1 - height2;
    const bernoulliConstant = inputs.pressure1 + 0.5 * inputs.density * inputs.velocity1 * inputs.velocity1 + inputs.density * g * inputs.height1;
    
    const calculationResult: CalculationResult = { 
      pressure1: inputs.pressure1, 
      velocity1: inputs.velocity1, 
      height1: inputs.height1,
      pressure2, 
      velocity2, 
      height2,
      density: inputs.density,
      pressureDifference,
      velocityDifference,
      heightDifference,
      bernoulliConstant
    };
    setResult(calculationResult);
    setIsCalculated(true);
    
    setHistory([
      { 
        mode: inputs.mode, 
        pressure1: inputs.pressure1, 
        velocity1: inputs.velocity1, 
        height1: inputs.height1,
        pressure2, 
        velocity2, 
        height2,
        density: inputs.density,
        bernoulliConstant,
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
      pressure1: initialPressure,
      velocity1: initialVelocity,
      height1: 10,
      pressure2: 0,
      velocity2: 0,
      height2: 0,
      density: 1000,
      mode: "pressure"
    });
    setResult(null);
    setError("");
    setHistory([]);
    setIsCalculated(false);
  };

  // Chart data: pressure vs. flow rate
  const pressureFlowData = Array.from({ length: 21 }, (_, i) => {
    const velocity = i * 0.5; // 0 to 10 m/s
    const pressure = 101325 - 0.5 * inputs.density * velocity * velocity; // Simplified Bernoulli
    return {
      velocity: Number(velocity.toFixed(1)),
      pressure: Number((pressure / 1000).toFixed(1)) // in kPa
    };
  });

  // Chart data: velocity profile
  const velocityProfileData = Array.from({ length: 21 }, (_, i) => {
    const height = i * 0.5; // 0 to 10 m
    const velocity = Math.sqrt(2 * g * height); // Torricelli's law
    return {
      height: Number(height.toFixed(1)),
      velocity: Number(velocity.toFixed(2))
    };
  });

  // Chart data: energy breakdown
  const energyBreakdownData = result ? [
    { 
      component: 'Pressure Energy', 
      value: result.pressure1 / 1000, // in kPa
      color: '#0088FE'
    },
    { 
      component: 'Kinetic Energy', 
      value: 0.5 * inputs.density * inputs.velocity1 * inputs.velocity1 / 1000, // in kPa
      color: '#00C49F'
    },
    { 
      component: 'Potential Energy', 
      value: inputs.density * g * inputs.height1 / 1000, // in kPa
      color: '#FFBB28'
    }
  ] : [];

  // Custom tooltips
  const PressureTooltip = ({ active, payload, label }: {
    active?: boolean;
    payload?: Array<{ value: number }>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Velocity: {label} m/s</p>
          <p className="text-sm">
            Pressure: <span className="font-medium">{payload[0].value.toFixed(1)} kPa</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const VelocityTooltip = ({ active, payload, label }: {
    active?: boolean;
    payload?: Array<{ value: number }>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Height: {label} m</p>
          <p className="text-sm">
            Velocity: <span className="font-medium">{payload[0].value.toFixed(2)} m/s</span>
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
            <h3 className="card-title">Bernoulli Equation Calculator</h3>
            <p className="text-base-content/70">Calculate fluid pressure, velocity, and height using Bernoulli's principle</p>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Calculation Mode</span>
              </label>
              <select
                className="select select-bordered w-full"
                value={inputs.mode}
                onChange={e => setInputs({ ...inputs, mode: e.target.value as "pressure" | "velocity" | "height" })}
              >
                <option value="pressure">Calculate Pressure</option>
                <option value="velocity">Calculate Velocity</option>
                <option value="height">Calculate Height</option>
              </select>
            </div>

            <div className="form-control">
              <label className="label justify-between">
                <span className="label-text font-medium">Fluid Density</span>
                <span className="label-text-alt">kg/m³</span>
              </label>
              <input
                type="number"
                className="input input-bordered w-full"
                value={inputs.density}
                min={1}
                step={1}
                onChange={e => setInputs({ ...inputs, density: Number(e.target.value) })}
              />
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Density of the fluid (water: 1000 kg/m³, air: 1.225 kg/m³)
                </span>
              </div>
            </div>

            {/* Point 1 Inputs */}
            <div className="space-y-3">
              <h4 className="font-medium text-base-content/80">Point 1 (Reference)</h4>
              
              <div className="form-control">
                <label className="label justify-between">
                  <span className="label-text font-medium">Pressure (P₁)</span>
                  <span className="label-text-alt">Pa</span>
                </label>
                <input
                  type="number"
                  className="input input-bordered w-full"
                  value={inputs.pressure1}
                  min={0}
                  step={1000}
                  onChange={e => setInputs({ ...inputs, pressure1: Number(e.target.value) })}
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Pressure at point 1 (1 atm = 101,325 Pa)
                  </span>
                </div>
              </div>

              <div className="form-control">
                <label className="label justify-between">
                  <span className="label-text font-medium">Velocity (v₁)</span>
                  <span className="label-text-alt">m/s</span>
                </label>
                <input
                  type="number"
                  className="input input-bordered w-full"
                  value={inputs.velocity1}
                  min={0}
                  step={0.1}
                  onChange={e => setInputs({ ...inputs, velocity1: Number(e.target.value) })}
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Flow velocity at point 1
                  </span>
                </div>
              </div>

              <div className="form-control">
                <label className="label justify-between">
                  <span className="label-text font-medium">Height (h₁)</span>
                  <span className="label-text-alt">m</span>
                </label>
                <input
                  type="number"
                  className="input input-bordered w-full"
                  value={inputs.height1}
                  min={0}
                  step={0.1}
                  onChange={e => setInputs({ ...inputs, height1: Number(e.target.value) })}
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Elevation height at point 1
                  </span>
                </div>
              </div>
            </div>

            {/* Point 2 Inputs */}
            <div className="space-y-3">
              <h4 className="font-medium text-base-content/80">Point 2 (Target)</h4>
              
              {inputs.mode !== "pressure" && (
                <div className="form-control">
                  <label className="label justify-between">
                    <span className="label-text font-medium">Pressure (P₂)</span>
                    <span className="label-text-alt">Pa</span>
                  </label>
                  <input
                    type="number"
                    className="input input-bordered w-full"
                    value={inputs.pressure2}
                    min={0}
                    step={1000}
                    onChange={e => setInputs({ ...inputs, pressure2: Number(e.target.value) })}
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Pressure at point 2
                    </span>
                  </div>
                </div>
              )}

              {inputs.mode !== "velocity" && (
                <div className="form-control">
                  <label className="label justify-between">
                    <span className="label-text font-medium">Velocity (v₂)</span>
                    <span className="label-text-alt">m/s</span>
                  </label>
                  <input
                    type="number"
                    className="input input-bordered w-full"
                    value={inputs.velocity2}
                    min={0}
                    step={0.1}
                    onChange={e => setInputs({ ...inputs, velocity2: Number(e.target.value) })}
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Flow velocity at point 2
                    </span>
                  </div>
                </div>
              )}

              {inputs.mode !== "height" && (
                <div className="form-control">
                  <label className="label justify-between">
                    <span className="label-text font-medium">Height (h₂)</span>
                    <span className="label-text-alt">m</span>
                  </label>
                  <input
                    type="number"
                    className="input input-bordered w-full"
                    value={inputs.height2}
                    min={0}
                    step={0.1}
                    onChange={e => setInputs({ ...inputs, height2: Number(e.target.value) })}
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Elevation height at point 2
                    </span>
                  </div>
                </div>
              )}
            </div>

            {error && (
              <div className="alert alert-error mt-2">
                <span>{error}</span>
              </div>
            )}

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Point 1: P=${result?.pressure1.toFixed(0)} Pa, v=${result?.velocity1.toFixed(2)} m/s, h=${result?.height1.toFixed(2)} m\nPoint 2: P=${result?.pressure2.toFixed(0)} Pa, v=${result?.velocity2.toFixed(2)} m/s, h=${result?.height2.toFixed(2)} m\nBernoulli Constant: ${result?.bernoulliConstant.toFixed(0)} Pa`,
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
                  inputs.density <= 0 || inputs.pressure1 < 0 || inputs.velocity1 < 0 || inputs.height1 < 0 ||
                  (inputs.mode !== "pressure" && inputs.pressure2 < 0) ||
                  (inputs.mode !== "velocity" && inputs.velocity2 < 0) ||
                  (inputs.mode !== "height" && inputs.height2 < 0)
                }
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Bernoulli Equation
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
                    <span className="text-base-content/70">Point 1 Pressure:</span>
                    <span className="font-bold text-lg text-primary">{result.pressure1.toFixed(0)} Pa</span>
                  </div>
                  <div className="text-sm text-base-content/60 text-center">
                    ({(result.pressure1 / 1000).toFixed(1)} kPa)
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Point 2 Pressure:</span>
                    <span className="font-semibold">{result.pressure2.toFixed(0)} Pa</span>
                  </div>
                  <div className="text-sm text-base-content/60 text-center">
                    ({(result.pressure2 / 1000).toFixed(1)} kPa)
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Velocity 1:</span>
                    <span className="font-semibold">{result.velocity1.toFixed(2)} m/s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Velocity 2:</span>
                    <span className="font-semibold">{result.velocity2.toFixed(2)} m/s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Height 1:</span>
                    <span className="font-semibold">{result.height1.toFixed(2)} m</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Height 2:</span>
                    <span className="font-semibold">{result.height2.toFixed(2)} m</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Bernoulli Constant:</span>
                    <span className="font-semibold text-warning">{result.bernoulliConstant.toFixed(0)} Pa</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Fluid Density:</span>
                    <span className="font-semibold">{result.density} kg/m³</span>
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
                      onClick={() => setActiveChart('pressure_flow')}
                      className={`btn btn-xs ${activeChart === 'pressure_flow' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      P vs v
                    </button>
                    <button
                      onClick={() => setActiveChart('velocity_profile')}
                      className={`btn btn-xs ${activeChart === 'velocity_profile' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      v vs h
                    </button>
                    <button
                      onClick={() => setActiveChart('energy_breakdown')}
                      className={`btn btn-xs ${activeChart === 'energy_breakdown' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Energy
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {activeChart === 'pressure_flow' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={pressureFlowData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="velocity" label={{ value: "Velocity (m/s)", position: "insideBottom", offset: -5 }} />
                        <YAxis label={{ value: "Pressure (kPa)", angle: -90, position: "insideLeft" }} />
                        <Tooltip content={<PressureTooltip />} />
                        <Line type="monotone" dataKey="pressure" stroke="#3b82f6" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'velocity_profile' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={velocityProfileData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="height" label={{ value: "Height (m)", position: "insideBottom", offset: -5 }} />
                        <YAxis label={{ value: "Velocity (m/s)", angle: -90, position: "insideLeft" }} />
                        <Tooltip content={<VelocityTooltip />} />
                        <Line type="monotone" dataKey="velocity" stroke="#10b981" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'energy_breakdown' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={energyBreakdownData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="component" />
                        <YAxis label={{ value: "Energy (kPa)", angle: -90, position: "insideLeft" }} />
                        <Tooltip formatter={(value: number) => `${value.toFixed(1)} kPa`} />
                        <Bar dataKey="value" fill="#8884d8" />
                      </BarChart>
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
                    `${item.mode}: P₁=${item.pressure1.toFixed(0)} Pa, v₁=${item.velocity1.toFixed(2)} m/s, P₂=${item.pressure2.toFixed(0)} Pa, v₂=${item.velocity2.toFixed(2)} m/s`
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
                    <th>P₁ (Pa)</th>
                    <th>v₁ (m/s)</th>
                    <th>P₂ (Pa)</th>
                    <th>v₂ (m/s)</th>
                    <th>Constant (Pa)</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((item, idx) => (
                    <tr key={idx}>
                      <td className="capitalize">{item.mode}</td>
                      <td className="font-mono">{item.pressure1.toFixed(0)}</td>
                      <td className="font-mono">{item.velocity1.toFixed(2)}</td>
                      <td className="font-mono">{item.pressure2.toFixed(0)}</td>
                      <td className="font-mono">{item.velocity2.toFixed(2)}</td>
                      <td className="font-mono">{item.bernoulliConstant.toFixed(0)}</td>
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