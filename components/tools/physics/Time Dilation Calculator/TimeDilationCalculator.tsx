"use client";

import { useState } from "react";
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

interface TimeDilationInputs {
  properTime: number; // seconds
  velocity: number; // m/s
  mode: "proper_time" | "dilated_time" | "velocity";
  dilatedTime: number; // seconds
}

interface CalculationResult {
  properTime: number;
  dilatedTime: number;
  gamma: number;
  velocity: number;
  timeDifference: number;
  velocityC: number; // velocity in units of c
  beta: number; // velocity/c
}

interface HistoryItem {
  mode: string;
  properTime: number;
  dilatedTime: number;
  gamma: number;
  velocity: number;
  timeDifference: number;
  velocityC: number;
  timestamp: Date;
}

export default function TimeDilationCalculator() {
  const [inputs, setInputs] = useState<TimeDilationInputs>({
    properTime: 1,
    velocity: 0.5 * 299792458, // 0.5c
    mode: "proper_time",
    dilatedTime: 0
  });
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [error, setError] = useState("");
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [activeChart, setActiveChart] = useState<'dilated_vs_velocity' | 'gamma_vs_velocity' | 'time_breakdown'>('dilated_vs_velocity');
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

  // Calculate dilated time: t = t₀γ
  function calculateDilatedTime(properTime: number, gamma: number): number {
    return properTime * gamma;
  }

  // Calculate proper time: t₀ = t/γ
  function calculateProperTime(dilatedTime: number, gamma: number): number {
    return dilatedTime / gamma;
  }

  // Handle calculation
  function handleCalculate() {
    setError("");
    let properTime = 0;
    let dilatedTime = 0;
    let velocity = 0;
    let gamma = 0;
    
    if (inputs.mode === "proper_time") {
      if (inputs.properTime <= 0) {
        setError("Proper time must be positive");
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
      properTime = inputs.properTime;
      velocity = inputs.velocity;
      gamma = calculateGamma(velocity);
      dilatedTime = calculateDilatedTime(properTime, gamma);
    } else if (inputs.mode === "dilated_time") {
      if (inputs.dilatedTime <= 0) {
        setError("Dilated time must be positive");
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
      dilatedTime = inputs.dilatedTime;
      velocity = inputs.velocity;
      gamma = calculateGamma(velocity);
      properTime = calculateProperTime(dilatedTime, gamma);
    } else {
      if (inputs.properTime <= 0) {
        setError("Proper time must be positive");
        setResult(null);
        return;
      }
      if (inputs.dilatedTime <= 0) {
        setError("Dilated time must be positive");
        setResult(null);
        return;
      }
      if (inputs.dilatedTime <= inputs.properTime) {
        setError("Dilated time must be greater than proper time");
        setResult(null);
        return;
      }
      properTime = inputs.properTime;
      dilatedTime = inputs.dilatedTime;
      gamma = dilatedTime / properTime;
      velocity = calculateVelocity(gamma);
    }

    const timeDifference = dilatedTime - properTime;
    const velocityC = velocity / c;
    const beta = velocity / c;
    
    const calculationResult: CalculationResult = { 
      properTime, 
      dilatedTime, 
      gamma, 
      velocity, 
      timeDifference,
      velocityC,
      beta
    };
    setResult(calculationResult);
    setIsCalculated(true);
    
    setHistory([
      { 
        mode: inputs.mode, 
        properTime, 
        dilatedTime, 
        gamma, 
        velocity,
        timeDifference,
        velocityC,
        timestamp: new Date()
      },
      ...history.slice(0, 9)
    ]);
  }

  // Copy to clipboard
  const copyToClipboard = (content: string) => {
    navigator.clipboard.writeText(content);
  };

  // Clear all
  const clearAll = () => {
    setInputs({
      properTime: 1,
      velocity: 0.5 * 299792458,
      mode: "proper_time",
      dilatedTime: 0
    });
    setResult(null);
    setError("");
    setHistory([]);
    setIsCalculated(false);
  };

  // Chart data: dilated time vs. velocity
  const dilatedVsVelocityData = Array.from({ length: 20 }, (_, i) => {
    const velocity = ((i + 1) * 0.05) * c; // 0.05c to 1.0c (avoiding v=0)
    const gamma = calculateGamma(velocity);
    const dilatedTime = calculateDilatedTime(1, gamma); // 1 second proper time
    return {
      velocity: Number((velocity / c).toFixed(2)), // in units of c
      dilatedTime: Number(dilatedTime.toFixed(2))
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

  // Chart data: time breakdown for different velocities
  const timeBreakdownData = [
    { velocity: '0.1c', gamma: calculateGamma(0.1 * c), dilatedTime: calculateDilatedTime(1, calculateGamma(0.1 * c)) },
    { velocity: '0.5c', gamma: calculateGamma(0.5 * c), dilatedTime: calculateDilatedTime(1, calculateGamma(0.5 * c)) },
    { velocity: '0.8c', gamma: calculateGamma(0.8 * c), dilatedTime: calculateDilatedTime(1, calculateGamma(0.8 * c)) },
    { velocity: '0.9c', gamma: calculateGamma(0.9 * c), dilatedTime: calculateDilatedTime(1, calculateGamma(0.9 * c)) },
    { velocity: '0.95c', gamma: calculateGamma(0.95 * c), dilatedTime: calculateDilatedTime(1, calculateGamma(0.95 * c)) }
  ];

  // Debug: Log first few data points to verify calculations
  console.log('Dilated Time vs Velocity Data (first 5 points):', dilatedVsVelocityData.slice(0, 5));
  console.log('Gamma vs Velocity Data (first 5 points):', gammaVsVelocityData.slice(0, 5));

  // Custom tooltips
  const DilatedTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value?: number }>; label?: string }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Velocity: {label}c</p>
          <p className="text-sm">
            Dilated Time:{" "}
            <span className="font-medium">
              {payload && payload[0] && typeof payload[0].value === "number"
                ? payload[0].value.toFixed(2)
                : "--"}{" "}
              s
            </span>
          </p>
        </div>
      );
    }
    return null;
  };

  const GammaTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value?: number }>; label?: string }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Velocity: {label}c</p>
          <p className="text-sm">
            Lorentz Factor:{" "}
            <span className="font-medium">
              {payload && payload[0] && typeof payload[0].value === "number"
                ? payload[0].value.toFixed(2)
                : "--"}
            </span>
          </p>
        </div>
      );
    }
    return null;
  };

  const historyText = history.map(item => 
    `${item.mode.replace('_', ' ')}: t₀=${item.properTime.toFixed(2)} s, t=${item.dilatedTime.toFixed(2)} s, v=${item.velocityC.toFixed(4)}c`
  ).join('\n');

  const [copied, setCopied] = useState(false);

  return (
    <div className="space-y-3">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            <h3 className="card-title">Time Dilation Calculator</h3>
            <p className="text-base-content/70">Calculate time dilation effects in special relativity using t = t₀γ</p>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Calculation Mode</span>
              </label>
              <select
                className="select select-bordered w-full"
                value={inputs.mode}
                onChange={e => setInputs({ ...inputs, mode: e.target.value as "proper_time" | "dilated_time" | "velocity" })}
              >
                <option value="proper_time">Proper Time to Dilated Time</option>
                <option value="dilated_time">Dilated Time to Proper Time</option>
                <option value="velocity">Calculate Velocity from Times</option>
              </select>
            </div>

            {inputs.mode !== "dilated_time" && (
              <div className="form-control">
                <label className="label justify-between">
                  <span className="label-text font-medium">Proper Time (t₀)</span>
                  <span className="label-text-alt">seconds</span>
                </label>
                <input
                  type="number"
                  className="input input-bordered w-full"
                  value={inputs.properTime}
                  min={1e-30}
                  step={0.1}
                  onChange={e => setInputs({ ...inputs, properTime: Number(e.target.value) })}
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Time measured in the rest frame
                  </span>
                </div>
              </div>
            )}

            {inputs.mode === "proper_time" && (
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
                    Relative velocity between frames
                  </span>
                </div>
              </div>
            )}

            {inputs.mode === "dilated_time" && (
              <>
                <div className="form-control">
                  <label className="label justify-between">
                    <span className="label-text font-medium">Dilated Time (t)</span>
                    <span className="label-text-alt">seconds</span>
                  </label>
                  <input
                    type="number"
                    className="input input-bordered w-full"
                    value={inputs.dilatedTime}
                    min={1e-30}
                    step={0.1}
                    onChange={e => setInputs({ ...inputs, dilatedTime: Number(e.target.value) })}
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Time measured in the moving frame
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
                    max={c - 1}
                    step={1e6}
                    onChange={e => setInputs({ ...inputs, velocity: Number(e.target.value) })}
                  />
                  <label className="label">
                    <span className="label-text-alt">Max: {c.toExponential(2)} m/s (speed of light)</span>
                  </label>
                </div>
              </>
            )}

            {inputs.mode === "velocity" && (
              <div className="form-control">
                <label className="label justify-between">
                  <span className="label-text font-medium">Dilated Time (t)</span>
                  <span className="label-text-alt">seconds</span>
                </label>
                <input
                  type="number"
                  className="input input-bordered w-full"
                  value={inputs.dilatedTime}
                  min={inputs.properTime + 1e-30}
                  step={0.1}
                  onChange={e => setInputs({ ...inputs, dilatedTime: Number(e.target.value) })}
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Time measured in the moving frame (must exceed proper time)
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
                  `Proper Time: ${result?.properTime.toFixed(2)} s\nDilated Time: ${result?.dilatedTime.toFixed(2)} s\nLorentz Factor: ${result?.gamma.toFixed(2)}\nVelocity: ${result?.velocityC.toFixed(4)}c`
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
                  (inputs.mode === "proper_time" && (inputs.properTime <= 0 || inputs.velocity <= 0 || inputs.velocity >= c)) ||
                  (inputs.mode === "dilated_time" && (inputs.dilatedTime <= 0 || inputs.velocity <= 0 || inputs.velocity >= c)) ||
                  (inputs.mode === "velocity" && (inputs.properTime <= 0 || inputs.dilatedTime <= inputs.properTime))
                }
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Time Dilation
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter time and velocity parameters and click Calculate to see results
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
                    <span className="text-base-content/70">Proper Time (t₀):</span>
                    <span className="font-bold text-lg text-primary">{result.properTime.toFixed(2)} s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Dilated Time (t):</span>
                    <span className="font-semibold">{result.dilatedTime.toFixed(2)} s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Time Difference:</span>
                    <span className="font-semibold text-warning">{result.timeDifference.toFixed(2)} s</span>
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
                      onClick={() => setActiveChart('dilated_vs_velocity')}
                      className={`btn btn-xs ${activeChart === 'dilated_vs_velocity' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      t vs v
                    </button>
                    <button
                      onClick={() => setActiveChart('gamma_vs_velocity')}
                      className={`btn btn-xs ${activeChart === 'gamma_vs_velocity' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      γ vs v
                    </button>
                    <button
                      onClick={() => setActiveChart('time_breakdown')}
                      className={`btn btn-xs ${activeChart === 'time_breakdown' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Breakdown
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {activeChart === 'dilated_vs_velocity' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={dilatedVsVelocityData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis 
                          dataKey="velocity" 
                          label={{ value: "Velocity (c)", position: "insideBottom", offset: -5 }}
                          domain={[0.05, 1]}
                          tickFormatter={(value) => `${value}c`}
                        />
                        <YAxis 
                          label={{ value: "Dilated Time (s)", angle: -90, position: "insideLeft" }}
                          domain={[1, 'dataMax']}
                        />
                        <Tooltip content={<DilatedTooltip />} />
                        <Line 
                          type="monotone" 
                          dataKey="dilatedTime" 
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
                  
                  {activeChart === 'time_breakdown' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={timeBreakdownData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="velocity" />
                        <YAxis 
                          label={{ value: "Dilated Time (s)", angle: -90, position: "insideLeft" }}
                          domain={[0, 'dataMax']}
                        />
                        <Tooltip formatter={(value: number) => `${value.toFixed(2)} s`} />
                        <Bar dataKey="dilatedTime" fill="#8884d8" />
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
                onClick={() => {
                  copyToClipboard(historyText);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000); // Reset copied state after 2 seconds
                }}
                className="btn btn-outline btn-sm"
              >
                {copied ? 'Copied!' : 'Copy History'}
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Mode</th>
                    <th>Proper Time (s)</th>
                    <th>Dilated Time (s)</th>
                    <th>γ</th>
                    <th>Velocity (c)</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((item, idx) => (
                    <tr key={idx}>
                      <td className="capitalize">{item.mode.replace('_', ' ')}</td>
                      <td className="font-mono">{item.properTime.toFixed(2)}</td>
                      <td className="font-mono">{item.dilatedTime.toFixed(2)}</td>
                      <td className="font-mono">{item.gamma.toFixed(2)}</td>
                      <td className="font-mono">{item.velocityC.toFixed(4)}</td>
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