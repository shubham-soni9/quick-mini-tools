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
  Label
} from 'recharts';

export default function PorcelainTileCalculator() {
  const [roomLength, setRoomLength] = useState<number>(10); // in feet
  const [roomWidth, setRoomWidth] = useState<number>(10);  // in feet
  const [tileLength, setTileLength] = useState<number>(12); // in inches
  const [tileWidth, setTileWidth] = useState<number>(12);  // in inches
  const [wastePercentage, setWastePercentage] = useState<number>(10); // in percent for tile
  const [results, setResults] = useState({
    roomAreaSqFt: 0,
    tileAreaSqFt: 0,
    tilesNeededExact: 0,
    tilesNeededWithWaste: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculatePorcelainTiles = () => {
    if (roomLength <= 0 || roomWidth <= 0 || tileLength <= 0 || tileWidth <= 0 || wastePercentage < 0) {
      setError('All dimensions must be positive numbers. Waste percentage cannot be negative.');
      setIsCalculated(false);
      return;
    }
    setError('');

    // Calculate room area in square feet
    const roomAreaSqFt = roomLength * roomWidth;

    // Convert tile dimensions to feet and calculate tile area in square feet
    const tileLengthFt = tileLength / 12;
    const tileWidthFt = tileWidth / 12;
    const tileAreaSqFt = tileLengthFt * tileWidthFt;

    // Calculate exact number of tiles needed
    const tilesNeededExact = roomAreaSqFt / tileAreaSqFt;

    // Calculate total tiles needed including waste (round up to nearest whole tile)
    const tilesNeededWithWaste = Math.ceil(tilesNeededExact * (1 + wastePercentage / 100));

    setResults({
      roomAreaSqFt: parseFloat(roomAreaSqFt.toFixed(2)),
      tileAreaSqFt: parseFloat(tileAreaSqFt.toFixed(2)),
      tilesNeededExact: parseFloat(tilesNeededExact.toFixed(2)),
      tilesNeededWithWaste: tilesNeededWithWaste,
    });
    setIsCalculated(true);
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Room Area (sq ft)', value: results.roomAreaSqFt },
      { name: 'Tiles Needed (exact)', value: results.tilesNeededExact },
      { name: 'Tiles Needed (with waste)', value: results.tilesNeededWithWaste },
    ];
  }, [isCalculated, results.roomAreaSqFt, results.tilesNeededExact, results.tilesNeededWithWaste]);

  const clearAll = () => {
    setRoomLength(10);
    setRoomWidth(10);
    setTileLength(12);
    setTileWidth(12);
    setWastePercentage(10);
    setResults({ roomAreaSqFt: 0, tileAreaSqFt: 0, tilesNeededExact: 0, tilesNeededWithWaste: 0 });
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Porcelain Tile Project Dimensions</h2>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Room Length (feet)</span></label>
              <input type="number" value={roomLength} onChange={(e) => setRoomLength(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" />
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Room Width (feet)</span></label>
              <input type="number" value={roomWidth} onChange={(e) => setRoomWidth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" />
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Tile Length (inches)</span></label>
              <input type="number" value={tileLength} onChange={(e) => setTileLength(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 12" />
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Tile Width (inches)</span></label>
              <input type="number" value={tileWidth} onChange={(e) => setTileWidth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 12" />
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Waste Percentage (%)</span></label>
              <input type="number" value={wastePercentage} onChange={(e) => setWastePercentage(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" />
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
                        <p>This calculator helps you estimate the number of porcelain tiles needed for your project. It calculates the room area, tile area, and then determines the exact number of tiles and the number of tiles needed with a waste percentage.</p>
                        <p>Porcelain tiles are a durable and popular flooring choice, and accurate estimation is key to minimizing waste and cost.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculatePorcelainTiles} className="btn btn-primary w-full btn-lg">
                 Calculate Porcelain Tile Needs
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter room and tile dimensions to estimate porcelain tile needs</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Room Area (Square Feet):</span>
                    <span className="font-bold text-primary">{results.roomAreaSqFt} sq ft</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Tile Area (Square Feet):</span>
                    <span className="font-bold text-accent">{results.tileAreaSqFt} sq ft</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Tiles Needed (Exact):</span>
                    <span className="font-bold text-info">{results.tilesNeededExact} tiles</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Tiles Needed (with waste, rounded up):</span>
                    <span className="font-bold text-success">{results.tilesNeededWithWaste} tiles</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Visual Representation</h3>
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis>
                        <Label value="Value" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="value" fill="hsl(var(--p))" />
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