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

export default function WasteReductionCalculator() {
  // --- State Management ---
  // Inputs
  const [initialWasteGenerated, setInitialWasteGenerated] = useState<number>(1000); // kg/month
  const [targetReductionPercentage, setTargetReductionPercentage] = useState<number>(20); // %
  const [currentRecyclingRate, setCurrentRecyclingRate] = useState<number>(30); // %
  const [currentCompostingRate, setCurrentCompostingRate] = useState<number>(10); // %

  // Outputs
  const [results, setResults] = useState({
    targetWasteGenerated: 0,
    potentialRecyclingIncrease: 0,
    potentialCompostingIncrease: 0,
    totalReductionAchieved: 0,
  });
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'wasteComparison' | 'diversionPotential'>('wasteComparison');
  const [showAbout, setShowAbout] = useState(true);
  const [wasteComparisonData, setWasteComparisonData] = useState<Array<{name: string, value: number}>>([]);
  const [diversionPotentialData, setDiversionPotentialData] = useState<Array<{name: string, value: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  // --- Calculation Logic ---
  const calculateWasteReduction = async () => {
    // Validate inputs
    if (initialWasteGenerated <= 0 || targetReductionPercentage < 0 || targetReductionPercentage > 100 ||
        currentRecyclingRate < 0 || currentRecyclingRate > 100 ||
        currentCompostingRate < 0 || currentCompostingRate > 100) {
      setError('Please enter valid non-negative numbers. Percentages should be between 0 and 100.');
      setIsCalculated(false);
      setWasteComparisonData([]);
      setDiversionPotentialData([]);
      setIsChartLoading(false);
      return;
    }
    if (currentRecyclingRate + currentCompostingRate > 100) {
        setError('Current Recycling Rate and Composting Rate cannot sum to more than 100%.');
        setIsCalculated(false);
        setWasteComparisonData([]);
        setDiversionPotentialData([]);
        setIsChartLoading(false);
        return;
    }
    setError('');

    // Calculate target waste generated
    const targetWasteGenerated = initialWasteGenerated * (1 - targetReductionPercentage / 100);

    // Calculate total reduction achieved (which is the target reduction percentage)
    const totalReductionAchieved = targetReductionPercentage;

    // Conceptual potential increases in recycling/composting to meet the target
    // This assumes the reduction comes from diverting waste that was previously sent to landfill/incineration
    const currentDiversion = initialWasteGenerated * ((currentRecyclingRate + currentCompostingRate) / 100);
    const wasteToReduce = initialWasteGenerated - targetWasteGenerated;
    
    // This is a simplified approach. A more complex model would consider specific waste streams.
    // For demonstration, let's assume the reduction comes from increasing recycling and composting proportionally
    const remainingWasteAfterCurrentDiversion = initialWasteGenerated - currentDiversion;
    const potentialAdditionalDiversion = wasteToReduce;

    let potentialRecyclingIncrease = 0;
    let potentialCompostingIncrease = 0;

    if (remainingWasteAfterCurrentDiversion > 0) {
        // Distribute potential additional diversion proportionally to current recycling/composting efforts
        const currentRecyclingMass = initialWasteGenerated * (currentRecyclingRate / 100);
        const currentCompostingMass = initialWasteGenerated * (currentCompostingRate / 100);
        const currentTotalDiversionMass = currentRecyclingMass + currentCompostingMass;

        if (currentTotalDiversionMass > 0) {
            potentialRecyclingIncrease = (potentialAdditionalDiversion * (currentRecyclingMass / currentTotalDiversionMass));
            potentialCompostingIncrease = (potentialAdditionalDiversion * (currentCompostingMass / currentTotalDiversionMass));
        } else {
            // If no current recycling/composting, distribute equally or based on a default assumption
            potentialRecyclingIncrease = potentialAdditionalDiversion / 2;
            potentialCompostingIncrease = potentialAdditionalDiversion / 2;
        }
    }

    setResults({
      targetWasteGenerated: parseFloat(targetWasteGenerated.toFixed(2)),
      potentialRecyclingIncrease: parseFloat(potentialRecyclingIncrease.toFixed(2)),
      potentialCompostingIncrease: parseFloat(potentialCompostingIncrease.toFixed(2)),
      totalReductionAchieved: parseFloat(totalReductionAchieved.toFixed(2)),
    });
    setIsCalculated(true);
    setIsChartLoading(true);
    setWasteComparisonData([]);
    setDiversionPotentialData([]);

    setTimeout(() => {
      setWasteComparisonData([
        { name: 'Initial Waste', value: initialWasteGenerated },
        { name: 'Target Waste', value: parseFloat(targetWasteGenerated.toFixed(2)) }
      ]);
      setDiversionPotentialData([
        { name: 'Current Recycling', value: parseFloat((initialWasteGenerated * (currentRecyclingRate / 100)).toFixed(2)) },
        { name: 'Current Composting', value: parseFloat((initialWasteGenerated * (currentCompostingRate / 100)).toFixed(2)) },
        { name: 'Potential Recycling Increase', value: parseFloat(potentialRecyclingIncrease.toFixed(2)) },
        { name: 'Potential Composting Increase', value: parseFloat(potentialCompostingIncrease.toFixed(2)) },
      ]);
      setIsChartLoading(false);
    }, 0);
  };

  // --- UI Helper Functions ---
  const clearAll = () => {
    setInitialWasteGenerated(1000);
    setTargetReductionPercentage(20);
    setCurrentRecyclingRate(30);
    setCurrentCompostingRate(10);
    setResults({ targetWasteGenerated: 0, potentialRecyclingIncrease: 0, potentialCompostingIncrease: 0, totalReductionAchieved: 0 });
    setIsCalculated(false);
    setError('');
    setWasteComparisonData([]);
    setDiversionPotentialData([]);
    setIsChartLoading(false);
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Waste Reduction Parameters</h2>
            
            {/* Initial Waste Generated */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Initial Waste Generated (kg/month)</span></label>
              <input type="number" value={initialWasteGenerated} onChange={(e) => setInitialWasteGenerated(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1000" step="1" min="0" />
              <label className="label">
                <span className="label-text-alt">Total waste generated before reduction efforts.</span>
              </label>
            </div>
            
            {/* Target Reduction Percentage */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Target Reduction Percentage (%)</span></label>
              <input type="number" value={targetReductionPercentage} onChange={(e) => setTargetReductionPercentage(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 20" step="1" min="0" max="100" />
               <label className="label">
                <span className="label-text-alt">Desired percentage reduction in waste generated.</span>
              </label>
            </div>

            {/* Current Recycling Rate */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Current Recycling Rate (%)</span></label>
              <input type="number" value={currentRecyclingRate} onChange={(e) => setCurrentRecyclingRate(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 30" step="1" min="0" max="100" />
               <label className="label">
                <span className="label-text-alt">Percentage of waste currently recycled.</span>
              </label>
            </div>

            {/* Current Composting Rate */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Current Composting Rate (%)</span></label>
              <input type="number" value={currentCompostingRate} onChange={(e) => setCurrentCompostingRate(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" step="1" min="0" max="100" />
               <label className="label">
                <span className="label-text-alt">Percentage of waste currently composted.</span>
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
                        <p>This calculator helps estimate the potential for waste reduction and how much more waste could be diverted through recycling and composting to meet a specific reduction target. Waste reduction is a key component of sustainable waste management.</p>
                        <p>The calculation considers initial waste generation, a target reduction percentage, and current diversion rates to project future waste streams and identify areas for improvement.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Target Waste Generated = Initial Waste Generated * (1 - Target Reduction Percentage / 100)</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Total Reduction Achieved = Target Reduction Percentage</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Potential Diversion Increase = Waste to Reduce (distributed proportionally)</p>
                        <p className="text-sm text-warning mt-2">Note: This is a simplified conceptual model. Actual waste reduction potential depends on specific waste streams, available infrastructure, and behavioral changes. The potential increase in recycling/composting is an illustrative distribution of the waste to be reduced.</p>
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
              <button onClick={calculateWasteReduction} className="btn btn-primary w-full btn-lg">
                 Calculate Waste Reduction
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter parameters to estimate waste reduction potential.</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Waste Reduction Estimates</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Initial Waste Generated:</span>
                    <span className="font-bold text-base-content">{initialWasteGenerated} kg/month</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Target Reduction Achieved:</span>
                    <span className="font-bold text-success">{results.totalReductionAchieved}%</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Target Waste Generated:</span>
                    <span className="font-bold text-primary">{results.targetWasteGenerated} kg/month</span>
                  </div>
                  <div className="divider my-0"></div>
                  <h4 className="text-base font-semibold mt-2">Diversion Potential:</h4>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Potential Recycling Increase:</span>
                    <span className="font-bold text-accent">{results.potentialRecyclingIncrease} kg/month</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Potential Composting Increase:</span>
                    <span className="font-bold text-info">{results.potentialCompostingIncrease} kg/month</span>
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
                    <a className={`tab ${activeChart === 'wasteComparison' ? 'tab-active' : ''}`} onClick={() => setActiveChart('wasteComparison')}>Waste Comparison</a> 
                    <a className={`tab ${activeChart === 'diversionPotential' ? 'tab-active' : ''}`} onClick={() => setActiveChart('diversionPotential')}>Diversion Potential</a>
                  </div>
                
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : activeChart === 'wasteComparison' && wasteComparisonData.length > 0 ? (
                     <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={wasteComparisonData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                           <CartesianGrid strokeDasharray="3 3" />
                           <XAxis dataKey="name" />
                           <YAxis>
                               <Label value="Waste (kg/month)" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                           </YAxis>
                           <Tooltip formatter={(value: number) => `${value.toFixed(2)} kg`} />
                           <Legend />
                           <Bar dataKey="value" name="Waste Mass" >
                               <Cell fill="hsl(var(--p))" />
                               <Cell fill="hsl(var(--su))" />
                           </Bar>
                        </BarChart>
                     </ResponsiveContainer>
                  ) : activeChart === 'diversionPotential' && diversionPotentialData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={diversionPotentialData} margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis>
                            <Label value="Mass (kg/month)" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                        </YAxis>
                        <Tooltip formatter={(value: number) => `${value.toFixed(2)} kg`} />
                        <Legend />
                        <Bar dataKey="value" name="Diversion Mass" >
                            <Cell fill="hsl(var(--ac))" />
                            <Cell fill="hsl(var(--in))" />
                            <Cell fill="hsl(var(--wa))" />
                            <Cell fill="hsl(var(--er))" />
                        </Bar>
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