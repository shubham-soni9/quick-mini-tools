"use client";

import { useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Bar,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

interface DensityInputs {
  mass: number; // kg
  volume: number; // m³
  mode: "mass_volume" | "weight_volume" | "specific_gravity";
  weight: number; // N
  specificGravity: number;
}

interface CalculationResult {
  density: number;
  mass: number;
  volume: number;
  weight: number;
  specificGravity: number;
  densityInGcm3: number;
  densityInLbFt3: number;
  materialType: string;
}

type DensityCalculatorProps = {
  initialMass?: number;
  initialVolume?: number;
};

const DensityCalculator = ({ 
  initialMass = 1, 
  initialVolume = 0.001 
}: DensityCalculatorProps) => {
  const [inputs, setInputs] = useState<DensityInputs>({
    mass: initialMass,
    volume: initialVolume,
    mode: "mass_volume",
    weight: 0,
    specificGravity: 0
  });
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [error, setError] = useState("");
  const [history, setHistory] = useState<any[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'history'>(null);
  const [activeChart, setActiveChart] = useState<'density_comparison' | 'material_breakdown' | 'unit_conversion'>('density_comparison');
  const [isCalculated, setIsCalculated] = useState(false);

  // Constants
  const g = 9.81; // gravitational acceleration m/s²
  const waterDensity = 1000; // kg/m³

  // Calculate density: ρ = m/V
  function calculateDensity(mass: number, volume: number): number {
    return mass / volume;
  }

  // Calculate mass from weight: m = W/g
  function calculateMassFromWeight(weight: number): number {
    return weight / g;
  }

  // Calculate weight from mass: W = mg
  function calculateWeightFromMass(mass: number): number {
    return mass * g;
  }

  // Calculate specific gravity: SG = ρ_object / ρ_water
  function calculateSpecificGravity(density: number): number {
    return density / waterDensity;
  }

  // Convert density to g/cm³
  function densityToGcm3(density: number): number {
    return density / 1000;
  }

  // Convert density to lb/ft³
  function densityToLbFt3(density: number): number {
    return density * 0.062428;
  }

  // Determine material type based on density
  function getMaterialType(density: number): string {
    if (density < 100) return "Very Light (Foam, Cork)";
    if (density < 500) return "Light (Wood, Plastic)";
    if (density < 2000) return "Medium (Concrete, Glass)";
    if (density < 8000) return "Heavy (Iron, Steel)";
    if (density < 15000) return "Very Heavy (Lead, Gold)";
    return "Extremely Heavy (Platinum, Osmium)";
  }

  // Handle calculation
  function handleCalculate() {
    setError("");
    let mass = inputs.mass;
    let volume = inputs.volume;
    let weight = inputs.weight;
    
    if (inputs.mode === "mass_volume") {
      if (inputs.mass <= 0 || inputs.volume <= 0) {
        setError("Mass and volume must be positive");
        setResult(null);
        return;
      }
      mass = inputs.mass;
      volume = inputs.volume;
      weight = calculateWeightFromMass(mass);
    } else if (inputs.mode === "weight_volume") {
      if (inputs.weight <= 0 || inputs.volume <= 0) {
        setError("Weight and volume must be positive");
        setResult(null);
        return;
      }
      weight = inputs.weight;
      volume = inputs.volume;
      mass = calculateMassFromWeight(weight);
    } else {
      if (inputs.specificGravity <= 0 || inputs.volume <= 0) {
        setError("Specific gravity and volume must be positive");
        setResult(null);
        return;
      }
      const density = inputs.specificGravity * waterDensity;
      volume = inputs.volume;
      mass = density * volume;
      weight = calculateWeightFromMass(mass);
    }

    const density = calculateDensity(mass, volume);
    const specificGravity = calculateSpecificGravity(density);
    const densityInGcm3 = densityToGcm3(density);
    const densityInLbFt3 = densityToLbFt3(density);
    const materialType = getMaterialType(density);
    
    const calculationResult: CalculationResult = { 
      density, 
      mass, 
      volume, 
      weight,
      specificGravity,
      densityInGcm3,
      densityInLbFt3,
      materialType
    };
    setResult(calculationResult);
    setIsCalculated(true);
    
    setHistory([
      { 
        mode: inputs.mode, 
        mass, 
        volume, 
        weight,
        density,
        specificGravity,
        materialType,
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
      volume: 0.001,
      mode: "mass_volume",
      weight: 0,
      specificGravity: 0
    });
    setResult(null);
    setError("");
    setHistory([]);
    setIsCalculated(false);
  };

  // Chart data: density comparison with common materials
  const densityComparisonData = [
    { material: 'Air', density: 1.225, color: '#E5E7EB' },
    { material: 'Cork', density: 240, color: '#8B4513' },
    { material: 'Wood', density: 600, color: '#A0522D' },
    { material: 'Water', density: 1000, color: '#3B82F6' },
    { material: 'Concrete', density: 2400, color: '#6B7280' },
    { material: 'Iron', density: 7870, color: '#374151' },
    { material: 'Lead', density: 11340, color: '#1F2937' },
    { material: 'Gold', density: 19300, color: '#F59E0B' }
  ];

  // Chart data: material breakdown
  const materialBreakdownData = result ? [
    { 
      component: 'Mass', 
      value: result.mass, 
      color: '#0088FE'
    },
    { 
      component: 'Volume', 
      value: result.volume * 1000, // in liters
      color: '#00C49F'
    }
  ] : [];

  // Chart data: unit conversion
  const unitConversionData = result ? [
    { unit: 'kg/m³', value: result.density, color: '#0088FE' },
    { unit: 'g/cm³', value: result.densityInGcm3, color: '#00C49F' },
    { unit: 'lb/ft³', value: result.densityInLbFt3, color: '#FFBB28' }
  ] : [];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  // Custom tooltips
  type ChartData = {
    name: string;
    value: number;
    fill?: string;
  };

  const renderCustomizedLabel = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    percent,
    index
  }: {
    cx: number;
    cy: number;
    midAngle: number;
    innerRadius: number;
    outerRadius: number;
    percent: number;
    index: number;
  }) => {
    // Implementation
  };

  const formatTooltip = (value: number, name: string) => {
    return [`${value.toFixed(2)} kg/m³`, name];
  };

  const DensityTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">
            Density: <span className="font-medium">{payload[0].value.toFixed(0)} kg/m³</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const UnitTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">
            Value: <span className="font-medium">{payload[0].value.toFixed(2)}</span>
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
            <h3 className="card-title">Density Calculator</h3>
            <p className="text-base-content/70">Calculate density from mass, volume, weight, or specific gravity</p>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Calculation Mode</span>
              </label>
              <select
                className="select select-bordered w-full"
                value={inputs.mode}
                onChange={e => setInputs({ ...inputs, mode: e.target.value as "mass_volume" | "weight_volume" | "specific_gravity" })}
              >
                <option value="mass_volume">Mass & Volume</option>
                <option value="weight_volume">Weight & Volume</option>
                <option value="specific_gravity">Specific Gravity & Volume</option>
              </select>
            </div>

            {inputs.mode === "mass_volume" && (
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
                    min={1e-6}
                    step={0.1}
                    onChange={e => setInputs({ ...inputs, mass: Number(e.target.value) })}
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Mass of the object
                    </span>
                  </div>
                </div>
                <div className="form-control">
                  <label className="label justify-between">
                    <span className="label-text font-medium">Volume</span>
                    <span className="label-text-alt">m³</span>
                  </label>
                  <input
                    type="number"
                    className="input input-bordered w-full"
                    value={inputs.volume}
                    min={1e-9}
                    step={0.001}
                    onChange={e => setInputs({ ...inputs, volume: Number(e.target.value) })}
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Volume of the object (1 liter = 0.001 m³)
                    </span>
                  </div>
                </div>
              </>
            )}

            {inputs.mode === "weight_volume" && (
              <>
                <div className="form-control">
                  <label className="label justify-between">
                    <span className="label-text font-medium">Weight</span>
                    <span className="label-text-alt">N</span>
                  </label>
                  <input
                    type="number"
                    className="input input-bordered w-full"
                    value={inputs.weight}
                    min={1e-6}
                    step={0.1}
                    onChange={e => setInputs({ ...inputs, weight: Number(e.target.value) })}
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Weight of the object (force due to gravity)
                    </span>
                  </div>
                </div>
                <div className="form-control">
                  <label className="label justify-between">
                    <span className="label-text font-medium">Volume</span>
                    <span className="label-text-alt">m³</span>
                  </label>
                  <input
                    type="number"
                    className="input input-bordered w-full"
                    value={inputs.volume}
                    min={1e-9}
                    step={0.001}
                    onChange={e => setInputs({ ...inputs, volume: Number(e.target.value) })}
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Volume of the object (1 liter = 0.001 m³)
                    </span>
                  </div>
                </div>
              </>
            )}

            {inputs.mode === "specific_gravity" && (
              <>
                <div className="form-control">
                  <label className="label justify-between">
                    <span className="label-text font-medium">Specific Gravity</span>
                  </label>
                  <input
                    type="number"
                    className="input input-bordered w-full"
                    value={inputs.specificGravity}
                    min={1e-6}
                    step={0.01}
                    onChange={e => setInputs({ ...inputs, specificGravity: Number(e.target.value) })}
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Specific gravity relative to water (water = 1.0)
                    </span>
                  </div>
                </div>
                <div className="form-control">
                  <label className="label justify-between">
                    <span className="label-text font-medium">Volume</span>
                    <span className="label-text-alt">m³</span>
                  </label>
                  <input
                    type="number"
                    className="input input-bordered w-full"
                    value={inputs.volume}
                    min={1e-9}
                    step={0.001}
                    onChange={e => setInputs({ ...inputs, volume: Number(e.target.value) })}
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Volume of the object (1 liter = 0.001 m³)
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
                  `Density: ${result?.density.toFixed(2)} kg/m³\nMass: ${result?.mass.toFixed(2)} kg\nVolume: ${(result?.volume! * 1000).toFixed(1)} L\nSpecific Gravity: ${result?.specificGravity.toFixed(3)}`,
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
                  (inputs.mode === "mass_volume" && (inputs.mass <= 0 || inputs.volume <= 0)) ||
                  (inputs.mode === "weight_volume" && (inputs.weight <= 0 || inputs.volume <= 0)) ||
                  (inputs.mode === "specific_gravity" && (inputs.specificGravity <= 0 || inputs.volume <= 0))
                }
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Density
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter object parameters and click Calculate to see results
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
                    <span className="text-base-content/70">Density:</span>
                    <span className="font-bold text-lg text-primary">{result.density.toFixed(2)} kg/m³</span>
                  </div>
                  <div className="text-sm text-base-content/60 text-center">
                    ({result.densityInGcm3.toFixed(3)} g/cm³, {result.densityInLbFt3.toFixed(1)} lb/ft³)
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Mass:</span>
                    <span className="font-semibold">{result.mass.toFixed(2)} kg</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Volume:</span>
                    <span className="font-semibold">{(result.volume * 1000).toFixed(1)} L</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Weight:</span>
                    <span className="font-semibold">{result.weight.toFixed(2)} N</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Specific Gravity:</span>
                    <span className="font-semibold">{result.specificGravity.toFixed(3)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Material Type:</span>
                    <span className="font-semibold text-warning">{result.materialType}</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Water Density:</span>
                    <span className="font-semibold">{waterDensity} kg/m³</span>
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
                      onClick={() => setActiveChart('density_comparison')}
                      className={`btn btn-xs ${activeChart === 'density_comparison' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Materials
                    </button>
                    <button
                      onClick={() => setActiveChart('material_breakdown')}
                      className={`btn btn-xs ${activeChart === 'material_breakdown' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Breakdown
                    </button>
                    <button
                      onClick={() => setActiveChart('unit_conversion')}
                      className={`btn btn-xs ${activeChart === 'unit_conversion' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Units
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {activeChart === 'density_comparison' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={densityComparisonData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="material" />
                        <YAxis label={{ value: "Density (kg/m³)", angle: -90, position: "insideLeft" }} />
                        <Tooltip content={<DensityTooltip />} />
                        <Bar dataKey="density" fill="#8884d8" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'material_breakdown' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={materialBreakdownData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                        >
                          {materialBreakdownData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value, name) => [name === 'Volume' ? `${Number(value).toFixed(1)} L` : `${Number(value).toFixed(2)} kg`, name]} />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'unit_conversion' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={unitConversionData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="unit" />
                        <YAxis label={{ value: "Density Value", angle: -90, position: "insideLeft" }} />
                        <Tooltip content={<UnitTooltip />} />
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
                    `${item.mode.replace('_', ' ')}: ρ=${item.density.toFixed(2)} kg/m³, m=${item.mass.toFixed(2)} kg, V=${(item.volume * 1000).toFixed(1)} L, SG=${item.specificGravity.toFixed(3)}`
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
                    <th>Density (kg/m³)</th>
                    <th>Mass (kg)</th>
                    <th>Volume (L)</th>
                    <th>SG</th>
                    <th>Type</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((item, idx) => (
                    <tr key={idx}>
                      <td className="capitalize">{item.mode.replace('_', ' ')}</td>
                      <td className="font-mono">{item.density.toFixed(2)}</td>
                      <td className="font-mono">{item.mass.toFixed(2)}</td>
                      <td className="font-mono">{(item.volume * 1000).toFixed(1)}</td>
                      <td className="font-mono">{item.specificGravity.toFixed(3)}</td>
                      <td className="text-sm">{item.materialType}</td>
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

export default DensityCalculator;