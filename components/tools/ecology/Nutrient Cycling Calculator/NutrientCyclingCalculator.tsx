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

export default function NutrientCyclingCalculator() {
  const [nutrientInput, setNutrientInput] = useState<number>(100); // kg/year
  const [nutrientOutput, setNutrientOutput] = useState<number>(50); // kg/year
  const [internalCyclingRate, setInternalCyclingRate] = useState<number>(200); // kg/year
  const [netNutrientUptake, setNetNutrientUptake] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);

  const calculateNutrientCycling = async () => {
    if (nutrientInput < 0 || nutrientOutput < 0 || internalCyclingRate < 0) {
      setError('All input values must be non-negative.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    // Net Nutrient Uptake = Nutrient Input - Nutrient Output + Internal Cycling Rate
    const calculatedNetUptake = nutrientInput - nutrientOutput + internalCyclingRate;
    setNetNutrientUptake(parseFloat(calculatedNetUptake.toFixed(2)));
    setIsCalculated(true);
    setIsChartLoading(true);

    // Calculate chart data asynchronously to prevent UI blocking
    setTimeout(() => {
      const data = [
        { name: 'Nutrient Input', value: nutrientInput, fill: '#3B82F6' }, // Blue
        { name: 'Nutrient Output', value: nutrientOutput, fill: '#EF4444' }, // Red
        { name: 'Internal Cycling', value: internalCyclingRate, fill: '#10B981' }, // Green
      ];
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setNutrientInput(100);
    setNutrientOutput(50);
    setInternalCyclingRate(200);
    setNetNutrientUptake(0);
    setIsCalculated(false);
    setError('');
    setChartData([]);
    setIsChartLoading(false);
  };

  const [chartData, setChartData] = useState<Array<{name: string, value: number, fill: string}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Nutrient Cycling Inputs (e.g., kg/year)</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Nutrient Input (e.g., from precipitation, fixation)</span></label>
              <input type="number" value={nutrientInput} onChange={(e) => setNutrientInput(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 100" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Nutrient Output (e.g., from leaching, denitrification)</span></label>
              <input type="number" value={nutrientOutput} onChange={(e) => setNutrientOutput(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 50" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Internal Cycling Rate (e.g., from decomposition, uptake)</span></label>
              <input type="number" value={internalCyclingRate} onChange={(e) => setInternalCyclingRate(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 200" />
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
                        <p>The Nutrient Cycling Calculator estimates the net nutrient uptake within an ecosystem based on nutrient inputs, outputs, and the internal cycling rate. It helps illustrate the balance of nutrient flows.</p>
                        <p>Nutrient cycling is the movement and exchange of organic and inorganic matter back into the production of living matter. It is a fundamental ecological process that ensures the continuous availability of essential elements for life.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Net Nutrient Uptake = Nutrient Input - Nutrient Output + Internal Cycling Rate</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateNutrientCycling} className="btn btn-primary w-full btn-lg">
                 Calculate Nutrient Cycling
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to estimate nutrient cycling</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Estimated Net Nutrient Uptake</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Net Nutrient Uptake:</span>
                    <span className="font-bold text-primary">{netNutrientUptake} kg/year</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Nutrient Flow Breakdown</h3>
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                      <span className="ml-2 text-base-content/70">Generating chart...</span>
                    </div>
                  ) : chartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" label={{ value: "Nutrient Mass (kg/year)", position: "insideBottom", offset: 0 }} />
                        <YAxis type="category" dataKey="name" width={100} />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="value">
                          {chartData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.fill} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex items-center justify-center h-full text-base-content/60">
                      Click "Calculate Nutrient Cycling" to generate chart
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