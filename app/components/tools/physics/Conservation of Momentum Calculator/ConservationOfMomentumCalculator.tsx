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

    } catch (error: any) {
      errorMessage = error.message;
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
    <div className="w-full mx-auto p-2 md:p-4 bg-base-200/30 rounded-lg">
        {/* Calculator Title and Explanation */}
        <div className="text-center mb-6">
            <h1 className="text-3xl md:text-4xl font-bold text-primary">Conservation of Momentum Calculator</h1>
            <p className="mt-2 text-base-content/80 max-w-3xl mx-auto">
                This tool calculates an unknown variable in a two-object collision based on the principle of conservation of momentum.
                Provide five of the six variables, select the one to solve for, and hit Calculate.
            </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-4">
            {/* Left Side: Inputs and Controls */}
            <div className="w-full lg:w-1/2 xl:w-2/5">
                <div className="card bg-base-100 shadow-md">
                    <div className="card-body">
                        <h2 className="card-title text-xl">System Configuration</h2>

                        {/* Variable to Solve Selector */}
                        <div className="form-control w-full">
                            <label className="label">
                                <span className="label-text font-semibold">Variable to Solve For</span>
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
                        </div>

                        {/* Input Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                            {(Object.keys(system) as Array<keyof MomentumState>)
                                .filter(key => key !== 'variableToSolve')
                                .map(key => (
                                    <div key={key} className="form-control">
                                        <label className="label">
                                            <span className="label-text">{variableLabels[key]}</span>
                                        </label>
                                        <input
                                            type="number"
                                            name={key}
                                            value={system[key]}
                                            onChange={handleInputChange}
                                            placeholder="Enter value"
                                            className="input input-bordered w-full"
                                            disabled={system.variableToSolve === key}
                                        />
                                    </div>
                                ))}
                        </div>

                        {/* Action Buttons */}
                        <div className="card-actions justify-end mt-6 gap-2">
                            <button onClick={clearAll} className="btn btn-ghost">
                                Clear All
                            </button>
                            <button onClick={calculateMomentum} className="btn btn-primary">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 5.555a.5.5 0 01.445-.445L15.445 9.555a.5.5 0 010 .89l-5.445 4.445a.5.5 0 01-.89-.445V10.5H5.5a.5.5 0 010-1h4.055V5.555z" clipRule="evenodd" />
                                </svg>
                                Calculate
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Side: Results and Visuals */}
            <div className="w-full lg:w-1/2 xl:w-3/5 space-y-4">
                {!isCalculated && (
                    <div className="card bg-base-100 shadow-md h-full">
                        <div className="card-body flex items-center justify-center text-center">
                            <div className="text-base-content/60">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                </svg>
                                <p className="mt-4 text-lg">Your results will appear here.</p>
                                <p>Fill in the inputs and click "Calculate".</p>
                            </div>
                        </div>
                    </div>
                )}
                
                {isCalculated && results && (
                    <>
                        {/* Result Card */}
                        <div className="card bg-base-100 shadow-md">
                            <div className="card-body">
                                <h3 className="card-title text-xl">Calculation Result</h3>
                                {results.errorMessage ? (
                                    <div className="alert alert-error">
                                      <div>
                                        <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current flex-shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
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
                        <div className="card bg-base-100 shadow-md">
                            <div className="card-body">
                               <h3 className="card-title text-xl">Momentum Breakdown (p = mv)</h3>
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
                        <div className="card bg-base-100 shadow-md">
                           <div className="card-body">
                               <h3 className="card-title text-xl">Visual Analysis</h3>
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
                    </>
                )}
            </div>
        </div>
    </div>
  );
}