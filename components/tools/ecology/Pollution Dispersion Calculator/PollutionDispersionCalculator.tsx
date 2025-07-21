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
  PieChart,
  Pie,
  Cell
} from 'recharts';

export default function PollutionDispersionCalculator() {
  const [emissionRate, setEmissionRate] = useState<number>(100);
  const [distance, setDistance] = useState<number>(1000);
  const [dispersionFactor, setDispersionFactor] = useState<number>(5);
  const [windSpeed, setWindSpeed] = useState<number>(5);
  const [timePeriods, setTimePeriods] = useState<number>(24);
  const [concentration, setConcentration] = useState<number | null>(null);
  const [dispersionRadius, setDispersionRadius] = useState<number | null>(null);
  const [exposureTime, setExposureTime] = useState<number | null>(null);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);
  const [chartData, setChartData] = useState<Array<{distance: number, concentration: number, risk: string}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  const atmosphericStabilityClasses = [
    { value: 1, label: 'Very Unstable (A)', factor: 2 },
    { value: 2, label: 'Unstable (B)', factor: 3 },
    { value: 3, label: 'Slightly Unstable (C)', factor: 5 },
    { value: 4, label: 'Neutral (D)', factor: 7 },
    { value: 5, label: 'Slightly Stable (E)', factor: 10 },
    { value: 6, label: 'Very Stable (F)', factor: 15 }
  ];

  const calculateDispersion = async () => {
    if (emissionRate <= 0 || distance <= 0 || dispersionFactor <= 0 || windSpeed <= 0 || timePeriods <= 0) {
      setError('All input values must be positive numbers.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    // Simplified dispersion model: Concentration = Emission Rate / (Distance * Dispersion Factor * Wind Speed)
    const concentrationValue = emissionRate / (distance * dispersionFactor * windSpeed);
    setConcentration(parseFloat(concentrationValue.toFixed(4)));

    // Dispersion radius (approximate area of impact)
    const radius = Math.sqrt(emissionRate / (dispersionFactor * windSpeed));
    setDispersionRadius(parseFloat(radius.toFixed(2)));

    // Exposure time (time for pollutant to reach a given distance)
    const exposure = distance / windSpeed;
    setExposureTime(parseFloat(exposure.toFixed(2)));

    setIsCalculated(true);
    setIsChartLoading(true);

    // Calculate chart data asynchronously
    setTimeout(() => {
      const data = [];
      for (let d = 100; d <= distance * 2; d += 100) {
        const conc = emissionRate / (d * dispersionFactor * windSpeed);
        let risk = 'Low';
        if (conc > 0.1) risk = 'Very High';
        else if (conc > 0.05) risk = 'High';
        else if (conc > 0.01) risk = 'Moderate';
        else if (conc > 0.001) risk = 'Low';
        else risk = 'Very Low';
        
        data.push({ 
          distance: d, 
          concentration: parseFloat(conc.toFixed(6)),
          risk: risk
        });
      }
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setEmissionRate(100);
    setDistance(1000);
    setDispersionFactor(5);
    setWindSpeed(5);
    setTimePeriods(24);
    setConcentration(null);
    setDispersionRadius(null);
    setExposureTime(null);
    setIsCalculated(false);
    setError('');
    setChartData([]);
    setIsChartLoading(false);
  };

  const getRiskLevel = (conc: number) => {
    if (conc > 0.1) return { text: 'Very High Risk', color: 'text-error' };
    if (conc > 0.05) return { text: 'High Risk', color: 'text-error' };
    if (conc > 0.01) return { text: 'Moderate Risk', color: 'text-warning' };
    if (conc > 0.001) return { text: 'Low Risk', color: 'text-info' };
    return { text: 'Very Low Risk', color: 'text-success' };
  };

  const riskLevel = concentration ? getRiskLevel(concentration) : { text: '', color: '' };

  const maxConcentration = chartData.length > 0 ? Math.max(...chartData.map(d => d.concentration)) : 0;
  const avgConcentration = chartData.length > 0 ? chartData.reduce((sum, d) => sum + d.concentration, 0) / chartData.length : 0;

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Dispersion Inputs</h2>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Emission Rate</span>
              </label>
              <input 
                type="number" 
                value={emissionRate} 
                onChange={(e) => setEmissionRate(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 100" 
                step="0.1" 
                min="0.1"
              />
              <label className="label">
                <span className="label-text-alt text-base-content/60">Pollutant emission rate (kg/hour)</span>
              </label>
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Distance from Source</span>
              </label>
              <input 
                type="number" 
                value={distance} 
                onChange={(e) => setDistance(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 1000" 
                step="1" 
                min="1"
              />
              <label className="label">
                <span className="label-text-alt text-base-content/60">Distance from emission source (meters)</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Atmospheric Stability</span>
              </label>
              <select 
                value={dispersionFactor} 
                onChange={(e) => setDispersionFactor(Number(e.target.value))} 
                className="select select-bordered w-full"
              >
                {atmosphericStabilityClasses.map(stability => (
                  <option key={stability.value} value={stability.factor}>
                    {stability.label} (Factor: {stability.factor})
                  </option>
                ))}
              </select>
              <label className="label">
                <span className="label-text-alt text-base-content/60">Atmospheric stability class affects dispersion</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Wind Speed</span>
              </label>
              <input 
                type="number" 
                value={windSpeed} 
                onChange={(e) => setWindSpeed(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 5" 
                step="0.1" 
                min="0.1"
              />
              <label className="label">
                <span className="label-text-alt text-base-content/60">Wind speed at emission height (m/s)</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Time Periods (Hours)</span>
              </label>
              <input 
                type="number" 
                value={timePeriods} 
                onChange={(e) => setTimePeriods(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 24" 
                min="1"
              />
              <label className="label">
                <span className="label-text-alt text-base-content/60">Duration of emission (hours)</span>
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
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start px-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                    About this tool
                </button>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>The Pollution Dispersion Calculator estimates pollutant concentration and dispersion patterns using a simplified atmospheric dispersion model.</p>
                        <p>This is a conceptual model for educational purposes and should not be used for regulatory compliance or detailed environmental assessments.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Concentration = Emission Rate ÷ (Distance × Dispersion Factor × Wind Speed)</p>
                        <p className="text-xs text-base-content/60">Where concentration is in kg/m³, distance in meters, and wind speed in m/s.</p>
                        <p className="text-xs text-base-content/60">Atmospheric stability affects how pollutants spread in the atmosphere.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateDispersion} className="btn btn-primary w-full btn-lg">
                 Calculate Dispersion
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to calculate dispersion metrics</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Dispersion Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Concentration:</span>
                    <span className="font-bold text-primary">{concentration?.toFixed(6)} kg/m³</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Risk Level:</span>
                    <span className={`font-bold ${riskLevel.color}`}>{riskLevel.text}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Dispersion Radius:</span>
                    <span className="font-bold text-success">{dispersionRadius} m</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Exposure Time:</span>
                    <span className="font-bold text-info">{exposureTime} seconds</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Max Concentration:</span>
                    <span className="font-bold text-warning">{maxConcentration.toFixed(6)} kg/m³</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Avg Concentration:</span>
                    <span className="font-bold text-accent">{avgConcentration.toFixed(6)} kg/m³</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Concentration Distribution by Distance</h3>
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                      <span className="ml-2 text-base-content/70">Generating chart...</span>
                    </div>
                  ) : chartData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData.slice(0, 20)} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis 
                        dataKey="distance" 
                        label={{ value: "Distance (m)", position: "insideBottom", offset: 0 }}
                        tickFormatter={(value) => `${value}m`}
                      />
                      <YAxis 
                        label={{ value: "Concentration (kg/m³)", angle: -90, position: "insideLeft" }}
                        tickFormatter={(value) => value.toExponential(2)}
                      />
                      <Tooltip 
                        formatter={(value, name) => [
                          typeof value === 'number' ? value.toExponential(4) : value,
                          name === 'concentration' ? 'Concentration' : 'Risk'
                        ]}
                        labelFormatter={(label) => `${label} m`}
                      />
                      <Legend />
                      <Bar dataKey="concentration" fill="#3B82F6" name="Concentration">
                        {chartData.slice(0, 20).map((entry, index) => (
                          <Cell 
                            key={`cell-${index}`} 
                            fill={entry.concentration > 0.01 ? '#EF4444' : 
                                  entry.concentration > 0.001 ? '#F59E0B' : 
                                  entry.concentration > 0.0001 ? '#10B981' : '#3B82F6'} 
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                  ) : (
                    <div className="flex items-center justify-center h-full text-base-content/60">
                      Click "Calculate Dispersion" to generate chart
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