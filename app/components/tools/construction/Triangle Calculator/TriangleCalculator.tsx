"use client";

import { useState, useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Label
} from 'recharts';

export default function TriangleCalculator() {
  const [sideA, setSideA] = useState<number>(3);
  const [sideB, setSideB] = useState<number>(4);
  const [sideC, setSideC] = useState<number>(5);
  const [base, setBase] = useState<number>(5);
  const [height, setHeight] = useState<number>(2.4);
  const [results, setResults] = useState({
    area: 0,
    perimeter: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateTriangle = () => {
    if (sideA <= 0 || sideB <= 0 || sideC <= 0 || base <= 0 || height <= 0) {
      setError('All dimensions must be positive numbers.');
      setIsCalculated(false);
      return;
    }
    // Triangle inequality theorem: The sum of the lengths of any two sides of a triangle must be greater than the length of the third side.
    if (!((sideA + sideB > sideC) && (sideA + sideC > sideB) && (sideB + sideC > sideA))) {
        setError('Invalid triangle dimensions. The sum of any two sides must be greater than the third side.');
        setIsCalculated(false);
        return;
    }
    setError('');

    const area = 0.5 * base * height;
    const perimeter = sideA + sideB + sideC;

    setResults({
      area: parseFloat(area.toFixed(2)),
      perimeter: parseFloat(perimeter.toFixed(2)),
    });
    setIsCalculated(true);
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Area', value: results.area },
      { name: 'Perimeter', value: results.perimeter },
    ];
  }, [isCalculated, results.area, results.perimeter]);

  const clearAll = () => {
    setSideA(3);
    setSideB(4);
    setSideC(5);
    setBase(5);
    setHeight(2.4);
    setResults({ area: 0, perimeter: 0 });
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Triangle Dimensions</h2>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Side A</span></label>
              <input type="number" value={sideA} onChange={(e) => setSideA(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 3" />
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Side B</span></label>
              <input type="number" value={sideB} onChange={(e) => setSideB(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 4" />
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Side C</span></label>
              <input type="number" value={sideC} onChange={(e) => setSideC(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5" />
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Base (for Area)</span></label>
              <input type="number" value={base} onChange={(e) => setBase(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5" />
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Height (for Area)</span></label>
              <input type="number" value={height} onChange={(e) => setHeight(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 2.4" />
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
                        <p>A triangle is a polygon with three edges and three vertices. This calculator helps you determine the area and perimeter of a triangle given its side lengths, base, and height.</p>
                        <p>The area of a triangle is calculated using the formula: Area = 0.5 * base * height.</p>
                        <p>The perimeter of a triangle is calculated using the formula: Perimeter = sideA + sideB + sideC.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateTriangle} className="btn btn-primary w-full btn-lg">
                 Calculate Triangle Properties
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter dimensions to calculate area and perimeter</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Area:</span>
                    <span className="font-bold text-primary">{results.area}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Perimeter:</span>
                    <span className="font-bold text-accent">{results.perimeter}</span>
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
                    <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis>
                        <Label value="Value" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="value" stroke="hsl(var(--p))" activeDot={{ r: 8 }} />
                    </LineChart>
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