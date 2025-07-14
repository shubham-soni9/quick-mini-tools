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

// Main Component for the Work and Power Calculator
export default function WorkAndPowerCalculator() {
  // --- State Management ---
  // Inputs
  const [force, setForce] = useState<number>(500); // in Newtons
  const [distance, setDistance] = useState<number>(20); // in meters
  const [angle, setAngle] = useState<number>(0); // in degrees
  const [time, setTime] = useState<number>(10); // in seconds

  // Outputs
  const [results, setResults] = useState({
    work: 0,
    power: 0,
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'power_vs_force' | 'power_vs_time'>('power_vs_force');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateWorkAndPower = () => {
    // Validate inputs
    if (force < 0 || distance < 0 || time <= 0) {
      setIsCalculated(false);
      return;
    }

    // Convert angle from degrees to radians for Math.cos()
    const angleInRadians = angle * (Math.PI / 180);

    // Work formula: W = F * d * cos(θ)
    const calculatedWork = force * distance * Math.cos(angleInRadians);
    
    // Power formula: P = W / t
    const calculatedPower = calculatedWork / time;

    setResults({
      work: calculatedWork,
      power: calculatedPower,
    });
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    
    const data = [];
    const points = 100;
    const angleInRadians = angle * (Math.PI / 180);

    if (activeChart === 'power_vs_force') {
      const maxForce = force * 1.5 > 0 ? force * 1.5 : 500;
      const interval = maxForce / points;
      for (let i = 0; i <= points; i++) {
        const f = i * interval;
        const workValue = f * distance * Math.cos(angleInRadians);
        const powerValue = workValue / time;
        data.push({ xValue: parseFloat(f.toFixed(2)), power: parseFloat(powerValue.toFixed(2)) });
      }
    } else { // activeChart === 'power_vs_time'
      const maxTime = time * 1.5 > 1 ? time * 1.5 : 20;
      const interval = maxTime / points;
      const workValue = force * distance * Math.cos(angleInRadians);
      for (let i = 1; i <= points; i++) { // Start i=1 to avoid division by zero
        const t = i * interval;
        const powerValue = workValue / t;
        data.push({ xValue: parseFloat(t.toFixed(2)), power: parseFloat(powerValue.toFixed(2)) });
      }
    }
    return data;
  }, [isCalculated, force, distance, angle, time, activeChart]);


  // --- UI Helper Functions ---
  const clearAll = () => {
    setForce(500);
    setDistance(20);
    setAngle(0);
    setTime(10);
    setResults({ work: 0, power: 0 });
    setIsCalculated(false);
  };
  
  const getChartDetails = () => {
      if(activeChart === 'power_vs_force') {
          return {
              xDataKey: 'xValue',
              xLabel: 'Force (N)',
              yLabel: 'Power (W)',
              name: 'Power vs. Force'
          }
      }
      return {
          xDataKey: 'xValue',
          xLabel: 'Time (s)',
          yLabel: 'Power (W)',
          name: 'Power vs. Time'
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
                <input type="number" value={force} onChange={(e) => setForce(Number(e.target.value))} className="input input-bordered join-item w-full" placeholder="e.g., 500"/>
                <span className="join-item btn btn-ghost mr-2">N</span>
              </div>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Distance (d)</span></label>
              <div className="join w-full">
                <input type="number" value={distance} onChange={(e) => setDistance(Number(e.target.value))} className="input input-bordered join-item w-full" placeholder="e.g., 20"/>
                <span className="join-item btn btn-ghost mr-2">m</span>
              </div>
            </div>
            
             <div className="form-control">
              <label className="label"><span className="label-text font-medium">Angle (θ)</span></label>
              <div className="join w-full">
                <input type="number" value={angle} onChange={(e) => setAngle(Number(e.target.value))} className="input input-bordered join-item w-full" placeholder="e.g., 0"/>
                <span className="join-item btn btn-ghost mr-2">degrees</span>
              </div>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Time (t)</span></label>
              <div className="join w-full">
                <input type="number" value={time} onChange={(e) => setTime(Number(e.target.value))} className="input input-bordered join-item w-full" placeholder="e.g., 10"/>
                <span className="join-item btn btn-ghost mr-2">s</span>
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
                        <p>This calculator determines the work done by a constant force and the power exerted. Work is the energy transferred when an object is moved over a distance, and power is the rate at which that work is done. [1, 2, 8]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Work (W):</strong> The product of the force component in the direction of motion and the distance moved. It's measured in Joules (J). [3, 4]</li>
                            <li><strong>Power (P):</strong> The work done divided by the time it took to do it. It measures the rate of energy transfer and its unit is the Watt (W). [5, 6, 7]</li>
                        </ul>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">W = Fd cos(θ)</p>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">P = W / t</p>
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
              <button onClick={calculateWorkAndPower} className="btn btn-primary w-full btn-lg">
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
                    <span className="text-base-content/70">Work Done:</span>
                    <span className="font-bold text-primary">{results.work.toLocaleString(undefined, { maximumFractionDigits: 2 })} J</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Power Exerted:</span>
                    <span className="font-bold text-secondary">{results.power.toLocaleString(undefined, { maximumFractionDigits: 2 })} W</span>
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
                    <a className={`tab ${activeChart === 'power_vs_force' ? 'tab-active' : ''}`} onClick={() => setActiveChart('power_vs_force')}>Power vs. Force</a> 
                    <a className={`tab ${activeChart === 'power_vs_time' ? 'tab-active' : ''}`} onClick={() => setActiveChart('power_vs_time')}>Power vs. Time</a>
                  </div>
                
                <div className="h-72 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                         <AreaChart data={chartData} margin={{ top: 5, right: 30, left: 10, bottom: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis 
                                type="number"
                                dataKey="xValue"
                                name={getChartDetails().xLabel.split(' ')[0]}
                                unit={getChartDetails().xLabel.match(/\(([^)]+)\)/)?.[1]}
                                domain={['dataMin', 'dataMax']}
                                label={{ value: getChartDetails().xLabel, position: 'insideBottom', offset: -10 }}/>
                            <YAxis 
                                name="Power"
                                unit="W"
                                tickFormatter={(value) => new Intl.NumberFormat('en-US', { notation: 'compact', compactDisplay: 'short' }).format(value)}
                                label={{ value: getChartDetails().yLabel, angle: -90, position: 'insideLeft' }}
                            />
                            <Tooltip formatter={(value: number, _name, _props) => [`${value.toLocaleString()} W`]} />
                            <Legend verticalAlign="top"/>
                            <Area 
                                type="monotone" 
                                dataKey="power"
                                name={getChartDetails().name}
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