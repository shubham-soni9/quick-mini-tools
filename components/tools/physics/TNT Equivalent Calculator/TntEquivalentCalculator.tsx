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
  Cell
} from 'recharts';

// Conversion factor: 1 gram of TNT = 4184 Joules
const JOULES_PER_GRAM_TNT = 4184;

type CalculationMode = 'energy' | 'kinetic';

// Main Component for the TNT Equivalent Calculator
export default function TntEquivalentCalculator() {
  // --- State Management ---
  // Inputs
  const [mode, setMode] = useState<CalculationMode>('energy');
  const [energyJoules, setEnergyJoules] = useState<number>(1e9); // 1 GigaJoule
  const [massKg, setMassKg] = useState<number>(1000); // in kg
  const [velocityKps, setVelocityKps] = useState<number>(20); // in km/s

  // Outputs
  const [results, setResults] = useState({
    gramsTnt: 0,
    kgTnt: 0,
    tonsTnt: 0,
    kilotonsTnt: 0,
    megatonsTnt: 0,
    calculatedEnergyJoules: 0,
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateTntEquivalent = () => {
    let totalEnergyInJoules = 0;

    if (mode === 'energy') {
      if (energyJoules < 0) {
        setIsCalculated(false);
        return;
      }
      totalEnergyInJoules = energyJoules;
    } else { // mode === 'kinetic'
      if (massKg <= 0 || velocityKps < 0) {
        setIsCalculated(false);
        return;
      }
      // KE = 0.5 * m * v^2
      // Note: velocity is in km/s, convert to m/s
      const velocityMps = velocityKps * 1000;
      totalEnergyInJoules = 0.5 * massKg * Math.pow(velocityMps, 2);
    }

    if (totalEnergyInJoules <= 0) {
        setIsCalculated(false);
        return;
    }

    const grams = totalEnergyInJoules / JOULES_PER_GRAM_TNT;
    const kgs = grams / 1000;
    const tons = kgs / 1000;

    setResults({
      gramsTnt: grams,
      kgTnt: kgs,
      tonsTnt: tons,
      kilotonsTnt: tons / 1000,
      megatonsTnt: tons / 1e6,
      calculatedEnergyJoules: totalEnergyInJoules,
    });
    setIsCalculated(true);
  };
  
  // --- Data for Chart (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    
    // Data in tons of TNT
    const data = [
      { name: 'Your Calculation', value: parseFloat(results.tonsTnt.toPrecision(3)) },
      { name: '1 Tomahawk Missile', value: 0.45 }, // ~1000 lbs warhead
      { name: 'Oklahoma City Bombing', value: 2.2 }, // ~4800 lbs
      { name: 'Largest Conv. Bomb (MOAB)', value: 11 },
      { name: 'Hiroshima "Little Boy"', value: 15000 }, // 15 kilotons
      { name: 'Tsar Bomba (Largest Nuclear)', value: 50000000 }, // 50 megatons
      { name: 'Chicxulub Impactor', value: 100000000000000 }, // 100 million megatons
    ];

    return data.filter(d => d.value > 0).sort((a,b) => a.value - b.value);

  }, [isCalculated, results.tonsTnt]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setEnergyJoules(1e9);
    setMassKg(1000);
    setVelocityKps(20);
    setResults({ gramsTnt: 0, kgTnt: 0, tonsTnt: 0, kilotonsTnt: 0, megatonsTnt: 0, calculatedEnergyJoules: 0 });
    setIsCalculated(false);
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Input Method</h2>
            
            <div className="tabs tabs-boxed">
                <a className={`tab ${mode === 'energy' ? 'tab-active' : ''}`} onClick={() => setMode('energy')}>By Energy</a> 
                <a className={`tab ${mode === 'kinetic' ? 'tab-active' : ''}`} onClick={() => setMode('kinetic')}>By Kinetic Energy</a>
            </div>

            {mode === 'energy' ? (
                <div className="form-control">
                  <label className="label"><span className="label-text font-medium">Energy Released</span></label>
                  <div className="join w-full">
                    <input type="number" value={energyJoules} onChange={(e) => setEnergyJoules(Number(e.target.value))} className="input input-bordered join-item w-full" placeholder="e.g., 1e9"/>
                    <span className="join-item btn btn-ghost mr-2">Joules (J)</span>
                  </div>
                </div>
            ) : (
                <>
                 <div className="form-control">
                    <label className="label"><span className="label-text font-medium">Mass of Object</span></label>
                    <div className="join w-full">
                        <input type="number" value={massKg} onChange={(e) => setMassKg(Number(e.target.value))} className="input input-bordered join-item w-full" placeholder="e.g., 1000"/>
                        <span className="join-item btn btn-ghost mr-2">kg</span>
                    </div>
                 </div>
                 <div className="form-control">
                    <label className="label"><span className="label-text font-medium">Velocity of Object</span></label>
                    <div className="join w-full">
                        <input type="number" value={velocityKps} onChange={(e) => setVelocityKps(Number(e.target.value))} className="input input-bordered join-item w-full" placeholder="e.g., 20"/>
                        <span className="join-item btn btn-ghost mr-2">km/s</span>
                    </div>
                 </div>
                </>
            )}
            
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
                        <p>TNT equivalent is a convention for expressing the energy released in an explosion. [1] It allows the energy of diverse events, from asteroid impacts to volcanic eruptions, to be compared to the destructive power of a standard chemical explosive, trinitrotoluene (TNT). [1, 8]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Standard Convention:</strong> One gram of TNT is defined to release 4,184 Joules of energy. [1, 12] A metric ton of TNT releases 4.184 gigajoules. [1, 3]</li>
                            <li><strong>Kinetic Energy:</strong> The energy of a moving object (KE = ½mv²) can be converted to a TNT equivalent to estimate its impact energy. [2, 4, 7]</li>
                        </ul>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">TNT Mass = Energy (J) / 4184</p>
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
              <button onClick={calculateTntEquivalent} className="btn btn-primary w-full btn-lg">
                 Calculate
              </button>
              {!isCalculated && <p className="text-sm text-base-content/60 text-center mt-2">Enter parameters and click Calculate</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Equivalent TNT Yield</h3>
                {mode === 'kinetic' && (
                    <p className="text-sm text-base-content/70 mt-1">
                        Calculated from a kinetic energy of {results.calculatedEnergyJoules.toExponential(3)} J.
                    </p>
                )}
                <div className="space-y-3 mt-2">
                  <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                    <div className="font-medium">Grams (g):</div><div className="font-mono text-right">{results.gramsTnt.toLocaleString(undefined, {maximumFractionDigits: 2})} g</div>
                    <div className="font-medium">Kilograms (kg):</div><div className="font-mono text-right">{results.kgTnt.toLocaleString(undefined, {maximumFractionDigits: 3})} kg</div>
                    <div className="font-medium">Tons (t):</div><div className="font-mono text-right">{results.tonsTnt.toLocaleString(undefined, {maximumFractionDigits: 4})} t</div>
                    <div className="font-medium">Kilotons (kt):</div><div className="font-mono text-right">{results.kilotonsTnt.toExponential(3)} kt</div>
                    <div className="font-medium">Megatons (Mt):</div><div className="font-mono text-right">{results.megatonsTnt.toExponential(3)} Mt</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                 <h3 className="card-title text-base mb-2">Comparison of Explosive Yields</h3>
                <div className="h-72 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                         <BarChart 
                            data={chartData} 
                            layout="vertical" 
                            margin={{ top: 5, right: 30, left: 20, bottom: 20 }}
                            barCategoryGap="10%"
                         >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis 
                                type="number" 
                                scale="log" 
                                domain={['auto', 'auto']}
                                tickFormatter={(tick) => tick.toExponential()}
                                label={{ value: 'Tons of TNT (Log Scale)', position: 'insideBottom', offset: -10 }}
                            />
                            <YAxis type="category" dataKey="name" width={120} />
                            <Tooltip formatter={(value: number) => [`${value.toLocaleString()} tons`]}/>
                            <Legend verticalAlign="top"/>
                            <Bar dataKey="value" name="Equivalent Yield">
                                {chartData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.name === 'Your Calculation' ? '#8884d8' : '#82ca9d'} />
                                ))}
                            </Bar>
                        </BarChart>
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