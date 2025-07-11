"use client";

import { useState, useMemo } from 'react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

// Main Component for the Elastic Potential Energy Calculator
export default function ElasticPotentialEnergyCalculator() {
  // --- State Management ---
  // Inputs
  const [springConstant, setSpringConstant] = useState<number>(100); // in N/m
  const [displacement, setDisplacement] = useState<number>(0.5); // in m

  // Outputs
  const [results, setResults] = useState({
    potentialEnergy: 0,
    restoringForce: 0,
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'energy_vs_disp' | 'force_vs_disp'>('energy_vs_disp');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateEnergy = () => {
    // Validate inputs
    if (springConstant <= 0) {
      setIsCalculated(false);
      return;
    }

    // Elastic Potential Energy formula: PE_s = 0.5 * k * x^2
    const energy = 0.5 * springConstant * Math.pow(displacement, 2);

    // Restoring Force (Hooke's Law): F = -k * x
    const force = -springConstant * displacement;

    setResults({
      potentialEnergy: energy,
      restoringForce: force,
    });
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    
    const data = [];
    const points = 100;
    const maxDisplacement = Math.abs(displacement) * 1.5;
    const interval = (2 * maxDisplacement) / points; // Range from -max to +max

    for (let i = 0; i <= points; i++) {
        const x = -maxDisplacement + i * interval;
        const energy = 0.5 * springConstant * Math.pow(x, 2);
        const force = -springConstant * x;
        data.push({ 
            displacement: parseFloat(x.toFixed(2)), 
            energy: parseFloat(energy.toFixed(2)),
            force: parseFloat(force.toFixed(2))
        });
    }
    return data;
  }, [isCalculated, springConstant, displacement]);


  // --- UI Helper Functions ---
  const clearAll = () => {
    setSpringConstant(100);
    setDisplacement(0.5);
    setResults({ potentialEnergy: 0, restoringForce: 0 });
    setIsCalculated(false);
  };

  const getChartDetails = () => {
      if(activeChart === 'energy_vs_disp') {
          return {
              dataKey: 'energy',
              name: 'Potential Energy',
              unit: 'J',
              label: 'Potential Energy (J)',
              stroke: '#82ca9d'
          }
      }
      return {
          dataKey: 'force',
          name: 'Restoring Force',
          unit: 'N',
          label: 'Restoring Force (N)',
          stroke: '#8884d8'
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
              <label className="label"><span className="label-text font-medium">Spring Constant (k)</span></label>
              <div className="join w-full">
                <input type="number" value={springConstant} onChange={(e) => setSpringConstant(Number(e.target.value))} className="input input-bordered join-item w-full" placeholder="e.g., 100"/>
                <span className="join-item btn btn-ghost mr-2">N/m</span>
              </div>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Displacement from Equilibrium (x)</span></label>
              <div className="join w-full">
                <input type="number" value={displacement} onChange={(e) => setDisplacement(Number(e.target.value))} className="input input-bordered join-item w-full" placeholder="e.g., 0.5"/>
                <span className="join-item btn btn-ghost mr-2">m</span>
              </div>
              <label className="label">
                <span className="label-text-alt">Use a negative value for compression.</span>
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
                        <p>Elastic potential energy is the energy stored in an elastic object, like a spring, as a result of its being stretched or compressed. [1, 2, 3] It is a form of potential energy that can be converted into kinetic energy. [3, 4]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Spring Constant (k):</strong> A measure of a spring's stiffness. [5] A higher 'k' value means a stiffer spring. [5]</li>
                            <li><strong>Hooke's Law (F = -kx):</strong> States that the force needed to extend or compress a spring by some distance is directly proportional to that distance. [6, 7] The negative sign indicates it is a restoring force. [6]</li>
                        </ul>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">PEₑ = ½kx²</p>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">F = -kx</p>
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
                    <span className="text-base-content/70">Potential Energy (PEₑ):</span>
                    <span className="font-bold text-primary">{results.potentialEnergy.toFixed(3)} J</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Restoring Force (F):</span>
                    <span className="font-semibold">{results.restoringForce.toFixed(3)} N</span>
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
                    <a className={`tab ${activeChart === 'energy_vs_disp' ? 'tab-active' : ''}`} onClick={() => setActiveChart('energy_vs_disp')}>Energy vs. Displacement</a> 
                    <a className={`tab ${activeChart === 'force_vs_disp' ? 'tab-active' : ''}`} onClick={() => setActiveChart('force_vs_disp')}>Force vs. Displacement</a>
                  </div>
                
                <div className="h-72 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                         <AreaChart data={chartData} margin={{ top: 5, right: 30, left: 10, bottom: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis 
                                type="number"
                                dataKey="displacement" 
                                name="Displacement"
                                unit="m" 
                                domain={['dataMin', 'dataMax']}
                                label={{ value: 'Displacement (m)', position: 'insideBottom', offset: -10 }}/>
                            <YAxis 
                                name={getChartDetails().name}
                                unit={getChartDetails().unit}
                                label={{ value: getChartDetails().label, angle: -90, position: 'insideLeft' }}
                            />
                            <Tooltip formatter={(value, name) => [`${value} ${getChartDetails().unit}`, 'Displacement']} />
                            <Legend verticalAlign="top"/>
                            <Area 
                                type="monotone" 
                                dataKey={getChartDetails().dataKey}
                                name={getChartDetails().name}
                                stroke={getChartDetails().stroke}
                                fill={getChartDetails().stroke}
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