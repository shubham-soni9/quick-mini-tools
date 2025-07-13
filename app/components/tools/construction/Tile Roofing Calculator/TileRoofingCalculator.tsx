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

export default function TileRoofingCalculator() {
  const [roofLength, setRoofLength] = useState<number>(0);
  const [roofWidth, setRoofWidth] = useState<number>(0);
  const [pitchRise, setPitchRise] = useState<number>(0);
  const [pitchRun, setPitchRun] = useState<number>(12); // Standard 12 inches run
  const [tileLength, setTileLength] = useState<number>(17); // Default tile length in inches
  const [tileWidth, setTileWidth] = useState<number>(13); // Default tile width in inches
  const [headlap, setHeadlap] = useState<number>(3); // Default headlap in inches
  const [wastePercentage, setWastePercentage] = useState<number>(0.10); // 10% waste as a default
  const [tileWeightPerSqFt, setTileWeightPerSqFt] = useState<number>(9); // Default tile weight per sq ft in lbs

  const [results, setResults] = useState({
    totalRoofArea: 0,
    numTiles: 0,
    totalWeight: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateTileRoofing = () => {
    if (roofLength <= 0 || roofWidth <= 0 || pitchRise < 0 || pitchRun <= 0 || tileLength <= 0 || tileWidth <= 0 || headlap < 0 || wastePercentage < 0 || tileWeightPerSqFt <= 0) {
      setError('Please enter valid positive numbers for all fields.');
      setIsCalculated(false);
      return;
    }

    setError('');

    // Calculate roof slope length using Pythagorean theorem
    const slopeLength = Math.sqrt(Math.pow(roofWidth / 2, 2) + Math.pow((roofWidth / 2) * (pitchRise / pitchRun), 2)) * 2;
    const actualRoofArea = roofLength * slopeLength;

    // Calculate exposed area of one tile in sq ft
    const exposedLength = (tileLength - headlap) / 12; // Convert to feet
    const exposedWidth = tileWidth / 12; // Convert to feet
    const exposedAreaPerTile = exposedLength * exposedWidth;

    const numTilesNeeded = (actualRoofArea / exposedAreaPerTile) * (1 + wastePercentage);
    const totalWeight = actualRoofArea * tileWeightPerSqFt * (1 + wastePercentage);

    setResults({
      totalRoofArea: parseFloat(actualRoofArea.toFixed(2)),
      numTiles: Math.ceil(numTilesNeeded),
      totalWeight: parseFloat(totalWeight.toFixed(2)),
    });
    setIsCalculated(true);
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Total Roof Area (sq ft)', value: results.totalRoofArea },
      { name: 'Number of Tiles', value: results.numTiles },
      { name: 'Total Weight (lbs)', value: results.totalWeight },
    ];
  }, [isCalculated, results.totalRoofArea, results.numTiles, results.totalWeight]);

  const clearAll = () => {
    setRoofLength(0);
    setRoofWidth(0);
    setPitchRise(0);
    setPitchRun(12);
    setTileLength(17);
    setTileWidth(13);
    setHeadlap(3);
    setWastePercentage(0.10);
    setTileWeightPerSqFt(9);
    setResults({ totalRoofArea: 0, numTiles: 0, totalWeight: 0 });
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Tile Roofing Inputs</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Roof Length (feet)</span></label>
              <input type="number" value={roofLength} onChange={(e) => setRoofLength(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 50" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Roof Width (feet)</span></label>
              <input type="number" value={roofWidth} onChange={(e) => setRoofWidth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 30" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Roof Pitch (Rise in inches)</span></label>
              <input type="number" value={pitchRise} onChange={(e) => setPitchRise(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 4 (for 4/12 pitch)" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Roof Pitch (Run in inches)</span></label>
              <input type="number" value={pitchRun} onChange={(e) => setPitchRun(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 12 (for 4/12 pitch)" />
            </div>

            <div className="divider">Tile Dimensions</div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Tile Length (inches)</span></label>
              <input type="number" value={tileLength} onChange={(e) => setTileLength(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 17" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Tile Width (inches)</span></label>
              <input type="number" value={tileWidth} onChange={(e) => setTileWidth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 13" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Headlap (inches)</span></label>
              <input type="number" value={headlap} onChange={(e) => setHeadlap(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 3" />
              <label className="label">
                <span className="label-text-alt">The amount one tile overlaps the next</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Waste Percentage (e.g., 0.10 for 10%)</span></label>
              <input type="number" value={wastePercentage} onChange={(e) => setWastePercentage(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.10" step="0.01" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Tile Weight per Sq Ft (lbs)</span></label>
              <input type="number" value={tileWeightPerSqFt} onChange={(e) => setTileWeightPerSqFt(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 9" />
              <label className="label">
                <span className="label-text-alt">Average weight of tile per square foot</span>
              </label>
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
                        <p>This calculator helps you estimate the amount of tile roofing material needed for your project, considering roof dimensions, pitch, tile size, headlap, and waste. It also estimates the total weight of the tile roof.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateTileRoofing} className="btn btn-primary w-full btn-lg">
                 Calculate Tile Roofing
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter dimensions to calculate tile roofing materials</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Roof Area:</span>
                    <span className="font-bold text-primary">{results.totalRoofArea} sq ft</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Number of Tiles:</span>
                    <span className="font-bold text-accent">{results.numTiles}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Weight:</span>
                    <span className="font-bold text-secondary">{results.totalWeight} lbs</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis>
                        <Label value="Quantity" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip formatter={(value: number) => value.toFixed(2)} />
                      <Legend />
                      <Bar dataKey="value" name="Quantity" fill="hsl(var(--p))">
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={index === 0 ? 'hsl(var(--wa))' : index === 1 ? 'hsl(var(--su))' : 'hsl(var(--sf))'} />
                        ))}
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