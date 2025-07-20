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

export default function ClimateVelocityCalculator() {
  const [temporalTemperatureChange, setTemporalTemperatureChange] = useState<number>(0.03); // °C per year
  const [spatialTemperatureGradient, setSpatialTemperatureGradient] = useState<number>(0.0001); // °C per meter
  const [climateVelocity, setClimateVelocity] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);
  const [chartData, setChartData] = useState<Array<{tempChange: number, velocity: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  const calculateClimateVelocity = async () => {
    if (temporalTemperatureChange <= 0 || spatialTemperatureGradient <= 0) {
      setError('Temporal temperature change and spatial temperature gradient must be positive numbers.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    // Climate Velocity = Temporal Temperature Change / Spatial Temperature Gradient
    const calculatedClimateVelocity = temporalTemperatureChange / spatialTemperatureGradient;
    setClimateVelocity(parseFloat(calculatedClimateVelocity.toFixed(2)));
    setIsCalculated(true);
    setIsChartLoading(true);
    setTimeout(() => {
      const data = [];
      for (let i = 0.01; i <= 0.05; i += 0.005) {
        const simulatedVelocity = i / spatialTemperatureGradient;
        data.push({ tempChange: parseFloat(i.toFixed(3)), velocity: parseFloat(simulatedVelocity.toFixed(2)) });
      }
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setTemporalTemperatureChange(0.03);
    setSpatialTemperatureGradient(0.0001);
    setClimateVelocity(0);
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
            <h2 className="card-title">Climate Velocity Inputs</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Temporal Temperature Change (°C/year)</span></label>
              <input type="number" value={temporalTemperatureChange} onChange={(e) => setTemporalTemperatureChange(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.03" step="0.001" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Spatial Temperature Gradient (°C/meter)</span></label>
              <input type="number" value={spatialTemperatureGradient} onChange={(e) => setSpatialTemperatureGradient(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.0001" step="0.00001" />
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
                        <p>The Climate Velocity Calculator estimates the speed and direction at which isotherms (lines of equal temperature) move across the landscape due to climate change.</p>
                        <p>Climate velocity is a key metric in climate change ecology, indicating how fast species might need to migrate to keep pace with changing climatic conditions.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Climate Velocity (m/year) = Temporal Temperature Change (°C/year) / Spatial Temperature Gradient (°C/meter)</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateClimateVelocity} className="btn btn-primary w-full btn-lg">
                 Calculate Climate Velocity
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to estimate climate velocity</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Estimated Climate Velocity</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Climate Velocity:</span>
                    <span className="font-bold text-primary">{climateVelocity} meters/year</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Climate Velocity vs. Temporal Temperature Change</h3>
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : chartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="tempChange" label={{ value: "Temporal Temperature Change (°C/year)", position: "insideBottom", offset: 0 }} />
                        <YAxis label={{ value: "Climate Velocity (m/year)", angle: -90, position: "insideLeft" }} />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="velocity" stroke="#10b981" activeDot={{ r: 8 }} />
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