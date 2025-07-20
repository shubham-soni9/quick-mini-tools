"use client";

import { useState, useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

// Main Component for the Centripetal Force Calculator
type CentripetalForceCalculatorProps = {
  initialMass?: number;
  initialVelocity?: number;
};

export default function CentripetalForceCalculator({ 
  initialMass = 10, 
  initialVelocity = 5 
}: CentripetalForceCalculatorProps) {
  // --- State Management ---
  // Inputs
  const [mass, setMass] = useState<number>(initialMass); // in kg
  const [velocity, setVelocity] = useState<number>(initialVelocity); // in m/s
  const [radius, setRadius] = useState<number>(8); // in m

  // Outputs
  const [results, setResults] = useState({
    centripetalForce: 0,
    centripetalAcceleration: 0,
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'force_vs_vel' | 'force_vs_rad'>('force_vs_vel');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateCentripetalForce = () => {
    // Validate inputs
    if (mass <= 0 || radius <= 0) {
      setIsCalculated(false);
      return;
    }

    // Centripetal acceleration formula: a_c = v^2 / r
    const acceleration = Math.pow(velocity, 2) / radius;

    // Centripetal force formula: F_c = m * a_c or F_c = (m * v^2) / r
    const force = mass * acceleration;

    setResults({
      centripetalForce: force,
      centripetalAcceleration: acceleration,
    });
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    
    const data = [];
    const points = 100;

    if (activeChart === 'force_vs_vel') {
      const maxVelocity = velocity * 2;
      const interval = maxVelocity / points;
      for (let i = 0; i <= points; i++) {
        const v = i * interval;
        const force = (mass * Math.pow(v, 2)) / radius;
        data.push({ x: parseFloat(v.toFixed(2)), y: parseFloat(force.toFixed(2)) });
      }
    } else { // activeChart === 'force_vs_rad'
      const maxRadius = radius * 2;
      const interval = maxRadius / points;
      for (let i = 1; i <= points; i++) { // Start i at 1 to avoid division by zero
        const r = i * interval;
        const force = (mass * Math.pow(velocity, 2)) / r;
        data.push({ x: parseFloat(r.toFixed(2)), y: parseFloat(force.toFixed(2)) });
      }
    }
    return data;
  }, [isCalculated, mass, velocity, radius, activeChart]);


  // --- UI Helper Functions ---
  const clearAll = () => {
    setMass(initialMass);
    setVelocity(initialVelocity);
    setRadius(8);
    setResults({ centripetalForce: 0, centripetalAcceleration: 0 });
    setIsCalculated(false);
  };

  const getChartLabels = () => {
      if (activeChart === 'force_vs_vel') {
          return { x: "Velocity (m/s)", y: "Force (N)", name: "Force vs. Velocity" };
      }
      return { x: "Radius (m)", y: "Force (N)", name: "Force vs. Radius" };
  }

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Input Parameters</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Mass (m)</span></label>
              <div className="join w-full">
                <input type="number" value={mass} onChange={(e) => setMass(Number(e.target.value))} className="input input-bordered join-item w-full" placeholder="e.g., 10"/>
                <span className="join-item btn btn-ghost mr-2">kg</span>
              </div>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Tangential Velocity (v)</span></label>
              <div className="join w-full">
                <input type="number" value={velocity} onChange={(e) => setVelocity(Number(e.target.value))} className="input input-bordered join-item w-full" placeholder="e.g., 5"/>
                <span className="join-item btn btn-ghost mr-2">m/s</span>
              </div>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Radius of Path (r)</span></label>
               <div className="join w-full">
                <input type="number" value={radius} onChange={(e) => setRadius(Number(e.target.value))} className="input input-bordered join-item w-full" placeholder="e.g., 8"/>
                <span className="join-item btn btn-ghost mr-2">m</span>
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
                        <p>Centripetal force is the net force that acts on an object to keep it moving along a curved path. [1, 2, 8] This force is always directed toward the center of the path's curvature. [1, 9, 10]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Centripetal Force (Fc):</strong> The "center-seeking" force required for circular motion. [4, 10] It's what you feel, for instance, when a car turns a corner. [2, 9]</li>
                            <li><strong>Centripetal Acceleration (ac):</strong> The acceleration produced by the centripetal force, which results from the constant change in the velocity's direction. [3, 5, 6, 7]</li>
                        </ul>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Fc = mv²/r</p>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">ac = v²/r</p>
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
              <button onClick={calculateCentripetalForce} className="btn btn-primary w-full btn-lg">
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
                    <span className="text-base-content/70">Centripetal Force (Fc):</span>
                    <span className="font-bold text-primary">{results.centripetalForce.toFixed(3)} N</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Centripetal Acceleration (ac):</span>
                    <span className="font-semibold">{results.centripetalAcceleration.toFixed(3)} m/s²</span>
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
                    <a className={`tab ${activeChart === 'force_vs_vel' ? 'tab-active' : ''}`} onClick={() => setActiveChart('force_vs_vel')}>Force vs. Velocity</a> 
                    <a className={`tab ${activeChart === 'force_vs_rad' ? 'tab-active' : ''}`} onClick={() => setActiveChart('force_vs_rad')}>Force vs. Radius</a>
                  </div>
                
                <div className="h-72 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={chartData} margin={{ top: 5, right: 30, left: 10, bottom: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis 
                                type="number" 
                                dataKey="x" 
                                name={getChartLabels().x} 
                                label={{ value: getChartLabels().x, position: 'insideBottom', offset: -10 }} 
                                domain={['dataMin', 'dataMax']}
                            />
                            <YAxis 
                                name={getChartLabels().y}
                                label={{ value: getChartLabels().y, angle: -90, position: 'insideLeft' }}
                            />
                            <Tooltip formatter={(value, name) => [`${value} ${name === 'x' ? getChartLabels().x.split(' ')[1] : getChartLabels().y.split(' ')[1]}`, getChartLabels().x.split(' ')[0]]} />
                            <Legend verticalAlign="top"/>
                            <Line type="monotone" dataKey="y" name={getChartLabels().name} stroke="#8884d8" strokeWidth={2} dot={false} />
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