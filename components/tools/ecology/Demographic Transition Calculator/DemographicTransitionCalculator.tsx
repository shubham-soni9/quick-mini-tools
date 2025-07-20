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

export default function DemographicTransitionCalculator() {
  const [initialPopulation, setInitialPopulation] = useState<number>(1000);
  const [birthRate, setBirthRate] = useState<number>(30); // per 1000
  const [deathRate, setDeathRate] = useState<number>(25); // per 1000
  const [years, setYears] = useState<number>(50);
  const [finalPopulation, setFinalPopulation] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);

  const calculateDemographicTransition = async () => {
    if (initialPopulation <= 0 || birthRate < 0 || deathRate < 0 || years <= 0) {
      setError('Initial population and years must be positive. Birth and death rates must be non-negative.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    let currentPopulation = initialPopulation;
    for (let i = 0; i < years; i++) {
      currentPopulation += (currentPopulation * (birthRate - deathRate) / 1000);
    }
    setFinalPopulation(parseFloat(currentPopulation.toFixed(0)));
    setIsCalculated(true);
    setIsChartLoading(true);

    // Calculate chart data asynchronously to prevent UI blocking
    setTimeout(() => {
      const data = [];
      let currentPop = initialPopulation;
      for (let i = 0; i <= years; i++) {
        data.push({ year: i, population: parseFloat(currentPop.toFixed(0)) });
        currentPop += (currentPop * (birthRate - deathRate) / 1000);
      }
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setInitialPopulation(1000);
    setBirthRate(30);
    setDeathRate(25);
    setYears(50);
    setFinalPopulation(0);
    setIsCalculated(false);
    setError('');
    setChartData([]);
    setIsChartLoading(false);
  };

  const [chartData, setChartData] = useState<Array<{year: number, population: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Demographic Transition Inputs</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Initial Population Size</span></label>
              <input type="number" value={initialPopulation} onChange={(e) => setInitialPopulation(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1000" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Birth Rate (per 1000 people)</span></label>
              <input type="number" value={birthRate} onChange={(e) => setBirthRate(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 30" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Death Rate (per 1000 people)</span></label>
              <input type="number" value={deathRate} onChange={(e) => setDeathRate(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 25" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Number of Years to Simulate</span></label>
              <input type="number" value={years} onChange={(e) => setYears(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 50" />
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
                        <p>The Demographic Transition Calculator simulates population changes over time based on initial population size, birth rates, and death rates. It helps illustrate the stages of demographic transition.</p>
                        <p>The Demographic Transition Model describes population change over time as a society develops economically, typically involving a shift from high birth and death rates to low birth and death rates.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Population Change = Population * (Birth Rate - Death Rate) / 1000</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateDemographicTransition} className="btn btn-primary w-full btn-lg">
                 Simulate Population Change
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to simulate population change</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Simulated Final Population</h3>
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
                <h3 className="card-title text-base">Population Over Time</h3>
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
                        <XAxis dataKey="year" label={{ value: "Year", position: "insideBottom", offset: 0 }} />
                        <YAxis label={{ value: "Population", angle: -90, position: "insideLeft" }} />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="population" stroke="#10b981" activeDot={{ r: 8 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex items-center justify-center h-full text-base-content/60">
                      Click "Simulate Population Change" to generate chart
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