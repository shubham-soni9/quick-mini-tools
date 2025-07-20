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

export default function WetlandFunctionCalculator() {
  // --- State Management ---
  // Inputs
  const [wetlandArea, setWetlandArea] = useState<number>(10); // in acres
  const [waterQualityIndex, setWaterQualityIndex] = useState<number>(75); // 0-100
  const [biodiversityIndex, setBiodiversityIndex] = useState<number>(0.8); // 0-1

  // Outputs
  const [results, setResults] = useState({
    functionScore: 0,
    ecosystemServicesValue: 0,
  });
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'scores' | 'values'>('scores');
  const [showAbout, setShowAbout] = useState(true);
  const [functionScoreData, setFunctionScoreData] = useState<Array<{name: string, value: number}>>([]);
  const [ecosystemValueData, setEcosystemValueData] = useState<Array<{name: string, value: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  // --- Calculation Logic ---
  const calculateWetlandFunctions = async () => {
    // Validate inputs
    if (wetlandArea <= 0 || waterQualityIndex < 0 || waterQualityIndex > 100 || biodiversityIndex < 0 || biodiversityIndex > 1) {
      setError('Please enter valid positive numbers for Wetland Area, Water Quality Index (0-100), and Biodiversity Index (0-1).');
      setIsCalculated(false);
      setFunctionScoreData([]);
      setEcosystemValueData([]);
      setIsChartLoading(false);
      return;
    }
    setError('');

    // Simplified calculation for demonstration
    // Function Score: Higher area, water quality, and biodiversity contribute to higher function.
    const functionScore = (wetlandArea * 0.5) + (waterQualityIndex * 0.2) + (biodiversityIndex * 100 * 0.3);
    
    // Ecosystem Services Value: A hypothetical value based on function score and area
    const ecosystemServicesValue = functionScore * wetlandArea * 100; // Example: $100 per unit of function score per acre

    setResults({
      functionScore: parseFloat(functionScore.toFixed(2)),
      ecosystemServicesValue: parseFloat(ecosystemServicesValue.toFixed(2)),
    });
    setIsCalculated(true);
    setIsChartLoading(true);
    setFunctionScoreData([]);
    setEcosystemValueData([]);

    setTimeout(() => {
      setFunctionScoreData([
        { name: 'Function Score', value: parseFloat(functionScore.toFixed(2)) }
      ]);
      setEcosystemValueData([
        { name: 'Ecosystem Services Value', value: parseFloat(ecosystemServicesValue.toFixed(2)) }
      ]);
      setIsChartLoading(false);
    }, 0);
  };

  // --- UI Helper Functions ---
  const clearAll = () => {
    setWetlandArea(10);
    setWaterQualityIndex(75);
    setBiodiversityIndex(0.8);
    setResults({ functionScore: 0, ecosystemServicesValue: 0 });
    setIsCalculated(false);
    setError('');
    setFunctionScoreData([]);
    setEcosystemValueData([]);
    setIsChartLoading(false);
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Wetland Parameters</h2>
            
            {/* Wetland Area */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Wetland Area (acres)</span></label>
              <input type="number" value={wetlandArea} onChange={(e) => setWetlandArea(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" />
              <label className="label">
                <span className="label-text-alt">Enter the area of the wetland in acres.</span>
              </label>
            </div>
            
            {/* Water Quality Index */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Water Quality Index (0-100)</span></label>
              <input type="number" value={waterQualityIndex} onChange={(e) => setWaterQualityIndex(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 75" />
               <label className="label">
                <span className="label-text-alt">A score representing water quality (e.g., based on pollutants, dissolved oxygen).</span>
              </label>
            </div>

            {/* Biodiversity Index */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Biodiversity Index (0-1)</span></label>
              <input type="number" value={biodiversityIndex} onChange={(e) => setBiodiversityIndex(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.8" step="0.01" />
               <label className="label">
                <span className="label-text-alt">A score representing the diversity of species (e.g., Shannon index, Simpson index).</span>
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
                        <p>The Wetland Function Calculator helps assess the ecological functions and potential ecosystem services provided by a wetland. Wetlands are vital ecosystems that provide numerous benefits, including water purification, flood control, biodiversity support, and carbon sequestration.</p>
                        <p>This tool uses simplified inputs to provide an estimated function score and a hypothetical ecosystem services value. For precise assessments, detailed ecological surveys and specialized models are required.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Function Score (Simplified) = (Wetland Area * 0.5) + (Water Quality Index * 0.2) + (Biodiversity Index * 100 * 0.3)</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Ecosystem Services Value (Hypothetical) = Function Score * Wetland Area * 100</p>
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
              <button onClick={calculateWetlandFunctions} className="btn btn-primary w-full btn-lg">
                 Calculate Wetland Functions
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter parameters to calculate wetland functions and services.</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Wetland Assessment Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Overall Function Score:</span>
                    <span className="font-bold text-primary">{results.functionScore}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Hypothetical Ecosystem Services Value:</span>
                    <span className="font-bold text-accent">${results.ecosystemServicesValue.toLocaleString()}</span>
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
                    <a className={`tab ${activeChart === 'scores' ? 'tab-active' : ''}`} onClick={() => setActiveChart('scores')}>Function Score</a> 
                    <a className={`tab ${activeChart === 'values' ? 'tab-active' : ''}`} onClick={() => setActiveChart('values')}>Ecosystem Value</a>
                  </div>
                
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : activeChart === 'scores' && functionScoreData.length > 0 ? (
                     <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={functionScoreData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                           <CartesianGrid strokeDasharray="3 3" />
                           <XAxis dataKey="name" />
                           <YAxis>
                               <Label value="Score" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                           </YAxis>
                           <Tooltip />
                           <Legend />
                           <Bar dataKey="value" name="Function Score" fill="#10b981" />
                        </BarChart>
                     </ResponsiveContainer>
                  ) : activeChart === 'values' && ecosystemValueData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={ecosystemValueData} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" domain={[0, (dataMax: number) => dataMax * 1.2]}/>
                        <YAxis type="category" dataKey="name" width={100} />
                        <Tooltip formatter={(value) => `${value.toLocaleString()}`} />
                        <Bar dataKey="value" name="Ecosystem Services Value" barSize={40} fill="hsl(var(--su))" />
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