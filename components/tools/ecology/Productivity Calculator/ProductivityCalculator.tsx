"use client";

import { useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

interface ProductivityResults {
  netPrimaryProductivity: number;
  grossPrimaryProductivity: number;
  respirationRate: number;
  efficiencyRatio: number;
  carbonSequestration: number;
  biomassAccumulation: number;
}

const ProductivityCalculator: React.FC = () => {
  const [grossProductivity, setGrossProductivity] = useState<number>(1000);
  const [respiration, setRespiration] = useState<number>(600);
  const [isCalculated, setIsCalculated] = useState<boolean>(false);
  const [results, setResults] = useState<ProductivityResults | null>(null);
  const [error, setError] = useState<string>('');
  const [isChartLoading, setIsChartLoading] = useState<boolean>(false);
  const [productivityData, setProductivityData] = useState<Array<{metric: string, value: number, unit: string}>>([]);

  const calculateProductivity = async () => {
    if (grossProductivity < 0 || respiration < 0) {
      setError('All input values must be positive numbers.');
      setIsCalculated(false);
      return;
    }

    if (respiration > grossProductivity) {
      setError('Respiration cannot exceed Gross Primary Productivity.');
      setIsCalculated(false);
      return;
    }
    setError('');

    // Net Primary Productivity = GPP - Respiration
    const netPrimaryProductivity = grossProductivity - respiration;
    setResults({
      netPrimaryProductivity: netPrimaryProductivity,
      grossPrimaryProductivity: grossProductivity,
      respirationRate: respiration,
      efficiencyRatio: (netPrimaryProductivity / grossProductivity) * 100,
      carbonSequestration: netPrimaryProductivity, // Simplified for now
      biomassAccumulation: 0 // No biomass accumulation in this simplified model
    });

    setIsCalculated(true);
    setIsChartLoading(true);

    // Generate chart data asynchronously
    setTimeout(() => {
      const data = [];
      for (let t = 0; t <= 12; t++) {
        const monthlyGpp = grossProductivity / 12;
        const monthlyRespiration = respiration / 12;
        const monthlyNpp = monthlyGpp - monthlyRespiration;
        const accumulatedBiomass = 0 + (monthlyNpp * t); // Simplified biomass accumulation
        
        data.push({ 
          month: t,
          gpp: parseFloat(monthlyGpp.toFixed(2)),
          respiration: parseFloat(monthlyRespiration.toFixed(2)),
          npp: parseFloat(monthlyNpp.toFixed(2)),
          biomass: parseFloat(accumulatedBiomass.toFixed(2))
        });
      }
      setProductivityData(data.map(item => ({
        metric: `Month ${item.month}`,
        value: item.npp,
        unit: 'gC/m²'
      })));
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setGrossProductivity(1000);
    setRespiration(600);
    setIsCalculated(false);
    setResults(null);
    setError('');
    setIsChartLoading(false);
  };

  const getProductivityLevel = (nppValue: number) => {
    if (nppValue > 1000) return 'Very High';
    if (nppValue > 500) return 'High';
    if (nppValue > 100) return 'Moderate';
    if (nppValue > 50) return 'Low';
    return 'Very Low';
  };

  const getProductivityColor = (nppValue: number) => {
    if (nppValue > 1000) return 'text-success';
    if (nppValue > 500) return 'text-info';
    if (nppValue > 100) return 'text-warning';
    if (nppValue > 50) return 'text-error';
    return 'text-base-content';
  };

  const productivityLevel = results?.netPrimaryProductivity ? getProductivityLevel(results.netPrimaryProductivity) : '';
  const productivityColor = results?.netPrimaryProductivity ? getProductivityColor(results.netPrimaryProductivity) : '';

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Productivity Inputs</h2>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Gross Primary Productivity (GPP)</span>
              </label>
              <input 
                type="number" 
                value={grossProductivity} 
                onChange={(e) => setGrossProductivity(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 1000" 
                step="0.1" 
                min="0"
              />
              <label className="label">
                <span className="label-text-alt text-base-content/60">Total carbon fixed by photosynthesis (gC/m²/year)</span>
              </label>
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Ecosystem Respiration (R)</span>
              </label>
              <input 
                type="number" 
                value={respiration} 
                onChange={(e) => setRespiration(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 600" 
                step="0.1" 
                min="0"
              />
              <label className="label">
                <span className="label-text-alt text-base-content/60">Carbon lost through respiration (gC/m²/year)</span>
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
                <button onClick={() => {}} className="btn btn-ghost btn-sm justify-start px-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: 'rotate(0deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                    About this tool
                </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateProductivity} className="btn btn-primary w-full btn-lg">
                Calculate Productivity
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter productivity data to calculate ecosystem metrics</p>}
            </div>
          </div>

          {isCalculated && results && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Productivity Results</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Net Primary Productivity (NPP):</span>
                    <span className="font-bold text-primary">{results.netPrimaryProductivity.toFixed(2)} gC/m²/year</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">NPP Efficiency:</span>
                    <span className="font-bold text-success">{results.efficiencyRatio.toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Productivity Level:</span>
                    <span className={`font-bold ${productivityColor}`}>{productivityLevel}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Carbon Sequestration:</span>
                    <span className="font-bold text-info">{results.carbonSequestration.toFixed(2)} gC/m²/year</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Productivity Over Time</h3>
                {isChartLoading ? (
                  <div className="flex justify-center items-center h-64">
                    <span className="loading loading-spinner loading-lg text-primary"></span>
                    <span className="ml-2 text-base-content/70">Generating chart...</span>
                  </div>
                ) : productivityData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={productivityData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis 
                        dataKey="metric" 
                        label={{ value: "Time Period", position: "insideBottom", offset: 0 }} 
                      />
                      <YAxis 
                        label={{ value: "NPP (gC/m²)", angle: -90, position: "insideLeft" }} 
                      />
                      <Tooltip />
                      <Legend />
                      <Line 
                        type="monotone" 
                        dataKey="value" 
                        stroke="#10b981" 
                        activeDot={{ r: 8 }} 
                        name="Net Primary Productivity"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex items-center justify-center h-full text-base-content/60">
                    Click "Calculate Productivity" to generate chart
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductivityCalculator;