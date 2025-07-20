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

export default function ExponentialGrowthCalculator() {
  const [initialPopulation, setInitialPopulation] = useState<number>(100);
  const [growthRate, setGrowthRate] = useState<number>(0.1); // as a decimal, e.g., 0.1 for 10%
  const [timePeriods, setTimePeriods] = useState<number>(10);
  const [finalPopulation, setFinalPopulation] = useState<number>(0);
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

    // Exponential Growth Formula: P(t) = P0 * (1 + r)^t
    const calculatedFinalPopulation = initialPopulation * Math.pow((1 + growthRate), timePeriods);
    setFinalPopulation(parseFloat(calculatedFinalPopulation.toFixed(2)));
    setIsCalculated(true);
    setIsChartLoading(true);

    // Calculate chart data asynchronously to prevent UI blocking
    setTimeout(() => {
      const data = [];
      for (let t = 0; t <= timePeriods; t++) {
        const populationAtTime = initialPopulation * Math.pow((1 + growthRate), t);
        data.push({ time: t, population: parseFloat(populationAtTime.toFixed(2)) });
      }
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setInitialPopulation(100);
    setGrowthRate(0.1);
    setTimePeriods(10);
    setFinalPopulation(0);
    setIsCalculated(false);
    setError('');
    setChartData([]);
    setIsChartLoading(false);
  };

  const [chartData, setChartData] = useState<Array<{time: number, population: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Exponential Growth Inputs</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Initial Population (P₀)</span></label>
              <input type="number" value={initialPopulation} onChange={(e) => setInitialPopulation(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 100" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Growth Rate (r, as a decimal)</span></label>
              <input type="number" value={growthRate} onChange={(e) => setGrowthRate(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.1 (for 10% growth)" step="0.01" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Number of Time Periods (t)</span></label>
              <input type="number" value={timePeriods} onChange={(e) => setTimePeriods(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" />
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
                        <p>The Exponential Growth Calculator simulates population growth without limiting factors, based on an initial population size, a constant growth rate, and a number of time periods.</p>
                        <p>Exponential growth occurs when the rate of population increase is proportional to the current population size, leading to a rapid, accelerating increase over time, often seen in ideal conditions with unlimited resources.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">P(t) = P₀ * (1 + r)^t</p>
                        <p className="text-xs text-base-content/60">Where P(t) is population at time t, P₀ is initial population, r is growth rate, and t is time periods.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateGrowth} className="btn btn-primary w-full btn-lg">
                 Calculate Exponential Growth
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to simulate exponential growth</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Final Population After {timePeriods} Periods</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Final Population:</span>
                    <span className="font-bold text-primary">{finalPopulation}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Population Over Time (Exponential Growth)</h3>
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
                        <XAxis dataKey="time" label={{ value: "Time Period", position: "insideBottom", offset: 0 }} />
                        <YAxis label={{ value: "Population", angle: -90, position: "insideLeft" }} />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="population" stroke="#10b981" activeDot={{ r: 8 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex items-center justify-center h-full text-base-content/60">
                      Click "Calculate Exponential Growth" to generate chart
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