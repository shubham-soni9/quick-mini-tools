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

export default function FlooringCalculator() {
  const [length, setLength] = useState<number>(10); // in feet
  const [width, setWidth] = useState<number>(10);  // in feet
  const [wastePercentage, setWastePercentage] = useState<number>(10); // in percent
  const [results, setResults] = useState({
    areaSquareFeet: 0,
    areaSquareYards: 0,
    totalMaterialSquareFeet: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateFlooring = () => {
    if (length <= 0 || width <= 0 || wastePercentage < 0) {
      setError('Length and width must be positive numbers. Waste percentage cannot be negative.');
      setIsCalculated(false);
      return;
    }
    setError('');

    // Calculate area in square feet
    const areaSquareFeet = length * width;

    // Calculate total material needed including waste
    const totalMaterialSquareFeet = areaSquareFeet * (1 + wastePercentage / 100);

    // Convert square feet to square yards (1 square yard = 9 square feet)
    const areaSquareYards = totalMaterialSquareFeet / 9;

    setResults({
      areaSquareFeet: parseFloat(areaSquareFeet.toFixed(2)),
      areaSquareYards: parseFloat(areaSquareYards.toFixed(2)),
      totalMaterialSquareFeet: parseFloat(totalMaterialSquareFeet.toFixed(2)),
    });
    setIsCalculated(true);
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Area (sq ft)', value: results.areaSquareFeet },
      { name: 'Total Material (sq ft)', value: results.totalMaterialSquareFeet },
      { name: 'Area (sq yd)', value: results.areaSquareYards },
    ];
  }, [isCalculated, results.areaSquareFeet, results.totalMaterialSquareFeet, results.areaSquareYards]);

  const clearAll = () => {
    setLength(10);
    setWidth(10);
    setWastePercentage(10);
    setResults({ areaSquareFeet: 0, areaSquareYards: 0, totalMaterialSquareFeet: 0 });
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Flooring Area Dimensions</h2>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Length (feet)</span></label>
              <input type="number" value={length} onChange={(e) => setLength(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" />
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Width (feet)</span></label>
              <input type="number" value={width} onChange={(e) => setWidth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" />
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
                        <p>This calculator helps you estimate the amount of flooring material needed for a room. It calculates the area in square feet and square yards, and also accounts for a waste percentage, which is crucial for accurate material ordering.</p>
                        <p>The calculation involves multiplying length by width to get the area, adding the waste percentage, and then converting to square yards (1 square yard = 9 square feet).</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateFlooring} className="btn btn-primary w-full btn-lg">
                 Calculate Flooring Needs
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter room dimensions to estimate flooring material</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Area (Square Feet):</span>
                    <span className="font-bold text-primary">{results.areaSquareFeet} sq ft</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Material (Square Feet, with waste):</span>
                    <span className="font-bold text-accent">{results.totalMaterialSquareFeet} sq ft</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Material (Square Yards, with waste):</span>
                    <span className="font-bold text-success">{results.areaSquareYards} sq yd</span>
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
                        <Label value="Area" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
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