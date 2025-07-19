"use client";

import { useState, useMemo } from 'react';
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import { v4 as uuidv4 } from 'uuid';

// --- Type Definitions ---
interface ForceVector {
  id: string;
  magnitude: number;
  angle: number;
}

interface ChartVector {
  name: string;
  data: { x: number; y: number }[];
  color: string;
}

interface ChartData {
  vectors: ChartVector[];
  resultant: ChartVector;
}

// --- Main Component ---
export default function NetForceCalculator() {
  // --- State Management ---
  // Inputs
  const [forces, setForces] = useState<ForceVector[]>([
    { id: uuidv4(), magnitude: 10, angle: 0 },
    { id: uuidv4(), magnitude: 15, angle: 90 },
  ]);

  // Outputs
  const [results, setResults] = useState({
    netForce: 0,
    angle: 0,
    xComponent: 0,
    yComponent: 0,
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateNetForce = () => {
    let totalX = 0;
    let totalY = 0;

    for (const force of forces) {
      if (force.magnitude < 0) continue;
      const angleInRadians = force.angle * (Math.PI / 180);
      totalX += force.magnitude * Math.cos(angleInRadians);
      totalY += force.magnitude * Math.sin(angleInRadians);
    }

    const netForceMagnitude = Math.sqrt(Math.pow(totalX, 2) + Math.pow(totalY, 2));
    const netForceAngleRad = Math.atan2(totalY, totalX);
    const netForceAngleDeg = netForceAngleRad * (180 / Math.PI);

    setResults({
      netForce: netForceMagnitude,
      angle: netForceAngleDeg,
      xComponent: totalX,
      yComponent: totalY,
    });
    setIsCalculated(true);
  };

  // --- UI Handlers ---
  const handleForceChange = (id: string, field: 'magnitude' | 'angle', value: string) => {
    const numericValue = parseFloat(value);
    setForces(forces.map(f => f.id === id ? { ...f, [field]: numericValue } : f));
  };
  
  const addForce = () => {
    setForces([...forces, { id: uuidv4(), magnitude: 0, angle: 0 }]);
  };

  const removeForce = (id: string) => {
    if (forces.length > 1) {
      setForces(forces.filter(f => f.id !== id));
    }
  };

  const clearAll = () => {
    setForces([
      { id: uuidv4(), magnitude: 10, angle: 0 },
      { id: uuidv4(), magnitude: 15, angle: 90 },
    ]);
    setIsCalculated(false);
  };

  // --- Data for Chart (Memoized) ---
  const chartData: ChartData | null = useMemo(() => {
    if (!isCalculated) return null;
    
    const vectorData: ChartVector[] = forces.map((force, index) => {
      const angleRad = force.angle * (Math.PI / 180);
      const x = force.magnitude * Math.cos(angleRad);
      const y = force.magnitude * Math.sin(angleRad);
      return {
        name: `F${index + 1}`,
        data: [{ x: 0, y: 0 }, { x, y }],
        color: `#${Math.floor(Math.random()*16777215).toString(16).padStart(6, '0')}` // Random color
      };
    });
    
    const resultantData: ChartVector = {
        name: 'Net Force',
        data: [{x: 0, y: 0}, {x: results.xComponent, y: results.yComponent}],
        color: '#ff7300'
    };

    return { vectors: vectorData, resultant: resultantData };
  }, [isCalculated, forces, results]);

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/f5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Individual Forces</h2>
            
            <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
              {forces.map((force, index) => (
                <div key={force.id} className="p-4 rounded-md border border-base-300">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-medium">Force {index + 1}</h3>
                    {forces.length > 1 && (
                      <button onClick={() => removeForce(force.id)} className="btn btn-xs btn-ghost text-error">Remove</button>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <div className="form-control flex-1">
                      <label className="label py-1"><span className="label-text">Magnitude</span></label>
                      <div className="join w-full"><input type="number" value={isNaN(force.magnitude) ? '' : force.magnitude} onChange={(e) => handleForceChange(force.id, 'magnitude', e.target.value)} className="input input-sm input-bordered join-item w-full" /><span className="join-item btn btn-sm btn-ghost mr-2">N</span></div>
                    </div>
                    <div className="form-control flex-1">
                      <label className="label py-1"><span className="label-text">Angle</span></label>
                      <div className="join w-full"><input type="number" value={isNaN(force.angle) ? '' : force.angle} onChange={(e) => handleForceChange(force.id, 'angle', e.target.value)} className="input input-sm input-bordered join-item w-full" /><span className="join-item btn btn-sm btn-ghost mr-2">°</span></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button onClick={addForce} className="btn btn-sm btn-outline btn-primary">Add Force</button>

            {/* Action Buttons */}
            <div className="flex justify-end pt-4">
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
                        <p>The net force is the vector sum of all forces acting on an object. [1] It is the single force that would produce the same effect on the object's motion as all the individual forces combined. [2] If the net force is zero, the object is in equilibrium and its velocity is constant (which could be zero). [3, 4]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Vector Addition:</strong> Forces are vectors, possessing both magnitude and direction. They are added by breaking them into their x and y components. [5]</li>
                            <li><strong>Resultant Force:</strong> The magnitude and direction of the net force are found from the sum of these components using trigonometry. [5]</li>
                        </ul>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">R = √ ( (ΣF<sub>x</sub>)² + (ΣF<sub>y</sub>)² )</p>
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
              <button onClick={calculateNetForce} className="btn btn-primary w-full btn-lg">
                 Calculate Net Force
              </button>
              {!isCalculated && <p className="text-sm text-base-content/60 text-center mt-2">Enter forces and click Calculate</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Resultant Force</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Magnitude:</span>
                    <span className="font-bold text-primary">{results.netForce.toFixed(3)} N</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Angle:</span>
                    <span className="font-semibold">{results.angle.toFixed(2)}°</span>
                  </div>
                   <div className="flex justify-between items-center text-sm">
                    <span className="text-base-content/70">X Component (R<sub>x</sub>):</span>
                    <span className="font-mono">{results.xComponent.toFixed(3)} N</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-base-content/70">Y Component (R<sub>y</sub>):</span>
                    <span className="font-mono">{results.yComponent.toFixed(3)} N</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {isCalculated && chartData && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                 <h3 className="card-title text-base mb-2">Force Vector Plot</h3>
                <div className="h-80 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                         <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                            <CartesianGrid />
                            <XAxis type="number" dataKey="x" name="X" domain={['auto', 'auto']} label={{ value: "X Component", position: 'insideBottom', offset: -10 }}/>
                            <YAxis type="number" dataKey="y" name="Y" domain={['auto', 'auto']} label={{ value: "Y Component", angle: -90, position: 'insideLeft' }}/>
                            <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                            <Legend verticalAlign='top' />
                            <ReferenceLine x={0} stroke="#b0b0b0" strokeDasharray="2 2" />
                            <ReferenceLine y={0} stroke="#b0b0b0" strokeDasharray="2 2" />
                            {chartData.vectors.map((vec: ChartVector) => (
                                <Scatter key={vec.name} name={vec.name} data={vec.data} fill={vec.color} line shape="circle" />
                            ))}
                            <Scatter name={chartData.resultant.name} data={chartData.resultant.data} fill={chartData.resultant.color} line shape="circle" />
                        </ScatterChart>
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