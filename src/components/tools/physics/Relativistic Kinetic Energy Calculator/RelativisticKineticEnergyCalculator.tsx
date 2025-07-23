"use client";

import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar
} from "recharts";

interface RelativisticInputs {
  mass: number; // kg
  velocity: number; // m/s
  mode: "velocity" | "gamma" | "energy";
  gamma: number; // Lorentz factor
  energy: number; // J
}

interface CalculationResult {
  kineticEnergy: number;
  totalEnergy: number;
  restEnergy: number;
  gamma: number;
  velocity: number;
  velocityC: number; // velocity in units of c
  beta: number; // velocity/c
}

export default function RelativisticKineticEnergyCalculator() {
  const [inputs, setInputs] = useState<RelativisticInputs>({
    mass: 1,
    velocity: 0.5 * 299792458, // 0.5c
    mode: "velocity",
    gamma: 0,
    energy: 0
  });
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [error, setError] = useState("");
  const [history, setHistory] = useState<Array<{
    mode: string;
    mass: number;
    velocity: number;
    gamma: number;
    kineticEnergy: number;
    totalEnergy: number;
    velocityC: number;
    timestamp: Date;
  }>>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'history'>(null);
  const [activeChart, setActiveChart] = useState<'kinetic_vs_velocity' | 'gamma_vs_velocity' | 'energy_breakdown'>('kinetic_vs_velocity');
  const [isCalculated, setIsCalculated] = useState(false);

  // Constants
  const c = 299792458; // Speed of light in m/s

  // Calculate Lorentz factor: γ = 1/√(1 - v²/c²)
  function calculateGamma(velocity: number): number {
    const beta = velocity / c;
    if (beta >= 1) return Infinity;
    return 1 / Math.sqrt(1 - beta * beta);
  }

  // Calculate velocity from gamma: v = c√(1 - 1/γ²)
  function calculateVelocity(gamma: number): number {
    if (gamma <= 1) return 0;
    return c * Math.sqrt(1 - 1 / (gamma * gamma));
  }

  // Calculate relativistic kinetic energy: K = (γ - 1)mc²
  function calculateKineticEnergy(mass: number, gamma: number): number {
    return (gamma - 1) * mass * c * c;
  }

  // Calculate total energy: E = γmc²
  function calculateTotalEnergy(mass: number, gamma: number): number {
    return gamma * mass * c * c;
  }

  // Calculate rest energy: E₀ = mc²
  function calculateRestEnergy(mass: number): number {
    return mass * c * c;
  }

  // Handle calculation
  function handleCalculate() {
    setError("");
    let velocity = 0;
    let gamma = 0;
    
    if (inputs.mode === "velocity") {
      if (inputs.mass <= 0) {
        setError("Mass must be positive");
        setResult(null);
        return;
      }
      if (inputs.velocity <= 0) {
        setError("Velocity must be positive");
        setResult(null);
        return;
      }
      if (inputs.velocity >= c) {
        setError("Velocity cannot exceed the speed of light");
        setResult(null);
        return;
      }
      velocity = inputs.velocity;
      gamma = calculateGamma(velocity);
    } else if (inputs.mode === "gamma") {
      if (inputs.mass <= 0) {
        setError("Mass must be positive");
        setResult(null);
        return;
      }
      if (inputs.gamma <= 1) {
        setError("Lorentz factor must be greater than 1");
        setResult(null);
        return;
      }
      gamma = inputs.gamma;
      velocity = calculateVelocity(gamma);
    } else {
      if (inputs.mass <= 0) {
        setError("Mass must be positive");
        setResult(null);
        return;
      }
      if (inputs.energy <= 0) {
        setError("Energy must be positive");
        setResult(null);
        return;
      }
      const restEnergy = calculateRestEnergy(inputs.mass);
      if (inputs.energy <= restEnergy) {
        setError("Total energy must be greater than rest energy");
        setResult(null);
        return;
      }
      gamma = inputs.energy / restEnergy;
      velocity = calculateVelocity(gamma);
    }

    const kineticEnergy = calculateKineticEnergy(inputs.mass, gamma);
    const totalEnergy = calculateTotalEnergy(inputs.mass, gamma);
    const restEnergy = calculateRestEnergy(inputs.mass);
    const velocityC = velocity / c;
    const beta = velocity / c;
    
    const calculationResult: CalculationResult = { 
      kineticEnergy, 
      totalEnergy, 
      restEnergy, 
      gamma, 
      velocity,
      velocityC,
      beta
    };
    setResult(calculationResult);
    setIsCalculated(true);
    
    setHistory([
      { 
        mode: inputs.mode, 
        mass: inputs.mass, 
        velocity, 
        gamma, 
        kineticEnergy,
        totalEnergy,
        velocityC,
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
      mass: 1,
      velocity: 0.5 * 299792458,
      mode: "velocity",
      gamma: 0,
      energy: 0
    });
    setResult(null);
    setError("");
    setHistory([]);
    setIsCalculated(false);
  };

  // Chart data: kinetic energy vs. velocity
  const kineticVsVelocityData = Array.from({ length: 20 }, (_, i) => {
    const velocity = ((i + 1) * 0.05) * c; // 0.05c to 1.0c (avoiding v=0)
    const gamma = calculateGamma(velocity);
    const kineticEnergy = calculateKineticEnergy(1, gamma); // 1 kg mass
    return {
      velocity: Number((velocity / c).toFixed(2)), // in units of c
      kineticEnergy: Number((kineticEnergy / 1e16).toFixed(2)) // in units of 10^16 J
    };
  });

  // Chart data: gamma vs. velocity
  const gammaVsVelocityData = Array.from({ length: 20 }, (_, i) => {
    const velocity = ((i + 1) * 0.05) * c; // 0.05c to 1.0c (avoiding v=0)
    const gamma = calculateGamma(velocity);
    return {
      velocity: Number((velocity / c).toFixed(2)), // in units of c
      gamma: Number(gamma.toFixed(2))
    };
  });

  // Chart data: energy breakdown for different velocities
  const energyBreakdownData = [
    { velocity: '0.1c', gamma: calculateGamma(0.1 * c), kineticEnergy: calculateKineticEnergy(1, calculateGamma(0.1 * c)) / 1e16 },
    { velocity: '0.5c', gamma: calculateGamma(0.5 * c), kineticEnergy: calculateKineticEnergy(1, calculateGamma(0.5 * c)) / 1e16 },
    { velocity: '0.8c', gamma: calculateGamma(0.8 * c), kineticEnergy: calculateKineticEnergy(1, calculateGamma(0.8 * c)) / 1e16 },
    { velocity: '0.9c', gamma: calculateGamma(0.9 * c), kineticEnergy: calculateKineticEnergy(1, calculateGamma(0.9 * c)) / 1e16 },
    { velocity: '0.95c', gamma: calculateGamma(0.95 * c), kineticEnergy: calculateKineticEnergy(1, calculateGamma(0.95 * c)) / 1e16 }
  ];

  // Debug: Log first few data points to verify calculations
  console.log('Kinetic Energy vs Velocity Data (first 5 points):', kineticVsVelocityData.slice(0, 5));
  console.log('Gamma vs Velocity Data (first 5 points):', gammaVsVelocityData.slice(0, 5));



  // Custom tooltips
  const KineticTooltip = ({ active, payload, label }: {
    active?: boolean;
    payload?: Array<{ value: number }>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Velocity: {label}c</p>
          <p className="text-sm">
            Kinetic Energy: <span className="font-medium">{payload[0].value.toFixed(2)} × 10¹⁶ J</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const GammaTooltip = ({ active, payload, label }: {
    active?: boolean;
    payload?: Array<{ value: number }>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Velocity: {label}c</p>
          <p className="text-sm">
            Lorentz Factor: <span className="font-medium">{payload[0].value.toFixed(2)}</span>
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
            <h3 className="card-title">Relativistic Kinetic Energy Calculator</h3>
            <p className="text-base-content/70">Calculate kinetic energy at relativistic speeds using E = (γ-1)mc²</p>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Input Mode</span>
              </label>
              <select
                className="select select-bordered w-full"
                value={inputs.mode}
                onChange={e => setInputs({ ...inputs, mode: e.target.value as "velocity" | "gamma" | "energy" })}
              >
                <option value="velocity">Velocity</option>
                <option value="gamma">Lorentz Factor (γ)</option>
                <option value="energy">Total Energy</option>
              </select>
            </div>

            <div className="form-control">
              <label className="label justify-between">
                <span className="label-text font-medium">Mass</span>
                <span className="label-text-alt">kg</span>
              </label>
              <input
                type="number"
                className="input input-bordered w-full"
                value={inputs.mass}
                min={1e-30}
                step={0.1}
                onChange={e => setInputs({ ...inputs, mass: Number(e.target.value) })}
              />
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Rest mass of the object
                </span>
              </div>
            </div>

            {inputs.mode === "velocity" && (
              <div className="form-control">
                <label className="label justify-between">
                  <span className="label-text font-medium">Velocity</span>
                  <span className="label-text-alt">m/s</span>
                </label>
                <input
                  type="number"
                  className="input input-bordered w-full"
                  value={inputs.velocity}
                  min={1}
                  max={c - 1}
                  step={1e6}
                  onChange={e => setInputs({ ...inputs, velocity: Number(e.target.value) })}
                />
                <label className="label">
                  <span className="label-text-alt">Max: {c.toExponential(2)} m/s (speed of light)</span>
                </label>
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Velocity of the object (must be less than c)
                  </span>
                </div>
              </div>
            )}

            {inputs.mode === "gamma" && (
              <div className="form-control">
                <label className="label justify-between">
                  <span className="label-text font-medium">Lorentz Factor (γ)</span>
                </label>
                <input
                  type="number"
                  className="input input-bordered w-full"
                  value={inputs.gamma}
                  min={1.001}
                  step={0.1}
                  onChange={e => setInputs({ ...inputs, gamma: Number(e.target.value) })}
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Lorentz factor (must be greater than 1)
                  </span>
                </div>
              </div>
            )}

            {inputs.mode === "energy" && (
              <div className="form-control">
                <label className="label justify-between">
                  <span className="label-text font-medium">Total Energy</span>
                  <span className="label-text-alt">J</span>
                </label>
                <input
                  type="number"
                  className="input input-bordered w-full"
                  value={inputs.energy}
                  min={inputs.mass * c * c}
                  step={1e12}
                  onChange={e => setInputs({ ...inputs, energy: Number(e.target.value) })}
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Total relativistic energy (must exceed rest energy)
                  </span>
                </div>
              </div>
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
                  `Kinetic Energy: ${result?.kineticEnergy.toExponential(2)} J\nTotal Energy: ${result?.totalEnergy.toExponential(2)} J\nLorentz Factor: ${result?.gamma.toFixed(2)}\nVelocity: ${result?.velocityC.toFixed(4)}c`,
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
                  inputs.mass <= 0 || 
                  (inputs.mode === "velocity" && (inputs.velocity <= 0 || inputs.velocity >= c)) ||
                  (inputs.mode === "gamma" && inputs.gamma <= 1) ||
                  (inputs.mode === "energy" && inputs.energy <= inputs.mass * c * c)
                }
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Relativistic Energy
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter relativistic parameters and click Calculate to see results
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
                    <span className="text-base-content/70">Kinetic Energy:</span>
                    <span className="font-bold text-lg text-primary">{result.kineticEnergy.toExponential(2)} J</span>
                  </div>
                  <div className="text-sm text-base-content/60 text-center">
                    ({(result.kineticEnergy / 1e12).toFixed(2)} TJ)
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Energy:</span>
                    <span className="font-semibold">{result.totalEnergy.toExponential(2)} J</span>
                  </div>
                  <div className="text-sm text-base-content/60 text-center">
                    ({(result.totalEnergy / 1e12).toFixed(2)} TJ)
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Rest Energy:</span>
                    <span className="font-semibold">{result.restEnergy.toExponential(2)} J</span>
                  </div>
                  <div className="text-sm text-base-content/60 text-center">
                    ({(result.restEnergy / 1e12).toFixed(2)} TJ)
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Lorentz Factor (γ):</span>
                    <span className="font-semibold">{result.gamma.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Velocity:</span>
                    <span className="font-semibold">{result.velocityC.toFixed(4)}c</span>
                  </div>
                  <div className="text-sm text-base-content/60 text-center">
                    ({result.velocity.toExponential(2)} m/s)
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Speed of Light:</span>
                    <span className="font-semibold">{c.toExponential(2)} m/s</span>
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
                      onClick={() => setActiveChart('kinetic_vs_velocity')}
                      className={`btn btn-xs ${activeChart === 'kinetic_vs_velocity' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      K vs v
                    </button>
                    <button
                      onClick={() => setActiveChart('gamma_vs_velocity')}
                      className={`btn btn-xs ${activeChart === 'gamma_vs_velocity' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      γ vs v
                    </button>
                    <button
                      onClick={() => setActiveChart('energy_breakdown')}
                      className={`btn btn-xs ${activeChart === 'energy_breakdown' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Breakdown
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {activeChart === 'kinetic_vs_velocity' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={kineticVsVelocityData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis 
                          dataKey="velocity" 
                          label={{ value: "Velocity (c)", position: "insideBottom", offset: -5 }}
                          domain={[0.05, 1]}
                          tickFormatter={(value) => `${value}c`}
                        />
                        <YAxis 
                          label={{ value: "Kinetic Energy (×10¹⁶ J)", angle: -90, position: "insideLeft" }}
                          domain={[0, 'dataMax']}
                        />
                        <Tooltip content={<KineticTooltip />} />
                        <Line 
                          type="monotone" 
                          dataKey="kineticEnergy" 
                          stroke="#3b82f6" 
                          strokeWidth={2} 
                          dot={{ fill: '#3b82f6', strokeWidth: 1, r: 3 }}
                          activeDot={{ r: 5, stroke: '#3b82f6', strokeWidth: 2 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'gamma_vs_velocity' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={gammaVsVelocityData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis 
                          dataKey="velocity" 
                          label={{ value: "Velocity (c)", position: "insideBottom", offset: -5 }}
                          domain={[0.05, 1]}
                          tickFormatter={(value) => `${value}c`}
                        />
                        <YAxis 
                          label={{ value: "Lorentz Factor (γ)", angle: -90, position: "insideLeft" }}
                          domain={[1, 'dataMax']}
                        />
                        <Tooltip content={<GammaTooltip />} />
                        <Line 
                          type="monotone" 
                          dataKey="gamma" 
                          stroke="#10b981" 
                          strokeWidth={2} 
                          dot={{ fill: '#10b981', strokeWidth: 1, r: 3 }}
                          activeDot={{ r: 5, stroke: '#10b981', strokeWidth: 2 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'energy_breakdown' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={energyBreakdownData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="velocity" />
                        <YAxis 
                          label={{ value: "Kinetic Energy (×10¹⁶ J)", angle: -90, position: "insideLeft" }}
                          domain={[0, 'dataMax']}
                        />
                        <Tooltip formatter={(value: number) => `${value.toFixed(2)} × 10¹⁶ J`} />
                        <Bar dataKey="kineticEnergy" fill="#8884d8" />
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
                    `${item.mode}: K.E.=${item.kineticEnergy.toExponential(2)} J, γ=${item.gamma.toFixed(2)}, v=${item.velocityC.toFixed(4)}c`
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
                    <th>Mass (kg)</th>
                    <th>Velocity (c)</th>
                    <th>γ</th>
                    <th>K.E. (J)</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((item, idx) => (
                    <tr key={idx}>
                      <td className="capitalize">{item.mode}</td>
                      <td className="font-mono">{item.mass.toFixed(2)}</td>
                      <td className="font-mono">{item.velocityC.toFixed(4)}</td>
                      <td className="font-mono">{item.gamma.toFixed(2)}</td>
                      <td className="font-mono">{item.kineticEnergy.toExponential(2)}</td>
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