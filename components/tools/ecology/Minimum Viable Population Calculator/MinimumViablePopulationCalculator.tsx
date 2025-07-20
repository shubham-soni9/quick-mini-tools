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

export default function MinimumViablePopulationCalculator() {
  const [effectivePopulationSize, setEffectivePopulationSize] = useState<number>(50); // Ne
  const [extinctionProbability, setExtinctionProbability] = useState<number>(0.05); // as decimal, e.g., 0.05 for 5%
  const [timeHorizon, setTimeHorizon] = useState<number>(100); // years
  const [minimumViablePopulation, setMinimumViablePopulation] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);

  const calculateMVP = async () => {
    if (effectivePopulationSize <= 0 || extinctionProbability < 0 || extinctionProbability >= 1 || timeHorizon <= 0) {
      setError('Effective population size and time horizon must be positive. Extinction probability must be between 0 and 1 (exclusive).');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    // Simplified MVP calculation (conceptual, not a rigorous PVA model)
    // MVP = Effective Population Size / (1 - Extinction Probability) * (Time Horizon / 100)
    // This is a highly simplified and illustrative formula.
    const calculatedMVP = effectivePopulationSize / (1 - extinctionProbability) * (timeHorizon / 100);
    setMinimumViablePopulation(parseFloat(calculatedMVP.toFixed(0)));
    setIsCalculated(true);
    setIsChartLoading(true);

    // Calculate chart data asynchronously to prevent UI blocking
    setTimeout(() => {
      const data = [];
      for (let i = 0.01; i < 0.99; i += 0.05) {
        const simulatedMVP = effectivePopulationSize / (1 - i) * (timeHorizon / 100);
        data.push({ probability: parseFloat(i.toFixed(2)), mvp: parseFloat(simulatedMVP.toFixed(0)) });
      }
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setEffectivePopulationSize(50);
    setExtinctionProbability(0.05);
    setTimeHorizon(100);
    setMinimumViablePopulation(0);
    setIsCalculated(false);
    setError('');
    setChartData([]);
    setIsChartLoading(false);
  };

  const [chartData, setChartData] = useState<Array<{probability: number, mvp: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Minimum Viable Population Inputs</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Effective Population Size (Ne)</span></label>
              <input type="number" value={effectivePopulationSize} onChange={(e) => setEffectivePopulationSize(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 50" />
              <label className="label">
                <span className="label-text-alt">Genetic population size, often smaller than census size.</span>
              </label>
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Acceptable Extinction Probability (0-1)</span></label>
              <input type="number" value={extinctionProbability} onChange={(e) => setExtinctionProbability(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.05 (for 5% risk)" step="0.01" min="0" max="0.99" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Time Horizon (years)</span></label>
              <input type="number" value={timeHorizon} onChange={(e) => setTimeHorizon(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 100" />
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
                        <p>The Minimum Viable Population (MVP) Calculator estimates the smallest population size required for a species to persist over a specified time horizon, given an acceptable probability of extinction.</p>
                        <p>MVP is a critical concept in conservation biology, guiding efforts to set population targets for endangered species and assess their long-term viability.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">MVP = Effective Population Size / (1 - Extinction Probability) * (Time Horizon / 100)</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateMVP} className="btn btn-primary w-full btn-lg">
                 Calculate MVP
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to estimate Minimum Viable Population</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Estimated Minimum Viable Population</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Minimum Viable Population:</span>
                    <span className="font-bold text-primary">{minimumViablePopulation} individuals</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">MVP vs. Acceptable Extinction Probability</h3>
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
                        <XAxis dataKey="probability" label={{ value: "Extinction Probability", position: "insideBottom", offset: 0 }} />
                        <YAxis label={{ value: "Minimum Viable Population", angle: -90, position: "insideLeft" }} />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="mvp" stroke="#10b981" activeDot={{ r: 8 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex items-center justify-center h-full text-base-content/60">
                      Click "Calculate MVP" to generate chart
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