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

export default function TrapezoidCalculator() {
  const [baseA, setBaseA] = useState<number>(10);
  const [baseB, setBaseB] = useState<number>(14);
  const [height, setHeight] = useState<number>(5);
  const [sideC, setSideC] = useState<number>(6);
  const [sideD, setSideD] = useState<number>(6);
  const [results, setResults] = useState({
    area: 0,
    perimeter: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateTrapezoid = () => {
    if (baseA <= 0 || baseB <= 0 || height <= 0 || sideC <= 0 || sideD <= 0) {
      setError('All dimensions must be positive numbers.');
      setIsCalculated(false);
      return;
    }
    // Basic validation for a valid trapezoid (triangle inequality for sides and height)
    // This is a simplified check and might not cover all complex trapezoid conditions
    if (Math.abs(baseA - baseB) > (sideC + sideD)) {
        setError('Invalid trapezoid dimensions. The sum of non-parallel sides must be greater than the absolute difference of the bases.');
        setIsCalculated(false);
        return;
    }
    setError('');

    const area = 0.5 * (baseA + baseB) * height;
    const perimeter = baseA + baseB + sideC + sideD;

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
    setBaseA(10);
    setBaseB(14);
    setHeight(5);
    setSideC(6);
    setSideD(6);
    setResults({ area: 0, perimeter: 0 });
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Trapezoid Dimensions</h2>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Base A (Parallel Side)</span></label>
              <input type="number" value={baseA} onChange={(e) => setBaseA(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" />
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Base B (Parallel Side)</span></label>
              <input type="number" value={baseB} onChange={(e) => setBaseB(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 14" />
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Height (Perpendicular)</span></label>
              <input type="number" value={height} onChange={(e) => setHeight(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5" />
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Side C (Non-Parallel)</span></label>
              <input type="number" value={sideC} onChange={(e) => setSideC(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 6" />
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Side D (Non-Parallel)</span></label>
              <input type="number" value={sideD} onChange={(e) => setSideD(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 6" />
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
                        <p>A trapezoid (or trapezium) is a quadrilateral with at least one pair of parallel sides. This calculator helps you determine the area and perimeter of a trapezoid given its two parallel bases, height, and two non-parallel sides.</p>
                        <p>The area of a trapezoid is calculated using the formula: Area = 0.5 * (baseA + baseB) * height.</p>
                        <p>The perimeter of a trapezoid is calculated using the formula: Perimeter = baseA + baseB + sideC + sideD.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateTrapezoid} className="btn btn-primary w-full btn-lg">
                 Calculate Trapezoid Properties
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