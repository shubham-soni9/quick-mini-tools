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

export default function ClimateStressCalculator() {
  const [temperatureAnomaly, setTemperatureAnomaly] = useState<number>(1.0);
  const [precipitationAnomaly, setPrecipitationAnomaly] = useState<number>(-10);
  const [extremeEventIntensity, setExtremeEventIntensity] = useState<number>(5);
  const [climateStressIndex, setClimateStressIndex] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);
  const [chartData, setChartData] = useState<Array<{tempAnomaly: number, stressIndex: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  const calculateClimateStress = async () => {
    if (extremeEventIntensity < 0) {
      setError('Extreme event intensity must be non-negative.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    // Simplified Climate Stress Index: (Abs(Temp Anomaly) * 3) + (Abs(Precip Anomaly) * 0.5) + (Extreme Event Intensity * 2)
    const stressIndex = (Math.abs(temperatureAnomaly) * 3) + (Math.abs(precipitationAnomaly) * 0.5) + (extremeEventIntensity * 2);
    setClimateStressIndex(parseFloat(stressIndex.toFixed(2)));
    setIsCalculated(true);
    setIsChartLoading(true);
    setTimeout(() => {
      const data = [];
      for (let i = 0; i <= 3; i += 0.5) {
        const simulatedStressIndex = (i * 3) + (Math.abs(precipitationAnomaly) * 0.5) + (extremeEventIntensity * 2);
        data.push({ tempAnomaly: i, stressIndex: parseFloat(simulatedStressIndex.toFixed(2)) });
      }
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setTemperatureAnomaly(1.0);
    setPrecipitationAnomaly(-10);
    setExtremeEventIntensity(5);
    setClimateStressIndex(0);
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
            <h2 className="card-title">Climate Stress Inputs</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Temperature Anomaly (°C from average)</span></label>
              <input type="number" value={temperatureAnomaly} onChange={(e) => setTemperatureAnomaly(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1.0" step="0.1" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Precipitation Anomaly (% from average)</span></label>
              <input type="number" value={precipitationAnomaly} onChange={(e) => setPrecipitationAnomaly(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., -10 (for 10% less), 20 (for 20% more)" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Extreme Event Intensity (1-10, 10=Severe)</span></label>
              <input type="number" value={extremeEventIntensity} onChange={(e) => setExtremeEventIntensity(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5" min="0" max="10" />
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
                        <p>The Climate Stress Calculator estimates a simplified 'Climate Stress Index' for ecosystems and species based on deviations from average temperature and precipitation, and the intensity of extreme weather events.</p>
                        <p>Climate stress refers to the adverse impacts on biological systems due to changes in climatic conditions, often leading to reduced fitness, population declines, or ecosystem degradation.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Climate Stress Index = (Absolute(Temperature Anomaly) * 3) + (Absolute(Precipitation Anomaly) * 0.5) + (Extreme Event Intensity * 2)</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateClimateStress} className="btn btn-primary w-full btn-lg">
                 Calculate Climate Stress
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to estimate climate stress</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Estimated Climate Stress Index</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Climate Stress Index:</span>
                    <span className="font-bold text-primary">{climateStressIndex}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Climate Stress vs. Temperature Anomaly</h3>
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : chartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="tempAnomaly" label={{ value: "Temperature Anomaly (°C)", position: "insideBottom", offset: 0 }} />
                        <YAxis label={{ value: "Climate Stress Index", angle: -90, position: "insideLeft" }} />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="stressIndex" stroke="#10b981" activeDot={{ r: 8 }} />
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