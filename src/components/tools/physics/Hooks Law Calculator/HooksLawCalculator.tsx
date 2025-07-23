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
  ReferenceLine,
} from 'recharts';

// --- Type Definitions ---
type CalculationMode = 'force' | 'springConstant' | 'displacement';

type HooksLawCalculatorProps = {
  initialSpringConstant?: number;
  initialDisplacement?: number;
};

// --- Main Component ---
export default function HooksLawCalculator({ 
  initialSpringConstant = 200, 
  initialDisplacement = 0.25
}: HooksLawCalculatorProps) {
  // --- State Management ---
  // Inputs & Calculation Mode
  const [mode, setMode] = useState<CalculationMode>('force');
  const [force, setForce] = useState<number>(50);
  const [springConstant, setSpringConstant] = useState<number>(initialSpringConstant);
  const [displacement, setDisplacement] = useState<number>(initialDisplacement);

  // Outputs
  const [results, setResults] = useState({
    calculatedValue: 0,
    potentialEnergy: 0,
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'force_vs_disp' | 'energy_vs_disp'>('force_vs_disp');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateHookesLaw = () => {
    let calcValue = 0;
    let energy = 0;
    
    // Using absolute values for calculation, sign is contextual
    const absForce = Math.abs(force);
    const absK = Math.abs(springConstant);
    const absX = Math.abs(displacement);

    try {
        switch (mode) {
          case 'force':
            if (absK <= 0) { throw new Error("Spring constant must be positive."); }
            calcValue = absK * absX; // F = kx
            energy = 0.5 * absK * Math.pow(absX, 2);
            break;
          case 'springConstant':
            if (absX <= 0) { throw new Error("Displacement cannot be zero."); }
            calcValue = absForce / absX; // k = F/x
            energy = 0.5 * calcValue * Math.pow(absX, 2);
            break;
          case 'displacement':
            if (absK <= 0) { throw new Error("Spring constant must be positive."); }
            calcValue = absForce / absK; // x = F/k
            energy = 0.5 * absK * Math.pow(calcValue, 2);
            break;
        }
        setResults({ calculatedValue: calcValue, potentialEnergy: energy });
        setIsCalculated(true);
    } catch(e) {
        setIsCalculated(false);
        console.error(e);
    }
  };

  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    
    const data = [];
    const points = 100;

    const k = mode === 'springConstant' ? results.calculatedValue : springConstant;
    const x_max = mode === 'displacement' ? results.calculatedValue * 1.5 : Math.abs(displacement) * 1.5;

    if (k <= 0 || x_max === 0) return [];
    
    const interval = (2 * x_max) / points;

    for (let i = 0; i <= points; i++) {
        const x = -x_max + i * interval;
        const f = k * x; // Note: We keep the sign for the force chart
        const e = 0.5 * k * Math.pow(x, 2);
        data.push({ 
            displacement: parseFloat(x.toFixed(3)), 
            force: parseFloat(f.toFixed(3)),
            energy: parseFloat(e.toFixed(3)),
        });
    }
    return data;
  }, [isCalculated, results, springConstant, displacement, mode]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setForce(50);
    setSpringConstant(initialSpringConstant);
    setDisplacement(initialDisplacement);
    setResults({ calculatedValue: 0, potentialEnergy: 0 });
    setIsCalculated(false);
  };
  
  const getChartDetails = () => {
    if(activeChart === 'force_vs_disp') {
      return { dataKey: 'force', name: 'Force', yLabel: 'Force (N)' };
    }
    return { dataKey: 'energy', name: 'Potential Energy', yLabel: 'Energy (J)' };
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/f5">
          <div className="card-body space-y-4">
            <h2 className="card-title">System Parameters</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Solve for</span></label>
              <select value={mode} onChange={(e) => setMode(e.target.value as CalculationMode)} className="select select-bordered">
                <option value="force">Force (F)</option>
                <option value="springConstant">Spring Constant (k)</option>
                <option value="displacement">Displacement (x)</option>
              </select>
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Force (F)</span></label>
              <div className="join w-full"><input type="number" value={force} onChange={(e) => setForce(Number(e.target.value))} disabled={mode === 'force'} className="input input-bordered join-item w-full" /><span className="join-item btn btn-ghost mr-2">N</span></div>
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Spring Constant (k)</span></label>
              <div className="join w-full"><input type="number" value={springConstant} onChange={(e) => setSpringConstant(Number(e.target.value))} disabled={mode === 'springConstant'} className="input input-bordered join-item w-full" /><span className="join-item btn btn-ghost mr-2">N/m</span></div>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Displacement (x)</span></label>
              <div className="join w-full"><input type="number" value={displacement} onChange={(e) => setDisplacement(Number(e.target.value))} disabled={mode === 'displacement'} className="input input-bordered join-item w-full" /><span className="join-item btn btn-ghost mr-2">m</span></div>
              <label className="label"><span className="label-text-alt">Distance stretched or compressed from equilibrium.</span></label>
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
                        <p>Hooke's Law states that the force (F) needed to extend or compress a spring by some distance (x) is directly proportional to that distance. [1, 2] This is a fundamental principle of physics and elasticity.</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Restoring Force:</strong> The force exerted by the spring is a "restoring force" as it always acts in the opposite direction of the displacement, trying to return to its equilibrium position. [3, 4] This is why the formal equation is F = -kx.</li>
                            <li><strong>Spring Constant (k):</strong> A measure of the spring's stiffness. A higher k value means a stiffer spring. [1, 5]</li>
                            <li><strong>Elastic Potential Energy:</strong> The energy stored in the spring due to its deformation. [6, 7]</li>
                        </ul>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">F = -kx</p>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">PE = ½kx²</p>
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
              <button onClick={calculateHookesLaw} className="btn btn-primary w-full btn-lg">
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
                    <span className="text-base-content/70">
                        {mode === 'force' && "Restoring Force (Magnitude):"}
                        {mode === 'springConstant' && "Spring Constant:"}
                        {mode === 'displacement' && "Displacement:"}
                    </span>
                    <span className="font-bold text-primary">
                        {results.calculatedValue.toFixed(3)} 
                        {mode === 'force' && " N"}
                        {mode === 'springConstant' && " N/m"}
                        {mode === 'displacement' && " m"}
                    </span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Potential Energy:</span>
                    <span className="font-semibold">{results.potentialEnergy.toFixed(3)} J</span>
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
                    <a className={`tab ${activeChart === 'force_vs_disp' ? 'tab-active' : ''}`} onClick={() => setActiveChart('force_vs_disp')}>Force vs. Displacement</a> 
                    <a className={`tab ${activeChart === 'energy_vs_disp' ? 'tab-active' : ''}`} onClick={() => setActiveChart('energy_vs_disp')}>Energy vs. Displacement</a>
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
                                label={{ value: "Displacement (m)", position: 'insideBottom', offset: -10 }}/>
                            <YAxis 
                                name={getChartDetails().name}
                                label={{ value: getChartDetails().yLabel, angle: -90, position: 'insideLeft' }}
                                domain={['auto', 'auto']}
                            />
                            <Tooltip formatter={(value: number) => [value.toLocaleString()]} />
                            <Legend verticalAlign="top"/>
                            <ReferenceLine y={0} stroke="#b0b0b0" strokeDasharray="3 3" />
                            <ReferenceLine x={0} stroke="#b0b0b0" strokeDasharray="3 3" />
                            <Area 
                                type="monotone" 
                                dataKey={getChartDetails().dataKey}
                                name={getChartDetails().name}
                                stroke={activeChart === 'force_vs_disp' ? '#8884d8' : '#82ca9d'}
                                fill={activeChart === 'force_vs_disp' ? '#8884d8' : '#82ca9d'}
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