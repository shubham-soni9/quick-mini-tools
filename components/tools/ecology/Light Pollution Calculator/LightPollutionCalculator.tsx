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

export default function LightPollutionCalculator() {
  const [lightIntensity, setLightIntensity] = useState<number>(100); // lux
  const [durationHours, setDurationHours] = useState<number>(6); // hours
  const [distanceFromSource, setDistanceFromSource] = useState<number>(100); // meters
  const [lightPollutionIndex, setLightPollutionIndex] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);

  const calculateLightPollution = async () => {
    if (lightIntensity <= 0 || durationHours <= 0 || distanceFromSource <= 0) {
      setError('All input values must be positive numbers.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    // Simplified Light Pollution Index: (Light Intensity * Duration Hours) / Distance From Source
    const index = (lightIntensity * durationHours) / distanceFromSource;
    setLightPollutionIndex(parseFloat(index.toFixed(2)));
    setIsCalculated(true);
    setIsChartLoading(true);

    // Calculate chart data asynchronously to prevent UI blocking
    setTimeout(() => {
      const data = [];
      for (let i = 10; i <= 500; i += 50) {
        const simulatedIndex = (lightIntensity * durationHours) / i;
        data.push({ distance: i, pollutionIndex: parseFloat(simulatedIndex.toFixed(2)) });
      }
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setLightIntensity(100);
    setDurationHours(6);
    setDistanceFromSource(100);
    setLightPollutionIndex(0);
    setIsCalculated(false);
    setError('');
    setChartData([]);
    setIsChartLoading(false);
  };

  const [chartData, setChartData] = useState<Array<{distance: number, pollutionIndex: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Light Pollution Inputs</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Light Intensity (lux)</span></label>
              <input type="number" value={lightIntensity} onChange={(e) => setLightIntensity(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 100" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Duration of Exposure (hours per night)</span></label>
              <input type="number" value={durationHours} onChange={(e) => setDurationHours(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 6" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Distance From Light Source (meters)</span></label>
              <input type="number" value={distanceFromSource} onChange={(e) => setDistanceFromSource(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 100" />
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
                        <p>The Light Pollution Calculator estimates a simplified 'Light Pollution Index' based on light intensity, duration of exposure, and distance from the light source. It helps illustrate the potential impact of artificial light at night.</p>
                        <p>Light pollution is excessive, misdirected, or obtrusive artificial light at night. It disrupts natural light cycles, impacts ecosystems, and obscures the night sky.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Light Pollution Index = (Light Intensity * Duration Hours) / Distance From Source</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateLightPollution} className="btn btn-primary w-full btn-lg">
                 Calculate Light Pollution
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to estimate light pollution</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Estimated Light Pollution Index</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Light Pollution Index:</span>
                    <span className="font-bold text-primary">{lightPollutionIndex}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Light Pollution Index vs. Distance From Source</h3>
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
                        <XAxis dataKey="distance" label={{ value: "Distance From Light Source (meters)", position: "insideBottom", offset: 0 }} />
                        <YAxis label={{ value: "Light Pollution Index", angle: -90, position: "insideLeft" }} />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="pollutionIndex" stroke="#10b981" activeDot={{ r: 8 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex items-center justify-center h-full text-base-content/60">
                      Click "Calculate Light Pollution" to generate chart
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