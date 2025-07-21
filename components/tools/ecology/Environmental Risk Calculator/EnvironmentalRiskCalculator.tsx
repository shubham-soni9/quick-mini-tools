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

export default function EnvironmentalRiskCalculator() {
  const [likelihood, setLikelihood] = useState<number>(5); // 1-10
  const [severity, setSeverity] = useState<number>(5); // 1-10
  const [vulnerability, setVulnerability] = useState<number>(5); // 1-10
  const [environmentalRiskScore, setEnvironmentalRiskScore] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);

  const calculateRisk = async () => {
    if (likelihood < 1 || likelihood > 10 || severity < 1 || severity > 10 || vulnerability < 1 || vulnerability > 10) {
      setError('All input values must be between 1 and 10.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    // Simplified Environmental Risk Score: (Likelihood * Severity * Vulnerability) / 100
    const score = (likelihood * severity * vulnerability) / 100;
    setEnvironmentalRiskScore(parseFloat(score.toFixed(2)));
    setIsCalculated(true);
    setIsChartLoading(true);

    // Calculate chart data asynchronously to prevent UI blocking
    setTimeout(() => {
      const data = [
        { name: 'Likelihood', value: likelihood, fill: '#3B82F6' }, // Blue
        { name: 'Severity', value: severity, fill: '#EF4444' }, // Red
        { name: 'Vulnerability', value: vulnerability, fill: '#10B981' }, // Green
      ];
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setLikelihood(5);
    setSeverity(5);
    setVulnerability(5);
    setEnvironmentalRiskScore(0);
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
            <h2 className="card-title">Environmental Risk Inputs (1-10 Scale)</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Likelihood of Event (1=Rare, 10=Frequent)</span></label>
              <input type="number" value={likelihood} onChange={(e) => setLikelihood(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5" min="1" max="10" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Severity of Consequences (1=Minor, 10=Catastrophic)</span></label>
              <input type="number" value={severity} onChange={(e) => setSeverity(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5" min="1" max="10" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Vulnerability of System (1=Resilient, 10=Fragile)</span></label>
              <input type="number" value={vulnerability} onChange={(e) => setVulnerability(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5" min="1" max="10" />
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
                        <p>The Environmental Risk Calculator estimates a simplified 'Environmental Risk Score' based on the likelihood of an environmental event, the severity of its consequences, and the vulnerability of the affected system.</p>
                        <p>Environmental risk assessment is a systematic process of evaluating the potential for adverse environmental effects from human activities or natural hazards.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Environmental Risk Score = (Likelihood * Severity * Vulnerability) / 100</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateRisk} className="btn btn-primary w-full btn-lg">
                 Calculate Environmental Risk
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to estimate environmental risk</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Estimated Environmental Risk Score</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Environmental Risk Score:</span>
                    <span className="font-bold text-primary">{environmentalRiskScore}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Risk Factor Contributions</h3>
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
                      Click "Calculate Environmental Risk" to generate chart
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