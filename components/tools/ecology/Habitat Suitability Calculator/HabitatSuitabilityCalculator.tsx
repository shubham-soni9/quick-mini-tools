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

export default function HabitatSuitabilityCalculator() {
  const [temperatureSuitability, setTemperatureSuitability] = useState<number>(7); // 1-10
  const [precipitationSuitability, setPrecipitationSuitability] = useState<number>(7); // 1-10
  const [vegetationCoverSuitability, setVegetationCoverSuitability] = useState<number>(7); // 1-10
  const [habitatSuitabilityScore, setHabitatSuitabilityScore] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);

  const calculateSuitability = async () => {
    if (temperatureSuitability < 1 || temperatureSuitability > 10 || precipitationSuitability < 1 || precipitationSuitability > 10 || vegetationCoverSuitability < 1 || vegetationCoverSuitability > 10) {
      setError('All input values must be between 1 and 10.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    // Simplified Habitat Suitability Score: (Temp Suitability * 0.4) + (Precip Suitability * 0.3) + (Vegetation Cover Suitability * 0.3)
    const score = (temperatureSuitability * 0.4) + (precipitationSuitability * 0.3) + (vegetationCoverSuitability * 0.3);
    setHabitatSuitabilityScore(parseFloat(score.toFixed(2)));
    setIsCalculated(true);
    setIsChartLoading(true);

    // Calculate chart data asynchronously to prevent UI blocking
    setTimeout(() => {
      const data = [];
      for (let i = 1; i <= 10; i += 1) {
        const simulatedScore = (i * 0.4) + (precipitationSuitability * 0.3) + (vegetationCoverSuitability * 0.3);
        data.push({ temperature: i, suitability: parseFloat(simulatedScore.toFixed(2)) });
      }
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setTemperatureSuitability(7);
    setPrecipitationSuitability(7);
    setVegetationCoverSuitability(7);
    setHabitatSuitabilityScore(0);
    setIsCalculated(false);
    setError('');
    setChartData([]);
    setIsChartLoading(false);
  };

  const [chartData, setChartData] = useState<Array<{temperature: number, suitability: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Habitat Suitability Inputs (1-10 Scale)</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Temperature Suitability (1=Low, 10=High)</span></label>
              <input type="number" value={temperatureSuitability} onChange={(e) => setTemperatureSuitability(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 7" min="1" max="10" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Precipitation Suitability (1=Low, 10=High)</span></label>
              <input type="number" value={precipitationSuitability} onChange={(e) => setPrecipitationSuitability(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 7" min="1" max="10" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Vegetation Cover Suitability (1=Low, 10=High)</span></label>
              <input type="number" value={vegetationCoverSuitability} onChange={(e) => setVegetationCoverSuitability(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 7" min="1" max="10" />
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
                        <p>The Habitat Suitability Calculator estimates a simplified 'Habitat Suitability Score' for a species based on key environmental factors like temperature, precipitation, and vegetation cover.</p>
                        <p>Habitat suitability refers to the capacity of a given area to support a particular species, based on the presence of essential resources and environmental conditions.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Habitat Suitability Score = (Temperature Suitability * 0.4) + (Precipitation Suitability * 0.3) + (Vegetation Cover Suitability * 0.3)</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateSuitability} className="btn btn-primary w-full btn-lg">
                 Calculate Suitability
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to estimate habitat suitability</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Estimated Habitat Suitability Score</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Habitat Suitability Score:</span>
                    <span className="font-bold text-primary">{habitatSuitabilityScore}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Habitat Suitability vs. Temperature Suitability</h3>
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
                        <XAxis dataKey="temperature" label={{ value: "Temperature Suitability (1-10)", position: "insideBottom", offset: 0 }} />
                        <YAxis label={{ value: "Habitat Suitability Score", angle: -90, position: "insideLeft" }} />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="suitability" stroke="#10b981" activeDot={{ r: 8 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex items-center justify-center h-full text-base-content/60">
                      Click "Calculate Suitability" to generate chart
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