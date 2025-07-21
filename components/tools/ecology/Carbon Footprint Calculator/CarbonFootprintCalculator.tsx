"use client";

import { useState, useMemo } from 'react';
import {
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

// Emission factors (example values, can be refined)
const EMISSION_FACTORS = {
  electricity: 0.85, // kg CO2e per kWh
  naturalGas: 5.3,   // kg CO2e per therm
  gasoline: 8.887,   // kg CO2e per gallon
  waste: 0.25,       // kg CO2e per kg of waste
};

export default function CarbonFootprintCalculator() {
  // --- State Management ---
  const [inputs, setInputs] = useState({
    electricity: 1100, // kWh/month
    naturalGas: 50,    // therms/month
    gasoline: 40,      // gallons/month
    waste: 15,         // kg/week
  });
  const [results, setResults] = useState({
    total: 0,
    breakdown: {
      electricity: 0,
      naturalGas: 0,
      transportation: 0,
      waste: 0,
    }
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setInputs(prev => ({ ...prev, [name]: Number(value) }));
  };

  // --- Calculation Logic ---
  const calculateCarbonFootprint = async () => {
    const { electricity, naturalGas, gasoline, waste } = inputs;

    if (electricity < 0 || naturalGas < 0 || gasoline < 0 || waste < 0) {
      setError('All input values must be non-negative.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    const electricityFootprint = electricity * EMISSION_FACTORS.electricity * 12; // Annual
    const naturalGasFootprint = naturalGas * EMISSION_FACTORS.naturalGas * 12; // Annual
    const transportationFootprint = gasoline * EMISSION_FACTORS.gasoline * 12; // Annual
    const wasteFootprint = waste * EMISSION_FACTORS.waste * 52; // Annual

    const totalFootprint = (electricityFootprint + naturalGasFootprint + transportationFootprint + wasteFootprint) / 1000; // in metric tons

    setResults({
      total: parseFloat(totalFootprint.toFixed(2)),
      breakdown: {
        electricity: parseFloat((electricityFootprint / 1000).toFixed(2)),
        naturalGas: parseFloat((naturalGasFootprint / 1000).toFixed(2)),
        transportation: parseFloat((transportationFootprint / 1000).toFixed(2)),
        waste: parseFloat((wasteFootprint / 1000).toFixed(2)),
      }
    });
    setIsCalculated(true);
    setIsChartLoading(true);

    // Calculate chart data asynchronously to prevent UI blocking
    setTimeout(() => {
      const data = [
        { name: 'Electricity', value: parseFloat((electricityFootprint / 1000).toFixed(2)), fill: '#3B82F6' }, // Blue
        { name: 'Natural Gas', value: parseFloat((naturalGasFootprint / 1000).toFixed(2)), fill: '#EF4444' }, // Red
        { name: 'Transportation', value: parseFloat((transportationFootprint / 1000).toFixed(2)), fill: '#10B981' }, // Green
        { name: 'Waste', value: parseFloat((wasteFootprint / 1000).toFixed(2)), fill: '#F59E0B' }, // Amber
      ];
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const [chartData, setChartData] = useState<Array<{name: string, value: number, fill: string}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  const clearAll = () => {
    setInputs({ electricity: 1100, naturalGas: 50, gasoline: 40, waste: 15 });
    setResults({ total: 0, breakdown: { electricity: 0, naturalGas: 0, transportation: 0, waste: 0 } });
    setIsCalculated(false);
    setError('');
    setChartData([]);
    setIsChartLoading(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Your Consumption Data</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Monthly Electricity Usage (kWh)</span></label>
              <input type="number" name="electricity" value={inputs.electricity} onChange={handleInputChange} className="input input-bordered w-full" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Monthly Natural Gas Usage (therms)</span></label>
              <input type="number" name="naturalGas" value={inputs.naturalGas} onChange={handleInputChange} className="input input-bordered w-full" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Monthly Gasoline Usage (gallons)</span></label>
              <input type="number" name="gasoline" value={inputs.gasoline} onChange={handleInputChange} className="input input-bordered w-full" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Weekly Waste Generated (kg)</span></label>
              <input type="number" name="waste" value={inputs.waste} onChange={handleInputChange} className="input input-bordered w-full" />
            </div>
            
            <div className="flex justify-end">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Clear
                </button>
            </div>

            <div className="py-2">
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start px-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    About this calculator
                </button>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>This tool estimates your annual carbon footprint based on your energy consumption, transportation habits, and waste generation. The calculation uses standard emission factors to convert your usage data into an equivalent amount of carbon dioxide (CO2e).</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Chart */}
        <div className="flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateCarbonFootprint} className="btn btn-primary w-full btn-lg">
                 Calculate Footprint
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
            </div>
          </div>

          {isCalculated && (
            <>
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Your Estimated Annual Footprint</h3>
                  <div className="text-center text-4xl font-bold text-primary py-4">
                    {results.total}
                    <span className="text-xl font-normal ml-2">metric tons of CO2e</span>
                  </div>
                   <p className="text-center text-sm text-base-content/60">This is equivalent to the annual emissions of { (results.total / 4.6).toFixed(1) } passenger vehicles.</p>
                </div>
              </div>

              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base mb-4">Emissions Breakdown</h3>
                  <div className="h-80">
                    {isChartLoading ? (
                      <div className="flex items-center justify-center h-full">
                        <span className="loading loading-spinner loading-lg text-primary"></span>
                        <span className="ml-2 text-base-content/70">Generating chart...</span>
                      </div>
                    ) : chartData.length > 0 ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis type="number">
                             <Label value="Metric Tons of CO2e" position="insideBottom" offset={-5} />
                          </XAxis>
                          <YAxis type="category" dataKey="name" width={100} />
                          <Tooltip formatter={(value: number) => `${value.toFixed(2)} tons`} />
                          <Bar dataKey="value" name="CO2e Emissions">
                              {chartData.map((entry, index) => (
                                  <Cell key={`cell-${index}`} fill={entry.fill} />
                              ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="flex items-center justify-center h-full text-base-content/60">
                        Click "Calculate Footprint" to generate chart
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
