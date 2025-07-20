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

export default function SoilDegradationCalculator() {
  // --- State Management ---
  // Inputs
  const [erosionRate, setErosionRate] = useState<number>(5); // tonnes/ha/year
  const [organicMatterContent, setOrganicMatterContent] = useState<number>(2); // %
  const [salinityLevel, setSalinityLevel] = useState<number>(2); // dS/m
  const [compactionLevel, setCompactionLevel] = useState<number>(1.5); // g/cm³ (bulk density)
  const [biodiversityIndex, setBiodiversityIndex] = useState<number>(0.5); // 0-1

  // Outputs
  const [results, setResults] = useState({
    soilDegradationIndex: 0,
    degradationLevel: 'Low',
  });
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);
  const [degradationData, setDegradationData] = useState<Array<{name: string, value: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  // --- Calculation Logic (Simplified Model) ---
  const calculateSoilDegradation = async () => {
    // Validate inputs
    if (erosionRate < 0 || organicMatterContent < 0 || organicMatterContent > 100 ||
        salinityLevel < 0 || compactionLevel < 0 || biodiversityIndex < 0 || biodiversityIndex > 1) {
      setError('Please enter valid non-negative numbers for all inputs. Percentages should be 0-100, Biodiversity Index 0-1.');
      setIsCalculated(false);
      setDegradationData([]);
      setIsChartLoading(false);
      return;
    }
    setError('');

    // Simplified Degradation Index (conceptual)
    // Higher erosion, salinity, compaction, lower organic matter, lower biodiversity contribute to higher degradation
    const degradationIndex = (
      (erosionRate * 2) + 
      (50 / (organicMatterContent + 0.1)) + // Inverse relationship, avoid division by zero
      (salinityLevel * 10) + 
      (compactionLevel * 20) + 
      ((1 - biodiversityIndex) * 100)
    );

    let degradationLevel = 'Low';
    if (degradationIndex >= 200) {
      degradationLevel = 'Severe';
    } else if (degradationIndex >= 100) {
      degradationLevel = 'High';
    } else if (degradationIndex >= 50) {
      degradationLevel = 'Moderate';
    }

    setResults({
      soilDegradationIndex: parseFloat(degradationIndex.toFixed(2)),
      degradationLevel: degradationLevel,
    });
    setIsCalculated(true);
    setIsChartLoading(true);
    setDegradationData([]);

    setTimeout(() => {
      setDegradationData([
        { name: 'Soil Degradation Index', value: parseFloat(degradationIndex.toFixed(2)) }
      ]);
      setIsChartLoading(false);
    }, 0);
  };

  // --- UI Helper Functions ---
  const clearAll = () => {
    setErosionRate(5);
    setOrganicMatterContent(2);
    setSalinityLevel(2);
    setCompactionLevel(1.5);
    setBiodiversityIndex(0.5);
    setResults({ soilDegradationIndex: 0, degradationLevel: 'Low' });
    setIsCalculated(false);
    setError('');
    setDegradationData([]);
    setIsChartLoading(false);
  };

  const getDegradationLevelColor = (level: string) => {
    switch (level) {
      case 'Severe': return 'text-error';
      case 'High': return 'text-warning';
      case 'Moderate': return 'text-info';
      case 'Low': return 'text-success';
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
            <h2 className="card-title">Soil Health Indicators</h2>
            
            {/* Erosion Rate */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Erosion Rate (tonnes/ha/year)</span></label>
              <input type="number" value={erosionRate} onChange={(e) => setErosionRate(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5" step="0.1" min="0" />
              <label className="label">
                <span className="label-text-alt">Average annual soil loss due to erosion.</span>
              </label>
            </div>
            
            {/* Organic Matter Content */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Organic Matter Content (%)</span></label>
              <input type="number" value={organicMatterContent} onChange={(e) => setOrganicMatterContent(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 2" step="0.1" min="0" max="100" />
               <label className="label">
                <span className="label-text-alt">Percentage of organic matter in the soil.</span>
              </label>
            </div>

            {/* Salinity Level */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Salinity Level (dS/m)</span></label>
              <input type="number" value={salinityLevel} onChange={(e) => setSalinityLevel(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 2" step="0.1" min="0" />
               <label className="label">
                <span className="label-text-alt">Electrical conductivity of soil saturation extract.</span>
              </label>
            </div>

            {/* Compaction Level (Bulk Density) */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Compaction Level (Bulk Density g/cm³)</span></label>
              <input type="number" value={compactionLevel} onChange={(e) => setCompactionLevel(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1.5" step="0.01" min="0" />
               <label className="label">
                <span className="label-text-alt">Mass of dry soil per unit volume (higher value indicates more compaction).</span>
              </label>
            </div>

            {/* Biodiversity Index */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Biodiversity Index (0-1)</span></label>
              <input type="number" value={biodiversityIndex} onChange={(e) => setBiodiversityIndex(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.5" step="0.01" min="0" max="1" />
               <label className="label">
                <span className="label-text-alt">A measure of species diversity in the soil (e.g., microbial diversity).</span>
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
                        <p>This calculator provides a simplified conceptual assessment of soil degradation based on several key soil health indicators. Soil degradation is a decline in soil quality caused by improper use or poor management, leading to reduced productivity and ecosystem services.</p>
                        <p>The index considers factors like erosion, organic matter content, salinity, compaction, and biodiversity. A higher index value indicates a greater degree of degradation.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Soil Degradation Index (Conceptual) = (Erosion Rate * 2) + (50 / (Organic Matter % + 0.1)) + (Salinity Level * 10) + (Compaction Level * 20) + ((1 - Biodiversity Index) * 100)</p>
                        <p className="text-sm text-warning mt-2">Note: This is a highly simplified conceptual model for educational purposes. Real-world soil degradation assessment is complex and requires detailed site-specific analysis, long-term monitoring, and expert evaluation.</p>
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
              <button onClick={calculateSoilDegradation} className="btn btn-primary w-full btn-lg">
                 Calculate Soil Degradation
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter soil parameters to estimate degradation.</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Soil Degradation Assessment</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Soil Degradation Index:</span>
                    <span className="font-bold text-primary">{results.soilDegradationIndex}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Degradation Level:</span>
                    <span className={`font-bold ${getDegradationLevelColor(results.degradationLevel)}`}>{results.degradationLevel}</span>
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
                    <a className={`tab tab-active`} onClick={() => { /* No other tabs for now */ }}>Degradation Index</a> 
                  </div>
                
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : degradationData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={degradationData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                         <CartesianGrid strokeDasharray="3 3" />
                         <XAxis dataKey="name" />
                         <YAxis domain={[0, (dataMax: number) => Math.max(dataMax * 1.2, 250)]}>
                             <Label value="Degradation Index Value" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                         </YAxis>
                         <Tooltip />
                         <Legend />
                         <Bar dataKey="value" name="Soil Degradation Index" fill="#10b981" />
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