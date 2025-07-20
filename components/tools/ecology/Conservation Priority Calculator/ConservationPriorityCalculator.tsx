"use client";

import { useState, useMemo } from 'react';
import {
  LineChart,
  Line,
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

export default function ConservationPriorityCalculator() {
  const [speciesEndemism, setSpeciesEndemism] = useState<number>(7); // 1-10
  const [threatLevel, setThreatLevel] = useState<number>(7); // 1-10
  const [ecosystemServicesValue, setEcosystemServicesValue] = useState<number>(7); // 1-10
  const [conservationPriorityScore, setConservationPriorityScore] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);

  const calculatePriority = async () => {
    if (speciesEndemism < 1 || speciesEndemism > 10 || threatLevel < 1 || threatLevel > 10 || ecosystemServicesValue < 1 || ecosystemServicesValue > 10) {
      setError('All input values must be between 1 and 10.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    // Simplified Conservation Priority Score: (Species Endemism * 0.4) + (Threat Level * 0.4) + (Ecosystem Services Value * 0.2)
    const score = (speciesEndemism * 0.4) + (threatLevel * 0.4) + (ecosystemServicesValue * 0.2);
    setConservationPriorityScore(parseFloat(score.toFixed(2)));
    setIsCalculated(true);
    setIsChartLoading(true);

    // Calculate chart data asynchronously to prevent UI blocking
    setTimeout(() => {
      const data = [];
      for (let i = 1; i <= 10; i += 1) {
        const simulatedScore = (speciesEndemism * 0.4) + (i * 0.4) + (ecosystemServicesValue * 0.2);
        data.push({ threatLevel: i, priorityScore: parseFloat(simulatedScore.toFixed(2)) });
      }
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setSpeciesEndemism(7);
    setThreatLevel(7);
    setEcosystemServicesValue(7);
    setConservationPriorityScore(0);
    setIsCalculated(false);
    setError('');
    setChartData([]);
    setIsChartLoading(false);
  };

  const [chartData, setChartData] = useState<Array<{threatLevel: number, priorityScore: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Conservation Priority Inputs (1-10 Scale)</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Species Endemism (1=Low, 10=High)</span></label>
              <input type="number" value={speciesEndemism} onChange={(e) => setSpeciesEndemism(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 7" min="1" max="10" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Threat Level (1=Low, 10=High)</span></label>
              <input type="number" value={threatLevel} onChange={(e) => setThreatLevel(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 7" min="1" max="10" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Ecosystem Services Value (1=Low, 10=High)</span></label>
              <input type="number" value={ecosystemServicesValue} onChange={(e) => setEcosystemServicesValue(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 7" min="1" max="10" />
            </div>
            
            <div className="flex justify-end">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Clear All
                </button>
            </div>

            <div className="py-2">
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start px-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    About this tool
                </button>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>The Conservation Priority Calculator helps prioritize species, habitats, or regions for conservation efforts based on their unique biological value (endemism), the level of threat they face, and the value of the ecosystem services they provide.</p>
                        <p>Conservation prioritization is essential for allocating limited resources effectively to achieve the greatest impact in safeguarding biodiversity.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Conservation Priority Score = (Species Endemism * 0.4) + (Threat Level * 0.4) + (Ecosystem Services Value * 0.2)</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculatePriority} className="btn btn-primary w-full btn-lg">
                 Calculate Priority Score
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to estimate conservation priority</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Estimated Conservation Priority</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Conservation Priority Score:</span>
                    <span className="font-bold text-primary">{conservationPriorityScore}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Priority Score vs. Threat Level</h3>
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                      <span className="ml-2 text-base-content/70">Generating chart...</span>
                    </div>
                  ) : chartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="threatLevel" label={{ value: "Threat Level (1-10)", position: "insideBottom", offset: 0 }} />
                        <YAxis label={{ value: "Priority Score", angle: -90, position: "insideLeft" }} />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="priorityScore" stroke="#10b981" activeDot={{ r: 8 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex items-center justify-center h-full text-base-content/60">
                      Click "Calculate Priority Score" to generate chart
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