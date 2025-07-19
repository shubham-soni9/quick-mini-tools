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

// Main Component for the Angular Acceleration Calculator
export default function AngularAccelerationCalculator() {
  // --- State Management ---
  // Inputs
  const [initialVelocity, setInitialVelocity] = useState<number>(0); // in rad/s
  const [finalVelocity, setFinalVelocity] = useState<number>(10); // in rad/s
  const [time, setTime] = useState<number>(5); // in s

  // Outputs
  const [results, setResults] = useState({
    angularAcceleration: 0,
    angularDisplacement: 0,
  });

  // Chart data state - stores the values used for calculation
  const [chartCalculationData, setChartCalculationData] = useState({
    initialVelocity: 0,
    time: 5,
    angularAcceleration: 0,
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'velocity' | 'displacement'>('velocity');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateAngularAcceleration = () => {
    // Validate inputs
    if (time <= 0) {
      setIsCalculated(false);
      return;
    }

    // Angular acceleration formula: α = (ω_f - ω_i) / t
    const acceleration = (finalVelocity - initialVelocity) / time;

    // Angular displacement formula: θ = ω_i*t + 0.5*α*t^2
    const displacement = (initialVelocity * time) + (0.5 * acceleration * Math.pow(time, 2));

    setResults({
      angularAcceleration: acceleration,
      angularDisplacement: displacement,
    });
    
    // Store the values used for calculation to prevent chart updates on input changes
    setChartCalculationData({
      initialVelocity: initialVelocity,
      time: time,
      angularAcceleration: acceleration,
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
        // Velocity at time t: ω(t) = ω_i + α*t
        const velocity = chartCalculationData.initialVelocity + chartCalculationData.angularAcceleration * t;
        // Displacement at time t: θ(t) = ω_i*t + 0.5*α*t^2
        const displacement = (chartCalculationData.initialVelocity * t) + (0.5 * chartCalculationData.angularAcceleration * Math.pow(t, 2));
        
        data.push({
            time: parseFloat(t.toFixed(2)),
            velocity: parseFloat(velocity.toFixed(2)),
            displacement: parseFloat(displacement.toFixed(2)),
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
    else if (name === 'finalVelocity') setFinalVelocity(numericValue);
    else if (name === 'time') setTime(numericValue);
  };

  // --- UI Helper Functions ---
  const clearAll = () => {
    setInitialVelocity(0);
    setFinalVelocity(10);
    setTime(5);
    setResults({ angularAcceleration: 0, angularDisplacement: 0 });
    setChartCalculationData({
      initialVelocity: 0,
      time: 5,
      angularAcceleration: 0,
    });
    setIsCalculated(false);
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Input Parameters</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Initial Angular Velocity (rad/s)</span></label>
              <input 
                type="number"
                name="initialVelocity"
                value={initialVelocity}
                onChange={handleInputChange}
                className="input input-bordered w-full"
              />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Final Angular Velocity (rad/s)</span></label>
              <input 
                type="number"
                name="finalVelocity"
                value={finalVelocity}
                onChange={handleInputChange}
                className="input input-bordered w-full"
              />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Time (s)</span></label>
              <input 
                type="number"
                name="time"
                value={time}
                onChange={handleInputChange}
                className="input input-bordered w-full"
              />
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
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    About this Tool
                </button>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>The Angular Acceleration Calculator determines the rate of change of angular velocity over time. [1, 2, 4, 5] It's a key concept in understanding how the speed of a rotating object changes. [5]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Angular Acceleration (α):</strong> The rate at which angular velocity changes. [2, 3, 4, 5]</li>
                            <li><strong>Angular Displacement (θ):</strong> The angle through which an object rotates. [7, 8, 9, 10]</li>
                        </ul>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">α = (ω_f - ω_i) / t</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">θ = ω_i*t + 0.5*α*t²</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Charts */}
        <div className="flex-1 space-y-4">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateAngularAcceleration} className="btn btn-primary w-full btn-lg">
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
                    <span className="text-base-content/70">Angular Acceleration:</span>
                    <span className="font-bold text-primary">{results.angularAcceleration.toFixed(3)} rad/s²</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Angular Displacement:</span>
                    <span className="font-semibold">{results.angularDisplacement.toFixed(3)} rad</span>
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
                    <a className={`tab ${activeChart === 'velocity' ? 'tab-active' : ''}`} onClick={() => setActiveChart('velocity')}>Velocity over Time</a> 
                    <a className={`tab ${activeChart === 'displacement' ? 'tab-active' : ''}`} onClick={() => setActiveChart('displacement')}>Displacement over Time</a>
                  </div>
                
                <div className="h-72 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={chartData} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="time" unit="s" />
                            <YAxis />
                            <Tooltip content={<AngularTooltip />} />
                            {activeChart === 'velocity' && (
                                <Line type="monotone" dataKey="velocity" name="Velocity" stroke="#8884d8" strokeWidth={2} dot={false} />
                            )}
                            {activeChart === 'displacement' && (
                                <Line type="monotone" dataKey="displacement" name="Displacement" stroke="#82ca9d" strokeWidth={2} dot={false} />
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