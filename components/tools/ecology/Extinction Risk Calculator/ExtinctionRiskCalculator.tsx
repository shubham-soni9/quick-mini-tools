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

export default function ExtinctionRiskCalculator() {
  const [populationSize, setPopulationSize] = useState<number>(1000); // Number of individuals
  const [habitatLossPercentage, setHabitatLossPercentage] = useState<number>(50); // %
  const [threatIntensity, setThreatIntensity] = useState<number>(5); // 1-10
  const [extinctionRiskScore, setExtinctionRiskScore] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);

  const calculateExtinctionRisk = async () => {
    if (populationSize <= 0 || habitatLossPercentage < 0 || habitatLossPercentage > 100 || threatIntensity < 1 || threatIntensity > 10) {
      setError('Population size must be positive. Habitat loss between 0 and 100. Threat intensity between 1 and 10.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    // Simplified Extinction Risk Score: (1 / Population Size) * (Habitat Loss % / 100) * Threat Intensity * 1000
    // The 1000 factor is to scale the index to a more readable range.
    const score = (1 / populationSize) * (habitatLossPercentage / 100) * threatIntensity * 1000;
    setExtinctionRiskScore(parseFloat(score.toFixed(2)));
    setIsCalculated(true);
    setIsChartLoading(true);

    // Calculate chart data asynchronously to prevent UI blocking
    setTimeout(() => {
      const data = [];
      for (let i = 100; i <= 2000; i += 100) {
        const simulatedScore = (1 / i) * (habitatLossPercentage / 100) * threatIntensity * 1000;
        data.push({ population: i, riskScore: parseFloat(simulatedScore.toFixed(2)) });
      }
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setPopulationSize(1000);
    setHabitatLossPercentage(50);
    setThreatIntensity(5);
    setExtinctionRiskScore(0);
    setIsCalculated(false);
    setError('');
    setChartData([]);
    setIsChartLoading(false);
  };

  const [chartData, setChartData] = useState<Array<{population: number, riskScore: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Extinction Risk Inputs</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Current Population Size</span></label>
              <input type="number" value={populationSize} onChange={(e) => setPopulationSize(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1000" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Habitat Loss Percentage (%)</span></label>
              <input type="number" value={habitatLossPercentage} onChange={(e) => setHabitatLossPercentage(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 50" min="0" max="100" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Threat Intensity (1=Low, 10=High)</span></label>
              <input type="number" value={threatIntensity} onChange={(e) => setThreatIntensity(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5" min="1" max="10" />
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
                        <p>The Extinction Risk Calculator estimates a simplified 'Extinction Risk Score' for a species based on its current population size, the percentage of habitat loss it has experienced, and the intensity of threats it faces.</p>
                        <p>Extinction risk refers to the probability of a species becoming extinct. It is a critical concept in conservation biology, guiding efforts to protect threatened species.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Extinction Risk Score = (1 / Population Size) * (Habitat Loss % / 100) * Threat Intensity * 1000</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateExtinctionRisk} className="btn btn-primary w-full btn-lg">
                 Calculate Extinction Risk
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to estimate extinction risk</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Estimated Extinction Risk Score</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Extinction Risk Score:</span>
                    <span className="font-bold text-primary">{extinctionRiskScore}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Extinction Risk vs. Population Size</h3>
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
                        <XAxis dataKey="population" label={{ value: "Population Size", position: "insideBottom", offset: 0 }} />
                        <YAxis label={{ value: "Extinction Risk Score", angle: -90, position: "insideLeft" }} />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="riskScore" stroke="#10b981" activeDot={{ r: 8 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex items-center justify-center h-full text-base-content/60">
                      Click "Calculate Extinction Risk" to generate chart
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