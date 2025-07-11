"use client";

import { useState, useMemo } from 'react';
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { v4 as uuidv4 } from 'uuid';

// --- Type Definitions ---
type SuvatVariable = 's' | 'u' | 'v' | 'a' | 't';

interface KnownVariable {
    id: string;
    variable: SuvatVariable;
    value: number;
}

// --- Main Component ---
export default function SuvatCalculator() {
  // --- State Management ---
  // Inputs
  const [knowns, setKnowns] = useState<KnownVariable[]>([
    { id: uuidv4(), variable: 'u', value: 0 },
    { id: uuidv4(), variable: 'v', value: 20 },
    { id: uuidv4(), variable: 't', value: 10 },
  ]);

  // Outputs
  const [results, setResults] = useState<{ s: number | null, u: number | null, v: number | null, a: number | null, t: number | null, error?: string }>({
    s: null,
    u: null,
    v: null,
    a: null,
    t: null
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'displacement' | 'velocity'>('displacement');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateSuvat = () => {
    // Create a map of known variables for easy lookup
    const knownMap = new Map<SuvatVariable, number>();
    knowns.forEach(k => {
        if (!isNaN(k.value)) {
            knownMap.set(k.variable, k.value);
        }
    });

    if (knownMap.size < 3) {
        setResults({ s:null, u:null, v:null, a:null, t:null, error: "Please provide at least 3 known values." });
        setIsCalculated(true);
        return;
    }

    let s = knownMap.get('s') ?? null;
    let u = knownMap.get('u') ?? null;
    let v = knownMap.get('v') ?? null;
    let a = knownMap.get('a') ?? null;
    let t = knownMap.get('t') ?? null;

    // Iteratively solve until all variables are known
    for (let i = 0; i < 3; i++) { // Loop a few times to ensure all variables are found
        if (s === null) {
            if (u !== null && v !== null && t !== null) s = 0.5 * (u + v) * t;
            else if (u !== null && a !== null && t !== null) s = u * t + 0.5 * a * t**2;
            else if (v !== null && a !== null && t !== null) s = v * t - 0.5 * a * t**2;
            else if (v !== null && u !== null && a !== null && a !== 0) s = (v**2 - u**2) / (2 * a);
        }
        if (u === null) {
            if (v !== null && a !== null && t !== null) u = v - a * t;
            else if (s !== null && v !== null && t !== null && t !== 0) u = (2 * s) / t - v;
            else if (s !== null && a !== null && t !== null && t !== 0) u = s / t - 0.5 * a * t;
            else if (s !== null && v !== null && a !== null) {
                const u_squared = v**2 - 2 * a * s;
                if (u_squared >= 0) u = Math.sqrt(u_squared);
            }
        }
        if (v === null) {
            if (u !== null && a !== null && t !== null) v = u + a * t;
            else if (s !== null && u !== null && t !== null && t !== 0) v = (2 * s) / t - u;
            else if (s !== null && u !== null && a !== null) {
                 const v_squared = u**2 + 2 * a * s;
                 if (v_squared >= 0) v = Math.sqrt(v_squared);
            }
        }
        if (a === null) {
            if (v !== null && u !== null && t !== null && t !== 0) a = (v - u) / t;
            else if (s !== null && u !== null && t !== null && t !== 0) a = (2 * (s - u * t)) / t**2;
            else if (s !== null && v !== null && u !== null && s !== 0) a = (v**2 - u**2) / (2 * s);
        }
        if (t === null) {
            if (v !== null && u !== null && a !== null && a !== 0) t = (v - u) / a;
            else if (s !== null && v !== null && u !== null && (u+v) !== 0) t = (2 * s) / (u + v);
             else if (s !== null && u !== null && a !== null && a !== 0) {
                // Quadratic formula: at^2 + 2ut - 2s = 0
                const discriminant = u**2 + 2*a*s;
                if (discriminant >= 0) {
                    const t1 = (-u + Math.sqrt(discriminant)) / a;
                    const t2 = (-u - Math.sqrt(discriminant)) / a;
                    t = Math.max(t1, t2) >= 0 ? Math.max(t1,t2) : null; // Prefer positive time
                }
            }
        }
    }
    
    setResults({ s, u, v, a, t, error: undefined });
    setIsCalculated(true);
  };
  
  // --- Data for Chart (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated || results.t === null || results.u === null || results.a === null) return [];
    
    const data = [];
    const points = 100;
    const interval = results.t / points;
    for (let i = 0; i <= points; i++) {
        const time_step = i * interval;
        const displacement = results.u * time_step + 0.5 * results.a * time_step**2;
        const velocity = results.u + results.a * time_step;
        data.push({ time: time_step, displacement, velocity });
    }
    return data;
  }, [isCalculated, results]);

  // --- UI Handlers ---
  const handleKnownChange = (id: string, field: 'variable' | 'value', value: string | number) => {
    setKnowns(knowns.map(k => {
        if (k.id === id) {
            if (field === 'variable') return {...k, [field]: value as SuvatVariable};
            return {...k, [field]: parseFloat(value as string)};
        }
        return k;
    }));
  };
  
  const addKnown = () => {
    if (knowns.length < 5) {
      setKnowns([...knowns, { id: uuidv4(), variable: 'a', value: 0 }]);
    }
  };
  
  const removeKnown = (id: string) => {
    if (knowns.length > 2) {
      setKnowns(knowns.filter(k => k.id !== id));
    }
  };

  const clearAll = () => {
    setKnowns([
        { id: uuidv4(), variable: 'u', value: 0 },
        { id: uuidv4(), variable: 'v', value: 20 },
        { id: uuidv4(), variable: 't', value: 10 },
    ]);
    setIsCalculated(false);
  };

  // Create knownMap for display purposes
  const knownMap = useMemo(() => {
    const map = new Map<SuvatVariable, number>();
    knowns.forEach(k => {
        if (!isNaN(k.value)) {
            map.set(k.variable, k.value);
        }
    });
    return map;
  }, [knowns]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="card bg-base-100 h-fit w-full lg:w-2/f5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Known Variables</h2>
            <p className="text-sm text-base-content/70 -mt-2">Provide at least 3 known values.</p>

            <div className="space-y-3">
              {knowns.map((known, index) => (
                <div key={known.id} className="flex gap-2 items-end">
                  <div className="form-control flex-1">
                    <label className="label py-1"><span className="label-text">Variable {index + 1}</span></label>
                    <select value={known.variable} onChange={(e) => handleKnownChange(known.id, 'variable', e.target.value)} className="select select-bordered">
                      <option value="s">Displacement (s)</option>
                      <option value="u">Initial Velocity (u)</option>
                      <option value="v">Final Velocity (v)</option>
                      <option value="a">Acceleration (a)</option>
                      <option value="t">Time (t)</option>
                    </select>
                  </div>
                   <div className="form-control flex-1">
                    <label className="label py-1"><span className="label-text">Value</span></label>
                    <input type="number" value={isNaN(known.value) ? '' : known.value} onChange={(e) => handleKnownChange(known.id, 'value', e.target.value)} className="input input-bordered w-full" />
                  </div>
                  {knowns.length > 2 && <button onClick={() => removeKnown(known.id)} className="btn btn-sm btn-ghost text-error">✕</button>}
                </div>
              ))}
            </div>

            {knowns.length < 5 && <button onClick={addKnown} className="btn btn-sm btn-outline btn-primary">Add Variable</button>}

            <div className="flex justify-end pt-4">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2"><svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>Clear All</button>
            </div>
            
             <div className="form-control">
              <div className="mb-2 mt-[-0.5rem]"><button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start pl-1"><svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>About this tool</button></div>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>The "SUVAT" equations are a set of five formulas in mechanics that describe the motion of an object under constant, uniform acceleration. [1, 2] They relate displacement (s), initial velocity (u), final velocity (v), acceleration (a), and time (t).</p>
                        <ul className="list-disc list-inside">
                            <li>v = u + at</li>
                            <li>s = ut + ½at²</li>
                            <li>v² = u² + 2as</li>
                            <li>s = ½(u + v)t</li>
                        </ul>
                        <p>This calculator can solve for any two unknown variables, provided you supply at least three known variables. [3]</p>
                    </div>
                )}
            </div>
          </div>
        </div>
        <div className="flex-1 flex flex-col gap-4">
          <div className="card bg-base-100">
            <div className="card-body"><button onClick={calculateSuvat} className="btn btn-primary w-full btn-lg">Calculate</button>
            {!isCalculated && <p className="text-sm text-base-content/60 text-center mt-2">Enter variables and click Calculate</p>}
            </div>
          </div>
          {isCalculated && (
            <>
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Motion Analysis Results</h3>
                {results.error ? (
                     <div role="alert" className="alert alert-error text-sm p-2"><span>{results.error}</span></div>
                ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3 mt-2 text-sm">
                    {Object.entries(results).filter(([key]) => key !== 'error').map(([key, value]) => (
                        <div key={key} className={`flex justify-between items-center p-2 rounded-md ${!knownMap.has(key as SuvatVariable) ? 'bg-primary/10' : ''}`}>
                            <span className="font-medium capitalize">{key}:</span>
                            <span className={`font-mono text-right ${!knownMap.has(key as SuvatVariable) ? 'font-bold text-primary' : ''}`}>
                                {value !== null ? (typeof value === 'number' ? value.toFixed(3) : value) : 'N/A'}
                                {key === 's' && ' m'}
                                {(key === 'u' || key === 'v') && ' m/s'}
                                {key === 'a' && ' m/s²'}
                                {key === 't' && ' s'}
                            </span>
                        </div>
                    ))}
                </div>
                )}
              </div>
            </div>
            {chartData.length > 0 &&
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                 <div className="tabs tabs-boxed">
                    <a className={`tab ${activeChart === 'displacement' ? 'tab-active' : ''}`} onClick={() => setActiveChart('displacement')}>Displacement vs. Time</a> 
                    <a className={`tab ${activeChart === 'velocity' ? 'tab-active' : ''}`} onClick={() => setActiveChart('velocity')}>Velocity vs. Time</a>
                  </div>
                <div className="h-72 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                         <AreaChart data={chartData} margin={{ top: 5, right: 30, left: 10, bottom: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis type="number" dataKey="time" name="Time" domain={['dataMin', 'dataMax']} label={{ value: "Time (s)", position: 'insideBottom', offset: -10 }}/>
                            <YAxis name="Value" label={{ value: activeChart === 'displacement' ? 'Displacement (m)' : 'Velocity (m/s)', angle: -90, position: 'insideLeft' }}/>
                            <Tooltip formatter={(value: number) => [value.toFixed(2)]} />
                            <Legend verticalAlign="top"/>
                            <Area type="monotone" dataKey={activeChart} name={activeChart === 'displacement' ? 'Displacement' : 'Velocity'} stroke="#8884d8" fill="#8884d8" fillOpacity={0.3}/>
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
              </div>
            </div>}
            </>
          )}
        </div>
      </div>
    </div>
  );
}