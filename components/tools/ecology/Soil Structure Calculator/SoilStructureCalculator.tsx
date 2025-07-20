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

export default function SoilStructureCalculator() {
  // --- State Management ---
  // Inputs
  const [stableAggregatesPercentage, setStableAggregatesPercentage] = useState<number>(60); // %
  const [organicMatterPercentage, setOrganicMatterPercentage] = useState<number>(3); // %
  const [clayContentPercentage, setClayContentPercentage] = useState<number>(20); // %

  // Outputs
  const [results, setResults] = useState({
    aggregateStabilityIndex: 0,
    soilStructureQuality: 'Good',
  });
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);
  const [structureData, setStructureData] = useState<Array<{name: string, value: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  // --- Calculation Logic (Simplified Model) ---
  const calculateSoilStructure = async () => {
    // Validate inputs
    if (stableAggregatesPercentage < 0 || stableAggregatesPercentage > 100 ||
        organicMatterPercentage < 0 || organicMatterPercentage > 100 ||
        clayContentPercentage < 0 || clayContentPercentage > 100) {
      setError('All percentage values must be between 0 and 100.');
      setIsCalculated(false);
      setStructureData([]);
      setIsChartLoading(false);
      return;
    }
    setError('');

    // Simplified Aggregate Stability Index (conceptual)
    // Higher stable aggregates, organic matter, and clay generally lead to better stability
    const aggregateStabilityIndex = (
      (stableAggregatesPercentage * 0.5) +
      (organicMatterPercentage * 5) +
      (clayContentPercentage * 0.5)
    );

    let soilStructureQuality = 'Poor';
    if (aggregateStabilityIndex >= 100) {
      soilStructureQuality = 'Excellent';
    } else if (aggregateStabilityIndex >= 70) {
      soilStructureQuality = 'Good';
    } else if (aggregateStabilityIndex >= 40) {
      soilStructureQuality = 'Fair';
    }

    setResults({
      aggregateStabilityIndex: parseFloat(aggregateStabilityIndex.toFixed(2)),
      soilStructureQuality: soilStructureQuality,
    });
    setIsCalculated(true);
    setIsChartLoading(true);
    setStructureData([]);

    setTimeout(() => {
      setStructureData([
        { name: 'Aggregate Stability Index', value: parseFloat(aggregateStabilityIndex.toFixed(2)) }
      ]);
      setIsChartLoading(false);
    }, 0);
  };

  // --- UI Helper Functions ---
  const clearAll = () => {
    setStableAggregatesPercentage(60);
    setOrganicMatterPercentage(3);
    setClayContentPercentage(20);
    setResults({ aggregateStabilityIndex: 0, soilStructureQuality: 'Good' });
    setIsCalculated(false);
    setError('');
    setStructureData([]);
    setIsChartLoading(false);
  };

  const getQualityColor = (quality: string) => {
    switch (quality) {
      case 'Excellent': return 'text-success';
      case 'Good': return 'text-info';
      case 'Fair': return 'text-warning';
      case 'Poor': return 'text-error';
      default: return 'text-base-content';
    }
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Soil Properties</h2>
            
            {/* Stable Aggregates Percentage */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Stable Aggregates (%)</span></label>
              <input type="number" value={stableAggregatesPercentage} onChange={(e) => setStableAggregatesPercentage(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 60" step="1" min="0" max="100" />
              <label className="label">
                <span className="label-text-alt">Percentage of soil aggregates that remain stable in water.</span>
              </label>
            </div>
            
            {/* Organic Matter Percentage */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Organic Matter (%)</span></label>
              <input type="number" value={organicMatterPercentage} onChange={(e) => setOrganicMatterPercentage(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 3" step="0.1" min="0" max="100" />
               <label className="label">
                <span className="label-text-alt">Percentage of organic matter in the soil.</span>
              </label>
            </div>

            {/* Clay Content Percentage */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Clay Content (%)</span></label>
              <input type="number" value={clayContentPercentage} onChange={(e) => setClayContentPercentage(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 20" step="1" min="0" max="100" />
               <label className="label">
                <span className="label-text-alt">Percentage of clay particles in the soil.</span>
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
                        <p>This calculator estimates soil structure quality and aggregate stability based on the percentage of stable aggregates, organic matter content, and clay content. Soil structure is fundamental to soil health.</p>
                        <p><strong>Soil structure</strong> refers to the arrangement of soil particles into aggregates. <strong>Aggregate stability</strong> is the ability of these aggregates to resist breakdown when exposed to disruptive forces like water or tillage.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Aggregate Stability Index (Conceptual) = (Stable Aggregates (%) * 0.5) + (Organic Matter (%) * 5) + (Clay Content (%) * 0.5)</p>
                        <p className="text-sm text-warning mt-2">Note: This is a simplified conceptual model. Actual soil structure assessment requires detailed laboratory analysis and field observations. The index and quality levels are illustrative.</p>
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
              <button onClick={calculateSoilStructure} className="btn btn-primary w-full btn-lg">
                 Calculate Soil Structure
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter soil properties to estimate soil structure quality.</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Soil Structure Assessment</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Aggregate Stability Index:</span>
                    <span className="font-bold text-primary">{results.aggregateStabilityIndex}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Soil Structure Quality:</span>
                    <span className={`font-bold ${getQualityColor(results.soilStructureQuality)}`}>{results.soilStructureQuality}</span>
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
                    <a className={`tab tab-active`} onClick={() => { /* No other tabs for now */ }}>Aggregate Stability</a> 
                  </div>
                
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : structureData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={structureData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                         <CartesianGrid strokeDasharray="3 3" />
                         <XAxis dataKey="name" />
                         <YAxis domain={[0, (dataMax: number) => Math.max(dataMax * 1.2, 100)]}>
                             <Label value="Index Value" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                         </YAxis>
                         <Tooltip />
                         <Legend />
                         <Bar dataKey="value" name="Aggregate Stability Index" fill="#10b981" />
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