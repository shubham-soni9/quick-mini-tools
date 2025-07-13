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

export default function MosaicTileCalculator() {
  const [roomLength, setRoomLength] = useState<number>(10); // in feet
  const [roomWidth, setRoomWidth] = useState<number>(10);  // in feet
  const [sheetLength, setSheetLength] = useState<number>(12); // in inches
  const [sheetWidth, setSheetWidth] = useState<number>(12);  // in inches
  const [wastePercentage, setWastePercentage] = useState<number>(10); // in percent for mosaic tile
  const [results, setResults] = useState({
    roomAreaSqFt: 0,
    sheetAreaSqFt: 0,
    sheetsNeededExact: 0,
    sheetsNeededWithWaste: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateMosaicTiles = () => {
    if (roomLength <= 0 || roomWidth <= 0 || sheetLength <= 0 || sheetWidth <= 0 || wastePercentage < 0) {
      setError('All dimensions must be positive numbers. Waste percentage cannot be negative.');
      setIsCalculated(false);
      return;
    }
    setError('');

    // Calculate room area in square feet
    const roomAreaSqFt = roomLength * roomWidth;

    // Convert sheet dimensions to feet and calculate sheet area in square feet
    const sheetLengthFt = sheetLength / 12;
    const sheetWidthFt = sheetWidth / 12;
    const sheetAreaSqFt = sheetLengthFt * sheetWidthFt;

    // Calculate exact number of sheets needed
    const sheetsNeededExact = roomAreaSqFt / sheetAreaSqFt;

    // Calculate total sheets needed including waste (round up to nearest whole sheet)
    const sheetsNeededWithWaste = Math.ceil(sheetsNeededExact * (1 + wastePercentage / 100));

    setResults({
      roomAreaSqFt: parseFloat(roomAreaSqFt.toFixed(2)),
      sheetAreaSqFt: parseFloat(sheetAreaSqFt.toFixed(2)),
      sheetsNeededExact: parseFloat(sheetsNeededExact.toFixed(2)),
      sheetsNeededWithWaste: sheetsNeededWithWaste,
    });
    setIsCalculated(true);
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Room Area (sq ft)', value: results.roomAreaSqFt },
      { name: 'Sheets Needed (exact)', value: results.sheetsNeededExact },
      { name: 'Sheets Needed (with waste)', value: results.sheetsNeededWithWaste },
    ];
  }, [isCalculated, results.roomAreaSqFt, results.sheetsNeededExact, results.sheetsNeededWithWaste]);

  const clearAll = () => {
    setRoomLength(10);
    setRoomWidth(10);
    setSheetLength(12);
    setSheetWidth(12);
    setWastePercentage(10);
    setResults({ roomAreaSqFt: 0, sheetAreaSqFt: 0, sheetsNeededExact: 0, sheetsNeededWithWaste: 0 });
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Mosaic Tile Project Dimensions</h2>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Room Length (feet)</span></label>
              <input type="number" value={roomLength} onChange={(e) => setRoomLength(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" />
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Room Width (feet)</span></label>
              <input type="number" value={roomWidth} onChange={(e) => setRoomWidth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" />
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Mosaic Sheet Length (inches)</span></label>
              <input type="number" value={sheetLength} onChange={(e) => setSheetLength(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 12" />
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Mosaic Sheet Width (inches)</span></label>
              <input type="number" value={sheetWidth} onChange={(e) => setSheetWidth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 12" />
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
                        <p>This calculator helps you estimate the number of mosaic tile sheets needed for your project. It calculates the room area, mosaic sheet area, and then determines the exact number of sheets and the number of sheets needed with a waste percentage.</p>
                        <p>Mosaic tiles are often sold in sheets, and accurate estimation is key to minimizing waste and ensuring a beautiful finish.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateMosaicTiles} className="btn btn-primary w-full btn-lg">
                 Calculate Mosaic Tile Needs
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter room and mosaic sheet dimensions to estimate tile needs</p>}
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
                    <span className="text-base-content/70">Mosaic Sheet Area (Square Feet):</span>
                    <span className="font-bold text-accent">{results.sheetAreaSqFt} sq ft</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Sheets Needed (Exact):</span>
                    <span className="font-bold text-info">{results.sheetsNeededExact} sheets</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Sheets Needed (with waste, rounded up):</span>
                    <span className="font-bold text-success">{results.sheetsNeededWithWaste} sheets</span>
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