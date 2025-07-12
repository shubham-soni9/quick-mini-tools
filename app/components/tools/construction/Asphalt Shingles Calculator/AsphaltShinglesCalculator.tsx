"use client";

import { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

const AsphaltShinglesCalculator = () => {
  // --- State Management ---
  const [roofLength, setRoofLength] = useState<number>(30);
  const [roofWidth, setRoofWidth] = useState<number>(20);
  const [wastePercentage, setWastePercentage] = useState<number>(10); // Default 10% waste
  const [shingleType, setShingleType] = useState<'standard' | 'architectural'>('standard');

  // Outputs
  const [shingleBundles, setShingleBundles] = useState<string | null>(null);
  const [totalCost, setTotalCost] = useState<string | null>(null);
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // Constants for shingle coverage and cost (per bundle)
  const shingleData = {
    standard: { coverageSqFt: 100, costPerBundle: 30 }, // 1 bundle covers 100 sq ft
    architectural: { coverageSqFt: 60, costPerBundle: 50 }, // 1 bundle covers 60 sq ft
  };

  const calculateShingles = () => {
    // Validate inputs
    if (roofLength <= 0 || roofWidth <= 0 || wastePercentage < 0 || wastePercentage > 100) {
      setError('Please enter positive values for dimensions and a waste percentage between 0 and 100.');
      setIsCalculated(false);
      return;
    }
    setError('');

    const roofArea = roofLength * roofWidth; // in square feet
    const { coverageSqFt, costPerBundle } = shingleData[shingleType];

    // Calculate base bundles needed
    let bundles = roofArea / coverageSqFt;

    // Add waste percentage
    bundles *= (1 + wastePercentage / 100);

    // Round up to the nearest whole bundle
    const finalBundles = Math.ceil(bundles);
    const finalCost = finalBundles * costPerBundle;

    setShingleBundles(finalBundles.toFixed(0));
    setTotalCost(finalCost.toFixed(2));
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated || !shingleBundles || !totalCost) return [];
    return [
      { name: 'Shingle Bundles', value: Number(shingleBundles), color: 'hsl(var(--p))' },
      { name: 'Total Cost ($)', value: Number(totalCost), color: 'hsl(var(--s))' },
    ];
  }, [isCalculated, shingleBundles, totalCost]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setRoofLength(30);
    setRoofWidth(20);
    setWastePercentage(10);
    setShingleType('standard');
    setShingleBundles(null);
    setTotalCost(null);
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
            <h2 className="card-title">Roof Dimensions & Shingle Type</h2>
            
            {/* Roof Length */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Roof Length (feet)</span>
              </label>
              <input 
                type="number" 
                value={roofLength} 
                onChange={(e) => setRoofLength(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 30" 
                min="0"
              />
            </div>

            {/* Roof Width */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Roof Width (feet)</span>
              </label>
              <input 
                type="number" 
                value={roofWidth} 
                onChange={(e) => setRoofWidth(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 20" 
                min="0"
              />
            </div>

            {/* Shingle Type */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Shingle Type</span>
              </label>
              <select 
                value={shingleType} 
                onChange={(e) => setShingleType(e.target.value as 'standard' | 'architectural')} 
                className="select select-bordered w-full"
              >
                <option value="standard">Standard (3-tab)</option>
                <option value="architectural">Architectural (Laminate)</option>
              </select>
            </div>

            {/* Waste Percentage */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Waste Percentage (%)</span>
                <span className="label-text-alt text-base-content/60">Typically 10-15%</span>
              </label>
              <input 
                type="number" 
                value={wastePercentage} 
                onChange={(e) => setWastePercentage(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 10" 
                min="0"
                max="100"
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
                  <p>This calculator estimates the number of asphalt shingle bundles and their approximate cost for your roofing project.</p>
                  <ul className="list-disc list-inside">
                    <li><strong>Roof Area:</strong> Calculated as Length × Width.</li>
                    <li><strong>Shingle Coverage:</strong> Standard (3-tab) shingles typically cover 100 sq ft per bundle. Architectural (laminate) shingles typically cover 60 sq ft per bundle.</li>
                    <li><strong>Waste:</strong> An additional percentage (e.g., 10-15%) is added to account for cuts, irregular rooflines, and damage.</li>
                    <li><strong>Cost:</strong> Based on an estimated cost per bundle for each shingle type.</li>
                  </ul>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Bundles = (Roof Area / Coverage per Bundle) × (1 + Waste %)</p>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Total Cost = Bundles × Cost per Bundle</p>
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
              <button onClick={calculateShingles} className="btn btn-primary w-full btn-lg">
                Calculate Shingle Requirements
              </button>
              {error && <p className="text-sm text-error text-center mt-2">Error: {error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter roof dimensions and shingle type to calculate requirements</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Estimated Shingle Requirements</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Estimated Bundles Needed:</span>
                    <span className="font-bold text-primary">{shingleBundles} bundles</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Estimated Total Cost:</span>
                    <span className="font-bold text-accent">${totalCost}</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Roof Area:</span>
                    <span className="font-bold text-info">{roofLength * roofWidth} sq ft</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Cost & Quantity Visualization</h3>
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip formatter={(value: number, name: string) => name === 'Total Cost ($)' ? `$${value.toLocaleString()}` : `${value.toLocaleString()}`} />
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

export default AsphaltShinglesCalculator;