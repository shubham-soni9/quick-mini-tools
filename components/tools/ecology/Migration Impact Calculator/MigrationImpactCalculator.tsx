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

export default function MigrationImpactCalculator() {
  const [initialPopulation, setInitialPopulation] = useState<number>(10000);
  const [immigrants, setImmigrants] = useState<number>(500);
  const [emigrants, setEmigrants] = useState<number>(200);
  const [netMigration, setNetMigration] = useState<number>(0);
  const [netMigrationRate, setNetMigrationRate] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);

  const calculateMigrationImpact = async () => {
    if (initialPopulation <= 0 || immigrants < 0 || emigrants < 0) {
      setError('Initial population must be positive. Immigrants and emigrants must be non-negative.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    // Net Migration = Immigrants - Emigrants
    const calculatedNetMigration = immigrants - emigrants;
    setNetMigration(calculatedNetMigration);

    // Net Migration Rate = (Net Migration / Initial Population) * 1000 (per 1000 people)
    const calculatedNetMigrationRate = (calculatedNetMigration / initialPopulation) * 1000;
    setNetMigrationRate(parseFloat(calculatedNetMigrationRate.toFixed(2)));

    setIsCalculated(true);
    setIsChartLoading(true);

    // Calculate chart data asynchronously to prevent UI blocking
    setTimeout(() => {
      const data = [
        { name: 'Immigrants', value: immigrants, fill: '#10b981' }, // Green for incoming
        { name: 'Emigrants', value: emigrants, fill: '#ef4444' }, // Red for outgoing
        { name: 'Net Migration', value: calculatedNetMigration, fill: '#3b82f6' }, // Blue for net
      ];
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setInitialPopulation(10000);
    setImmigrants(500);
    setEmigrants(200);
    setNetMigration(0);
    setNetMigrationRate(0);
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
            <h2 className="card-title">Migration Inputs</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Initial Population Size</span></label>
              <input type="number" value={initialPopulation} onChange={(e) => setInitialPopulation(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10000" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Number of Immigrants</span></label>
              <input type="number" value={immigrants} onChange={(e) => setImmigrants(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 500" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Number of Emigrants</span></label>
              <input type="number" value={emigrants} onChange={(e) => setEmigrants(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 200" />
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
                        <p>The Migration Impact Calculator analyzes the impact of immigration and emigration on a population, estimating the net migration and net migration rate.</p>
                        <p>Migration refers to the movement of individuals into (immigration) or out of (emigration) a population or geographical area. It is a key component of population change, alongside birth and death rates.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Net Migration = Immigrants - Emigrants</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Net Migration Rate = (Net Migration / Initial Population) * 1000</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateMigrationImpact} className="btn btn-primary w-full btn-lg">
                 Calculate Migration Impact
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to calculate migration impact</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Migration Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Net Migration:</span>
                    <span className="font-bold text-primary">{netMigration}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Net Migration Rate (per 1000):</span>
                    <span className="font-bold text-accent">{netMigrationRate}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Migration Components</h3>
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
                        <XAxis type="number" label={{ value: "Number of Individuals", position: "insideBottom", offset: 0 }} />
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
                      Click "Calculate Migration Impact" to generate chart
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