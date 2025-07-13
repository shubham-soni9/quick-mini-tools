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

export default function SprinklerCalculator() {
  const [areaLength, setAreaLength] = useState<number>(10); // meters
  const [areaWidth, setAreaWidth] = useState<number>(10); // meters
  const [sprinklerCoverageRadius, setSprinklerCoverageRadius] = useState<number>(3); // meters
  const [sprinklerFlowRate, setSprinklerFlowRate] = useState<number>(5); // Liters Per Minute (LPM)

  const [results, setResults] = useState({
    totalArea: 0,
    numSprinklerHeads: 0,
    totalFlowRate: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateSprinkler = () => {
    if (areaLength <= 0 || areaWidth <= 0 || sprinklerCoverageRadius <= 0 || sprinklerFlowRate <= 0) {
      setError('All dimensions and rates must be positive numbers.');
      setIsCalculated(false);
      return;
    }

    setError('');

    const totalArea = areaLength * areaWidth;
    // Approximate number of heads based on area and individual head coverage
    // Assuming square coverage for simplicity, and some overlap for efficiency
    const coverageAreaPerHead = Math.PI * sprinklerCoverageRadius * sprinklerCoverageRadius; // Circular coverage
    const estimatedNumHeads = Math.ceil(totalArea / (coverageAreaPerHead * 0.75)); // 75% efficiency for overlap

    const totalFlowRate = estimatedNumHeads * sprinklerFlowRate;
    
    setResults({
      totalArea: parseFloat(totalArea.toFixed(2)),
      numSprinklerHeads: estimatedNumHeads,
      totalFlowRate: parseFloat(totalFlowRate.toFixed(2)),
    });
    setIsCalculated(true);
  };

  const clearAll = () => {
    setAreaLength(10);
    setAreaWidth(10);
    setSprinklerCoverageRadius(3);
    setSprinklerFlowRate(5);
    setResults({
      totalArea: 0,
      numSprinklerHeads: 0,
      totalFlowRate: 0,
    });
    setIsCalculated(false);
    setError('');
  };

  const resultsData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Total Area', value: results.totalArea, unit: 'm²' },
      { name: 'Number of Heads', value: results.numSprinklerHeads, unit: 'heads' },
      { name: 'Total Flow Rate', value: results.totalFlowRate, unit: 'LPM' },
    ];
  }, [isCalculated, results.totalArea, results.numSprinklerHeads, results.totalFlowRate]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Area Dimensions</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Area Length (meters)</span></label>
              <input type="number" value={areaLength} onChange={(e) => setAreaLength(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Area Width (meters)</span></label>
              <input type="number" value={areaWidth} onChange={(e) => setAreaWidth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" />
            </div>

            <h2 className="card-title mt-4">Sprinkler Head Specifications</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Sprinkler Coverage Radius (meters)</span></label>
              <input type="number" value={sprinklerCoverageRadius} onChange={(e) => setSprinklerCoverageRadius(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 3" />
              <label className="label"><span className="label-text-alt">The radius of water coverage for a single sprinkler head.</span></label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Sprinkler Flow Rate (Liters Per Minute)</span></label>
              <input type="number" value={sprinklerFlowRate} onChange={(e) => setSprinklerFlowRate(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5" />
              <label className="label"><span className="label-text-alt">The amount of water a single sprinkler head uses per minute.</span></label>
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
                        <p>This Sprinkler Calculator helps you estimate the number of sprinkler heads and the total water flow rate needed for your irrigation area. Proper sprinkler system design ensures efficient water distribution and healthy plant growth.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateSprinkler} className="btn btn-primary w-full btn-lg">
                 Calculate Sprinkler Requirements
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter area and sprinkler details to calculate requirements</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Sprinkler System Estimates</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Area to Irrigate:</span>
                    <span className="font-bold text-primary">{results.totalArea} m²</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Estimated Number of Sprinkler Heads:</span>
                    <span className="font-bold text-accent">{results.numSprinklerHeads} heads</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Flow Rate Required:</span>
                    <span className="font-bold text-info">{results.totalFlowRate} LPM</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title">Sprinkler System Overview</h3>
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={resultsData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis>
                        <Label value="Value" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip formatter={(value: number, name: string, props: any) => [`${value.toFixed(2)} ${props.payload.unit}`, name]} />
                      <Legend />
                      <Bar dataKey="value" name="Value">
                        {
                          resultsData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={index === 0 ? 'hsl(var(--wa))' : index === 1 ? 'hsl(var(--su))' : 'hsl(var(--p))'} />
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