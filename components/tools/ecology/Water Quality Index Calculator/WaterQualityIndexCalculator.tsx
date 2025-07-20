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

export default function WaterQualityIndexCalculator() {
  // --- State Management ---
  // Inputs
  const [ph, setPh] = useState<number>(7.5);
  const [dissolvedOxygen, setDissolvedOxygen] = useState<number>(7.0); // mg/L
  const [turbidity, setTurbidity] = useState<number>(8); // NTU
  const [nitrates, setNitrates] = useState<number>(3); // mg/L
  const [phosphates, setPhosphates] = useState<number>(0.05); // mg/L

  // Outputs
  const [results, setResults] = useState<{
    wqi: number;
    parameterScores: { name: string; score: number; status: string }[];
    overallStatus: string;
  } | null>(null);
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'scores'>('scores');
  const [showAbout, setShowAbout] = useState(true);
  const [chartData, setChartData] = useState<Array<{name: string, score: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  // --- Calculation Logic ---
  const calculateWaterQualityIndex = async () => {
    setError('');
    setIsCalculated(false);
    setResults(null);
    setChartData([]);
    setIsChartLoading(false);

    // Input validation
    if (ph < 0 || ph > 14 || dissolvedOxygen < 0 || turbidity < 0 || nitrates < 0 || phosphates < 0) {
      setError('Please enter valid non-negative values for all parameters. pH should be between 0 and 14.');
      return;
    }

    const parameterScores: { name: string; score: number; status: string }[] = [];

    // pH Scoring
    let phScore = 0;
    let phStatus = '';
    if (ph >= 6.5 && ph <= 8.5) { phScore = 100; phStatus = 'Excellent'; }
    else if ((ph >= 6.0 && ph < 6.5) || (ph > 8.5 && ph <= 9.0)) { phScore = 80; phStatus = 'Good'; }
    else if ((ph >= 5.0 && ph < 6.0) || (ph > 9.0 && ph <= 10.0)) { phScore = 60; phStatus = 'Fair'; }
    else { phScore = 30; phStatus = 'Poor'; }
    parameterScores.push({ name: 'pH', score: phScore, status: phStatus });

    // Dissolved Oxygen (DO) Scoring (mg/L)
    let doScore = 0;
    let doStatus = '';
    if (dissolvedOxygen >= 7.0) { doScore = 100; doStatus = 'Excellent'; }
    else if (dissolvedOxygen >= 5.0 && dissolvedOxygen < 7.0) { doScore = 80; doStatus = 'Good'; }
    else if (dissolvedOxygen >= 3.0 && dissolvedOxygen < 5.0) { doScore = 60; doStatus = 'Fair'; }
    else { doScore = 30; doStatus = 'Poor'; }
    parameterScores.push({ name: 'Dissolved Oxygen', score: doScore, status: doStatus });

    // Turbidity Scoring (NTU)
    let turbidityScore = 0;
    let turbidityStatus = '';
    if (turbidity <= 5) { turbidityScore = 100; turbidityStatus = 'Excellent'; }
    else if (turbidity > 5 && turbidity <= 15) { turbidityScore = 80; turbidityStatus = 'Good'; }
    else if (turbidity > 15 && turbidity <= 30) { turbidityScore = 60; turbidityStatus = 'Fair'; }
    else { turbidityScore = 30; turbidityStatus = 'Poor'; }
    parameterScores.push({ name: 'Turbidity', score: turbidityScore, status: turbidityStatus });

    // Nitrates Scoring (mg/L)
    let nitrateScore = 0;
    let nitrateStatus = '';
    if (nitrates <= 1) { nitrateScore = 100; nitrateStatus = 'Excellent'; }
    else if (nitrates > 1 && nitrates <= 5) { nitrateScore = 80; nitrateStatus = 'Good'; }
    else if (nitrates > 5 && nitrates <= 10) { nitrateScore = 60; nitrateStatus = 'Fair'; }
    else { nitrateScore = 30; nitrateStatus = 'Poor'; }
    parameterScores.push({ name: 'Nitrates', score: nitrateScore, status: nitrateStatus });

    // Phosphates Scoring (mg/L)
    let phosphateScore = 0;
    let phosphateStatus = '';
    if (phosphates <= 0.03) { phosphateScore = 100; phosphateStatus = 'Excellent'; }
    else if (phosphates > 0.03 && phosphates <= 0.1) { phosphateScore = 80; phosphateStatus = 'Good'; }
    else if (phosphates > 0.1 && phosphates <= 0.5) { phosphateScore = 60; phosphateStatus = 'Fair'; }
    else { phosphateScore = 30; phosphateStatus = 'Poor'; }
    parameterScores.push({ name: 'Phosphates', score: phosphateScore, status: phosphateStatus });

    // Calculate Overall WQI (simplified weighted average)
    const totalWeightedScore = 
      (phScore * 0.20) +
      (doScore * 0.30) +
      (turbidityScore * 0.20) +
      (nitrateScore * 0.15) +
      (phosphateScore * 0.15);

    let overallStatus = '';
    if (totalWeightedScore >= 90) overallStatus = 'Excellent';
    else if (totalWeightedScore >= 70) overallStatus = 'Good';
    else if (totalWeightedScore >= 50) overallStatus = 'Fair';
    else overallStatus = 'Poor';

    setResults({
      wqi: parseFloat(totalWeightedScore.toFixed(2)),
      parameterScores,
      overallStatus,
    });
    setIsCalculated(true);
    setIsChartLoading(true);

    setTimeout(() => {
      setChartData(results.parameterScores.map(p => ({ name: p.name, score: p.score })));
      setIsChartLoading(false);
    }, 0);
  };

  // --- UI Helper Functions ---
  const clearAll = () => {
    setPh(7.5);
    setDissolvedOxygen(7.0);
    setTurbidity(8);
    setNitrates(3);
    setPhosphates(0.05);
    setResults(null);
    setIsCalculated(false);
    setError('');
    setChartData([]);
    setIsChartLoading(false);
  };
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Excellent': return 'text-success';
      case 'Good': return 'text-primary';
      case 'Fair': return 'text-warning';
      case 'Poor': return 'text-error';
      default: return 'text-base-content';
    }
  }

  const getChartColor = (status: string) => {
    switch (status) {
      case 'Excellent': return '#10b981';
      case 'Good': return '#3b82f6';
      case 'Fair': return '#f59e0b';
      case 'Poor': return '#ef4444';
      default: return '#6b7280';
    }
  }

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Water Quality Parameters</h2>
            
            {/* pH */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">pH</span></label>
              <input type="number" step="0.1" value={ph} onChange={(e) => setPh(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 7.5" />
              <label className="label">
                <span className="label-text-alt">Acidity/Alkalinity (0-14)</span>
              </label>
            </div>
            
            {/* Dissolved Oxygen */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Dissolved Oxygen (DO) (mg/L)</span></label>
              <input type="number" step="0.1" value={dissolvedOxygen} onChange={(e) => setDissolvedOxygen(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 7.0" />
               <label className="label">
                <span className="label-text-alt">Oxygen available for aquatic life</span>
              </label>
            </div>

            {/* Turbidity */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Turbidity (NTU)</span></label>
              <input type="number" step="1" value={turbidity} onChange={(e) => setTurbidity(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 8" />
               <label className="label">
                <span className="label-text-alt">Clarity of water (Nephelometric Turbidity Units)</span>
              </label>
            </div>

            {/* Nitrates */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Nitrates (NO₃⁻) (mg/L)</span></label>
              <input type="number" step="0.1" value={nitrates} onChange={(e) => setNitrates(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 3.0" />
               <label className="label">
                <span className="label-text-alt">Nutrient concentration</span>
              </label>
            </div>

            {/* Phosphates */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Phosphates (PO₄³⁻) (mg/L)</span></label>
              <input type="number" step="0.01" value={phosphates} onChange={(e) => setPhosphates(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.05" />
               <label className="label">
                <span className="label-text-alt">Nutrient concentration</span>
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
                        <p>The Water Quality Index (WQI) is a single number that expresses the overall water quality at a certain location and time based on several water quality parameters. It simplifies complex water quality data into an easily understandable score, indicating the health of an aquatic ecosystem.</p>
                        <p>This calculator uses a simplified weighted average approach based on common water quality parameters like pH, Dissolved Oxygen, Turbidity, Nitrates, and Phosphates to provide an overall water quality assessment.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">WQI = Σ (Parameter Score * Weight)</p>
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
              <button onClick={calculateWaterQualityIndex} className="btn btn-primary w-full btn-lg">
                 Calculate Water Quality Index
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter water quality parameters to calculate the index</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && results && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Water Quality Index Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Overall Water Quality Index (WQI):</span>
                    <span className={`font-bold ${getStatusColor(results.overallStatus)}`}>{results.wqi.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Overall Status:</span>
                    <span className={`font-bold ${getStatusColor(results.overallStatus)}`}>{results.overallStatus}</span>
                  </div>
                  <div className="divider my-0"></div>
                  <h4 className="text-base font-semibold mt-4">Parameter Scores:</h4>
                  <div className="overflow-x-auto">
                    <table className="table w-full table-zebra">
                      <thead>
                        <tr>
                          <th>Parameter</th>
                          <th>Score (0-100)</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {results.parameterScores.map((p, index) => (
                          <tr key={index}>
                            <td>{p.name}</td>
                            <td>{p.score}</td>
                            <td className={`font-bold ${getStatusColor(p.status)}`}>{p.status}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {isCalculated && results && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                 <div className="tabs tabs-boxed">
                    <a className={`tab ${activeChart === 'scores' ? 'tab-active' : ''}`} onClick={() => setActiveChart('scores')}>Parameter Scores</a> 
                  </div>
                
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : chartData.length > 0 ? (
                     <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                           <CartesianGrid strokeDasharray="3 3" />
                           <XAxis dataKey="name" />
                           <YAxis domain={[0, 100]}>
                               <Label value="Score (0-100)" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                           </YAxis>
                           <Tooltip formatter={(value: number) => `${value.toFixed(0)}`} />
                           <Legend />
                           <Bar dataKey="score" name="Parameter Score">
                               {chartData.map((entry, index) => (
                                   <Cell key={`cell-${index}`} fill={getChartColor(results.parameterScores[index].status)} />
                               ))}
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
