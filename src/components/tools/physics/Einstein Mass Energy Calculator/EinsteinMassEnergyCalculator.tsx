"use client";

import { useState } from 'react';
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

interface EinsteinInputs {
  mass: number; // kg
  mode: "mass_to_energy" | "energy_to_mass";
  energy: number; // J
}

interface CalculationResult {
  energy: number;
  mass: number;
  equivalentMass: number; // in atomic mass units
  equivalentEnergy: number; // in eV
}

interface HistoryItem {
  mode: string;
  mass: number;
  energy: number;
  equivalentMass: number;
  equivalentEnergy: number;
  timestamp: Date;
}

interface TooltipProps {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
}

type EinsteinMassEnergyCalculatorProps = {
  initialMass?: number;
};

export default function EinsteinMassEnergyCalculator({ 
  initialMass = 1 
}: EinsteinMassEnergyCalculatorProps): React.JSX.Element {
  const [inputs, setInputs] = useState<EinsteinInputs>({
    mass: initialMass,
    mode: "mass_to_energy",
    energy: 0
  });
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [error, setError] = useState("");
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'history'>(null);
  const [activeChart, setActiveChart] = useState<'energy_vs_mass' | 'small_masses' | 'energy_breakdown'>('energy_vs_mass');
  const [isCalculated, setIsCalculated] = useState(false);

  // Constants
  const c = 299792458; // Speed of light in m/s
  const eV = 1.602176634e-19; // Electron volt in J
  const u = 1.66053907e-27; // Atomic mass unit in kg

  // Calculate energy from mass: E = mc²
  function calculateEnergy(mass: number): number {
    return mass * c * c;
  }

  // Calculate mass from energy: m = E/c²
  function calculateMass(energy: number): number {
    return energy / (c * c);
  }

  // Convert mass to atomic mass units
  function massToAMU(mass: number): number {
    return mass / u;
  }

  // Convert energy to electron volts
  function energyToEV(energy: number): number {
    return energy / eV;
  }

  // Handle calculation
  function handleCalculate() {
    setError("");
    
    if (inputs.mode === "mass_to_energy") {
      if (inputs.mass <= 0) {
        setError("Mass must be positive");
        setResult(null);
        return;
      }
      const energy = calculateEnergy(inputs.mass);
      const equivalentEnergy = energyToEV(energy);
      const equivalentMass = massToAMU(inputs.mass);
      
      const calculationResult: CalculationResult = { 
        energy, 
        mass: inputs.mass, 
        equivalentMass,
        equivalentEnergy
      };
      setResult(calculationResult);
      setIsCalculated(true);
      
      setHistory([
        { 
          mode: inputs.mode, 
          mass: inputs.mass, 
          energy,
          equivalentMass,
          equivalentEnergy,
          timestamp: new Date()
        },
        ...history.slice(0, 9)
      ]);
    } else {
      if (inputs.energy <= 0) {
        setError("Energy must be positive");
        setResult(null);
        return;
      }
      const mass = calculateMass(inputs.energy);
      const equivalentEnergy = energyToEV(inputs.energy);
      const equivalentMass = massToAMU(mass);
      
      const calculationResult: CalculationResult = { 
        energy: inputs.energy, 
        mass,
        equivalentMass,
        equivalentEnergy
      };
      setResult(calculationResult);
      setIsCalculated(true);
      
      setHistory([
        { 
          mode: inputs.mode, 
          mass, 
          energy: inputs.energy,
          equivalentMass,
          equivalentEnergy,
          timestamp: new Date()
        },
        ...history.slice(0, 9)
      ]);
    }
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
      mode: "mass_to_energy",
      energy: 0
    });
    setResult(null);
    setError("");
    setHistory([]);
    setIsCalculated(false);
  };

  // Chart data: energy vs. mass
  const energyVsMassData = Array.from({ length: 21 }, (_, i) => {
    const mass = 0.1 + i * 0.1; // 0.1 to 2.1 kg
    const energy = calculateEnergy(mass);
    return {
      mass: Number(mass.toFixed(1)),
      energy: Number((energy / 1e16).toFixed(2)) // in units of 10^16 J
    };
  });

  // Chart data: energy vs. mass (log scale for small masses)
  const smallMassesData = Array.from({ length: 21 }, (_, i) => {
    const mass = Math.pow(10, -6 + i * 0.3); // 10^-6 to 10^0.3 kg
    const energy = calculateEnergy(mass);
    return {
      mass: Number((mass * 1000).toFixed(2)), // in g
      energy: Number((energy / 1e12).toFixed(2)) // in units of 10^12 J
    };
  });

  // Chart data: energy breakdown for common objects
  const energyBreakdownData = [
    { object: '1 kg', mass: 1, energy: calculateEnergy(1) },
    { object: '1 g', mass: 0.001, energy: calculateEnergy(0.001) },
    { object: '1 mg', mass: 0.000001, energy: calculateEnergy(0.000001) },
    { object: '1 μg', mass: 0.000000001, energy: calculateEnergy(0.000000001) }
  ];

  // Custom tooltips
  const EnergyTooltip = ({ active, payload, label }: TooltipProps) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Mass: {label} kg</p>
          <p className="text-sm">
            Energy: <span className="font-medium">{payload[0].value.toFixed(2)} × 10¹⁶ J</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const SmallMassTooltip = ({ active, payload, label }: TooltipProps) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Mass: {label} g</p>
          <p className="text-sm">
            Energy: <span className="font-medium">{payload[0].value.toFixed(2)} × 10¹² J</span>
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
            <h3 className="card-title">Einstein Mass-Energy Calculator</h3>
            <p className="text-base-content/70">Calculate the energy equivalent of mass using E = mc²</p>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Calculation Mode</span>
              </label>
              <select
                className="select select-bordered w-full"
                value={inputs.mode}
                onChange={e => setInputs({ ...inputs, mode: e.target.value as "mass_to_energy" | "energy_to_mass" })}
              >
                <option value="mass_to_energy">Mass to Energy</option>
                <option value="energy_to_mass">Energy to Mass</option>
              </select>
            </div>

            {inputs.mode === "mass_to_energy" ? (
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
                    Mass of the object (1 kg = 9×10¹⁶ J)
                  </span>
                </div>
              </div>
            ) : (
              <div className="form-control">
                <label className="label justify-between">
                  <span className="label-text font-medium">Energy</span>
                  <span className="label-text-alt">J</span>
                </label>
                <input
                  type="number"
                  className="input input-bordered w-full"
                  value={inputs.energy}
                  min={1e-30}
                  step={1e12}
                  onChange={e => setInputs({ ...inputs, energy: Number(e.target.value) })}
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Energy of the system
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
                  `Energy: ${result?.energy.toExponential(2)} J\nMass: ${result?.mass.toExponential(2)} kg\nEquivalent Energy: ${result?.equivalentEnergy.toExponential(2)} eV`,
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
                disabled={inputs.mode === "mass_to_energy" ? inputs.mass <= 0 : inputs.energy <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate E = mc²
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter mass or energy and click Calculate to see results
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
                    <span className="text-base-content/70">Energy:</span>
                    <span className="font-bold text-lg text-primary">{result.energy.toExponential(2)} J</span>
                  </div>
                  <div className="text-sm text-base-content/60 text-center">
                    ({(result.energy / 1e12).toFixed(2)} TJ)
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Mass:</span>
                    <span className="font-semibold">{result.mass.toExponential(2)} kg</span>
                  </div>
                  <div className="text-sm text-base-content/60 text-center">
                    ({(result.mass * 1000).toFixed(2)} g)
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Energy (eV):</span>
                    <span className="font-semibold">{result.equivalentEnergy.toExponential(2)} eV</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Mass (u):</span>
                    <span className="font-semibold">{result.equivalentMass.toFixed(2)} u</span>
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
                      onClick={() => setActiveChart('energy_vs_mass')}
                      className={`btn btn-xs ${activeChart === 'energy_vs_mass' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      E vs m
                    </button>
                    <button
                      onClick={() => setActiveChart('small_masses')}
                      className={`btn btn-xs ${activeChart === 'small_masses' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Small m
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
                  {activeChart === 'energy_vs_mass' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={energyVsMassData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="mass" label={{ value: "Mass (kg)", position: "insideBottom", offset: -5 }} />
                        <YAxis label={{ value: "Energy (×10¹⁶ J)", angle: -90, position: "insideLeft" }} />
                        <Tooltip content={<EnergyTooltip />} />
                        <Line type="monotone" dataKey="energy" stroke="#3b82f6" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'small_masses' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={smallMassesData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="mass" label={{ value: "Mass (g)", position: "insideBottom", offset: -5 }} />
                        <YAxis label={{ value: "Energy (×10¹² J)", angle: -90, position: "insideLeft" }} />
                        <Tooltip content={<SmallMassTooltip />} />
                        <Line type="monotone" dataKey="energy" stroke="#10b981" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'energy_breakdown' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={energyBreakdownData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="object" />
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
                    `${item.mode.replace('_', ' ')}: E=${item.energy.toExponential(2)} J, m=${item.mass.toExponential(2)} kg`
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
                    <th>Energy (J)</th>
                    <th>Energy (eV)</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((item, idx) => (
                    <tr key={idx}>
                      <td className="capitalize">{item.mode.replace('_', ' ')}</td>
                      <td className="font-mono">{item.mass.toExponential(2)}</td>
                      <td className="font-mono">{item.energy.toExponential(2)}</td>
                      <td className="font-mono">{item.equivalentEnergy.toExponential(2)}</td>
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