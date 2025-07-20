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

export default function MitigationPotentialCalculator() {
  const [area, setArea] = useState<number>(100); // hectares
  const [carbonSequestrationRate, setCarbonSequestrationRate] = useState<number>(5); // tonnes CO2e/hectare/year
  const [avoidedEmissionsRate, setAvoidedEmissionsRate] = useState<number>(2); // tonnes CO2e/hectare/year
  const [years, setYears] = useState<number>(30);
  const [totalMitigationPotential, setTotalMitigationPotential] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);
  const [chartData, setChartData] = useState<Array<{year: number, cumulativePotential: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  const calculateMitigationPotential = async () => {
    if (area <= 0 || carbonSequestrationRate < 0 || avoidedEmissionsRate < 0 || years <= 0) {
      setError('Area and years must be positive. Sequestration and avoided emissions rates must be non-negative.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    // Total Mitigation Potential = Area * (Carbon Sequestration Rate + Avoided Emissions Rate) * Years
    const calculatedTotalPotential = area * (carbonSequestrationRate + avoidedEmissionsRate) * years;
    setTotalMitigationPotential(parseFloat(calculatedTotalPotential.toFixed(2)));
    setIsCalculated(true);
    setIsChartLoading(true);
    setTimeout(() => {
      const data = [];
      for (let i = 0; i <= years; i++) {
        const cumulativePotential = area * (carbonSequestrationRate + avoidedEmissionsRate) * i;
        data.push({ year: i, cumulativePotential: parseFloat(cumulativePotential.toFixed(2)) });
      }
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setArea(100);
    setCarbonSequestrationRate(5);
    setAvoidedEmissionsRate(2);
    setYears(30);
    setTotalMitigationPotential(0);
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
            <h2 className="card-title">Mitigation Potential Inputs</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Area (hectares)</span></label>
              <input type="number" value={area} onChange={(e) => setArea(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 100" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Carbon Sequestration Rate (tonnes CO₂e/hectare/year)</span></label>
              <input type="number" value={carbonSequestrationRate} onChange={(e) => setCarbonSequestrationRate(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Avoided Emissions Rate (tonnes CO₂e/hectare/year)</span></label>
              <input type="number" value={avoidedEmissionsRate} onChange={(e) => setAvoidedEmissionsRate(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 2" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Duration of Mitigation (years)</span></label>
              <input type="number" value={years} onChange={(e) => setYears(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 30" />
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
                        <p>The Mitigation Potential Calculator estimates the total climate change mitigation potential of a project or land management practice, considering both carbon sequestration and avoided emissions over a specified duration.</p>
                        <p>Climate change mitigation refers to actions taken to reduce or prevent the emission of greenhouse gases (GHGs) into the atmosphere, or to enhance their removal from the atmosphere.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Total Mitigation Potential = Area * (Carbon Sequestration Rate + Avoided Emissions Rate) * Years</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateMitigationPotential} className="btn btn-primary w-full btn-lg">
                 Calculate Mitigation Potential
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to estimate mitigation potential</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Estimated Total Mitigation Potential</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Mitigation Potential:</span>
                    <span className="font-bold text-primary">{totalMitigationPotential} tonnes CO₂e</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Cumulative Mitigation Potential Over Time</h3>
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
                        <YAxis label={{ value: "Cumulative Mitigation (tonnes CO₂e)", angle: -90, position: "insideLeft" }} />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="cumulativePotential" stroke="#10b981" activeDot={{ r: 8 }} />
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