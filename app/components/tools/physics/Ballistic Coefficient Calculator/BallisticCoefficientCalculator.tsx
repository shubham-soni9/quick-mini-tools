"use client";

import { useState, useEffect } from 'react';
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

// --- Helper Functions & Constants ---

// Constants for physics calculations
const GRAVITY_IMPERIAL = 32.174; // ft/s^2
const GRAVITY_METRIC = 9.80665; // m/s^2

// Conversion factors
const METERS_TO_YARDS = 1.09361;
const YARDS_TO_METERS = 1 / METERS_TO_YARDS;
const FPS_TO_MPS = 0.3048;
const MPS_TO_FPS = 1 / FPS_TO_MPS;
const GRAINS_TO_GRAMS = 0.0647989;
const GRAMS_TO_GRAINS = 1 / GRAINS_TO_GRAMS;
const INCHES_TO_METERS = 0.0254;
const METERS_TO_INCHES = 1 / INCHES_TO_METERS;

interface BallisticsInput {
  muzzleVelocity: number;
  projectileWeight: number;
  ballisticCoefficient: number;
  zeroRange: number;
  sightHeight: number;
  maxRange: number;
  rangeStep: number;
  // Advanced
  altitude: number;
  temperature: number;
  pressure: number;
}

interface Units {
  velocity: 'fps' | 'mps';
  distance: 'yards' | 'meters';
  weight: 'grains' | 'grams';
  sight: 'in' | 'cm';
  temp: 'F' | 'C';
  pressure: 'inHg' | 'hPa';
}

interface TrajectoryPoint {
  range: number;
  velocity: number;
  energy: number;
  drop: number; // Drop from line of sight
  time: number;
}

