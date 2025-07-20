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

export default function CarbonSequestrationCalculator() {
  const [area, setArea] = useState<number>(10);
  const [sequestrationRate, setSequestrationRate] = useState<number>(5);
  const [duration, setDuration] = useState<number>(10);
  const [totalCarbonSequestered, setTotalCarbonSequestered] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);
  const [chartData, setChartData] = useState<Array<{year: number, cumulativeCarbon: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  const calculateCarbonSequestration = async () => {
    if (area <= 0 || sequestrationRate <= 0 || duration <= 0) {
      setError('All input values must be positive numbers.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    // Total Carbon Sequestered = Area * Sequestration Rate * Duration
    const calculatedCarbonSequestered = area * sequestrationRate * duration;
    setTotalCarbonSequestered(parseFloat(calculatedCarbonSequestered.toFixed(2)));
    setIsCalculated(true);
    setIsChartLoading(true);

    setTimeout(() => {
      const data = [];
      for (let i = 1; i <= duration; i += 1) {
        const cumulativeSequestration = area * sequestrationRate * i;
        data.push({ year: i, cumulativeCarbon: parseFloat(cumulativeSequestration.toFixed(2)) });
      }
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setArea(10);
    setSequestrationRate(5);
    setDuration(10);
    setTotalCarbonSequestered(0);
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
            <h2 className="card-title">Carbon Sequestration Inputs</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Area (e.g., hectares)</span></label>
              <input type="number" value={area} onChange={(e) => setArea(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Sequestration Rate (e.g., tonnes CO2/hectare/year)</span></label>
              <input type="number" value={sequestrationRate} onChange={(e) => setSequestrationRate(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Duration (years)</span></label>
              <input type="number" value={duration} onChange={(e) => setDuration(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" />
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
                        <p>The Carbon Sequestration Calculator estimates the total amount of carbon dioxide (CO2) that can be removed from the atmosphere and stored in a given area over a specified duration.</p>
                        <p>Carbon sequestration is the process of capturing and storing atmospheric carbon dioxide. It is a key strategy for mitigating climate change.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Total Carbon Sequestered = Area * Sequestration Rate * Duration</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateCarbonSequestration} className="btn btn-primary w-full btn-lg">
                 Calculate Sequestration
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to estimate carbon sequestration</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Estimated Carbon Sequestration</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total CO2 Sequestered:</span>
                    <span className="font-bold text-primary">{totalCarbonSequestered} tonnes CO2</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Cumulative Carbon Sequestration Over Time</h3>
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : chartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="year" label={{ value: "Year", position: "insideBottom", offset: 0 }} />
                        <YAxis label={{ value: "Cumulative CO2 Sequestered (tonnes)", angle: -90, position: "insideLeft" }} />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="cumulativeCarbon" stroke="#10b981" activeDot={{ r: 8 }} />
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