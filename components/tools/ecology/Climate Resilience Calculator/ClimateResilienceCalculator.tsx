"use client";

import { useState } from 'react';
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

export default function ClimateResilienceCalculator() {
  const [biodiversityLevel, setBiodiversityLevel] = useState<number>(7);
  const [ecosystemHealth, setEcosystemHealth] = useState<number>(7);
  const [adaptiveCapacity, setAdaptiveCapacity] = useState<number>(7);
  const [resilienceScore, setResilienceScore] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);
  const [chartData, setChartData] = useState<Array<{biodiversity: number, resilience: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  const calculateResilience = async () => {
    if (biodiversityLevel < 1 || biodiversityLevel > 10 || ecosystemHealth < 1 || ecosystemHealth > 10 || adaptiveCapacity < 1 || adaptiveCapacity > 10) {
      setError('All input values must be between 1 and 10.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    // Simplified Resilience Score: (Biodiversity Level * 0.4) + (Ecosystem Health * 0.3) + (Adaptive Capacity * 0.3)
    const score = (biodiversityLevel * 0.4) + (ecosystemHealth * 0.3) + (adaptiveCapacity * 0.3);
    setResilienceScore(parseFloat(score.toFixed(2)));
    setIsCalculated(true);
    setIsChartLoading(true);
    setTimeout(() => {
      const data = [];
      for (let i = 1; i <= 10; i += 1) {
        const simulatedScore = (i * 0.4) + (ecosystemHealth * 0.3) + (adaptiveCapacity * 0.3);
        data.push({ biodiversity: i, resilience: parseFloat(simulatedScore.toFixed(2)) });
      }
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setBiodiversityLevel(7);
    setEcosystemHealth(7);
    setAdaptiveCapacity(7);
    setResilienceScore(0);
    setIsCalculated(false);
    setError('');
    setChartData([]);
    setIsChartLoading(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Climate Resilience Inputs (1-10 Scale)</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Biodiversity Level (1=Low, 10=High)</span></label>
              <input type="number" value={biodiversityLevel} onChange={(e) => setBiodiversityLevel(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 7" min="1" max="10" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Ecosystem Health (1=Poor, 10=Excellent)</span></label>
              <input type="number" value={ecosystemHealth} onChange={(e) => setEcosystemHealth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 7" min="1" max="10" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Adaptive Capacity (1=Low, 10=High)</span></label>
              <input type="number" value={adaptiveCapacity} onChange={(e) => setAdaptiveCapacity(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 7" min="1" max="10" />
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
                        <p>The Climate Resilience Calculator helps assess the capacity of an ecosystem to withstand and recover from the impacts of climate change. It considers factors like biodiversity level, ecosystem health, and adaptive capacity.</p>
                        <p>Climate resilience is the ability of a system to absorb disturbance and reorganize while undergoing change so as to still retain essentially the same function, structure, identity, and feedbacks.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Resilience Score = (Biodiversity Level * 0.4) + (Ecosystem Health * 0.3) + (Adaptive Capacity * 0.3)</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateResilience} className="btn btn-primary w-full btn-lg">
                 Calculate Resilience
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to estimate climate resilience</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Estimated Resilience Score</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Resilience Score:</span>
                    <span className="font-bold text-primary">{resilienceScore}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Resilience vs. Biodiversity Level</h3>
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : chartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="biodiversity" label={{ value: "Biodiversity Level (1-10)", position: "insideBottom", offset: 0 }} />
                        <YAxis label={{ value: "Resilience Score", angle: -90, position: "insideLeft" }} />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="resilience" stroke="#10b981" activeDot={{ r: 8 }} />
                      </LineChart>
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