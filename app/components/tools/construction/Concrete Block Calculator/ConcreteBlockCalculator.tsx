"use client";

import { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

const ConcreteBlockCalculator = () => {
  // --- State Management ---
  const [wallLength, setWallLength] = useState<number>(20); // in feet
  const [wallHeight, setWallHeight] = useState<number>(8); // in feet
  const [blockType, setBlockType] = useState<'standard' | 'custom'>('standard');
  const [customBlockLength, setCustomBlockLength] = useState<number>(16); // in inches
  const [customBlockHeight, setCustomBlockHeight] = useState<number>(8); // in inches
  const [wastePercentage, setWastePercentage] = useState<number>(10); // Default 10% waste
  const [blockPrice, setBlockPrice] = useState<number>(1.50); // Default price per block
  const [mortarBagCoverage, setMortarBagCoverage] = useState<number>(60); // Blocks per mortar bag
  const [mortarBagPrice, setMortarBagPrice] = useState<number>(10); // Price per mortar bag

  // Outputs
  const [blocksNeeded, setBlocksNeeded] = useState<string | null>(null);
  const [mortarBagsNeeded, setMortarBagsNeeded] = useState<string | null>(null);
  const [estimatedTotalCost, setEstimatedTotalCost] = useState<string | null>(null);
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateBlocks = () => {
    // Validate inputs
    if (wallLength <= 0 || wallHeight <= 0 || wastePercentage < 0 || wastePercentage > 100 || blockPrice <= 0 || mortarBagCoverage <= 0 || mortarBagPrice <= 0) {
      setError('Please enter positive values for all dimensions, prices, and coverage, and a waste percentage between 0 and 100.');
      setIsCalculated(false);
      return;
    }
    if (blockType === 'custom' && (customBlockLength <= 0 || customBlockHeight <= 0)) {
      setError('Custom block dimensions must be positive.');
      setIsCalculated(false);
      return;
    }
    setError('');

    const wallAreaSqFt = wallLength * wallHeight; // Wall area in square feet

    let effectiveBlockAreaSqFt: number;
    if (blockType === 'standard') {
      // Standard 8x8x16 inch block, effectively covers 1.125 sq ft with 3/8 inch mortar joints
      effectiveBlockAreaSqFt = 1.125; 
    } else {
      // Custom block dimensions in inches, convert to feet and add nominal mortar joint (e.g., 0.375 inches)
      const blockLengthFt = (customBlockLength + 0.375) / 12; 
      const blockHeightFt = (customBlockHeight + 0.375) / 12;
      effectiveBlockAreaSqFt = blockLengthFt * blockHeightFt;
    }

    // Calculate base blocks needed
    let rawBlocks = wallAreaSqFt / effectiveBlockAreaSqFt;

    // Add waste percentage and round up
    const finalBlocks = Math.ceil(rawBlocks * (1 + wastePercentage / 100));

    // Calculate mortar bags needed
    const finalMortarBags = Math.ceil(finalBlocks / mortarBagCoverage);

    // Calculate costs
    const blockCost = finalBlocks * blockPrice;
    const mortarCost = finalMortarBags * mortarBagPrice;
    const totalCost = blockCost + mortarCost;

    setBlocksNeeded(finalBlocks.toFixed(0));
    setMortarBagsNeeded(finalMortarBags.toFixed(0));
    setEstimatedTotalCost(totalCost.toFixed(2));
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated || !blocksNeeded || !estimatedTotalCost) return [];
    return [
      { name: 'Blocks Needed', value: Number(blocksNeeded), color: 'hsl(var(--p))' },
      { name: 'Estimated Total Cost ($)', value: Number(estimatedTotalCost), color: 'hsl(var(--s))' },
    ];
  }, [isCalculated, blocksNeeded, estimatedTotalCost]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setWallLength(20);
    setWallHeight(8);
    setBlockType('standard');
    setCustomBlockLength(16);
    setCustomBlockHeight(8);
    setWastePercentage(10);
    setBlockPrice(1.50);
    setMortarBagCoverage(60);
    setMortarBagPrice(10);
    setBlocksNeeded(null);
    setMortarBagsNeeded(null);
    setEstimatedTotalCost(null);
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
            <h2 className="card-title">Wall & Block Details</h2>
            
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

            {/* Block Type */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Block Type</span>
              </label>
              <select 
                value={blockType} 
                onChange={(e) => setBlockType(e.target.value as 'standard' | 'custom')} 
                className="select select-bordered w-full"
              >
                <option value="standard">Standard (8x8x16 inch)</option>
                <option value="custom">Custom Dimensions</option>
              </select>
            </div>

            {/* Custom Block Dimensions (only for custom type) */}
            {blockType === 'custom' && (
              <div className="grid grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium">Custom Block Length (inches)</span>
                  </label>
                  <input 
                    type="number" 
                    value={customBlockLength} 
                    onChange={(e) => setCustomBlockLength(Number(e.target.value))} 
                    className="input input-bordered w-full" 
                    placeholder="e.g., 16" 
                    min="0"
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium">Custom Block Height (inches)</span>
                  </label>
                  <input 
                    type="number" 
                    value={customBlockHeight} 
                    onChange={(e) => setCustomBlockHeight(Number(e.target.value))} 
                    className="input input-bordered w-full" 
                    placeholder="e.g., 8" 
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
                placeholder="e.g., 10" 
                min="0"
                max="100"
              />
            </div>

            {/* Block Price */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Price per Block ($)</span>
              </label>
              <input 
                type="number" 
                value={blockPrice} 
                onChange={(e) => setBlockPrice(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 1.50" 
                min="0"
                step="0.01"
              />
            </div>

            {/* Mortar Bag Coverage */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Mortar Bag Coverage (blocks per bag)</span>
                <span className="label-text-alt text-base-content/60">Check product label</span>
              </label>
              <input 
                type="number" 
                value={mortarBagCoverage} 
                onChange={(e) => setMortarBagCoverage(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 60" 
                min="1"
              />
            </div>

            {/* Mortar Bag Price */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Price per Mortar Bag ($)</span>
              </label>
              <input 
                type="number" 
                value={mortarBagPrice} 
                onChange={(e) => setMortarBagPrice(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 10" 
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
                  <p>This calculator estimates the number of concrete blocks and mortar bags needed for a wall, along with the approximate material cost.</p>
                  <ul className="list-disc list-inside">
                    <li><strong>Wall Area:</strong> Calculated as Length × Height (in sq ft).</li>
                    <li><strong>Block Coverage:</strong> For standard 8x8x16 inch blocks, approximately 1.125 blocks cover 1 sq ft (accounting for mortar joints). Custom block coverage is calculated based on dimensions plus nominal mortar joint.</li>
                    <li><strong>Waste:</strong> An additional percentage is added to account for cuts, breakage, and errors.</li>
                    <li><strong>Mortar Coverage:</strong> Based on the number of blocks a single bag of mortar can lay.</li>
                    <li><strong>Cost:</strong> Based on the calculated quantities and prices per unit/bag.</li>
                  </ul>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Blocks Needed = (Wall Area / Effective Block Area) × (1 + Waste %)</p>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Mortar Bags = Blocks Needed / Mortar Coverage per Bag</p>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Total Cost = (Blocks Needed × Block Price) + (Mortar Bags × Mortar Price)</p>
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
              <button onClick={calculateBlocks} className="btn btn-primary w-full btn-lg">
                Calculate Block Requirements
              </button>
              {error && <p className="text-sm text-error text-center mt-2">Error: {error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter wall and block details to calculate requirements</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Estimated Material Requirements</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Concrete Blocks Needed:</span>
                    <span className="font-bold text-primary">{blocksNeeded} blocks</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Mortar Bags Needed:</span>
                    <span className="font-bold text-accent">{mortarBagsNeeded} bags</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Estimated Total Material Cost:</span>
                    <span className="font-bold text-info">${estimatedTotalCost}</span>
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
                      <Tooltip formatter={(value: number, name: string) => name === 'Estimated Total Cost ($)' ? `$${value.toLocaleString()}` : `${value.toLocaleString()}`} />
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

export default ConcreteBlockCalculator;