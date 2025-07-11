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

// --- Type Definitions ---
type ForceUnit = 'N' | 'kN' | 'lbf';
type AreaUnit = 'm2' | 'cm2' | 'in2' | 'ft2';

// --- Conversion Factors to SI units ---
const FORCE_CONVERSIONS = {
  N: 1,
  kN: 1000,
  lbf: 4.44822, // pound-force to Newtons
};
const AREA_CONVERSIONS = {
  m2: 1,
  cm2: 0.0001,
  in2: 0.00064516,
  ft2: 0.092903,
};
const PASCAL_CONVERSIONS = {
  kPa: 0.001,
  MPa: 1e-6,
  psi: 0.000145038, // pounds per square inch
  atm: 9.86923e-6, // standard atmospheres
  bar: 1e-5,
};

// --- Main Component ---
export default function PressureCalculator() {
  // --- State Management ---
  // Inputs
  const [force, setForce] = useState<number>(100);
  const [forceUnit, setForceUnit] = useState<ForceUnit>('N');
  const [area, setArea] = useState<number>(1);
  const [areaUnit, setAreaUnit] = useState<AreaUnit>('m2');

  // Outputs
  const [results, setResults] = useState({
    Pa: 0, kPa: 0, MPa: 0, psi: 0, atm: 0, bar: 0,
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'pressure_vs_force' | 'pressure_vs_area'>('pressure_vs_force');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculatePressure = () => {
    // 1. Convert inputs to SI units (Newtons and m^2)
    const forceInN = force * FORCE_CONVERSIONS[forceUnit];
    const areaInM2 = area * AREA_CONVERSIONS[areaUnit];

    // Validate inputs
    if (force < 0 || area <= 0) {
      setIsCalculated(false);
      return;
    }

    // 2. Calculate pressure in Pascals (N/m^2)
    const pressureInPa = forceInN / areaInM2;
    
    // 3. Convert Pascals to all other result units
    const newResults = {
        Pa: pressureInPa,
        kPa: pressureInPa * PASCAL_CONVERSIONS.kPa,
        MPa: pressureInPa * PASCAL_CONVERSIONS.MPa,
        psi: pressureInPa * PASCAL_CONVERSIONS.psi,
        atm: pressureInPa * PASCAL_CONVERSIONS.atm,
        bar: pressureInPa * PASCAL_CONVERSIONS.bar,
    };

    setResults(newResults);
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    
    const data = [];
    const points = 100;
    const forceInN = force * FORCE_CONVERSIONS[forceUnit];
    const areaInM2 = area * AREA_CONVERSIONS[areaUnit];

    if (activeChart === 'pressure_vs_force') {
      const maxForce = forceInN * 1.5 > 0 ? forceInN * 1.5 : 100;
      const interval = maxForce / points;
      for (let i = 0; i <= points; i++) {
        const f = i * interval;
        const pressure = f / areaInM2;
        data.push({ xValue: parseFloat(f.toFixed(2)), pressure: parseFloat(pressure.toFixed(2)) });
      }
    } else { // activeChart === 'pressure_vs_area'
      const maxArea = areaInM2 * 1.5 > 0.1 ? areaInM2 * 1.5 : 1;
      const interval = maxArea / points;
      for (let i = 1; i <= points; i++) { // Start i=1 to avoid division by zero
        const a = i * interval;
        const pressure = forceInN / a;
        data.push({ xValue: parseFloat(a.toFixed(3)), pressure: parseFloat(pressure.toFixed(2)) });
      }
    }
    return data;
  }, [isCalculated, force, forceUnit, area, areaUnit, activeChart]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setForce(100);
    setForceUnit('N');
    setArea(1);
    setAreaUnit('m2');
    setResults({ Pa: 0, kPa: 0, MPa: 0, psi: 0, atm: 0, bar: 0 });
    setIsCalculated(false);
  };
  
  const getChartDetails = () => {
    if(activeChart === 'pressure_vs_force') {
      return { xLabel: 'Force (N)', yLabel: 'Pressure (Pa)', name: 'Pressure vs. Force' };
    }
    return { xLabel: 'Area (m²)', yLabel: 'Pressure (Pa)', name: 'Pressure vs. Area' };
  };

  const formatResult = (value: number) => {
    if (!isFinite(value)) return 'N/A';
    if (Math.abs(value) > 0 && Math.abs(value) < 1e-4) return value.toExponential(3);
    return value.toLocaleString(undefined, { maximumFractionDigits: 4 });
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
              <label className="label"><span className="label-text font-medium">Force (F)</span></label>
              <div className="flex gap-2">
                <input type="number" value={force} onChange={(e) => setForce(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={forceUnit} onChange={(e) => setForceUnit(e.target.value as ForceUnit)} className="select select-bordered">
                  <option value="N">Newtons (N)</option>
                  <option value="kN">Kilonewtons (kN)</option>
                  <option value="lbf">Pound-force (lbf)</option>
                </select>
              </div>
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Area (A)</span></label>
              <div className="flex gap-2">
                <input type="number" value={area} onChange={(e) => setArea(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={areaUnit} onChange={(e) => setAreaUnit(e.target.value as AreaUnit)} className="select select-bordered">
                  <option value="m2">m²</option>
                  <option value="cm2">cm²</option>
                  <option value="in2">in²</option>
                  <option value="ft2">ft²</option>
                </select>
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
                        <p>Pressure is defined as the physical force exerted on an object's surface. [1, 2] The force is applied perpendicular to the surface and is measured per unit of area. [1]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Key Principle:</strong> Pressure is inversely proportional to area. A given force applied over a smaller area results in a higher pressure, like the point of a nail. [3]</li>
                            <li><strong>Units:</strong> The SI unit for pressure is the Pascal (Pa), which is equal to one Newton per square meter (N/m²). [2, 4] Other common units include psi, bar, and atmospheres. [4, 5]</li>
                        </ul>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">P = F / A</p>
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
              <button onClick={calculatePressure} className="btn btn-primary w-full btn-lg">
                 Calculate Pressure
              </button>
              {!isCalculated && <p className="text-sm text-base-content/60 text-center mt-2">Enter parameters and click Calculate</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Pressure Results</h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3 mt-2 text-sm">
                    {Object.entries(results).map(([unit, value]) => (
                        <div key={unit} className="flex justify-between items-center p-2 rounded-md">
                            <span className="font-medium">{unit}:</span>
                            <span className="font-mono text-right">{formatResult(value)}</span>
                        </div>
                    ))}
                 </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                 <div className="tabs tabs-boxed">
                    <a className={`tab ${activeChart === 'pressure_vs_force' ? 'tab-active' : ''}`} onClick={() => setActiveChart('pressure_vs_force')}>Pressure vs. Force</a> 
                    <a className={`tab ${activeChart === 'pressure_vs_area' ? 'tab-active' : ''}`} onClick={() => setActiveChart('pressure_vs_area')}>Pressure vs. Area</a>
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
                                name="Pressure"
                                unit=" Pa"
                                tickFormatter={(value) => new Intl.NumberFormat('en-US', { notation: 'compact', compactDisplay: 'short' }).format(value)}
                                label={{ value: getChartDetails().yLabel, angle: -90, position: 'insideLeft' }}
                            />
                            <Tooltip formatter={(value: number, name, props) => [`${value.toLocaleString()} Pa`]} />
                            <Legend verticalAlign="top"/>
                            <Area 
                                type="monotone" 
                                dataKey="pressure"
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