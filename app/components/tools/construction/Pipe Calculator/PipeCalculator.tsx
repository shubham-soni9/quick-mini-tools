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

export default function PipeCalculator() {
  const [pipeDiameter, setPipeDiameter] = useState<number>(4); // inches
  const [pipeLength, setPipeLength] = useState<number>(100); // feet
  const [flowRate, setFlowRate] = useState<number>(0); // gallons per minute (gpm)
  const [fluidVelocity, setFluidVelocity] = useState<number>(0); // feet per second (fps)

  const [results, setResults] = useState({
    crossSectionalArea: 0,
    volumeCapacity: 0,
    calculatedFlowRate: 0,
    calculatedFluidVelocity: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculatePipe = () => {
    if (pipeDiameter <= 0 || pipeLength <= 0) {
      setError('Please enter valid positive numbers for Pipe Diameter and Pipe Length.');
      setIsCalculated(false);
      return;
    }

    setError('');

    // Convert diameter to feet
    const diameterFt = pipeDiameter / 12;

    // Cross-sectional area (sq ft)
    const crossSectionalArea = Math.PI * Math.pow(diameterFt / 2, 2);

    // Volume capacity (cubic feet)
    const volumeCapacity = crossSectionalArea * pipeLength;

    // If flow rate is provided, calculate velocity
    let calculatedFluidVelocity = 0;
    if (flowRate > 0) {
      // Convert gpm to cfs (1 gpm = 0.002228 cfs)
      const flowRateCfs = flowRate * 0.002228;
      calculatedFluidVelocity = flowRateCfs / crossSectionalArea;
    }

    // If velocity is provided, calculate flow rate
    let calculatedFlowRate = 0;
    if (fluidVelocity > 0) {
      calculatedFlowRate = fluidVelocity * crossSectionalArea / 0.002228; // Convert cfs to gpm
    }

    setResults({
      crossSectionalArea: parseFloat(crossSectionalArea.toFixed(4)),
      volumeCapacity: parseFloat(volumeCapacity.toFixed(2)),
      calculatedFlowRate: parseFloat(calculatedFlowRate.toFixed(2)),
      calculatedFluidVelocity: parseFloat(calculatedFluidVelocity.toFixed(2)),
    });
    setIsCalculated(true);
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    const data = [];
    if (results.calculatedFlowRate > 0) {
      data.push({ name: 'Calculated Flow Rate (gpm)', value: results.calculatedFlowRate });
    }
    if (results.calculatedFluidVelocity > 0) {
      data.push({ name: 'Calculated Fluid Velocity (fps)', value: results.calculatedFluidVelocity });
    }
    return data;
  }, [isCalculated, results.calculatedFlowRate, results.calculatedFluidVelocity]);

  const clearAll = () => {
    setPipeDiameter(4);
    setPipeLength(100);
    setFlowRate(0);
    setFluidVelocity(0);
    setResults({
      crossSectionalArea: 0,
      volumeCapacity: 0,
      calculatedFlowRate: 0,
      calculatedFluidVelocity: 0,
    });
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Pipe Inputs</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Pipe Diameter (inches)</span></label>
              <input type="number" value={pipeDiameter} onChange={(e) => setPipeDiameter(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 4" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Pipe Length (feet)</span></label>
              <input type="number" value={pipeLength} onChange={(e) => setPipeLength(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 100" />
            </div>

            <div className="divider">Optional: Enter Flow Rate OR Fluid Velocity</div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Flow Rate (gallons per minute - gpm)</span></label>
              <input type="number" value={flowRate} onChange={(e) => setFlowRate(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 50" />
              <label className="label">
                <span className="label-text-alt">Enter 0 if calculating from Fluid Velocity</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Fluid Velocity (feet per second - fps)</span></label>
              <input type="number" value={fluidVelocity} onChange={(e) => setFluidVelocity(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5" />
              <label className="label">
                <span className="label-text-alt">Enter 0 if calculating from Flow Rate</span>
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
                        <p>This calculator helps determine key properties of pipes, including cross-sectional area, volume capacity, and the relationship between flow rate and fluid velocity. It is useful for plumbing, irrigation, and fluid transfer system design.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculatePipe} className="btn btn-primary w-full btn-lg">
                 Calculate Pipe Properties
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter pipe dimensions and one flow parameter to calculate properties</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Cross-Sectional Area:</span>
                    <span className="font-bold text-primary">{results.crossSectionalArea} sq ft</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Volume Capacity:</span>
                    <span className="font-bold text-accent">{results.volumeCapacity} cu ft</span>
                  </div>
                  {results.calculatedFlowRate > 0 && (
                    <div className="flex justify-between items-center text-lg">
                      <span className="text-base-content/70">Calculated Flow Rate:</span>
                      <span className="font-bold text-info">{results.calculatedFlowRate} gpm</span>
                    </div>
                  )}
                  {results.calculatedFluidVelocity > 0 && (
                    <div className="flex justify-between items-center text-lg">
                      <span className="text-base-content/70">Calculated Fluid Velocity:</span>
                      <span className="font-bold text-warning">{results.calculatedFluidVelocity} fps</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {isCalculated && chartData.length > 0 && (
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
                      <Tooltip formatter={(value: number, name: string) => `${value.toFixed(2)} ${name.includes('Flow') ? 'gpm' : 'fps'}`} />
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