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
  BarChart,
  Bar,
  Cell,
} from 'recharts';

// Main Component for the Impact Energy Calculator
type ImpactEnergyCalculatorProps = {
  initialMass?: number;
  initialVelocity?: number;
};

export default function ImpactEnergyCalculator({ 
  initialMass = 1000,
  initialVelocity = 10
}: ImpactEnergyCalculatorProps) {
  // --- State Management ---
  // Inputs
  const [mass, setMass] = useState<number>(initialMass); // in kg
  const [velocity, setVelocity] = useState<number>(initialVelocity); // in m/s

  // Outputs
  const [results, setResults] = useState({
    impactEnergy: 0, // Kinetic Energy
    momentum: 0,
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'energy_vs_vel' | 'comparison'>('energy_vs_vel');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateEnergy = () => {
    // Validate inputs
    if (mass <= 0 || velocity < 0) {
      setIsCalculated(false);
      return;
    }

    // Impact Energy (Kinetic Energy) formula: KE = 0.5 * m * v^2
    const energy = 0.5 * mass * Math.pow(velocity, 2);

    // Momentum formula: p = m * v
    const p = mass * velocity;

    setResults({
      impactEnergy: energy,
      momentum: p,
    });
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const energyVsVelocityData = useMemo(() => {
    if (!isCalculated || mass <= 0) return [];
    
    const data = [];
    const points = 100;
    const maxVelocity = velocity * 1.5 > 0 ? velocity * 1.5 : 20;
    const interval = maxVelocity / points;

    for (let i = 0; i <= points; i++) {
        const v = i * interval;
        const energy = 0.5 * mass * Math.pow(v, 2);
        data.push({ 
            velocity: parseFloat(v.toFixed(2)), 
            energy: parseFloat(energy.toFixed(2)),
        });
    }
    return data;
  }, [isCalculated, mass, velocity]);

  const comparisonData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Impact Energy', value: parseFloat(results.impactEnergy.toFixed(2)), unit: 'J' },
      { name: 'Momentum', value: parseFloat(results.momentum.toFixed(2)), unit: 'kg·m/s' },
    ];
  }, [isCalculated, results]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setMass(initialMass);
    setVelocity(initialVelocity);
    setResults({ impactEnergy: 0, momentum: 0 });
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
              <label className="label"><span className="label-text font-medium">Mass of Object (m)</span></label>
              <div className="join w-full">
                <input type="number" value={mass} onChange={(e) => setMass(Number(e.target.value))} className="input input-bordered join-item w-full" placeholder="e.g., 1000"/>
                <span className="join-item btn btn-ghost mr-2">kg</span>
              </div>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Velocity at Impact (v)</span></label>
              <div className="join w-full">
                <input type="number" value={velocity} onChange={(e) => setVelocity(Number(e.target.value))} className="input input-bordered join-item w-full" placeholder="e.g., 10"/>
                <span className="join-item btn btn-ghost mr-2">m/s</span>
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
                        <p>Impact energy is the kinetic energy of an object at the moment of collision. [1, 2] It represents the energy that must be dissipated during an impact and is a critical factor in analyzing collisions, from car crashes to asteroid impacts. [1, 4]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Kinetic Energy (KE):</strong> The energy an object possesses due to its motion. [2, 3] It is proportional to the mass and the square of the velocity. [3]</li>
                            <li><strong>Momentum (p):</strong> A measure of an object's mass in motion. [5, 6] While related, it is a distinct physical quantity from kinetic energy. [5]</li>
                        </ul>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">KE = ½mv²</p>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">p = mv</p>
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
                    <span className="text-base-content/70">Impact Energy (KE):</span>
                    <span className="font-bold text-primary">{results.impactEnergy.toLocaleString()} J</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Momentum (p):</span>
                    <span className="font-semibold">{results.momentum.toLocaleString()} kg·m/s</span>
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
                    <a className={`tab ${activeChart === 'energy_vs_vel' ? 'tab-active' : ''}`} onClick={() => setActiveChart('energy_vs_vel')}>Energy vs. Velocity</a> 
                    <a className={`tab ${activeChart === 'comparison' ? 'tab-active' : ''}`} onClick={() => setActiveChart('comparison')}>Energy vs. Momentum</a>
                  </div>
                
                <div className="h-72 mt-4">
                   {activeChart === 'energy_vs_vel' && (
                     <ResponsiveContainer width="100%" height="100%">
                         <AreaChart data={energyVsVelocityData} margin={{ top: 5, right: 30, left: 10, bottom: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis 
                                type="number"
                                dataKey="velocity" 
                                name="Velocity"
                                unit=" m/s" 
                                domain={['dataMin', 'dataMax']}
                                label={{ value: 'Velocity (m/s)', position: 'insideBottom', offset: -10 }}/>
                            <YAxis 
                                name="Energy"
                                unit=" J"
                                tickFormatter={(value) => new Intl.NumberFormat('en-US', { notation: 'compact', compactDisplay: 'short' }).format(value)}
                                label={{ value: 'Energy (J)', angle: -90, position: 'insideLeft' }}
                            />
                            <Tooltip formatter={(value: number) => [value.toLocaleString(), 'Energy']} />
                            <Legend verticalAlign="top"/>
                            <Area 
                                type="monotone" 
                                dataKey="energy"
                                name="Impact Energy"
                                stroke="#82ca9d"
                                fill="#82ca9d"
                                fillOpacity={0.3}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                   )}
                   {activeChart === 'comparison' && (
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={comparisonData} layout="vertical" margin={{ top: 5, right: 20, left: 30, bottom: 5 }}>
                           <CartesianGrid strokeDasharray="3 3" />
                           <XAxis type="number" tickFormatter={(value) => new Intl.NumberFormat('en-US', { notation: 'compact', compactDisplay: 'short' }).format(value)}/>
                           <YAxis type="category" dataKey="name" width={100}/>
                           <Tooltip formatter={(value: number, name) => [`${value.toLocaleString()} ${comparisonData.find(item => item.name === name)?.unit || ''}`]}/>
                           <Legend />
                           <Bar dataKey="value" name="Calculated Value">
                               {comparisonData.map((entry, index) => (
                                   <Cell key={`cell-${index}`} fill={index === 0 ? '#82ca9d' : '#8884d8'} />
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