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

export default function WallCalculator() {
  const [wallLength, setWallLength] = useState<number>(0); // feet
  const [wallHeight, setWallHeight] = useState<number>(0); // feet
  const [wallThickness, setWallThickness] = useState<number>(0); // inches
  const [materialDensity, setMaterialDensity] = useState<number>(0); // pcf (pounds per cubic foot)
  const [liveLoadPerLinearFt, setLiveLoadPerLinearFt] = useState<number>(0); // lbs/ft (from floor/roof above)

  const [results, setResults] = useState({
    wallArea: 0,
    wallVolume: 0,
    wallWeight: 0,
    totalVerticalLoad: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateWall = () => {
    if (wallLength <= 0 || wallHeight <= 0 || wallThickness <= 0 || materialDensity <= 0 || liveLoadPerLinearFt < 0) {
      setError('Please enter valid positive numbers for all fields (Live Load can be zero).');
      setIsCalculated(false);
      return;
    }

    setError('');

    const wallArea = wallLength * wallHeight;
    const wallVolume = wallArea * (wallThickness / 12); // Convert thickness to feet
    const wallWeight = wallVolume * materialDensity;
    const totalVerticalLoad = wallWeight + (liveLoadPerLinearFt * wallLength);

    setResults({
      wallArea: parseFloat(wallArea.toFixed(2)),
      wallVolume: parseFloat(wallVolume.toFixed(2)),
      wallWeight: parseFloat(wallWeight.toFixed(2)),
      totalVerticalLoad: parseFloat(totalVerticalLoad.toFixed(2)),
    });
    setIsCalculated(true);
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Wall Weight (lbs)', value: results.wallWeight },
      { name: 'Total Vertical Load (lbs)', value: results.totalVerticalLoad },
    ];
  }, [isCalculated, results.wallWeight, results.totalVerticalLoad]);

  const clearAll = () => {
    setWallLength(0);
    setWallHeight(0);
    setWallThickness(0);
    setMaterialDensity(0);
    setLiveLoadPerLinearFt(0);
    setResults({
      wallArea: 0,
      wallVolume: 0,
      wallWeight: 0,
      totalVerticalLoad: 0,
    });
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Wall Inputs</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Wall Length (feet)</span></label>
              <input type="number" value={wallLength} onChange={(e) => setWallLength(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 20" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Wall Height (feet)</span></label>
              <input type="number" value={wallHeight} onChange={(e) => setWallHeight(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 8" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Wall Thickness (inches)</span></label>
              <input type="number" value={wallThickness} onChange={(e) => setWallThickness(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 6 (for 2x6 framing)" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Material Density (pcf)</span></label>
              <input type="number" value={materialDensity} onChange={(e) => setMaterialDensity(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 35 (for wood frame with drywall)" />
              <label className="label">
                <span className="label-text-alt">Unit weight of wall material in pounds per cubic foot</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Live Load from Above (lbs/linear ft)</span></label>
              <input type="number" value={liveLoadPerLinearFt} onChange={(e) => setLiveLoadPerLinearFt(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 100 (from floor/roof above)" />
              <label className="label">
                <span className="label-text-alt">Load transferred from floor or roof above to this wall</span>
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
                        <p>This calculator helps estimate the weight and total vertical load on a wall, which is crucial for designing foundations and supporting elements. It considers wall dimensions, material density, and any loads transferred from floors or roofs above.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateWall} className="btn btn-primary w-full btn-lg">
                 Calculate Wall Loads
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter wall dimensions and properties to calculate loads</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Wall Area:</span>
                    <span className="font-bold text-primary">{results.wallArea} sq ft</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Wall Volume:</span>
                    <span className="font-bold text-accent">{results.wallVolume} cu ft</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Wall Weight:</span>
                    <span className="font-bold text-info">{results.wallWeight} lbs</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Vertical Load:</span>
                    <span className="font-bold text-success">{results.totalVerticalLoad} lbs</span>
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
                        <Label value="Load (lbs)" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip formatter={(value: number) => `${value.toFixed(2)} lbs`} />
                      <Legend />
                      <Bar dataKey="value" name="Load" fill="hsl(var(--p))">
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