export default function BallisticCoefficientCalculator() {
  const [inputs, setInputs] = useState<BallisticsInput>({
    muzzleVelocity: 2700,
    projectileWeight: 168,
    ballisticCoefficient: 0.462,
    zeroRange: 100,
    sightHeight: 1.5,
    maxRange: 1000,
    rangeStep: 50,
    altitude: 0,
    temperature: 59,
    pressure: 29.92,
  });

  const [units, setUnits] = useState<Units>({
    velocity: 'fps',
    distance: 'yards',
    weight: 'grains',
    sight: 'in',
    temp: 'F',
    pressure: 'inHg',
  });

  const [ballisticsTable, setBallisticsTable] = useState<TrajectoryPoint[]>([]);
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'trajectory' | 'velocity' | 'energy'>('trajectory');
  const [showAdvanced, setShowAdvanced] = useState(false);

  // --- Core Ballistics Calculation (Simplified G1 Model) ---
  const calculateTrajectory = () => {
    // Convert all inputs to a standard internal unit system (imperial) for calculation
    const vel_fps = units.velocity === 'fps' ? inputs.muzzleVelocity : inputs.muzzleVelocity * MPS_TO_FPS;
    const zero_yards = units.distance === 'yards' ? inputs.zeroRange : inputs.zeroRange * METERS_TO_YARDS;
    const sight_in = units.sight === 'in' ? inputs.sightHeight : inputs.sightHeight / 2.54;
    const maxRange_yards = units.distance === 'yards' ? inputs.maxRange : inputs.maxRange * METERS_TO_YARDS;
    const step_yards = units.distance === 'yards' ? inputs.rangeStep : inputs.rangeStep * METERS_TO_YARDS;
    const weight_gr = units.weight === 'grains' ? inputs.projectileWeight : inputs.projectileWeight * GRAMS_TO_GRAINS;

    // Simplified Drag Function (Ingalls) - approximation for G1
    const dragFunction = (v: number) => {
      return 0.000000028 * Math.pow(v, 1.63); // A very basic approximation
    };

    const table: TrajectoryPoint[] = [];
    const dt = 0.001; // Time step in seconds

    // --- Step 1: Calculate the required launch angle to be zeroed at zeroRange ---
    let timeToZero = 0;
    let temp_vel = vel_fps;
    let temp_range = 0;
    while (temp_range < zero_yards * 3) {
      timeToZero += dt;
      const decel = dragFunction(temp_vel) * temp_vel / inputs.ballisticCoefficient;
      temp_vel -= decel * dt;
      temp_range += (temp_vel * dt);
    }
    const dropAtZero_ft = 0.5 * GRAVITY_IMPERIAL * timeToZero * timeToZero;
    const sightHeight_ft = sight_in / 12;
    const angle_rad = Math.atan((dropAtZero_ft - sightHeight_ft) / (zero_yards * 3));
    
    // --- Step 2: Simulate the trajectory with the calculated angle ---
    let v = vel_fps;
    let x = 0; // horizontal range in feet
    let y = -sightHeight_ft; // vertical position in feet
    let t = 0;
    let vx = v * Math.cos(angle_rad);
    let vy = v * Math.sin(angle_rad);

    let nextDataPointRange = 0;

    table.push({
      range: 0,
      velocity: units.velocity === 'fps' ? v : v * FPS_TO_MPS,
      energy: calculateEnergy(v, weight_gr),
      drop: units.sight === 'in' ? -inputs.sightHeight : -inputs.sightHeight * 0.393701,
      time: 0,
    });
    nextDataPointRange += step_yards;

    while (x / 3 < maxRange_yards) {
      // Update positions
      x += vx * dt;
      y += vy * dt;

      // Update velocities
      const speed = Math.sqrt(vx*vx + vy*vy);
      const dragDecel = dragFunction(speed) * speed / inputs.ballisticCoefficient;
      
      vx -= dragDecel * (vx / speed) * dt;
      vy -= (GRAVITY_IMPERIAL + dragDecel * (vy / speed)) * dt;
      
      t += dt;

      // Check if we passed a data point range
      if (x / 3 >= nextDataPointRange) {
        const currentSpeed = Math.sqrt(vx*vx + vy*vy);
        const lineOfSight_y = 0; // Line of sight is the x-axis
        const drop_ft = lineOfSight_y - y;

        // Convert values to user-selected units for display
        const displayRange = nextDataPointRange;
        const displayVel = units.velocity === 'fps' ? currentSpeed : currentSpeed * FPS_TO_MPS;
        const displayEnergy = calculateEnergy(currentSpeed, weight_gr);
        const displayDrop = units.sight === 'in' ? drop_ft * 12 : drop_ft * 12 * 2.54;

        table.push({
          range: parseFloat(displayRange.toFixed(0)),
          velocity: parseFloat(displayVel.toFixed(0)),
          energy: parseFloat(displayEnergy.toFixed(0)),
          drop: parseFloat(displayDrop.toFixed(2)),
          time: parseFloat(t.toFixed(3)),
        });

        nextDataPointRange += step_yards;
        if(nextDataPointRange > maxRange_yards + step_yards) break;
      }
    }

    setBallisticsTable(table);
    setIsCalculated(true);
  };
  
  const calculateEnergy = (velocity_fps: number, weight_grains: number): number => {
      // Kinetic Energy formula: KE = 0.5 * m * v^2
      // We need mass in lbs (slugs not needed for this common formula)
      // Standard formula for foot-pounds: (Weight(gr) * Velocity(fps)^2) / 450400
      return (weight_grains * Math.pow(velocity_fps, 2)) / 450400;
  }

  const handleUnitChange = (type: keyof Units, value: any) => {
    const newUnits = { ...units, [type]: value };
    const newInputs = { ...inputs };

    // Convert values when units change for a seamless experience
    if (type === 'distance') {
        const factor = value === 'yards' ? METERS_TO_YARDS : YARDS_TO_METERS;
        newInputs.zeroRange = Math.round(inputs.zeroRange * factor);
        newInputs.maxRange = Math.round(inputs.maxRange * factor / 50) * 50;
        newInputs.rangeStep = Math.round(inputs.rangeStep * factor / 10) * 10;
    }
    if (type === 'velocity') {
        const factor = value === 'fps' ? MPS_TO_FPS : FPS_TO_MPS;
        newInputs.muzzleVelocity = Math.round(inputs.muzzleVelocity * factor);
    }
    // Add other conversions if needed...

    setUnits(newUnits);
    setInputs(newInputs);
    setIsCalculated(false); // Require recalculation after unit change
  };
  
  const clearAll = () => {
      setInputs({
        muzzleVelocity: 2700,
        projectileWeight: 168,
        ballisticCoefficient: 0.462,
        zeroRange: 100,
        sightHeight: 1.5,
        maxRange: 1000,
        rangeStep: 50,
        altitude: 0,
        temperature: 59,
        pressure: 29.92,
      });
      setBallisticsTable([]);
      setIsCalculated(false);
  };

  const copyToClipboard = (content: string) => {
    navigator.clipboard.writeText(content);
  };

  const downloadCSV = () => {
    const headers = `Range (${units.distance}),Velocity (${units.velocity}),Energy (ft-lbs),Drop (${units.sight}),Time (s)\n`;
    const csvContent = headers + ballisticsTable.map(row => 
      `${row.range},${row.velocity},${row.energy},${row.drop},${row.time}`
    ).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ballistics_data_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };


  const CustomTooltip = ({ active, payload, label, unit }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-3 shadow-lg rounded-md bg-base-100 border border-base-300">
          <p className="label font-bold">{`Range: ${label} ${units.distance}`}</p>
          <p className="text-info">{`${payload[0].name}: ${payload[0].value.toLocaleString()} ${unit}`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-4 font-sans">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* --- Input Section (Left Side) --- */}
        <div className="card bg-base-100/50 border border-base-300 w-full lg:w-2/5 h-fit">
          <div className="card-body space-y-4">
            <h2 className="card-title text-xl">Input Parameters</h2>
            
            {/* Projectile Details */}
            <div className="p-4 bg-base-200/50 rounded-lg space-y-4">
                <h3 className="font-semibold text-base-content/80">Projectile & Muzzle</h3>
                <div className="form-control">
                  <label className="label"><span className="label-text">Muzzle Velocity</span></label>
                  <div className="join w-full">
                    <input type="number" value={inputs.muzzleVelocity} onChange={(e) => setInputs({ ...inputs, muzzleVelocity: Number(e.target.value) })} className="input input-bordered join-item w-full" />
                    <select value={units.velocity} onChange={(e) => handleUnitChange('velocity', e.target.value)} className="select select-bordered join-item">
                      <option value="fps">ft/s</option>
                      <option value="mps">m/s</option>
                    </select>
                  </div>
                </div>
                <div className="form-control">
                  <label className="label"><span className="label-text">Projectile Weight</span></label>
                  <div className="join w-full">
                    <input type="number" value={inputs.projectileWeight} onChange={(e) => setInputs({ ...inputs, projectileWeight: Number(e.target.value) })} className="input input-bordered join-item w-full" />
                    <select value={units.weight} onChange={(e) => handleUnitChange('weight', e.target.value)} className="select select-bordered join-item">
                      <option value="grains">Grains</option>
                      <option value="grams">Grams</option>
                    </select>
                  </div>
                </div>
                <div className="form-control">
                  <label className="label"><span className="label-text">Ballistic Coefficient (G1)</span></label>
                  <input type="number" step="0.001" value={inputs.ballisticCoefficient} onChange={(e) => setInputs({ ...inputs, ballisticCoefficient: Number(e.target.value) })} className="input input-bordered w-full" />
                </div>
            </div>

            {/* Sighting & Range */}
             <div className="p-4 bg-base-200/50 rounded-lg space-y-4">
                <h3 className="font-semibold text-base-content/80">Sighting & Range</h3>
                <div className="form-control">
                  <label className="label"><span className="label-text">Sight Height</span></label>
                  <div className="join w-full">
                    <input type="number" step="0.1" value={inputs.sightHeight} onChange={(e) => setInputs({ ...inputs, sightHeight: Number(e.target.value) })} className="input input-bordered join-item w-full" />
                    <select value={units.sight} onChange={(e) => handleUnitChange('sight', e.target.value)} className="select select-bordered join-item">
                      <option value="in">in</option>
                      <option value="cm">cm</option>
                    </select>
                  </div>
                  <label className="label"><span className="label-text-alt text-base-content/60">Height of scope center above bore center.</span></label>
                </div>
                <div className="form-control">
                  <label className="label"><span className="label-text">Zero Range</span></label>
                  <div className="join w-full">
                    <input type="number" value={inputs.zeroRange} onChange={(e) => setInputs({ ...inputs, zeroRange: Number(e.target.value) })} className="input input-bordered join-item w-full" />
                    <select value={units.distance} onChange={(e) => handleUnitChange('distance', e.target.value)} className="select select-bordered join-item">
                      <option value="yards">Yards</option>
                      <option value="meters">Meters</option>
                    </select>
                  </div>
                </div>
             </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-2 pt-4">
              <button onClick={clearAll} className="btn btn-ghost">Clear</button>
              <button onClick={calculateTrajectory} className="btn btn-primary">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                Calculate
              </button>
            </div>
          </div>
        </div>

        {/* --- Results Section (Right Side) --- */}
        <div className="w-full lg:w-3/5 space-y-4">
          {!isCalculated ? (
            <div className="card bg-base-100/50 border border-base-300 h-full flex items-center justify-center">
                <div className="card-body text-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-base-content/30" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.373 3.373 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
                    <h3 className="text-lg font-semibold mt-4">Results will appear here</h3>
                    <p className="text-base-content/60">Enter your data and click "Calculate".</p>
                </div>
            </div>
          ) : (
            <>
              {/* Charts Card */}
              <div className="card bg-base-100/50 border border-base-300">
                <div className="card-body">
                  <div className="card-title flex justify-between items-center">
                    <h3 className="text-xl">Visual Analysis</h3>
                    <div className="tabs tabs-boxed">
                      <a onClick={() => setActiveChart('trajectory')} className={`tab ${activeChart === 'trajectory' ? 'tab-active' : ''}`}>Trajectory</a>
                      <a onClick={() => setActiveChart('velocity')} className={`tab ${activeChart === 'velocity' ? 'tab-active' : ''}`}>Velocity</a>
                      <a onClick={() => setActiveChart('energy')} className={`tab ${activeChart === 'energy' ? 'tab-active' : ''}`}>Energy</a>
                    </div>
                  </div>
                  <div className="h-72 w-full mt-4">
                    <ResponsiveContainer>
                      {activeChart === 'trajectory' && (
                        <LineChart data={ballisticsTable} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="range" unit={` ${units.distance}`} />
                          <YAxis unit={` ${units.sight}`} allowDecimals={false} />
                          <Tooltip content={<CustomTooltip unit={units.sight} />} />
                          <Legend />
                          <Line type="monotone" dataKey="drop" name={`Drop (${units.sight})`} stroke="#8884d8" strokeWidth={2} dot={false} />
                        </LineChart>
                      )}
                      {activeChart === 'velocity' && (
                        <LineChart data={ballisticsTable} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="range" unit={` ${units.distance}`} />
                          <YAxis unit={` ${units.velocity}`} domain={['dataMin', 'dataMax']} />
                          <Tooltip content={<CustomTooltip unit={units.velocity} />} />
                          <Legend />
                          <Line type="monotone" dataKey="velocity" name={`Velocity (${units.velocity})`} stroke="#82ca9d" strokeWidth={2} dot={false} />
                        </LineChart>
                      )}
                      {activeChart === 'energy' && (
                        <LineChart data={ballisticsTable} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="range" unit={` ${units.distance}`} />
                          <YAxis unit=" ft-lbs" />
                          <Tooltip content={<CustomTooltip unit="ft-lbs"/>} />
                          <Legend />
                          <Line type="monotone" dataKey="energy" name="Energy (ft-lbs)" stroke="#ffc658" strokeWidth={2} dot={false} />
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
      
      {/* --- Ballistics Data Table --- */}
      {isCalculated && ballisticsTable.length > 0 && (
        <div className="card bg-base-100/50 border border-base-300">
          <div className="card-body">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 mb-4">
                <h3 className="card-title text-xl">Ballistics Data</h3>
                <div className="flex gap-2">
                    <button onClick={downloadCSV} className="btn btn-sm btn-outline">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                        Download CSV
                    </button>
                    <button onClick={() => copyToClipboard(ballisticsTable.map(r => Object.values(r).join('\t')).join('\n'))} className="btn btn-sm btn-outline">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                        Copy Table
                    </button>
                </div>
            </div>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Range ({units.distance})</th>
                    <th>Velocity ({units.velocity})</th>
                    <th>Energy (ft-lbs)</th>
                    <th>Drop ({units.sight})</th>
                    <th>Time (s)</th>
                  </tr>
                </thead>
                <tbody>
                  {ballisticsTable.map((row) => (
                    <tr key={row.range} className="hover">
                      <td className="font-mono font-semibold">{row.range}</td>
                      <td className="font-mono">{row.velocity}</td>
                      <td className="font-mono">{row.energy}</td>
                      <td className={`font-mono ${row.drop > 0 ? 'text-error' : 'text-success'}`}>{row.drop > 0 ? `+${row.drop}` : row.drop}</td>
                      <td className="font-mono">{row.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}