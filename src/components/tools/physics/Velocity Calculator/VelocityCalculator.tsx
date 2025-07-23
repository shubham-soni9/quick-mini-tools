"use client";

import { useState, useMemo } from 'react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from 'recharts';

// --- Type Definitions ---
type DistanceUnit = 'm' | 'km' | 'mi' | 'ft';
type TimeUnit = 's' | 'min' | 'hr';

// --- Conversion Factors to SI units ---
const DISTANCE_CONVERSIONS = {
  m: 1,
  km: 1000,
  mi: 1609.34,
  ft: 0.3048,
};
const TIME_CONVERSIONS = {
  s: 1,
  min: 60,
  hr: 3600,
};
const VELOCITY_CONVERSIONS_FROM_MPS = {
  kph: 3.6,
  mph: 2.23694,
};

// --- Main Component ---
export default function VelocityCalculator() {
  // --- State Management ---
  // Inputs
  const [distance, setDistance] = useState<number>(100);
  const [distanceUnit, setDistanceUnit] = useState<DistanceUnit>('m');
  const [time, setTime] = useState<number>(10);
  const [timeUnit, setTimeUnit] = useState<TimeUnit>('s');

  // Outputs
  const [results, setResults] = useState({
    mps: 0,
    kph: 0,
    mph: 0,
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'distance_vs_time' | 'speed_comparison'>('distance_vs_time');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateVelocity = () => {
    // 1. Convert inputs to SI units (m and s)
    const distanceInM = distance * DISTANCE_CONVERSIONS[distanceUnit];
    const timeInS = time * TIME_CONVERSIONS[timeUnit];

    // Validate inputs
    if (distance < 0 || time <= 0) {
      setIsCalculated(false);
      return;
    }

    // 2. Calculate velocity in m/s
    const velocityInMps = timeInS > 0 ? distanceInM / timeInS : 0;
    
    // 3. Convert to other units
    const velocityInKph = velocityInMps * VELOCITY_CONVERSIONS_FROM_MPS.kph;
    const velocityInMph = velocityInMps * VELOCITY_CONVERSIONS_FROM_MPS.mph;

    setResults({
      mps: velocityInMps,
      kph: velocityInKph,
      mph: velocityInMph,
    });
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated) return { distanceTime: [], speedComparison: [] };
    
    // Data for Distance vs. Time chart
    const distanceTime = [];
    const points = 100;
    const timeInS = time * TIME_CONVERSIONS[timeUnit];
    const interval = timeInS / points;
    for (let i = 0; i <= points; i++) {
        const t = i * interval;
        const d = results.mps * t;
        distanceTime.push({ time: t, distance: d });
    }
    
    // Data for Speed Comparison chart
    const speedComparison = [
      { name: 'Your Calculation', speed: results.mps },
      { name: 'Human Walking', speed: 1.4 },
      { name: 'Olympic Sprinter', speed: 10.4 },
      { name: 'Cheetah', speed: 29 },
      { name: 'Highway Car', speed: 29.1 }, // ~105 kph
      { name: 'Sound in Air', speed: 343 },
    ].sort((a,b) => a.speed - b.speed);

    return { distanceTime, speedComparison };
  }, [isCalculated, results, time, timeUnit]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setDistance(100); setDistanceUnit('m');
    setTime(10); setTimeUnit('s');
    setResults({ mps: 0, kph: 0, mph: 0 });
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
              <label className="label"><span className="label-text font-medium">Distance Traveled (d)</span></label>
              <div className="flex gap-2">
                <input type="number" value={distance} onChange={(e) => setDistance(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={distanceUnit} onChange={(e) => setDistanceUnit(e.target.value as DistanceUnit)} className="select select-bordered">
                  <option value="m">meters</option><option value="km">kilometers</option><option value="mi">miles</option><option value="ft">feet</option>
                </select>
              </div>
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Time Taken (t)</span></label>
              <div className="flex gap-2">
                <input type="number" value={time} onChange={(e) => setTime(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={timeUnit} onChange={(e) => setTimeUnit(e.target.value as TimeUnit)} className="select select-bordered">
                  <option value="s">seconds</option><option value="min">minutes</option><option value="hr">hours</option>
                </select>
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
                        <p>Velocity is a measure of how quickly an object is moving. [1] Specifically, it is a vector quantity, meaning it has both a magnitude (speed) and a direction. [2] This calculator determines the average velocity assuming constant speed over a given distance.</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Average Velocity:</strong> The total displacement divided by the total time taken. [3]</li>
                            <li><strong>Units:</strong> The SI unit for velocity is meters per second (m/s). [4] Other common units include kilometers per hour (km/h) and miles per hour (mph).</li>
                        </ul>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">v = d / t</p>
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
              <button onClick={calculateVelocity} className="btn btn-primary w-full btn-lg">
                 Calculate Velocity
              </button>
              {!isCalculated && <p className="text-sm text-base-content/60 text-center mt-2">Enter parameters and click Calculate</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculated Velocity</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Meters/second:</span>
                    <span className="font-bold text-primary">{results.mps.toFixed(3)} m/s</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Kilometers/hour:</span>
                    <span className="font-semibold">{results.kph.toFixed(2)} km/h</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Miles/hour:</span>
                    <span className="font-semibold">{results.mph.toFixed(2)} mph</span>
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
                    <a className={`tab ${activeChart === 'distance_vs_time' ? 'tab-active' : ''}`} onClick={() => setActiveChart('distance_vs_time')}>Distance vs. Time</a> 
                    <a className={`tab ${activeChart === 'speed_comparison' ? 'tab-active' : ''}`} onClick={() => setActiveChart('speed_comparison')}>Speed Comparison</a>
                  </div>
                
                <div className="h-72 mt-4">
                    {activeChart === 'distance_vs_time' ? (
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData.distanceTime} margin={{ top: 5, right: 30, left: 10, bottom: 20 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis type="number" dataKey="time" name="Time" domain={['dataMin', 'dataMax']} label={{ value: "Time (s)", position: 'insideBottom', offset: -10 }}/>
                                <YAxis name="Distance" unit=" m" label={{ value: "Distance (m)", angle: -90, position: 'insideLeft' }}/>
                                <Tooltip formatter={(value: number) => [`${value.toFixed(2)} m`]} />
                                <Legend verticalAlign="top"/>
                                <Area type="monotone" dataKey="distance" name="Distance Traveled" stroke="#8884d8" fill="#8884d8" fillOpacity={0.3}/>
                            </AreaChart>
                        </ResponsiveContainer>
                    ) : (
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartData.speedComparison} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                               <CartesianGrid strokeDasharray="3 3" />
                               <XAxis type="number" unit=" m/s" scale="log" domain={[0.1, 'dataMax']} tickFormatter={(tick) => tick.toFixed(1)} />
                               <YAxis type="category" dataKey="name" width={100}/>
                               <Tooltip formatter={(value:number) => [`${value.toFixed(2)} m/s`]}/>
                               <Legend verticalAlign="top"/>
                               <Bar dataKey="speed" name="Speed (m/s) - Log Scale">
                                   {chartData.speedComparison.map((entry, index) => (
                                       <Cell key={`cell-${index}`} fill={entry.name === 'Your Calculation' ? '#82ca9d' : '#ffc658'} />
                                   ))}
                               </Bar>
                            </BarChart>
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