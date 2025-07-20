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
} from 'recharts';

// Main Component for the Work Calculator
export default function WorkCalculator() {
  // --- State Management ---
  // Inputs
  const [force, setForce] = useState<number>(100); // in Newtons
  const [distance, setDistance] = useState<number>(10); // in meters
  const [angle, setAngle] = useState<number>(0); // in degrees

  // Outputs
  const [results, setResults] = useState({
    work: 0,
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'work_vs_dist' | 'work_vs_angle'>('work_vs_dist');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateWork = () => {
    // Validate inputs
    if (force < 0 || distance < 0) {
      setIsCalculated(false);
      return;
    }

    // Convert angle from degrees to radians for Math.cos()
    const angleInRadians = angle * (Math.PI / 180);

    // Work formula: W = F * d * cos(θ)
    const calculatedWork = force * distance * Math.cos(angleInRadians);

    setResults({
      work: calculatedWork,
    });
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    
    const data = [];
    const points = 100;

    if (activeChart === 'work_vs_dist') {
      const maxDistance = distance * 1.5 > 0 ? distance * 1.5 : 20;
      const interval = maxDistance / points;
      const angleInRadians = angle * (Math.PI / 180);

      for (let i = 0; i <= points; i++) {
        const d = i * interval;
        const workValue = force * d * Math.cos(angleInRadians);
        data.push({ xValue: parseFloat(d.toFixed(2)), work: parseFloat(workValue.toFixed(2)) });
      }
    } else { // activeChart === 'work_vs_angle'
      const maxAngle = 360;
      const interval = maxAngle / points;
      for (let i = 0; i <= points; i++) {
        const a = i * interval;
        const angleInRadians = a * (Math.PI / 180);
        const workValue = force * distance * Math.cos(angleInRadians);
        data.push({ xValue: parseFloat(a.toFixed(2)), work: parseFloat(workValue.toFixed(2)) });
      }
    }
    return data;
  }, [isCalculated, force, distance, angle, activeChart]);


  // --- UI Helper Functions ---
  const clearAll = () => {
    setForce(100);
    setDistance(10);
    setAngle(0);
    setResults({ work: 0 });
    setIsCalculated(false);
  };
  
  const getChartDetails = () => {
      if(activeChart === 'work_vs_dist') {
          return {
              xDataKey: 'xValue',
              xLabel: 'Distance (m)',
              yLabel: 'Work (J)',
              name: 'Work vs. Distance'
          }
      }
      return {
          xDataKey: 'xValue',
          xLabel: 'Angle (°)',
          yLabel: 'Work (J)',
          name: 'Work vs. Angle'
      }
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
              <label className="label"><span className="label-text font-medium">Force (F)</span></label>
              <div className="join w-full">
                <input type="number" value={force} onChange={(e) => setForce(Number(e.target.value))} className="input input-bordered join-item w-full" placeholder="e.g., 100"/>
                <span className="join-item btn btn-ghost mr-2">N</span>
              </div>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Distance (d)</span></label>
              <div className="join w-full">
                <input type="number" value={distance} onChange={(e) => setDistance(Number(e.target.value))} className="input input-bordered join-item w-full" placeholder="e.g., 10"/>
                <span className="join-item btn btn-ghost mr-2">m</span>
              </div>
            </div>
            
             <div className="form-control">
              <label className="label"><span className="label-text font-medium">Angle (θ)</span></label>
              <div className="join w-full">
                <input type="number" value={angle} onChange={(e) => setAngle(Number(e.target.value))} className="input input-bordered join-item w-full" placeholder="e.g., 0"/>
                <span className="join-item btn btn-ghost mr-2">degrees</span>
              </div>
              <label className="label">
                <span className="label-text-alt">Angle between force and displacement direction.</span>
              </label>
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
                        <p>In physics, work is the energy transferred to or from an object by applying a force along a displacement. [1, 2] It is measured in Joules (J). [3]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Force Component:</strong> Only the component of the force that is in the same direction as the displacement does work on the object. [1, 5]</li>
                            <li><strong>Positive and Negative Work:</strong> Work is positive if the force has a component in the direction of displacement (0° to 90°), and negative if it's in the opposite direction (90° to 180°). [4] No work is done if the force is perpendicular (at 90°) to the displacement. [4]</li>
                        </ul>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">W = Fd cos(θ)</p>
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
              <button onClick={calculateWork} className="btn btn-primary w-full btn-lg">
                 Calculate
              </button>
              {!isCalculated && <p className="text-sm text-base-content/60 text-center mt-2">Enter parameters and click Calculate</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Result</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-2xl">
                    <span className="text-base-content/70">Work Done:</span>
                    <span className="font-bold text-primary">{results.work.toLocaleString(undefined, { maximumFractionDigits: 3 })} J</span>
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
                    <a className={`tab ${activeChart === 'work_vs_dist' ? 'tab-active' : ''}`} onClick={() => setActiveChart('work_vs_dist')}>Work vs. Distance</a> 
                    <a className={`tab ${activeChart === 'work_vs_angle' ? 'tab-active' : ''}`} onClick={() => setActiveChart('work_vs_angle')}>Work vs. Angle</a>
                  </div>
                
                <div className="h-72 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                         <AreaChart data={chartData} margin={{ top: 5, right: 30, left: 10, bottom: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis 
                                type="number"
                                dataKey="xValue"
                                name={getChartDetails().xLabel.split(' ')[0]}
                                unit={getChartDetails().xLabel.match(/\(([^)]+)\)/)?.[1] || getChartDetails().xLabel.match(/\(([^)]+)\)/)?.[0]}
                                domain={['dataMin', 'dataMax']}
                                label={{ value: getChartDetails().xLabel, position: 'insideBottom', offset: -10 }}/>
                            <YAxis 
                                name="Work"
                                unit="J"
                                tickFormatter={(value) => new Intl.NumberFormat('en-US', { notation: 'compact', compactDisplay: 'short' }).format(value)}
                                label={{ value: getChartDetails().yLabel, angle: -90, position: 'insideLeft' }}
                            />
                            <Tooltip formatter={(value: number, name, props) => [`${value.toLocaleString()} J`, `at ${props.payload.xValue.toLocaleString()} ${getChartDetails().xLabel.match(/\(([^)]+)\)/)?.[1] || ''}`]} />
                            <Legend verticalAlign="top"/>
                            <Area 
                                type="monotone" 
                                dataKey="work"
                                name={getChartDetails().name}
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