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

export default function ClimateChangeImpactCalculator() {
  const [temperatureIncrease, setTemperatureIncrease] = useState<number>(1.5);
  const [precipitationChange, setPrecipitationChange] = useState<number>(0);
  const [extremeEventFrequency, setExtremeEventFrequency] = useState<number>(1);
  const [ecosystemStressScore, setEcosystemStressScore] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);
  const [chartData, setChartData] = useState<Array<{tempIncrease: number, stressScore: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  const calculateImpact = async () => {
    if (temperatureIncrease < 0 || extremeEventFrequency < 0) {
      setError('Temperature increase and extreme event frequency must be non-negative.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    // Simplified Ecosystem Stress Score: (Temp Increase * 5) + (Abs(Precip Change) * 2) + (Extreme Event Freq * 10)
    const stressScore = (temperatureIncrease * 5) + (Math.abs(precipitationChange) * 2) + (extremeEventFrequency * 10);
    setEcosystemStressScore(parseFloat(stressScore.toFixed(2)));
    setIsCalculated(true);
    setIsChartLoading(true);

    setTimeout(() => {
      const data = [];
      for (let i = 0; i <= 5; i += 0.5) {
        const simulatedStressScore = (i * 5) + (Math.abs(precipitationChange) * 2) + (extremeEventFrequency * 10);
        data.push({ tempIncrease: i, stressScore: parseFloat(simulatedStressScore.toFixed(2)) });
      }
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setTemperatureIncrease(1.5);
    setPrecipitationChange(0);
    setExtremeEventFrequency(1);
    setEcosystemStressScore(0);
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
            <h2 className="card-title">Climate Change Impact Inputs</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Global Temperature Increase (°C)</span></label>
              <input type="number" value={temperatureIncrease} onChange={(e) => setTemperatureIncrease(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1.5" step="0.1" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Precipitation Change (%)</span></label>
              <input type="number" value={precipitationChange} onChange={(e) => setPrecipitationChange(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0 (for no change), -10 (for 10% decrease)" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Extreme Event Frequency Increase (e.g., 1 for 100% increase)</span></label>
              <input type="number" value={extremeEventFrequency} onChange={(e) => setExtremeEventFrequency(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1" />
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
                        <p>The Climate Change Impact Calculator estimates a simplified 'Ecosystem Stress Score' based on projected changes in temperature, precipitation, and the frequency of extreme weather events.</p>
                        <p>Climate change impacts ecosystems and species through various mechanisms, leading to shifts in distribution, phenology, and increased stress.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Ecosystem Stress Score = (Temperature Increase * 5) + (Absolute(Precipitation Change) * 2) + (Extreme Event Frequency Increase * 10)</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateImpact} className="btn btn-primary w-full btn-lg">
                 Calculate Impact
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to estimate climate change impact</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Estimated Ecosystem Stress Score</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Ecosystem Stress Score:</span>
                    <span className="font-bold text-primary">{ecosystemStressScore}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Ecosystem Stress vs. Temperature Increase</h3>
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : chartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="tempIncrease" label={{ value: "Temperature Increase (°C)", position: "insideBottom", offset: 0 }} />
                        <YAxis label={{ value: "Ecosystem Stress Score", angle: -90, position: "insideLeft" }} />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="stressScore" stroke="#10b981" activeDot={{ r: 8 }} />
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