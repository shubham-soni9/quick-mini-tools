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

export default function StairCalculator() {
  const [totalRise, setTotalRise] = useState<number>(96); // in inches
  const [desiredRiserHeight, setDesiredRiserHeight] = useState<number>(7.5); // in inches
  const [desiredTreadDepth, setDesiredTreadDepth] = useState<number>(10); // in inches
  const [stairWidth, setStairWidth] = useState<number>(36); // in inches

  const [results, setResults] = useState({
    numRisers: 0,
    actualRiserHeight: 0,
    numTreads: 0,
    actualTreadDepth: 0,
    totalRun: 0,
    stringerLength: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateStairs = () => {
    if (totalRise <= 0 || desiredRiserHeight <= 0 || desiredTreadDepth <= 0 || stairWidth <= 0) {
      setError('All values must be positive.');
      setIsCalculated(false);
      return;
    }

    setError('');

    const numRisers = Math.round(totalRise / desiredRiserHeight);
    const actualRiserHeight = totalRise / numRisers;
    const numTreads = numRisers - 1;
    const actualTreadDepth = desiredTreadDepth; // Assuming desired is actual for now
    const totalRun = numTreads * actualTreadDepth;

    const stringerLength = Math.sqrt(totalRise * totalRise + totalRun * totalRun);

    setResults({
      numRisers: numRisers,
      actualRiserHeight: parseFloat(actualRiserHeight.toFixed(2)),
      numTreads: numTreads,
      actualTreadDepth: parseFloat(actualTreadDepth.toFixed(2)),
      totalRun: parseFloat(totalRun.toFixed(2)),
      stringerLength: parseFloat(stringerLength.toFixed(2)),
    });
    setIsCalculated(true);
  };

  const clearAll = () => {
    setTotalRise(96);
    setDesiredRiserHeight(7.5);
    setDesiredTreadDepth(10);
    setStairWidth(36);
    setResults({
      numRisers: 0,
      actualRiserHeight: 0,
      numTreads: 0,
      actualTreadDepth: 0,
      totalRun: 0,
      stringerLength: 0,
    });
    setIsCalculated(false);
    setError('');
  };

  const stairData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Number of Risers', value: results.numRisers, fill: 'hsl(var(--wa))' },
      { name: 'Number of Treads', value: results.numTreads, fill: 'hsl(var(--su))' },
      { name: 'Total Run', value: results.totalRun, fill: 'hsl(var(--in))' },
      { name: 'Stringer Length', value: results.stringerLength, fill: 'hsl(var(--p))' },
    ];
  }, [isCalculated, results.numRisers, results.numTreads, results.totalRun, results.stringerLength]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Stair Dimensions</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text">Total Rise (inches)</span></label>
              <input type="number" value={totalRise} onChange={(e) => setTotalRise(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 96" />
              <label className="label"><span className="label-text-alt">Total vertical height from floor to floor</span></label>
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text">Desired Riser Height (inches)</span></label>
              <input type="number" value={desiredRiserHeight} onChange={(e) => setDesiredRiserHeight(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 7.5" />
              <label className="label"><span className="label-text-alt">Typical range: 7-8 inches</span></label>
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text">Desired Tread Depth (inches)</span></label>
              <input type="number" value={desiredTreadDepth} onChange={(e) => setDesiredTreadDepth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" />
              <label className="label"><span className="label-text-alt">Typical range: 10-11 inches</span></label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text">Stair Width (inches)</span></label>
              <input type="number" value={stairWidth} onChange={(e) => setStairWidth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 36" />
              <label className="label"><span className="label-text-alt">Minimum 36 inches for residential</span></label>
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
                        <p>This Stair Calculator helps you design and build stairs by calculating the number of risers and treads, actual riser height and tread depth, total run, and stringer length based on your total rise and desired dimensions. It ensures your stairs meet safety and comfort standards.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateStairs} className="btn btn-primary w-full btn-lg">
                 Calculate Stair Dimensions
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter stair details to calculate dimensions</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Stair Calculation Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Number of Risers:</span>
                    <span className="font-bold text-primary">{results.numRisers}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Actual Riser Height:</span>
                    <span className="font-bold text-accent">{results.actualRiserHeight} inches</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Number of Treads:</span>
                    <span className="font-bold text-info">{results.numTreads}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Actual Tread Depth:</span>
                    <span className="font-bold text-success">{results.actualTreadDepth} inches</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Run:</span>
                    <span className="font-bold text-warning">{results.totalRun} inches</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Stringer Length:</span>
                    <span className="font-bold text-error">{results.stringerLength} inches</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title">Stair Dimensions Overview</h3>
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={stairData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis>
                        <Label value="Value (inches)" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip formatter={(value: number, name: string) => name === 'Number of Risers' || name === 'Number of Treads' ? `${value}` : `${value.toFixed(2)} inches`} />
                      <Legend />
                      <Bar dataKey="value" name="Dimension">
                        {
                          stairData.map((entry, index) => (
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