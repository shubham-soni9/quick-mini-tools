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
  Cell,
  AreaChart,
  Area
} from 'recharts';

// Main Component for the Recoil Energy Calculator
export default function RecoilEnergyCalculator() {
  // --- State Management ---
  // Inputs
  const [projectileMass, setProjectileMass] = useState<number>(10); // in grams
  const [firearmMass, setFirearmMass] = useState<number>(3.5); // in kg
  const [muzzleVelocity, setMuzzleVelocity] = useState<number>(800); // in m/s

  // Outputs
  const [results, setResults] = useState({
    recoilEnergy: 0,
    recoilVelocity: 0,
    projectileEnergy: 0,
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'comparison' | 'energy_vs_vel'>('comparison');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateRecoil = () => {
    // Convert projectile mass from grams to kg for calculation
    const projectileMassKg = projectileMass / 1000;

    // Validate inputs
    if (projectileMassKg <= 0 || firearmMass <= 0 || muzzleVelocity < 0) {
      setIsCalculated(false);
      return;
    }

    // 1. Calculate firearm's recoil velocity using conservation of momentum
    // (firearm_mass * firearm_velocity) = (projectile_mass * projectile_velocity)
    const recoilVel = (projectileMassKg * muzzleVelocity) / firearmMass;

    // 2. Calculate firearm's recoil energy (Kinetic Energy)
    // KE = 0.5 * m * v^2
    const recoilE = 0.5 * firearmMass * Math.pow(recoilVel, 2);
    
    // 3. Calculate projectile's kinetic energy for comparison
    const projectileE = 0.5 * projectileMassKg * Math.pow(muzzleVelocity, 2);

    setResults({
      recoilEnergy: recoilE,
      recoilVelocity: recoilVel,
      projectileEnergy: projectileE,
    });
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const comparisonData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Projectile Energy', value: parseFloat(results.projectileEnergy.toFixed(2)), unit: 'J' },
      { name: 'Recoil Energy', value: parseFloat(results.recoilEnergy.toFixed(2)), unit: 'J' },
    ];
  }, [isCalculated, results]);
  
  const energyVsVelData = useMemo(() => {
      if(!isCalculated) return [];
      const data = [];
      const points = 100;
      const maxVelocity = muzzleVelocity * 1.5 > 0 ? muzzleVelocity * 1.5 : 1000;
      const interval = maxVelocity / points;
      const projectileMassKg = projectileMass / 1000;

      for (let i = 0; i <= points; i++) {
          const v = i * interval;
          const recoilVel = (projectileMassKg * v) / firearmMass;
          const recoilE = 0.5 * firearmMass * Math.pow(recoilVel, 2);
          data.push({
              velocity: parseFloat(v.toFixed(2)),
              energy: parseFloat(recoilE.toFixed(2))
          });
      }
      return data;

  }, [isCalculated, projectileMass, firearmMass, muzzleVelocity]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setProjectileMass(10);
    setFirearmMass(3.5);
    setMuzzleVelocity(800);
    setResults({ recoilEnergy: 0, recoilVelocity: 0, projectileEnergy: 0 });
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
              <label className="label"><span className="label-text font-medium">Projectile Mass</span></label>
              <div className="join w-full">
                <input type="number" value={projectileMass} onChange={(e) => setProjectileMass(Number(e.target.value))} className="input input-bordered join-item w-full" placeholder="e.g., 10"/>
                <span className="join-item btn btn-ghost mr-2">grams</span>
              </div>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Firearm Mass</span></label>
              <div className="join w-full">
                <input type="number" value={firearmMass} onChange={(e) => setFirearmMass(Number(e.target.value))} className="input input-bordered join-item w-full" placeholder="e.g., 3.5"/>
                <span className="join-item btn btn-ghost mr-2">kg</span>
              </div>
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Muzzle Velocity of Projectile</span></label>
              <div className="join w-full">
                <input type="number" value={muzzleVelocity} onChange={(e) => setMuzzleVelocity(Number(e.target.value))} className="input input-bordered join-item w-full" placeholder="e.g., 800"/>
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
                        <p>Recoil is the backward momentum of a gun when it is discharged. [1] This calculator determines the firearm's recoil energy, which is the kinetic energy it gains due to the recoil velocity. [2, 4]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Conservation of Momentum:</strong> In a closed system, the total momentum before and after the gun is fired is zero. The forward momentum of the projectile and gases equals the backward momentum of the gun. [1, 3]</li>
                            <li><strong>Recoil Energy:</strong> This is the energy that the shooter's body must absorb. [4] It is a key factor in the perceived "kick" of a firearm. [5]</li>
                        </ul>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">V<sub>gun</sub> = (m<sub>proj</sub> × V<sub>proj</sub>) / m<sub>gun</sub></p>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">KE<sub>recoil</sub> = ½m<sub>gun</sub>V<sub>gun</sub>²</p>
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
              <button onClick={calculateRecoil} className="btn btn-primary w-full btn-lg">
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
                    <span className="text-base-content/70">Recoil Energy:</span>
                    <span className="font-bold text-primary">{results.recoilEnergy.toFixed(3)} J</span>
                  </div>
                  <div className="divider my-0"></div>
                   <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Recoil Velocity:</span>
                    <span className="font-semibold">{results.recoilVelocity.toFixed(3)} m/s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Projectile Energy:</span>
                    <span className="font-semibold">{results.projectileEnergy.toLocaleString(undefined, { maximumFractionDigits: 0 })} J</span>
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
                    <a className={`tab ${activeChart === 'comparison' ? 'tab-active' : ''}`} onClick={() => setActiveChart('comparison')}>Energy Comparison</a> 
                    <a className={`tab ${activeChart === 'energy_vs_vel' ? 'tab-active' : ''}`} onClick={() => setActiveChart('energy_vs_vel')}>Recoil vs. Projectile Velocity</a>
                  </div>
                
                <div className="h-72 mt-4">
                   {activeChart === 'comparison' && (
                     <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={comparisonData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                           <CartesianGrid strokeDasharray="3 3" />
                           <XAxis dataKey="name" />
                           <YAxis label={{ value: 'Energy (J)', angle: -90, position: 'insideLeft' }}/>
                           <Tooltip formatter={(value: number, name, props) => [`${value.toLocaleString()} ${props.payload.unit}`]}/>
                           <Legend />
                           <Bar dataKey="value" name="Energy">
                               {comparisonData.map((entry, index) => (
                                   <Cell key={`cell-${index}`} fill={index === 0 ? '#82ca9d' : '#8884d8'} />
                               ))}
                           </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                   )}
                   {activeChart === 'energy_vs_vel' && (
                    <ResponsiveContainer width="100%" height="100%">
                         <AreaChart data={energyVsVelData} margin={{ top: 5, right: 30, left: 10, bottom: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis 
                                type="number"
                                dataKey="velocity" 
                                name="Projectile Velocity"
                                unit=" m/s" 
                                domain={['dataMin', 'dataMax']}
                                label={{ value: 'Projectile Velocity (m/s)', position: 'insideBottom', offset: -10 }}/>
                            <YAxis 
                                name="Recoil Energy"
                                unit=" J"
                                label={{ value: 'Recoil Energy (J)', angle: -90, position: 'insideLeft' }}
                            />
                            <Tooltip formatter={(value: number) => [value.toFixed(2), 'Recoil Energy']} />
                            <Legend verticalAlign="top"/>
                            <Area 
                                type="monotone" 
                                dataKey="energy"
                                name="Recoil Energy"
                                stroke="#ff7300"
                                fill="#ff7300"
                                fillOpacity={0.3}
                            />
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