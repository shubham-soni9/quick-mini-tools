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

export default function EcosystemMetabolismCalculator() {
  const [grossPrimaryProduction, setGrossPrimaryProduction] = useState<number>(1000); // g C/m²/year
  const [ecosystemRespiration, setEcosystemRespiration] = useState<number>(800); // g C/m²/year
  const [netEcosystemProduction, setNetEcosystemProduction] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);

  const calculateMetabolism = async () => {
    if (grossPrimaryProduction < 0 || ecosystemRespiration < 0) {
      setError('GPP and Respiration must be non-negative numbers.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    // Net Ecosystem Production (NEP) = Gross Primary Production (GPP) - Ecosystem Respiration (R)
    const calculatedNEP = grossPrimaryProduction - ecosystemRespiration;
    setNetEcosystemProduction(parseFloat(calculatedNEP.toFixed(2)));
    setIsCalculated(true);
    setIsChartLoading(true);

    // Calculate chart data asynchronously to prevent UI blocking
    setTimeout(() => {
      const data = [];
      for (let i = 500; i <= 1500; i += 100) {
        const simulatedNEP = i - ecosystemRespiration;
        data.push({ gpp: i, nep: parseFloat(simulatedNEP.toFixed(2)) });
      }
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setGrossPrimaryProduction(1000);
    setEcosystemRespiration(800);
    setNetEcosystemProduction(0);
    setIsCalculated(false);
    setError('');
    setChartData([]);
    setIsChartLoading(false);
  };

  const [chartData, setChartData] = useState<Array<{gpp: number, nep: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Ecosystem Metabolism Inputs</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Gross Primary Production (g C/m²/year)</span></label>
              <input type="number" value={grossPrimaryProduction} onChange={(e) => setGrossPrimaryProduction(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1000" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Ecosystem Respiration (g C/m²/year)</span></label>
              <input type="number" value={ecosystemRespiration} onChange={(e) => setEcosystemRespiration(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 800" />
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
                        <p>The Ecosystem Metabolism Calculator estimates Net Ecosystem Production (NEP) based on Gross Primary Production (GPP) and Ecosystem Respiration (R).</p>
                        <p>Ecosystem metabolism refers to the balance between the production of organic matter through photosynthesis (GPP) and its consumption through respiration (R) within an ecosystem. It determines whether an ecosystem is a net source or sink of carbon.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Net Ecosystem Production (NEP) = Gross Primary Production (GPP) - Ecosystem Respiration (R)</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateMetabolism} className="btn btn-primary w-full btn-lg">
                 Calculate Metabolism
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to estimate ecosystem metabolism</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Estimated Net Ecosystem Production</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Net Ecosystem Production (NEP):</span>
                    <span className="font-bold text-primary">{netEcosystemProduction} g C/m²/year</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Net Ecosystem Production vs. Gross Primary Production</h3>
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
                        <XAxis dataKey="gpp" label={{ value: "Gross Primary Production (g C/m²/year)", position: "insideBottom", offset: 0 }} />
                        <YAxis label={{ value: "Net Ecosystem Production (g C/m²/year)", angle: -90, position: "insideLeft" }} />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="nep" stroke="#10b981" activeDot={{ r: 8 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex items-center justify-center h-full text-base-content/60">
                      Click "Calculate Metabolism" to generate chart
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