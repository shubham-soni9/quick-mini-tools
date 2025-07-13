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

export default function FoundationCalculator() {
  const [length, setLength] = useState<number>(0);
  const [width, setWidth] = useState<number>(0);
  const [depth, setDepth] = useState<number>(0);
  const [soilBearingCapacity, setSoilBearingCapacity] = useState<number>(0);
  const [structureLoad, setStructureLoad] = useState<number>(0);

  const [results, setResults] = useState({
    foundationVolume: 0,
    foundationArea: 0,
    totalLoad: 0,
    bearingPressure: 0,
    isSafe: false,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateFoundation = () => {
    if (length <= 0 || width <= 0 || depth <= 0 || soilBearingCapacity <= 0 || structureLoad <= 0) {
      setError('Please enter valid positive numbers for all fields.');
      setIsCalculated(false);
      return;
    }

    setError('');

    const foundationVolume = length * width * depth;
    const foundationArea = length * width;
    const totalLoad = structureLoad; // Assuming structureLoad is the total load on the foundation
    const bearingPressure = totalLoad / foundationArea;
    const isSafe = bearingPressure <= soilBearingCapacity;

    setResults({
      foundationVolume: parseFloat(foundationVolume.toFixed(2)),
      foundationArea: parseFloat(foundationArea.toFixed(2)),
      totalLoad: parseFloat(totalLoad.toFixed(2)),
      bearingPressure: parseFloat(bearingPressure.toFixed(2)),
      isSafe: isSafe,
    });
    setIsCalculated(true);
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Bearing Pressure (psf)', value: results.bearingPressure },
      { name: 'Soil Bearing Capacity (psf)', value: results.soilBearingCapacity },
    ];
  }, [isCalculated, results.bearingPressure, results.soilBearingCapacity]);

  const clearAll = () => {
    setLength(0);
    setWidth(0);
    setDepth(0);
    setSoilBearingCapacity(0);
    setStructureLoad(0);
    setResults({ foundationVolume: 0, foundationArea: 0, totalLoad: 0, bearingPressure: 0, isSafe: false });
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Foundation Inputs</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Foundation Length (feet)</span></label>
              <input type="number" value={length} onChange={(e) => setLength(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 20" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Foundation Width (feet)</span></label>
              <input type="number" value={width} onChange={(e) => setWidth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 15" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Foundation Depth (feet)</span></label>
              <input type="number" value={depth} onChange={(e) => setDepth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 3" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Soil Bearing Capacity (psf)</span></label>
              <input type="number" value={soilBearingCapacity} onChange={(e) => setSoilBearingCapacity(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1500" />
              <label className="label">
                <span className="label-text-alt">Allowable soil bearing pressure in pounds per square foot</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Structure Load (lbs)</span></label>
              <input type="number" value={structureLoad} onChange={(e) => setStructureLoad(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 45000" />
              <label className="label">
                <span className="label-text-alt">Total load from the structure on the foundation</span>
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
                        <p>This calculator helps you determine the volume and bearing pressure of a foundation, and checks if the bearing pressure is within the allowable soil bearing capacity. Essential for structural integrity.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateFoundation} className="btn btn-primary w-full btn-lg">
                 Calculate Foundation
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter dimensions and loads to calculate foundation requirements</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Foundation Volume:</span>
                    <span className="font-bold text-primary">{results.foundationVolume} cu ft</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Foundation Area:</span>
                    <span className="font-bold text-accent">{results.foundationArea} sq ft</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Load on Foundation:</span>
                    <span className="font-bold text-secondary">{results.totalLoad} lbs</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Bearing Pressure:</span>
                    <span className="font-bold text-info">{results.bearingPressure} psf</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Safety Check:</span>
                    <span className={`font-bold ${results.isSafe ? 'text-success' : 'text-error'}`}>
                      {results.isSafe ? 'Safe' : 'Unsafe (Bearing Pressure Exceeds Capacity)'}
                    </span>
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
                        <Label value="Pressure (psf)" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip formatter={(value: number) => `${value.toFixed(2)} psf`} />
                      <Legend />
                      <Bar dataKey="value" name="Pressure" fill="hsl(var(--p))">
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