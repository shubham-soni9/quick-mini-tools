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

export default function RhombusCalculator() {
  const [side, setSide] = useState<number>(10);
  const [diagonal1, setDiagonal1] = useState<number>(12);
  const [diagonal2, setDiagonal2] = useState<number>(16);
  const [results, setResults] = useState({
    area: 0,
    perimeter: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateRhombus = () => {
    if (side <= 0 || diagonal1 <= 0 || diagonal2 <= 0) {
      setError('Side and diagonals must be positive numbers.');
      setIsCalculated(false);
      return;
    }
    // Validate if diagonals can form a rhombus with the given side
    // (d1/2)^2 + (d2/2)^2 = side^2
    if (Math.sqrt((diagonal1 / 2) ** 2 + (diagonal2 / 2) ** 2) !== side) {
        // Allow for floating point inaccuracies
        if (Math.abs(Math.sqrt((diagonal1 / 2) ** 2 + (diagonal2 / 2) ** 2) - side) > 0.01) {
            setError('The given side and diagonals do not form a valid rhombus. Ensure (d1/2)^2 + (d2/2)^2 = side^2.');
            setIsCalculated(false);
            return;
        }
    }
    setError('');

    const area = (diagonal1 * diagonal2) / 2;
    const perimeter = 4 * side;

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
    setSide(10);
    setDiagonal1(12);
    setDiagonal2(16);
    setResults({ area: 0, perimeter: 0 });
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Rhombus Dimensions</h2>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Side Length</span></label>
              <input type="number" value={side} onChange={(e) => setSide(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" />
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Diagonal 1</span></label>
              <input type="number" value={diagonal1} onChange={(e) => setDiagonal1(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 12" />
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Diagonal 2</span></label>
              <input type="number" value={diagonal2} onChange={(e) => setDiagonal2(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 16" />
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
                        <p>A rhombus is a quadrilateral with all four sides equal in length. This calculator helps you determine the area and perimeter of a rhombus given its side length and the lengths of its two diagonals.</p>
                        <p>The area of a rhombus is calculated using the formula: Area = (d1 * d2) / 2, where d1 and d2 are the lengths of the diagonals.</p>
                        <p>The perimeter of a rhombus is calculated using the formula: Perimeter = 4 * side.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateRhombus} className="btn btn-primary w-full btn-lg">
                 Calculate Rhombus Properties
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