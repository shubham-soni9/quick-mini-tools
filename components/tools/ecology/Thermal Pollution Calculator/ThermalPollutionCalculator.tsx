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

export default function ThermalPollutionCalculator() {
  const [initialTemp, setInitialTemp] = useState<number>(20);
  const [heatAdded, setHeatAdded] = useState<number>(1000);
  const [waterVolume, setWaterVolume] = useState<number>(1000);
  const [flowRate, setFlowRate] = useState<number>(100);
  const [timePeriods, setTimePeriods] = useState<number>(24);
  const [finalTemp, setFinalTemp] = useState<number | null>(null);
  const [temperatureRise, setTemperatureRise] = useState<number | null>(null);
  const [thermalLoad, setThermalLoad] = useState<number | null>(null);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);
  const [chartData, setChartData] = useState<Array<{time: number, temperature: number, heat: number, impact: string}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  const waterTypes = [
    { value: 'freshwater', label: 'Freshwater', maxTemp: 25 },
    { value: 'marine', label: 'Marine Water', maxTemp: 30 },
    { value: 'coldwater', label: 'Cold Water', maxTemp: 15 },
    { value: 'tropical', label: 'Tropical Water', maxTemp: 35 }
  ];

  const calculateThermalPollution = async () => {
    if (initialTemp < 0 || heatAdded <= 0 || waterVolume <= 0 || flowRate <= 0 || timePeriods <= 0) {
      setError('All input values must be positive numbers.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    // Specific heat capacity of water: 4.186 kJ/kg°C
    // Density of water: 1 kg/L
    // Temperature rise = Heat / (Volume * Specific Heat Capacity * Density)
    const specificHeat = 4.186; // kJ/kg°C
    const density = 1; // kg/L
    
    const deltaTemp = heatAdded / (waterVolume * specificHeat * density);
    setTemperatureRise(parseFloat(deltaTemp.toFixed(2)));
    
    const finalTemperature = initialTemp + deltaTemp;
    setFinalTemp(parseFloat(finalTemperature.toFixed(2)));

    // Thermal load per unit volume
    const load = heatAdded / waterVolume;
    setThermalLoad(parseFloat(load.toFixed(2)));

    setIsCalculated(true);
    setIsChartLoading(true);

    // Calculate chart data asynchronously
    setTimeout(() => {
      const data = [];
      for (let t = 0; t <= timePeriods; t++) {
        const timeHeat = heatAdded * (t / timePeriods);
        const timeTemp = initialTemp + (timeHeat / (waterVolume * specificHeat * density));
        let impact = 'Low Impact';
        if (timeTemp > 35) impact = 'Very High Impact';
        else if (timeTemp > 30) impact = 'High Impact';
        else if (timeTemp > 25) impact = 'Moderate Impact';
        else if (timeTemp > 20) impact = 'Low Impact';
        else impact = 'Minimal Impact';
        
        data.push({ 
          time: t, 
          temperature: parseFloat(timeTemp.toFixed(2)),
          heat: parseFloat(timeHeat.toFixed(0)),
          impact: impact
        });
      }
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setInitialTemp(20);
    setHeatAdded(1000);
    setWaterVolume(1000);
    setFlowRate(100);
    setTimePeriods(24);
    setFinalTemp(null);
    setTemperatureRise(null);
    setThermalLoad(null);
    setIsCalculated(false);
    setError('');
    setChartData([]);
    setIsChartLoading(false);
  };

  const getThermalImpact = (temp: number) => {
    if (temp > 35) return { text: 'Very High Impact', color: 'text-error' };
    if (temp > 30) return { text: 'High Impact', color: 'text-error' };
    if (temp > 25) return { text: 'Moderate Impact', color: 'text-warning' };
    if (temp > 20) return { text: 'Low Impact', color: 'text-info' };
    return { text: 'Minimal Impact', color: 'text-success' };
  };

  const thermalImpact = finalTemp ? getThermalImpact(finalTemp) : { text: '', color: '' };

  const maxTemp = chartData.length > 0 ? Math.max(...chartData.map(d => d.temperature)) : 0;
  const avgTemp = chartData.length > 0 ? chartData.reduce((sum, d) => sum + d.temperature, 0) / chartData.length : 0;

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Thermal Pollution Inputs</h2>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Initial Water Temperature</span>
              </label>
              <input 
                type="number" 
                value={initialTemp} 
                onChange={(e) => setInitialTemp(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 20" 
                step="0.1" 
                min="0"
              />
              <label className="label">
                <span className="label-text-alt text-base-content/60">Starting water temperature (°C)</span>
              </label>
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Heat Added</span>
              </label>
              <input 
                type="number" 
                value={heatAdded} 
                onChange={(e) => setHeatAdded(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 1000" 
                step="0.1" 
                min="0.1"
              />
              <label className="label">
                <span className="label-text-alt text-base-content/60">Total heat input (kJ)</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Water Volume</span>
              </label>
              <input 
                type="number" 
                value={waterVolume} 
                onChange={(e) => setWaterVolume(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 1000" 
                step="0.1" 
                min="0.1"
              />
              <label className="label">
                <span className="label-text-alt text-base-content/60">Volume of water body (L)</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Flow Rate</span>
              </label>
              <input 
                type="number" 
                value={flowRate} 
                onChange={(e) => setFlowRate(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 100" 
                step="0.1" 
                min="0.1"
              />
              <label className="label">
                <span className="label-text-alt text-base-content/60">Water flow rate (L/hour)</span>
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
                <span className="label-text-alt text-base-content/60">Duration of heat input (hours)</span>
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
                        <p>The Thermal Pollution Calculator estimates the temperature increase in water bodies due to heat discharge from industrial processes or power plants.</p>
                        <p>Thermal pollution can affect aquatic ecosystems by reducing oxygen levels and altering species distributions.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Temperature Rise = Heat Added ÷ (Volume × 4.186 kJ/kg°C × 1 kg/L)</p>
                        <p className="text-xs text-base-content/60">Where 4.186 kJ/kg°C is the specific heat capacity of water.</p>
                        <p className="text-xs text-base-content/60">Final Temperature = Initial Temperature + Temperature Rise</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateThermalPollution} className="btn btn-primary w-full btn-lg">
                 Calculate Thermal Pollution
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to calculate thermal pollution</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Thermal Pollution Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Final Temperature:</span>
                    <span className="font-bold text-primary">{finalTemp} °C</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Temperature Rise:</span>
                    <span className="font-bold text-success">+{temperatureRise} °C</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Thermal Load:</span>
                    <span className="font-bold text-info">{thermalLoad} kJ/L</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Impact Level:</span>
                    <span className={`font-bold ${thermalImpact.color}`}>{thermalImpact.text}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Max Temperature:</span>
                    <span className="font-bold text-warning">{maxTemp.toFixed(2)} °C</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Avg Temperature:</span>
                    <span className="font-bold text-accent">{avgTemp.toFixed(2)} °C</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Temperature Rise Over Time</h3>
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
                      <XAxis 
                        dataKey="time" 
                        label={{ value: "Time (Hours)", position: "insideBottom", offset: 0 }} 
                      />
                      <YAxis 
                        label={{ value: "Temperature (°C)", angle: -90, position: "insideLeft" }} 
                      />
                      <Tooltip 
                        formatter={(value, name) => [
                          typeof value === 'number' ? value.toFixed(2) : value,
                          name === 'temperature' ? 'Temperature' : 'Heat'
                        ]}
                        labelFormatter={(label) => `Hour ${label}`}
                      />
                      <Legend />
                      <Line 
                        type="monotone" 
                        dataKey="temperature" 
                        stroke="#ef4444" 
                        activeDot={{ r: 8 }}
                        strokeWidth={2}
                        name="Temperature"
                      />
                      <Line 
                        type="monotone" 
                        dataKey="heat" 
                        stroke="#3b82f6" 
                        activeDot={{ r: 6 }}
                        strokeWidth={2}
                        name="Heat Added"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                  ) : (
                    <div className="flex items-center justify-center h-full text-base-content/60">
                      Click "Calculate Thermal Pollution" to generate chart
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