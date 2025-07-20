"use client";

import { useState, useEffect } from 'react';
import { CustomTooltipProps } from '../../../lib/types';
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
  const [copied, setCopied] = useState<null | 'summary' | 'table'>(null);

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

  const copyToClipboard = (content: string, type: 'summary' | 'table') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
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

  const CustomTooltip = ({ 
    active, 
    payload, 
    label, 
    unit 
  }: CustomTooltipProps) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{`Range: ${label} ${units.distance}`}</p>
          <p className="text-sm">
            {`${payload[0].name}: ${payload[0].value.toLocaleString()} ${unit}`}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-3">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            <h2 className="card-title text-xl">Input Parameters</h2>
            
            {/* Projectile Details */}
            <div className="space-y-4">
              <h3 className="font-semibold text-base-content/80">Projectile & Muzzle</h3>
              
              {/* Muzzle Velocity */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Muzzle Velocity</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <div className="join w-full">
                  <input 
                    type="number" 
                    value={inputs.muzzleVelocity} 
                    onChange={(e) => setInputs({ ...inputs, muzzleVelocity: Number(e.target.value) })} 
                    className="input input-bordered join-item w-full" 
                    placeholder="Enter muzzle velocity"
                    min="0"
                    step="1"
                  />
                  <select 
                    value={units.velocity} 
                    onChange={(e) => handleUnitChange('velocity', e.target.value)} 
                    className="select select-bordered join-item"
                  >
                    <option value="fps">ft/s</option>
                    <option value="mps">m/s</option>
                  </select>
                </div>
                <div className="mt-2 text-sm text-base-content/50">
                  Initial velocity of the projectile as it leaves the barrel
                </div>
              </div>

              {/* Projectile Weight */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Projectile Weight</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <div className="join w-full">
                  <input 
                    type="number" 
                    value={inputs.projectileWeight} 
                    onChange={(e) => setInputs({ ...inputs, projectileWeight: Number(e.target.value) })} 
                    className="input input-bordered join-item w-full" 
                    placeholder="Enter projectile weight"
                    min="0"
                    step="0.1"
                  />
                  <select 
                    value={units.weight} 
                    onChange={(e) => handleUnitChange('weight', e.target.value)} 
                    className="select select-bordered join-item"
                  >
                    <option value="grains">Grains</option>
                    <option value="grams">Grams</option>
                  </select>
                </div>
                <div className="mt-2 text-sm text-base-content/50">
                  Weight of the projectile (bullet)
                </div>
              </div>

              {/* Ballistic Coefficient */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Ballistic Coefficient (G1)</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input 
                  type="number" 
                  step="0.001" 
                  value={inputs.ballisticCoefficient} 
                  onChange={(e) => setInputs({ ...inputs, ballisticCoefficient: Number(e.target.value) })} 
                  className="input input-bordered w-full" 
                  placeholder="Enter ballistic coefficient"
                  min="0"
                  max="2"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  Measure of projectile's ability to overcome air resistance (typically 0.1-1.0)
                </div>
              </div>
            </div>

            {/* Sighting & Range */}
            <div className="space-y-4">
              <h3 className="font-semibold text-base-content/80">Sighting & Range</h3>
              
              {/* Sight Height */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Sight Height</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <div className="join w-full">
                  <input 
                    type="number" 
                    step="0.1" 
                    value={inputs.sightHeight} 
                    onChange={(e) => setInputs({ ...inputs, sightHeight: Number(e.target.value) })} 
                    className="input input-bordered join-item w-full" 
                    placeholder="Enter sight height"
                    min="0"
                  />
                  <select 
                    value={units.sight} 
                    onChange={(e) => handleUnitChange('sight', e.target.value)} 
                    className="select select-bordered join-item"
                  >
                    <option value="in">in</option>
                    <option value="cm">cm</option>
                  </select>
                </div>
                <div className="mt-2 text-sm text-base-content/50">
                  Height of scope center above bore center
                </div>
              </div>

              {/* Zero Range */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Zero Range</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <div className="join w-full">
                  <input 
                    type="number" 
                    value={inputs.zeroRange} 
                    onChange={(e) => setInputs({ ...inputs, zeroRange: Number(e.target.value) })} 
                    className="input input-bordered join-item w-full" 
                    placeholder="Enter zero range"
                    min="0"
                    step="10"
                  />
                  <select 
                    value={units.distance} 
                    onChange={(e) => handleUnitChange('distance', e.target.value)} 
                    className="select select-bordered join-item"
                  >
                    <option value="yards">Yards</option>
                    <option value="meters">Meters</option>
                  </select>
                </div>
                <div className="mt-2 text-sm text-base-content/50">
                  Distance at which the projectile crosses the line of sight
                </div>
              </div>

              {/* Max Range */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Maximum Range</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <div className="join w-full">
                  <input 
                    type="number" 
                    value={inputs.maxRange} 
                    onChange={(e) => setInputs({ ...inputs, maxRange: Number(e.target.value) })} 
                    className="input input-bordered join-item w-full" 
                    placeholder="Enter maximum range"
                    min="0"
                    step="50"
                  />
                  <select 
                    value={units.distance} 
                    onChange={(e) => handleUnitChange('distance', e.target.value)} 
                    className="select select-bordered join-item"
                  >
                    <option value="yards">Yards</option>
                    <option value="meters">Meters</option>
                  </select>
                </div>
                <div className="mt-2 text-sm text-base-content/50">
                  Maximum distance to calculate trajectory
                </div>
              </div>

              {/* Range Step */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Range Step</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <div className="join w-full">
                  <input 
                    type="number" 
                    value={inputs.rangeStep} 
                    onChange={(e) => setInputs({ ...inputs, rangeStep: Number(e.target.value) })} 
                    className="input input-bordered join-item w-full" 
                    placeholder="Enter range step"
                    min="10"
                    step="10"
                  />
                  <select 
                    value={units.distance} 
                    onChange={(e) => handleUnitChange('distance', e.target.value)} 
                    className="select select-bordered join-item"
                  >
                    <option value="yards">Yards</option>
                    <option value="meters">Meters</option>
                  </select>
                </div>
                <div className="mt-2 text-sm text-base-content/50">
                  Interval between trajectory data points
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2 pt-4">
              <button 
                onClick={() => copyToClipboard(
                  `Muzzle Velocity: ${inputs.muzzleVelocity} ${units.velocity}\nProjectile Weight: ${inputs.projectileWeight} ${units.weight}\nBallistic Coefficient: ${inputs.ballisticCoefficient}\nZero Range: ${inputs.zeroRange} ${units.distance}`,
                  'summary'
                )}
                disabled={!isCalculated}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>Copy Summary</span>
              </button>
              <button 
                onClick={clearAll}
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

        {/* Results Section - Right Side */}
        <div className="space-y-3">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button
                onClick={calculateTrajectory}
                className="btn btn-primary w-full btn-lg"
                disabled={inputs.muzzleVelocity <= 0 || inputs.projectileWeight <= 0 || inputs.ballisticCoefficient <= 0 || inputs.zeroRange <= 0 || inputs.maxRange <= 0 || inputs.rangeStep <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Trajectory
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter ballistics data and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Ballistics Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Ballistics Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Muzzle Velocity:</span>
                    <span className="font-bold text-lg text-primary">{inputs.muzzleVelocity.toLocaleString()} {units.velocity}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Projectile Weight:</span>
                    <span className="font-semibold">{inputs.projectileWeight.toLocaleString()} {units.weight}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Ballistic Coefficient:</span>
                    <span className="font-semibold">{inputs.ballisticCoefficient}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Zero Range:</span>
                    <span className="font-semibold">{inputs.zeroRange} {units.distance}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Sight Height:</span>
                    <span className="font-semibold">{inputs.sightHeight} {units.sight}</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Data Points:</span>
                    <span className="font-semibold">{ballisticsTable.length}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Max Range:</span>
                    <span className="font-semibold">{inputs.maxRange} {units.distance}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="card-title text-base">Visual Analysis</h3>
                  <div className="flex gap-1">
                    <button
                      onClick={() => setActiveChart('trajectory')}
                      className={`btn btn-xs ${activeChart === 'trajectory' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Trajectory
                    </button>
                    <button
                      onClick={() => setActiveChart('velocity')}
                      className={`btn btn-xs ${activeChart === 'velocity' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Velocity
                    </button>
                    <button
                      onClick={() => setActiveChart('energy')}
                      className={`btn btn-xs ${activeChart === 'energy' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Energy
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    {activeChart === 'trajectory' && (
                      <LineChart data={ballisticsTable} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="range" unit={` ${units.distance}`} />
                        <YAxis unit={` ${units.sight}`} />
                        <Tooltip content={<CustomTooltip unit={units.sight} />} />
                        <Legend />
                        <Line type="monotone" dataKey="drop" name={`Drop (${units.sight})`} stroke="#8884d8" strokeWidth={2} dot={false} />
                      </LineChart>
                    )}
                    {activeChart === 'velocity' && (
                      <LineChart data={ballisticsTable} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="range" unit={` ${units.distance}`} />
                        <YAxis unit={` ${units.velocity}`} domain={['dataMin', 'dataMax']} />
                        <Tooltip content={<CustomTooltip unit={units.velocity} />} />
                        <Legend />
                        <Line type="monotone" dataKey="velocity" name={`Velocity (${units.velocity})`} stroke="#82ca9d" strokeWidth={2} dot={false} />
                      </LineChart>
                    )}
                    {activeChart === 'energy' && (
                      <LineChart data={ballisticsTable} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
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
          )}

          {/* Quick Actions - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Quick Actions</h3>
                <div className="space-y-2">
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={downloadCSV}
                      disabled={ballisticsTable.length === 0}
                      className="btn btn-outline btn-sm"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      Download CSV
                    </button>
                    <button
                      onClick={() => copyToClipboard(
                        ballisticsTable.map(row => 
                          `Range ${row.range}${units.distance}: Velocity ${row.velocity}${units.velocity}, Energy ${row.energy}ft-lbs, Drop ${row.drop}${units.sight}, Time ${row.time}s`
                        ).join('\n'),
                        'table'
                      )}
                      disabled={ballisticsTable.length === 0}
                      className="btn btn-outline btn-sm"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      Copy Table
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Ballistics Data Table */}
      {isCalculated && ballisticsTable.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Ballistics Data</h3>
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
                      <td className={`font-mono ${row.drop > 0 ? 'text-error' : 'text-success'}`}>
                        {row.drop > 0 ? `+${row.drop}` : row.drop}
                      </td>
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