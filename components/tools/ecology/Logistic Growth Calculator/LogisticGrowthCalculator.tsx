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

export default function LogisticGrowthCalculator() {
  const [initialPopulation, setInitialPopulation] = useState<number>(100);
  const [intrinsicGrowthRate, setIntrinsicGrowthRate] = useState<number>(0.1); // r_max
  const [carryingCapacity, setCarryingCapacity] = useState<number>(1000); // K
  const [timePeriods, setTimePeriods] = useState<number>(50);
  const [finalPopulation, setFinalPopulation] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);

  const calculateGrowth = async () => {
    if (initialPopulation <= 0 || intrinsicGrowthRate <= 0 || carryingCapacity <= 0 || timePeriods <= 0) {
      setError('All input values must be positive numbers.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    if (initialPopulation > carryingCapacity) {
      setError('Initial population cannot be greater than carrying capacity.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    let currentPopulation = initialPopulation;
    for (let t = 0; t < timePeriods; t++) {
      // Logistic Growth Formula: dN/dt = r_max * N * (K - N) / K
      // N(t+1) = N(t) + r_max * N(t) * (K - N(t)) / K
      currentPopulation = currentPopulation + (intrinsicGrowthRate * currentPopulation * (carryingCapacity - currentPopulation) / carryingCapacity);
      if (currentPopulation < 0) currentPopulation = 0; // Population cannot go below zero
    }
    setFinalPopulation(parseFloat(currentPopulation.toFixed(2)));
    setIsCalculated(true);
    setIsChartLoading(true);

    // Calculate chart data asynchronously to prevent UI blocking
    setTimeout(() => {
      const data = [];
      let currentPop = initialPopulation;
      for (let t = 0; t <= timePeriods; t++) {
        data.push({ time: t, population: parseFloat(currentPop.toFixed(2)) });
        currentPop = currentPop + (intrinsicGrowthRate * currentPop * (carryingCapacity - currentPop) / carryingCapacity);
        if (currentPop < 0) currentPop = 0;
      }
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setInitialPopulation(100);
    setIntrinsicGrowthRate(0.1);
    setCarryingCapacity(1000);
    setTimePeriods(50);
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
            <h2 className="card-title">Logistic Growth Inputs</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Initial Population Size (N₀)</span></label>
              <input type="number" value={initialPopulation} onChange={(e) => setInitialPopulation(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 100" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Intrinsic Growth Rate (r_max, as a decimal)</span></label>
              <input type="number" value={intrinsicGrowthRate} onChange={(e) => setIntrinsicGrowthRate(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.1 (for 10% growth)" step="0.01" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Carrying Capacity (K)</span></label>
              <input type="number" value={carryingCapacity} onChange={(e) => setCarryingCapacity(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1000" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Number of Time Periods (t)</span></label>
              <input type="number" value={timePeriods} onChange={(e) => setTimePeriods(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 50" />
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
                        <p>The Logistic Growth Calculator simulates population growth under the influence of a carrying capacity, based on an initial population size, intrinsic growth rate, and the carrying capacity of the environment.</p>
                        <p>Logistic growth describes a population's growth that is limited by environmental factors, resulting in an S-shaped curve where growth slows as the population approaches its carrying capacity.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">N(t+1) = N(t) + r_max * N(t) * (K - N(t)) / K</p>
                        <p className="text-xs text-base-content/60">Where N(t) is population at time t, r_max is intrinsic growth rate, and K is carrying capacity.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateGrowth} className="btn btn-primary w-full btn-lg">
                 Calculate Logistic Growth
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to simulate logistic growth</p>}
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
                <h3 className="card-title text-base">Population Over Time (Logistic Growth)</h3>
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
                      Click "Calculate Logistic Growth" to generate chart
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