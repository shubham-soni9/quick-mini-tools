"use client";

import { useState } from 'react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

// Interface for the motion parameters (inputs)
interface MotionParams {
  initialVelocity: string;
  finalVelocity: string;
  acceleration: string;
  time: string;
  displacement: string;
}

// Interface for the detailed time-step data
interface TimeStep {
  time: number;
  velocity: number;
  displacement: number;
}

// Interface for the results
interface CalculationResult {
  params: {
    initialVelocity: number;
    finalVelocity: number;
    acceleration: number;
    time: number;
    displacement: number;
  };
  explanation: string;
}

export default function AccelerationCalculator() {
  const [params, setParams] = useState<MotionParams>({
    initialVelocity: '',
    finalVelocity: '',
    acceleration: '9.8', // Default to Earth's gravity
    time: '10',
    displacement: '',
  });

  const [result, setResult] = useState<CalculationResult | null>(null);
  const [timeStepData, setTimeStepData] = useState<TimeStep[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [activeChart, setActiveChart] = useState<'velocity' | 'displacement' | 'summary'>('velocity');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setParams(prev => ({ ...prev, [name]: value }));
    setResult(null); // Clear results on new input
    setError(null);
  };

  const calculateMotion = () => {
    const u = params.initialVelocity !== '' ? parseFloat(params.initialVelocity) : null;
    const v = params.finalVelocity !== '' ? parseFloat(params.finalVelocity) : null;
    const a = params.acceleration !== '' ? parseFloat(params.acceleration) : null;
    const t = params.time !== '' ? parseFloat(params.time) : null;
    const s = params.displacement !== '' ? parseFloat(params.displacement) : null;

    const knowns = [u, v, a, t, s].filter(p => p !== null).length;
    if (knowns < 3) {
      setError('Please provide at least 3 values to calculate the others.');
      setResult(null);
      return;
    }

    let finalU = u, finalV = v, finalA = a, finalT = t, finalS = s;
    let explanation = 'Calculated ';
    const calculatedFields: string[] = [];

    // Kinematic Equations:
    // 1. v = u + at
    // 2. s = ut + 0.5at^2
    // 3. v^2 = u^2 + 2as
    // 4. s = 0.5(u + v)t

    // This is a simplified solver. A more robust one would handle all 10 combinations.
    // This logic covers the most common cases.
    try {
      if (u !== null && a !== null && t !== null) {
        if (v === null) { finalV = u + a * t; calculatedFields.push('Final Velocity'); }
        if (s === null) { finalS = u * t + 0.5 * a * t * t; calculatedFields.push('Displacement'); }
      } else if (u !== null && v !== null && a !== null) {
        if (t === null) { 
            if (a === 0) throw new Error("Acceleration cannot be zero for this calculation.");
            finalT = (v - u) / a; 
            calculatedFields.push('Time');
        }
        if (s === null) { 
            if (a === 0) { // Handle constant velocity
                if (t !== null) finalS = u * t;
            } else {
                finalS = (v * v - u * u) / (2 * a);
            }
            calculatedFields.push('Displacement'); 
        }
      } else if (u !== null && v !== null && t !== null) {
        if (a === null) { 
            if (t === 0) throw new Error("Time cannot be zero for this calculation.");
            finalA = (v - u) / t; 
            calculatedFields.push('Acceleration'); 
        }
        if (s === null) { finalS = 0.5 * (u + v) * t; calculatedFields.push('Displacement'); }
      } else if (v !== null && a !== null && t !== null) {
        if (u === null) { finalU = v - a * t; calculatedFields.push('Initial Velocity'); }
        if (s === null) { finalS = v * t - 0.5 * a * t * t; calculatedFields.push('Displacement'); }
      } else if (s !== null && u !== null && t !== null) {
        if (a === null) {
            if (t === 0) throw new Error("Time cannot be zero for this calculation.");
            finalA = 2 * (s - u * t) / (t * t);
            calculatedFields.push('Acceleration');
        }
         if (v === null) { 
            const calculatedA = a ?? 2 * (s - u * t) / (t * t);
            finalV = u + calculatedA * t;
            calculatedFields.push('Final Velocity');
        }
      }
      else {
        throw new Error("Could not solve with the provided values. Please try a different combination.");
      }
      
      explanation += calculatedFields.join(' and ') + ' based on your inputs.';

      const finalResult = {
        params: {
            initialVelocity: finalU!,
            finalVelocity: finalV!,
            acceleration: finalA!,
            time: finalT!,
            displacement: finalS!,
        },
        explanation
      };

      setResult(finalResult);

      // Generate time-step data for charts
      const steps: TimeStep[] = [];
      const timeLimit = Math.max(1, finalResult.params.time);
      const stepInterval = Math.max(0.1, timeLimit / 100); // Max 100 steps for performance
      for (let i = 0; i <= timeLimit; i += stepInterval) {
        const currentTime = parseFloat(i.toFixed(2));
        steps.push({
          time: currentTime,
          velocity: finalResult.params.initialVelocity + finalResult.params.acceleration * currentTime,
          displacement: finalResult.params.initialVelocity * currentTime + 0.5 * finalResult.params.acceleration * currentTime * currentTime,
        });
      }
       // Ensure the last point is exactly at the final time
      if (steps[steps.length - 1].time < timeLimit) {
        steps.push({
            time: timeLimit,
            velocity: finalResult.params.finalVelocity,
            displacement: finalResult.params.displacement,
        });
      }

      setTimeStepData(steps);
      setError(null);

    } catch (e: any) {
        setError(e.message || "An error occurred during calculation. Check your inputs.");
        setResult(null);
    }
  };

  const clearAll = () => {
    setParams({ initialVelocity: '', finalVelocity: '', acceleration: '', time: '', displacement: '' });
    setResult(null);
    setError(null);
    setTimeStepData([]);
  };

  const chartSummaryData = result ? [
    { name: 'Initial Velocity', value: result.params.initialVelocity, unit: 'm/s' },
    { name: 'Final Velocity', value: result.params.finalVelocity, unit: 'm/s' },
    { name: 'Acceleration', value: result.params.acceleration, unit: 'm/s²' },
    { name: 'Time', value: result.params.time, unit: 's' },
    { name: 'Displacement', value: result.params.displacement, unit: 'm' },
  ] : [];


  return (
    <div className="w-full space-y-4">
      {/* Main Layout: Inputs on Left, Results on Right for large screens */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* --- INPUTS SECTION (LEFT) --- */}
        <div className="card bg-base-100 shadow-lg">
          <div className="card-body">
            <h2 className="card-title text-xl mb-4">Enter Known Values</h2>
            <p className="text-sm text-base-content/70 mb-4">
              Provide at least 3 values. Leave the fields you want to calculate blank.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Initial Velocity */}
                <div className="form-control">
                    <label className="label"><span className="label-text">Initial Velocity (u)</span></label>
                    <div className="join">
                        <input type="number" name="initialVelocity" value={params.initialVelocity} onChange={handleInputChange} placeholder="e.g., 0" className="join-item input input-bordered w-full" />
                        <span className="join-item btn btn-disabled">m/s</span>
                    </div>
                </div>

                {/* Final Velocity */}
                <div className="form-control">
                    <label className="label"><span className="label-text">Final Velocity (v)</span></label>
                     <div className="join">
                        <input type="number" name="finalVelocity" value={params.finalVelocity} onChange={handleInputChange} placeholder="Leave blank to find" className="join-item input input-bordered w-full" />
                        <span className="join-item btn btn-disabled">m/s</span>
                    </div>
                </div>

                {/* Acceleration */}
                <div className="form-control">
                    <label className="label"><span className="label-text">Acceleration (a)</span></label>
                    <div className="join">
                        <input type="number" name="acceleration" value={params.acceleration} onChange={handleInputChange} placeholder="e.g., 9.8" className="join-item input input-bordered w-full" />
                        <span className="join-item btn btn-disabled">m/s²</span>
                    </div>
                </div>

                {/* Time */}
                <div className="form-control">
                    <label className="label"><span className="label-text">Time (t)</span></label>
                     <div className="join">
                        <input type="number" name="time" value={params.time} onChange={handleInputChange} placeholder="e.g., 10" className="join-item input input-bordered w-full" min="0"/>
                        <span className="join-item btn btn-disabled">s</span>
                    </div>
                </div>

                {/* Displacement */}
                 <div className="form-control md:col-span-2">
                    <label className="label"><span className="label-text">Displacement (s)</span></label>
                    <div className="join">
                        <input type="number" name="displacement" value={params.displacement} onChange={handleInputChange} placeholder="Leave blank to find" className="join-item input input-bordered w-full" />
                        <span className="join-item btn btn-disabled">m</span>
                    </div>
                </div>
            </div>

            <div className="card-actions justify-end mt-6">
                <button onClick={clearAll} className="btn btn-ghost">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                    Clear All
                </button>
            </div>
          </div>
        </div>

        {/* --- RESULTS SECTION (RIGHT) --- */}
        <div className="space-y-4">
            <div className="card bg-base-100 shadow-lg">
                <div className="card-body">
                    <button onClick={calculateMotion} className="btn btn-primary btn-lg w-full">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                        Calculate
                    </button>
                    {error && <div className="alert alert-error mt-4"><p>{error}</p></div>}
                </div>
            </div>
            
            {result && (
                <>
                {/* Summary Card */}
                <div className="card bg-base-100 shadow-md animate-fade-in">
                    <div className="card-body">
                        <h3 className="card-title">Results</h3>
                        <div className="alert alert-info bg-info/10 text-info-content mt-2">
                            <span>{result.explanation}</span>
                        </div>
                        <ul className="space-y-2 mt-4 text-lg">
                            <li className="flex justify-between"><span>Initial Velocity (u):</span> <span className="font-mono font-bold">{result.params.initialVelocity.toFixed(2)} m/s</span></li>
                            <li className="flex justify-between"><span>Final Velocity (v):</span> <span className="font-mono font-bold">{result.params.finalVelocity.toFixed(2)} m/s</span></li>
                            <li className="flex justify-between"><span>Acceleration (a):</span> <span className="font-mono font-bold">{result.params.acceleration.toFixed(2)} m/s²</span></li>
                            <li className="flex justify-between"><span>Time (t):</span> <span className="font-mono font-bold">{result.params.time.toFixed(2)} s</span></li>
                            <li className="flex justify-between"><span>Displacement (s):</span> <span className="font-mono font-bold">{result.params.displacement.toFixed(2)} m</span></li>
                        </ul>
                    </div>
                </div>

                {/* Charts Card */}
                <div className="card bg-base-100 shadow-md animate-fade-in">
                    <div className="card-body">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="card-title">Visual Analysis</h3>
                            <div className="tabs tabs-boxed">
                                <a onClick={() => setActiveChart('velocity')} className={`tab ${activeChart === 'velocity' ? 'tab-active' : ''}`}>Velocity</a>
                                <a onClick={() => setActiveChart('displacement')} className={`tab ${activeChart === 'displacement' ? 'tab-active' : ''}`}>Displacement</a>
                                <a onClick={() => setActiveChart('summary')} className={`tab ${activeChart === 'summary' ? 'tab-active' : ''}`}>Summary</a>
                            </div>
                        </div>

                        <div className="h-64 w-full">
                            <ResponsiveContainer>
                                {activeChart === 'velocity' && (
                                    <LineChart data={timeStepData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="time" type="number" domain={['dataMin', 'dataMax']} label={{ value: "Time (s)", position: 'insideBottom', offset: -5 }} />
                                        <YAxis label={{ value: 'Velocity (m/s)', angle: -90, position: 'insideLeft' }} />
                                        <Tooltip formatter={(value: number) => `${value.toFixed(2)} m/s`} labelFormatter={(label) => `Time: ${label} s`} />
                                        <Legend />
                                        <Line type="monotone" dataKey="velocity" stroke="#8884d8" strokeWidth={2} dot={false} />
                                    </LineChart>
                                )}
                                {activeChart === 'displacement' && (
                                    <AreaChart data={timeStepData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="time" type="number" domain={['dataMin', 'dataMax']} label={{ value: "Time (s)", position: 'insideBottom', offset: -5 }} />
                                        <YAxis label={{ value: 'Displacement (m)', angle: -90, position: 'insideLeft' }} />
                                        <Tooltip formatter={(value: number) => `${value.toFixed(2)} m`} labelFormatter={(label) => `Time: ${label} s`} />
                                        <Legend />
                                        <Area type="monotone" dataKey="displacement" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.6} />
                                    </AreaChart>
                                )}
                                {activeChart === 'summary' && (
                                    <BarChart data={chartSummaryData} layout="vertical" margin={{ top: 5, right: 30, left: 80, bottom: 5 }}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis type="number" />
                                        <YAxis type="category" dataKey="name" width={100} />
                                        <Tooltip formatter={(value: number, name, props) => `${value.toFixed(2)} ${props.payload.unit}`} />
                                        <Bar dataKey="value" fill="#22d3ee" />
                                    </BarChart>
                                )}
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
                </>
            )}
        </div>
      </div>

      {/* --- TIME-STEP TABLE (FULL WIDTH) --- */}
      {result && timeStepData.length > 0 && (
        <div className="card bg-base-100 shadow-md animate-fade-in">
          <div className="card-body">
            <h3 className="card-title">Second-by-Second Breakdown</h3>
            <div className="overflow-x-auto max-h-96">
              <table className="table table-zebra table-pin-rows w-full">
                <thead>
                  <tr>
                    <th>Time (s)</th>
                    <th>Velocity (m/s)</th>
                    <th>Displacement (m)</th>
                  </tr>
                </thead>
                <tbody>
                  {timeStepData.map((step) => (
                    <tr key={step.time}>
                      <td className="font-mono">{step.time.toFixed(2)}</td>
                      <td className="font-mono">{step.velocity.toFixed(2)}</td>
                      <td className="font-mono">{step.displacement.toFixed(2)}</td>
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