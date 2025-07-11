"use client";

import { useState, useMemo } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';

// --- Type Definitions ---
type CalculationMode = 'vertical' | 'angled';
type MassUnit = 'kg' | 'g' | 'lb';

// --- Constants ---
const MASS_CONVERSIONS = { kg: 1, g: 0.001, lb: 0.453592 };
const G_ACCELERATION = 9.807; // m/s²

// --- Main Component ---
export default function TensionCalculator() {
  // --- State Management ---
  // Inputs
  const [mode, setMode] = useState<CalculationMode>('vertical');
  const [mass, setMass] = useState<number>(10);
  const [massUnit, setMassUnit] = useState<MassUnit>('kg');
  const [acceleration, setAcceleration] = useState<number>(0);
  const [angle, setAngle] = useState<number>(45);

  // Outputs
  const [results, setResults] = useState({
    tension: 0,
    weight: 0,
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateTension = () => {
    const massInKg = mass * MASS_CONVERSIONS[massUnit];
    if (massInKg <= 0) {
      setIsCalculated(false);
      return;
    }

    const weightForce = massInKg * G_ACCELERATION;
    let calculatedTension = 0;

    if (mode === 'vertical') {
      // T = m(g + a)
      calculatedTension = massInKg * (G_ACCELERATION + acceleration);
      // Tension cannot be negative (rope can't push), so if object is in freefall or faster, tension is 0.
      if (calculatedTension < 0) {
        calculatedTension = 0;
      }
    } else { // mode === 'angled'
      if (angle <= 0 || angle >= 180) {
        setIsCalculated(false);
        return; // Avoid division by zero
      }
      const angleInRadians = angle * (Math.PI / 180);
      // For two symmetric supports, 2 * T * sin(θ) = mg
      calculatedTension = weightForce / (2 * Math.sin(angleInRadians));
    }
    
    setResults({
      tension: calculatedTension,
      weight: weightForce,
    });
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    
    const data = [];
    const points = 100;
    const massInKg = mass * MASS_CONVERSIONS[massUnit];
    const weightForce = massInKg * G_ACCELERATION;

    if (mode === 'vertical') {
      const maxAccel = Math.abs(acceleration) * 2 > 5 ? Math.abs(acceleration) * 2 : G_ACCELERATION;
      const interval = (2 * maxAccel) / points;
      for (let i = 0; i <= points; i++) {
        const a = -maxAccel + i * interval;
        let t = massInKg * (G_ACCELERATION + a);
        if (t < 0) t = 0;
        data.push({ xValue: parseFloat(a.toFixed(2)), tension: parseFloat(t.toFixed(2)) });
      }
    } else { // mode === 'angled'
      for (let i = 1; i < 180; i++) { // from 1 to 179 degrees
        const a = i * (Math.PI / 180);
        const t = weightForce / (2 * Math.sin(a));
        data.push({ xValue: i, tension: parseFloat(t.toFixed(2)) });
      }
    }
    return data;
  }, [isCalculated, mode, mass, massUnit, acceleration, angle]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setMass(10); setMassUnit('kg');
    setAcceleration(0);
    setAngle(45);
    setResults({ tension: 0, weight: 0 });
    setIsCalculated(false);
  };

  const getChartDetails = () => {
    if (mode === 'vertical') {
      return { xLabel: 'Acceleration (m/s²)', yLabel: 'Tension (N)', name: 'Tension vs. Acceleration' };
    }
    return { xLabel: 'Angle (degrees)', yLabel: 'Tension (N)', name: 'Tension vs. Angle' };
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/f5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Problem Setup</h2>
            
            <div className="tabs tabs-boxed">
                <a className={`tab ${mode === 'vertical' ? 'tab-active' : ''}`} onClick={() => setMode('vertical')}>Hanging Object</a> 
                <a className={`tab ${mode === 'angled' ? 'tab-active' : ''}`} onClick={() => setMode('angled')}>Two Symmetric Supports</a>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Mass of Object (m)</span></label>
              <div className="flex gap-2">
                <input type="number" value={mass} onChange={(e) => setMass(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={massUnit} onChange={(e) => setMassUnit(e.target.value as MassUnit)} className="select select-bordered"><option value="kg">kg</option><option value="g">g</option><option value="lb">lb</option></select>
              </div>
            </div>
            
            {mode === 'vertical' ? (
              <div className="form-control">
                <label className="label"><span className="label-text font-medium">Vertical Acceleration (a)</span></label>
                <div className="join w-full">
                  <input type="number" value={acceleration} onChange={(e) => setAcceleration(Number(e.target.value))} className="input input-bordered join-item w-full" />
                  <span className="join-item btn btn-ghost mr-2">m/s²</span>
                </div>
                <label className="label"><span className="label-text-alt">Positive for up, negative for down, 0 for at rest.</span></label>
              </div>
            ) : (
              <div className="form-control">
                <label className="label"><span className="label-text font-medium">Angle of Each Rope (θ)</span></label>
                <div className="join w-full">
                  <input type="number" value={angle} onChange={(e) => setAngle(Number(e.target.value))} className="input input-bordered join-item w-full" />
                  <span className="join-item btn btn-ghost mr-2">degrees</span>
                </div>
                <label className="label"><span className="label-text-alt">Angle measured from the horizontal.</span></label>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex justify-end pt-4">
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
                        <p>Tension is the pulling force transmitted through a string, rope, cable, or chain. [1, 2] It is the result of forces pulling on the ends of the string and is directed along the length of the string. [2]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Vertical Acceleration:</strong> When a hanging object accelerates up, tension increases. When it accelerates down, tension decreases. [3] At rest, tension equals the object's weight (mg).</li>
                            <li><strong>Angled Supports:</strong> When an object is held by two symmetric ropes, the tension in each rope is greater than half the object's weight. As the angle with the horizontal becomes smaller, the tension required increases dramatically. [4]</li>
                        </ul>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Vertical: T = m(g + a)</p>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Angled: T = mg / (2sinθ)</p>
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
              <button onClick={calculateTension} className="btn btn-primary w-full btn-lg">
                 Calculate Tension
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
                    <span className="text-base-content/70">
                      {mode === 'vertical' ? 'Tension:' : 'Tension in Each Rope:'}
                    </span>
                    <span className="font-bold text-primary">{results.tension.toFixed(3)} N</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Object Weight:</span>
                    <span className="font-semibold">{results.weight.toFixed(3)} N</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                 <h3 className="card-title text-base mb-2">{getChartDetails().name}</h3>
                <div className="h-72 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                         <AreaChart data={chartData} margin={{ top: 5, right: 30, left: 10, bottom: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis 
                                type="number"
                                dataKey="xValue"
                                name={getChartDetails().xLabel.split(' ')[0]}
                                label={{ value: getChartDetails().xLabel, position: 'insideBottom', offset: -10 }}
                                domain={mode === 'angled' ? [0, 180] : ['auto', 'auto']}
                            />
                            <YAxis 
                                name="Tension"
                                unit="N"
                                tickFormatter={(value) => new Intl.NumberFormat('en-US', { notation: 'compact', compactDisplay: 'short' }).format(value)}
                                label={{ value: getChartDetails().yLabel, angle: -90, position: 'insideLeft' }}
                                domain={mode === 'angled' ? [0, 'dataMax + 100'] : ['auto', 'auto']}
                            />
                            <Tooltip formatter={(value: number) => [`${value.toLocaleString()} N`]} />
                            <Legend verticalAlign="top"/>
                            <ReferenceLine x={0} stroke="#b0b0b0" strokeDasharray="3 3" />
                            {mode === 'vertical' && <ReferenceLine y={results.weight} label={{value: 'Weight', position: 'right'}} stroke="#ff7300" strokeDasharray="2 2" />}
                            <Area 
                                type="monotone" 
                                dataKey="tension"
                                name="Tension"
                                stroke="#82ca9d"
                                fill="#82ca9d"
                                fillOpacity={0.3}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}