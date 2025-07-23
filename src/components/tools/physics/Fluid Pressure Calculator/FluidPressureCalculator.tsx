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
  ResponsiveContainer
} from 'recharts';

interface FluidPressureInputs {
  depth: number; // m
  fluidDensity: number; // kg/m³
  atmosphericPressure: number; // Pa
  mode: "depth_density" | "depth_fluid" | "pressure_depth";
  selectedFluid: string;
  pressure: number; // Pa
}

interface CalculationResult {
  pressure: number;
  depth: number;
  fluidDensity: number;
  atmosphericPressure: number;
  hydrostaticPressure: number;
  totalPressure: number;
  pressureInKPa: number;
  pressureInPsi: number;
  pressureInAtm: number;
  depthInFeet: number;
}

type FluidPressureCalculatorProps = {
  initialDensity?: number;
  initialDepth?: number;
};

export default function FluidPressureCalculator({ 
  initialDensity = 1000, 
  initialDepth = 1 
}: FluidPressureCalculatorProps): React.JSX.Element {
  const [inputs, setInputs] = useState<FluidPressureInputs>({
    depth: initialDepth,
    fluidDensity: initialDensity, // water
    atmosphericPressure: 101325, // 1 atm
    mode: "depth_density",
    selectedFluid: "water",
    pressure: 0
  });
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [error, setError] = useState("");
  const [history, setHistory] = useState<Array<{
    mode: string;
    depth: number;
    fluidDensity: number;
    atmosphericPressure: number;
    hydrostaticPressure: number;
    totalPressure: number;
    pressureInKPa: number;
    timestamp: Date;
  }>>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'history'>(null);
  const [activeChart, setActiveChart] = useState<'pressure_depth' | 'fluid_comparison' | 'pressure_breakdown'>('pressure_depth');
  const [isCalculated, setIsCalculated] = useState(false);

  // Constants
  const g = 9.81; // gravitational acceleration m/s²
  const fluids = {
    water: { name: "Water", density: 1000 },
    seawater: { name: "Seawater", density: 1025 },
    oil: { name: "Oil", density: 800 },
    mercury: { name: "Mercury", density: 13600 },
    air: { name: "Air", density: 1.225 },
    ethanol: { name: "Ethanol", density: 789 },
    glycerin: { name: "Glycerin", density: 1261 }
  };

  // Calculate hydrostatic pressure: P = ρgh
  function calculateHydrostaticPressure(density: number, depth: number): number {
    return density * g * depth;
  }

  // Calculate total pressure: P_total = P_atm + P_hydrostatic
  function calculateTotalPressure(atmosphericPressure: number, hydrostaticPressure: number): number {
    return atmosphericPressure + hydrostaticPressure;
  }

  // Calculate depth from pressure: h = (P - P_atm) / (ρg)
  function calculateDepthFromPressure(totalPressure: number, atmosphericPressure: number, density: number): number {
    return (totalPressure - atmosphericPressure) / (density * g);
  }

  // Convert pressure to kPa
  function pressureToKPa(pressure: number): number {
    return pressure / 1000;
  }

  // Convert pressure to psi
  function pressureToPsi(pressure: number): number {
    return pressure * 0.000145038;
  }

  // Convert pressure to atm
  function pressureToAtm(pressure: number): number {
    return pressure / 101325;
  }

  // Convert depth to feet
  function depthToFeet(depth: number): number {
    return depth * 3.28084;
  }

  // Handle calculation
  function handleCalculate() {
    setError("");
    let depth = inputs.depth;
    let fluidDensity = inputs.fluidDensity;
    let pressure = inputs.pressure;
    
    if (inputs.mode === "depth_density") {
      if (inputs.depth < 0 || inputs.fluidDensity <= 0) {
        setError("Depth must be non-negative and fluid density must be positive");
        setResult(null);
        return;
      }
      depth = inputs.depth;
      fluidDensity = inputs.fluidDensity;
    } else if (inputs.mode === "depth_fluid") {
      if (inputs.depth < 0) {
        setError("Depth must be non-negative");
        setResult(null);
        return;
      }
      depth = inputs.depth;
      fluidDensity = fluids[inputs.selectedFluid as keyof typeof fluids].density;
    } else {
      if (inputs.pressure <= 0 || inputs.fluidDensity <= 0) {
        setError("Pressure and fluid density must be positive");
        setResult(null);
        return;
      }
      pressure = inputs.pressure;
      fluidDensity = inputs.fluidDensity;
      depth = calculateDepthFromPressure(pressure, inputs.atmosphericPressure, fluidDensity);
      if (depth < 0) {
        setError("Invalid pressure - cannot calculate negative depth");
        setResult(null);
        return;
      }
    }

    const hydrostaticPressure = calculateHydrostaticPressure(fluidDensity, depth);
    const totalPressure = calculateTotalPressure(inputs.atmosphericPressure, hydrostaticPressure);
    const pressureInKPa = pressureToKPa(totalPressure);
    const pressureInPsi = pressureToPsi(totalPressure);
    const pressureInAtm = pressureToAtm(totalPressure);
    const depthInFeet = depthToFeet(depth);
    
    const calculationResult: CalculationResult = { 
      pressure: totalPressure, 
      depth, 
      fluidDensity,
      atmosphericPressure: inputs.atmosphericPressure,
      hydrostaticPressure,
      totalPressure,
      pressureInKPa,
      pressureInPsi,
      pressureInAtm,
      depthInFeet
    };
    setResult(calculationResult);
    setIsCalculated(true);
    
    setHistory([
      { 
        mode: inputs.mode, 
        depth, 
        fluidDensity,
        atmosphericPressure: inputs.atmosphericPressure,
        hydrostaticPressure,
        totalPressure,
        pressureInKPa,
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
      depth: initialDepth,
      fluidDensity: initialDensity,
      atmosphericPressure: 101325,
      mode: "depth_density",
      selectedFluid: "water",
      pressure: 0
    });
    setResult(null);
    setError("");
    setHistory([]);
    setIsCalculated(false);
  };

  // Chart data: pressure vs depth
  const pressureDepthData = Array.from({ length: 21 }, (_, i) => {
    const depth = i * 5; // 0 to 100 m
    const hydrostaticPressure = calculateHydrostaticPressure(inputs.fluidDensity, depth);
    const totalPressure = calculateTotalPressure(inputs.atmosphericPressure, hydrostaticPressure);
    return {
      depth: Number(depth.toFixed(0)),
      pressure: Number((totalPressure / 1000).toFixed(1)) // in kPa
    };
  });

  // Chart data: fluid comparison
  const fluidComparisonData = Object.entries(fluids).map(([, fluid]) => {
    const hydrostaticPressure = calculateHydrostaticPressure(fluid.density, inputs.depth);
    const totalPressure = calculateTotalPressure(inputs.atmosphericPressure, hydrostaticPressure);
    return {
      fluid: fluid.name,
      pressure: Number((totalPressure / 1000).toFixed(1)), // in kPa
      density: fluid.density
    };
  });

  // Chart data: pressure breakdown
  const pressureBreakdownData = result ? [
    { 
      component: 'Atmospheric', 
      value: result.atmosphericPressure / 1000, // in kPa
      color: '#0088FE'
    },
    { 
      component: 'Hydrostatic', 
      value: result.hydrostaticPressure / 1000, // in kPa
      color: '#00C49F'
    }
  ] : [];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  // Custom tooltips
  const PressureDepthTooltip = ({ active, payload, label }: {
    active?: boolean;
    payload?: Array<{ value: number; name?: string }>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Depth: {label} m</p>
          <p className="text-sm">
            Pressure: <span className="font-medium">{payload[0].value.toFixed(1)} kPa</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const FluidTooltip = ({ active, payload, label }: {
    active?: boolean;
    payload?: Array<{ value: number; name?: string }>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">
            Pressure: <span className="font-medium">{payload[0].value.toFixed(1)} kPa</span>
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
            <h3 className="card-title">Fluid Pressure Calculator</h3>
            <p className="text-base-content/70">Calculate fluid pressure at different depths using hydrostatic pressure formula</p>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Calculation Mode</span>
              </label>
              <select
                className="select select-bordered w-full"
                value={inputs.mode}
                onChange={e => setInputs({ ...inputs, mode: e.target.value as "depth_density" | "depth_fluid" | "pressure_depth" })}
              >
                <option value="depth_density">Depth & Density</option>
                <option value="depth_fluid">Depth & Fluid Type</option>
                <option value="pressure_depth">Pressure to Depth</option>
              </select>
            </div>

            <div className="form-control">
              <label className="label justify-between">
                <span className="label-text font-medium">Atmospheric Pressure</span>
                <span className="label-text-alt">Pa</span>
              </label>
              <input
                type="number"
                className="input input-bordered w-full"
                value={inputs.atmosphericPressure}
                min={0}
                step={1000}
                onChange={e => setInputs({ ...inputs, atmosphericPressure: Number(e.target.value) })}
              />
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Atmospheric pressure at surface (1 atm = 101,325 Pa)
                </span>
              </div>
            </div>

            {inputs.mode === "depth_density" && (
              <>
                <div className="form-control">
                  <label className="label justify-between">
                    <span className="label-text font-medium">Depth</span>
                    <span className="label-text-alt">m</span>
                  </label>
                  <input
                    type="number"
                    className="input input-bordered w-full"
                    value={inputs.depth}
                    min={0}
                    step={0.1}
                    onChange={e => setInputs({ ...inputs, depth: Number(e.target.value) })}
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Depth below the fluid surface
                    </span>
                  </div>
                </div>
                <div className="form-control">
                  <label className="label justify-between">
                    <span className="label-text font-medium">Fluid Density</span>
                    <span className="label-text-alt">kg/m³</span>
                  </label>
                  <input
                    type="number"
                    className="input input-bordered w-full"
                    value={inputs.fluidDensity}
                    min={1}
                    step={1}
                    onChange={e => setInputs({ ...inputs, fluidDensity: Number(e.target.value) })}
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Density of the fluid
                    </span>
                  </div>
                </div>
              </>
            )}

            {inputs.mode === "depth_fluid" && (
              <>
                <div className="form-control">
                  <label className="label justify-between">
                    <span className="label-text font-medium">Depth</span>
                    <span className="label-text-alt">m</span>
                  </label>
                  <input
                    type="number"
                    className="input input-bordered w-full"
                    value={inputs.depth}
                    min={0}
                    step={0.1}
                    onChange={e => setInputs({ ...inputs, depth: Number(e.target.value) })}
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Depth below the fluid surface
                    </span>
                  </div>
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium">Fluid Type</span>
                  </label>
                  <select
                    className="select select-bordered w-full"
                    value={inputs.selectedFluid}
                    onChange={e => setInputs({ ...inputs, selectedFluid: e.target.value })}
                  >
                    {Object.entries(fluids).map(([fluidKey, fluid]) => (
                      <option key={fluidKey} value={fluidKey}>
                        {fluid.name} ({fluid.density} kg/m³)
                      </option>
                    ))}
                  </select>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Select from common fluid types
                    </span>
                  </div>
                </div>
              </>
            )}

            {inputs.mode === "pressure_depth" && (
              <>
                <div className="form-control">
                  <label className="label justify-between">
                    <span className="label-text font-medium">Total Pressure</span>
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
                      Total pressure (atmospheric + hydrostatic)
                    </span>
                  </div>
                </div>
                <div className="form-control">
                  <label className="label justify-between">
                    <span className="label-text font-medium">Fluid Density</span>
                    <span className="label-text-alt">kg/m³</span>
                  </label>
                  <input
                    type="number"
                    className="input input-bordered w-full"
                    value={inputs.fluidDensity}
                    min={1}
                    step={1}
                    onChange={e => setInputs({ ...inputs, fluidDensity: Number(e.target.value) })}
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Density of the fluid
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
                  `Total Pressure: ${result?.totalPressure.toFixed(0)} Pa\nDepth: ${result?.depth.toFixed(2)} m\nFluid Density: ${result?.fluidDensity} kg/m³\nHydrostatic Pressure: ${result?.hydrostaticPressure.toFixed(0)} Pa`,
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
                  inputs.atmosphericPressure < 0 ||
                  (inputs.mode === "depth_density" && (inputs.depth < 0 || inputs.fluidDensity <= 0)) ||
                  (inputs.mode === "depth_fluid" && inputs.depth < 0) ||
                  (inputs.mode === "pressure_depth" && (inputs.pressure <= 0 || inputs.fluidDensity <= 0))
                }
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Fluid Pressure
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
                    <span className="text-base-content/70">Total Pressure:</span>
                    <span className="font-bold text-lg text-primary">{result.totalPressure.toFixed(0)} Pa</span>
                  </div>
                  <div className="text-sm text-base-content/60 text-center">
                    ({result.pressureInKPa.toFixed(1)} kPa, {result.pressureInPsi.toFixed(2)} psi, {result.pressureInAtm.toFixed(3)} atm)
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Hydrostatic Pressure:</span>
                    <span className="font-semibold">{result.hydrostaticPressure.toFixed(0)} Pa</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Atmospheric Pressure:</span>
                    <span className="font-semibold">{result.atmosphericPressure.toFixed(0)} Pa</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Depth:</span>
                    <span className="font-semibold">{result.depth.toFixed(2)} m</span>
                  </div>
                  <div className="text-sm text-base-content/60 text-center">
                    ({result.depthInFeet.toFixed(1)} ft)
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Fluid Density:</span>
                    <span className="font-semibold">{result.fluidDensity} kg/m³</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Gravitational Acceleration:</span>
                    <span className="font-semibold">{g} m/s²</span>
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
                      onClick={() => setActiveChart('pressure_depth')}
                      className={`btn btn-xs ${activeChart === 'pressure_depth' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      P vs h
                    </button>
                    <button
                      onClick={() => setActiveChart('fluid_comparison')}
                      className={`btn btn-xs ${activeChart === 'fluid_comparison' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Fluids
                    </button>
                    <button
                      onClick={() => setActiveChart('pressure_breakdown')}
                      className={`btn btn-xs ${activeChart === 'pressure_breakdown' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Breakdown
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {activeChart === 'pressure_depth' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={pressureDepthData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="depth" label={{ value: "Depth (m)", position: "insideBottom", offset: -5 }} />
                        <YAxis label={{ value: "Pressure (kPa)", angle: -90, position: "insideLeft" }} />
                        <Tooltip content={<PressureDepthTooltip />} />
                        <Line type="monotone" dataKey="pressure" stroke="#3b82f6" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'fluid_comparison' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={fluidComparisonData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="fluid" />
                        <YAxis label={{ value: "Pressure (kPa)", angle: -90, position: "insideLeft" }} />
                        <Tooltip content={<FluidTooltip />} />
                        <Bar dataKey="pressure" fill="#8884d8" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'pressure_breakdown' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={pressureBreakdownData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                        >
                          {pressureBreakdownData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value) => [`${Number(value).toFixed(1)} kPa`, '']} />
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
                    `${item.mode.replace('_', ' ')}: P=${item.totalPressure.toFixed(0)} Pa, h=${item.depth.toFixed(2)} m, ρ=${item.fluidDensity} kg/m³, P_h=${item.hydrostaticPressure.toFixed(0)} Pa`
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
                    <th>Depth (m)</th>
                    <th>Density (kg/m³)</th>
                    <th>Total P (Pa)</th>
                    <th>Hydrostatic P (Pa)</th>
                    <th>P (kPa)</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((item, idx) => (
                    <tr key={idx}>
                      <td className="capitalize">{item.mode.replace('_', ' ')}</td>
                      <td className="font-mono">{item.depth.toFixed(2)}</td>
                      <td className="font-mono">{item.fluidDensity}</td>
                      <td className="font-mono">{item.totalPressure.toFixed(0)}</td>
                      <td className="font-mono">{item.hydrostaticPressure.toFixed(0)}</td>
                      <td className="font-mono">{item.pressureInKPa.toFixed(1)}</td>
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