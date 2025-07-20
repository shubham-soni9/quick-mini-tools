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

export default function StreamHealthCalculator() {
  // --- State Management ---
  // Inputs
  const [macroinvertebrateScore, setMacroinvertebrateScore] = useState<number>(20); // e.g., from a biotic index
  const [habitatScore, setHabitatScore] = useState<number>(15); // e.g., from a habitat assessment
  const [waterQualityScore, setWaterQualityScore] = useState<number>(70); // e.g., from a WQI or similar

  // Outputs
  const [results, setResults] = useState<{
    overallHealthScore: number;
    healthStatus: string;
    contributingFactors: { name: string; score: number; status: string }[];
  } | null>(null);
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'scores'>('scores');
  const [showAbout, setShowAbout] = useState(true);
  const [chartData, setChartData] = useState<Array<{name: string, score: number, normalizedScore: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  // --- Calculation Logic ---
  const calculateStreamHealth = async () => {
    setError('');
    setIsCalculated(false);
    setResults(null);
    setChartData([]);
    setIsChartLoading(false);

    // Input validation (simplified ranges for demonstration)
    if (macroinvertebrateScore < 0 || macroinvertebrateScore > 30 ||
        habitatScore < 0 || habitatScore > 20 ||
        waterQualityScore < 0 || waterQualityScore > 100) {
      setError('Please enter valid scores: Macroinvertebrate (0-30), Habitat (0-20), Water Quality (0-100).');
      return;
    }

    const contributingFactors: { name: string; score: number; status: string }[] = [];

    // Macroinvertebrate Score (e.g., based on EPT richness or similar biotic index)
    let macroStatus = '';
    if (macroinvertebrateScore >= 25) { macroStatus = 'Excellent'; }
    else if (macroinvertebrateScore >= 15) { macroStatus = 'Good'; }
    else if (macroinvertebrateScore >= 5) { macroStatus = 'Fair'; }
    else { macroStatus = 'Poor'; }
    contributingFactors.push({ name: 'Macroinvertebrates', score: macroinvertebrateScore, status: macroStatus });

    // Habitat Score (e.g., based on physical habitat assessment)
    let habitatStatus = '';
    if (habitatScore >= 18) { habitatStatus = 'Excellent'; }
    else if (habitatScore >= 12) { habitatStatus = 'Good'; }
    else if (habitatScore >= 6) { habitatStatus = 'Fair'; }
    else { habitatStatus = 'Poor'; }
    contributingFactors.push({ name: 'Habitat Quality', score: habitatScore, status: habitatStatus });

    // Water Quality Score (e.g., from a WQI, scaled to 0-100)
    let waterStatus = '';
    if (waterQualityScore >= 90) { waterStatus = 'Excellent'; }
    else if (waterQualityScore >= 70) { waterStatus = 'Good'; }
    else if (waterQualityScore >= 50) { waterStatus = 'Fair'; }
    else { waterStatus = 'Poor'; }
    contributingFactors.push({ name: 'Water Quality', score: waterQualityScore, status: waterStatus });

    // Calculate Overall Stream Health Score (simplified weighted average)
    // Weights: Macroinvertebrates (40%), Habitat (30%), Water Quality (30%)
    const overallHealthScore = 
      (macroinvertebrateScore / 30 * 100 * 0.40) + // Normalize macro score to 100
      (habitatScore / 20 * 100 * 0.30) + // Normalize habitat score to 100
      (waterQualityScore * 0.30);

    let healthStatus = '';
    if (overallHealthScore >= 85) healthStatus = 'Excellent';
    else if (overallHealthScore >= 65) healthStatus = 'Good';
    else if (overallHealthScore >= 40) healthStatus = 'Fair';
    else healthStatus = 'Poor';

    setResults({
      overallHealthScore: parseFloat(overallHealthScore.toFixed(2)),
      healthStatus,
      contributingFactors,
    });
    setIsCalculated(true);
    setIsChartLoading(true);

    setTimeout(() => {
      setChartData(results.contributingFactors.map(f => ({
        name: f.name,
        score: f.score,
        normalizedScore: (f.name === 'Macroinvertebrates' ? f.score / 30 * 100 : f.name === 'Habitat Quality' ? f.score / 20 * 100 : f.score)
      })));
      setIsChartLoading(false);
    }, 0);
  };

  // --- UI Helper Functions ---
  const clearAll = () => {
    setMacroinvertebrateScore(20);
    setHabitatScore(15);
    setWaterQualityScore(70);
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
            <h2 className="card-title">Stream Health Parameters</h2>
            
            {/* Macroinvertebrate Score */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Macroinvertebrate Biotic Index Score (0-30)</span></label>
              <input type="number" step="1" value={macroinvertebrateScore} onChange={(e) => setMacroinvertebrateScore(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 20" />
              <label className="label">
                <span className="label-text-alt">Score based on diversity and tolerance of aquatic insects</span>
              </label>
            </div>
            
            {/* Habitat Score */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Physical Habitat Assessment Score (0-20)</span></label>
              <input type="number" step="1" value={habitatScore} onChange={(e) => setHabitatScore(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 15" />
               <label className="label">
                <span className="label-text-alt">Score based on stream bed, bank stability, riparian zone, etc.</span>
              </label>
            </div>

            {/* Water Quality Score */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Water Quality Index (WQI) Score (0-100)</span></label>
              <input type="number" step="1" value={waterQualityScore} onChange={(e) => setWaterQualityScore(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 70" />
               <label className="label">
                <span className="label-text-alt">Overall water quality score (e.g., from a separate WQI calculation)</span>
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
                        <p>The Stream Health Calculator provides a simplified assessment of the ecological health of a stream or river segment. It integrates scores from key indicators: macroinvertebrate communities (biological health), physical habitat quality, and overall water quality.</p>
                        <p>Healthy streams are vital for biodiversity, water supply, and ecosystem services. This tool helps to quickly evaluate the condition of a stream based on commonly used assessment metrics.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Overall Health Score = (Normalized Macro Score * 0.4) + (Normalized Habitat Score * 0.3) + (Water Quality Score * 0.3)</p>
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
              <button onClick={calculateStreamHealth} className="btn btn-primary w-full btn-lg">
                 Calculate Stream Health
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter stream health parameters to calculate the overall score</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && results && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Stream Health Assessment</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Overall Stream Health Score:</span>
                    <span className={`font-bold ${getStatusColor(results.healthStatus)}`}>{results.overallHealthScore.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Overall Status:</span>
                    <span className={`font-bold ${getStatusColor(results.healthStatus)}`}>{results.healthStatus}</span>
                  </div>
                  <div className="divider my-0"></div>
                  <h4 className="text-base font-semibold mt-4">Contributing Factors:</h4>
                  <div className="overflow-x-auto">
                    <table className="table w-full table-zebra">
                      <thead>
                        <tr>
                          <th>Factor</th>
                          <th>Score</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {results.contributingFactors.map((f, index) => (
                          <tr key={index}>
                            <td>{f.name}</td>
                            <td>{f.score}</td>
                            <td className={`font-bold ${getStatusColor(f.status)}`}>{f.status}</td>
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
                    <a className={`tab ${activeChart === 'scores' ? 'tab-active' : ''}`} onClick={() => setActiveChart('scores')}>Factor Scores</a> 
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
                               <Label value="Normalized Score (0-100)" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                           </YAxis>
                           <Tooltip formatter={(value: number) => `${value.toFixed(0)}`} />
                           <Legend />
                           <Bar dataKey="normalizedScore" name="Normalized Score">
                               {chartData.map((entry, index) => (
                                   <Cell key={`cell-${index}`} fill={getChartColor(results.contributingFactors[index].status)} />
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
