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

export default function RoofPitchCalculator() {
  const [rise, setRise] = useState<number>(0);
  const [run, setRun] = useState<number>(12); // Standard 12 inches run

  const [results, setResults] = useState({
    pitchRatio: '',
    pitchAngle: 0,
    slopePercentage: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateRoofPitch = () => {
    if (rise < 0 || run <= 0) {
      setError('Please enter valid positive numbers for Rise and Run.');
      setIsCalculated(false);
      return;
    }

    setError('');

    const pitchRatio = `${rise}/${run}`;
    const pitchAngle = parseFloat((Math.atan(rise / run) * (180 / Math.PI)).toFixed(2));
    const slopePercentage = parseFloat(((rise / run) * 100).toFixed(2));

    setResults({
      pitchRatio,
      pitchAngle,
      slopePercentage,
    });
    setIsCalculated(true);
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Pitch Angle (degrees)', value: results.pitchAngle },
      { name: 'Slope Percentage', value: results.slopePercentage },
    ];
  }, [isCalculated, results.pitchAngle, results.slopePercentage]);

  const clearAll = () => {
    setRise(0);
    setRun(12);
    setResults({ pitchRatio: '', pitchAngle: 0, slopePercentage: 0 });
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Roof Pitch Inputs</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Rise (inches)</span></label>
              <input type="number" value={rise} onChange={(e) => setRise(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 4" />
              <label className="label">
                <span className="label-text-alt">Vertical rise in inches</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Run (inches)</span></label>
              <input type="number" value={run} onChange={(e) => setRun(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 12" />
              <label className="label">
                <span className="label-text-alt">Horizontal run in inches (standard is 12)</span>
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
                        <p>This calculator helps you determine the pitch, angle, and slope percentage of your roof based on its rise and run. Understanding roof pitch is crucial for roofing projects, material selection, and structural integrity.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateRoofPitch} className="btn btn-primary w-full btn-lg">
                 Calculate Roof Pitch
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter rise and run to calculate roof pitch</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Pitch Ratio:</span>
                    <span className="font-bold text-primary">{results.pitchRatio}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Pitch Angle:</span>
                    <span className="font-bold text-accent">{results.pitchAngle}°</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Slope Percentage:</span>
                    <span className="font-bold text-secondary">{results.slopePercentage}%</span>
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
                        <Label value="Value" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip formatter={(value: number, name: string) => `${value.toFixed(2)} ${name.includes('Angle') ? '°' : '%'}`} />
                      <Legend />
                      <Bar dataKey="value" name="Value" fill="hsl(var(--p))">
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