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
type VelocityUnit = 'mps' | 'kph' | 'mph';
type RadiusUnit = 'm' | 'ft';

// --- Conversion Factors to SI units ---
const VELOCITY_CONVERSIONS = {
  mps: 1, // meters per second
  kph: 1 / 3.6, // kilometers per hour to m/s
  mph: 0.44704, // miles per hour to m/s
};
const RADIUS_CONVERSIONS = {
  m: 1,
  ft: 0.3048,
};

// --- Main Component ---
export default function AngleOfBankingCalculator() {
  // --- State Management ---
  // Inputs
  const [velocity, setVelocity] = useState<number>(25);
  const [velocityUnit, setVelocityUnit] = useState<VelocityUnit>('mps');
  const [radius, setRadius] = useState<number>(200);
  const [radiusUnit, setRadiusUnit] = useState<RadiusUnit>('m');
  const [gravity, setGravity] = useState<number>(9.807);

  // Outputs
  const [results, setResults] = useState({
    bankingAngleDegrees: 0,
    centripetalAcceleration: 0,
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'angle_vs_vel' | 'angle_vs_rad'>('angle_vs_vel');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateAngle = () => {
    // 1. Convert inputs to SI units (m/s and m)
    const velocityInMps = velocity * VELOCITY_CONVERSIONS[velocityUnit];
    const radiusInM = radius * RADIUS_CONVERSIONS[radiusUnit];

    // Validate inputs
    if (velocity < 0 || radius <= 0 || gravity <= 0) {
      setIsCalculated(false);
      return;
    }

    // 2. Calculate tan(θ) = v² / (g * r)
    const tanTheta = Math.pow(velocityInMps, 2) / (gravity * radiusInM);

    // 3. Calculate angle in radians, then convert to degrees
    const angleInRadians = Math.atan(tanTheta);
    const angleInDegrees = angleInRadians * (180 / Math.PI);

    // 4. Calculate centripetal acceleration for context
    const centripetalAccel = Math.pow(velocityInMps, 2) / radiusInM;

    setResults({
      bankingAngleDegrees: angleInDegrees,
      centripetalAcceleration: centripetalAccel,
    });
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    
    const data = [];
    const points = 100;
    const velocityInMps = velocity * VELOCITY_CONVERSIONS[velocityUnit];
    const radiusInM = radius * RADIUS_CONVERSIONS[radiusUnit];

    if (activeChart === 'angle_vs_vel') {
      const maxVelocity = velocityInMps * 1.5 > 1 ? velocityInMps * 1.5 : 30;
      const interval = maxVelocity / points;
      for (let i = 0; i <= points; i++) {
        const v = i * interval;
        const angle = Math.atan(Math.pow(v, 2) / (gravity * radiusInM)) * (180 / Math.PI);
        data.push({ xValue: parseFloat(v.toFixed(2)), angle: parseFloat(angle.toFixed(2)) });
      }
    } else { // activeChart === 'angle_vs_rad'
      const maxRadius = radiusInM * 1.5 > 1 ? radiusInM * 1.5 : 300;
      const interval = maxRadius / points;
      for (let i = 1; i <= points; i++) {
        const r = i * interval;
        const angle = Math.atan(Math.pow(velocityInMps, 2) / (gravity * r)) * (180 / Math.PI);
        data.push({ xValue: parseFloat(r.toFixed(2)), angle: parseFloat(angle.toFixed(2)) });
      }
    }
    return data;
  }, [isCalculated, velocity, velocityUnit, radius, radiusUnit, gravity, activeChart]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setVelocity(25);
    setVelocityUnit('mps');
    setRadius(200);
    setRadiusUnit('m');
    setGravity(9.807);
    setResults({ bankingAngleDegrees: 0, centripetalAcceleration: 0 });
    setIsCalculated(false);
  };
  
  const getChartDetails = () => {
    if(activeChart === 'angle_vs_vel') {
      return { xLabel: 'Velocity (m/s)', yLabel: 'Angle (°)', name: 'Angle vs. Velocity' };
    }
    return { xLabel: 'Radius (m)', yLabel: 'Angle (°)', name: 'Angle vs. Radius' };
  };

  // Typed tooltip
  const AngleTooltip = ({
    active,
    payload,
    label
  }: {
    active?: boolean;
    payload?: Array<{value: number}>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-3 shadow-md rounded-md border border-gray-200 bg-base-100">
          <p className="font-semibold">{`${getChartDetails().xLabel.split(' ')[0]}: ${label} ${getChartDetails().xLabel.split(' ')[1] || ''}`}</p>
          <p className="text-sm text-info">
            {`Angle: ${payload[0].value.toFixed(2)}°`}
          </p>
        </div>
      );
    }
    return null;
  };

  // Consolidated input handler
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const numericValue = Number(value);
    
    if (name === 'velocity') setVelocity(numericValue);
    else if (name === 'radius') setRadius(numericValue);
    else if (name === 'gravity') setGravity(numericValue);
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Curve Parameters</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Design Velocity (v)</span></label>
              <div className="flex gap-2">
                <input 
                  type="number" 
                  value={velocity} 
                  onChange={handleInputChange}
                  name="velocity"
                  className="input input-bordered flex-1" 
                />
                <select value={velocityUnit} onChange={(e) => setVelocityUnit(e.target.value as VelocityUnit)} className="select select-bordered">
                  <option value="mps">m/s</option>
                  <option value="kph">km/h</option>
                  <option value="mph">mph</option>
                </select>
              </div>
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Radius of Curve (r)</span></label>
              <div className="flex gap-2">
                <input 
                  type="number" 
                  value={radius} 
                  onChange={handleInputChange}
                  name="radius"
                  className="input input-bordered flex-1" 
                />
                <select value={radiusUnit} onChange={(e) => setRadiusUnit(e.target.value as RadiusUnit)} className="select select-bordered">
                  <option value="m">meters</option>
                  <option value="ft">feet</option>
                </select>
              </div>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Gravitational Acceleration (g)</span></label>
              <div className="join w-full">
                <input 
                  type="number" 
                  value={gravity} 
                  onChange={handleInputChange}
                  name="gravity"
                  className="input input-bordered join-item w-full" 
                />
                <span className="join-item btn btn-ghost mr-2">m/s²</span>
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
                        <p>The angle of banking is the angle at which a road or racetrack is inclined from the horizontal. [1, 2] Its purpose is to provide the necessary centripetal force for a vehicle to safely navigate a turn without relying on the friction between the tires and the road. [2, 3]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Ideal Angle:</strong> The ideal, or "no-friction," banking angle depends on the vehicle's speed and the curve's radius. [4]</li>
                            <li><strong>Centripetal Force:</strong> On a banked turn, the horizontal component of the normal force supplies the centripetal force needed to keep the vehicle moving in a circle. [5]</li>
                        </ul>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">tan(θ) = v² / (g × r)</p>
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
              <button onClick={calculateAngle} className="btn btn-primary w-full btn-lg">
                 Calculate Angle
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
                    <span className="text-base-content/70">Ideal Banking Angle (θ):</span>
                    <span className="font-bold text-primary">{results.bankingAngleDegrees.toFixed(3)}°</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Centripetal Acceleration:</span>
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
                    <a className={`tab ${activeChart === 'angle_vs_vel' ? 'tab-active' : ''}`} onClick={() => setActiveChart('angle_vs_vel')}>Angle vs. Velocity</a> 
                    <a className={`tab ${activeChart === 'angle_vs_rad' ? 'tab-active' : ''}`} onClick={() => setActiveChart('angle_vs_rad')}>Angle vs. Radius</a>
                  </div>
                
                <div className="h-72 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                         <AreaChart data={chartData} margin={{ top: 5, right: 30, left: 10, bottom: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis 
                                type="number"
                                dataKey="xValue"
                                name={getChartDetails().xLabel.split(' ')[0]}
                                label={{ value: getChartDetails().xLabel, position: 'insideBottom', offset: -10 }}
                                domain={['dataMin', 'dataMax']}
                            />
                            <YAxis 
                                name="Angle"
                                unit="°"
                                label={{ value: getChartDetails().yLabel, angle: -90, position: 'insideLeft' }}
                            />
                            <Tooltip content={<AngleTooltip />} />
                            <Area 
                                type="monotone" 
                                dataKey="angle"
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