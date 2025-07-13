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

export default function PaintCalculator() {
  const [roomLength, setRoomLength] = useState<number>(12);
  const [roomWidth, setRoomWidth] = useState<number>(10);
  const [roomHeight, setRoomHeight] = useState<number>(8);
  const [numDoors, setNumDoors] = useState<number>(1);
  const [numWindows, setNumWindows] = useState<number>(2);
  const [coats, setCoats] = useState<number>(2);
  const [paintCoverage, setPaintCoverage] = useState<number>(350); // sq ft per gallon
  const [paintCostPerGallon, setPaintCostPerGallon] = useState<number>(30);

  const [results, setResults] = useState({
    totalWallArea: 0,
    paintableArea: 0,
    gallonsNeeded: 0,
    totalPaintCost: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculatePaint = () => {
    if (roomLength <= 0 || roomWidth <= 0 || roomHeight <= 0 || numDoors < 0 || numWindows < 0 || coats <= 0 || paintCoverage <= 0 || paintCostPerGallon < 0) {
      setError('All dimensions, coats, and coverage must be positive. Number of doors/windows and paint cost can be zero or positive.');
      setIsCalculated(false);
      return;
    }

    setError('');

    const wallArea = 2 * (roomLength + roomWidth) * roomHeight;
    const doorArea = numDoors * 21; // Average door size 3x7 ft = 21 sq ft
    const windowArea = numWindows * 15; // Average window size 3x5 ft = 15 sq ft

    const paintableArea = wallArea - doorArea - windowArea;
    const gallonsNeeded = (paintableArea * coats) / paintCoverage;
    const totalPaintCost = gallonsNeeded * paintCostPerGallon;

    setResults({
      totalWallArea: parseFloat(wallArea.toFixed(2)),
      paintableArea: parseFloat(paintableArea.toFixed(2)),
      gallonsNeeded: parseFloat(gallonsNeeded.toFixed(2)),
      totalPaintCost: parseFloat(totalPaintCost.toFixed(2)),
    });
    setIsCalculated(true);
  };

  const clearAll = () => {
    setRoomLength(12);
    setRoomWidth(10);
    setRoomHeight(8);
    setNumDoors(1);
    setNumWindows(2);
    setCoats(2);
    setPaintCoverage(350);
    setPaintCostPerGallon(30);
    setResults({
      totalWallArea: 0,
      paintableArea: 0,
      gallonsNeeded: 0,
      totalPaintCost: 0,
    });
    setIsCalculated(false);
    setError('');
  };

  const paintData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Paintable Area', value: results.paintableArea, fill: 'hsl(var(--wa))' },
      { name: 'Gallons Needed', value: results.gallonsNeeded, fill: 'hsl(var(--su))' },
      { name: 'Total Paint Cost', value: results.totalPaintCost, fill: 'hsl(var(--in))' },
    ];
  }, [isCalculated, results.paintableArea, results.gallonsNeeded, results.totalPaintCost]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Room Dimensions</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text">Room Length (feet)</span></label>
              <input type="number" value={roomLength} onChange={(e) => setRoomLength(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 12" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text">Room Width (feet)</span></label>
              <input type="number" value={roomWidth} onChange={(e) => setRoomWidth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text">Room Height (feet)</span></label>
              <input type="number" value={roomHeight} onChange={(e) => setRoomHeight(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 8" />
            </div>

            <h2 className="card-title mt-4">Openings & Coats</h2>

            <div className="form-control">
              <label className="label"><span className="label-text">Number of Doors</span></label>
              <input type="number" value={numDoors} onChange={(e) => setNumDoors(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text">Number of Windows</span></label>
              <input type="number" value={numWindows} onChange={(e) => setNumWindows(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 2" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text">Number of Coats</span></label>
              <input type="number" value={coats} onChange={(e) => setCoats(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 2" />
            </div>

            <h2 className="card-title mt-4">Paint Details</h2>

            <div className="form-control">
              <label className="label"><span className="label-text">Paint Coverage (sq ft per gallon)</span></label>
              <input type="number" value={paintCoverage} onChange={(e) => setPaintCoverage(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 350" />
              <label className="label"><span className="label-text-alt">Check paint can for exact coverage</span></label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text">Paint Cost Per Gallon ($)</span></label>
              <input type="number" value={paintCostPerGallon} onChange={(e) => setPaintCostPerGallon(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 30" />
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
                        <p>This Paint Calculator helps you estimate the amount of paint needed for a room and the associated cost. It considers room dimensions, number of doors and windows, paint coverage, and desired coats.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculatePaint} className="btn btn-primary w-full btn-lg">
                 Calculate Paint Needs
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter room details to calculate paint requirements</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Paint Estimates</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Wall Area:</span>
                    <span className="font-bold text-primary">{results.totalWallArea.toFixed(2)} sq ft</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Paintable Area:</span>
                    <span className="font-bold text-accent">{results.paintableArea.toFixed(2)} sq ft</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Gallons Needed:</span>
                    <span className="font-bold text-info">{results.gallonsNeeded.toFixed(2)} gallons</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Paint Cost:</span>
                    <span className="font-bold text-success">${results.totalPaintCost.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title">Paint Breakdown</h3>
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={paintData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis>
                        <Label value="Value" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip formatter={(value: number, name: string) => name === 'Paintable Area' ? `${value.toFixed(2)} sq ft` : name === 'Gallons Needed' ? `${value.toFixed(2)} gallons` : `${value.toFixed(2)}`} />
                      <Legend />
                      <Bar dataKey="value" name="Paint Value">
                        {
                          paintData.map((entry, index) => (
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