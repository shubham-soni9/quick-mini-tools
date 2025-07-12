"use client";

import { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

const CeramicTileCalculator = () => {
  // --- State Management ---
  const [roomLength, setRoomLength] = useState<number>(10);
  const [roomWidth, setRoomWidth] = useState<number>(10);
  const [tileLength, setTileLength] = useState<number>(12); // in inches
  const [tileWidth, setTileWidth] = useState<number>(12); // in inches
  const [wastePercentage, setWastePercentage] = useState<number>(10); // Default 10% waste
  const [tilePricePerSqFt, setTilePricePerSqFt] = useState<number>(3.50); // Default price

  // Outputs
  const [tilesNeeded, setTilesNeeded] = useState<string | null>(null);
  const [totalSqFt, setTotalSqFt] = useState<string | null>(null);
  const [estimatedCost, setEstimatedCost] = useState<string | null>(null);
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateTiles = () => {
    // Validate inputs
    if (roomLength <= 0 || roomWidth <= 0 || tileLength <= 0 || tileWidth <= 0 || wastePercentage < 0 || wastePercentage > 100 || tilePricePerSqFt <= 0) {
      setError('Please enter positive values for all dimensions and price, and a waste percentage between 0 and 100.');
      setIsCalculated(false);
      return;
    }
    setError('');

    const roomAreaSqFt = roomLength * roomWidth; // Room area in square feet
    const tileAreaSqIn = tileLength * tileWidth; // Single tile area in square inches
    const tileAreaSqFt = tileAreaSqIn / 144; // Single tile area in square feet (1 sq ft = 144 sq in)

    // Calculate base tiles needed
    let neededTiles = roomAreaSqFt / tileAreaSqFt;

    // Add waste percentage
    neededTiles *= (1 + wastePercentage / 100);

    // Round up to the nearest whole tile
    const finalTiles = Math.ceil(neededTiles);
    const finalTotalSqFt = finalTiles * tileAreaSqFt; // Total square footage of tiles purchased
    const finalCost = finalTotalSqFt * tilePricePerSqFt;

    setTilesNeeded(finalTiles.toFixed(0));
    setTotalSqFt(finalTotalSqFt.toFixed(2));
    setEstimatedCost(finalCost.toFixed(2));
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated || !tilesNeeded || !estimatedCost) return [];
    return [
      { name: 'Tiles Needed', value: Number(tilesNeeded), color: 'hsl(var(--p))' },
      { name: 'Estimated Cost ($)', value: Number(estimatedCost), color: 'hsl(var(--s))' },
    ];
  }, [isCalculated, tilesNeeded, estimatedCost]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setRoomLength(10);
    setRoomWidth(10);
    setTileLength(12);
    setTileWidth(12);
    setWastePercentage(10);
    setTilePricePerSqFt(3.50);
    setTilesNeeded(null);
    setTotalSqFt(null);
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
            <h2 className="card-title">Room & Tile Dimensions</h2>
            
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
                placeholder="e.g., 10" 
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

            {/* Tile Length */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Tile Length (inches)</span>
              </label>
              <input 
                type="number" 
                value={tileLength} 
                onChange={(e) => setTileLength(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 12" 
                min="0"
              />
            </div>

            {/* Tile Width */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Tile Width (inches)</span>
              </label>
              <input 
                type="number" 
                value={tileWidth} 
                onChange={(e) => setTileWidth(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 12" 
                min="0"
              />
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

            {/* Tile Price Per Sq Ft */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Tile Price per Sq Ft ($)</span>
                <span className="label-text-alt text-base-content/60">Material cost only</span>
              </label>
              <input 
                type="number" 
                value={tilePricePerSqFt} 
                onChange={(e) => setTilePricePerSqFt(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 3.50" 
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
                  <p>This calculator estimates the number of ceramic tiles needed for a room, the total square footage of tiles, and their approximate material cost.</p>
                  <ul className="list-disc list-inside">
                    <li><strong>Room Area:</strong> Calculated as Length × Width (in sq ft).</li>
                    <li><strong>Tile Area:</strong> Calculated as Length × Width (in sq in), then converted to sq ft.</li>
                    <li><strong>Waste:</strong> An additional percentage is added to account for cuts, irregular room shapes, and breakage.</li>
                    <li><strong>Cost:</strong> Based on the calculated total square footage of tiles and the price per square foot.</li>
                  </ul>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Tiles Needed = (Room Area Sq Ft / Tile Area Sq Ft) × (1 + Waste %)</p>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Total Sq Ft = Tiles Needed × Tile Area Sq Ft</p>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Estimated Cost = Total Sq Ft × Price per Sq Ft</p>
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
              <button onClick={calculateTiles} className="btn btn-primary w-full btn-lg">
                Calculate Tile Requirements
              </button>
              {error && <p className="text-sm text-error text-center mt-2">Error: {error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter room and tile dimensions to calculate requirements</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Estimated Tile Requirements</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Tiles Needed:</span>
                    <span className="font-bold text-primary">{tilesNeeded} tiles</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Sq Ft of Tiles:</span>
                    <span className="font-bold text-accent">{totalSqFt} sq ft</span>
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
                <h3 className="card-title text-base">Quantity & Cost Visualization</h3>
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

export default CeramicTileCalculator;