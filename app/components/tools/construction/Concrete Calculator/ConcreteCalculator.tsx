"use client";

import { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

const ConcreteCalculator = () => {
  // --- State Management ---
  const [projectType, setProjectType] = useState<'slab' | 'footing' | 'column' | 'stairs'>('slab');
  const [length, setLength] = useState<number>(10); // in feet
  const [width, setWidth] = useState<number>(10); // in feet
  const [thickness, setThickness] = useState<number>(4); // in inches (for slab/footing)
  const [diameter, setDiameter] = useState<number>(12); // in inches (for column)
  const [height, setHeight] = useState<number>(8); // in feet (for column)
  const [numSteps, setNumSteps] = useState<number>(10); // for stairs
  const [riserHeight, setRiserHeight] = useState<number>(7); // in inches (for stairs)
  const [treadDepth, setTreadDepth] = useState<number>(11); // in inches (for stairs)
  const [stairWidth, setStairWidth] = useState<number>(36); // in inches (for stairs)
  const [wastePercentage, setWastePercentage] = useState<number>(5); // Default 5% waste
  const [concretePricePerYard, setConcretePricePerYard] = useState<number>(120); // Default price per cubic yard

  // Outputs
  const [concreteCubicYards, setConcreteCubicYards] = useState<string | null>(null);
  const [estimatedCost, setEstimatedCost] = useState<string | null>(null);
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateConcrete = () => {
    setError('');
    setIsCalculated(false);

    let volumeCubicFeet = 0;

    // Input validation and volume calculation based on project type
    switch (projectType) {
      case 'slab':
        if (length <= 0 || width <= 0 || thickness <= 0) {
          setError('Length, width, and thickness must be positive numbers for a slab.');
          return;
        }
        volumeCubicFeet = length * width * (thickness / 12); // Convert inches to feet
        break;
      case 'footing':
        if (length <= 0 || width <= 0 || thickness <= 0) {
          setError('Length, width, and thickness must be positive numbers for a footing.');
          return;
        }
        volumeCubicFeet = length * width * (thickness / 12); // Convert inches to feet
        break;
      case 'column':
        if (diameter <= 0 || height <= 0) {
          setError('Diameter and height must be positive numbers for a column.');
          return;
        }
        const radiusFt = (diameter / 2) / 12; // Convert inches to feet
        volumeCubicFeet = Math.PI * radiusFt * radiusFt * height;
        break;
      case 'stairs':
        if (numSteps <= 0 || riserHeight <= 0 || treadDepth <= 0 || stairWidth <= 0) {
          setError('Number of steps, riser height, tread depth, and stair width must be positive numbers for stairs.');
          return;
        }
        // Volume of one step (assuming a rectangular prism for simplicity)
        const riserHeightFt = riserHeight / 12;
        const treadDepthFt = treadDepth / 12;
        const stairWidthFt = stairWidth / 12;
        volumeCubicFeet = numSteps * riserHeightFt * treadDepthFt * stairWidthFt;
        break;
      default:
        setError('Invalid project type selected.');
        return;
    }

    if (wastePercentage < 0 || wastePercentage > 100 || concretePricePerYard <= 0) {
      setError('Waste percentage must be between 0 and 100, and concrete price must be positive.');
      return;
    }

    // Add waste percentage
    volumeCubicFeet *= (1 + wastePercentage / 100);

    // Convert cubic feet to cubic yards (1 cubic yard = 27 cubic feet)
    const finalConcreteCubicYards = volumeCubicFeet / 27;
    const finalCost = finalConcreteCubicYards * concretePricePerYard;

    setConcreteCubicYards(finalConcreteCubicYards.toFixed(2));
    setEstimatedCost(finalCost.toFixed(2));
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated || !concreteCubicYards || !estimatedCost) return [];
    return [
      { name: 'Concrete Volume (Cubic Yards)', value: Number(concreteCubicYards), color: 'hsl(var(--p))' },
      { name: 'Estimated Cost ($)', value: Number(estimatedCost), color: 'hsl(var(--s))' },
    ];
  }, [isCalculated, concreteCubicYards, estimatedCost]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setProjectType('slab');
    setLength(10);
    setWidth(10);
    setThickness(4);
    setDiameter(12);
    setHeight(8);
    setNumSteps(10);
    setRiserHeight(7);
    setTreadDepth(11);
    setStairWidth(36);
    setWastePercentage(5);
    setConcretePricePerYard(120);
    setConcreteCubicYards(null);
    setEstimatedCost(null);
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Project Details</h2>
            
            {/* Project Type */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Project Type</span>
              </label>
              <select 
                value={projectType} 
                onChange={(e) => setProjectType(e.target.value as 'slab' | 'footing' | 'column' | 'stairs')} 
                className="select select-bordered w-full"
              >
                <option value="slab">Slab</option>
                <option value="footing">Footing</option>
                <option value="column">Column (Circular)</option>
                <option value="stairs">Stairs</option>
              </select>
            </div>

            {/* Slab/Footing Inputs */}
            {(projectType === 'slab' || projectType === 'footing') && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium">Length (feet)</span>
                  </label>
                  <input 
                    type="number" 
                    value={length} 
                    onChange={(e) => setLength(Number(e.target.value))} 
                    className="input input-bordered w-full" 
                    placeholder="e.g., 10" 
                    min="0"
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium">Width (feet)</span>
                  </label>
                  <input 
                    type="number" 
                    value={width} 
                    onChange={(e) => setWidth(Number(e.target.value))} 
                    className="input input-bordered w-full" 
                    placeholder="e.g., 10" 
                    min="0"
                  />
                </div>
                <div className="form-control col-span-full">
                  <label className="label">
                    <span className="label-text font-medium">Thickness (inches)</span>
                  </label>
                  <input 
                    type="number" 
                    value={thickness} 
                    onChange={(e) => setThickness(Number(e.target.value))} 
                    className="input input-bordered w-full" 
                    placeholder="e.g., 4" 
                    min="0"
                  />
                </div>
              </div>
            )}

            {/* Column Inputs */}
            {projectType === 'column' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium">Diameter (inches)</span>
                  </label>
                  <input 
                    type="number" 
                    value={diameter} 
                    onChange={(e) => setDiameter(Number(e.target.value))} 
                    className="input input-bordered w-full" 
                    placeholder="e.g., 12" 
                    min="0"
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium">Height (feet)</span>
                  </label>
                  <input 
                    type="number" 
                    value={height} 
                    onChange={(e) => setHeight(Number(e.target.value))} 
                    className="input input-bordered w-full" 
                    placeholder="e.g., 8" 
                    min="0"
                  />
                </div>
              </div>
            )}

            {/* Stairs Inputs */}
            {projectType === 'stairs' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium">Number of Steps</span>
                  </label>
                  <input 
                    type="number" 
                    value={numSteps} 
                    onChange={(e) => setNumSteps(Number(e.target.value))} 
                    className="input input-bordered w-full" 
                    placeholder="e.g., 10" 
                    min="0"
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium">Riser Height (inches)</span>
                  </label>
                  <input 
                    type="number" 
                    value={riserHeight} 
                    onChange={(e) => setRiserHeight(Number(e.target.value))} 
                    className="input input-bordered w-full" 
                    placeholder="e.g., 7" 
                    min="0"
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium">Tread Depth (inches)</span>
                  </label>
                  <input 
                    type="number" 
                    value={treadDepth} 
                    onChange={(e) => setTreadDepth(Number(e.target.value))} 
                    className="input input-bordered w-full" 
                    placeholder="e.g., 11" 
                    min="0"
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium">Stair Width (inches)</span>
                  </label>
                  <input 
                    type="number" 
                    value={stairWidth} 
                    onChange={(e) => setStairWidth(Number(e.target.value))} 
                    className="input input-bordered w-full" 
                    placeholder="e.g., 36" 
                    min="0"
                  />
                </div>
              </div>
            )}

            {/* Waste Percentage */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Waste Percentage (%)</span>
                <span className="label-text-alt text-base-content/60">Typically 5-10%</span>
              </label>
              <input 
                type="number" 
                value={wastePercentage} 
                onChange={(e) => setWastePercentage(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 5" 
                min="0"
                max="100"
              />
            </div>

            {/* Concrete Price Per Cubic Yard */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Concrete Price per Cubic Yard ($)</span>
                <span className="label-text-alt text-base-content/60">Material cost only</span>
              </label>
              <input 
                type="number" 
                value={concretePricePerYard} 
                onChange={(e) => setConcretePricePerYard(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 120" 
                min="0"
                step="0.01"
              />
            </div>
            
            {/* Action Buttons */}
            <div className="flex justify-end">
              <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                Clear All
              </button>
            </div>

            {/* About Section */}
            <div className="py-2">
              <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start px-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
                About this tool
              </button>
              {showAbout && (
                <div className="text-sm text-base-content/70 p-2 space-y-2">
                  <p>This calculator estimates the amount of concrete needed for various projects (slabs, footings, columns, stairs) and its approximate material cost.</p>
                  <ul className="list-disc list-inside">
                    <li><strong>Volume Calculation:</strong> Based on the geometry of the selected project type.</li>
                    <li><strong>Units:</strong> Inputs in feet and inches, converted to cubic feet, then to cubic yards (1 cubic yard = 27 cubic feet).</li>
                    <li><strong>Waste:</strong> An additional percentage is added to account for spills, uneven subgrades, and minor errors.</li>
                    <li><strong>Cost:</strong> Based on the calculated volume in cubic yards and the price per cubic yard.</li>
                  </ul>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Volume (cubic feet) = V_project × (1 + Waste %)</p>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Volume (cubic yards) = Volume (cubic feet) / 27</p>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Estimated Cost = Volume (cubic yards) × Price per Cubic Yard</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Charts */}
        <div className="flex-1 space-y-4 lg:pl-4">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateConcrete} className="btn btn-primary w-full btn-lg">
                Calculate Concrete Requirements
              </button>
              {error && <p className="text-sm text-error text-center mt-2">Error: {error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter project details to calculate concrete requirements</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Estimated Concrete Requirements</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Concrete Needed:</span>
                    <span className="font-bold text-primary">{concreteCubicYards} cubic yards</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Estimated Material Cost:</span>
                    <span className="font-bold text-info">${estimatedCost}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Volume & Cost Visualization</h3>
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip formatter={(value: number, name: string) => name === 'Estimated Cost ($)' ? `$${value.toLocaleString()}` : `${value.toLocaleString()}`} />
                      <Legend />
                      <Bar dataKey="value" name="Value">
                        {
                          chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))
                        }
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
};

export default ConcreteCalculator;