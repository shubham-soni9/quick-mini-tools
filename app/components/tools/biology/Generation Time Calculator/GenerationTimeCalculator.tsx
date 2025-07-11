"use client";

import { useState, useMemo } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell
} from 'recharts';

// Main Component for the Generation Time Calculator
export default function GenerationTimeCalculator() {
  // --- State Management ---
  // Inputs
  const [initialCells, setInitialCells] = useState<number>(1000); // N₀
  const [finalCells, setFinalCells] = useState<number>(1000000); // Nₜ
  const [totalTime, setTotalTime] = useState<number>(240); // in minutes

  // Outputs
  const [results, setResults] = useState({
    numGenerations: 0,
    generationTime: 0,
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'growth' | 'comparison'>('growth');
  const [showAbout, setShowAbout] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // --- Calculation Logic ---
  const calculateGenerationTime = () => {
    // Validate inputs
    if (initialCells <= 0 || finalCells <= 0 || totalTime <= 0) {
      setError("All input values must be greater than zero.");
      setIsCalculated(false);
      return;
    }
    if (finalCells < initialCells) {
      setError("Final number of cells must be greater than or equal to the initial number.");
      setIsCalculated(false);
      return;
    }

    setError(null);

    // If initial and final are the same, no growth occurred.
    if (finalCells === initialCells) {
        setResults({ numGenerations: 0, generationTime: Infinity });
        setIsCalculated(true);
        return;
    }

    // Calculate the number of generations (n)
    // n = log₂(Nₜ / N₀)
    const numGenerations = Math.log2(finalCells / initialCells);

    // Calculate generation time (g), the time per generation
    // g = t / n
    const generationTime = totalTime / numGenerations;

    setResults({
      numGenerations: parseFloat(numGenerations.toFixed(2)),
      generationTime: parseFloat(generationTime.toFixed(2)),
    });
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const comparisonData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Initial Population', count: initialCells },
      { name: 'Final Population', count: finalCells }
    ];
  }, [isCalculated, initialCells, finalCells]);

  const growthData = useMemo(() => {
    if (!isCalculated || !results.generationTime || results.generationTime === Infinity) return [];
    
    const data = [];
    const steps = 50; // Number of points to plot on the graph
    const timeStep = totalTime / steps;
    
    for (let i = 0; i <= steps; i++) {
        const currentTime = i * timeStep;
        // N(t) = N₀ * 2^(t/g)
        const cellCount = initialCells * Math.pow(2, currentTime / results.generationTime);
        data.push({
            time: parseFloat(currentTime.toFixed(2)),
            population: parseFloat(cellCount.toFixed(0)),
        });
    }
    return data;
  }, [isCalculated, results.generationTime, initialCells, totalTime]);


  // --- UI Helper Functions ---
  const clearAll = () => {
    setInitialCells(1000);
    setFinalCells(1000000);
    setTotalTime(240);
    setResults({ numGenerations: 0, generationTime: 0 });
    setIsCalculated(false);
    setError(null);
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Input Parameters</h2>
            
            {/* Initial Number of Cells */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Initial Number of Cells (N₀)</span></label>
              <input type="number" value={initialCells} onChange={(e) => setInitialCells(Number(e.target.value))} className="input input-bordered w-full" />
            </div>

            {/* Final Number of Cells */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Final Number of Cells (Nₜ)</span></label>
              <input type="number" value={finalCells} onChange={(e) => setFinalCells(Number(e.target.value))} className="input input-bordered w-full" />
            </div>

            {/* Total Time */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Total Time (t)</span></label>
              <input type="number" value={totalTime} onChange={(e) => setTotalTime(Number(e.target.value))} className="input input-bordered w-full" />
              <label className="label">
                <span className="label-text-alt">Specify the total duration of exponential growth (e.g., in minutes)</span>
              </label>
            </div>
            
            {/* Action Buttons */}
            <div className="flex justify-end">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Clear All
                </button>
            </div>

             <div className="my-1"></div>
            {/* About Section */}
            <div className="form-control">
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    About this tool
                </button>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>This calculator determines the generation time (or doubling time) of a bacterial population during the exponential growth phase.</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Generation Time (g):</strong> The time it takes for the population to double in size.</li>
                            <li><strong>Number of Generations (n):</strong> The total number of doublings that occurred.</li>
                        </ul>
                        <p>The calculations are based on the following formulas:</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">n = log₂(Nₜ / N₀)</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">g = t / n</p>
                    </div>
                )}
            </div>
             <div className="my-1"></div>
          </div>
        </div>

        {/* Right Side: Results & Charts */}
        <div className="flex-1 space-y-4 lg:ml-4">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateGenerationTime} className="btn btn-primary w-full btn-lg">
                 Calculate Generation Time
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter parameters and click Calculate</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Generation Time (g):</span>
                    <span className="font-bold text-primary">{isFinite(results.generationTime) ? `${results.generationTime} min` : 'N/A (No Growth)'}</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Number of Generations (n):</span>
                    <span className="font-semibold">{results.numGenerations}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                 <div className="tabs tabs-boxed">
                    <a className={`tab ${activeChart === 'growth' ? 'tab-active' : ''}`} onClick={() => setActiveChart('growth')}>Growth Curve</a> 
                    <a className={`tab ${activeChart === 'comparison' ? 'tab-active' : ''}`} onClick={() => setActiveChart('comparison')}>Population Comparison</a>
                  </div>
                
                <div className="h-72 mt-4">
                  {activeChart === 'growth' && (
                     <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={growthData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="time" unit=" min" name="Time" />
                        <YAxis width={80} tickFormatter={(value) => new Intl.NumberFormat('en-US', { notation: 'compact', compactDisplay: 'short' }).format(value as number)} />
                        <Tooltip formatter={(value, name) => [new Intl.NumberFormat('en-US').format(value as number), name]} />
                        <Legend />
                        <Line type="monotone" dataKey="population" name="Cell Population" stroke="#8884d8" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  )}

                   {activeChart === 'comparison' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={comparisonData} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" tickFormatter={(value) => new Intl.NumberFormat('en-US', { notation: 'compact', compactDisplay: 'short' }).format(value as number)} />
                        <YAxis type="category" dataKey="name" width={120} />
                        <Tooltip formatter={(value) => new Intl.NumberFormat('en-US').format(value as number)} />
                        <Legend />
                        <Bar dataKey="count" name="Cell Count">
                            {comparisonData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={index === 0 ? '#82ca9d' : '#8884d8'} />
                            ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}