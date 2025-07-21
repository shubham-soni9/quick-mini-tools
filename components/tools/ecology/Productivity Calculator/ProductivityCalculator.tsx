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

export default function ProductivityCalculator() {
  const [gpp, setGpp] = useState<number>(1000);
  const [respiration, setRespiration] = useState<number>(600);
  const [timePeriods, setTimePeriods] = useState<number>(12);
  const [biomass, setBiomass] = useState<number>(5000);
  const [npp, setNpp] = useState<number | null>(null);
  const [nppEfficiency, setNppEfficiency] = useState<number | null>(null);
  const [biomassTurnover, setBiomassTurnover] = useState<number | null>(null);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);
  const [chartData, setChartData] = useState<Array<{time: number, gpp: number, respiration: number, npp: number, biomass: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  const productivityUnits = [
    { value: 'gC/m²/year', label: 'gC/m²/year' },
    { value: 'kgC/ha/year', label: 'kgC/ha/year' },
    { value: 'tC/ha/year', label: 'tC/ha/year' },
    { value: 'gC/m²/day', label: 'gC/m²/day' },
    { value: 'mgC/m²/hour', label: 'mgC/m²/hour' }
  ];

  const calculateProductivity = async () => {
    if (gpp < 0 || respiration < 0 || timePeriods <= 0 || biomass <= 0) {
      setError('All input values must be positive numbers.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }

    if (respiration > gpp) {
      setError('Respiration cannot exceed Gross Primary Productivity.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    // Net Primary Productivity = GPP - Respiration
    const netPrimaryProductivity = gpp - respiration;
    setNpp(parseFloat(netPrimaryProductivity.toFixed(2)));

    // NPP Efficiency = (NPP / GPP) * 100
    const efficiency = (netPrimaryProductivity / gpp) * 100;
    setNppEfficiency(parseFloat(efficiency.toFixed(1)));

    // Biomass Turnover Rate = NPP / Biomass
    const turnoverRate = netPrimaryProductivity / biomass;
    setBiomassTurnover(parseFloat(turnoverRate.toFixed(3)));

    setIsCalculated(true);
    setIsChartLoading(true);

    // Calculate chart data asynchronously
    setTimeout(() => {
      const data = [];
      for (let t = 0; t <= timePeriods; t++) {
        const monthlyGpp = gpp / 12;
        const monthlyRespiration = respiration / 12;
        const monthlyNpp = monthlyGpp - monthlyRespiration;
        const accumulatedBiomass = biomass + (monthlyNpp * t);
        
        data.push({ 
          time: t, 
          gpp: parseFloat((monthlyGpp * (t + 1)).toFixed(2)),
          respiration: parseFloat((monthlyRespiration * (t + 1)).toFixed(2)),
          npp: parseFloat((monthlyNpp * (t + 1)).toFixed(2)),
          biomass: parseFloat(accumulatedBiomass.toFixed(2))
        });
      }
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setGpp(1000);
    setRespiration(600);
    setTimePeriods(12);
    setBiomass(5000);
    setNpp(null);
    setNppEfficiency(null);
    setBiomassTurnover(null);
    setIsCalculated(false);
    setError('');
    setChartData([]);
    setIsChartLoading(false);
  };

  const getProductivityLevel = (nppValue: number) => {
    if (nppValue < 100) return 'Low Productivity';
    if (nppValue < 500) return 'Moderate Productivity';
    if (nppValue < 1000) return 'High Productivity';
    if (nppValue < 2000) return 'Very High Productivity';
    return 'Extremely High Productivity';
  };

  const getProductivityColor = (nppValue: number) => {
    if (nppValue < 100) return 'text-error';
    if (nppValue < 500) return 'text-warning';
    if (nppValue < 1000) return 'text-info';
    if (nppValue < 2000) return 'text-success';
    return 'text-primary';
  };

  const productivityLevel = npp ? getProductivityLevel(npp) : '';
  const productivityColor = npp ? getProductivityColor(npp) : '';

  const finalBiomass = isCalculated && chartData.length > 0 ? chartData[chartData.length - 1].biomass : 0;
  const biomassGrowth = isCalculated ? ((finalBiomass - biomass) / biomass * 100) : 0;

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
                value={gpp} 
                onChange={(e) => setGpp(Number(e.target.value))} 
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

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Initial Biomass</span>
              </label>
              <input 
                type="number" 
                value={biomass} 
                onChange={(e) => setBiomass(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 5000" 
                step="0.1" 
                min="0"
              />
              <label className="label">
                <span className="label-text-alt text-base-content/60">Starting biomass stock (gC/m²)</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Time Periods (Months)</span>
              </label>
              <input 
                type="number" 
                value={timePeriods} 
                onChange={(e) => setTimePeriods(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 12" 
                min="1"
              />
              <label className="label">
                <span className="label-text-alt text-base-content/60">Number of months to project</span>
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
                        <p>The Productivity Calculator determines ecosystem productivity metrics including Net Primary Productivity (NPP) and biomass dynamics.</p>
                        <p>NPP represents the net carbon gain available for growth and reproduction after accounting for respiratory losses.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">NPP = GPP - Respiration</p>
                        <p className="text-xs text-base-content/60">Where NPP is net primary productivity, GPP is gross primary productivity, and Respiration is ecosystem respiration.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">NPP Efficiency = (NPP / GPP) × 100%</p>
                        <p className="text-xs text-base-content/60">The percentage of GPP that becomes available as NPP.</p>
                    </div>
                )}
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
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to calculate productivity metrics</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Productivity Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Net Primary Productivity (NPP):</span>
                    <span className="font-bold text-primary">{npp?.toFixed(2)} gC/m²/year</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Productivity Level:</span>
                    <span className={`font-bold ${productivityColor}`}>{productivityLevel}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">NPP Efficiency:</span>
                    <span className="font-bold text-success">{nppEfficiency}%</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Biomass Turnover Rate:</span>
                    <span className="font-bold text-info">{biomassTurnover} year⁻¹</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Final Biomass:</span>
                    <span className="font-bold text-warning">{finalBiomass.toFixed(2)} gC/m²</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Biomass Growth:</span>
                    <span className="font-bold text-accent">+{biomassGrowth.toFixed(1)}%</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Ecosystem Carbon Dynamics Over Time</h3>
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
                        label={{ value: "Time (Months)", position: "insideBottom", offset: 0 }} 
                      />
                      <YAxis 
                        label={{ value: "Carbon (gC/m²)", angle: -90, position: "insideLeft" }} 
                      />
                      <Tooltip 
                        formatter={(value, name) => [
                          typeof value === 'number' ? value.toFixed(2) : value,
                          name === 'gpp' ? 'GPP' : 
                          name === 'respiration' ? 'Respiration' : 
                          name === 'npp' ? 'NPP' : 'Biomass'
                        ]}
                        labelFormatter={(label) => `Month ${label}`}
                      />
                      <Legend />
                      <Line 
                        type="monotone" 
                        dataKey="gpp" 
                        stroke="#10b981" 
                        activeDot={{ r: 8 }}
                        strokeWidth={2}
                        name="GPP"
                      />
                      <Line 
                        type="monotone" 
                        dataKey="respiration" 
                        stroke="#ef4444" 
                        activeDot={{ r: 6 }}
                        strokeWidth={2}
                        name="Respiration"
                      />
                      <Line 
                        type="monotone" 
                        dataKey="npp" 
                        stroke="#3b82f6" 
                        activeDot={{ r: 6 }}
                        strokeWidth={2}
                        name="NPP"
                      />
                      <Line 
                        type="monotone" 
                        dataKey="biomass" 
                        stroke="#f59e0b" 
                        activeDot={{ r: 6 }}
                        strokeWidth={2}
                        name="Biomass"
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
            </div>
          )}
        </div>
      </div>
    </div>
  );
}