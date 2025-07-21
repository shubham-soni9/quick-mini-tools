"use client";

import { useState, useMemo } from 'react';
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

export default function InvasiveSpeciesImpactCalculator() {
  const [invasivePopulationSize, setInvasivePopulationSize] = useState<number>(5); // 1-10
  const [competitiveAbility, setCompetitiveAbility] = useState<number>(5); // 1-10
  const [ecosystemVulnerability, setEcosystemVulnerability] = useState<number>(5); // 1-10
  const [impactScore, setImpactScore] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);

  const calculateImpact = async () => {
    if (invasivePopulationSize < 1 || invasivePopulationSize > 10 || competitiveAbility < 1 || competitiveAbility > 10 || ecosystemVulnerability < 1 || ecosystemVulnerability > 10) {
      setError('All input values must be between 1 and 10.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    // Simplified Impact Score: (Invasive Population Size * Competitive Ability * Ecosystem Vulnerability) / 10
    const score = (invasivePopulationSize * competitiveAbility * ecosystemVulnerability) / 10;
    setImpactScore(parseFloat(score.toFixed(2)));
    setIsCalculated(true);
    setIsChartLoading(true);

    // Calculate chart data asynchronously to prevent UI blocking
    setTimeout(() => {
      const data = [
        { name: 'Invasive Population Size', value: invasivePopulationSize, fill: '#EF4444' }, // Red
        { name: 'Competitive Ability', value: competitiveAbility, fill: '#F59E0B' }, // Amber
        { name: 'Ecosystem Vulnerability', value: ecosystemVulnerability, fill: '#10B981' }, // Green
      ];
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setInvasivePopulationSize(5);
    setCompetitiveAbility(5);
    setEcosystemVulnerability(5);
    setImpactScore(0);
    setIsCalculated(false);
    setError('');
    setChartData([]);
    setIsChartLoading(false);
  };

  const [chartData, setChartData] = useState<Array<{name: string, value: number, fill: string}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Invasive Species Impact Inputs (1-10 Scale)</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Invasive Population Size (1=Small, 10=Large)</span></label>
              <input type="number" value={invasivePopulationSize} onChange={(e) => setInvasivePopulationSize(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5" min="1" max="10" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Competitive Ability (1=Low, 10=High)</span></label>
              <input type="number" value={competitiveAbility} onChange={(e) => setCompetitiveAbility(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5" min="1" max="10" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Ecosystem Vulnerability (1=Resilient, 10=Fragile)</span></label>
              <input type="number" value={ecosystemVulnerability} onChange={(e) => setEcosystemVulnerability(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5" min="1" max="10" />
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
                        <p>The Invasive Species Impact Calculator estimates a simplified 'Impact Score' based on the invasive species' population size, its competitive ability, and the vulnerability of the native ecosystem.</p>
                        <p>Invasive species are non-native organisms that cause ecological or economic harm, or harm to human health. They are a major driver of biodiversity loss globally.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Impact Score = (Invasive Population Size * Competitive Ability * Ecosystem Vulnerability) / 10</p>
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
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to estimate invasive species impact</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Estimated Invasive Species Impact Score</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Impact Score:</span>
                    <span className="font-bold text-primary">{impactScore}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Impact Factor Contributions</h3>
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                      <span className="ml-2 text-base-content/70">Generating chart...</span>
                    </div>
                  ) : chartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" label={{ value: "Score Contribution", position: "insideBottom", offset: 0 }} />
                        <YAxis type="category" dataKey="name" width={100} />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="value">
                          {chartData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.fill} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex items-center justify-center h-full text-base-content/60">
                      Click "Calculate Impact" to generate chart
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