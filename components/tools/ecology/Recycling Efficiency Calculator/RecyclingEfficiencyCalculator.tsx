"use client";

import { useState } from 'react';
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

export default function RecyclingEfficiencyCalculator() {
  // --- State Management ---
  // Inputs
  const [totalWasteGenerated, setTotalWasteGenerated] = useState<number>(1000); // kg
  const [totalRecycledMaterial, setTotalRecycledMaterial] = useState<number>(300); // kg
  const [recoverableMaterial, setRecoverableMaterial] = useState<number>(250); // kg

  // Outputs
  const [results, setResults] = useState({
    recyclingRate: 0,
    recoveryEfficiency: 0,
    overallEfficiency: 0,
  });
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'rates' | 'efficiency'>('rates');
  const [showAbout, setShowAbout] = useState(true);
  const [ratesData, setRatesData] = useState<Array<{name: string, value: number}>>([]);
  const [efficiencyData, setEfficiencyData] = useState<Array<{name: string, value: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  // --- Calculation Logic ---
  const calculateRecyclingEfficiency = async () => {
    // Validate inputs
    if (totalWasteGenerated <= 0 || totalRecycledMaterial < 0 || recoverableMaterial < 0) {
      setError('Total Waste Generated must be positive. Other inputs must be non-negative.');
      setIsCalculated(false);
      setRatesData([]);
      setEfficiencyData([]);
      setIsChartLoading(false);
      return;
    }
    if (totalRecycledMaterial > totalWasteGenerated) {
      setError('Total Recycled Material cannot exceed Total Waste Generated.');
      setIsCalculated(false);
      setRatesData([]);
      setEfficiencyData([]);
      setIsChartLoading(false);
      return;
    }
    if (recoverableMaterial > totalRecycledMaterial) {
      setError('Recoverable Material cannot exceed Total Recycled Material.');
      setIsCalculated(false);
      setRatesData([]);
      setEfficiencyData([]);
      setIsChartLoading(false);
      return;
    }
    setError('');

    // Recycling Rate (%)
    const recyclingRate = (totalRecycledMaterial / totalWasteGenerated) * 100;

    // Recovery Efficiency (%)
    const recoveryEfficiency = (recoverableMaterial / totalRecycledMaterial) * 100;

    // Overall Efficiency (%)
    const overallEfficiency = (recoverableMaterial / totalWasteGenerated) * 100;

    setResults({
      recyclingRate: parseFloat(recyclingRate.toFixed(2)),
      recoveryEfficiency: parseFloat(recoveryEfficiency.toFixed(2)),
      overallEfficiency: parseFloat(overallEfficiency.toFixed(2)),
    });
    setIsCalculated(true);
    setIsChartLoading(true);
    setRatesData([]);
    setEfficiencyData([]);

    setTimeout(() => {
      setRatesData([
        { name: 'Recycling Rate', value: parseFloat(recyclingRate.toFixed(2)) },
        { name: 'Overall Efficiency', value: parseFloat(overallEfficiency.toFixed(2)) }
      ]);
      setEfficiencyData([
        { name: 'Recovery Efficiency', value: parseFloat(recoveryEfficiency.toFixed(2)) }
      ]);
      setIsChartLoading(false);
    }, 0);
  };

  // --- UI Helper Functions ---
  const clearAll = () => {
    setTotalWasteGenerated(1000);
    setTotalRecycledMaterial(300);
    setRecoverableMaterial(250);
    setResults({ recyclingRate: 0, recoveryEfficiency: 0, overallEfficiency: 0 });
    setIsCalculated(false);
    setError('');
    setRatesData([]);
    setEfficiencyData([]);
    setIsChartLoading(false);
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Recycling Parameters</h2>
            
            {/* Total Waste Generated */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Total Waste Generated (kg)</span></label>
              <input type="number" value={totalWasteGenerated} onChange={(e) => setTotalWasteGenerated(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1000" step="1" min="0" />
              <label className="label">
                <span className="label-text-alt">Total mass of waste produced in a given period.</span>
              </label>
            </div>
            
            {/* Total Material Collected for Recycling */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Total Material Collected for Recycling (kg)</span></label>
              <input type="number" value={totalRecycledMaterial} onChange={(e) => setTotalRecycledMaterial(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 300" step="1" min="0" />
               <label className="label">
                <span className="label-text-alt">Mass of material collected for recycling.</span>
              </label>
            </div>

            {/* Recoverable Material */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Recoverable Material (kg)</span></label>
              <input type="number" value={recoverableMaterial} onChange={(e) => setRecoverableMaterial(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 250" step="1" min="0" />
               <label className="label">
                <span className="label-text-alt">Mass of material actually recovered and reprocessed after sorting/cleaning.</span>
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
                        <p>This calculator helps assess the efficiency of recycling programs by calculating the recycling rate, recovery efficiency, and overall efficiency. Understanding these metrics is crucial for optimizing waste management and promoting a circular economy.</p>
                        <p><strong>Recycling Rate:</strong> Percentage of total waste generated that is collected for recycling. <strong>Recovery Efficiency:</strong> Percentage of collected recycled material that is actually recovered and reprocessed. <strong>Overall Efficiency:</strong> Percentage of total waste generated that is effectively recovered through recycling.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Recycling Rate (%) = (Total Recycled Material / Total Waste Generated) * 100</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Recovery Efficiency (%) = (Recoverable Material / Total Recycled Material) * 100</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Overall Efficiency (%) = (Recoverable Material / Total Waste Generated) * 100</p>
                        <p className="text-sm text-warning mt-2">Note: This is a simplified model. Actual recycling efficiency can be influenced by contamination, sorting technologies, and market demand for recycled materials. For precise assessments, detailed waste audits and material flow analyses are recommended.</p>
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
              <button onClick={calculateRecyclingEfficiency} className="btn btn-primary w-full btn-lg">
                 Calculate Recycling Efficiency
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter parameters to estimate recycling efficiency.</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Recycling Efficiency Estimates</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Recycling Rate:</span>
                    <span className="font-bold text-primary">{results.recyclingRate}%</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Recovery Efficiency:</span>
                    <span className="font-bold text-accent">{results.recoveryEfficiency}%</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Overall Efficiency:</span>
                    <span className="font-bold text-info">{results.overallEfficiency}%</span>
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
                    <a className={`tab ${activeChart === 'rates' ? 'tab-active' : ''}`} onClick={() => setActiveChart('rates')}>Rates & Overall Efficiency</a> 
                    <a className={`tab ${activeChart === 'efficiency' ? 'tab-active' : ''}`} onClick={() => setActiveChart('efficiency')}>Recovery Efficiency</a>
                  </div>
                
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : activeChart === 'rates' && ratesData.length > 0 ? (
                     <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={ratesData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                           <CartesianGrid strokeDasharray="3 3" />
                           <XAxis dataKey="name" />
                           <YAxis domain={[0, 100]}>
                               <Label value="Percentage (%)" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                           </YAxis>
                           <Tooltip />
                           <Legend />
                           <Bar dataKey="value" name="Efficiency" >
                               <Cell fill="hsl(var(--p))" />
                               <Cell fill="hsl(var(--su))" />
                           </Bar>
                        </BarChart>
                     </ResponsiveContainer>
                  ) : activeChart === 'efficiency' && efficiencyData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={efficiencyData} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" domain={[0, 100]}/>
                        <YAxis type="category" dataKey="name" width={100} />
                        <Tooltip />
                        <Bar dataKey="value" name="Recovery Efficiency" barSize={40} fill="hsl(var(--ac))" />
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex items-center justify-center h-full text-base-content/60">
                      Click calculate to generate chart
                    </div>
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