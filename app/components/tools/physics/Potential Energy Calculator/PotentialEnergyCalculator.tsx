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

// Main Component for the Potential Energy Calculator
export default function PotentialEnergyCalculator() {
  // --- State Management ---
  // Inputs
  const [mass, setMass] = useState<number>(50); // in kg
  const [height, setHeight] = useState<number>(10); // in m
  const [gravity, setGravity] = useState<number>(9.807); // in m/s^2

  // Outputs
  const [results, setResults] = useState({
    potentialEnergy: 0,
    weight: 0,
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'energy_vs_height' | 'energy_vs_mass'>('energy_vs_height');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateEnergy = () => {
    // Validate inputs
    if (mass <= 0 || gravity <= 0) {
      setIsCalculated(false);
      return;
    }

    // Gravitational Potential Energy formula: PE = m * g * h
    const energy = mass * gravity * height;

    // Weight formula: W = m * g
    const objectWeight = mass * gravity;

    setResults({
      potentialEnergy: energy,
      weight: objectWeight,
    });
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    
    const data = [];
    const points = 100;

    if (activeChart === 'energy_vs_height') {
      const maxHeight = height > 0 ? height * 1.5 : 20;
      const interval = maxHeight / points;
      for (let i = 0; i <= points; i++) {
        const h = i * interval;
        const energy = mass * gravity * h;
        data.push({ xValue: parseFloat(h.toFixed(2)), energy: parseFloat(energy.toFixed(2)) });
      }
    } else { // activeChart === 'energy_vs_mass'
      const maxMass = mass * 1.5;
      const interval = maxMass / points;
      for (let i = 0; i <= points; i++) {
        const m = i * interval;
        const energy = m * gravity * height;
        data.push({ xValue: parseFloat(m.toFixed(2)), energy: parseFloat(energy.toFixed(2)) });
      }
    }
    return data;
  }, [isCalculated, mass, height, gravity, activeChart]);


  // --- UI Helper Functions ---
  const clearAll = () => {
    setMass(50);
    setHeight(10);
    setGravity(9.807);
    setResults({ potentialEnergy: 0, weight: 0 });
    setIsCalculated(false);
  };

  const getChartDetails = () => {
      if(activeChart === 'energy_vs_height') {
          return {
              xDataKey: 'xValue',
              xLabel: 'Height (m)',
              yLabel: 'Potential Energy (J)',
              name: 'Energy vs. Height'
          }
      }
      return {
          xDataKey: 'xValue',
          xLabel: 'Mass (kg)',
          yLabel: 'Potential Energy (J)',
          name: 'Energy vs. Mass'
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
              <label className="label"><span className="label-text font-medium">Mass (m)</span></label>
              <div className="join w-full">
                <input type="number" value={mass} onChange={(e) => setMass(Number(e.target.value))} className="input input-bordered join-item w-full" placeholder="e.g., 50"/>
                <span className="join-item btn btn-ghost mr-2">kg</span>
              </div>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Height (h)</span></label>
              <div className="join w-full">
                <input type="number" value={height} onChange={(e) => setHeight(Number(e.target.value))} className="input input-bordered join-item w-full" placeholder="e.g., 10"/>
                <span className="join-item btn btn-ghost mr-2">m</span>
              </div>
            </div>
            
             <div className="form-control">
              <label className="label"><span className="label-text font-medium">Gravitational Acceleration (g)</span></label>
              <div className="join w-full">
                <input type="number" value={gravity} onChange={(e) => setGravity(Number(e.target.value))} className="input input-bordered join-item w-full" placeholder="e.g., 9.807"/>
                <span className="join-item btn btn-ghost mr-2">m/s²</span>
              </div>
               <label className="label">
                <span className="label-text-alt">Default is Earth&apos;s gravity (~9.8 m/s²)</span>
              </label>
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
                        <p>Gravitational potential energy is the energy an object possesses due to its position in a gravitational field. [1, 2, 3] It is the energy stored by lifting an object against the force of gravity. [1]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Energy of Position:</strong> The higher an object is, the more gravitational potential energy it has. [2, 4] This energy can be converted into kinetic energy if the object is allowed to fall. [4]</li>
                            <li><strong>Weight:</strong> This is the force of gravity acting on an object (mass × gravity). It is distinct from potential energy. [5]</li>
                        </ul>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">PE = mgh</p>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Weight = mg</p>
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
              <button onClick={calculateEnergy} className="btn btn-primary w-full btn-lg">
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
                    <span className="text-base-content/70">Potential Energy (PE):</span>
                    <span className="font-bold text-primary">{results.potentialEnergy.toLocaleString(undefined, { minimumFractionDigits: 3, maximumFractionDigits: 3 })} J</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Weight:</span>
                    <span className="font-semibold">{results.weight.toLocaleString(undefined, { minimumFractionDigits: 3, maximumFractionDigits: 3 })} N</span>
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
                    <a className={`tab ${activeChart === 'energy_vs_height' ? 'tab-active' : ''}`} onClick={() => setActiveChart('energy_vs_height')}>Energy vs. Height</a> 
                    <a className={`tab ${activeChart === 'energy_vs_mass' ? 'tab-active' : ''}`} onClick={() => setActiveChart('energy_vs_mass')}>Energy vs. Mass</a>
                  </div>
                
                <div className="h-72 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                         <AreaChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis 
                                type="number"
                                dataKey={getChartDetails().xDataKey}
                                name={getChartDetails().xLabel.split(' ')[0]}
                                unit={getChartDetails().xLabel.match(/\(([^)]+)\)/)?.[1]}
                                domain={['dataMin', 'dataMax']}
                                label={{ value: getChartDetails().xLabel, position: 'insideBottom', offset: -10 }}/>
                            <YAxis 
                                name="Energy"
                                unit="J"
                                tickFormatter={(value) => new Intl.NumberFormat('en-US', { notation: 'compact', compactDisplay: 'short' }).format(value)}
                                label={{ value: getChartDetails().yLabel, angle: -90, position: 'insideLeft', offset: -5 }}
                            />
                            <Tooltip formatter={(value: number, name) => [`${value.toLocaleString()} J`, name]} />
                            <Legend verticalAlign="top"/>
                            <Area 
                                type="monotone" 
                                dataKey="energy"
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