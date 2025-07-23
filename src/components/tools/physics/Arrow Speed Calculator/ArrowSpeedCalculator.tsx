"use client";

import { useState } from 'react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area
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
    initialVelocity: '0', // Starting from rest
    finalVelocity: '50', // Target velocity
    acceleration: '9.8', // Default to Earth's gravity
    time: '5.1', // Calculated time for this example
    displacement: '127.5', // Calculated displacement for this example
  });

  const [result, setResult] = useState<CalculationResult | null>(null);
  const [timeStepData, setTimeStepData] = useState<TimeStep[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [activeChart, setActiveChart] = useState<'velocity' | 'displacement' | 'summary'>('velocity');
  const [isCalculated, setIsCalculated] = useState(false);

  // Typed tooltips
  const VelocityTooltip = ({
    active,
    payload,
    label
  }: {
    active?: boolean;
    payload?: Array<{value: number}>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-3 shadow-md rounded-md border border-gray-200 bg-base-100">
          <p className="font-semibold">{`Time: ${label}s`}</p>
          <p className="text-sm text-info">
            {`Velocity: ${payload[0].value.toFixed(2)} m/s`}
          </p>
        </div>
      );
    }
    return null;
  };

  const DisplacementTooltip = ({
    active,
    payload,
    label
  }: {
    active?: boolean;
    payload?: Array<{value: number}>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-3 shadow-md rounded-md border border-gray-200 bg-base-100">
          <p className="font-semibold">{`Time: ${label}s`}</p>
          <p className="text-sm text-info">
            {`Displacement: ${payload[0].value.toFixed(2)} m`}
          </p>
        </div>
      );
    }
    return null;
  };

  const SummaryTooltip = ({
    active,
    payload
  }: {
    active?: boolean;
    payload?: Array<{value: number, payload: {unit: string}}>;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-3 shadow-md rounded-md border border-gray-200 bg-base-100">
          <p className="font-semibold">{payload[0].payload.unit}</p>
          <p className="text-sm text-info">
            {`Value: ${payload[0].value.toFixed(2)}`}
          </p>
        </div>
      );
    }
    return null;
  };

  // Consolidated input handler
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setParams(prev => ({ ...prev, [name]: value }));
    setResult(null);
    setError(null);
    setIsCalculated(false);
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
      setIsCalculated(false);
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
      setIsCalculated(true);

    } catch (e: unknown) {
        const errorMessage = e instanceof Error ? e.message : "An error occurred during calculation. Check your inputs.";
        setError(errorMessage);
        setResult(null);
        setIsCalculated(false);
    }
  };

  const clearAll = () => {
    setParams({ 
      initialVelocity: '0', 
      finalVelocity: '50', 
      acceleration: '9.8', 
      time: '5.1', 
      displacement: '127.5' 
    });
    setResult(null);
    setError(null);
    setTimeStepData([]);
    setIsCalculated(false);
  };

  const chartSummaryData = result ? [
    { name: 'Initial Velocity', value: result.params.initialVelocity, unit: 'm/s' },
    { name: 'Final Velocity', value: result.params.finalVelocity, unit: 'm/s' },
    { name: 'Acceleration', value: result.params.acceleration, unit: 'm/s²' },
    { name: 'Time', value: result.params.time, unit: 's' },
    { name: 'Displacement', value: result.params.displacement, unit: 'm' },
  ] : [];

  return (
    <div className="space-y-3">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            <h2 className="card-title text-xl mb-4">Motion Parameters</h2>
            <p className="text-sm text-base-content/70 mb-4">
              Provide at least 3 values. Leave the fields you want to calculate blank. All fields have example values pre-filled.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Initial Velocity */}
                <div className="form-control">
                    <label className="label">
                        <span className="label-text font-medium text-base-content">Initial Velocity (u)</span>
                        <span className="label-text-alt text-base-content/60">m/s</span>
                    </label>
                    <input 
                        type="number" 
                        name="initialVelocity" 
                        value={params.initialVelocity} 
                        onChange={handleInputChange} 
                        placeholder="Starting velocity" 
                        className="input input-bordered w-full" 
                    />
                </div>

                {/* Final Velocity */}
                <div className="form-control">
                    <label className="label">
                        <span className="label-text font-medium text-base-content">Final Velocity (v)</span>
                        <span className="label-text-alt text-base-content/60">m/s</span>
                    </label>
                    <input 
                        type="number" 
                        name="finalVelocity" 
                        value={params.finalVelocity} 
                        onChange={handleInputChange} 
                        placeholder="Final velocity" 
                        className="input input-bordered w-full" 
                    />
                </div>

                {/* Acceleration */}
                <div className="form-control">
                    <label className="label">
                        <span className="label-text font-medium text-base-content">Acceleration (a)</span>
                        <span className="label-text-alt text-base-content/60">m/s²</span>
                    </label>
                    <input 
                        type="number" 
                        name="acceleration" 
                        value={params.acceleration} 
                        onChange={handleInputChange} 
                        placeholder="Acceleration rate" 
                        className="input input-bordered w-full" 
                    />
                </div>

                {/* Time */}
                <div className="form-control">
                    <label className="label">
                        <span className="label-text font-medium text-base-content">Time (t)</span>
                        <span className="label-text-alt text-base-content/60">s</span>
                    </label>
                    <input 
                        type="number" 
                        name="time" 
                        value={params.time} 
                        onChange={handleInputChange} 
                        placeholder="Time duration" 
                        className="input input-bordered w-full" 
                        min="0"
                    />
                </div>

                {/* Displacement */}
                 <div className="form-control md:col-span-2">
                    <label className="label">
                        <span className="label-text font-medium text-base-content">Displacement (s)</span>
                        <span className="label-text-alt text-base-content/60">m</span>
                    </label>
                    <input 
                        type="number" 
                        name="displacement" 
                        value={params.displacement} 
                        onChange={handleInputChange} 
                        placeholder="Distance traveled" 
                        className="input input-bordered w-full" 
                    />
                </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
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
                onClick={calculateMotion}
                className="btn btn-primary w-full btn-lg"
                disabled={false}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Motion
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter motion parameters and click Calculate to see results
                </p>
              )}
              {error && <div className="alert alert-error mt-4"><p>{error}</p></div>}
            </div>
          </div>
          
          {/* Results Summary - Only show when calculated */}
          {isCalculated && result && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Motion Results</h3>
                <div className="alert alert-info bg-info/10 text-info-content mt-2">
                  <span>{result.explanation}</span>
                </div>
                <div className="space-y-3 mt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Initial Velocity (u):</span>
                    <span className="font-bold text-lg text-primary">{result.params.initialVelocity.toFixed(2)} m/s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Final Velocity (v):</span>
                    <span className="font-semibold">{result.params.finalVelocity.toFixed(2)} m/s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Acceleration (a):</span>
                    <span className="font-semibold">{result.params.acceleration.toFixed(2)} m/s²</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Time (t):</span>
                    <span className="font-semibold">{result.params.time.toFixed(2)} s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Displacement (s):</span>
                    <span className="font-semibold">{result.params.displacement.toFixed(2)} m</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section - Only show when calculated */}
          {isCalculated && result && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="card-title text-base">Visual Analysis</h3>
                  <div className="flex gap-1">
                    <button
                      onClick={() => setActiveChart('velocity')}
                      className={`btn btn-xs ${activeChart === 'velocity' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Velocity
                    </button>
                    <button
                      onClick={() => setActiveChart('displacement')}
                      className={`btn btn-xs ${activeChart === 'displacement' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Displacement
                    </button>
                    <button
                      onClick={() => setActiveChart('summary')}
                      className={`btn btn-xs ${activeChart === 'summary' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Summary
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {activeChart === 'velocity' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={timeStepData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="time" type="number" domain={['dataMin', 'dataMax']} label={{ value: "Time (s)", position: 'insideBottom', offset: -5 }} />
                        <YAxis label={{ value: 'Velocity (m/s)', angle: -90, position: 'insideLeft' }} />
                        <Tooltip content={<VelocityTooltip />} />
                        <Line type="monotone" dataKey="velocity" stroke="#8884d8" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  {activeChart === 'displacement' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={timeStepData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="time" type="number" domain={['dataMin', 'dataMax']} label={{ value: "Time (s)", position: 'insideBottom', offset: -5 }} />
                        <YAxis label={{ value: 'Displacement (m)', angle: -90, position: 'insideLeft' }} />
                        <Tooltip content={<DisplacementTooltip />} />
                        <Area type="monotone" dataKey="displacement" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.6} />
                      </AreaChart>
                    </ResponsiveContainer>
                  )}
                  {activeChart === 'summary' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartSummaryData} layout="vertical" margin={{ top: 5, right: 30, left: 80, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" />
                        <YAxis type="category" dataKey="name" width={100} />
                        <Tooltip content={<SummaryTooltip />} />
                        <Bar dataKey="value" fill="#22d3ee" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Time-step Table - Full Width */}
      {isCalculated && result && timeStepData.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Time-Step Breakdown</h3>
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