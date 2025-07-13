"use client";

import { useState, useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
  Label
} from 'recharts';

export default function SidingCalculator() {
  const [wallLength, setWallLength] = useState<number>(20);
  const [wallHeight, setWallHeight] = useState<number>(10);
  const [numWalls, setNumWalls] = useState<number>(4);
  const [numWindows, setNumWindows] = useState<number>(5);
  const [numDoors, setNumDoors] = useState<number>(2);
  const [sidingWidth, setSidingWidth] = useState<number>(0.67); // in feet (e.g., 8 inches)
  const [sidingLength, setSidingLength] = useState<number>(12); // in feet
  const [wastePercentage, setWastePercentage] = useState<number>(10); // percentage
  const [sidingCostPerSqFt, setSidingCostPerSqFt] = useState<number>(3);

  const [results, setResults] = useState({
    totalWallArea: 0,
    sidingAreaNeeded: 0,
    numSidingPieces: 0,
    totalSidingCost: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateSiding = () => {
    if (wallLength <= 0 || wallHeight <= 0 || numWalls <= 0 || numWindows < 0 || numDoors < 0 || sidingWidth <= 0 || sidingLength <= 0 || wastePercentage < 0 || sidingCostPerSqFt < 0) {
      setError('All dimensions, counts, and percentages must be positive. Waste and cost can be zero or positive.');
      setIsCalculated(false);
      return;
    }

    setError('');

    const totalWallArea = (wallLength * wallHeight) * numWalls;
    const windowArea = numWindows * 15; // Average window size 3x5 ft = 15 sq ft
    const doorArea = numDoors * 21; // Average door size 3x7 ft = 21 sq ft

    const netArea = totalWallArea - windowArea - doorArea;
    const sidingAreaNeeded = netArea * (1 + wastePercentage / 100);

    const sidingPieceArea = sidingWidth * sidingLength;
    const numSidingPieces = sidingAreaNeeded / sidingPieceArea;

    const totalSidingCost = sidingAreaNeeded * sidingCostPerSqFt;

    setResults({
      totalWallArea: parseFloat(totalWallArea.toFixed(2)),
      sidingAreaNeeded: parseFloat(sidingAreaNeeded.toFixed(2)),
      numSidingPieces: Math.ceil(numSidingPieces),
      totalSidingCost: parseFloat(totalSidingCost.toFixed(2)),
    });
    setIsCalculated(true);
  };

  const clearAll = () => {
    setWallLength(20);
    setWallHeight(10);
    setNumWalls(4);
    setNumWindows(5);
    setNumDoors(2);
    setSidingWidth(0.67);
    setSidingLength(12);
    setWastePercentage(10);
    setSidingCostPerSqFt(3);
    setResults({
      totalWallArea: 0,
      sidingAreaNeeded: 0,
      numSidingPieces: 0,
      totalSidingCost: 0,
    });
    setIsCalculated(false);
    setError('');
  };

  const sidingData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Siding Area Needed', value: results.sidingAreaNeeded, fill: 'hsl(var(--wa))' },
      { name: 'Number of Pieces', value: results.numSidingPieces, fill: 'hsl(var(--su))' },
      { name: 'Total Siding Cost', value: results.totalSidingCost, fill: 'hsl(var(--in))' },
    ];
  }, [isCalculated, results.sidingAreaNeeded, results.numSidingPieces, results.totalSidingCost]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">House Dimensions</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text">Wall Length (feet)</span></label>
              <input type="number" value={wallLength} onChange={(e) => setWallLength(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 20" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text">Wall Height (feet)</span></label>
              <input type="number" value={wallHeight} onChange={(e) => setWallHeight(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text">Number of Walls</span></label>
              <input type="number" value={numWalls} onChange={(e) => setNumWalls(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 4" />
            </div>

            <h2 className="card-title mt-4">Openings & Siding Details</h2>

            <div className="form-control">
              <label className="label"><span className="label-text">Number of Windows</span></label>
              <input type="number" value={numWindows} onChange={(e) => setNumWindows(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text">Number of Doors</span></label>
              <input type="number" value={numDoors} onChange={(e) => setNumDoors(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 2" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text">Siding Piece Width (feet)</span></label>
              <input type="number" value={sidingWidth} onChange={(e) => setSidingWidth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.67 for 8 inches" />
              <label className="label"><span className="label-text-alt">e.g., 0.67 for 8 inches</span></label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text">Siding Piece Length (feet)</span></label>
              <input type="number" value={sidingLength} onChange={(e) => setSidingLength(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 12" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text">Waste Percentage (%)</span></label>
              <input type="number" value={wastePercentage} onChange={(e) => setWastePercentage(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" />
              <label className="label"><span className="label-text-alt">e.g., 10 for 10%</span></label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text">Siding Cost Per Square Foot ($)</span></label>
              <input type="number" value={sidingCostPerSqFt} onChange={(e) => setSidingCostPerSqFt(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 3" />
            </div>
            
            <div className="flex justify-end">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Clear All
                </button>
            </div>

            <div className="py-2">
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start px-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    About this tool
                </button>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>This Siding Calculator helps you estimate the amount of siding needed for your house and the associated material cost. It accounts for wall dimensions, windows, doors, siding piece size, and waste percentage.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateSiding} className="btn btn-primary w-full btn-lg">
                 Calculate Siding Needs
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter house dimensions and siding details to calculate requirements</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Siding Estimates</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Wall Area:</span>
                    <span className="font-bold text-primary">{results.totalWallArea.toFixed(2)} sq ft</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Siding Area Needed (incl. waste):</span>
                    <span className="font-bold text-accent">{results.sidingAreaNeeded.toFixed(2)} sq ft</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Number of Siding Pieces:</span>
                    <span className="font-bold text-info">{results.numSidingPieces} pieces</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Siding Material Cost:</span>
                    <span className="font-bold text-success">${results.totalSidingCost.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title">Siding Breakdown</h3>
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={sidingData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis>
                        <Label value="Value" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip formatter={(value: number, name: string) => name === 'Siding Area Needed' ? `${value.toFixed(2)} sq ft` : name === 'Number of Pieces' ? `${value} pieces` : `${value.toFixed(2)}`} />
                      <Legend />
                      <Bar dataKey="value" name="Siding Value">
                        {
                          sidingData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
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
}