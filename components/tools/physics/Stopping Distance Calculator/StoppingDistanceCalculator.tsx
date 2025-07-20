"use client";

import { useState, useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts';

// --- Type Definitions ---
type VelocityUnit = 'kph' | 'mph';
type RoadCondition = 'dry' | 'wet' | 'icy';

interface TooltipPayload {
  payload?: {
    reaction: number;
    braking: number;
  };
}

// --- Constants ---
const VELOCITY_CONVERSIONS = { kph: 1 / 3.6, mph: 0.44704 }; // to m/s
const DISTANCE_CONVERSIONS = { m: 1, ft: 3.28084 }; // from meters
const G_ACCELERATION = 9.807; // m/s²
const FRICTION_COEFFICIENTS: Record<RoadCondition, number> = {
  dry: 0.7,
  wet: 0.4,
  icy: 0.1,
};

// --- Main Component ---
export default function StoppingDistanceCalculator() {
  // --- State Management ---
  // Inputs
  const [velocity, setVelocity] = useState<number>(100);
  const [velocityUnit, setVelocityUnit] = useState<VelocityUnit>('kph');
  const [reactionTime, setReactionTime] = useState<number>(1.5);
  const [roadCondition, setRoadCondition] = useState<RoadCondition>('dry');
  const [outputUnit, setOutputUnit] = useState<'m' | 'ft'>('m');

  // Outputs
  const [results, setResults] = useState({
    reactionDistance: 0,
    brakingDistance: 0,
    totalDistance: 0,
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'breakdown' | 'velocity_impact'>('breakdown');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateStoppingDistance = () => {
    // 1. Convert velocity to SI units (m/s)
    const velocityInMps = velocity * VELOCITY_CONVERSIONS[velocityUnit];
    const friction = FRICTION_COEFFICIENTS[roadCondition];

    // Validate inputs
    if (velocity <= 0 || reactionTime < 0 || friction <= 0) {
      setIsCalculated(false);
      return;
    }

    // 2. Calculate Reaction Distance (d = v * t)
    const reactionDistM = velocityInMps * reactionTime;

    // 3. Calculate Braking Distance (d = v² / (2 * μ * g))
    const brakingDistM = Math.pow(velocityInMps, 2) / (2 * friction * G_ACCELERATION);

    // 4. Calculate Total Stopping Distance
    const totalDistM = reactionDistM + brakingDistM;

    setResults({
      reactionDistance: reactionDistM,
      brakingDistance: brakingDistM,
      totalDistance: totalDistM,
    });
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated) return { breakdown: [], velocityImpact: [] };

    const conversion = DISTANCE_CONVERSIONS[outputUnit];

    // Data for Breakdown Chart
    const breakdown = [
      {
        name: 'Total Distance',
        reaction: parseFloat((results.reactionDistance * conversion).toFixed(1)),
        braking: parseFloat((results.brakingDistance * conversion).toFixed(1)),
      },
    ];
    
    // Data for Velocity Impact Chart
    const velocityImpact = [];
    const points = 100;
    const velocityInMps = velocity * VELOCITY_CONVERSIONS[velocityUnit];
    const maxVelocity = velocityInMps * 1.5 > 10 ? velocityInMps * 1.5 : 45;
    const interval = maxVelocity / points;
    const friction = FRICTION_COEFFICIENTS[roadCondition];

    for (let i = 0; i <= points; i++) {
        const v = i * interval;
        const reactionD = v * reactionTime;
        const brakingD = Math.pow(v, 2) / (2 * friction * G_ACCELERATION);
        velocityImpact.push({ 
            velocity: parseFloat((v * (velocityUnit === 'kph' ? 3.6 : 2.23694)).toFixed(1)), // convert back to display unit with consistent precision
            distance: parseFloat(((reactionD + brakingD) * conversion).toFixed(1))
        });
    }

    return { breakdown, velocityImpact };
  }, [isCalculated, results, velocity, velocityUnit, roadCondition, reactionTime, outputUnit]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setVelocity(100); setVelocityUnit('kph');
    setReactionTime(1.5);
    setRoadCondition('dry');
    setOutputUnit('m');
    setResults({ reactionDistance: 0, brakingDistance: 0, totalDistance: 0 });
    setIsCalculated(false);
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/f5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Driving Parameters</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Initial Velocity</span></label>
              <div className="flex gap-2">
                <input type="number" value={velocity} onChange={(e) => setVelocity(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={velocityUnit} onChange={(e) => setVelocityUnit(e.target.value as VelocityUnit)} className="select select-bordered">
                  <option value="kph">km/h</option>
                  <option value="mph">mph</option>
                </select>
              </div>
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Driver Reaction Time</span></label>
              <div className="join w-full">
                <input type="number" value={reactionTime} onChange={(e) => setReactionTime(Number(e.target.value))} className="input input-bordered join-item w-full" />
                <span className="join-item btn btn-ghost mr-2">s</span>
              </div>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Road Condition</span></label>
              <select value={roadCondition} onChange={(e) => setRoadCondition(e.target.value as RoadCondition)} className="select select-bordered">
                <option value="dry">Dry (μ ≈ 0.7)</option>
                <option value="wet">Wet (μ ≈ 0.4)</option>
                <option value="icy">Icy (μ ≈ 0.1)</option>
              </select>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Result Units</span></label>
              <select value={outputUnit} onChange={(e) => setOutputUnit(e.target.value as 'm' | 'ft')} className="select select-bordered">
                  <option value="m">Meters</option>
                  <option value="ft">Feet</option>
              </select>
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
                        <p>The total stopping distance of a vehicle is the sum of two components: the distance traveled during the driver&apos;s reaction time, and the distance traveled while the brakes are applied. [1, 2]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Reaction Distance:</strong> The distance the vehicle travels from the moment a hazard is perceived until the brakes are actually applied. [3]</li>
                            <li><strong>Braking Distance:</strong> The distance the vehicle travels after the brakes have been applied until it comes to a complete stop. This distance is heavily influenced by speed and the coefficient of friction (μ) between the tires and the road surface. [4, 5]</li>
                        </ul>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">d<sub>total</sub> = (v × t) + v² / (2μg)</p>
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
              <button onClick={calculateStoppingDistance} className="btn btn-primary w-full btn-lg">
                 Calculate Stopping Distance
              </button>
              {!isCalculated && <p className="text-sm text-base-content/60 text-center mt-2">Enter parameters and click Calculate</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Stopping Distance Analysis</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Distance:</span>
                    <span className="font-bold text-primary">{(results.totalDistance * DISTANCE_CONVERSIONS[outputUnit]).toFixed(1)} {outputUnit}</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Reaction Distance:</span>
                    <span className="font-semibold">{(results.reactionDistance * DISTANCE_CONVERSIONS[outputUnit]).toFixed(1)} {outputUnit}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Braking Distance:</span>
                    <span className="font-semibold">{(results.brakingDistance * DISTANCE_CONVERSIONS[outputUnit]).toFixed(1)} {outputUnit}</span>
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
                    <a className={`tab ${activeChart === 'breakdown' ? 'tab-active' : ''}`} onClick={() => setActiveChart('breakdown')}>Distance Breakdown</a> 
                    <a className={`tab ${activeChart === 'velocity_impact' ? 'tab-active' : ''}`} onClick={() => setActiveChart('velocity_impact')}>Impact of Speed</a>
                  </div>
                
                <div className="h-72 mt-4">
                    {activeChart === 'breakdown' ? (
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartData.breakdown} layout="vertical" stackOffset="expand" margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                               <CartesianGrid strokeDasharray="3 3" />
                               <XAxis type="number" hide={true} />
                               <YAxis type="category" dataKey="name" hide={true} />
                               <Tooltip formatter={(value:number, _name: string, props: TooltipPayload) => [`${value} ${outputUnit} (${props?.payload ? Math.round((value / (props.payload.reaction + props.payload.braking)) * 100) : 0}%)`]}/>
                               <Legend verticalAlign="top"/>
                               <Bar dataKey="reaction" name="Reaction Distance" stackId="a" fill="#8884d8" />
                               <Bar dataKey="braking" name="Braking Distance" stackId="a" fill="#82ca9d" />
                            </BarChart>
                        </ResponsiveContainer>
                    ) : (
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData.velocityImpact} margin={{ top: 5, right: 30, left: 10, bottom: 20 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis type="number" dataKey="velocity" name="Velocity" domain={['dataMin', 'dataMax']} label={{ value: `Velocity (${velocityUnit})`, position: 'insideBottom', offset: -10 }}/>
                                <YAxis name="Distance" label={{ value: `Distance (${outputUnit})`, angle: -90, position: 'insideLeft' }}/>
                                <Tooltip formatter={(value: number) => [`${value} ${outputUnit}`, 'Total Distance']} />
                                <Legend verticalAlign="top"/>
                                <Area type="monotone" dataKey="distance" name="Total Stopping Distance" stroke="#ff7300" fill="#ff7300" fillOpacity={0.3}/>
                            </AreaChart>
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