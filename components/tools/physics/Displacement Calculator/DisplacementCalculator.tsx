"use client";

import { useState } from 'react';
import { Area, AreaChart, CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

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

type DisplacementCalculatorProps = {
  initialVelocity?: number;
  initialTime?: number;
};

export default function DisplacementCalculator({ 
  initialVelocity = 10, 
  initialTime = 5 
}: DisplacementCalculatorProps): React.JSX.Element {
  // --- State Management ---
  const [motionState, setMotionState] = useState<MotionState>({
    initialVelocity: initialVelocity,
    acceleration: 9.8,
    time: initialTime,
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
  const [copied, setCopied] = useState<'summary' | 'table' | null>(null);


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

  const copyToClipboard = (content: string, type: 'summary' | 'table') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  const downloadCSV = () => {
    const headers = `Time (${units.time}),Velocity (${units.distance}/${units.time}),Displacement (${units.distance})\n`;
    const csvContent = headers + timeSeriesData.map(point => 
      `${point.time},${point.velocity},${point.displacement}`
    ).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `motion_data_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };
  
  // --- Custom Chart Tooltips for better UX ---
  const CustomTooltip = ({ active, payload, label }: {
    active?: boolean;
    payload?: Array<{ value: number; name?: string; payload?: MotionDataPoint }>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{`Time: ${label} ${units.time}`}</p>
          <p className="text-sm">
            {`Displacement: ${data?.displacement || 0} ${units.distance}`}
          </p>
          <p className="text-sm">
            {`Velocity: ${data?.velocity || 0} ${units.distance}/${units.time}`}
          </p>
        </div>
      );
    }
    return null;
  };
  
  // --- JSX Rendering ---
  return (
    <div className="space-y-3">
      {/* Main Layout: Inputs on Left, Results on Right (on desktop) */}
      <div className="flex flex-col lg:flex-row gap-2">

        {/* --- Input Section (Left) --- */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            <h2 className="card-title text-xl">Input Variables</h2>
            
            {/* Initial Velocity */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Initial Velocity (u)</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <div className="join w-full">
                <input
                  type="number"
                  placeholder="Enter initial velocity"
                  className="input input-bordered join-item w-full"
                  value={motionState.initialVelocity}
                  onChange={(e) => setMotionState({ ...motionState, initialVelocity: Number(e.target.value) })}
                  step="0.1"
                />
                <span className='bg-base-200 px-3 flex items-center'>{`${units.distance}/${units.time}`}</span>
              </div>
              <div className="mt-2 text-sm text-base-content/50">
                The starting speed of the object
              </div>
            </div>

            {/* Acceleration */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Acceleration (a)</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <div className="join w-full">
                <input
                  type="number"
                  placeholder="Enter acceleration"
                  className="input input-bordered join-item w-full"
                  value={motionState.acceleration}
                  onChange={(e) => setMotionState({ ...motionState, acceleration: Number(e.target.value) })}
                  step="0.1"
                />
                <span className='bg-base-200 px-3 flex items-center'>{`${units.distance}/${units.time}²`}</span>
              </div>
              <div className="mt-2 text-sm text-base-content/50">
                Rate of change in velocity. Use negative for deceleration
              </div>
            </div>
            
            {/* Time */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Time (t)</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <div className="join w-full">
                <input
                  type="number"
                  placeholder="Enter time duration"
                  className="input input-bordered join-item w-full"
                  value={motionState.time}
                  min="0"
                  step="0.1"
                  onChange={(e) => setMotionState({ ...motionState, time: Math.max(0, Number(e.target.value)) })}
                />
                <span className='bg-base-200 px-3 flex items-center'>{units.time}</span>
              </div>
              <div className="mt-2 text-sm text-base-content/50">
                The duration of the motion
              </div>
            </div>
            
            <div className="divider text-sm">Units</div>

            {/* Unit Selection */}
            <div className="flex gap-4">
               <div className="form-control w-1/2">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Distance</span>
                  </label>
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
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Time</span>
                  </label>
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

            {/* Action buttons */}
            <div className="flex justify-end gap-2 pt-4">
              <button 
                onClick={() => copyToClipboard(
                  `Initial Velocity: ${motionState.initialVelocity} ${units.distance}/${units.time}\nAcceleration: ${motionState.acceleration} ${units.distance}/${units.time}²\nTime: ${motionState.time} ${units.time}`,
                  'summary'
                )}
                disabled={!isCalculated}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>{copied === 'summary' ? 'Copied!' : 'Copy Summary'}</span>
              </button>
              <button 
                onClick={handleClear}
                className="btn btn-outline btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                <span className="hidden sm:inline">Clear</span>
              </button>
            </div>
          </div>
        </div>

        {/* --- Results Section (Right) --- */}
        <div className="space-y-3">
          
          {/* Action Buttons */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button 
                onClick={calculateMotion} 
                className="btn btn-primary w-full btn-lg"
                disabled={motionState.time <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Motion
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter motion parameters and click Calculate to see results
                </p>
              )}
            </div>
          </div>
          
          {/* Conditional Rendering for Results */}
          {!isCalculated ? (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body text-center items-center justify-center h-64">
                <p className="text-lg font-semibold text-base-content/70">Your results will appear here.</p>
                <p className="text-base-content/50">Enter your values and click "Calculate".</p>
              </div>
            </div>
          ) : (
            <>
              {/* Summary Card */}
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Summary of Motion</h3>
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
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                   <div className="flex justify-between items-center mb-4">
                    <h3 className="card-title text-base">Visual Analysis</h3>
                    <div className="flex gap-1">
                      <button
                        onClick={() => setActiveChart('displacement')}
                        className={`btn btn-xs ${activeChart === 'displacement' ? 'btn-primary' : 'btn-ghost'}`}
                      >
                        Displacement
                      </button>
                      <button
                        onClick={() => setActiveChart('velocity')}
                        className={`btn btn-xs ${activeChart === 'velocity' ? 'btn-primary' : 'btn-ghost'}`}
                      >
                        Velocity
                      </button>
                    </div>
                   </div>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      {activeChart === 'displacement' ? (
                        <AreaChart data={timeSeriesData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="time" unit={` ${units.time}`} />
                          <YAxis unit={` ${units.distance}`} />
                          <Tooltip content={<CustomTooltip />} />
                          <Legend />
                          <Area type="monotone" dataKey="displacement" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} name={`Displacement (${units.distance})`} />
                        </AreaChart>
                      ) : (
                        <LineChart data={timeSeriesData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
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

              {/* Quick Actions - Only show when calculated */}
              {isCalculated && timeSeriesData.length > 0 && (
                <div className="card bg-base-100 shadow-xs">
                  <div className="card-body">
                    <h3 className="card-title text-base">Quick Actions</h3>
                    <div className="space-y-2">
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={downloadCSV}
                          disabled={timeSeriesData.length === 0}
                          className="btn btn-outline btn-sm"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          Download CSV
                        </button>
                        <button
                          onClick={() => copyToClipboard(
                            timeSeriesData.map(point => 
                              `Time: ${point.time}${units.time}, Velocity: ${point.velocity}${units.distance}/${units.time}, Displacement: ${point.displacement}${units.distance}`
                            ).join('\n'),
                            'table'
                          )}
                          disabled={timeSeriesData.length === 0}
                          className="btn btn-outline btn-sm"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                          {copied === 'table' ? 'Copied!' : 'Copy Data'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* --- Data Table Section --- */}
      {isCalculated && timeSeriesData.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Motion Data Over Time</h3>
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