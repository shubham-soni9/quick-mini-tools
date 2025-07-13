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

export default function OutletCalculator() {
  const [roomLength, setRoomLength] = useState<number>(0); // feet
  const [roomWidth, setRoomWidth] = useState<number>(0); // feet
  const [wallLengthWithOpenings, setWallLengthWithOpenings] = useState<number>(0); // feet
  const [numOpenings, setNumOpenings] = useState<number>(0); // number of doors/windows

  const [results, setResults] = useState({
    minOutletsPerRoom: 0,
    totalOutletsRecommended: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateOutlets = () => {
    if (roomLength <= 0 || roomWidth <= 0 || wallLengthWithOpenings < 0 || numOpenings < 0) {
      setError('Please enter valid positive numbers for Room Length and Width, and non-negative for others.');
      setIsCalculated(false);
      return;
    }

    setError('');

    // NEC Rule: No point along the floor line in any wall space may be more than 6 feet from an outlet.
    // This means outlets should be spaced no more than 12 feet apart.
    const perimeter = 2 * (roomLength + roomWidth);
    const effectiveWallLength = perimeter - (numOpenings * 2); // Subtract 2 feet for each opening as a simplified approach

    const minOutletsPerRoom = Math.ceil(effectiveWallLength / 12); // Divide by 12 feet (6 feet from any point)

    // For simplicity, we'll recommend at least one outlet per wall segment greater than 2 feet
    // This is a very simplified approach and does not replace NEC guidelines or professional design.
    const totalOutletsRecommended = Math.max(minOutletsPerRoom, 1); // Ensure at least 1 outlet

    setResults({
      minOutletsPerRoom: totalOutletsRecommended,
      totalOutletsRecommended: totalOutletsRecommended,
    });
    setIsCalculated(true);
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Minimum Outlets per Room', value: results.minOutletsPerRoom },
      { name: 'Total Recommended Outlets', value: results.totalOutletsRecommended },
    ];
  }, [isCalculated, results.minOutletsPerRoom, results.totalOutletsRecommended]);

  const clearAll = () => {
    setRoomLength(0);
    setRoomWidth(0);
    setWallLengthWithOpenings(0);
    setNumOpenings(0);
    setResults({
      minOutletsPerRoom: 0,
      totalOutletsRecommended: 0,
    });
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Outlet Inputs</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Room Length (feet)</span></label>
              <input type="number" value={roomLength} onChange={(e) => setRoomLength(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 15" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Room Width (feet)</span></label>
              <input type="number" value={roomWidth} onChange={(e) => setRoomWidth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Total Wall Length with Openings (feet)</span></label>
              <input type="number" value={wallLengthWithOpenings} onChange={(e) => setWallLengthWithOpenings(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 50 (perimeter)" />
              <label className="label">
                <span className="label-text-alt">Sum of all wall lengths in the room, including sections with doors/windows</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Number of Doors/Windows (Openings)</span></label>
              <input type="number" value={numOpenings} onChange={(e) => setNumOpenings(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 3" />
              <label className="label">
                <span className="label-text-alt">Count of doors and windows that break up wall space</span>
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
                        <p>This calculator provides a simplified estimation of the minimum number of electrical outlets required for a room based on its dimensions and openings, following general electrical code principles. It is for preliminary estimates only and does not replace professional electrical design or local code compliance.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateOutlets} className="btn btn-primary w-full btn-lg">
                 Calculate Outlets
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter room dimensions to calculate outlet requirements</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Minimum Outlets per Room:</span>
                    <span className="font-bold text-primary">{results.minOutletsPerRoom}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Recommended Outlets:</span>
                    <span className="font-bold text-accent">{results.totalOutletsRecommended}</span>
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
                      <YAxis allowDecimals={false}>
                        <Label value="Number of Outlets" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip formatter={(value: number) => value.toFixed(0)} />
                      <Legend />
                      <Bar dataKey="value" name="Outlets" fill="hsl(var(--p))">
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={index === 0 ? 'hsl(var(--wa))' : 'hsl(var(--su))'} />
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