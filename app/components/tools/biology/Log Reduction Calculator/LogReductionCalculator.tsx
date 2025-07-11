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

// Main Component for the Log Reduction Calculator
export default function LogReductionCalculator() {
  // --- State Management ---
  // Inputs
  const [initialCount, setInitialCount] = useState<number>(1000000); // Before disinfection
  const [finalCount, setFinalCount] = useState<number>(100);    // After disinfection

  // Outputs
  const [results, setResults] = useState({
    logReduction: 0,
    percentReduction: 0,
  });
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'counts' | 'reduction'>('counts');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateLogReduction = () => {
    // Validate inputs
    if (initialCount <= 0 || finalCount < 0) {
      setError('Counts must be positive numbers. Final Count can be zero.');
      setIsCalculated(false);
      return;
    }
    if (finalCount >= initialCount) {
      setError('Final Count must be less than Initial Count for a reduction.');
      setIsCalculated(false);
      return;
    }
    setError('');

    // Log Reduction = log10(Initial / Final)
    // If finalCount is 0, it's a complete kill. We use 1 to avoid log(infinity).
    const effectiveFinalCount = finalCount === 0 ? 1 : finalCount;
    const logReduction = Math.log10(initialCount / effectiveFinalCount);

    // Percent Reduction = ((Initial - Final) / Initial) * 100
    const percentReduction = ((initialCount - finalCount) / initialCount) * 100;

    setResults({
      logReduction: parseFloat(logReduction.toFixed(2)),
      percentReduction: parseFloat(percentReduction.toFixed(2)),
    });
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const countComparisonData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Initial', count: initialCount },
      { name: 'Final', count: finalCount }
    ];
  }, [isCalculated, initialCount, finalCount]);

  const reductionChartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Log Reduction', value: results.logReduction }
    ];
  }, [isCalculated, results.logReduction]);


  // --- UI Helper Functions ---
  const clearAll = () => {
    setInitialCount(1000000);
    setFinalCount(100);
    setResults({ logReduction: 0, percentReduction: 0 });
    setIsCalculated(false);
    setError('');
  };
  
  const getReductionLevel = () => {
      if(results.logReduction >= 6) return { text: "Sterilization Level", color: "text-success"};
      if(results.logReduction >= 5) return { text: "High-Level Disinfection", color: "text-primary"}; // [15]
      if(results.logReduction >= 3) return { text: "Sanitization Level", color: "text-warning"}; // [7]
      if(results.logReduction >= 1) return { text: "Basic Reduction", color: "text-info"};
      return {text: "Low Reduction", color: "text-base-content"}
  }

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Microorganism Counts</h2>
            
            {/* Initial Count (CFU) */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Initial Count (Before Disinfection)</span></label>
              <input type="number" value={initialCount} onChange={(e) => setInitialCount(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1000000" />
              <label className="label">
                <span className="label-text-alt">Number of Colony Forming Units (CFU)</span>
              </label>
            </div>
            
            {/* Final Count (CFU) */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Final Count (After Disinfection)</span></label>
              <input type="number" value={finalCount} onChange={(e) => setFinalCount(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 100" />
               <label className="label">
                <span className="label-text-alt">Enter 0 for a complete kill</span>
              </label>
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
                        <p>Log reduction is a standard measure used to quantify the effectiveness of a disinfection process. [3] It represents the change in the number of living microorganisms on a logarithmic scale. [2, 15]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>1-Log Reduction:</strong> 90% of microbes are eliminated. [12]</li>
                            <li><strong>3-Log Reduction:</strong> 99.9% of microbes are eliminated (a common standard for sanitizers). [7, 8]</li>
                            <li><strong>6-Log Reduction:</strong> 99.9999% of microbes are eliminated, a requirement for EPA-registered disinfectants and sterilization processes. [1, 3, 7]</li>
                        </ul>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Log Reduction = log₁₀(Initial / Final)</p>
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
              <button onClick={calculateLogReduction} className="btn btn-primary w-full btn-lg">
                 Calculate Reduction
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter counts to see the disinfection efficacy</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Disinfection Efficacy</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Log Reduction:</span>
                    <span className="font-bold text-primary">{results.logReduction} log</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Percentage Reduction:</span>
                    <span className="font-bold text-accent">{finalCount === 0 ? '>': ''}{results.percentReduction}%</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Efficacy Level:</span>
                    <span className={`font-bold ${getReductionLevel().color}`}>{getReductionLevel().text}</span>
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
                    <a className={`tab ${activeChart === 'counts' ? 'tab-active' : ''}`} onClick={() => setActiveChart('counts')}>Count Comparison</a> 
                    <a className={`tab ${activeChart === 'reduction' ? 'tab-active' : ''}`} onClick={() => setActiveChart('reduction')}>Log Reduction Value</a>
                  </div>
                
                <div className="h-72 mt-4">
                  {activeChart === 'counts' && (
                     <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={countComparisonData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                           <CartesianGrid strokeDasharray="3 3" />
                           <XAxis dataKey="name" />
                           <YAxis scale="log" domain={['auto', 'auto']} allowDataOverflow={true}>
                               <Label value="CFU Count (Log Scale)" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                           </YAxis>
                           <Tooltip formatter={(value: number) => value.toExponential(2)} />
                           <Legend />
                           <Bar dataKey="count" name="CFU Count">
                               <Cell fill="hsl(var(--wa))" />
                               <Cell fill="hsl(var(--su))" />
                           </Bar>
                        </BarChart>
                     </ResponsiveContainer>
                  )}

                   {activeChart === 'reduction' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={reductionChartData} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" domain={[0, (dataMax: number) => Math.max(dataMax + 1, 7)]}/>
                        <YAxis type="category" dataKey="name" width={100} />
                        <Tooltip formatter={(value) => `${value} log`} />
                        <Bar dataKey="value" name="Log Reduction" barSize={40} fill="hsl(var(--p))" />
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