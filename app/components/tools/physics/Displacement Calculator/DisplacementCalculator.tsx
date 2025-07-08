"use client";

import { useState } from 'react';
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
} from 'recharts';

// --- Type Definitions ---
interface MotionState {
  initialVelocity: number; // u
  acceleration: number;    // a
  time: number;            // t
  finalVelocity: number;   // v (calculated)
  displacement: number;    // s (calculated)
  averageVelocity: number; // (u+v)/2 (calculated)
}

interface MotionDataPoint {
  time: number;
  velocity: number;
  displacement: number;
}

interface Units {
  distance: 'm' | 'km' | 'ft';
  time: 's' | 'min' | 'hr';
}

// --- Main Calculator Component ---
export default function DisplacementCalculator() {
  // --- State Management ---
  const [motionState, setMotionState] = useState<MotionState>({
    initialVelocity: 0,
    acceleration: 9.8,
    time: 10,
    finalVelocity: 0,
    displacement: 0,
    averageVelocity: 0,
  });

  const [units, setUnits] = useState<Units>({
    distance: 'm',
    time: 's',
  });

  const [timeSeriesData, setTimeSeriesData] = useState<MotionDataPoint[]>([]);
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'displacement' | 'velocity'>('displacement');
  const [displayedRows, setDisplayedRows] = useState(10);

  // --- Core Calculation Logic ---
  const calculateMotion = () => {
    const { initialVelocity, acceleration, time } = motionState;

    // SUVAT Equations:
    // 1. v = u + at
    const finalVelocity = initialVelocity + acceleration * time;
    // 2. s = ut + ½at²
    const displacement = (initialVelocity * time) + 0.5 * acceleration * Math.pow(time, 2);
    // Derived value
    const averageVelocity = (initialVelocity + finalVelocity) / 2;

    // Generate time-series data for charts and table
    const dataPoints: MotionDataPoint[] = [];
    const steps = Math.min(100, time); // Generate max 101 data points for smoothness
    const timeIncrement = time / steps;

    for (let i = 0; i <= steps; i++) {
      const t = i * timeIncrement;
      const velocityAtT = initialVelocity + acceleration * t;
      const displacementAtT = (initialVelocity * t) + 0.5 * acceleration * Math.pow(t, 2);
      
      dataPoints.push({
        time: parseFloat(t.toFixed(2)),
        velocity: parseFloat(velocityAtT.toFixed(2)),
        displacement: parseFloat(displacementAtT.toFixed(2)),
      });
    }

    // Update state with results
    setMotionState(prev => ({
      ...prev,
      finalVelocity: parseFloat(finalVelocity.toFixed(2)),
      displacement: parseFloat(displacement.toFixed(2)),
      averageVelocity: parseFloat(averageVelocity.toFixed(2)),
    }));
    
    setTimeSeriesData(dataPoints);
    setIsCalculated(true);
    setDisplayedRows(10); // Reset table view
  };

  // --- UI Action Handlers ---
  const handleClear = () => {
    setMotionState({
      initialVelocity: 0,
      acceleration: 0,
      time: 0,
      finalVelocity: 0,
      displacement: 0,
      averageVelocity: 0,
    });
    setTimeSeriesData([]);
    setIsCalculated(false);
  };
  
  // --- Custom Chart Tooltips for better UX ---
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="p-3 bg-base-100/90 backdrop-blur-sm shadow-lg rounded-lg border border-base-300">
          <p className="font-bold text-base-content">{`Time: ${label} ${units.time}`}</p>
          <p className="text-info">{`Displacement: ${data.displacement} ${units.distance}`}</p>
          <p className="text-success">{`Velocity: ${data.velocity} ${units.distance}/${units.time}`}</p>
        </div>
      );
    }
    return null;
  };
  
  // --- JSX Rendering ---
  return (
    <div className="w-full space-y-4">
      {/* Main Layout: Inputs on Left, Results on Right (on desktop) */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* --- Input Section (Left) --- */}
        <div className="card bg-base-100 shadow-md w-full lg:w-1/3 h-fit">
          <div className="card-body space-y-4">
            <h2 className="card-title text-xl">Input Variables</h2>
            
            {/* Initial Velocity */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Initial Velocity (u)</span>
              </label>
              <label className="input-group">
                <input
                  type="number"
                  placeholder="e.g., 0"
                  className="input input-bordered w-full"
                  value={motionState.initialVelocity}
                  onChange={(e) => setMotionState({ ...motionState, initialVelocity: Number(e.target.value) })}
                />
                <span className='bg-base-200'>{`${units.distance}/${units.time}`}</span>
              </label>
              <p className="text-xs text-base-content/60 mt-1">The starting speed of the object.</p>
            </div>

            {/* Acceleration */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Acceleration (a)</span>
              </label>
              <label className="input-group">
                <input
                  type="number"
                  placeholder="e.g., 9.8"
                  className="input input-bordered w-full"
                  value={motionState.acceleration}
                  onChange={(e) => setMotionState({ ...motionState, acceleration: Number(e.target.value) })}
                />
                <span className='bg-base-200'>{`${units.distance}/${units.time}²`}</span>
              </label>
              <p className="text-xs text-base-content/60 mt-1">Rate of change in velocity. Use negative for deceleration.</p>
            </div>
            
            {/* Time */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Time (t)</span>
              </label>
              <label className="input-group">
                 <input
                  type="number"
                  placeholder="e.g., 10"
                  className="input input-bordered w-full"
                  value={motionState.time}
                  min="0"
                  onChange={(e) => setMotionState({ ...motionState, time: Math.max(0, Number(e.target.value)) })}
                />
                <span className='bg-base-200'>{units.time}</span>
              </label>
              <p className="text-xs text-base-content/60 mt-1">The duration of the motion.</p>
            </div>
            
            <div className="divider text-sm">Units</div>

            {/* Unit Selection */}
            <div className="flex gap-4">
               <div className="form-control w-1/2">
                  <label className="label"><span className="label-text">Distance</span></label>
                  <select 
                    className="select select-bordered"
                    value={units.distance}
                    onChange={(e) => setUnits({...units, distance: e.target.value as Units['distance']})}
                  >
                    <option value="m">Meters (m)</option>
                    <option value="km">Kilometers (km)</option>
                    <option value="ft">Feet (ft)</option>
                  </select>
               </div>
               <div className="form-control w-1/2">
                  <label className="label"><span className="label-text">Time</span></label>
                  <select 
                    className="select select-bordered"
                    value={units.time}
                    onChange={(e) => setUnits({...units, time: e.target.value as Units['time']})}
                  >
                    <option value="s">Seconds (s)</option>
                    <option value="min">Minutes (min)</option>
                    <option value="hr">Hours (hr)</option>
                  </select>
               </div>
            </div>

          </div>
        </div>

        {/* --- Results Section (Right) --- */}
        <div className="w-full lg:w-2/3 space-y-4">
          
          {/* Action Buttons */}
          <div className="card bg-base-100 shadow-md">
            <div className="card-body flex-row justify-between items-center p-4">
              <p className="text-sm text-base-content/70">Ready to see the motion?</p>
              <div className="card-actions">
                <button onClick={handleClear} className="btn btn-ghost">Clear</button>
                <button 
                  onClick={calculateMotion} 
                  className="btn btn-primary btn-wide"
                  disabled={motionState.time <= 0}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clipRule="evenodd" /></svg>
                  Calculate
                </button>
              </div>
            </div>
          </div>
          
          {/* Conditional Rendering for Results */}
          {!isCalculated ? (
            <div className="card bg-base-100 shadow-md">
              <div className="card-body text-center items-center justify-center h-64">
                <p className="text-lg font-semibold text-base-content/70">Your results will appear here.</p>
                <p className="text-base-content/50">Enter your values and click "Calculate".</p>
              </div>
            </div>
          ) : (
            <>
              {/* Summary Card */}
              <div className="card bg-base-100 shadow-md">
                <div className="card-body">
                  <h3 className="card-title">Summary of Motion</h3>
                  <div className="space-y-3 mt-2">
                    <div className="flex justify-between items-baseline">
                      <span className="text-base-content/70">Total Displacement (s)</span>
                      <span className="font-bold text-2xl text-primary">
                        {motionState.displacement.toLocaleString()} <span className="text-lg font-medium">{units.distance}</span>
                      </span>
                    </div>
                    <div className="flex justify-between items-baseline">
                      <span className="text-base-content/70">Final Velocity (v)</span>
                      <span className="font-semibold text-xl text-success">
                        {motionState.finalVelocity.toLocaleString()} <span className="text-base font-normal">{`${units.distance}/${units.time}`}</span>
                      </span>
                    </div>
                     <div className="flex justify-between items-baseline">
                      <span className="text-base-content/70">Average Velocity</span>
                      <span className="font-semibold text-lg text-info">
                        {motionState.averageVelocity.toLocaleString()} <span className="text-base font-normal">{`${units.distance}/${units.time}`}</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Charts Card */}
              <div className="card bg-base-100 shadow-md">
                <div className="card-body">
                   <div className="flex justify-between items-center mb-4">
                    <h3 className="card-title">Visual Analysis</h3>
                    <div className="tabs tabs-boxed">
                      <a className={`tab ${activeChart === 'displacement' ? 'tab-active' : ''}`} onClick={() => setActiveChart('displacement')}>Displacement</a> 
                      <a className={`tab ${activeChart === 'velocity' ? 'tab-active' : ''}`} onClick={() => setActiveChart('velocity')}>Velocity</a> 
                    </div>
                   </div>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      {activeChart === 'displacement' ? (
                        <AreaChart data={timeSeriesData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="time" unit={` ${units.time}`} />
                          <YAxis unit={` ${units.distance}`} />
                          <Tooltip content={<CustomTooltip />} />
                          <Legend />
                          <Area type="monotone" dataKey="displacement" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} name={`Displacement (${units.distance})`} />
                        </AreaChart>
                      ) : (
                        <LineChart data={timeSeriesData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="time" unit={` ${units.time}`} />
                          <YAxis unit={` ${units.distance}/${units.time}`} domain={['auto', 'auto']} />
                          <Tooltip content={<CustomTooltip />} />
                          <Legend />
                          <Line type="monotone" dataKey="velocity" stroke="#16a34a" strokeWidth={2} dot={false} name={`Velocity (${units.distance}/${units.time})`} />
                        </LineChart>
                      )}
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* --- Data Table Section --- */}
      {isCalculated && timeSeriesData.length > 0 && (
        <div className="card bg-base-100 shadow-md">
          <div className="card-body">
            <h3 className="card-title">Motion Data Over Time</h3>
            <div className="overflow-x-auto mt-2">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Time ({units.time})</th>
                    <th>Velocity ({`${units.distance}/${units.time}`})</th>
                    <th>Displacement ({units.distance})</th>
                  </tr>
                </thead>
                <tbody>
                  {timeSeriesData.slice(0, displayedRows).map((row) => (
                    <tr key={row.time}>
                      <td className="font-mono">{row.time}</td>
                      <td className="font-mono text-success">{row.velocity}</td>
                      <td className="font-mono text-info">{row.displacement}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {timeSeriesData.length > displayedRows && (
               <div className="mt-4 text-center">
                 <button 
                  onClick={() => setDisplayedRows(prev => prev + 10)} 
                  className="btn btn-ghost btn-sm"
                 >
                  Show More Rows
                 </button>
               </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}