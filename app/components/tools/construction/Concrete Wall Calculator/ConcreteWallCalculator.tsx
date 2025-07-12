"use client";

import { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

const ConcreteWallCalculator = () => {
  // --- State Management ---
  const [wallLength, setWallLength] = useState<number>(20); // in feet
  const [wallHeight, setWallHeight] = useState<number>(8); // in feet
  const [wallThickness, setWallThickness] = useState<number>(8); // in inches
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

  const calculateWall = () => {
    setError('');
    setIsCalculated(false);

    // Input validation
    if (wallLength <= 0 || wallHeight <= 0 || wallThickness <= 0) {
      setError('Wall length, height, and thickness must be positive numbers.');
      return;
    }
    if (wastePercentage < 0 || wastePercentage > 100 || concretePricePerYard <= 0) {
      setError('Waste percentage must be between 0 and 100, and concrete price must be positive.');
      return;
    }

    const wallThicknessFt = wallThickness / 12; // Convert inches to feet

    let volumeCubicFeetRaw = wallLength * wallHeight * wallThicknessFt;

    // Add waste percentage
    const totalVolumeCubicFeet = volumeCubicFeetRaw * (1 + wastePercentage / 100);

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
    setWallLength(20);
    setWallHeight(8);
    setWallThickness(8);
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
            <h2 className="card-title">Wall Dimensions</h2>
            
            {/* Wall Length */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Wall Length (feet)</span>
              </label>
              <input 
                type="number" 
                value={wallLength} 
                onChange={(e) => setWallLength(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 20" 
                min="0"
              />
            </div>

            {/* Wall Height */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Wall Height (feet)</span>
              </label>
              <input 
                type="number" 
                value={wallHeight} 
                onChange={(e) => setWallHeight(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 8" 
                min="0"
              />
            </div>

            {/* Wall Thickness */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Wall Thickness (inches)</span>
              </label>
              <input 
                type="number" 
                value={wallThickness} 
                onChange={(e) => setWallThickness(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 8" 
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
                  <p>This calculator estimates the amount of concrete needed for a rectangular wall and its approximate material cost.</p>
                  <ul className="list-disc list-inside">
                    <li><strong>Volume Calculation:</strong> Based on the wall's length, height, and thickness.</li>
                    <li><strong>Units:</strong> Inputs in feet and inches, converted to cubic feet, then to cubic yards (1 cubic yard = 27 cubic feet).</li>
                    <li><strong>Waste:</strong> An additional percentage is added to account for spills, uneven forms, and minor errors.</li>
                    <li><strong>Cost:</strong> Based on the calculated volume in cubic yards and the price per cubic yard.</li>
                  </ul>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Volume (cubic feet) = Length × Height × (Thickness / 12) × (1 + Waste %)</p>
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
              <button onClick={calculateWall} className="btn btn-primary w-full btn-lg">
                Calculate Wall Requirements
              </button>
              {error && <p className="text-sm text-error text-center mt-2">Error: {error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter wall dimensions to calculate concrete requirements</p>}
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

export default ConcreteWallCalculator;