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

export default function RiparianBufferCalculator() {
  // --- State Management ---
  // Inputs
  const [streamWidth, setStreamWidth] = useState<number>(5); // meters
  const [slope, setSlope] = useState<number>(5); // percentage (0-100)
  const [soilType, setSoilType] = useState<string>('loamy'); // sandy, loamy, clayey
  const [vegetationDensity, setVegetationDensity] = useState<number>(0.7); // 0-1 (0=sparse, 1=dense)

  // Outputs
  const [results, setResults] = useState({
    recommendedBufferWidth: 0,
    filtrationEfficiency: 0,
    bankStabilityScore: 0,
  });
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'width' | 'functions'>('width');
  const [showAbout, setShowAbout] = useState(true);
  const [widthData, setWidthData] = useState<Array<{name: string, value: number}>>([]);
  const [functionsData, setFunctionsData] = useState<Array<{name: string, value: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  // --- Calculation Logic (Simplified for Demonstration) ---
  const calculateBuffer = async () => {
    // Validate inputs
    if (streamWidth <= 0 || slope < 0 || slope > 100 || vegetationDensity < 0 || vegetationDensity > 1) {
      setError('Please enter valid positive numbers for Stream Width, Slope (0-100%), and Vegetation Density (0-1).');
      setIsCalculated(false);
      setWidthData([]);
      setFunctionsData([]);
      setIsChartLoading(false);
      return;
    }
    setError('');

    let baseWidth = 10; // meters, a common minimum recommendation
    let slopeFactor = 1 + (slope / 20); // Steeper slopes require wider buffers
    let soilFactor = 1; // Default for loamy
    if (soilType === 'sandy') soilFactor = 1.2; // Sandy soils are more permeable, may need wider buffers for filtration
    if (soilType === 'clayey') soilFactor = 0.8; // Clayey soils are less permeable, may need narrower buffers for filtration

    let vegetationFactor = 1 - (vegetationDensity * 0.5); // Denser vegetation reduces required width
    if (vegetationFactor < 0.5) vegetationFactor = 0.5; // Minimum factor

    const recommendedBufferWidth = baseWidth * slopeFactor * soilFactor * vegetationFactor;

    // Filtration Efficiency (simplified)
    // Wider buffer, denser vegetation, and certain soil types improve efficiency
    const filtrationEfficiency = Math.min(100, (recommendedBufferWidth / 30) * 50 + (vegetationDensity * 40) + (soilType === 'clayey' ? 10 : 0));

    // Bank Stability Score (simplified)
    // Wider buffer and denser vegetation improve stability
    const bankStabilityScore = Math.min(100, (recommendedBufferWidth / 20) * 40 + (vegetationDensity * 60));

    setResults({
      recommendedBufferWidth: parseFloat(recommendedBufferWidth.toFixed(2)),
      filtrationEfficiency: parseFloat(filtrationEfficiency.toFixed(2)),
      bankStabilityScore: parseFloat(bankStabilityScore.toFixed(2)),
    });
    setIsCalculated(true);
    setIsChartLoading(true);
    setWidthData([]);
    setFunctionsData([]);

    setTimeout(() => {
      setWidthData([
        { name: 'Recommended Buffer Width', value: parseFloat(recommendedBufferWidth.toFixed(2)) }
      ]);
      setFunctionsData([
        { name: 'Filtration Efficiency', value: parseFloat(filtrationEfficiency.toFixed(2)) },
        { name: 'Bank Stability Score', value: parseFloat(bankStabilityScore.toFixed(2)) }
      ]);
      setIsChartLoading(false);
    }, 0);
  };

  // --- UI Helper Functions ---
  const clearAll = () => {
    setStreamWidth(5);
    setSlope(5);
    setSoilType('loamy');
    setVegetationDensity(0.7);
    setResults({ recommendedBufferWidth: 0, filtrationEfficiency: 0, bankStabilityScore: 0 });
    setIsCalculated(false);
    setError('');
    setWidthData([]);
    setFunctionsData([]);
    setIsChartLoading(false);
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Riparian Zone Parameters</h2>
            
            {/* Stream Width */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Stream/River Width (m)</span></label>
              <input type="number" value={streamWidth} onChange={(e) => setStreamWidth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5" step="0.1" />
              <label className="label">
                <span className="label-text-alt">Average width of the water body.</span>
              </label>
            </div>
            
            {/* Adjacent Land Slope */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Adjacent Land Slope (%)</span></label>
              <input type="number" value={slope} onChange={(e) => setSlope(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5" min="0" max="100" />
               <label className="label">
                <span className="label-text-alt">Average slope of the land immediately adjacent to the stream (0-100%).</span>
              </label>
            </div>

            {/* Soil Type */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Soil Type</span></label>
              <select value={soilType} onChange={(e) => setSoilType(e.target.value)} className="select select-bordered w-full">
                <option value="loamy">Loamy</option>
                <option value="sandy">Sandy</option>
                <option value="clayey">Clayey</option>
              </select>
               <label className="label">
                <span className="label-text-alt">Type of soil in the riparian zone.</span>
              </label>
            </div>

            {/* Vegetation Density */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Vegetation Density (0-1)</span></label>
              <input type="number" value={vegetationDensity} onChange={(e) => setVegetationDensity(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.7" step="0.01" min="0" max="1" />
               <label className="label">
                <span className="label-text-alt">Density of vegetation (0 = sparse, 1 = dense).</span>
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
                        <p>This calculator provides a simplified estimation of recommended riparian buffer width and its associated functions. Riparian buffers are vegetated areas adjacent to water bodies that play a crucial role in protecting water quality, stabilizing banks, and providing habitat.</p>
                        <p>The calculation considers factors like stream width, adjacent land slope, soil type, and vegetation density to provide an indicative buffer width and scores for filtration efficiency and bank stability.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Recommended Buffer Width (m) = Base Width * Slope Factor * Soil Factor * Vegetation Factor</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Filtration Efficiency (Conceptual) = f(Buffer Width, Vegetation Density, Soil Type)</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Bank Stability Score (Conceptual) = f(Buffer Width, Vegetation Density)</p>
                        <p className="text-sm text-warning mt-2">Note: This tool provides conceptual estimates. Actual riparian buffer design requires detailed site-specific analysis by qualified professionals.</p>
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
              <button onClick={calculateBuffer} className="btn btn-primary w-full btn-lg">
                 Calculate Riparian Buffer
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter parameters to estimate riparian buffer characteristics.</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Riparian Buffer Estimates</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Recommended Buffer Width:</span>
                    <span className="font-bold text-primary">{results.recommendedBufferWidth} m</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Filtration Efficiency:</span>
                    <span className="font-bold text-accent">{results.filtrationEfficiency}%</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Bank Stability Score:</span>
                    <span className="font-bold text-info">{results.bankStabilityScore}%</span>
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
                    <a className={`tab ${activeChart === 'width' ? 'tab-active' : ''}`} onClick={() => setActiveChart('width')}>Buffer Width</a> 
                    <a className={`tab ${activeChart === 'functions' ? 'tab-active' : ''}`} onClick={() => setActiveChart('functions')}>Buffer Functions</a>
                  </div>
                
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : activeChart === 'width' && widthData.length > 0 ? (
                     <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={widthData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                           <CartesianGrid strokeDasharray="3 3" />
                           <XAxis dataKey="name" />
                           <YAxis>
                               <Label value="Width (m)" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                           </YAxis>
                           <Tooltip />
                           <Legend />
                           <Bar dataKey="value" name="Recommended Buffer Width" fill="#10b981" />
                        </BarChart>
                     </ResponsiveContainer>
                  ) : activeChart === 'functions' && functionsData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={functionsData} margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis>
                            <Label value="Score (%)" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                        </YAxis>
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="value" name="Buffer Functions" >
                            <Cell fill="hsl(var(--su))" />
                            <Cell fill="hsl(var(--in))" />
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