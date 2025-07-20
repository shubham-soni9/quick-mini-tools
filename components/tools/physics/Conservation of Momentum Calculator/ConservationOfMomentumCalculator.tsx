"use client";

import { useState, useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

// Define the state for our physics system
interface MomentumState {
  mass1: string;
  initialVelocity1: string;
  mass2: string;
  initialVelocity2: string;
  finalVelocity1: string;
  finalVelocity2: string;
  variableToSolve: 'mass1' | 'initialVelocity1' | 'mass2' | 'initialVelocity2' | 'finalVelocity1' | 'finalVelocity2';
}

// Define the structure for our calculated results
interface CalculationResult {
  solvedVariable: string;
  solvedValue: number | string;
  initialMomentum1: number;
  initialMomentum2: number;
  totalInitialMomentum: number;
  finalMomentum1: number;
  finalMomentum2: number;
  totalFinalMomentum: number;
  errorMessage?: string;
}

export default function MomentumCalculator() {
  const [system, setSystem] = useState<MomentumState>({
    mass1: '10',
    initialVelocity1: '5',
    mass2: '15',
    initialVelocity2: '-2',
    finalVelocity1: '',
    finalVelocity2: '2.2',
    variableToSolve: 'finalVelocity1',
  });

  const [isCalculated, setIsCalculated] = useState(false);
  const [results, setResults] = useState<CalculationResult | null>(null);
  const [copied, setCopied] = useState<'summary' | 'table' | null>(null);


  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setSystem(prev => ({ ...prev, [name]: value }));
    setIsCalculated(false); // Reset calculation on input change
  };

  const calculateMomentum = () => {
    // Parse all inputs to numbers, defaulting to 0 if empty or invalid
    const m1 = parseFloat(system.mass1) || 0;
    const u1 = parseFloat(system.initialVelocity1) || 0;
    const m2 = parseFloat(system.mass2) || 0;
    const u2 = parseFloat(system.initialVelocity2) || 0;
    const v1 = parseFloat(system.finalVelocity1) || 0;
    const v2 = parseFloat(system.finalVelocity2) || 0;

    let solvedValue: number | string = 'N/A';
    let errorMessage: string | undefined;

    // Core conservation of momentum equation: m1*u1 + m2*u2 = m1*v1 + m2*v2
    const totalInitialMomentum = m1 * u1 + m2 * u2;

    try {
      switch (system.variableToSolve) {
        case 'finalVelocity1':
          if (m1 === 0) throw new Error("Mass 1 cannot be zero to solve for its final velocity.");
          solvedValue = (totalInitialMomentum - m2 * v2) / m1;
          break;
        case 'finalVelocity2':
          if (m2 === 0) throw new Error("Mass 2 cannot be zero to solve for its final velocity.");
          solvedValue = (totalInitialMomentum - m1 * v1) / m2;
          break;
        case 'initialVelocity1':
          if (m1 === 0) throw new Error("Mass 1 cannot be zero to solve for its initial velocity.");
          solvedValue = (m1 * v1 + m2 * v2 - m2 * u2) / m1;
          break;
        case 'initialVelocity2':
          if (m2 === 0) throw new Error("Mass 2 cannot be zero to solve for its initial velocity.");
          solvedValue = (m1 * v1 + m2 * v2 - m1 * u1) / m2;
          break;
        case 'mass1':
          if ((u1 - v1) === 0) throw new Error("Change in velocity for Object 1 cannot be zero to solve for its mass.");
          solvedValue = (m2 * (v2 - u2)) / (u1 - v1);
          break;
        case 'mass2':
          if ((u2 - v2) === 0) throw new Error("Change in velocity for Object 2 cannot be zero to solve for its mass.");
          solvedValue = (m1 * (u1 - v1)) / (v2 - u2);
          break;
        default:
          throw new Error("Invalid variable selected for calculation.");
      }

      if (typeof solvedValue === 'number' && !isFinite(solvedValue)) {
         throw new Error("Calculation resulted in an invalid number (Infinity or NaN). Please check your inputs.");
      }

    } catch (error: unknown) {
      errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
      solvedValue = 'Error';
    }
    
    // Update system state with the solved value for consistency in results display
    const finalSystem = { ...system, [system.variableToSolve]: typeof solvedValue === 'number' ? solvedValue.toFixed(4) : solvedValue };
    
    setResults({
      solvedVariable: system.variableToSolve,
      solvedValue,
      errorMessage,
      initialMomentum1: (parseFloat(finalSystem.mass1) || 0) * (parseFloat(finalSystem.initialVelocity1) || 0),
      initialMomentum2: (parseFloat(finalSystem.mass2) || 0) * (parseFloat(finalSystem.initialVelocity2) || 0),
      totalInitialMomentum,
      finalMomentum1: (parseFloat(finalSystem.mass1) || 0) * (parseFloat(finalSystem.finalVelocity1) || 0),
      finalMomentum2: (parseFloat(finalSystem.mass2) || 0) * (parseFloat(finalSystem.finalVelocity2) || 0),
      totalFinalMomentum: (parseFloat(finalSystem.mass1) || 0) * (parseFloat(finalSystem.finalVelocity1) || 0) + (parseFloat(finalSystem.mass2) || 0) * (parseFloat(finalSystem.finalVelocity2) || 0),
    });
    
    setIsCalculated(true);
  };

  const clearAll = () => {
    setSystem({
      mass1: '',
      initialVelocity1: '',
      mass2: '',
      initialVelocity2: '',
      finalVelocity1: '',
      finalVelocity2: '',
      variableToSolve: 'finalVelocity1',
    });
    setIsCalculated(false);
    setResults(null);
  };

  const copyToClipboard = (content: string, type: 'summary' | 'table') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  const downloadCSV = () => {
    if (!results || results.errorMessage) return;
    
    const headers = 'Object,Mass (kg),Initial Velocity (m/s),Final Velocity (m/s),Initial Momentum (kg·m/s),Final Momentum (kg·m/s)\n';
    const csvContent = headers + 
      `Object 1,${system.mass1},${system.initialVelocity1},${system.finalVelocity1},${results.initialMomentum1.toFixed(2)},${results.finalMomentum1.toFixed(2)}\n` +
      `Object 2,${system.mass2},${system.initialVelocity2},${system.finalVelocity2},${results.initialMomentum2.toFixed(2)},${results.finalMomentum2.toFixed(2)}\n` +
      `Total,,,${results.totalInitialMomentum.toFixed(2)},${results.totalFinalMomentum.toFixed(2)}\n`;
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `momentum_calculation_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Memoize chart data to prevent recalculation on every render
  const chartData = useMemo(() => {
    if (!results || results.errorMessage) return { conservationData: [], distributionData: [] };

    return {
      conservationData: [
        { name: 'Total Momentum', Initial: results.totalInitialMomentum, Final: results.totalFinalMomentum },
      ],
      distributionData: [
        { name: 'Initial State', 'Object 1': results.initialMomentum1, 'Object 2': results.initialMomentum2 },
        { name: 'Final State', 'Object 1': results.finalMomentum1, 'Object 2': results.finalMomentum2 },
      ],
    };
  }, [results]);

  const variableLabels = {
    mass1: 'Mass 1 (kg)',
    initialVelocity1: 'Initial Velocity 1 (m/s)',
    mass2: 'Mass 2 (kg)',
    initialVelocity2: 'Initial Velocity 2 (m/s)',
    finalVelocity1: 'Final Velocity 1 (m/s)',
    finalVelocity2: 'Final Velocity 2 (m/s)',
  };

  return (
    <div className="space-y-3">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            <h2 className="card-title text-xl">System Configuration</h2>

            {/* Variable to Solve Selector */}
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-medium text-base-content">Variable to Solve For</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <select
                name="variableToSolve"
                value={system.variableToSolve}
                onChange={handleInputChange}
                className="select select-primary w-full"
              >
                <option value="finalVelocity1">Final Velocity 1 (v₁)</option>
                <option value="finalVelocity2">Final Velocity 2 (v₂)</option>
                <option value="initialVelocity1">Initial Velocity 1 (u₁)</option>
                <option value="initialVelocity2">Initial Velocity 2 (u₂)</option>
                <option value="mass1">Mass 1 (m₁)</option>
                <option value="mass2">Mass 2 (m₂)</option>
              </select>
              <div className="mt-2 text-sm text-base-content/50">
                Select which variable you want to calculate
              </div>
            </div>

            {/* Input Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              {(Object.keys(system) as Array<keyof MomentumState>)
                .filter(key => key !== 'variableToSolve')
                .map(key => (
                  <div key={key} className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">{variableLabels[key]}</span>
                      {system.variableToSolve === key && (
                        <span className="label-text-alt text-primary">To Solve</span>
                      )}
                    </label>
                    <input
                      type="number"
                      name={key}
                      value={system[key]}
                      onChange={handleInputChange}
                      placeholder="Enter value"
                      className="input input-bordered w-full"
                      disabled={system.variableToSolve === key}
                      step="0.01"
                    />
                  </div>
                ))}
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2 pt-4">
              <button 
                onClick={() => copyToClipboard(
                  `Variable to solve: ${variableLabels[system.variableToSolve]}\nMass 1: ${system.mass1} kg\nInitial Velocity 1: ${system.initialVelocity1} m/s\nMass 2: ${system.mass2} kg\nInitial Velocity 2: ${system.initialVelocity2} m/s\nFinal Velocity 1: ${system.finalVelocity1} m/s\nFinal Velocity 2: ${system.finalVelocity2} m/s`,
                  'summary'
                )}
                disabled={!isCalculated}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>{copied === 'summary' ? 'Copied!' : 'Copy Summary'}</span>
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
                onClick={calculateMomentum}
                className="btn btn-primary w-full btn-lg"
                disabled={Object.entries(system).filter(([key]) => key !== 'variableToSolve' && system.variableToSolve !== key).some(([, val]) => !val || val === '')}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Momentum
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Fill in 5 variables and select one to solve for
                </p>
              )}
            </div>
          </div>

          {/* Results - Only show when calculated */}
          {!isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body text-center items-center justify-center h-64">
                <p className="text-lg font-semibold text-base-content/70">Your results will appear here.</p>
                <p className="text-base-content/50">Fill in the inputs and click "Calculate".</p>
              </div>
            </div>
          )}
          
          {isCalculated && results && (
            <>
              {/* Result Card */}
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Calculation Result</h3>
                  {results.errorMessage ? (
                    <div className="alert alert-error">
                      <div>
                        <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current flex-shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>{results.errorMessage}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center my-4">
                      <p className="text-base-content/80 text-lg">
                        {variableLabels[results.solvedVariable as keyof typeof variableLabels]}
                      </p>
                      <p className="text-5xl font-bold text-primary my-2">
                        {typeof results.solvedValue === 'number' ? results.solvedValue.toFixed(4) : results.solvedValue}
                      </p>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Breakdown Card */}
              {!results.errorMessage && (
                <div className="card bg-base-100 shadow-xs">
                  <div className="card-body">
                    <h3 className="card-title text-base">Momentum Breakdown (p = mv)</h3>
                    <div className="overflow-x-auto">
                      <table className="table w-full">
                        <thead>
                          <tr>
                            <th></th>
                            <th className="text-center">Object 1</th>
                            <th className="text-center">Object 2</th>
                            <th className="text-center font-bold">Total</th>
                          </tr>
                        </thead>
                        <tbody>
                          {/* Initial State */}
                          <tr>
                            <th className="font-semibold">Initial (pᵢ)</th>
                            <td className="text-center font-mono">{results.initialMomentum1.toFixed(2)}</td>
                            <td className="text-center font-mono">{results.initialMomentum2.toFixed(2)}</td>
                            <td className="text-center font-bold font-mono">{results.totalInitialMomentum.toFixed(2)}</td>
                          </tr>
                          {/* Final State */}
                          <tr>
                            <th className="font-semibold">Final (pբ)</th>
                            <td className="text-center font-mono">{results.finalMomentum1.toFixed(2)}</td>
                            <td className="text-center font-mono">{results.finalMomentum2.toFixed(2)}</td>
                            <td className="text-center font-bold font-mono text-primary">{results.totalFinalMomentum.toFixed(2)}</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Charts Card */}
              {!results.errorMessage && (
                <div className="card bg-base-100 shadow-xs">
                  <div className="card-body">
                    <h3 className="card-title text-base">Visual Analysis</h3>
                    <div className="h-96 w-full mt-4 space-y-8">
                      {/* Conservation Chart */}
                      <div>
                        <p className="text-center font-semibold mb-2">Total Momentum Conservation</p>
                        <ResponsiveContainer width="100%" height={120}>
                          <BarChart data={chartData.conservationData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis type="number" />
                            <YAxis type="category" dataKey="name" hide />
                            <Tooltip formatter={(value:number) => `${value.toFixed(2)} kg·m/s`} />
                            <Legend />
                            <Bar dataKey="Initial" fill="#8884d8" />
                            <Bar dataKey="Final" fill="#82ca9d" />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                      {/* Distribution Chart */}
                      <div>
                        <p className="text-center font-semibold mb-2">Momentum Distribution by Object</p>
                        <ResponsiveContainer width="100%" height={120}>
                          <BarChart data={chartData.distributionData} layout="vertical" margin={{ top: 5, right: 30, left: 30, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis type="number" />
                            <YAxis type="category" dataKey="name" width={50} />
                            <Tooltip formatter={(value:number) => `${value.toFixed(2)} kg·m/s`} />
                            <Legend />
                            <Bar dataKey="Object 1" stackId="a" fill="#0088FE" />
                            <Bar dataKey="Object 2" stackId="a" fill="#FF8042" />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Quick Actions - Only show when calculated */}
              {!results.errorMessage && (
                <div className="card bg-base-100 shadow-xs">
                  <div className="card-body">
                    <h3 className="card-title text-base">Quick Actions</h3>
                    <div className="space-y-2">
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={downloadCSV}
                          disabled={!results || !!results.errorMessage}
                          className="btn btn-outline btn-sm"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          Download CSV
                        </button>
                        <button
                          onClick={() => copyToClipboard(
                            `Object 1: Mass ${system.mass1}kg, Initial Velocity ${system.initialVelocity1}m/s, Final Velocity ${system.finalVelocity1}m/s\nObject 2: Mass ${system.mass2}kg, Initial Velocity ${system.initialVelocity2}m/s, Final Velocity ${system.finalVelocity2}m/s\nTotal Initial Momentum: ${results?.totalInitialMomentum.toFixed(2)} kg·m/s\nTotal Final Momentum: ${results?.totalFinalMomentum.toFixed(2)} kg·m/s`,
                            'table'
                          )}
                          disabled={!results || !!results.errorMessage}
                          className="btn btn-outline btn-sm"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                          {copied === 'table' ? 'Copied!' : 'Copy Results'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}