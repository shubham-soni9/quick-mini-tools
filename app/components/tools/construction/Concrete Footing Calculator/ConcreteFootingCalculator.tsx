"use client";

import { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

const ConcreteFootingCalculator = () => {
  // --- State Management ---
  const [footingType, setFootingType] = useState<'strip' | 'isolated'>('strip');
  const [numFootings, setNumFootings] = useState<number>(1); // for isolated footings
  const [length, setLength] = useState<number>(20); // in feet (for strip footing or isolated footing length)
  const [width, setWidth] = useState<number>(2); // in feet (for strip footing or isolated footing width)
  const [thickness, setThickness] = useState<number>(12); // in inches
  const [wastePercentage, setWastePercentage] = useState<number>(5); // Default 5% waste
  const [concretePricePerYard, setConcretePricePerYard] = useState<number>(120); // Default price per cubic yard

  // Outputs
  const [concreteCubicFeet, setConcreteCubicFeet] = useState<string | null>(null);
  const [concreteCubicYards, setConcreteCubicYards] = useState<string | null>(null);
  const [estimatedCost, setEstimatedCost] = useState<string | null>(null);
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateFooting = () => {
    setError('');
    setIsCalculated(false);

    let volumeCubicFeet = 0;

    // Input validation and volume calculation based on footing type
    if (length <= 0 || width <= 0 || thickness <= 0) {
      setError('Length, width, and thickness must be positive numbers.');
      return;
    }
    if (footingType === 'isolated' && numFootings <= 0) {
      setError('Number of footings must be a positive number.');
      return;
    }
    if (wastePercentage < 0 || wastePercentage > 100 || concretePricePerYard <= 0) {
      setError('Waste percentage must be between 0 and 100, and concrete price must be positive.');
      return;
    }

    const thicknessFt = thickness / 12; // Convert inches to feet

    if (footingType === 'strip') {
      volumeCubicFeet = length * width * thicknessFt;
    } else { // isolated
      volumeCubicFeet = numFootings * length * width * thicknessFt;
    }

    // Add waste percentage
    volumeCubicFeet *= (1 + wastePercentage / 100);

    // Convert cubic feet to cubic yards (1 cubic yard = 27 cubic feet)
    const finalConcreteCubicYards = volumeCubicFeet / 27;
    const finalCost = finalConcreteCubicYards * concretePricePerYard;

    setConcreteCubicFeet(volumeCubicFeet.toFixed(2));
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
    setFootingType('strip');
    setNumFootings(1);
    setLength(20);
    setWidth(2);
    setThickness(12);
    setWastePercentage(5);
    setConcretePricePerYard(120);
    setConcreteCubicFeet(null);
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
            <h2 className="card-title">Footing Details</h2>
            
            {/* Footing Type */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Footing Type</span>
              </label>
              <select 
                value={footingType} 
                onChange={(e) => setFootingType(e.target.value as 'strip' | 'isolated')} 
                className="select select-bordered w-full"
              >
                <option value="strip">Strip Footing (Continuous)</option>
                <option value="isolated">Isolated Footing (Individual)</option>
              </select>
            </div>

            {/* Number of Footings (for isolated type) */}
            {footingType === 'isolated' && (
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Number of Isolated Footings</span>
                </label>
                <input 
                  type="number" 
                  value={numFootings} 
                  onChange={(e) => setNumFootings(Number(e.target.value))} 
                  className="input input-bordered w-full" 
                  placeholder="e.g., 1" 
                  min="1"
                />
              </div>
            )}

            {/* Length */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Length (feet)</span>
                <span className="label-text-alt text-base-content/60">{footingType === 'strip' ? 'Total length of strip footing' : 'Length of each isolated footing'}</span>
              </label>
              <input 
                type="number" 
                value={length} 
                onChange={(e) => setLength(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 20" 
                min="0"
              />
            </div>

            {/* Width */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Width (feet)</span>
                <span className="label-text-alt text-base-content/60">{footingType === 'strip' ? 'Width of strip footing' : 'Width of each isolated footing'}</span>
              </label>
              <input 
                type="number" 
                value={width} 
                onChange={(e) => setWidth(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 2" 
                min="0"
              />
            </div>

            {/* Thickness */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Thickness (inches)</span>
              </label>
              <input 
                type="number" 
                value={thickness} 
                onChange={(e) => setThickness(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 12" 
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
                  <p>This calculator estimates the amount of concrete needed for strip or isolated footings and its approximate material cost.</p>
                  <ul className="list-disc list-inside">
                    <li><strong>Volume Calculation:</strong> Based on the footing's dimensions (Length × Width × Thickness).</li>
                    <li><strong>Units:</strong> Inputs in feet and inches, converted to cubic feet, then to cubic yards (1 cubic yard = 27 cubic feet).</li>
                    <li><strong>Waste:</strong> An additional percentage is added to account for uneven excavation, spills, and minor errors.</li>
                    <li><strong>Cost:</strong> Based on the calculated volume in cubic yards and the price per cubic yard.</li>
                  </ul>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Volume (cubic feet) = Length × Width × (Thickness / 12) × (1 + Waste %)</p>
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
              <button onClick={calculateFooting} className="btn btn-primary w-full btn-lg">
                Calculate Footing Requirements
              </button>
              {error && <p className="text-sm text-error text-center mt-2">Error: {error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter footing details to calculate concrete requirements</p>}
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
                    <span className="font-bold text-primary">{concreteCubicFeet} cu ft</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Concrete Needed (Cubic Yards):</span>
                    <span className="font-bold text-accent">{concreteCubicYards} cu yards</span>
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

export default ConcreteFootingCalculator;