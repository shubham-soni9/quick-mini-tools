"use client";

import { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

const CarpetCalculator = () => {
  // --- State Management ---
  const [roomLength, setRoomLength] = useState<number>(12);
  const [roomWidth, setRoomWidth] = useState<number>(10);
  const [wastePercentage, setWastePercentage] = useState<number>(10); // Default 10% waste
  const [carpetPricePerSqFt, setCarpetPricePerSqFt] = useState<number>(2.50); // Default price

  // Outputs
  const [carpetSqFtNeeded, setCarpetSqFtNeeded] = useState<string | null>(null);
  const [carpetSqYardsNeeded, setCarpetSqYardsNeeded] = useState<string | null>(null);
  const [estimatedCost, setEstimatedCost] = useState<string | null>(null);
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateCarpet = () => {
    // Validate inputs
    if (roomLength <= 0 || roomWidth <= 0 || wastePercentage < 0 || wastePercentage > 100 || carpetPricePerSqFt <= 0) {
      setError('Please enter positive values for dimensions and price, and a waste percentage between 0 and 100.');
      setIsCalculated(false);
      return;
    }
    setError('');

    const roomAreaSqFt = roomLength * roomWidth;
    const areaWithWasteSqFt = roomAreaSqFt * (1 + wastePercentage / 100);
    const areaWithWasteSqYards = areaWithWasteSqFt / 9; // 1 square yard = 9 square feet
    const cost = areaWithWasteSqFt * carpetPricePerSqFt;

    setCarpetSqFtNeeded(areaWithWasteSqFt.toFixed(2));
    setCarpetSqYardsNeeded(areaWithWasteSqYards.toFixed(2));
    setEstimatedCost(cost.toFixed(2));
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated || !carpetSqFtNeeded || !estimatedCost) return [];
    return [
      { name: 'Carpet Area (sq ft)', value: Number(carpetSqFtNeeded), color: 'hsl(var(--p))' },
      { name: 'Estimated Cost ($)', value: Number(estimatedCost), color: 'hsl(var(--s))' }
    ];
  }, [isCalculated, carpetSqFtNeeded, estimatedCost]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setRoomLength(12);
    setRoomWidth(10);
    setWastePercentage(10);
    setCarpetPricePerSqFt(2.50);
    setCarpetSqFtNeeded(null);
    setCarpetSqYardsNeeded(null);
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
            <h2 className="card-title">Room Dimensions & Carpet Details</h2>
            
            {/* Room Length */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Room Length (feet)</span>
              </label>
              <input 
                type="number" 
                value={roomLength} 
                onChange={(e) => setRoomLength(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 12" 
                min="0"
              />
            </div>

            {/* Room Width */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Room Width (feet)</span>
              </label>
              <input 
                type="number" 
                value={roomWidth} 
                onChange={(e) => setRoomWidth(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 10" 
                min="0"
              />
            </div>

            {/* Waste Percentage */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Waste Percentage (%)</span>
                <span className="label-text-alt text-base-content/60">Typically 5-15%</span>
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

            {/* Carpet Price Per Sq Ft */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Carpet Price per Sq Ft ($)</span>
                <span className="label-text-alt text-base-content/60">Material cost only</span>
              </label>
              <input 
                type="number" 
                value={carpetPricePerSqFt} 
                onChange={(e) => setCarpetPricePerSqFt(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 2.50" 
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
                  <p>This calculator estimates the amount of carpet needed for a room in square feet and square yards, and its approximate material cost.</p>
                  <ul className="list-disc list-inside">
                    <li><strong>Room Area:</strong> Calculated as Length × Width.</li>
                    <li><strong>Waste:</strong> An additional percentage is added to account for cuts, irregular room shapes, and pattern matching.</li>
                    <li><strong>Conversion:</strong> 1 square yard = 9 square feet.</li>
                    <li><strong>Cost:</strong> Based on the calculated area and the price per square foot.</li>
                  </ul>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Area (sq ft) = Length × Width × (1 + Waste %)</p>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Area (sq yards) = Area (sq ft) / 9</p>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Estimated Cost = Area (sq ft) × Price per Sq Ft</p>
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
              <button onClick={calculateCarpet} className="btn btn-primary w-full btn-lg">
                Calculate Carpet Requirements
              </button>
              {error && <p className="text-sm text-error text-center mt-2">Error: {error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter room dimensions and carpet details to calculate requirements</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Estimated Carpet Requirements</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Carpet Needed (Sq Ft):</span>
                    <span className="font-bold text-primary">{carpetSqFtNeeded} sq ft</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Carpet Needed (Sq Yards):</span>
                    <span className="font-bold text-accent">{carpetSqYardsNeeded} sq yards</span>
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
                <h3 className="card-title text-base">Area & Cost Visualization</h3>
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip formatter={(value: number, name: string) => name === 'Estimated Cost ($)' ? `$${value.toLocaleString()}` : `${value.toLocaleString()} units`} />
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

export default CarpetCalculator;