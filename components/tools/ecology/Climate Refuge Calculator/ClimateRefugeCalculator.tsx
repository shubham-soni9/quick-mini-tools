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

export default function ClimateRefugeCalculator() {
  const [temperatureStability, setTemperatureStability] = useState<number>(5);
  const [precipitationStability, setPrecipitationStability] = useState<number>(5);
  const [habitatConnectivity, setHabitatConnectivity] = useState<number>(5);
  const [refugeSuitabilityScore, setRefugeSuitabilityScore] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);
  const [chartData, setChartData] = useState<Array<{tempStability: number, suitabilityScore: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  const calculateRefugeSuitability = async () => {
    if (temperatureStability < 1 || temperatureStability > 10 || precipitationStability < 1 || precipitationStability > 10 || habitatConnectivity < 1 || habitatConnectivity > 10) {
      setError('All stability and connectivity values must be between 1 and 10.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    // Simplified Refuge Suitability Score: (Temp Stability * 0.4) + (Precip Stability * 0.3) + (Habitat Connectivity * 0.3)
    const score = (temperatureStability * 0.4) + (precipitationStability * 0.3) + (habitatConnectivity * 0.3);
    setRefugeSuitabilityScore(parseFloat(score.toFixed(2)));
    setIsCalculated(true);
    setIsChartLoading(true);

    setTimeout(() => {
      const data = [];
      for (let i = 1; i <= 10; i += 1) {
        const simulatedScore = (i * 0.4) + (precipitationStability * 0.3) + (habitatConnectivity * 0.3);
        data.push({ tempStability: i, suitabilityScore: parseFloat(simulatedScore.toFixed(2)) });
      }
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setTemperatureStability(5);
    setPrecipitationStability(5);
    setHabitatConnectivity(5);
    setRefugeSuitabilityScore(0);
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
            <h2 className="card-title">Climate Refuge Inputs (1-10 Scale)</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Temperature Stability (1=Low, 10=High)</span></label>
              <input type="number" value={temperatureStability} onChange={(e) => setTemperatureStability(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5" min="1" max="10" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Precipitation Stability (1=Low, 10=High)</span></label>
              <input type="number" value={precipitationStability} onChange={(e) => setPrecipitationStability(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5" min="1" max="10" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Habitat Connectivity (1=Low, 10=High)</span></label>
              <input type="number" value={habitatConnectivity} onChange={(e) => setHabitatConnectivity(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5" min="1" max="10" />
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
                        <p>The Climate Refuge Calculator helps assess the suitability of a given area as a climate refuge for species. It considers factors like temperature stability, precipitation stability, and habitat connectivity.</p>
                        <p>Climate refugia are areas that are relatively buffered from climate change impacts, providing stable conditions where species can persist and potentially serve as sources for recolonization.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Refuge Suitability Score = (Temperature Stability * 0.4) + (Precipitation Stability * 0.3) + (Habitat Connectivity * 0.3)</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateRefugeSuitability} className="btn btn-primary w-full btn-lg">
                 Calculate Refuge Suitability
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to estimate climate refuge suitability</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Estimated Refuge Suitability</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Refuge Suitability Score:</span>
                    <span className="font-bold text-primary">{refugeSuitabilityScore}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Refuge Suitability vs. Temperature Stability</h3>
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : chartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="tempStability" label={{ value: "Temperature Stability (1-10)", position: "insideBottom", offset: 0 }} />
                        <YAxis label={{ value: "Suitability Score", angle: -90, position: "insideLeft" }} />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="suitabilityScore" stroke="#10b981" activeDot={{ r: 8 }} />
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