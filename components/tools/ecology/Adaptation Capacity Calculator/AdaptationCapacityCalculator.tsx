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

export default function AdaptationCapacityCalculator() {
  const [currentPopulationSize, setCurrentPopulationSize] = useState<number>(1000);
  const [growthRate, setGrowthRate] = useState<number>(0.05);
  const [environmentalStressFactor, setEnvironmentalStressFactor] = useState<number>(0.1);
  const [adaptationCapacityScore, setAdaptationCapacityScore] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);
  const [chartData, setChartData] = useState<Array<{stress: string, score: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  const calculateAdaptationCapacity = async () => {
    if (currentPopulationSize <= 0 || growthRate <= 0 || environmentalStressFactor < 0) {
      setError('Please enter valid positive numbers for Population Size and Growth Rate, and a non-negative number for Environmental Stress Factor.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    // Simple formula for adaptation capacity: (Population Size * Growth Rate) / Environmental Stress Factor
    // Add a small epsilon to environmentalStressFactor to avoid division by zero if it's 0
    const effectiveEnvironmentalStressFactor = environmentalStressFactor === 0 ? 0.001 : environmentalStressFactor;
    const score = (currentPopulationSize * growthRate) / effectiveEnvironmentalStressFactor;
    setAdaptationCapacityScore(parseFloat(score.toFixed(2)));
    setIsCalculated(true);
    setIsChartLoading(true);
    setTimeout(() => {
      const data = [];
      for (let i = 0; i <= 1; i += 0.1) {
        const stress = parseFloat(i.toFixed(1));
        const effectiveStress = stress === 0 ? 0.001 : stress;
        const score = (currentPopulationSize * growthRate) / effectiveStress;
        data.push({ stress: stress.toFixed(1), score: parseFloat(score.toFixed(2)) });
      }
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setCurrentPopulationSize(1000);
    setGrowthRate(0.05);
    setEnvironmentalStressFactor(0.1);
    setAdaptationCapacityScore(0);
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
            <h2 className="card-title">Adaptation Capacity Inputs</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Current Population Size</span></label>
              <input type="number" value={currentPopulationSize} onChange={(e) => setCurrentPopulationSize(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1000" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Growth Rate (e.g., 0.05 for 5%)</span></label>
              <input type="number" value={growthRate} onChange={(e) => setGrowthRate(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.05" step="0.01" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Environmental Stress Factor (0 to 1)</span></label>
              <input type="number" value={environmentalStressFactor} onChange={(e) => setEnvironmentalStressFactor(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.1" step="0.01" min="0" max="1" />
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
                        <p>The Adaptation Capacity Calculator helps estimate a population's ability to adapt to environmental changes based on its current size, growth rate, and the level of environmental stress it faces. A higher score indicates greater adaptive capacity.</p>
                        <p>This tool provides a simplified model for understanding ecological resilience. In reality, adaptation capacity is influenced by numerous complex factors including genetic diversity, resource availability, and inter-species interactions.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Adaptation Capacity Score = (Current Population Size * Growth Rate) / Environmental Stress Factor</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateAdaptationCapacity} className="btn btn-primary w-full btn-lg">
                 Calculate Adaptation Capacity
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to calculate adaptation capacity</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Adaptation Capacity Score</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Score:</span>
                    <span className="font-bold text-primary">{adaptationCapacityScore}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && chartData.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Adaptation Capacity vs. Environmental Stress</h3>
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : chartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="stress" label={{ value: "Environmental Stress Factor", position: "insideBottom", offset: 0 }} />
                        <YAxis label={{ value: "Adaptation Capacity Score", angle: -90, position: "insideLeft" }} />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="score" stroke="#3b82f6" activeDot={{ r: 8 }} strokeWidth={3} />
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