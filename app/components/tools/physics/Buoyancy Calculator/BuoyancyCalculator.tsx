"use client";

import { useState } from 'react';
import { Line, LineChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

interface BuoyancyInputs {
  objectVolume: number; // m³
  objectDensity: number; // kg/m³
  fluidDensity: number; // kg/m³
  objectMass: number; // kg
  mode: "volume_density" | "mass_volume";
}

interface CalculationResult {
  buoyantForce: number;
  weight: number;
  netForce: number;
  objectVolume: number;
  objectMass: number;
  objectDensity: number;
  fluidDensity: number;
  submergedVolume: number;
  floatationStatus: string;
  percentageSubmerged: number;
}

type BuoyancyCalculatorProps = {
  initialDensity?: number;
  initialVolume?: number;
};

export default function BuoyancyCalculator({ 
  initialDensity = 1000, 
  initialVolume = 0.001 
}: BuoyancyCalculatorProps) {
  const [inputs, setInputs] = useState<BuoyancyInputs>({
    objectVolume: initialVolume, 
    objectDensity: 800, // oil
    fluidDensity: initialDensity, // water
    objectMass: 0,
    mode: "volume_density"
  });
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [error, setError] = useState("");
  const [history, setHistory] = useState<Array<{
    mode: string;
    objectVolume: number;
    objectMass: number;
    objectDensity: number;
    fluidDensity: number;
    buoyantForce: number;
    weight: number;
    netForce: number;
    floatationStatus: string;
    timestamp: Date;
  }>>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'history'>(null);
  const [activeChart, setActiveChart] = useState<'force_comparison' | 'density_analysis' | 'submersion_breakdown'>('force_comparison');
  const [isCalculated, setIsCalculated] = useState(false);

  // Constants
  const g = 9.81; // gravitational acceleration m/s²

  // Calculate buoyant force: F_b = ρ_fluid × V_submerged × g
  function calculateBuoyantForce(fluidDensity: number, volume: number): number {
    return fluidDensity * volume * g;
  }

  // Calculate weight: W = mg = ρ_object × V_object × g
  function calculateWeight(objectDensity: number, volume: number): number {
    return objectDensity * volume * g;
  }

  // Calculate net force
  function calculateNetForce(buoyantForce: number, weight: number): number {
    return buoyantForce - weight;
  }

  // Calculate percentage submerged
  function calculatePercentageSubmerged(objectDensity: number, fluidDensity: number): number {
    if (fluidDensity === 0) return 0;
    return Math.min(100, (objectDensity / fluidDensity) * 100);
  }

  // Determine floatation status
  function getFloatationStatus(netForce: number, objectDensity: number, fluidDensity: number): string {
    if (objectDensity < fluidDensity) {
      return "Floats (Partially Submerged)";
    } else if (objectDensity === fluidDensity) {
      return "Neutral Buoyancy";
    } else {
      return "Sinks (Fully Submerged)";
    }
  }

  // Consolidated typed input handler
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    setInputs(prev => ({
      ...prev,
      [name]: name === 'objectVolume' || name === 'objectDensity' || 
              name === 'fluidDensity' || name === 'objectMass'
        ? Number(value)
        : value
    }));
  };

  // Handle calculation
  function handleCalculate() {
    setError("");
    let objectVolume = inputs.objectVolume;
    let objectDensity = inputs.objectDensity;
    let objectMass = inputs.objectMass;
    
    if (inputs.mode === "volume_density") {
      if (inputs.objectVolume <= 0 || inputs.objectDensity <= 0 || inputs.fluidDensity <= 0) {
        setError("All values must be positive");
        setResult(null);
        return;
      }
      objectVolume = inputs.objectVolume;
      objectDensity = inputs.objectDensity;
      objectMass = objectDensity * objectVolume;
    } else {
      if (inputs.objectMass <= 0 || inputs.objectVolume <= 0 || inputs.fluidDensity <= 0) {
        setError("All values must be positive");
        setResult(null);
        return;
      }
      objectMass = inputs.objectMass;
      objectVolume = inputs.objectVolume;
      objectDensity = objectMass / objectVolume;
    }

    const buoyantForce = calculateBuoyantForce(inputs.fluidDensity, objectVolume);
    const weight = calculateWeight(objectDensity, objectVolume);
    const netForce = calculateNetForce(buoyantForce, weight);
    const percentageSubmerged = calculatePercentageSubmerged(objectDensity, inputs.fluidDensity);
    const submergedVolume = objectVolume * (percentageSubmerged / 100);
    const floatationStatus = getFloatationStatus(netForce, objectDensity, inputs.fluidDensity);
    
    const calculationResult: CalculationResult = { 
      buoyantForce, 
      weight, 
      netForce,
      objectVolume,
      objectMass,
      objectDensity,
      fluidDensity: inputs.fluidDensity,
      submergedVolume,
      floatationStatus,
      percentageSubmerged
    };
    setResult(calculationResult);
    setIsCalculated(true);
    
    setHistory([
      { 
        mode: inputs.mode, 
        objectVolume, 
        objectMass, 
        objectDensity,
        fluidDensity: inputs.fluidDensity,
        buoyantForce,
        weight,
        netForce,
        floatationStatus,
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
      objectVolume: 0.001,
      objectDensity: 800,
      fluidDensity: 1000,
      objectMass: 0,
      mode: "volume_density"
    });
    setResult(null);
    setError("");
    setHistory([]);
    setIsCalculated(false);
  };

  // Chart data: force comparison
  const forceComparisonData = result ? [
    { force: 'Buoyant Force', value: result.buoyantForce, color: '#0088FE' },
    { force: 'Weight', value: result.weight, color: '#FF8042' },
    { force: 'Net Force', value: result.netForce, color: '#00C49F' }
  ] : [];

  // Chart data: density analysis
  const densityAnalysisData = Array.from({ length: 21 }, (_, i) => {
    const objectDensity = i * 100; // 0 to 2000 kg/m³
    const buoyantForce = calculateBuoyantForce(inputs.fluidDensity, inputs.objectVolume);
    const weight = calculateWeight(objectDensity, inputs.objectVolume);
    const netForce = calculateNetForce(buoyantForce, weight);
    return {
      density: Number(objectDensity.toFixed(0)),
      netForce: Number((netForce / 10).toFixed(1)) // in units of 10 N
    };
  });

  // Chart data: submersion breakdown
  const submersionBreakdownData = result ? [
    { 
      component: 'Submerged Volume', 
      value: result.submergedVolume * 1000, // in liters
      color: '#0088FE'
    },
    { 
      component: 'Floating Volume', 
      value: (result.objectVolume - result.submergedVolume) * 1000, // in liters
      color: '#00C49F'
    }
  ] : [];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  // Custom tooltips
  const ForceTooltip = ({ 
    active, 
    payload, 
    label 
  }: {
    active?: boolean;
    payload?: Array<{ value: number; name: string }>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      const buoyantValue = payload.find(p => p.name === 'buoyant')?.value ?? 0;
      const weightValue = payload.find(p => p.name === 'weight')?.value ?? 0;
      
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Volume: {label} L</p>
          <p className="text-sm">Buoyant Force: <span className="font-medium">{buoyantValue.toFixed(2)} N</span></p>
          <p className="text-sm">Weight: <span className="font-medium">{weightValue.toFixed(2)} N</span></p>
        </div>
      );
    }
    return null;
  };

  const DensityTooltip = ({ 
    active, 
    payload, 
    label 
  }: {
    active?: boolean;
    payload?: Array<{ value: number }>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      const value = payload[0].value ?? 0;
      
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Density: {label} kg/m³</p>
          <p className="text-sm">Net Force: <span className="font-medium">{value.toFixed(2)} N</span></p>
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
            <h3 className="card-title">Buoyancy Calculator</h3>
            <p className="text-base-content/70">Calculate buoyant force and floatation behavior of objects in fluids</p>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Input Mode</span>
              </label>
              <select
                name="mode"
                value={inputs.mode}
                onChange={handleInputChange}
                className="select select-bordered w-full"
              >
                <option value="volume_density">Volume & Density</option>
                <option value="mass_volume">Mass & Volume</option>
              </select>
            </div>

            <div className="form-control">
              <label className="label justify-between">
                <span className="label-text font-medium">Fluid Density</span>
                <span className="label-text-alt">kg/m³</span>
              </label>
              <input
                type="number"
                name="fluidDensity"
                value={inputs.fluidDensity}
                onChange={handleInputChange}
                className="input input-bordered w-full"
                min={1}
                step={1}
              />
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Density of the fluid (water: 1000 kg/m³, oil: 800 kg/m³, air: 1.225 kg/m³)
                </span>
              </div>
            </div>

            <div className="form-control">
              <label className="label justify-between">
                <span className="label-text font-medium">Object Volume</span>
                <span className="label-text-alt">m³</span>
              </label>
              <input
                type="number"
                name="objectVolume"
                value={inputs.objectVolume}
                onChange={handleInputChange}
                className="input input-bordered w-full"
                min="0.0001"
                step="0.0001"
              />
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Volume of the object (1 liter = 0.001 m³)
                </span>
              </div>
            </div>

            {inputs.mode === "volume_density" ? (
              <div className="form-control">
                <label className="label justify-between">
                  <span className="label-text font-medium">Object Density</span>
                  <span className="label-text-alt">kg/m³</span>
                </label>
                <input
                  type="number"
                  name="objectDensity"
                  value={inputs.objectDensity}
                  onChange={handleInputChange}
                  className="input input-bordered w-full"
                  min="0.1"
                  step="0.1"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Density of the object (wood: 600-800 kg/m³, steel: 7850 kg/m³)
                  </span>
                </div>
              </div>
            ) : (
              <div className="form-control">
                <label className="label justify-between">
                  <span className="label-text font-medium">Object Mass</span>
                  <span className="label-text-alt">kg</span>
                </label>
                <input
                  type="number"
                  name="objectMass"
                  value={inputs.objectMass}
                  onChange={handleInputChange}
                  className="input input-bordered w-full"
                  min="0.1"
                  step="0.1"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Mass of the object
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
                  `Buoyant Force: ${result?.buoyantForce.toFixed(2)} N\nWeight: ${result?.weight.toFixed(2)} N\nNet Force: ${result?.netForce.toFixed(2)} N\nStatus: ${result?.floatationStatus}`,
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
                  inputs.fluidDensity <= 0 || inputs.objectVolume <= 0 ||
                  (inputs.mode === "volume_density" && inputs.objectDensity <= 0) ||
                  (inputs.mode === "mass_volume" && inputs.objectMass <= 0)
                }
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Buoyancy
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter object and fluid parameters and click Calculate to see results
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
                    <span className="text-base-content/70">Buoyant Force:</span>
                    <span className="font-bold text-lg text-primary">{result.buoyantForce.toFixed(2)} N</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Weight:</span>
                    <span className="font-semibold">{result.weight.toFixed(2)} N</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Net Force:</span>
                    <span className="font-semibold text-warning">{result.netForce.toFixed(2)} N</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Status:</span>
                    <span className="font-semibold">{result.floatationStatus}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">% Submerged:</span>
                    <span className="font-semibold">{result.percentageSubmerged.toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Object Volume:</span>
                    <span className="font-semibold">{(result.objectVolume * 1000).toFixed(1)} L</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Object Mass:</span>
                    <span className="font-semibold">{result.objectMass.toFixed(2)} kg</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Object Density:</span>
                    <span className="font-semibold">{result.objectDensity.toFixed(0)} kg/m³</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Fluid Density:</span>
                    <span className="font-semibold">{result.fluidDensity} kg/m³</span>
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
                      onClick={() => setActiveChart('force_comparison')}
                      className={`btn btn-xs ${activeChart === 'force_comparison' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Forces
                    </button>
                    <button
                      onClick={() => setActiveChart('density_analysis')}
                      className={`btn btn-xs ${activeChart === 'density_analysis' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Density
                    </button>
                    <button
                      onClick={() => setActiveChart('submersion_breakdown')}
                      className={`btn btn-xs ${activeChart === 'submersion_breakdown' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Submersion
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {activeChart === 'force_comparison' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={forceComparisonData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="force" />
                        <YAxis label={{ value: "Force (N)", angle: -90, position: "insideLeft" }} />
                        <Tooltip content={<ForceTooltip />} />
                        <Bar dataKey="value" fill="#8884d8" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'density_analysis' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={densityAnalysisData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="density" label={{ value: "Object Density (kg/m³)", position: "insideBottom", offset: -5 }} />
                        <YAxis label={{ value: "Net Force (×10 N)", angle: -90, position: "insideLeft" }} />
                        <Tooltip content={<DensityTooltip />} />
                        <Line type="monotone" dataKey="netForce" stroke="#10b981" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'submersion_breakdown' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={submersionBreakdownData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                        >
                          {submersionBreakdownData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value) => [`${Number(value).toFixed(1)} L`, '']} />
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
                    `${item.mode}: F_b=${item.buoyantForce.toFixed(2)} N, W=${item.weight.toFixed(2)} N, Net=${item.netForce.toFixed(2)} N, Status=${item.floatationStatus}`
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
                    <th>Volume (L)</th>
                    <th>Mass (kg)</th>
                    <th>Buoyant (N)</th>
                    <th>Weight (N)</th>
                    <th>Net (N)</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((item, idx) => (
                    <tr key={idx}>
                      <td className="capitalize">{item.mode.replace('_', ' ')}</td>
                      <td className="font-mono">{(item.objectVolume * 1000).toFixed(1)}</td>
                      <td className="font-mono">{item.objectMass.toFixed(2)}</td>
                      <td className="font-mono">{item.buoyantForce.toFixed(2)}</td>
                      <td className="font-mono">{item.weight.toFixed(2)}</td>
                      <td className="font-mono">{item.netForce.toFixed(2)}</td>
                      <td className="text-sm">{item.floatationStatus}</td>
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