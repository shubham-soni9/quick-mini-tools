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

export default function DissolvedOxygenCalculator() {
  const [measuredDO, setMeasuredDO] = useState<number>(8); // mg/L
  const [temperature, setTemperature] = useState<number>(20); // °C
  const [salinity, setSalinity] = useState<number>(0); // ppt
  const [doSaturation, setDoSaturation] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);
  const [chartData, setChartData] = useState<Array<{temperature: number, theoreticalDO: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  const calculateDOSaturation = async () => {
    if (measuredDO < 0 || temperature < -5 || temperature > 40 || salinity < 0) {
      setError('Measured DO must be non-negative. Temperature between -5 and 40°C. Salinity non-negative.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    // Simplified calculation for theoretical saturation concentration (mg/L) at 1 atm
    // This is a highly simplified model. Real calculations are complex and involve many coefficients.
    // Based on a general inverse relationship with temperature and salinity.
    let theoreticalSaturationDO = 14.652 - (0.41022 * temperature) + (0.007991 * temperature * temperature) - (0.00007777 * temperature * temperature * temperature);
    theoreticalSaturationDO = theoreticalSaturationDO * (1 - 0.000975 * salinity);

    const saturationPercentage = (measuredDO / theoreticalSaturationDO) * 100;
    setDoSaturation(parseFloat(saturationPercentage.toFixed(2)));
    setIsCalculated(true);
    setIsChartLoading(true);

    setTimeout(() => {
      const data = [];
      for (let t = 0; t <= 30; t += 2) {
        let theoreticalDO = 14.652 - (0.41022 * t) + (0.007991 * t * t) - (0.00007777 * t * t * t);
        theoreticalDO = theoreticalDO * (1 - 0.000975 * salinity);
        data.push({ temperature: t, theoreticalDO: parseFloat(theoreticalDO.toFixed(2)) });
      }
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setMeasuredDO(8);
    setTemperature(20);
    setSalinity(0);
    setDoSaturation(0);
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
            <h2 className="card-title">Dissolved Oxygen Inputs</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Measured Dissolved Oxygen (mg/L)</span></label>
              <input type="number" value={measuredDO} onChange={(e) => setMeasuredDO(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 8" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Water Temperature (°C)</span></label>
              <input type="number" value={temperature} onChange={(e) => setTemperature(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 20" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Salinity (parts per thousand, ppt)</span></label>
              <input type="number" value={salinity} onChange={(e) => setSalinity(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0 (for freshwater)" />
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
                        <p>The Dissolved Oxygen Calculator estimates the percentage of dissolved oxygen saturation in water based on measured DO, temperature, and salinity. It also shows the theoretical maximum DO at different temperatures.</p>
                        <p>Dissolved oxygen (DO) is a crucial indicator of water quality and the health of aquatic ecosystems. It is essential for the survival of fish and other aquatic organisms.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">DO Saturation (%) = (Measured DO / Theoretical Saturated DO) * 100</p>
                        <p className="text-xs text-base-content/60">Note: Theoretical Saturated DO is calculated using a simplified formula based on temperature and salinity.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateDOSaturation} className="btn btn-primary w-full btn-lg">
                 Calculate DO Saturation
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to calculate dissolved oxygen saturation</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Dissolved Oxygen Saturation</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">DO Saturation:</span>
                    <span className="font-bold text-primary">{doSaturation}%</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Theoretical Saturated DO vs. Temperature</h3>
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : chartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="temperature" label={{ value: "Water Temperature (°C)", position: "insideBottom", offset: 0 }} />
                        <YAxis label={{ value: "Theoretical Saturated DO (mg/L)", angle: -90, position: "insideLeft" }} />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="theoreticalDO" stroke="#10b981" activeDot={{ r: 8 }} />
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