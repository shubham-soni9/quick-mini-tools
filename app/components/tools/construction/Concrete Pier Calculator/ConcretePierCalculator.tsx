"use client";

import { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

const ConcretePierCalculator = () => {
  // --- State Management ---
  const [pierShape, setPierShape] = useState<'circular' | 'square'>('circular');
  const [numPiers, setNumPiers] = useState<number>(1);
  const [diameter, setDiameter] = useState<number>(12); // in inches (for circular)
  const [sideLength, setSideLength] = useState<number>(12); // in inches (for square)
  const [height, setHeight] = useState<number>(4); // in feet
  const [concreteDensity, setConcreteDensity] = useState<number>(150); // in lbs/cubic foot
  const [wastePercentage, setWastePercentage] = useState<number>(5); // Default 5% waste
  const [concretePricePerYard, setConcretePricePerYard] = useState<number>(120); // Default price per cubic yard

  // Outputs
  const [volumeCubicFeet, setVolumeCubicFeet] = useState<string | null>(null);
  const [volumeCubicYards, setVolumeCubicYards] = useState<string | null>(null);
  const [weightLbs, setWeightLbs] = useState<string | null>(null);
  const [estimatedCost, setEstimatedCost] = useState<string | null>(null);
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculatePierProperties = () => {
    setError('');
    setIsCalculated(false);

    if (numPiers <= 0 || height <= 0 || concreteDensity <= 0 || wastePercentage < 0 || wastePercentage > 100 || concretePricePerYard <= 0) {
      setError('All input values must be positive numbers, and waste percentage between 0 and 100.');
      return;
    }

    let singlePierVolumeCubicFeet = 0;
    const heightFt = height; // Height is already in feet

    if (pierShape === 'circular') {
      if (diameter <= 0) {
        setError('Diameter must be a positive number for a circular pier.');
        return;
      }
      const radiusFt = (diameter / 2) / 12; // Convert inches to feet
      singlePierVolumeCubicFeet = Math.PI * radiusFt * radiusFt * heightFt;
    } else { // square
      if (sideLength <= 0) {
        setError('Side length must be a positive number for a square pier.');
        return;
      }
      const sideLengthFt = sideLength / 12; // Convert inches to feet
      singlePierVolumeCubicFeet = sideLengthFt * sideLengthFt * heightFt;
    }

    let totalVolumeCubicFeet = singlePierVolumeCubicFeet * numPiers;

    // Add waste percentage
    totalVolumeCubicFeet *= (1 + wastePercentage / 100);

    const finalVolumeCubicYards = totalVolumeCubicFeet / 27; // 1 cubic yard = 27 cubic feet
    const finalWeightLbs = totalVolumeCubicFeet * concreteDensity;
    const finalCost = finalVolumeCubicYards * concretePricePerYard;

    setVolumeCubicFeet(totalVolumeCubicFeet.toFixed(2));
    setVolumeCubicYards(finalVolumeCubicYards.toFixed(2));
    setWeightLbs(finalWeightLbs.toFixed(2));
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
    setPierShape('circular');
    setNumPiers(1);
    setDiameter(12);
    setSideLength(12);
    setHeight(4);
    setConcreteDensity(150);
    setWastePercentage(5);
    setConcretePricePerYard(120);
    setVolumeCubicFeet(null);
    setVolumeCubicYards(null);
    setWeightLbs(null);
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
            <h2 className="card-title">Pier Details</h2>
            
            {/* Number of Piers */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Number of Piers</span>
              </label>
              <input 
                type="number" 
                value={numPiers} 
                onChange={(e) => setNumPiers(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 1" 
                min="1"
              />
            </div>

            {/* Pier Shape */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Pier Shape</span>
              </label>
              <select 
                value={pierShape} 
                onChange={(e) => setPierShape(e.target.value as 'circular' | 'square')} 
                className="select select-bordered w-full"
              >
                <option value="circular">Circular</option>
                <option value="square">Square</option>
              </select>
            </div>

            {/* Circular Pier Input */}
            {pierShape === 'circular' && (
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
            )}

            {/* Square Pier Input */}
            {pierShape === 'square' && (
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Side Length (inches)</span>
                </label>
                <input 
                  type="number" 
                  value={sideLength} 
                  onChange={(e) => setSideLength(Number(e.target.value))} 
                  className="input input-bordered w-full" 
                  placeholder="e.g., 12" 
                  min="0"
                />
              </div>
            )}

            {/* Common Height Input */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Height (feet)</span>
              </label>
              <input 
                type="number" 
                value={height} 
                onChange={(e) => setHeight(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 4" 
                min="0"
              />
            </div>

            {/* Concrete Density */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Concrete Density (lbs/cubic foot)</span>
                <span className="label-text-alt text-base-content/60">Typically 145-150 lbs/cu ft</span>
              </label>
              <input 
                type="number" 
                value={concreteDensity} 
                onChange={(e) => setConcreteDensity(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 150" 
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
                  <p>This calculator estimates the total volume and weight of concrete needed for multiple circular or square piers, along with the approximate material cost.</p>
                  <ul className="list-disc list-inside">
                    <li><strong>Volume Calculation:</strong> Based on the pier's shape, dimensions, and number of piers.</li>
                    <li><strong>Weight:</strong> Calculated using the total volume and the specified concrete density.</li>
                    <li><strong>Units:</strong> Inputs in inches and feet, converted internally for consistent calculations.</li>
                    <li><strong>Waste:</strong> An additional percentage is added to account for spills, uneven excavation, and minor errors.</li>
                    <li><strong>Cost:</strong> Based on the calculated total volume in cubic yards and the price per cubic yard.</li>
                  </ul>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Volume (circular) = Number of Piers × π × (Diameter/2)² × Height</p>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Volume (square) = Number of Piers × Side Length² × Height</p>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Total Volume (with waste) = Raw Volume × (1 + Waste %)</p>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Weight = Total Volume (cubic feet) × Density</p>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Estimated Cost = Total Volume (cubic yards) × Price per Cubic Yard</p>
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
              <button onClick={calculatePierProperties} className="btn btn-primary w-full btn-lg">
                Calculate Pier Properties
              </button>
              {error && <p className="text-sm text-error text-center mt-2">Error: {error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter pier details to calculate volume, weight, and cost</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Estimated Concrete Requirements</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Volume (Cubic Feet):</span>
                    <span className="font-bold text-primary">{volumeCubicFeet} cu ft</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Volume (Cubic Yards):</span>
                    <span className="font-bold text-accent">{volumeCubicYards} cu yards</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Estimated Weight:</span>
                    <span className="font-bold text-info">{weightLbs} lbs</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Estimated Material Cost:</span>
                    <span className="font-bold text-warning">${estimatedCost}</span>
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

export default ConcretePierCalculator;