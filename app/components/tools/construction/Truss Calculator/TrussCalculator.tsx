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

export default function TrussCalculator() {
  const [spanLength, setSpanLength] = useState<number>(0); // feet
  const [trussHeight, setTrussHeight] = useState<number>(0); // feet
  const [spacing, setSpacing] = useState<number>(2); // feet (spacing between trusses)
  const [uniformLoad, setUniformLoad] = useState<number>(0); // psf (pounds per square foot)

  const [results, setResults] = useState({
    totalLoadOnTruss: 0,
    reactionForce: 0,
    approxTopChordForce: 0,
    approxBottomChordForce: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateTruss = () => {
    if (spanLength <= 0 || trussHeight <= 0 || spacing <= 0 || uniformLoad <= 0) {
      setError('Please enter valid positive numbers for all fields.');
      setIsCalculated(false);
      return;
    }

    setError('');

    // Total load on one truss (lbs)
    const totalLoadOnTruss = uniformLoad * spanLength * spacing;

    // Reaction force at each support (for a simply supported truss with uniform load)
    const reactionForce = totalLoadOnTruss / 2;

    // Approximate forces in top and bottom chords (simplified for a triangular truss)
    // Assuming a simple triangular truss, max moment at center = (W * L) / 8
    // Force = Moment / Height
    const maxMoment = (totalLoadOnTruss * spanLength) / 8; // lbs-ft
    const approxTopChordForce = maxMoment / trussHeight; // lbs (compression)
    const approxBottomChordForce = maxMoment / trussHeight; // lbs (tension)

    setResults({
      totalLoadOnTruss: parseFloat(totalLoadOnTruss.toFixed(2)),
      reactionForce: parseFloat(reactionForce.toFixed(2)),
      approxTopChordForce: parseFloat(approxTopChordForce.toFixed(2)),
      approxBottomChordForce: parseFloat(approxBottomChordForce.toFixed(2)),
    });
    setIsCalculated(true);
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Total Load on Truss (lbs)', value: results.totalLoadOnTruss },
      { name: 'Reaction Force (lbs)', value: results.reactionForce },
      { name: 'Approx. Top Chord Force (lbs)', value: results.approxTopChordForce },
      { name: 'Approx. Bottom Chord Force (lbs)', value: results.approxBottomChordForce },
    ];
  }, [isCalculated, results.totalLoadOnTruss, results.reactionForce, results.approxTopChordForce, results.approxBottomChordForce]);

  const clearAll = () => {
    setSpanLength(0);
    setTrussHeight(0);
    setSpacing(2);
    setUniformLoad(0);
    setResults({
      totalLoadOnTruss: 0,
      reactionForce: 0,
      approxTopChordForce: 0,
      approxBottomChordForce: 0,
    });
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Truss Inputs</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Span Length (feet)</span></label>
              <input type="number" value={spanLength} onChange={(e) => setSpanLength(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 30" />
              <label className="label">
                <span className="label-text-alt">Total horizontal distance the truss spans</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Truss Height (feet)</span></label>
              <input type="number" value={trussHeight} onChange={(e) => setTrussHeight(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5" />
              <label className="label">
                <span className="label-text-alt">Vertical distance from the bottom chord to the peak</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Truss Spacing (feet on center)</span></label>
              <input type="number" value={spacing} onChange={(e) => setSpacing(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 2 (for 24 inches o.c.)" />
              <label className="label">
                <span className="label-text-alt">Distance between adjacent trusses</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Uniform Load (psf)</span></label>
              <input type="number" value={uniformLoad} onChange={(e) => setUniformLoad(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 50" />
              <label className="label">
                <span className="label-text-alt">Total load (dead + live + snow) per square foot on the roof/floor area supported by the truss</span>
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
                        <p>This calculator provides a simplified estimation of loads and approximate member forces for a simply supported truss under uniform load. It is for preliminary estimates only and does not replace professional engineering design.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateTruss} className="btn btn-primary w-full btn-lg">
                 Calculate Truss Forces
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter truss dimensions and loads to calculate forces</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Load on Truss:</span>
                    <span className="font-bold text-primary">{results.totalLoadOnTruss} lbs</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Reaction Force (each support):</span>
                    <span className="font-bold text-accent">{results.reactionForce} lbs</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Approx. Top Chord Force (Compression):</span>
                    <span className="font-bold text-info">{results.approxTopChordForce} lbs</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Approx. Bottom Chord Force (Tension):</span>
                    <span className="font-bold text-warning">{results.approxBottomChordForce} lbs</span>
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
                        <Label value="Force (lbs)" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip formatter={(value: number) => `${value.toFixed(2)} lbs`} />
                      <Legend />
                      <Bar dataKey="value" name="Force" fill="hsl(var(--p))">
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={index === 0 ? 'hsl(var(--wa))' : index === 1 ? 'hsl(var(--su))' : index === 2 ? 'hsl(var(--in))' : 'hsl(var(--wr))'} />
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