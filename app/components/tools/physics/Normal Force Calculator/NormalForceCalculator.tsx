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
  ReferenceLine
} from 'recharts';

// --- Type Definitions ---
type CalculationMode = 'flat' | 'inclined';
type MassUnit = 'kg' | 'g' | 'lb';

// --- Conversion Factors to SI units ---
const MASS_CONVERSIONS = { kg: 1, g: 0.001, lb: 0.453592 };
const G_ACCELERATION = 9.807; // m/s²

// --- Main Component ---
export default function NormalForceCalculator() {
  // --- State Management ---
  // Inputs
  const [mode, setMode] = useState<CalculationMode>('flat');
  const [mass, setMass] = useState<number>(10);
  const [massUnit, setMassUnit] = useState<MassUnit>('kg');
  const [verticalForce, setVerticalForce] = useState<number>(0); // Flat surface only
  const [angle, setAngle] = useState<number>(30); // Inclined surface only

  // Outputs
  const [results, setResults] = useState({
    normalForce: 0,
    parallelForce: 0, // Inclined surface only
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateNormalForce = () => {
    // 1. Convert mass to SI unit (kg)
    const massInKg = mass * MASS_CONVERSIONS[massUnit];
    
    // Validate inputs
    if (massInKg <= 0) {
      setIsCalculated(false);
      return;
    }

    let nForce = 0;
    let pForce = 0;

    if (mode === 'flat') {
      // N = mg + F_vertical
      // F_vertical is positive if pushing down, negative if pulling up
      nForce = (massInKg * G_ACCELERATION) + verticalForce;
      if (nForce < 0) nForce = 0; // Normal force cannot be negative
    } else { // mode === 'inclined'
      const angleInRadians = angle * (Math.PI / 180);
      // N = mg * cos(θ)
      nForce = massInKg * G_ACCELERATION * Math.cos(angleInRadians);
      // F_parallel = mg * sin(θ)
      pForce = massInKg * G_ACCELERATION * Math.sin(angleInRadians);
    }

    setResults({
      normalForce: nForce,
      parallelForce: pForce,
    });
    setIsCalculated(true);
  };

  // --- Data for Chart (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    
    const data = [];
    const points = 100;
    const massInKg = mass * MASS_CONVERSIONS[massUnit];

    if (mode === 'flat') {
      const maxForce = Math.abs(verticalForce) * 2 > 20 ? Math.abs(verticalForce) * 2 : 50;
      const interval = (2 * maxForce) / points;
      for (let i = 0; i <= points; i++) {
        const f_v = -maxForce + i * interval;
        let n = (massInKg * G_ACCELERATION) + f_v;
        if (n < 0) n = 0;
        data.push({ xValue: parseFloat(f_v.toFixed(2)), normalForce: parseFloat(n.toFixed(2)) });
      }
    } else { // mode === 'inclined'
      for (let i = 0; i <= 90; i++) {
        const a = i * (Math.PI / 180); // angle in radians
        const n = massInKg * G_ACCELERATION * Math.cos(a);
        const p = massInKg * G_ACCELERATION * Math.sin(a);
        data.push({ 
            xValue: i, 
            normalForce: parseFloat(n.toFixed(2)),
            parallelForce: parseFloat(p.toFixed(2)),
        });
      }
    }
    return data;
  }, [isCalculated, mode, mass, massUnit, verticalForce, angle]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setMass(10); setMassUnit('kg');
    setVerticalForce(0);
    setAngle(30);
    setResults({ normalForce: 0, parallelForce: 0 });
    setIsCalculated(false);
  };

  const renderInputs = () => {
    if (mode === 'flat') {
      return (
        <div className="form-control">
          <label className="label"><span className="label-text font-medium">External Vertical Force</span></label>
          <div className="join w-full">
            <input type="number" value={verticalForce} onChange={(e) => setVerticalForce(Number(e.target.value))} className="input input-bordered join-item w-full" />
            <span className="join-item btn btn-ghost mr-2">N</span>
          </div>
          <label className="label"><span className="label-text-alt">Positive for down, negative for up.</span></label>
        </div>
      );
    }
    return (
      <div className="form-control">
        <label className="label"><span className="label-text font-medium">Angle of Incline (θ)</span></label>
        <div className="join w-full">
          <input type="number" value={angle} onChange={(e) => setAngle(Number(e.target.value))} className="input input-bordered join-item w-full" />
          <span className="join-item btn btn-ghost mr-2">degrees</span>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/f5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Surface & Object Parameters</h2>
            
            <div className="tabs tabs-boxed">
                <a className={`tab ${mode === 'flat' ? 'tab-active' : ''}`} onClick={() => setMode('flat')}>Flat Surface</a> 
                <a className={`tab ${mode === 'inclined' ? 'tab-active' : ''}`} onClick={() => setMode('inclined')}>Inclined Surface</a>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Mass of Object (m)</span></label>
              <div className="flex gap-2">
                <input type="number" value={mass} onChange={(e) => setMass(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={massUnit} onChange={(e) => setMassUnit(e.target.value as MassUnit)} className="select select-bordered"><option value="kg">kg</option><option value="g">g</option><option value="lb">lb</option></select>
              </div>
            </div>
            
            {renderInputs()}

            {/* Action Buttons */}
            <div className="flex justify-end">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Clear All
                </button>
            </div>

            {/* About Section */}
            <div className="form-control">
              <div className="mb-2 mt-[-0.5rem]">
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start pl-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    About this tool
                </button>
              </div>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>The normal force is the support force exerted upon an object that is in contact with another stable object. [1] It is always directed perpendicular to the surface of contact. [2, 3]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>On a Flat Surface:</strong> The normal force is equal to the force of gravity (weight), unless other vertical forces are present. [4]</li>
                            <li><strong>On an Inclined Surface:</strong> The force of gravity is split into two components. The normal force is equal to the perpendicular component (mg cosθ), while the parallel component (mg sinθ) pulls the object down the incline. [5]</li>
                        </ul>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Flat: N = mg + F<sub>vert</sub></p>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Inclined: N = mg cos(θ)</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Charts */}
        <div className="flex-1 flex flex-col gap-4">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateNormalForce} className="btn btn-primary w-full btn-lg">
                 Calculate
              </button>
              {!isCalculated && <p className="text-sm text-base-content/60 text-center mt-2">Enter parameters and click Calculate</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Normal Force (N):</span>
                    <span className="font-bold text-primary">{results.normalForce.toFixed(3)} N</span>
                  </div>
                  {mode === 'inclined' && (
                    <>
                      <div className="divider my-0"></div>
                      <div className="flex justify-between items-center">
                        <span className="text-base-content/70">Parallel Force:</span>
                        <span className="font-semibold">{results.parallelForce.toFixed(3)} N</span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                 <h3 className="card-title text-base mb-2">
                   {mode === 'flat' ? 'Normal Force vs. External Force' : 'Forces vs. Angle of Incline'}
                 </h3>
                <div className="h-72 mt-4">
                  {mode === 'flat' ? (
                    <ResponsiveContainer width="100%" height="100%">
                         <AreaChart data={chartData} margin={{ top: 5, right: 30, left: 10, bottom: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis 
                                type="number" dataKey="xValue" name="External Force" unit=" N"
                                domain={['dataMin', 'dataMax']}
                                label={{ value: "External Force (N)", position: 'insideBottom', offset: -10 }}/>
                            <YAxis name="Normal Force" unit=" N" label={{ value: 'Normal Force (N)', angle: -90, position: 'insideLeft' }}/>
                            <Tooltip formatter={(value: number) => [value.toLocaleString()]} />
                            <Legend verticalAlign="top"/>
                            <ReferenceLine x={0} stroke="#b0b0b0" strokeDasharray="3 3" />
                            <Area type="monotone" dataKey="normalForce" name="Normal Force" stroke="#8884d8" fill="#8884d8" fillOpacity={0.3}/>
                        </AreaChart>
                    </ResponsiveContainer>
                  ) : (
                     <ResponsiveContainer width="100%" height="100%">
                         <LineChart data={chartData} margin={{ top: 5, right: 30, left: 10, bottom: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis type="number" dataKey="xValue" name="Angle" unit="°" domain={[0, 90]} label={{ value: "Angle of Incline (°)", position: 'insideBottom', offset: -10 }}/>
                            <YAxis name="Force" unit=" N" label={{ value: 'Force (N)', angle: -90, position: 'insideLeft' }}/>
                            <Tooltip formatter={(value: number) => [`${value.toLocaleString()} N`]} />
                            <Legend verticalAlign="top"/>
                            <Line type="monotone" dataKey="normalForce" name="Normal Force" stroke="#8884d8" dot={false} />
                            <Line type="monotone" dataKey="parallelForce" name="Parallel Force" stroke="#82ca9d" dot={false} />
                        </LineChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}