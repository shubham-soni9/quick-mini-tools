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

// --- Constants ---
const G_ACCELERATION = 9.807; // m/s²

// --- Main Component ---
export default function TerminalVelocityCalculator() {
  // --- State Management ---
  // Inputs
  const [mass, setMass] = useState<number>(80); // kg
  const [dragCoefficient, setDragCoefficient] = useState<number>(1.0); // Dimensionless
  const [area, setArea] = useState<number>(0.7); // m² (cross-sectional area)
  const [fluidDensity, setFluidDensity] = useState<number>(1.225); // kg/m³ (air at sea level)

  // Outputs
  const [results, setResults] = useState({
    terminalVelocity: 0,
    weightForce: 0,
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateTerminalVelocity = () => {
    // Validate inputs
    if (mass <= 0 || dragCoefficient < 0 || area <= 0 || fluidDensity <= 0) {
      setIsCalculated(false);
      return;
    }

    // 1. Calculate the downward force of gravity (weight)
    const weight = mass * G_ACCELERATION;
    
    // 2. Calculate the terminal velocity
    // v_t = sqrt((2 * mg) / (ρ * C * A))
    const termVel = Math.sqrt((2 * weight) / (fluidDensity * dragCoefficient * area));

    setResults({
      terminalVelocity: termVel,
      weightForce: weight,
    });
    setIsCalculated(true);
  };

  // --- Data for Chart (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated || results.terminalVelocity <= 0) return [];
    
    const data = [];
    const points = 100;
    const maxVelocity = results.terminalVelocity * 1.25;
    const interval = maxVelocity / points;

    for (let i = 0; i <= points; i++) {
        const v = i * interval;
        // Drag Force: F_drag = 0.5 * ρ * v² * C * A
        const dragForce = 0.5 * fluidDensity * Math.pow(v, 2) * dragCoefficient * area;
        data.push({ 
            velocity: parseFloat(v.toFixed(2)), 
            dragForce: parseFloat(dragForce.toFixed(2)) 
        });
    }
    return data;
  }, [isCalculated, results, dragCoefficient, area, fluidDensity]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setMass(80);
    setDragCoefficient(1.0);
    setArea(0.7);
    setFluidDensity(1.225);
    setResults({ terminalVelocity: 0, weightForce: 0 });
    setIsCalculated(false);
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Object & Fluid Parameters</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Mass of Object (m)</span></label>
              <div className="join w-full"><input type="number" value={mass} onChange={(e) => setMass(Number(e.target.value))} className="input input-bordered join-item w-full" /><span className="join-item btn btn-ghost mr-2">kg</span></div>
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Drag Coefficient (C)</span></label>
              <div className="join w-full"><input type="number" value={dragCoefficient} onChange={(e) => setDragCoefficient(Number(e.target.value))} className="input input-bordered join-item w-full" /><span className="join-item btn btn-ghost mr-2"></span></div>
              <label className="label"><span className="label-text-alt">Dimensionless. ~0.5 for a sphere, ~1.0-1.3 for skydiver.</span></label>
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Cross-Sectional Area (A)</span></label>
              <div className="join w-full"><input type="number" value={area} onChange={(e) => setArea(Number(e.target.value))} className="input input-bordered join-item w-full" /><span className="join-item btn btn-ghost mr-2">m²</span></div>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Density of Fluid (ρ)</span></label>
              <div className="join w-full"><input type="number" value={fluidDensity} onChange={(e) => setFluidDensity(Number(e.target.value))} className="input input-bordered join-item w-full" /><span className="join-item btn btn-ghost mr-2">kg/m³</span></div>
               <label className="label"><span className="label-text-alt">Density of air at sea level is ~1.225 kg/m³.</span></label>
            </div>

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
                        <p>Terminal velocity is the constant speed that a freely falling object eventually reaches when the resistance of the medium (like air) through which it is moving equals the force of gravity. [1, 2]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Balance of Forces:</strong> As an object falls, its velocity increases, and so does the force of air resistance (drag). Terminal velocity is achieved when the drag force becomes equal in magnitude to the object's weight (the force of gravity). [3, 4]</li>
                            <li><strong>Zero Acceleration:</strong> At this point, the net force on the object is zero, so it stops accelerating and continues to fall at a constant velocity. [1, 5]</li>
                        </ul>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">v<sub>t</sub> = √((2mg)/(ρCA))</p>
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
              <button onClick={calculateTerminalVelocity} className="btn btn-primary w-full btn-lg">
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
                    <span className="text-base-content/70">Terminal Velocity:</span>
                    <span className="font-bold text-primary">{results.terminalVelocity.toFixed(2)} m/s</span>
                  </div>
                   <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Object's Weight:</span>
                    <span className="font-semibold">{results.weightForce.toFixed(2)} N</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-base-content/70">Drag Force at Terminal Velocity:</span>
                    <span className="font-mono">{results.weightForce.toFixed(2)} N</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                 <h3 className="card-title text-base mb-2">Drag Force vs. Velocity</h3>
                <div className="h-72 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                         <AreaChart data={chartData} margin={{ top: 5, right: 30, left: 10, bottom: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis 
                                type="number"
                                dataKey="velocity"
                                name="Velocity"
                                unit=" m/s"
                                domain={['dataMin', 'dataMax']}
                                label={{ value: "Velocity (m/s)", position: 'insideBottom', offset: -10 }}
                            />
                            <YAxis 
                                name="Force"
                                unit=" N"
                                domain={['auto', `dataMax + ${results.weightForce * 0.1}`]}
                                label={{ value: "Force (N)", angle: -90, position: 'insideLeft' }}
                            />
                            <Tooltip formatter={(value: number) => [`${value.toFixed(2)} N`]} />
                            <Legend verticalAlign="top"/>
                            <ReferenceLine y={results.weightForce} label={{value: 'Weight', position: 'insideTopLeft'}} stroke="#82ca9d" strokeDasharray="4 4" />
                            <Area 
                                type="monotone" 
                                dataKey="dragForce"
                                name="Drag Force"
                                stroke="#8884d8"
                                fill="#8884d8"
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