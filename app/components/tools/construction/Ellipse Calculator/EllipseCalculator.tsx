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

export default function EllipseCalculator() {
  const [majorAxis, setMajorAxis] = useState<number>(10);
  const [minorAxis, setMinorAxis] = useState<number>(5);
  const [results, setResults] = useState({
    area: 0,
    perimeter: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateEllipse = () => {
    if (majorAxis <= 0 || minorAxis <= 0) {
      setError('Both major and minor axes must be positive numbers.');
      setIsCalculated(false);
      return;
    }
    if (minorAxis > majorAxis) {
      setError('Major axis must be greater than or equal to minor axis.');
      setIsCalculated(false);
      return;
    }
    setError('');

    const area = Math.PI * majorAxis * minorAxis;
    // Ramanujan's approximation for perimeter
    const h = ((majorAxis - minorAxis) / (majorAxis + minorAxis)) ** 2;
    const perimeter = Math.PI * (majorAxis + minorAxis) * (1 + (3 * h) / (10 + Math.sqrt(4 - 3 * h)));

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
    setMajorAxis(10);
    setMinorAxis(5);
    setResults({ area: 0, perimeter: 0 });
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Ellipse Dimensions</h2>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Major Axis (a)</span></label>
              <input type="number" value={majorAxis} onChange={(e) => setMajorAxis(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" />
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Minor Axis (b)</span></label>
              <input type="number" value={minorAxis} onChange={(e) => setMinorAxis(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5" />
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
                        <p>An ellipse is a closed curve on a plane that is symmetrical about two axes, the major and minor axes. This calculator helps you determine the area and approximate perimeter of an ellipse given its major and minor axes.</p>
                        <p>The area of an ellipse is calculated using the formula: Area = π * a * b, where 'a' is the major axis and 'b' is the minor axis.</p>
                        <p>The perimeter of an ellipse does not have a simple exact formula. This calculator uses Ramanujan's approximation for the perimeter, which is highly accurate for ellipses of all eccentricities.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateEllipse} className="btn btn-primary w-full btn-lg">
                 Calculate Ellipse Properties
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter axis lengths to calculate area and perimeter</p>}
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
                    <span className="text-base-content/70">Perimeter (Approx.):</span>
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
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="name" stroke="#6B7280" />
                      <YAxis stroke="#6B7280">
                        <Label value="Value" angle={-90} position="insideLeft" style={{ textAnchor: 'middle', fill: '#6B7280' }} />
                      </YAxis>
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#1F2937', 
                          border: '1px solid #374151',
                          borderRadius: '8px',
                          color: '#F9FAFB'
                        }}
                      />
                      <Legend />
                      <Line 
                        type="monotone" 
                        dataKey="value" 
                        stroke="#10B981" 
                        strokeWidth={3}
                        activeDot={{ r: 8, fill: '#10B981', stroke: '#047857' }}
                        dot={{ fill: '#10B981', stroke: '#047857', strokeWidth: 2, r: 4 }}
                      />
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