"use client";

import { useState, useMemo } from 'react';
import {
  BarChart,
  Bar,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell
} from 'recharts';

// --- Type Definitions ---
type WeightUnit = 'kg' | 'lb';
type DistanceUnit = 'm' | 'cm' | 'in' | 'ft';

// --- Conversion Factors ---
const CONVERSIONS = {
  lb: 0.453592, // to kg
  kg: 1,
  cm: 0.01,    // to m
  m: 1,
  in: 0.0254,  // to m
  ft: 0.3048,  // to m
};

// --- Main Component ---
export default function CarCenterOfMassCalculator() {
  // --- State Management ---
  // Inputs
  const [frontWeight, setFrontWeight] = useState<number>(800);
  const [frontUnit, setFrontUnit] = useState<WeightUnit>('kg');
  const [rearWeight, setRearWeight] = useState<number>(700);
  const [rearUnit, setRearUnit] = useState<WeightUnit>('kg');
  const [wheelbase, setWheelbase] = useState<number>(2.7);
  const [wheelbaseUnit, setWheelbaseUnit] = useState<DistanceUnit>('m');

  // Outputs
  const [results, setResults] = useState({
    comDistanceFromFront: 0,
    totalWeight: 0,
    frontDistribution: 0,
    rearDistribution: 0,
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'position' | 'distribution'>('position');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateCoM = () => {
    // 1. Convert all inputs to standard SI units (kg and m)
    const frontWeightKg = frontWeight * CONVERSIONS[frontUnit];
    const rearWeightKg = rearWeight * CONVERSIONS[rearUnit];
    const wheelbaseM = wheelbase * CONVERSIONS[wheelbaseUnit];
    
    // Validate inputs
    if (frontWeightKg <= 0 || rearWeightKg <= 0 || wheelbaseM <= 0) {
      setIsCalculated(false);
      return;
    }

    const totalWeightKg = frontWeightKg + rearWeightKg;

    // 2. Calculate CoM distance from the front axle
    // Moment about front axle: (Rear Weight * Wheelbase) = (Total Weight * CoM Distance)
    const comFromFrontM = (rearWeightKg * wheelbaseM) / totalWeightKg;
    
    // 3. Calculate weight distribution
    const frontDist = (frontWeightKg / totalWeightKg) * 100;
    const rearDist = (rearWeightKg / totalWeightKg) * 100;

    setResults({
      comDistanceFromFront: comFromFrontM,
      totalWeight: totalWeightKg,
      frontDistribution: frontDist,
      rearDistribution: rearDist,
    });
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const positionalChartData = useMemo(() => {
    if (!isCalculated) return [];
    const wheelbaseM = wheelbase * CONVERSIONS[wheelbaseUnit];
    return [
        { x: 0, y: 1, z: 1, name: 'Front Axle' },
        { x: results.comDistanceFromFront, y: 1, z: 2, name: 'Center of Mass' },
        { x: wheelbaseM, y: 1, z: 1, name: 'Rear Axle' },
    ];
  }, [isCalculated, results.comDistanceFromFront, wheelbase, wheelbaseUnit]);
  
  const distributionChartData = useMemo(() => {
      if(!isCalculated) return [];
      return [
          { name: 'Front', percentage: parseFloat(results.frontDistribution.toFixed(1)) },
          { name: 'Rear', percentage: parseFloat(results.rearDistribution.toFixed(1)) },
      ]
  }, [isCalculated, results.frontDistribution, results.rearDistribution]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setFrontWeight(800);
    setFrontUnit('kg');
    setRearWeight(700);
    setRearUnit('kg');
    setWheelbase(2.7);
    setWheelbaseUnit('m');
    setResults({ comDistanceFromFront: 0, totalWeight: 0, frontDistribution: 0, rearDistribution: 0 });
    setIsCalculated(false);
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/f5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Vehicle Parameters</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Weight on Front Axle</span></label>
              <div className="flex gap-2">
                <input type="number" value={frontWeight} onChange={(e) => setFrontWeight(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={frontUnit} onChange={(e) => setFrontUnit(e.target.value as WeightUnit)} className="select select-bordered">
                  <option value="kg">kg</option>
                  <option value="lb">lb</option>
                </select>
              </div>
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Weight on Rear Axle</span></label>
              <div className="flex gap-2">
                <input type="number" value={rearWeight} onChange={(e) => setRearWeight(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={rearUnit} onChange={(e) => setRearUnit(e.target.value as WeightUnit)} className="select select-bordered">
                  <option value="kg">kg</option>
                  <option value="lb">lb</option>
                </select>
              </div>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Wheelbase</span></label>
              <div className="flex gap-2">
                <input type="number" value={wheelbase} onChange={(e) => setWheelbase(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={wheelbaseUnit} onChange={(e) => setWheelbaseUnit(e.target.value as DistanceUnit)} className="select select-bordered">
                  <option value="m">meters</option>
                  <option value="cm">cm</option>
                  <option value="in">inches</option>
                  <option value="ft">feet</option>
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
                        <p>A car's center of mass (CoM), or center of gravity, is the theoretical point where the entire weight of the vehicle can be considered to act. [1] Its position is critical for vehicle dynamics, affecting stability, cornering, and braking performance. [2]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Balance Point:</strong> A lower CoM generally improves handling and reduces the risk of rollover. [3] The front-to-back position affects traction and balance during acceleration and braking. [4]</li>
                            <li><strong>Calculation Method:</strong> This tool finds the longitudinal CoM by using the principle of moments, based on the weights measured at the front and rear axles. [5]</li>
                        </ul>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">CoM = (Weight<sub>Rear</sub> × Wheelbase) / Total Weight</p>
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
              <button onClick={calculateCoM} className="btn btn-primary w-full btn-lg">
                 Calculate Center of Mass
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
                    <span className="text-base-content/70">CoM from Front Axle:</span>
                    <span className="font-bold text-primary">{results.comDistanceFromFront.toFixed(3)} m</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Weight Distribution:</span>
                    <span className="font-semibold">{results.frontDistribution.toFixed(1)}% / {results.rearDistribution.toFixed(1)}%</span>
                  </div>
                   <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Weight:</span>
                    <span className="font-semibold">{results.totalWeight.toFixed(2)} kg</span>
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
                    <a className={`tab ${activeChart === 'position' ? 'tab-active' : ''}`} onClick={() => setActiveChart('position')}>Positional View</a> 
                    <a className={`tab ${activeChart === 'distribution' ? 'tab-active' : ''}`} onClick={() => setActiveChart('distribution')}>Distribution View</a>
                  </div>
                
                <div className="h-72 mt-4">
                    {activeChart === 'position' && (
                        <ResponsiveContainer width="100%" height="100%">
                             <ScatterChart margin={{ top: 20, right: 30, bottom: 20, left: 10 }}>
                                <CartesianGrid />
                                <XAxis 
                                    type="number" 
                                    dataKey="x" 
                                    name="distance" 
                                    unit="m" 
                                    domain={[ -0.1, Math.ceil(wheelbase * CONVERSIONS[wheelbaseUnit])]}
                                    label={{ value: "Distance from Front Axle (m)", position: "insideBottom", offset: -10 }}
                                />
                                <YAxis type="number" dataKey="y" name="height" hide={true} domain={[0, 2]}/>
                                <ZAxis dataKey="z" range={[60, 400]}/>
                                <Tooltip cursor={{ strokeDasharray: '3 3' }} formatter={(value, name) => [name === 'x' ? `${value} m` : null]}/>
                                <Legend verticalAlign='top' />
                                <Scatter name="Axles and CoM" data={positionalChartData} fill="#8884d8">
                                    {positionalChartData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.name === 'Center of Mass' ? '#ff7300' : '#8884d8'} />
                                    ))}
                                </Scatter>
                            </ScatterChart>
                        </ResponsiveContainer>
                    )}
                   {activeChart === 'distribution' && (
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={distributionChartData} layout="vertical" margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                               <CartesianGrid strokeDasharray="3 3" />
                               <XAxis type="number" unit="%"/>
                               <YAxis type="category" dataKey="name" width={50}/>
                               <Tooltip formatter={(value:number) => [`${value}%`]}/>
                               <Legend verticalAlign="top"/>
                               <Bar dataKey="percentage" name="Weight Distribution">
                                   {distributionChartData.map((entry, index) => (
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