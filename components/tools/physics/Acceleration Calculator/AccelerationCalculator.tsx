"use client";

import { useState, useMemo } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

// --- Type Definitions ---
type CalculationMode = 'velocity' | 'distance' | 'force';

type AccelerationCalculatorProps = {
  initialVelocity?: number;
  initialTime?: number;
};

// --- Main Component ---
export default function AccelerationCalculator({ 
  initialVelocity = 0, 
  initialTime = 10 
}: AccelerationCalculatorProps) {
  // --- State Management ---
  // Inputs
  const [mode, setMode] = useState<CalculationMode>('velocity');
  const [initialVelocityState, setInitialVelocity] = useState<number>(initialVelocity);
  const [finalVelocity, setFinalVelocity] = useState<number>(20);
  const [time, setTime] = useState<number>(initialTime || 10);
  const [distance, setDistance] = useState<number>(100);
  const [force, setForce] = useState<number>(50);
  const [mass, setMass] = useState<number>(5);

  // Outputs
  const [results, setResults] = useState({
    acceleration: 0,
    initialVelocityForChart: 0,
    timeForChart: 10,
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string>('');

  // --- Calculation Logic ---
  const calculateAcceleration = () => {
    let calculatedAcceleration = 0;
    let v_i = 0;
    let t = 10;

    // Clear any previous error messages
    setErrorMessage('');

    try {
      switch (mode) {
        case 'velocity':
          if (time <= 0) { 
            setErrorMessage('Time must be greater than 0');
            setIsCalculated(false); 
            return; 
          }
          calculatedAcceleration = (finalVelocity - initialVelocityState) / time;
          v_i = initialVelocityState;
          t = time;
          break;
        case 'distance':
          if (distance < 0 || time <= 0) { 
            if (distance < 0) setErrorMessage('Distance cannot be negative');
            else setErrorMessage('Time must be greater than 0');
            setIsCalculated(false); 
            return; 
          }
          // Formula a = 2d / t^2 assumes starting from rest (vi = 0)
          calculatedAcceleration = (2 * distance) / Math.pow(time, 2);
          v_i = 0;
          t = time;
          break;
        case 'force':
          if (mass <= 0 || force < 0) { 
            if (mass <= 0) setErrorMessage('Mass must be greater than 0');
            else setErrorMessage('Force cannot be negative');
            setIsCalculated(false); 
            return; 
          }
          // Newton's Second Law: F = ma
          calculatedAcceleration = force / mass;
          v_i = 0; // Assume starting from rest for visualization
          t = 10; // Use a default time for visualization
          break;
        default:
          setErrorMessage('Invalid calculation mode');
          setIsCalculated(false);
          return;
      }

      setResults({
        acceleration: calculatedAcceleration,
        initialVelocityForChart: v_i,
        timeForChart: t,
      });
      setIsCalculated(true);
    } catch (error) {
      console.error('Error in calculation:', error);
      setErrorMessage('An error occurred during calculation');
      setIsCalculated(false);
    }
  };

  // --- Data for Chart (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    
    const data = [];
    const points = 100;
    const interval = results.timeForChart / points;

    for (let i = 0; i <= points; i++) {
        const t = i * interval;
        // Velocity at time t: v(t) = v_i + a*t
        const velocityValue = results.initialVelocityForChart + results.acceleration * t;
        data.push({ 
            time: parseFloat(t.toFixed(2)), 
            velocity: parseFloat(velocityValue.toFixed(2)) 
        });
    }
    return data;
  }, [isCalculated, results]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setInitialVelocity(0);
    setFinalVelocity(20);
    setTime(10);
    setDistance(100);
    setForce(50);
    setMass(5);
    setResults({ acceleration: 0, initialVelocityForChart: 0, timeForChart: 10 });
    setIsCalculated(false);
    setErrorMessage('');
  };

  const renderInputs = () => {
    switch(mode) {
      case 'velocity':
        return (
          <>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Initial Velocity (vᵢ)</span></label>
              <div className="join w-full"><input type="number" name="initialVelocity" value={initialVelocityState} onChange={handleInputChange} className="input input-bordered join-item w-full" /><span className="join-item btn btn-ghost mr-2">m/s</span></div>
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Final Velocity (v<sub>f</sub>)</span></label>
              <div className="join w-full"><input type="number" name="finalVelocity" value={finalVelocity} onChange={handleInputChange} className="input input-bordered join-item w-full" /><span className="join-item btn btn-ghost mr-2">m/s</span></div>
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Time (t)</span></label>
              <div className="join w-full"><input type="number" name="time" value={time} onChange={handleInputChange} className="input input-bordered join-item w-full" /><span className="join-item btn btn-ghost mr-2">s</span></div>
            </div>
          </>
        );
      case 'distance':
        return (
          <>
            <p className="text-sm text-base-content/70 -mt-2 mb-2">Calculates average acceleration from rest.</p>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Distance (d)</span></label>
              <div className="join w-full"><input type="number" name="distance" value={distance} onChange={handleInputChange} className="input input-bordered join-item w-full" /><span className="join-item btn btn-ghost mr-2">m</span></div>
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Time (t)</span></label>
              <div className="join w-full"><input type="number" name="time" value={time} onChange={handleInputChange} className="input input-bordered join-item w-full" /><span className="join-item btn btn-ghost mr-2">s</span></div>
            </div>
          </>
        );
      case 'force':
        return (
          <>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Force (F)</span></label>
              <div className="join w-full"><input type="number" name="force" value={force} onChange={handleInputChange} className="input input-bordered join-item w-full" /><span className="join-item btn btn-ghost mr-2">N</span></div>
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Mass (m)</span></label>
              <div className="join w-full"><input type="number" name="mass" value={mass} onChange={handleInputChange} className="input input-bordered join-item w-full" /><span className="join-item btn btn-ghost mr-2">kg</span></div>
            </div>
          </>
        );
      default: return null;
    }
  }

  // Typed tooltip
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
      const velocity = payload[0].value ?? 0;
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Time: {label}s</p>
          <p className="text-sm">Velocity: <span className="font-medium">{velocity.toFixed(2)} m/s</span></p>
        </div>
      );
    }
    return null;
  };

  // Consolidated input handler
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    switch(name) {
      case 'mode':
        setMode(value as CalculationMode);
        break;
      case 'initialVelocity':
      case 'finalVelocity':
      case 'time':
      case 'distance':
      case 'force':
      case 'mass':
        const numericValue = Number(value);
        if (name === 'initialVelocity') setInitialVelocity(numericValue);
        else if (name === 'finalVelocity') setFinalVelocity(numericValue);
        else if (name === 'time') setTime(numericValue);
        else if (name === 'distance') setDistance(numericValue);
        else if (name === 'force') setForce(numericValue);
        else if (name === 'mass') setMass(numericValue);
        break;
    }
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Calculation Method</h2>
            
             <div className="tabs tabs-boxed">
                <select
                  name="mode"
                  value={mode}
                  onChange={handleInputChange}
                  className="select select-bordered w-full"
                >
                  <option value="velocity">Velocity Change</option>
                  <option value="distance">Distance & Time</option>
                  <option value="force">Force & Mass</option>
                </select>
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
                        <p>Acceleration is the rate at which velocity changes with time. [1] An object is accelerating if it is changing its velocity, which can mean speeding up, slowing down (deceleration), or changing direction. [1, 2]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Velocity Change:</strong> The most direct definition of average acceleration. [3]</li>
                            <li><strong>Newton's Second Law:</strong> An object's acceleration is directly proportional to the net force acting on it and inversely proportional to its mass. [4, 5]</li>
                            <li><strong>From Rest:</strong> For an object starting from rest, its constant acceleration can be found if the distance and time are known. [6]</li>
                        </ul>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">a = (v<sub>f</sub> - vᵢ) / t</p>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">a = F / m</p>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">a = 2d / t²</p>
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
              <button onClick={calculateAcceleration} className="btn btn-primary w-full btn-lg">
                 Calculate Acceleration
              </button>
              {!isCalculated && !errorMessage && <p className="text-sm text-base-content/60 text-center mt-2">Enter parameters and click Calculate</p>}
              {errorMessage && (
                <div className="alert alert-error mt-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  <span>{errorMessage}</span>
                </div>
              )}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Result</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-2xl">
                    <span className="text-base-content/70">Acceleration (a):</span>
                    <span className="font-bold text-primary">{results.acceleration.toLocaleString(undefined, { maximumFractionDigits: 4 })} m/s²</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                 <h3 className="card-title text-base mb-2">Velocity vs. Time</h3>
                <div className="h-72 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                         <AreaChart data={chartData} margin={{ top: 5, right: 30, left: 10, bottom: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis 
                                type="number"
                                dataKey="time"
                                name="Time"
                                unit="s"
                                domain={['dataMin', 'dataMax']}
                                label={{ value: 'Time (s)', position: 'insideBottom', offset: -10 }}/>
                            <YAxis 
                                name="Velocity"
                                unit=" m/s"
                                domain={['auto', 'auto']}
                                tickFormatter={(value) => new Intl.NumberFormat('en-US', { notation: 'compact', compactDisplay: 'short' }).format(value)}
                                label={{ value: 'Velocity (m/s)', angle: -90, position: 'insideLeft' }}
                            />
                            <Tooltip content={<VelocityTooltip />} />
                            <Area 
                                type="monotone" 
                                dataKey="velocity"
                                name="Velocity over Time"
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