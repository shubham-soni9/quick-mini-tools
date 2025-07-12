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

export default function EcosystemRestorationCalculator() {
  const [areaRestored, setAreaRestored] = useState<number>(100); // hectares
  const [restorationSuccessRate, setRestorationSuccessRate] = useState<number>(0.7); // 0-1
  const [ecosystemServicesValue, setEcosystemServicesValue] = useState<number>(1000); // $/hectare/year
  const [years, setYears] = useState<number>(10);
  const [totalEcosystemServicesValue, setTotalEcosystemServicesValue] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);

  const calculateRestoration = () => {
    if (areaRestored <= 0 || restorationSuccessRate < 0 || restorationSuccessRate > 1 || ecosystemServicesValue < 0 || years <= 0) {
      setError('Area restored and years must be positive. Success rate between 0 and 1. Ecosystem services value non-negative.');
      setIsCalculated(false);
      return;
    }
    setError('');

    // Total Ecosystem Services Value = Area Restored * Restoration Success Rate * Ecosystem Services Value * Years
    const calculatedTotalValue = areaRestored * restorationSuccessRate * ecosystemServicesValue * years;
    setTotalEcosystemServicesValue(parseFloat(calculatedTotalValue.toFixed(2)));
    setIsCalculated(true);
  };

  const clearAll = () => {
    setAreaRestored(100);
    setRestorationSuccessRate(0.7);
    setEcosystemServicesValue(1000);
    setYears(10);
    setTotalEcosystemServicesValue(0);
    setIsCalculated(false);
    setError('');
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    const data = [];
    for (let i = 0; i <= years; i++) {
      const cumulativeValue = areaRestored * restorationSuccessRate * ecosystemServicesValue * i;
      data.push({ year: i, cumulativeValue: parseFloat(cumulativeValue.toFixed(2)) });
    }
    return data;
  }, [isCalculated, areaRestored, restorationSuccessRate, ecosystemServicesValue, years]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Ecosystem Restoration Inputs</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Area Restored (hectares)</span></label>
              <input type="number" value={areaRestored} onChange={(e) => setAreaRestored(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 100" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Restoration Success Rate (0-1)</span></label>
              <input type="number" value={restorationSuccessRate} onChange={(e) => setRestorationSuccessRate(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.7" step="0.01" min="0" max="1" />
              <label className="label">
                <span className="label-text-alt">e.g., 0.7 for 70% success.</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Annual Ecosystem Services Value ($/hectare/year)</span></label>
              <input type="number" value={ecosystemServicesValue} onChange={(e) => setEcosystemServicesValue(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1000" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Duration of Benefits (years)</span></label>
              <input type="number" value={years} onChange={(e) => setYears(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" />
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
                        <p>The Ecosystem Restoration Calculator estimates the total value of ecosystem services generated from a restored area over a specified period, considering the restoration success rate.</p>
                        <p>Ecosystem restoration is the process of assisting the recovery of an ecosystem that has been degraded, damaged, or destroyed, aiming to restore its health, integrity, and sustainability.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Total Ecosystem Services Value = Area Restored * Restoration Success Rate * Annual Ecosystem Services Value * Years</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateRestoration} className="btn btn-primary w-full btn-lg">
                 Calculate Restoration Benefits
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to estimate restoration benefits</p>}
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
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="year" label={{ value: "Year", position: "insideBottom", offset: 0 }} />
                      <YAxis label={{ value: "Cumulative Value ($)", angle: -90, position: "insideLeft" }} />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="cumulativeValue" stroke="hsl(var(--p))" activeDot={{ r: 8 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}