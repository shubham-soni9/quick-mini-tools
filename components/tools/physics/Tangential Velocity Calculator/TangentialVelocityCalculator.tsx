"use client";

import { useState, useMemo, useCallback } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

// Main Component for the Tangential Velocity Calculator
export default function TangentialVelocityCalculator() {
  // --- State Management ---
  // Inputs
  const [radius, setRadius] = useState<number>(0.5);
  const [radiusUnit, setRadiusUnit] = useState<'m' | 'cm' | 'ft' | 'in'>('m');
  const [rotationalSpeed, setRotationalSpeed] = useState<number>(10);
  const [speedUnit, setSpeedUnit] = useState<'rad_s' | 'rpm' | 'rps' | 'deg_s'>('rad_s');
  const [outputUnit, setOutputUnit] = useState<'m_s' | 'km_h' | 'ft_s' | 'mph'>('m_s');

  // Outputs
  const [results, setResults] = useState({
    tangentialVelocity: 0, // Always stored in m/s
    angularVelocityRadS: 0,
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'relationship' | 'result'>('relationship');
  const [showAbout, setShowAbout] = useState(true);
  
  // --- Conversion Utilities ---
  const convertToMeters = useCallback((value: number, unit: typeof radiusUnit): number => {
    switch (unit) {
      case 'cm': return value / 100;
      case 'ft': return value * 0.3048;
      case 'in': return value * 0.0254;
      case 'm':
      default: return value;
    }
  }, []);
  
  const convertToRadPerSecond = (value: number, unit: typeof speedUnit): number => {
    switch (unit) {
      case 'rpm': return value * (2 * Math.PI) / 60;
      case 'rps': return value * (2 * Math.PI);
      case 'deg_s': return value * (Math.PI / 180);
      case 'rad_s':
      default: return value;
    }
  };

  const convertFromMetersPerSecond = useCallback((value: number, unit: typeof outputUnit): number => {
      switch(unit) {
          case 'km_h': return value * 3.6;
          case 'ft_s': return value * 3.28084;
          case 'mph': return value * 2.23694;
          case 'm_s':
          default: return value;
      }
  }, [])

  // --- Calculation Logic ---
  const calculateVelocity = () => {
    if (radius <= 0 || rotationalSpeed <= 0) {
      setIsCalculated(false);
      return;
    }

    // 1. Convert inputs to standard SI units (meters and rad/s)
    const radiusInMeters = convertToMeters(radius, radiusUnit);
    const angularVelocityInRadS = convertToRadPerSecond(rotationalSpeed, speedUnit);

    // 2. Calculate tangential velocity using the formula: v = ω * r
    const tangentialVelocityInMs = angularVelocityInRadS * radiusInMeters;

    // 3. Set the results state
    setResults({
      tangentialVelocity: tangentialVelocityInMs,
      angularVelocityRadS: angularVelocityInRadS,
    });
    setIsCalculated(true);
  };
  
  // --- Data for Charts (Memoized) ---
  const relationshipData = useMemo(() => {
    if (!isCalculated) return [];
    const data = [];
    const radiusInMeters = convertToMeters(radius, radiusUnit);
    // Generate 11 points from center to edge
    for (let i = 0; i <= 10; i++) {
        const r = (i / 10) * radiusInMeters;
        const v = results.angularVelocityRadS * r;
        data.push({
            radius: r,
            velocity: convertFromMetersPerSecond(v, outputUnit),
        });
    }
    return data;
  }, [isCalculated, results, outputUnit, radius, radiusUnit, convertFromMetersPerSecond, convertToMeters]);

  const resultData = useMemo(() => {
      if(!isCalculated) return [];
      return [{
          name: "Tangential Velocity",
          value: convertFromMetersPerSecond(results.tangentialVelocity, outputUnit)
      }]
  }, [isCalculated, results, outputUnit, convertFromMetersPerSecond])

  // --- UI Helper Functions ---
  const clearAll = () => {
    setRadius(0.5);
    setRadiusUnit('m');
    setRotationalSpeed(10);
    setSpeedUnit('rad_s');
    setResults({ tangentialVelocity: 0, angularVelocityRadS: 0 });
    setIsCalculated(false);
  };
  
  const getUnitLabel = (unit: string) => {
    const labels: Record<string, string> = { m_s: 'm/s', km_h: 'km/h', ft_s: 'ft/s', mph: 'mph' };
    return labels[unit] || unit;
  }

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Input Parameters</h2>
            
            {/* Radius */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Radius of Rotation</span></label>
              <div className="flex gap-2">
                <input type="number" value={radius} onChange={(e) => setRadius(Number(e.target.value))} className="input input-bordered flex-1" min="0" />
                <select value={radiusUnit} onChange={(e) => setRadiusUnit(e.target.value as 'm' | 'cm' | 'ft' | 'in')} className="select select-bordered">
                  <option value="m">Meters (m)</option>
                  <option value="cm">Centimeters (cm)</option>
                  <option value="ft">Feet (ft)</option>
                  <option value="in">Inches (in)</option>
                </select>
              </div>
            </div>

            {/* Rotational Speed */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Rotational Speed</span></label>
              <div className="flex gap-2">
                <input type="number" value={rotationalSpeed} onChange={(e) => setRotationalSpeed(Number(e.target.value))} className="input input-bordered flex-1" min="0" />
                <select value={speedUnit} onChange={(e) => setSpeedUnit(e.target.value as 'rad_s' | 'rpm' | 'rps' | 'deg_s')} className="select select-bordered">
                  <option value="rad_s">Radians/sec (rad/s)</option>
                  <option value="rpm">Revolutions/min (RPM)</option>
                  <option value="rps">Revolutions/sec (RPS)</option>
                  <option value="deg_s">Degrees/sec (°/s)</option>
                </select>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end mt-4">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Clear All
                </button>
            </div>

            {/* About Section */}
             <div className="form-control">
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start mt-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    About this Tool
                </button>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>Tangential velocity is the linear speed of a point on the edge of a rotating object. It depends on how far the point is from the center (radius) and how fast the object is spinning (angular velocity).</p>
                        <p className="font-semibold">Key Formula:</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">v = ω * r</p>
                        <ul className="list-disc list-inside text-xs">
                            <li><b>v</b> = Tangential Velocity</li>
                            <li><b>ω</b> = Angular Velocity (in rad/s)</li>
                            <li><b>r</b> = Radius</li>
                        </ul>
                    </div>
                )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Charts */}
        <div className="flex-1 space-y-4">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateVelocity} className="btn btn-primary w-full btn-lg" disabled={radius <= 0 || rotationalSpeed <= 0}>
                 Calculate Velocity
              </button>
              {!isCalculated && <p className="text-sm text-base-content/60 text-center mt-2">Enter radius and rotational speed</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                 {/* Output unit selector */}
                <div className="form-control w-full max-w-xs self-end">
                    <label className="label"><span className="label-text">Output Unit</span></label>
                    <select value={outputUnit} onChange={(e) => setOutputUnit(e.target.value as 'm_s' | 'km_h' | 'ft_s' | 'mph')} className="select select-bordered select-sm">
                        <option value="m_s">Meters/second (m/s)</option>
                        <option value="km_h">Kilometers/hour (km/h)</option>
                        <option value="ft_s">Feet/second (ft/s)</option>
                        <option value="mph">Miles/hour (mph)</option>
                    </select>
                </div>

                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Tangential Velocity:</span>
                    <span className="font-bold text-primary">{convertFromMetersPerSecond(results.tangentialVelocity, outputUnit).toFixed(3)} {getUnitLabel(outputUnit)}</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Angular Velocity:</span>
                    <span className="font-semibold">{results.angularVelocityRadS.toFixed(3)} rad/s</span>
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
                    <a className={`tab ${activeChart === 'relationship' ? 'tab-active' : ''}`} onClick={() => setActiveChart('relationship')}>Velocity vs. Radius</a> 
                    <a className={`tab ${activeChart === 'result' ? 'tab-active' : ''}`} onClick={() => setActiveChart('result')}>Result</a>
                  </div>
                
                <div className="h-72 mt-4">
                  {activeChart === 'relationship' && (
                     <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={relationshipData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="radius" type="number" name="Radius" unit={radiusUnit} domain={['dataMin', 'dataMax']} tickFormatter={(tick) => tick.toFixed(2)} />
                        <YAxis name="Velocity" unit={getUnitLabel(outputUnit)} domain={['auto', 'auto']} />
                        <Tooltip formatter={(value, name) => [`${Number(value).toFixed(2)} ${getUnitLabel(outputUnit)}`, name]}/>
                        <Legend />
                        <Line type="monotone" dataKey="velocity" name="Tangential Velocity" stroke="#8884d8" strokeWidth={2} dot={{r: 4}} />
                      </LineChart>
                    </ResponsiveContainer>
                  )}

                   {activeChart === 'result' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={resultData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" domain={[0, 'dataMax + 1']} />
                        <YAxis type="category" dataKey="name" hide />
                        <Tooltip cursor={{fill: 'rgba(206, 206, 206, 0.2)'}} formatter={(value) => `${Number(value).toFixed(3)} ${getUnitLabel(outputUnit)}`}/>
                        <Bar dataKey="value" name={`Velocity (${getUnitLabel(outputUnit)})`} fill="#82ca9d" barSize={60}/>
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