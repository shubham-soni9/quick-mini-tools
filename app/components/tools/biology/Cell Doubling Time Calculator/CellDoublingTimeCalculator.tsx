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

// Main Component for the Cell Doubling Time Calculator
export default function CellDoublingTimeCalculator() {
  // --- State Management ---
  // Inputs
  const [initialCount, setInitialCount] = useState<number>(1e5); // Initial number of cells
  const [finalCount, setFinalCount] = useState<number>(8e5); // Final number of cells
  const [duration, setDuration] = useState<number>(48); // Time in hours
  const [timeUnit, setTimeUnit] = useState<'hours' | 'days'>('hours');

  // Outputs
  const [results, setResults] = useState({
    doublingTime: 0,
    generations: 0,
    growthRate: 0, // generations per hour
  });
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'growth' | 'comparison'>('growth');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateDoublingTime = () => {
    // Validate inputs
    if (initialCount <= 0 || finalCount <= 0 || duration <= 0) {
      setError('All input values must be positive.');
      setIsCalculated(false);
      return;
    }
    if (finalCount <= initialCount) {
      setError('Final Cell Count must be greater than Initial Cell Count.');
      setIsCalculated(false);
      return;
    }
    setError('');

    const timeInHours = timeUnit === 'days' ? duration * 24 : duration;

    // Formula: Doubling Time = T * (ln(2)) / (ln(Final Count / Initial Count)) [2, 3]
    const ln2 = Math.log(2);
    const lnFinalOverInitial = Math.log(finalCount / initialCount);
    
    const doublingTime = timeInHours * (ln2 / lnFinalOverInitial);
    
    // Number of generations = log2(Final/Initial)
    const generations = Math.log2(finalCount / initialCount);
    
    // Growth rate = generations per hour
    const growthRate = generations / timeInHours;

    setResults({
      doublingTime: parseFloat(doublingTime.toFixed(2)),
      generations: parseFloat(generations.toFixed(2)),
      growthRate: parseFloat(growthRate.toFixed(2)),
    });
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const growthCurveData = useMemo(() => {
    if (!isCalculated) return [];
    const data = [];
    const points = 50;
    const timeInHours = timeUnit === 'days' ? duration * 24 : duration;
    
    for (let i = 0; i <= points; i++) {
        const t = (i / points) * timeInHours;
        // Exponential growth formula: N(t) = N0 * 2^(t/Td) [11]
        const cellCount = initialCount * Math.pow(2, t / results.doublingTime);
        data.push({
            time: parseFloat(t.toFixed(1)),
            count: parseFloat(cellCount.toExponential(2)),
        });
    }
    return data;
  }, [isCalculated, results.doublingTime, initialCount, duration, timeUnit]);

  const countComparisonData = useMemo(() => {
     if (!isCalculated) return [];
     return [
       { name: 'Initial', count: initialCount },
       { name: 'Final', count: finalCount }
     ];
  }, [isCalculated, initialCount, finalCount]);


  // --- UI Helper Functions ---
  const clearAll = () => {
    setInitialCount(1e5);
    setFinalCount(8e5);
    setDuration(48);
    setTimeUnit('hours');
    setResults({ doublingTime: 0, generations: 0, growthRate: 0 });
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Growth Parameters</h2>
            
            {/* Initial Cell Count */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Initial Cell Count (N₀)</span></label>
              <input type="number" value={initialCount} onChange={(e) => setInitialCount(Number(e.target.value))} className="input input-bordered w-full" />
            </div>
            
            {/* Final Cell Count */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Final Cell Count (Nₜ)</span></label>
              <input type="number" value={finalCount} onChange={(e) => setFinalCount(Number(e.target.value))} className="input input-bordered w-full" />
            </div>

            {/* Duration */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Time Duration (t)</span></label>
              <div className="flex gap-2">
                <input type="number" value={duration} onChange={(e) => setDuration(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={timeUnit} onChange={(e) => setTimeUnit(e.target.value as 'hours' | 'days')} className="select select-bordered">
                  <option value="hours">Hours</option>
                  <option value="days">Days</option>
                </select>
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="flex justify-end">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Clear All
                </button>
            </div>

            {/* About Section */}
            <div className="py-2">
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start px-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    About this tool
                </button>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>This calculator determines the time it takes for a cell population to double, a key metric in cell culture. [2, 4] It is essential for assessing cell health, optimizing growth conditions, and planning experiments. [5, 10]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Doubling Time:</strong> The total time required for the cell population to double in number during exponential growth. [6]</li>
                            <li><strong>Generations:</strong> The number of doubling events that occurred during the time period.</li>
                        </ul>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">DT = t * ln(2) / ln(Nₜ / N₀)</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Charts */}
        <div className="flex-1 space-y-4 lg:pl-4">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateDoublingTime} className="btn btn-primary w-full btn-lg">
                 Calculate Doubling Time
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter growth parameters to see the results</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Growth Analysis</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Population Doubling Time:</span>
                    <span className="font-bold text-primary">{results.doublingTime} hours</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Number of Generations:</span>
                    <span className="font-semibold">{results.generations}</span>
                  </div>
                   <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Growth Rate (k):</span>
                    <span className="font-semibold">{results.growthRate} gen/hour</span>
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
                    <a className={`tab ${activeChart === 'growth' ? 'tab-active' : ''}`} onClick={() => setActiveChart('growth')}>Exponential Growth Curve</a> 
                    <a className={`tab ${activeChart === 'comparison' ? 'tab-active' : ''}`} onClick={() => setActiveChart('comparison')}>Count Comparison</a>
                  </div>
                
                <div className="h-72 mt-4">
                  {activeChart === 'growth' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={growthCurveData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="time" unit="h" name="Time" />
                        <YAxis 
                          type="number" 
                          domain={['dataMin', 'dataMax']}
                          tickFormatter={(tick) => tick.toExponential()}
                          name="Cell Count"
                        />
                        <Tooltip 
                          formatter={(value: number) => [value.toExponential(2), "Cell Count"]}
                          labelFormatter={(label) => `Time: ${label}h`}
                        />
                        <Legend verticalAlign="top"/>
                        <Line type="monotone" dataKey="count" name="Cell Count" stroke="hsl(var(--p))" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  )}

                  {activeChart === 'comparison' && (
                     <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={countComparisonData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis 
                           tickFormatter={(tick) => tick.toExponential()}
                           domain={[0, 'dataMax']}
                        />
                        <Tooltip formatter={(value: number) => value.toExponential(2)} />
                        <Bar dataKey="count" name="Cell Count">
                            <Cell fill="hsl(var(--sf))" />
                            <Cell fill="hsl(var(--pf))" />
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