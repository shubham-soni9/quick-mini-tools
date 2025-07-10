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
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

interface SuvatVariables {
  s: number | null; // displacement (m)
  u: number | null; // initial velocity (m/s)
  v: number | null; // final velocity (m/s)
  a: number | null; // acceleration (m/s²)
  t: number | null; // time (s)
}

interface SuvatResult {
  s: number;
  u: number;
  v: number;
  a: number;
  t: number;
  distance: number;
  averageVelocity: number;
  kineticEnergy: number;
}

interface MotionData {
  time: number;
  position: number;
  velocity: number;
  acceleration: number;
}

interface TooltipProps {
  active?: boolean;
  payload?: Array<{
    value: number;
    name: string;
    color: string;
    dataKey: string;
  }>;
  label?: number;
}

export default function SuvatCalculator() {
  const [variables, setVariables] = useState<SuvatVariables>({
    s: null,
    u: null,
    v: null,
    a: null,
    t: null
  });

  const [result, setResult] = useState<SuvatResult | null>(null);
  const [motionData, setMotionData] = useState<MotionData[]>([]);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [activeChart, setActiveChart] = useState<'position' | 'velocity' | 'acceleration'>('position');
  const [mass, setMass] = useState(1); // kg for energy calculations

  // SUVAT equations
  const suvatEquations = {
    // v = u + at
    v_uat: (u: number, a: number, t: number) => u + a * t,
    
    // s = ut + 0.5at²
    s_uat: (u: number, a: number, t: number) => u * t + 0.5 * a * t * t,
    
    // s = vt - 0.5at²
    s_vat: (v: number, a: number, t: number) => v * t - 0.5 * a * t * t,
    
    // s = 0.5(u + v)t
    s_uvt: (u: number, v: number, t: number) => 0.5 * (u + v) * t,
    
    // v² = u² + 2as
    v_uas: (u: number, a: number, s: number) => Math.sqrt(u * u + 2 * a * s),
    
    // u² = v² - 2as
    u_vas: (v: number, a: number, s: number) => Math.sqrt(v * v - 2 * a * s),
    
    // t = (v - u) / a
    t_vua: (v: number, u: number, a: number) => (v - u) / a,
    
    // t = 2s / (u + v)
    t_suv: (s: number, u: number, v: number) => 2 * s / (u + v),
    
    // a = (v - u) / t
    a_vut: (v: number, u: number, t: number) => (v - u) / t,
    
    // a = (v² - u²) / (2s)
    a_vus: (v: number, u: number, s: number) => (v * v - u * u) / (2 * s)
  };

  // Calculate missing variables
  const calculateSuvat = () => {
    const { s, u, v, a, t } = variables;
    const knownVars = Object.values(variables).filter(val => val !== null);
    
    if (knownVars.length < 3) {
      alert('Please enter at least 3 variables to calculate the missing ones.');
      return;
    }

    const result: SuvatVariables = { ...variables };

    // Try to calculate missing variables using SUVAT equations
    try {
      // Calculate v if missing
      if (v === null && u !== null && a !== null && t !== null) {
        result.v = suvatEquations.v_uat(u, a, t);
      } else if (v === null && u !== null && a !== null && s !== null) {
        result.v = suvatEquations.v_uas(u, a, s);
      }

      // Calculate u if missing
      if (u === null && v !== null && a !== null && t !== null) {
        result.u = v - a * t;
      } else if (u === null && v !== null && a !== null && s !== null) {
        result.u = suvatEquations.u_vas(v, a, s);
      }

      // Calculate s if missing
      if (s === null && u !== null && a !== null && t !== null) {
        result.s = suvatEquations.s_uat(u, a, t);
      } else if (s === null && v !== null && a !== null && t !== null) {
        result.s = suvatEquations.s_vat(v, a, t);
      } else if (s === null && u !== null && v !== null && t !== null) {
        result.s = suvatEquations.s_uvt(u, v, t);
      }

      // Calculate a if missing
      if (a === null && u !== null && v !== null && t !== null) {
        result.a = suvatEquations.a_vut(v, u, t);
      } else if (a === null && u !== null && v !== null && s !== null) {
        result.a = suvatEquations.a_vus(v, u, s);
      }

      // Calculate t if missing
      if (t === null && u !== null && v !== null && a !== null) {
        result.t = suvatEquations.t_vua(v, u, a);
      } else if (t === null && s !== null && u !== null && v !== null) {
        result.t = suvatEquations.t_suv(s, u, v);
      }

      // Check if all variables are calculated
      const allCalculated = Object.values(result).every(val => val !== null);
      
      if (allCalculated) {
        const finalResult = result as SuvatResult;
        finalResult.distance = Math.abs(finalResult.s);
        finalResult.averageVelocity = 0.5 * (finalResult.u + finalResult.v);
        finalResult.kineticEnergy = 0.5 * mass * finalResult.v * finalResult.v;

        setResult(finalResult);

        // Generate motion data for charts
        generateMotionData(finalResult);
      } else {
        alert('Unable to calculate all variables. Please check your inputs.');
      }
    } catch {
      alert('Error in calculation. Please check your inputs.');
    }
  };

  // Generate motion data for charts
  const generateMotionData = (suvat: SuvatResult) => {
    const data: MotionData[] = [];
    const timeSteps = 50;
    
    for (let i = 0; i <= timeSteps; i++) {
      const time = (suvat.t * i) / timeSteps;
      const position = suvat.u * time + 0.5 * suvat.a * time * time;
      const velocity = suvat.u + suvat.a * time;
      
      data.push({
        time,
        position,
        velocity,
        acceleration: suvat.a
      });
    }

    setMotionData(data);
  };

  // Clear all
  const clearAll = () => {
    setVariables({
      s: null,
      u: null,
      v: null,
      a: null,
      t: null
    });
    setResult(null);
    setMotionData([]);
    setMass(1);
  };

  // Update variable
  const updateVariable = (key: keyof SuvatVariables, value: string) => {
    const numValue = value === '' ? null : Number(value);
    setVariables(prev => ({ ...prev, [key]: numValue }));
  };

  // Custom tooltip for charts
  const CustomTooltip = ({ active, payload, label }: TooltipProps) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Time: {label?.toFixed(2)}s</p>
          {payload.map((entry, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.value.toFixed(2)} {entry.dataKey === 'position' ? 'm' : entry.dataKey === 'velocity' ? 'm/s' : 'm/s²'}
            </p>
          ))}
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
            <h3 className="card-title text-base">SUVAT Variables</h3>
            
            {/* SUVAT Inputs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Displacement */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Displacement (s)</span>
                  <span className="label-text-alt text-base-content/60">meters</span>
                </label>
                <input
                  type="number"
                  value={variables.s || ''}
                  onChange={(e) => updateVariable('s', e.target.value)}
                  placeholder="Enter displacement"
                  className="input input-bordered w-full"
                  step="0.1"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  Distance and direction from start
                </div>
              </div>

              {/* Initial Velocity */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Initial Velocity (u)</span>
                  <span className="label-text-alt text-base-content/60">m/s</span>
                </label>
                <input
                  type="number"
                  value={variables.u || ''}
                  onChange={(e) => updateVariable('u', e.target.value)}
                  placeholder="Enter initial velocity"
                  className="input input-bordered w-full"
                  step="0.1"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  Velocity at time t = 0
                </div>
              </div>

              {/* Final Velocity */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Final Velocity (v)</span>
                  <span className="label-text-alt text-base-content/60">m/s</span>
                </label>
                <input
                  type="number"
                  value={variables.v || ''}
                  onChange={(e) => updateVariable('v', e.target.value)}
                  placeholder="Enter final velocity"
                  className="input input-bordered w-full"
                  step="0.1"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  Velocity at time t
                </div>
              </div>

              {/* Acceleration */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Acceleration (a)</span>
                  <span className="label-text-alt text-base-content/60">m/s²</span>
                </label>
                <input
                  type="number"
                  value={variables.a || ''}
                  onChange={(e) => updateVariable('a', e.target.value)}
                  placeholder="Enter acceleration"
                  className="input input-bordered w-full"
                  step="0.1"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  Rate of change of velocity
                </div>
              </div>

              {/* Time */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Time (t)</span>
                  <span className="label-text-alt text-base-content/60">seconds</span>
                </label>
                <input
                  type="number"
                  value={variables.t || ''}
                  onChange={(e) => updateVariable('t', e.target.value)}
                  placeholder="Enter time"
                  className="input input-bordered w-full"
                  step="0.1"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  Time elapsed
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={calculateSuvat}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
                disabled={Object.values(variables).filter(val => val !== null).length < 3}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                <span>Calculate</span>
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

            {/* Advanced Options */}
            <div className="form-control">
              <button
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="btn btn-ghost btn-sm justify-start"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
                Advanced Options
              </button>
            </div>

            {showAdvanced && (
              <div className="space-y-4 p-4 bg-base-200/50 rounded-lg">
                {/* Mass for Energy Calculations */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Object Mass</span>
                  </label>
                  <input
                    type="number"
                    value={mass}
                    onChange={(e) => setMass(Number(e.target.value))}
                    placeholder="Enter mass"
                    className="input input-bordered w-full"
                    min="0.1"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    Mass in kilograms (for energy calculations)
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Results Section - Right Side */}
        <div className="space-y-3">
          {/* Results Summary */}
          {result && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">SUVAT Results</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Displacement (s):</span>
                    <span className="font-bold text-lg text-primary">{result.s.toFixed(2)} m</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Initial Velocity (u):</span>
                    <span className="font-semibold">{result.u.toFixed(2)} m/s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Final Velocity (v):</span>
                    <span className="font-semibold">{result.v.toFixed(2)} m/s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Acceleration (a):</span>
                    <span className="font-semibold">{result.a.toFixed(2)} m/s²</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Time (t):</span>
                    <span className="font-semibold">{result.t.toFixed(2)} s</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Distance Traveled:</span>
                    <span className="font-semibold text-warning">{result.distance.toFixed(2)} m</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Average Velocity:</span>
                    <span className="font-semibold">{result.averageVelocity.toFixed(2)} m/s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Final Kinetic Energy:</span>
                    <span className="font-semibold">{(result.kineticEnergy / 1000).toFixed(2)} kJ</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {result && motionData.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="card-title text-base">Motion Analysis</h3>
                  <div className="flex gap-1">
                    <button
                      onClick={() => setActiveChart('position')}
                      className={`btn btn-xs ${activeChart === 'position' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Position
                    </button>
                    <button
                      onClick={() => setActiveChart('velocity')}
                      className={`btn btn-xs ${activeChart === 'velocity' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Velocity
                    </button>
                    <button
                      onClick={() => setActiveChart('acceleration')}
                      className={`btn btn-xs ${activeChart === 'acceleration' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Acceleration
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {activeChart === 'position' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={motionData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="time" />
                        <YAxis 
                          tickFormatter={(value) => `${value.toFixed(1)} m`}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Line type="monotone" dataKey="position" stroke="#0088FE" strokeWidth={2} dot={false} />
                        <Legend />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'velocity' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={motionData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="time" />
                        <YAxis 
                          tickFormatter={(value) => `${value.toFixed(1)} m/s`}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Area type="monotone" dataKey="velocity" stroke="#FF8042" fill="#FF8042" />
                        <Legend />
                      </AreaChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'acceleration' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={motionData.filter((_, index) => index % 5 === 0)}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="time" />
                        <YAxis 
                          tickFormatter={(value) => `${value.toFixed(1)} m/s²`}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Bar dataKey="acceleration" fill="#8884d8" />
                        <Legend />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Instructions */}
          {!result && (
            <div className="card bg-base-100">
              <div className="card-body">
                <h3 className="card-title text-base">Instructions</h3>
                <div className="space-y-2 text-sm text-base-content/70">
                  <p>• Enter any 3 of the 5 SUVAT variables</p>
                  <p>• s = displacement, u = initial velocity, v = final velocity</p>
                  <p>• a = acceleration, t = time</p>
                  <p>• The calculator will find the missing variables</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}