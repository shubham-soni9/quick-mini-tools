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

export default function SoilErosionCalculator() {
  // --- State Management ---
  // Inputs for USLE (Universal Soil Loss Equation)
  const [rainfallErosivity, setRainfallErosivity] = useState<number>(200); // R factor
  const [soilErodibility, setSoilErodibility] = useState<number>(0.25); // K factor
  const [slopeLengthSteepness, setSlopeLengthSteepness] = useState<number>(1.5); // LS factor
  const [coverManagement, setCoverManagement] = useState<number>(0.3); // C factor
  const [supportPractice, setSupportPractice] = useState<number>(0.8); // P factor

  // Outputs
  const [results, setResults] = useState({
    predictedSoilLoss: 0,
  });
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);
  const [soilLossData, setSoilLossData] = useState<Array<{name: string, value: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  // --- Calculation Logic (Universal Soil Loss Equation - USLE) ---
  // A = R * K * LS * C * P
  // A = Predicted soil loss (tonnes per hectare per year)
  // R = Rainfall erosivity factor
  // K = Soil erodibility factor
  // LS = Slope length-steepness factor
  // C = Cover-management factor
  // P = Support practice factor
  const calculateSoilErosion = async () => {
    // Validate inputs
    if (rainfallErosivity <= 0 || soilErodibility <= 0 || slopeLengthSteepness <= 0 || coverManagement < 0 || supportPractice < 0) {
      setError('All input values must be positive numbers (except C and P which can be 0).');
      setIsCalculated(false);
      setSoilLossData([]);
      setIsChartLoading(false);
      return;
    }
    setError('');

    const predictedSoilLoss = rainfallErosivity * soilErodibility * slopeLengthSteepness * coverManagement * supportPractice;

    setResults({
      predictedSoilLoss: parseFloat(predictedSoilLoss.toFixed(2)),
    });
    setIsCalculated(true);
    setIsChartLoading(true);
    setSoilLossData([]);

    setTimeout(() => {
      setSoilLossData([
        { name: 'Predicted Soil Loss', value: parseFloat(predictedSoilLoss.toFixed(2)) }
      ]);
      setIsChartLoading(false);
    }, 0);
  };

  // --- UI Helper Functions ---
  const clearAll = () => {
    setRainfallErosivity(200);
    setSoilErodibility(0.25);
    setSlopeLengthSteepness(1.5);
    setCoverManagement(0.3);
    setSupportPractice(0.8);
    setResults({ predictedSoilLoss: 0 });
    setIsCalculated(false);
    setError('');
    setSoilLossData([]);
    setIsChartLoading(false);
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">USLE Factors</h2>
            
            {/* Rainfall Erosivity (R) */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Rainfall Erosivity Factor (R)</span></label>
              <input type="number" value={rainfallErosivity} onChange={(e) => setRainfallErosivity(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 200" step="1" min="0" />
              <label className="label">
                <span className="label-text-alt">Measure of the erosive power of rainfall and runoff.</span>
              </label>
            </div>
            
            {/* Soil Erodibility (K) */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Soil Erodibility Factor (K)</span></label>
              <input type="number" value={soilErodibility} onChange={(e) => setSoilErodibility(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.25" step="0.01" min="0" />
               <label className="label">
                <span className="label-text-alt">Susceptibility of a soil to erosion (0-1).</span>
              </label>
            </div>

            {/* Slope Length-Steepness (LS) */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Slope Length-Steepness Factor (LS)</span></label>
              <input type="number" value={slopeLengthSteepness} onChange={(e) => setSlopeLengthSteepness(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1.5" step="0.01" min="0" />
               <label className="label">
                <span className="label-text-alt">Effect of topography (length and steepness of slope).</span>
              </label>
            </div>

            {/* Cover-Management (C) */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Cover-Management Factor (C)</span></label>
              <input type="number" value={coverManagement} onChange={(e) => setCoverManagement(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.3" step="0.01" min="0" />
               <label className="label">
                <span className="label-text-alt">Effect of crop/vegetation cover and management practices (0-1).</span>
              </label>
            </div>

            {/* Support Practice (P) */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Support Practice Factor (P)</span></label>
              <input type="number" value={supportPractice} onChange={(e) => setSupportPractice(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.8" step="0.01" min="0" />
               <label className="label">
                <span className="label-text-alt">Effect of erosion control practices (e.g., contouring, terracing) (0-1).</span>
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
                        <p>This calculator uses the Universal Soil Loss Equation (USLE) to estimate the average annual soil loss due to sheet and rill erosion by water. USLE is a widely used empirical model for soil conservation planning.</p>
                        <p>The equation is: <strong>A = R * K * LS * C * P</strong></p>
                        <ul className="list-disc list-inside text-xs bg-base-200 p-2 rounded-md">
                            <li><strong>A:</strong> Predicted average annual soil loss (tonnes per hectare per year)</li>
                            <li><strong>R:</strong> Rainfall Erosivity Factor (erosive power of rainfall and runoff)</li>
                            <li><strong>K:</strong> Soil Erodibility Factor (susceptibility of soil to erosion)</li>
                            <li><strong>LS:</strong> Slope Length-Steepness Factor (effect of topography)</li>
                            <li><strong>C:</strong> Cover-Management Factor (effect of crop/vegetation cover and management practices)</li>
                            <li><strong>P:</strong> Support Practice Factor (effect of erosion control practices like contouring, terracing)</li>
                        </ul>
                        <p className="text-sm text-warning mt-2">Note: USLE is an empirical model and provides estimates for specific conditions. It does not account for gully erosion, streambank erosion, or sediment deposition. For precise applications, consult local guidelines and experts.</p>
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
              <button onClick={calculateSoilErosion} className="btn btn-primary w-full btn-lg">
                 Calculate Soil Erosion
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter USLE factors to estimate soil loss.</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Estimated Soil Loss</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Predicted Average Annual Soil Loss (A):</span>
                    <span className="font-bold text-primary">{results.predictedSoilLoss} tonnes/ha/year</span>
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
                    <a className={`tab tab-active`} onClick={() => { /* No other tabs for now */ }}>Soil Loss</a> 
                  </div>
                
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : soilLossData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={soilLossData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                         <CartesianGrid strokeDasharray="3 3" />
                         <XAxis dataKey="name" />
                         <YAxis>
                             <Label value="Soil Loss (tonnes/ha/year)" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                         </YAxis>
                         <Tooltip />
                         <Legend />
                         <Bar dataKey="value" name="Predicted Soil Loss" fill="#10b981" />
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