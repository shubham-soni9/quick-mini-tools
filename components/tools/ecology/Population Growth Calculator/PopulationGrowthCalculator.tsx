"use client";

import { useState, useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

export default function PopulationGrowthCalculator() {
  const [initialPopulation, setInitialPopulation] = useState<number>(1000);
  const [growthRate, setGrowthRate] = useState<number>(0.05); // Annual growth rate as decimal
  const [timePeriods, setTimePeriods] = useState<number>(20);
  const [finalPopulation, setFinalPopulation] = useState<number>(0);
  const [doublingTime, setDoublingTime] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);

  const calculateGrowth = async () => {
    if (initialPopulation <= 0 || growthRate <= 0 || timePeriods <= 0) {
      setError('All input values must be positive numbers.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    // Exponential Growth Formula: N(t) = N₀ * (1 + r)^t
    const finalPop = initialPopulation * Math.pow(1 + growthRate, timePeriods);
    setFinalPopulation(parseFloat(finalPop.toFixed(2)));

    // Doubling Time Formula: t_double = ln(2) / ln(1 + r)
    const doublingTimeValue = Math.log(2) / Math.log(1 + growthRate);
    setDoublingTime(parseFloat(doublingTimeValue.toFixed(2)));

    setIsCalculated(true);
    setIsChartLoading(true);

    // Calculate chart data asynchronously to prevent UI blocking
    setTimeout(() => {
      const data = [];
      for (let t = 0; t <= timePeriods; t++) {
        const population = initialPopulation * Math.pow(1 + growthRate, t);
        data.push({ 
          time: t, 
          population: parseFloat(population.toFixed(2))
        });
      }
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setInitialPopulation(1000);
    setGrowthRate(0.05);
    setTimePeriods(20);
    setFinalPopulation(0);
    setDoublingTime(0);
    setIsCalculated(false);
    setError('');
    setChartData([]);
    setIsChartLoading(false);
  };

  const [chartData, setChartData] = useState<Array<{time: number, population: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  const totalGrowth = isCalculated ? ((finalPopulation - initialPopulation) / initialPopulation * 100) : 0;
  const absoluteGrowth = isCalculated ? finalPopulation - initialPopulation : 0;

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Population Growth Inputs</h2>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Initial Population Size (N₀)</span>
              </label>
              <input 
                type="number" 
                value={initialPopulation} 
                onChange={(e) => setInitialPopulation(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 1000" 
                min="1"
              />
              <label className="label">
                <span className="label-text-alt text-base-content/60">Starting population count</span>
              </label>
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Annual Growth Rate (r)</span>
              </label>
              <input 
                type="number" 
                value={growthRate} 
                onChange={(e) => setGrowthRate(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 0.05 (for 5% growth)" 
                step="0.001" 
                min="0.001"
              />
              <label className="label">
                <span className="label-text-alt text-base-content/60">Growth rate as decimal (e.g., 0.05 = 5%)</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Number of Time Periods (t)</span>
              </label>
              <input 
                type="number" 
                value={timePeriods} 
                onChange={(e) => setTimePeriods(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 20" 
                min="1"
              />
              <label className="label">
                <span className="label-text-alt text-base-content/60">Number of years to project</span>
              </label>
            </div>
            
            <div className="flex justify-end">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    Clear All
                </button>
            </div>

            <div className="py-2">
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start px-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                    About this tool
                </button>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>The Population Growth Calculator simulates exponential population growth based on an initial population size and annual growth rate.</p>
                        <p>Exponential growth occurs when a population increases at a constant rate per time period, resulting in a J-shaped curve.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">N(t) = N₀ × (1 + r)^t</p>
                        <p className="text-xs text-base-content/60">Where N(t) is population at time t, N₀ is initial population, r is growth rate, and t is time.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Doubling Time = ln(2) / ln(1 + r)</p>
                        <p className="text-xs text-base-content/60">The time it takes for the population to double in size.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateGrowth} className="btn btn-primary w-full btn-lg">
                 Calculate Population Growth
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to calculate population growth</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Population Growth Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Final Population:</span>
                    <span className="font-bold text-primary">{finalPopulation.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Growth Rate:</span>
                    <span className="font-bold text-primary">{(growthRate * 100).toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Doubling Time:</span>
                    <span className="font-bold text-primary">{doublingTime} years</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Growth:</span>
                    <span className="font-bold text-success">+{totalGrowth.toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Absolute Growth:</span>
                    <span className="font-bold text-info">+{absoluteGrowth.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Population Growth Over Time (Exponential)</h3>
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
                      <XAxis 
                        dataKey="time" 
                        label={{ value: "Time (Years)", position: "insideBottom", offset: 0 }} 
                      />
                      <YAxis 
                        label={{ value: "Population", angle: -90, position: "insideLeft" }} 
                      />
                      <Tooltip 
                        formatter={(value, name) => [
                          name === 'population' ? value.toLocaleString() : value,
                          name === 'population' ? 'Population' : 'Growth Rate (%)'
                        ]}
                        labelFormatter={(label) => `Year ${label}`}
                      />
                      <Legend />
                      <Line 
                        type="monotone" 
                        dataKey="population" 
                        stroke="#10b981" 
                        activeDot={{ r: 8 }}
                        strokeWidth={2}
                        name="Population"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                  ) : (
                    <div className="flex items-center justify-center h-full text-base-content/60">
                      Click "Calculate Population Growth" to generate chart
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