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

// --- Constants ---
const G_ACCELERATION = 9.807; // m/s²

// --- Main Component ---
export default function TimeOfFlightCalculator() {
  // --- State Management ---
  // Inputs
  const [initialVelocity, setInitialVelocity] = useState<number>(50); // m/s
  const [launchAngle, setLaunchAngle] = useState<number>(45); // degrees
  const [initialHeight, setInitialHeight] = useState<number>(0); // m

  // Outputs
  const [results, setResults] = useState({
    timeOfFlight: 0,
    maxHeight: 0,
    range: 0,
  });
  
  // Chart Data
  const [chartData, setChartData] = useState<Array<{distance: number; altitude: number;}>>([]);

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateFlight = () => {
    // Validate inputs
    if (initialVelocity < 0 || launchAngle < 0 || launchAngle > 90 || initialHeight < 0) {
      setIsCalculated(false);
      return;
    }

    const angleInRadians = launchAngle * (Math.PI / 180);
    const v_x = initialVelocity * Math.cos(angleInRadians);
    const v_y_initial = initialVelocity * Math.sin(angleInRadians);

    // Time to reach peak height from initial height
    // Using v_y = v_y0 - gt => 0 = v_y0 - gt => t = v_y0 / g
    const timeToPeak = v_y_initial / G_ACCELERATION;
    
    // Max height reached above launch point
    const heightAboveLaunch = v_y_initial * timeToPeak - 0.5 * G_ACCELERATION * timeToPeak**2;
    const peakHeight = initialHeight + heightAboveLaunch;
    
    // Time to fall from peak height
    // Using y = y0 + v0t + 0.5at^2 => 0 = peak_height + 0*t - 0.5gt^2 => t = sqrt(2*peak_height/g)
    const timeFromPeakToGround = Math.sqrt((2 * peakHeight) / G_ACCELERATION);
    
    const totalTime = timeToPeak + timeFromPeakToGround;
    const totalRange = v_x * totalTime;

    setResults({
      timeOfFlight: totalTime,
      maxHeight: peakHeight,
      range: totalRange,
    });

    // Generate Chart Data
    const simulationData = [];
    const points = 200;
    const timeInterval = totalTime / points;
    for (let i = 0; i <= points; i++) {
        const t = i * timeInterval;
        const x = v_x * t;
        const y = initialHeight + v_y_initial * t - 0.5 * G_ACCELERATION * t**2;
        simulationData.push({ distance: x, altitude: Math.max(0, y) });
    }
    setChartData(simulationData);

    setIsCalculated(true);
  };

  // --- UI Helper Functions ---
  const clearAll = () => {
    setInitialVelocity(50);
    setLaunchAngle(45);
    setInitialHeight(0);
    setResults({ timeOfFlight: 0, maxHeight: 0, range: 0 });
    setChartData([]);
    setIsCalculated(false);
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/f5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Launch Parameters</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Initial Velocity (v₀)</span></label>
              <div className="join w-full"><input type="number" value={initialVelocity} onChange={(e) => setInitialVelocity(Number(e.target.value))} className="input input-bordered join-item w-full" /><span className="join-item btn btn-ghost mr-2">m/s</span></div>
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Launch Angle (θ)</span></label>
              <div className="join w-full"><input type="number" value={launchAngle} onChange={(e) => setLaunchAngle(Number(e.target.value))} className="input input-bordered join-item w-full" /><span className="join-item btn btn-ghost mr-2">degrees</span></div>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Initial Height (y₀)</span></label>
              <div className="join w-full"><input type="number" value={initialHeight} onChange={(e) => setInitialHeight(Number(e.target.value))} className="input input-bordered join-item w-full" /><span className="join-item btn btn-ghost mr-2">m</span></div>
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
                        <p>This calculator determines the flight characteristics of a projectile, an object upon which the only force acting is gravity. [1] The total time the projectile remains in the air is known as the time of flight. [2]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Decomposition of Motion:</strong> The motion is analyzed by splitting the initial velocity into horizontal (v<sub>x</sub>) and vertical (v<sub>y</sub>) components. The horizontal velocity is constant, while the vertical velocity is affected by gravity. [3, 4]</li>
                            <li><strong>Maximum Height:</strong> The peak of the trajectory is reached when the vertical velocity becomes zero. [5]</li>
                            <li><strong>Symmetry:</strong> For a projectile that lands at the same height it was launched from, the time to reach the peak is half the total flight time. [6]</li>
                        </ul>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">t = (v₀sin(θ) + √( (v₀sin(θ))² + 2gy₀ )) / g</p>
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
              <button onClick={calculateFlight} className="btn btn-primary w-full btn-lg">
                 Calculate Flight
              </button>
              {!isCalculated && <p className="text-sm text-base-content/60 text-center mt-2">Enter parameters and click Calculate</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Flight Analysis</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Time of Flight:</span>
                    <span className="font-bold text-primary">{results.timeOfFlight.toFixed(2)} s</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Maximum Height:</span>
                    <span className="font-semibold">{results.maxHeight.toFixed(2)} m</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Range (Horizontal Distance):</span>
                    <span className="font-semibold">{results.range.toFixed(2)} m</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {isCalculated && chartData.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                 <h3 className="card-title text-base mb-2">Projectile Trajectory</h3>
                <div className="h-72 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                         <AreaChart data={chartData} margin={{ top: 5, right: 30, left: 10, bottom: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis 
                                type="number"
                                dataKey="distance"
                                name="Distance"
                                unit="m"
                                domain={['dataMin', 'dataMax']}
                                label={{ value: "Distance (m)", position: 'insideBottom', offset: -10 }}
                            />
                            <YAxis 
                                name="Altitude"
                                unit="m"
                                domain={[0, 'dataMax + 10']}
                                label={{ value: "Altitude (m)", angle: -90, position: 'insideLeft' }}
                            />
                            <Tooltip formatter={(value: number) => [`${value.toFixed(2)} m`]} />
                            <Area 
                                type="monotone" 
                                dataKey="altitude"
                                name="Trajectory"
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