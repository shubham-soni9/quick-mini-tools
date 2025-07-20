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

export default function BiodiversityLossCalculator() {
  const [habitatLossPercentage, setHabitatLossPercentage] = useState<number>(50);
  const [zValue, setZValue] = useState<number>(0.25);
  const [speciesLossPercentage, setSpeciesLossPercentage] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);
  const [chartData, setChartData] = useState<Array<{habitatLoss: number, speciesLoss: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  const calculateBiodiversityLoss = async () => {
    if (habitatLossPercentage < 0 || habitatLossPercentage > 100) {
      setError('Habitat loss percentage must be between 0 and 100.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    if (zValue <= 0) {
      setError('Z-value must be a positive number.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    // Species-Area Relationship: S = cA^z
    // If A_remaining = A_original * (1 - habitatLoss/100)
    // S_remaining / S_original = (A_remaining / A_original)^z
    // S_remaining / S_original = (1 - habitatLoss/100)^z
    // Species Loss = 1 - (S_remaining / S_original)

    const remainingHabitatFraction = 1 - (habitatLossPercentage / 100);
    const speciesRemainingFraction = Math.pow(remainingHabitatFraction, zValue);
    const calculatedSpeciesLoss = (1 - speciesRemainingFraction) * 100;

    setSpeciesLossPercentage(parseFloat(calculatedSpeciesLoss.toFixed(2)));
    setIsCalculated(true);
    setIsChartLoading(true);

    setTimeout(() => {
      const data = [];
      for (let i = 0; i <= 100; i += 5) {
        const remainingHabitatFraction = 1 - (i / 100);
        const speciesRemainingFraction = Math.pow(remainingHabitatFraction, zValue);
        const simulatedSpeciesLoss = (1 - speciesRemainingFraction) * 100;
        data.push({ habitatLoss: i, speciesLoss: parseFloat(simulatedSpeciesLoss.toFixed(2)) });
      }
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setHabitatLossPercentage(50);
    setZValue(0.25);
    setSpeciesLossPercentage(0);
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
            <h2 className="card-title">Biodiversity Loss Inputs</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Habitat Loss Percentage (%)</span></label>
              <input type="number" value={habitatLossPercentage} onChange={(e) => setHabitatLossPercentage(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 50" min="0" max="100" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Z-value (Species-Area Relationship Exponent)</span></label>
              <input type="number" value={zValue} onChange={(e) => setZValue(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.25" step="0.01" />
              <label className="label">
                <span className="label-text-alt">Typical values range from 0.1 to 0.4.</span>
              </label>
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
                        <p>The Biodiversity Loss Calculator estimates the percentage of species lost due to habitat destruction, based on the widely used Species-Area Relationship (SAR).</p>
                        <p>The Species-Area Relationship describes how the number of species found in an area increases with the size of the area. It is often used to predict species extinctions due to habitat loss.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Species Remaining Fraction = (Remaining Habitat Fraction)^z</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Species Loss Percentage = (1 - Species Remaining Fraction) * 100</p>
                        <p className="text-xs text-base-content/60">Where 'z' is the species-area exponent, typically ranging from 0.1 to 0.4.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateBiodiversityLoss} className="btn btn-primary w-full btn-lg">
                 Calculate Biodiversity Loss
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to estimate biodiversity loss</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Estimated Species Loss</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Percentage of Species Lost:</span>
                    <span className="font-bold text-primary">{speciesLossPercentage}%</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Species Loss vs. Habitat Loss</h3>
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : chartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="habitatLoss" label={{ value: "Habitat Loss (%)", position: "insideBottom", offset: 0 }} />
                        <YAxis label={{ value: "Species Loss (%)", angle: -90, position: "insideLeft" }} />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="speciesLoss" stroke="#10b981" activeDot={{ r: 8 }} />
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