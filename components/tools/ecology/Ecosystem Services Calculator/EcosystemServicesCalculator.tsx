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

export default function EcosystemServicesCalculator() {
  const [ecosystemArea, setEcosystemArea] = useState<number>(100); // hectares
  const [annualValuePerHectare, setAnnualValuePerHectare] = useState<number>(500); // $/hectare/year
  const [durationYears, setDurationYears] = useState<number>(20);
  const [totalEcosystemServicesValue, setTotalEcosystemServicesValue] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);

  const calculateEcosystemServices = async () => {
    if (ecosystemArea <= 0 || annualValuePerHectare < 0 || durationYears <= 0) {
      setError('Ecosystem area and duration must be positive. Annual value must be non-negative.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    // Total Ecosystem Services Value = Ecosystem Area * Annual Value Per Hectare * Duration Years
    const calculatedTotalValue = ecosystemArea * annualValuePerHectare * durationYears;
    setTotalEcosystemServicesValue(parseFloat(calculatedTotalValue.toFixed(2)));
    setIsCalculated(true);
    setIsChartLoading(true);

    // Calculate chart data asynchronously to prevent UI blocking
    setTimeout(() => {
      const data = [];
      for (let i = 0; i <= durationYears; i++) {
        const cumulativeValue = ecosystemArea * annualValuePerHectare * i;
        data.push({ year: i, cumulativeValue: parseFloat(cumulativeValue.toFixed(2)) });
      }
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setEcosystemArea(100);
    setAnnualValuePerHectare(500);
    setDurationYears(20);
    setTotalEcosystemServicesValue(0);
    setIsCalculated(false);
    setError('');
    setChartData([]);
    setIsChartLoading(false);
  };

  const [chartData, setChartData] = useState<Array<{year: number, cumulativeValue: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Ecosystem Services Inputs</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Ecosystem Area (hectares)</span></label>
              <input type="number" value={ecosystemArea} onChange={(e) => setEcosystemArea(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 100" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Estimated Annual Value Per Hectare ($/hectare/year)</span></label>
              <input type="number" value={annualValuePerHectare} onChange={(e) => setAnnualValuePerHectare(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 500" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Duration of Valuation (years)</span></label>
              <input type="number" value={durationYears} onChange={(e) => setDurationYears(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 20" />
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
                        <p>The Ecosystem Services Calculator estimates the total economic value of services provided by a specific ecosystem over a given period, based on its area and estimated annual value per unit area.</p>
                        <p>Ecosystem services are the many and varied benefits that humans freely gain from the natural environment and from properly-functioning ecosystems, such as clean air and water, pollination, and climate regulation.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Total Ecosystem Services Value = Ecosystem Area * Annual Value Per Hectare * Duration Years</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateEcosystemServices} className="btn btn-primary w-full btn-lg">
                 Calculate Ecosystem Services Value
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to estimate ecosystem services</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Estimated Total Ecosystem Services Value</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Value:</span>
                    <span className="font-bold text-primary">${totalEcosystemServicesValue}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Cumulative Ecosystem Services Value Over Time</h3>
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
                        <YAxis label={{ value: "Cumulative Value ($)", angle: -90, position: "insideLeft" }} />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="cumulativeValue" stroke="#10b981" activeDot={{ r: 8 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex items-center justify-center h-full text-base-content/60">
                      Click "Calculate Ecosystem Services Value" to generate chart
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