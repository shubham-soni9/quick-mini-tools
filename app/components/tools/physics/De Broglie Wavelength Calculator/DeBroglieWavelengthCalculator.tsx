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
  ResponsiveContainer
} from "recharts";

type DeBroglieWavelengthCalculatorProps = {
  initialMass?: number;
  initialVelocity?: number;
};

interface DeBroglieInputs {
  mass: number; // kg
  velocity: number; // m/s
  momentum: number; // kg⋅m/s
  mode: "mass_velocity" | "momentum";
}

interface CalculationResult {
  wavelength: number;
  momentum: number;
  energy: number;
  frequency: number;
}

interface HistoryItem {
  mode: string;
  mass: number;
  velocity: number;
  momentum: number;
  wavelength: number;
  energy: number;
  frequency: number;
  timestamp: Date;
}

interface TooltipProps {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
}

const DeBroglieWavelengthCalculator = ({ 
  initialMass = 9.11e-31, 
  initialVelocity = 1e6 
}: DeBroglieWavelengthCalculatorProps) => {
  const [inputs, setInputs] = useState<DeBroglieInputs>({
    mass: initialMass,
    velocity: initialVelocity,
    momentum: 0,
    mode: "mass_velocity"
  });
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [error, setError] = useState("");
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'history'>(null);
  const [activeChart, setActiveChart] = useState<'wavelength_vs_velocity' | 'wavelength_vs_mass' | 'energy_distribution'>('wavelength_vs_velocity');
  const [isCalculated, setIsCalculated] = useState(false);

  // Constants
  const h = 6.62607015e-34; // Planck's constant in J⋅s

  // Calculate De Broglie wavelength: λ = h/p
  function calculateWavelength(momentum: number): number {
    if (momentum <= 0) return 0;
    return h / momentum;
  }

  // Calculate kinetic energy: E = ½mv²
  function calculateEnergy(mass: number, velocity: number): number {
    return 0.5 * mass * velocity * velocity;
  }

  // Calculate frequency: ν = E/h
  function calculateFrequency(energy: number): number {
    return energy / h;
  }

  // Handle calculation
  function handleCalculate() {
    setError("");
    let momentum = 0;
    let energy = 0;
    let frequency = 0;
    
    if (inputs.mode === "mass_velocity") {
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
      momentum = inputs.mass * inputs.velocity;
      energy = calculateEnergy(inputs.mass, inputs.velocity);
    } else {
      if (inputs.momentum <= 0) {
        setError("Momentum must be positive");
        setResult(null);
        return;
      }
      momentum = inputs.momentum;
      // Estimate energy assuming electron mass for frequency calculation
      energy = (momentum * momentum) / (2 * 9.1093837015e-31);
    }

    const wavelength = calculateWavelength(momentum);
    frequency = calculateFrequency(energy);
    
    const calculationResult: CalculationResult = { wavelength, momentum, energy, frequency };
    setResult(calculationResult);
    setIsCalculated(true);
    
    setHistory([
      { 
        mode: inputs.mode, 
        mass: inputs.mass, 
        velocity: inputs.velocity, 
        momentum, 
        wavelength,
        energy,
        frequency,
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
      mass: initialMass,
      velocity: initialVelocity,
      momentum: 0,
      mode: "mass_velocity"
    });
    setResult(null);
    setError("");
    setHistory([]);
    setIsCalculated(false);
  };

  // Chart data: wavelength vs. velocity for electron
  const wavelengthVsVelocityData = Array.from({ length: 21 }, (_, i) => {
    const velocity = 1e5 + i * 1e5; // 1e5 to 2.1e6 m/s
    const momentum = 9.1093837015e-31 * velocity;
    const wavelength = calculateWavelength(momentum);
    return {
      velocity: Number((velocity / 1e6).toFixed(1)), // in Mm/s
      wavelength: Number(wavelength.toExponential(2))
    };
  });

  // Chart data: wavelength vs. mass for fixed velocity
  const wavelengthVsMassData = Array.from({ length: 21 }, (_, i) => {
    const mass = 1e-31 + i * 1e-31; // 1e-31 to 2.1e-30 kg
    const momentum = mass * 1e6;
    const wavelength = calculateWavelength(momentum);
    return {
      mass: Number((mass / 1e-31).toFixed(1)), // in units of 1e-31 kg
      wavelength: Number(wavelength.toExponential(2))
    };
  });

  // Chart data: energy distribution for different particles
  const energyDistributionData = [
    { particle: 'Electron', mass: 9.1093837015e-31, velocity: 1e6, energy: calculateEnergy(9.1093837015e-31, 1e6) },
    { particle: 'Proton', mass: 1.67262192e-27, velocity: 1e6, energy: calculateEnergy(1.67262192e-27, 1e6) },
    { particle: 'Neutron', mass: 1.674927498e-27, velocity: 1e6, energy: calculateEnergy(1.674927498e-27, 1e6) },
    { particle: 'Alpha', mass: 6.64465723e-27, velocity: 1e6, energy: calculateEnergy(6.64465723e-27, 1e6) }
  ];

  // Custom tooltips
  const WavelengthTooltip = ({ active, payload, label }: TooltipProps) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Velocity: {label} Mm/s</p>
          <p className="text-sm">
            Wavelength: <span className="font-medium">{payload[0].value.toExponential(2)} m</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const MassTooltip = ({ active, payload, label }: TooltipProps) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Mass: {label} × 10⁻³¹ kg</p>
          <p className="text-sm">
            Wavelength: <span className="font-medium">{payload[0].value.toExponential(2)} m</span>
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
            <h3 className="card-title">De Broglie Wavelength Calculator</h3>
            <p className="text-base-content/70">Calculate the wavelength of matter waves using λ = h/p</p>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Calculation Mode</span>
              </label>
              <select
                className="select select-bordered w-full"
                value={inputs.mode}
                onChange={e => setInputs({ ...inputs, mode: e.target.value as "mass_velocity" | "momentum" })}
              >
                <option value="mass_velocity">Mass and Velocity</option>
                <option value="momentum">Momentum</option>
              </select>
            </div>

            {inputs.mode === "mass_velocity" ? (
              <>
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
                    step={1e-30}
                    onChange={e => setInputs({ ...inputs, mass: Number(e.target.value) })}
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Mass of the particle (e.g., electron: 9.11×10⁻³¹ kg)
                    </span>
                  </div>
                </div>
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
                    step={1000}
                    onChange={e => setInputs({ ...inputs, velocity: Number(e.target.value) })}
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Velocity of the particle
                    </span>
                  </div>
                </div>
              </>
            ) : (
              <div className="form-control">
                <label className="label justify-between">
                  <span className="label-text font-medium">Momentum</span>
                  <span className="label-text-alt">kg⋅m/s</span>
                </label>
                <input
                  type="number"
                  className="input input-bordered w-full"
                  value={inputs.momentum}
                  min={1e-30}
                  step={1e-30}
                  onChange={e => setInputs({ ...inputs, momentum: Number(e.target.value) })}
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Momentum of the particle (p = mv)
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
                  `De Broglie Wavelength: ${result?.wavelength.toExponential(2)} m\nMomentum: ${result?.momentum.toExponential(2)} kg⋅m/s\nEnergy: ${result?.energy.toExponential(2)} J`,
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
                disabled={inputs.mode === "mass_velocity" ? (inputs.mass <= 0 || inputs.velocity <= 0) : inputs.momentum <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Wavelength
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter particle details and click Calculate to see results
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
                    <span className="text-base-content/70">Wavelength:</span>
                    <span className="font-bold text-lg text-primary">{result.wavelength.toExponential(2)} m</span>
                  </div>
                  <div className="text-sm text-base-content/60 text-center">
                    ({(result.wavelength * 1e9).toFixed(2)} nm)
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Momentum:</span>
                    <span className="font-semibold">{result.momentum.toExponential(2)} kg⋅m/s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Kinetic Energy:</span>
                    <span className="font-semibold">{result.energy.toExponential(2)} J</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Frequency:</span>
                    <span className="font-semibold">{result.frequency.toExponential(2)} Hz</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Planck's Constant:</span>
                    <span className="font-semibold">{h.toExponential(2)} J⋅s</span>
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
                      onClick={() => setActiveChart('wavelength_vs_velocity')}
                      className={`btn btn-xs ${activeChart === 'wavelength_vs_velocity' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      λ vs v
                    </button>
                    <button
                      onClick={() => setActiveChart('wavelength_vs_mass')}
                      className={`btn btn-xs ${activeChart === 'wavelength_vs_mass' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      λ vs m
                    </button>
                    <button
                      onClick={() => setActiveChart('energy_distribution')}
                      className={`btn btn-xs ${activeChart === 'energy_distribution' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Energy
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {activeChart === 'wavelength_vs_velocity' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={wavelengthVsVelocityData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="velocity" label={{ value: "Velocity (Mm/s)", position: "insideBottom", offset: -5 }} />
                        <YAxis label={{ value: "Wavelength (m)", angle: -90, position: "insideLeft" }} />
                        <Tooltip content={<WavelengthTooltip />} />
                        <Line type="monotone" dataKey="wavelength" stroke="#3b82f6" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'wavelength_vs_mass' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={wavelengthVsMassData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="mass" label={{ value: "Mass (×10⁻³¹ kg)", position: "insideBottom", offset: -5 }} />
                        <YAxis label={{ value: "Wavelength (m)", angle: -90, position: "insideLeft" }} />
                        <Tooltip content={<MassTooltip />} />
                        <Line type="monotone" dataKey="wavelength" stroke="#10b981" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'energy_distribution' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={energyDistributionData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="particle" />
                        <YAxis label={{ value: "Energy (J)", angle: -90, position: "insideLeft" }} />
                        <Tooltip formatter={(value: number) => value.toExponential(2)} />
                        <Bar dataKey="energy" fill="#8884d8" />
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
                    `${item.mode.replace('_', ' ')}: λ=${item.wavelength.toExponential(2)} m, p=${item.momentum.toExponential(2)} kg⋅m/s`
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
                    <th>Velocity (m/s)</th>
                    <th>Momentum (kg⋅m/s)</th>
                    <th>Wavelength (m)</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((item, idx) => (
                    <tr key={idx}>
                      <td className="capitalize">{item.mode.replace('_', ' ')}</td>
                      <td className="font-mono">{item.mass.toExponential(2)}</td>
                      <td className="font-mono">{item.velocity.toExponential(2)}</td>
                      <td className="font-mono">{item.momentum.toExponential(2)}</td>
                      <td className="font-mono">{item.wavelength.toExponential(2)}</td>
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

export default DeBroglieWavelengthCalculator;