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

export default function SoilPhCalculator() {
  // --- State Management ---
  // Inputs
  const [currentpH, setCurrentpH] = useState<number>(5.5); // Current soil pH
  const [targetpH, setTargetpH] = useState<number>(6.5); // Desired soil pH
  const [soilTexture, setSoilTexture] = useState<string>('loamy'); // sandy, loamy, clayey, silty
  const [limingMaterialType, setLimingMaterialType] = useState<string>('calciumCarbonate'); // calciumCarbonate, dolomiticLime, quicklime, hydratedLime

  // Outputs
  const [results, setResults] = useState({
    limeRequirement: 0,
    pHChangeNeeded: 0,
  });
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'lime' | 'phchange'>('lime');
  const [showAbout, setShowAbout] = useState(true);
  const [limeData, setLimeData] = useState<Array<{name: string, value: number}>>([]);
  const [pHChangeData, setPHChangeData] = useState<Array<{name: string, value: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  // --- Constants for Calculation (Simplified Model) ---
  const BASE_LIME_REQUIREMENT_PER_UNIT_PH_CHANGE_LOAM = 2.5; // tonnes/ha for 1 unit pH change in loamy soil

  const SOIL_TEXTURE_FACTORS: { [key: string]: number } = {
    sandy: 0.7, // Less lime needed due to lower buffer capacity
    loamy: 1.0, // Reference
    silty: 1.1, // Slightly higher buffer capacity than loam
    clayey: 1.3, // More lime needed due to higher buffer capacity
  };

  const LIMING_MATERIAL_EFFICIENCY_FACTORS: { [key: string]: number } = {
    calciumCarbonate: 1.0, // Reference (e.g., ground limestone)
    dolomiticLime: 0.9, // Slightly less effective per unit weight due to Mg content
    quicklime: 1.3, // More reactive, higher neutralizing value
    hydratedLime: 1.2, // More reactive than calcium carbonate
  };

  // --- Calculation Logic ---
  const calculateSoilpH = async () => {
    // Validate inputs
    if (currentpH < 0 || currentpH > 14 || targetpH < 0 || targetpH > 14) {
      setError('pH values must be between 0 and 14.');
      setIsCalculated(false);
      setLimeData([]);
      setPHChangeData([]);
      setIsChartLoading(false);
      return;
    }
    if (targetpH <= currentpH) {
      setError('Target pH must be greater than Current pH for liming.');
      setIsCalculated(false);
      setLimeData([]);
      setPHChangeData([]);
      setIsChartLoading(false);
      return;
    }
    setError('');

    const pH_difference = targetpH - currentpH;
    const soilFactor = SOIL_TEXTURE_FACTORS[soilTexture];
    const materialEfficiency = LIMING_MATERIAL_EFFICIENCY_FACTORS[limingMaterialType];

    // Calculate lime requirement
    const limeRequirement = pH_difference * BASE_LIME_REQUIREMENT_PER_UNIT_PH_CHANGE_LOAM * soilFactor / materialEfficiency;

    setResults({
      limeRequirement: parseFloat(limeRequirement.toFixed(2)),
      pHChangeNeeded: parseFloat(pH_difference.toFixed(2)),
    });
    setIsCalculated(true);
    setIsChartLoading(true);
    setLimeData([]);
    setPHChangeData([]);

    setTimeout(() => {
      setLimeData([
        { name: 'Lime Requirement', value: parseFloat(limeRequirement.toFixed(2)) }
      ]);
      setPHChangeData([
        { name: 'pH Change Needed', value: parseFloat(pH_difference.toFixed(2)) }
      ]);
      setIsChartLoading(false);
    }, 0);
  };

  // --- UI Helper Functions ---
  const clearAll = () => {
    setCurrentpH(5.5);
    setTargetpH(6.5);
    setSoilTexture('loamy');
    setLimingMaterialType('calciumCarbonate');
    setResults({ limeRequirement: 0, pHChangeNeeded: 0 });
    setIsCalculated(false);
    setError('');
    setLimeData([]);
    setPHChangeData([]);
    setIsChartLoading(false);
  };

  const getpHLevelColor = (pH: number) => {
    if (pH < 5.5) return 'text-error'; // Very Acidic
    if (pH < 6.0) return 'text-warning'; // Moderately Acidic
    if (pH >= 6.0 && pH <= 7.5) return 'text-success'; // Optimal to Neutral
    return 'text-info'; // Alkaline
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Soil pH Parameters</h2>
            
            {/* Current pH */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Current Soil pH</span></label>
              <input type="number" value={currentpH} onChange={(e) => setCurrentpH(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5.5" step="0.1" min="0" max="14" />
              <label className="label">
                <span className="label-text-alt">The current pH of your soil (from soil test).</span>
              </label>
            </div>
            
            {/* Target pH */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Target Soil pH</span></label>
              <input type="number" value={targetpH} onChange={(e) => setTargetpH(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 6.5" step="0.1" min="0" max="14" />
               <label className="label">
                <span className="label-text-alt">The desired pH for your crops or plants.</span>
              </label>
            </div>

            {/* Soil Texture */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Soil Texture</span></label>
              <select value={soilTexture} onChange={(e) => setSoilTexture(e.target.value)} className="select select-bordered w-full">
                <option value="sandy">Sandy</option>
                <option value="loamy">Loamy</option>
                <option value="silty">Silty</option>
                <option value="clayey">Clayey</option>
              </select>
               <label className="label">
                <span className="label-text-alt">Influences soil buffer capacity (resistance to pH change).</span>
              </label>
            </div>

            {/* Liming Material Type */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Liming Material Type</span></label>
              <select value={limingMaterialType} onChange={(e) => setLimingMaterialType(e.target.value)} className="select select-bordered w-full">
                <option value="calciumCarbonate">Calcium Carbonate (Ground Limestone)</option>
                <option value="dolomiticLime">Dolomitic Lime</option>
                <option value="quicklime">Quicklime (Calcium Oxide)</option>
                <option value="hydratedLime">Hydrated Lime (Calcium Hydroxide)</option>
              </select>
               <label className="label">
                <span className="label-text-alt">Type of material used to raise soil pH.</span>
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
                        <p>This calculator estimates the amount of liming material needed to raise soil pH to a target level. Soil pH is a critical factor influencing nutrient availability and plant growth.</p>
                        <p>The calculation is based on the difference between current and target pH, adjusted by soil texture (which affects buffer capacity) and the efficiency of the liming material.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Lime Requirement (tonnes/ha) = (Target pH - Current pH) * Base Lime Factor * Soil Factor / Material Efficiency</p>
                        <p className="text-sm text-warning mt-2">Note: This is a simplified model. Actual lime requirements can vary based on specific soil test results (e.g., buffer pH), organic matter content, and local recommendations. Always consult a professional soil test report for precise recommendations.</p>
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
              <button onClick={calculateSoilpH} className="btn btn-primary w-full btn-lg">
                 Calculate Lime Requirement
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter parameters to estimate lime requirement.</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Soil pH Adjustment Estimates</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Current pH:</span>
                    <span className={`font-bold ${getpHLevelColor(currentpH)}`}>{currentpH.toFixed(1)}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Target pH:</span>
                    <span className={`font-bold ${getpHLevelColor(targetpH)}`}>{targetpH.toFixed(1)}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">pH Change Needed:</span>
                    <span className="font-bold text-accent">{results.pHChangeNeeded}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Estimated Lime Requirement:</span>
                    <span className="font-bold text-primary">{results.limeRequirement} tonnes/ha</span>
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
                    <a className={`tab ${activeChart === 'lime' ? 'tab-active' : ''}`} onClick={() => setActiveChart('lime')}>Lime Requirement</a> 
                    <a className={`tab ${activeChart === 'phchange' ? 'tab-active' : ''}`} onClick={() => setActiveChart('phchange')}>pH Change</a>
                  </div>
                
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : activeChart === 'lime' && limeData.length > 0 ? (
                     <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={limeData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                           <CartesianGrid strokeDasharray="3 3" />
                           <XAxis dataKey="name" />
                           <YAxis>
                               <Label value="Lime (tonnes/ha)" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                           </YAxis>
                           <Tooltip />
                           <Legend />
                           <Bar dataKey="value" name="Lime Requirement" fill="#10b981" />
                        </BarChart>
                     </ResponsiveContainer>
                  ) : activeChart === 'phchange' && pHChangeData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={pHChangeData} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" domain={[0, (dataMax: number) => dataMax * 1.2]}/>
                        <YAxis type="category" dataKey="name" width={100} />
                        <Tooltip />
                        <Bar dataKey="value" name="pH Change Needed" barSize={40} fill="hsl(var(--su))" />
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