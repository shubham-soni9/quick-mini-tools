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

export default function SuccessionCalculator() {
  const [initialBiomass, setInitialBiomass] = useState<number>(100);
  const [targetBiomass, setTargetBiomass] = useState<number>(500);
  const [annualIncreaseRate, setAnnualIncreaseRate] = useState<number>(50);
  const [timePeriods, setTimePeriods] = useState<number>(20);
  const [yearsToClimax, setYearsToClimax] = useState<number | null>(null);
  const [successionRate, setSuccessionRate] = useState<number | null>(null);
  const [biomassGain, setBiomassGain] = useState<number | null>(null);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);
  const [chartData, setChartData] = useState<Array<{time: number, biomass: number, rate: number, stage: string}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  const calculateSuccessionTime = async () => {
    if (initialBiomass < 0 || targetBiomass < 0 || annualIncreaseRate <= 0 || timePeriods <= 0) {
      setError('All input values must be positive numbers.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }

    if (targetBiomass <= initialBiomass) {
      setError('Target biomass must be greater than initial biomass.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    // Years to reach target biomass
    const years = (targetBiomass - initialBiomass) / annualIncreaseRate;
    setYearsToClimax(parseFloat(years.toFixed(2)));

    // Succession rate (biomass gain per year)
    setSuccessionRate(parseFloat(annualIncreaseRate.toFixed(2)));

    // Total biomass gain
    const gain = targetBiomass - initialBiomass;
    setBiomassGain(parseFloat(gain.toFixed(2)));

    setIsCalculated(true);
    setIsChartLoading(true);

    // Calculate chart data asynchronously
    setTimeout(() => {
      const data = [];
      for (let t = 0; t <= timePeriods; t++) {
        const biomass = Math.min(initialBiomass + (annualIncreaseRate * t), targetBiomass);
        const rate = annualIncreaseRate;
        let stage = 'Early Succession';
        if (biomass >= targetBiomass * 0.8) stage = 'Late Succession';
        else if (biomass >= targetBiomass * 0.5) stage = 'Mid Succession';
        else if (biomass >= targetBiomass * 0.2) stage = 'Early Succession';
        else stage = 'Pioneer Stage';
        
        data.push({ 
          time: t, 
          biomass: parseFloat(biomass.toFixed(2)),
          rate: parseFloat(rate.toFixed(2)),
          stage: stage
        });
      }
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setInitialBiomass(100);
    setTargetBiomass(500);
    setAnnualIncreaseRate(50);
    setTimePeriods(20);
    setYearsToClimax(null);
    setSuccessionRate(null);
    setBiomassGain(null);
    setIsCalculated(false);
    setError('');
    setChartData([]);
    setIsChartLoading(false);
  };

  const getSuccessionStage = (biomass: number) => {
    const progress = (biomass - initialBiomass) / (targetBiomass - initialBiomass) * 100;
    if (progress < 20) return 'Pioneer Stage';
    if (progress < 50) return 'Early Succession';
    if (progress < 80) return 'Mid Succession';
    return 'Late Succession';
  };

  const getSuccessionColor = (biomass: number) => {
    const progress = (biomass - initialBiomass) / (targetBiomass - initialBiomass) * 100;
    if (progress < 20) return 'text-error';
    if (progress < 50) return 'text-warning';
    if (progress < 80) return 'text-info';
    return 'text-success';
  };

  const currentStage = isCalculated && chartData.length > 0 ? getSuccessionStage(chartData[chartData.length - 1].biomass) : '';
  const currentColor = isCalculated && chartData.length > 0 ? getSuccessionColor(chartData[chartData.length - 1].biomass) : '';

  const progressPercentage = isCalculated ? ((chartData[chartData.length - 1]?.biomass - initialBiomass) / (targetBiomass - initialBiomass) * 100) : 0;

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Succession Inputs</h2>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Initial Biomass</span>
              </label>
              <input 
                type="number" 
                value={initialBiomass} 
                onChange={(e) => setInitialBiomass(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 100" 
                step="0.1" 
                min="0"
              />
              <label className="label">
                <span className="label-text-alt text-base-content/60">Starting biomass (tons/hectare)</span>
              </label>
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Target Biomass</span>
              </label>
              <input 
                type="number" 
                value={targetBiomass} 
                onChange={(e) => setTargetBiomass(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 500" 
                step="0.1" 
                min="0"
              />
              <label className="label">
                <span className="label-text-alt text-base-content/60">Climax community biomass (tons/hectare)</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Annual Biomass Increase Rate</span>
              </label>
              <input 
                type="number" 
                value={annualIncreaseRate} 
                onChange={(e) => setAnnualIncreaseRate(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 50" 
                step="0.1" 
                min="0.1"
              />
              <label className="label">
                <span className="label-text-alt text-base-content/60">Biomass gain per year (tons/hectare/year)</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Time Periods (Years)</span>
              </label>
              <input 
                type="number" 
                value={timePeriods} 
                onChange={(e) => setTimePeriods(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 20" 
                min="1"
              />
              <label className="label">
                <span className="label-text-alt text-base-content/60">Number of years to project</span>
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
                        <p>The Succession Calculator analyzes ecological succession patterns and rates of biomass accumulation over time.</p>
                        <p>Ecological succession is the process of change in species structure over time, leading to increased biomass and complexity.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Years to Climax = (Target Biomass - Initial Biomass) ÷ Annual Rate</p>
                        <p className="text-xs text-base-content/60">Where the annual rate is the biomass increase per year.</p>
                        <p className="text-xs text-base-content/60">Succession stages: Pioneer → Early → Mid → Late Succession</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateSuccessionTime} className="btn btn-primary w-full btn-lg">
                 Calculate Succession
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to calculate succession metrics</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Succession Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Years to Climax:</span>
                    <span className="font-bold text-primary">{yearsToClimax} years</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Succession Rate:</span>
                    <span className="font-bold text-success">{successionRate} tons/ha/year</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Biomass Gain:</span>
                    <span className="font-bold text-info">{biomassGain} tons/ha</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Current Stage:</span>
                    <span className={`font-bold ${currentColor}`}>{currentStage}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Progress to Climax:</span>
                    <span className="font-bold text-warning">{progressPercentage.toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Final Biomass:</span>
                    <span className="font-bold text-accent">{chartData[chartData.length - 1]?.biomass.toFixed(2)} tons/ha</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Biomass Accumulation Over Time</h3>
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
                        label={{ value: "Time (Years)", position: "insideBottom", offset: 0 }} 
                      />
                      <YAxis 
                        label={{ value: "Biomass (tons/ha)", angle: -90, position: "insideLeft" }} 
                      />
                      <Tooltip 
                        formatter={(value, name) => [
                          typeof value === 'number' ? value.toFixed(2) : value,
                          name === 'biomass' ? 'Biomass' : 'Rate'
                        ]}
                        labelFormatter={(label) => `Year ${label}`}
                      />
                      <Legend />
                      <Line 
                        type="monotone" 
                        dataKey="biomass" 
                        stroke="#10b981" 
                        activeDot={{ r: 8 }}
                        strokeWidth={2}
                        name="Biomass"
                      />
                      <Line 
                        type="monotone" 
                        dataKey="rate" 
                        stroke="#3b82f6" 
                        activeDot={{ r: 6 }}
                        strokeWidth={2}
                        name="Annual Rate"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                  ) : (
                    <div className="flex items-center justify-center h-full text-base-content/60">
                      Click "Calculate Succession" to generate chart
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