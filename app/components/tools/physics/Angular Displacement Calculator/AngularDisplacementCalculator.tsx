"use client";

import { useState, useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

// Main Component for the Angular Displacement Calculator
export default function AngularDisplacementCalculator() {
  // --- State Management ---
  // Inputs
  const [initialVelocity, setInitialVelocity] = useState<number>(2); // in rad/s
  const [acceleration, setAcceleration] = useState<number>(1.5); // in rad/s^2
  const [time, setTime] = useState<number>(10); // in s

  // Outputs
  const [results, setResults] = useState({
    angularDisplacement: 0,
    finalVelocity: 0,
  });

  // Chart data state - stores the values used for calculation
  const [chartCalculationData, setChartCalculationData] = useState({
    initialVelocity: 2,
    acceleration: 1.5,
    time: 10,
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'displacement' | 'velocity'>('displacement');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateAngularDisplacement = () => {
    // Validate inputs
    if (time < 0) {
      setIsCalculated(false);
      return;
    }

    // Angular displacement formula: θ = ω_i*t + 0.5*α*t^2
    const displacement = (initialVelocity * time) + (0.5 * acceleration * Math.pow(time, 2));

    // Final angular velocity formula: ω_f = ω_i + α*t
    const finalVel = initialVelocity + (acceleration * time);

    setResults({
      angularDisplacement: displacement,
      finalVelocity: finalVel,
    });
    
    // Store the values used for calculation to prevent chart updates on input changes
    setChartCalculationData({
      initialVelocity: initialVelocity,
      acceleration: acceleration,
      time: time,
    });
    
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    
    const data = [];
    const points = 100;
    const timeInterval = chartCalculationData.time / points;

    for (let i = 0; i <= points; i++) {
        const t = i * timeInterval;
        // Displacement at time t: θ(t) = ω_i*t + 0.5*α*t^2
        const displacement = (chartCalculationData.initialVelocity * t) + (0.5 * chartCalculationData.acceleration * Math.pow(t, 2));
        // Velocity at time t: ω(t) = ω_i + α*t
        const velocity = chartCalculationData.initialVelocity + chartCalculationData.acceleration * t;
        
        data.push({
            time: parseFloat(t.toFixed(2)),
            displacement: parseFloat(displacement.toFixed(2)),
            velocity: parseFloat(velocity.toFixed(2)),
        });
    }
    return data;
  }, [isCalculated, chartCalculationData]);

  // Typed tooltip
  const AngularTooltip = ({
    active,
    payload,
    label
  }: {
    active?: boolean;
    payload?: Array<{value: number; name: string}>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      const value = payload[0].value ?? 0;
      const name = payload[0].name;
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Time: {label}s</p>
          <p className="text-sm">{name}: <span className="font-medium">{value.toFixed(3)} {name === 'velocity' ? 'rad/s' : 'rad'}</span></p>
        </div>
      );
    }
    return null;
  };

  // Consolidated input handler
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const numericValue = Number(value);
    
    if (name === 'initialVelocity') setInitialVelocity(numericValue);
    else if (name === 'acceleration') setAcceleration(numericValue);
    else if (name === 'time') setTime(numericValue);
  };

  // --- UI Helper Functions ---
  const clearAll = () => {
    setInitialVelocity(2);
    setAcceleration(1.5);
    setTime(10);
    setResults({ angularDisplacement: 0, finalVelocity: 0 });
    setChartCalculationData({
      initialVelocity: 2,
      acceleration: 1.5,
      time: 10,
    });
    setIsCalculated(false);
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Input Parameters</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Initial Angular Velocity (ω₀)</span></label>
              <div className="join w-full">
                <input 
                  type="number"
                  name="initialVelocity"
                  value={initialVelocity}
                  onChange={handleInputChange}
                  className="input input-bordered join-item w-full"
                  placeholder="e.g., 2"
                />
                <span className="join-item btn btn-ghost">rad/s</span>
              </div>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Angular Acceleration (α)</span></label>
              <div className="join w-full">
                <input 
                  type="number"
                  name="acceleration"
                  value={acceleration}
                  onChange={handleInputChange}
                  className="input input-bordered join-item w-full"
                  placeholder="e.g., 1.5"
                />
                <span className="join-item btn btn-ghost">rad/s²</span>
              </div>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Time (t)</span></label>
               <div className="join w-full">
                <input 
                  type="number"
                  name="time"
                  value={time}
                  onChange={handleInputChange}
                  className="input input-bordered join-item w-full"
                  placeholder="e.g., 10"
                />
                <span className="join-item btn btn-ghost">s</span>
              </div>
            </div>
            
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
                        <p>This calculator determines the angular displacement, which is the angle through which an object rotates about a fixed axis. [1, 3, 9] It is the rotational equivalent of linear displacement. [3, 5, 9]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Angular Displacement (θ):</strong> The change in angular position of a rotating body. [2, 6]</li>
                            <li><strong>Angular Velocity (ω):</strong> The rate of change of angular displacement. [4]</li>
                            <li><strong>Angular Acceleration (α):</strong> The rate of change of angular velocity. [4]</li>
                        </ul>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">θ = ω₀t + ½αt²</p>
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
              <button onClick={calculateAngularDisplacement} className="btn btn-primary w-full btn-lg">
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
                    <span className="text-base-content/70">Angular Displacement (θ):</span>
                    <span className="font-bold text-primary">{results.angularDisplacement.toFixed(3)} rad</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Final Angular Velocity (ωf):</span>
                    <span className="font-semibold">{results.finalVelocity.toFixed(3)} rad/s</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                 <div className="tabs tabs-boxed">
                    <a className={`tab ${activeChart === 'displacement' ? 'tab-active' : ''}`} onClick={() => setActiveChart('displacement')}>Displacement vs. Time</a> 
                    <a className={`tab ${activeChart === 'velocity' ? 'tab-active' : ''}`} onClick={() => setActiveChart('velocity')}>Velocity vs. Time</a>
                  </div>
                
                <div className="h-72 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={chartData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="time" label={{ value: 'Time (s)', position: 'insideBottom', offset: -5 }}/>
                            <YAxis label={{ value: activeChart === 'displacement' ? 'Displacement (rad)' : 'Velocity (rad/s)', angle: -90, position: 'insideLeft' }} />
                            <Tooltip content={<AngularTooltip />} />
                            {activeChart === 'displacement' && (
                                <Line type="monotone" dataKey="displacement" name="Displacement" stroke="#82ca9d" strokeWidth={2} dot={false} />
                            )}
                             {activeChart === 'velocity' && (
                                <Line type="monotone" dataKey="velocity" name="Velocity" stroke="#8884d8" strokeWidth={2} dot={false} />
                            )}
                        </LineChart>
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