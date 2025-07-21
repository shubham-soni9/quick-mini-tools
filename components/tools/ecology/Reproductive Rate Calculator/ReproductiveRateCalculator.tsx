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
  PieChart,
  Pie,
  Cell
} from 'recharts';

export default function ReproductiveRateCalculator() {
  const [birthRate, setBirthRate] = useState<number>(0.05);
  const [deathRate, setDeathRate] = useState<number>(0.02);
  const [timePeriods, setTimePeriods] = useState<number>(20);
  const [initialPopulation, setInitialPopulation] = useState<number>(1000);
  const [reproductiveRate, setReproductiveRate] = useState<number | null>(null);
  const [netGrowthRate, setNetGrowthRate] = useState<number | null>(null);
  const [generationTime, setGenerationTime] = useState<number | null>(null);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);
  const [chartData, setChartData] = useState<Array<{time: number, population: number, births: number, deaths: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  const calculateReproductiveRate = async () => {
    if (birthRate < 0 || deathRate < 0 || timePeriods <= 0 || initialPopulation <= 0) {
      setError('All input values must be positive numbers.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }

    if (deathRate === 0) {
      setError('Death rate cannot be zero for reproductive rate calculation.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    // Net Reproductive Rate (R0) = Birth Rate / Death Rate
    const r0 = birthRate / deathRate;
    setReproductiveRate(parseFloat(r0.toFixed(3)));

    // Net Growth Rate = Birth Rate - Death Rate
    const growthRate = birthRate - deathRate;
    setNetGrowthRate(parseFloat(growthRate.toFixed(3)));

    // Generation Time (approximation) = 1 / Birth Rate
    const genTime = 1 / birthRate;
    setGenerationTime(parseFloat(genTime.toFixed(2)));

    setIsCalculated(true);
    setIsChartLoading(true);

    // Calculate chart data asynchronously
    setTimeout(() => {
      const data = [];
      for (let t = 0; t <= timePeriods; t++) {
        const population = initialPopulation * Math.pow(1 + growthRate, t);
        const births = population * birthRate;
        const deaths = population * deathRate;
        data.push({ 
          time: t, 
          population: parseFloat(population.toFixed(0)),
          births: parseFloat(births.toFixed(0)),
          deaths: parseFloat(deaths.toFixed(0))
        });
      }
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setBirthRate(0.05);
    setDeathRate(0.02);
    setTimePeriods(20);
    setInitialPopulation(1000);
    setReproductiveRate(null);
    setNetGrowthRate(null);
    setGenerationTime(null);
    setIsCalculated(false);
    setError('');
    setChartData([]);
    setIsChartLoading(false);
  };

  const getReproductiveRateInterpretation = (r0: number) => {
    if (r0 < 1) return 'Declining Population';
    if (r0 === 1) return 'Stable Population';
    if (r0 < 2) return 'Slow Growth';
    if (r0 < 5) return 'Moderate Growth';
    if (r0 < 10) return 'Rapid Growth';
    return 'Explosive Growth';
  };

  const getReproductiveRateColor = (r0: number) => {
    if (r0 < 1) return 'text-error';
    if (r0 === 1) return 'text-warning';
    if (r0 < 2) return 'text-info';
    if (r0 < 5) return 'text-success';
    return 'text-primary';
  };

  const reproductiveRateInterpretation = reproductiveRate ? getReproductiveRateInterpretation(reproductiveRate) : '';
  const reproductiveRateColor = reproductiveRate ? getReproductiveRateColor(reproductiveRate) : '';

  const finalPopulation = isCalculated && chartData.length > 0 ? chartData[chartData.length - 1].population : 0;
  const totalGrowth = isCalculated ? ((finalPopulation - initialPopulation) / initialPopulation * 100) : 0;

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Reproductive Rate Inputs</h2>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Birth Rate (b)</span>
              </label>
              <input 
                type="number" 
                value={birthRate} 
                onChange={(e) => setBirthRate(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 0.05" 
                step="0.001" 
                min="0"
              />
              <label className="label">
                <span className="label-text-alt text-base-content/60">Births per individual per time period</span>
              </label>
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Death Rate (d)</span>
              </label>
              <input 
                type="number" 
                value={deathRate} 
                onChange={(e) => setDeathRate(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 0.02" 
                step="0.001" 
                min="0"
              />
              <label className="label">
                <span className="label-text-alt text-base-content/60">Deaths per individual per time period</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Initial Population</span>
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
                <span className="label-text-alt text-base-content/60">Starting population size</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Time Periods</span>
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
                <span className="label-text-alt text-base-content/60">Number of time periods to project</span>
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
                        <p>The Reproductive Rate Calculator determines the net reproductive rate (R₀) and population dynamics based on birth and death rates.</p>
                        <p>R₀ indicates whether a population is growing (R₀ &gt; 1), stable (R₀ = 1), or declining (R₀ &lt; 1).</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">R₀ = Birth Rate ÷ Death Rate</p>
                        <p className="text-xs text-base-content/60">Where R₀ is the net reproductive rate, indicating population growth potential.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Net Growth Rate = Birth Rate - Death Rate</p>
                        <p className="text-xs text-base-content/60">The per-capita growth rate of the population.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateReproductiveRate} className="btn btn-primary w-full btn-lg">
                 Calculate Reproductive Rate
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to calculate reproductive rate</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Reproductive Rate Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Net Reproductive Rate (R₀):</span>
                    <span className="font-bold text-primary">{reproductiveRate?.toFixed(3)}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Population Status:</span>
                    <span className={`font-bold ${reproductiveRateColor}`}>{reproductiveRateInterpretation}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Net Growth Rate:</span>
                    <span className="font-bold text-success">{(netGrowthRate! * 100).toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Generation Time:</span>
                    <span className="font-bold text-info">{generationTime} time periods</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Final Population:</span>
                    <span className="font-bold text-warning">{finalPopulation.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Growth:</span>
                    <span className="font-bold text-accent">+{totalGrowth.toFixed(1)}%</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Population Dynamics Over Time</h3>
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
                        label={{ value: "Time Periods", position: "insideBottom", offset: 0 }} 
                      />
                      <YAxis 
                        label={{ value: "Count", angle: -90, position: "insideLeft" }} 
                      />
                      <Tooltip 
                        formatter={(value, name) => [
                          typeof value === 'number' ? value.toLocaleString() : value,
                          name === 'population' ? 'Population' : 
                          name === 'births' ? 'Births' : 'Deaths'
                        ]}
                        labelFormatter={(label) => `Period ${label}`}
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
                      <Line 
                        type="monotone" 
                        dataKey="births" 
                        stroke="#3b82f6" 
                        activeDot={{ r: 6 }}
                        strokeWidth={2}
                        name="Births"
                      />
                      <Line 
                        type="monotone" 
                        dataKey="deaths" 
                        stroke="#ef4444" 
                        activeDot={{ r: 6 }}
                        strokeWidth={2}
                        name="Deaths"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                  ) : (
                    <div className="flex items-center justify-center h-full text-base-content/60">
                      Click "Calculate Reproductive Rate" to generate chart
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