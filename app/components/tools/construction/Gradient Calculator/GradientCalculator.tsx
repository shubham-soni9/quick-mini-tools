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

export default function GradientCalculator() {
  const [rise, setRise] = useState<number>(12);
  const [run, setRun] = useState<number>(12);

  const [results, setResults] = useState({
    gradientRatio: '',
    gradientPercentage: 0,
    gradientAngleDegrees: 0,
    gradientAngleRadians: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateGradient = () => {
    if (rise < 0 || run <= 0) {
      setError('Rise must be non-negative and Run must be positive.');
      setIsCalculated(false);
      return;
    }

    setError('');

    const gradientRatio = `${rise}:${run}`;
    const gradientPercentage = (rise / run) * 100;
    const gradientAngleRadians = Math.atan(rise / run);
    const gradientAngleDegrees = (gradientAngleRadians * 180) / Math.PI;

    setResults({
      gradientRatio: gradientRatio,
      gradientPercentage: parseFloat(gradientPercentage.toFixed(2)),
      gradientAngleDegrees: parseFloat(gradientAngleDegrees.toFixed(2)),
      gradientAngleRadians: parseFloat(gradientAngleRadians.toFixed(2)),
    });
    setIsCalculated(true);
  };

  const clearAll = () => {
    setRise(12);
    setRun(12);
    setResults({
      gradientRatio: '',
      gradientPercentage: 0,
      gradientAngleDegrees: 0,
      gradientAngleRadians: 0,
    });
    setIsCalculated(false);
    setError('');
  };

  const gradientData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Percentage', value: results.gradientPercentage, fill: 'hsl(var(--wa))' },
      { name: 'Angle (Degrees)', value: results.gradientAngleDegrees, fill: 'hsl(var(--su))' },
    ];
  }, [isCalculated, results.gradientPercentage, results.gradientAngleDegrees]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Gradient Inputs</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text">Rise (Vertical Change)</span></label>
              <input type="number" value={rise} onChange={(e) => setRise(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 12" />
              <label className="label"><span className="label-text-alt">e.g., 12 inches, 1 meter</span></label>
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text">Run (Horizontal Change)</span></label>
              <input type="number" value={run} onChange={(e) => setRun(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 12" />
              <label className="label"><span className="label-text-alt">e.g., 12 inches, 1 meter</span></label>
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
                        <p>This Gradient Calculator determines the slope or steepness of a surface based on its rise and run. It provides the gradient as a ratio, percentage, and angle in both degrees and radians, useful for construction, landscaping, and engineering.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateGradient} className="btn btn-primary w-full btn-lg">
                 Calculate Gradient
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter rise and run to calculate gradient</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Gradient Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Gradient Ratio (Rise:Run):</span>
                    <span className="font-bold text-primary">{results.gradientRatio}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Gradient Percentage:</span>
                    <span className="font-bold text-accent">{results.gradientPercentage}%</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Gradient Angle (Degrees):</span>
                    <span className="font-bold text-info">{results.gradientAngleDegrees}°</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Gradient Angle (Radians):</span>
                    <span className="font-bold text-success">{results.gradientAngleRadians} rad</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title">Gradient Visualization</h3>
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={gradientData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis>
                        <Label value="Value" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip formatter={(value: number, name: string) => name === 'Percentage' ? `${value.toFixed(2)}%` : `${value.toFixed(2)}°`} />
                      <Legend />
                      <Bar dataKey="value" name="Gradient Value">
                        {
                          gradientData.map((entry, index) => (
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