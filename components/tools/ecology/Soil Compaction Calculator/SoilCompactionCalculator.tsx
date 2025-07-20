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

export default function SoilCompactionCalculator() {
  // --- State Management ---
  // Inputs
  const [currentBulkDensity, setCurrentBulkDensity] = useState<number>(1.5); // g/cm³
  const [particleDensity, setParticleDensity] = useState<number>(2.65); // g/cm³ (typical for mineral soils)
  const [optimalBulkDensity, setOptimalBulkDensity] = useState<number>(1.3); // g/cm³ (example optimal for loam)

  // Outputs
  const [results, setResults] = useState({
    totalPorosity: 0,
    compactionIndex: 0,
    compactionLevel: 'Optimal',
  });
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'porosity' | 'compaction'>('porosity');
  const [showAbout, setShowAbout] = useState(true);
  const [porosityData, setPorosityData] = useState<Array<{name: string, value: number}>>([]);
  const [compactionData, setCompactionData] = useState<Array<{name: string, value: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  // --- Calculation Logic ---
  const calculateCompaction = async () => {
    // Validate inputs
    if (currentBulkDensity <= 0 || particleDensity <= 0 || optimalBulkDensity <= 0) {
      setError('All density values must be positive numbers.');
      setIsCalculated(false);
      setPorosityData([]);
      setCompactionData([]);
      setIsChartLoading(false);
      return;
    }
    if (currentBulkDensity >= particleDensity) {
        setError('Current Bulk Density must be less than Particle Density.');
        setIsCalculated(false);
        setPorosityData([]);
        setCompactionData([]);
        setIsChartLoading(false);
        return;
    }
    if (optimalBulkDensity >= particleDensity) {
        setError('Optimal Bulk Density must be less than Particle Density.');
        setIsCalculated(false);
        setPorosityData([]);
        setCompactionData([]);
        setIsChartLoading(false);
        return;
    }
    setError('');

    // Total Porosity (%)
    const totalPorosity = (1 - (currentBulkDensity / particleDensity)) * 100;

    // Compaction Index (relative to optimal bulk density)
    const compactionIndex = (currentBulkDensity / optimalBulkDensity) * 100;

    let compactionLevel = 'Optimal';
    if (compactionIndex > 115) {
      compactionLevel = 'Severe';
    } else if (compactionIndex > 105) {
      compactionLevel = 'Moderate';
    } else if (compactionIndex > 100) {
      compactionLevel = 'Slight';
    }

    setResults({
      totalPorosity: parseFloat(totalPorosity.toFixed(2)),
      compactionIndex: parseFloat(compactionIndex.toFixed(2)),
      compactionLevel: compactionLevel,
    });
    setIsCalculated(true);
    setIsChartLoading(true);
    setPorosityData([]);
    setCompactionData([]);

    setTimeout(() => {
      setPorosityData([
        { name: 'Total Porosity', value: parseFloat(totalPorosity.toFixed(2)) }
      ]);
      setCompactionData([
        { name: 'Compaction Index', value: parseFloat(compactionIndex.toFixed(2)) }
      ]);
      setIsChartLoading(false);
    }, 0);
  };

  // --- UI Helper Functions ---
  const clearAll = () => {
    setCurrentBulkDensity(1.5);
    setParticleDensity(2.65);
    setOptimalBulkDensity(1.3);
    setResults({ totalPorosity: 0, compactionIndex: 0, compactionLevel: 'Optimal' });
    setIsCalculated(false);
    setError('');
    setPorosityData([]);
    setCompactionData([]);
    setIsChartLoading(false);
  };

  const getCompactionLevelColor = (level: string) => {
    switch (level) {
      case 'Severe': return 'text-error';
      case 'Moderate': return 'text-warning';
      case 'Slight': return 'text-info';
      case 'Optimal': return 'text-success';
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
            <h2 className="card-title">Soil Density Parameters</h2>
            
            {/* Current Bulk Density */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Current Bulk Density (g/cm³)</span></label>
              <input type="number" value={currentBulkDensity} onChange={(e) => setCurrentBulkDensity(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1.5" step="0.01" min="0" />
              <label className="label">
                <span className="label-text-alt">Mass of dry soil per unit volume, including pore space.</span>
              </label>
            </div>
            
            {/* Particle Density */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Particle Density (g/cm³)</span></label>
              <input type="number" value={particleDensity} onChange={(e) => setParticleDensity(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 2.65" step="0.01" min="0" />
               <label className="label">
                <span className="label-text-alt">Mass of solid soil particles per unit volume (excluding pore space).</span>
              </label>
            </div>

            {/* Optimal Bulk Density */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Optimal Bulk Density (g/cm³)</span></label>
              <input type="number" value={optimalBulkDensity} onChange={(e) => setOptimalBulkDensity(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1.3" step="0.01" min="0" />
               <label className="label">
                <span className="label-text-alt">The bulk density considered ideal for plant growth in your soil type.</span>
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
                        <p>This calculator helps assess soil compaction by calculating total porosity and a compaction index based on current and optimal bulk densities. Soil compaction is a major issue affecting soil health and plant growth.</p>
                        <p><strong>Bulk Density</strong> is the mass of dry soil per unit volume, including pore space. <strong>Particle Density</strong> is the mass of solid soil particles per unit volume, excluding pore space (typically 2.65 g/cm³ for mineral soils).</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Total Porosity (%) = (1 - (Current Bulk Density / Particle Density)) * 100</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Compaction Index (%) = (Current Bulk Density / Optimal Bulk Density) * 100</p>
                        <p className="text-sm text-warning mt-2">Note: Optimal bulk density varies significantly with soil texture. Consult local guidelines or soil experts for appropriate values for your soil type.</p>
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
              <button onClick={calculateCompaction} className="btn btn-primary w-full btn-lg">
                 Calculate Soil Compaction
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter soil density parameters to assess compaction.</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Soil Compaction Assessment</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Porosity:</span>
                    <span className="font-bold text-primary">{results.totalPorosity}%</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Compaction Index:</span>
                    <span className="font-bold text-accent">{results.compactionIndex}%</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Compaction Level:</span>
                    <span className={`font-bold ${getCompactionLevelColor(results.compactionLevel)}`}>{results.compactionLevel}</span>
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
                    <a className={`tab ${activeChart === 'porosity' ? 'tab-active' : ''}`} onClick={() => setActiveChart('porosity')}>Porosity</a> 
                    <a className={`tab ${activeChart === 'compaction' ? 'tab-active' : ''}`} onClick={() => setActiveChart('compaction')}>Compaction Index</a>
                  </div>
                
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : activeChart === 'porosity' && porosityData.length > 0 ? (
                     <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={porosityData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                           <CartesianGrid strokeDasharray="3 3" />
                           <XAxis dataKey="name" />
                           <YAxis domain={[0, 100]}>
                               <Label value="Porosity (%)" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                           </YAxis>
                           <Tooltip />
                           <Legend />
                           <Bar dataKey="value" name="Total Porosity" fill="hsl(var(--p))" />
                        </BarChart>
                     </ResponsiveContainer>
                  ) : activeChart === 'compaction' && compactionData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={compactionData} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" domain={[0, (dataMax: number) => Math.max(dataMax * 1.2, 120)]}/>
                        <YAxis type="category" dataKey="name" width={100} />
                        <Tooltip />
                        <Bar dataKey="value" name="Compaction Index" barSize={40} fill="hsl(var(--ac))" />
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