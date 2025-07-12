"use client";

import { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

const ConcreteStairsCalculator = () => {
  // --- State Management ---
  const [numSteps, setNumSteps] = useState<number>(10);
  const [riserHeight, setRiserHeight] = useState<number>(7); // in inches
  const [treadDepth, setTreadDepth] = useState<number>(11); // in inches
  const [stairWidth, setStairWidth] = useState<number>(36); // in inches
  const [wastePercentage, setWastePercentage] = useState<number>(5); // Default 5% waste
  const [concretePricePerYard, setConcretePricePerYard] = useState<number>(120); // Default price per cubic yard

  // Outputs
  const [volumeCubicFeet, setVolumeCubicFeet] = useState<string | null>(null);
  const [volumeCubicYards, setVolumeCubicYards] = useState<string | null>(null);
  const [estimatedCost, setEstimatedCost] = useState<string | null>(null);
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateStairs = () => {
    setError('');
    setIsCalculated(false);

    // Input validation
    if (numSteps <= 0 || riserHeight <= 0 || treadDepth <= 0 || stairWidth <= 0) {
      setError('Number of steps, riser height, tread depth, and stair width must be positive numbers.');
      return;
    }
    if (wastePercentage < 0 || wastePercentage > 100 || concretePricePerYard <= 0) {
      setError('Waste percentage must be between 0 and 100, and concrete price must be positive.');
      return;
    }

    // Convert dimensions to feet
    const riserHeightFt = riserHeight / 12;
    const treadDepthFt = treadDepth / 12;
    const stairWidthFt = stairWidth / 12;

    // Calculate volume of one step (simplified as a rectangular prism)
    // Note: This is a simplification. Actual concrete stairs often have a continuous base.
    // For a more accurate calculation, one might consider the total rise and run to form a ramp-like base.
    // However, for typical step-by-step volume, this approximation is common for material estimation.
    const volumePerStep = riserHeightFt * treadDepthFt * stairWidthFt;

    let totalVolumeCubicFeet = volumePerStep * numSteps;

    // Add waste percentage
    totalVolumeCubicFeet *= (1 + wastePercentage / 100);

    // Convert cubic feet to cubic yards (1 cubic yard = 27 cubic feet)
    const finalConcreteCubicYards = totalVolumeCubicFeet / 27;
    const finalCost = finalConcreteCubicYards * concretePricePerYard;

    setVolumeCubicFeet(totalVolumeCubicFeet.toFixed(2));
    setVolumeCubicYards(finalConcreteCubicYards.toFixed(2));
    setEstimatedCost(finalCost.toFixed(2));
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated || !volumeCubicYards || !estimatedCost) return [];
    return [
      { name: 'Concrete Volume (Cubic Yards)', value: Number(volumeCubicYards), color: 'hsl(var(--p))' },
      { name: 'Estimated Cost ($)', value: Number(estimatedCost), color: 'hsl(var(--s))' },
    ];
  }, [isCalculated, volumeCubicYards, estimatedCost]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setNumSteps(10);
    setRiserHeight(7);
    setTreadDepth(11);
    setStairWidth(36);
    setWastePercentage(5);
    setConcretePricePerYard(120);
    setVolumeCubicFeet(null);
    setVolumeCubicYards(null);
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
            <h2 className="card-title">Stair Dimensions</h2>
            
            {/* Number of Steps */}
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

            {/* Riser Height */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Riser Height (inches)</span>
                <span className="label-text-alt text-base-content/60">Vertical part of step</span>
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

            {/* Tread Depth */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Tread Depth (inches)</span>
                <span className="label-text-alt text-base-content/60">Horizontal part of step</span>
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

            {/* Stair Width */}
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
                  <p>This calculator estimates the amount of concrete needed for a set of stairs and its approximate material cost.</p>
                  <ul className="list-disc list-inside">
                    <li><strong>Volume Calculation:</strong> Based on the number of steps, riser height, tread depth, and stair width.</li>
                    <li><strong>Units:</strong> Inputs in inches and feet, converted to cubic feet, then to cubic yards (1 cubic yard = 27 cubic feet).</li>
                    <li><strong>Waste:</strong> An additional percentage is added to account for spills, uneven forms, and minor errors.</li>
                    <li><strong>Cost:</strong> Based on the calculated volume in cubic yards and the price per cubic yard.</li>
                  </ul>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Volume (cubic feet) = Number of Steps × (Riser Height / 12) × (Tread Depth / 12) × (Stair Width / 12)</p>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Total Volume (with waste) = Raw Volume × (1 + Waste %)</p>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Volume (cubic yards) = Total Volume (cubic feet) / 27</p>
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
              <button onClick={calculateStairs} className="btn btn-primary w-full btn-lg">
                Calculate Concrete Requirements
              </button>
              {error && <p className="text-sm text-error text-center mt-2">Error: {error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter stair dimensions to calculate concrete requirements</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Estimated Concrete Requirements</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Concrete Needed (Cubic Feet):</span>
                    <span className="font-bold text-primary">{volumeCubicFeet} cu ft</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Concrete Needed (Cubic Yards):</span>
                    <span className="font-bold text-accent">{volumeCubicYards} cu yards</span>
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

export default ConcreteStairsCalculator;