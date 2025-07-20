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

export default function BiomassCalculator() {
  const [area, setArea] = useState<number>(100);
  const [biomassDensity, setBiomassDensity] = useState<number>(10);
  const [carbonContentPercentage, setCarbonContentPercentage] = useState<number>(0.5);
  const [totalBiomass, setTotalBiomass] = useState<number>(0);
  const [carbonStored, setCarbonStored] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);

  const calculateBiomass = async () => {
    if (area <= 0 || biomassDensity <= 0 || carbonContentPercentage <= 0 || carbonContentPercentage > 1) {
      setError('Area and biomass density must be positive. Carbon content percentage must be between 0 and 1.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    // Total Biomass = Area * Biomass Density
    const calculatedTotalBiomass = area * biomassDensity;
    setTotalBiomass(parseFloat(calculatedTotalBiomass.toFixed(2)));

    // Carbon Stored = Total Biomass * Carbon Content Percentage
    const calculatedCarbonStored = calculatedTotalBiomass * carbonContentPercentage;
    setCarbonStored(parseFloat(calculatedCarbonStored.toFixed(2)));

    setIsCalculated(true);
    setIsChartLoading(true);

    // Calculate chart data asynchronously to prevent UI blocking
    setTimeout(() => {
      const data = [];
      for (let i = 10; i <= 1000; i += 50) {
        const simulatedTotalBiomass = i * biomassDensity;
        data.push({ area: i, totalBiomass: parseFloat(simulatedTotalBiomass.toFixed(2)) });
      }
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setArea(100);
    setBiomassDensity(10);
    setCarbonContentPercentage(0.5);
    setTotalBiomass(0);
    setCarbonStored(0);
    setIsCalculated(false);
    setError('');
    setChartData([]);
    setIsChartLoading(false);
  };

  const [chartData, setChartData] = useState<Array<{area: number, totalBiomass: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Biomass Inputs</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Area (e.g., hectares or m²)</span></label>
              <input type="number" value={area} onChange={(e) => setArea(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 100" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Biomass Density (e.g., tonnes/hectare or kg/m²)</span></label>
              <input type="number" value={biomassDensity} onChange={(e) => setBiomassDensity(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Carbon Content Percentage (0-1)</span></label>
              <input type="number" value={carbonContentPercentage} onChange={(e) => setCarbonContentPercentage(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.5" step="0.01" min="0" max="1" />
              <label className="label">
                <span className="label-text-alt">e.g., 0.5 for 50% carbon content.</span>
              </label>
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
                        <p>The Biomass Calculator estimates the total biomass and the amount of carbon stored within a given area, based on the area's size and the biomass density.</p>
                        <p>Biomass is the total mass of organisms in a given area or volume. It is a crucial component of ecosystems, representing stored energy and carbon.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Total Biomass = Area * Biomass Density</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Carbon Stored = Total Biomass * Carbon Content Percentage</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateBiomass} className="btn btn-primary w-full btn-lg">
                 Calculate Biomass
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to estimate biomass and carbon stored</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Biomass and Carbon Estimates</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Biomass:</span>
                    <span className="font-bold text-primary">{totalBiomass}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Carbon Stored:</span>
                    <span className="font-bold text-accent">{carbonStored}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Total Biomass vs. Area</h3>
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
                        <XAxis dataKey="area" label={{ value: "Area (e.g., hectares or m²)", position: "insideBottom", offset: 0 }} />
                        <YAxis label={{ value: "Total Biomass", angle: -90, position: "insideLeft" }} />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="totalBiomass" stroke="#10b981" activeDot={{ r: 8 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex items-center justify-center h-full text-base-content/60">
                      Click "Calculate Biomass" to generate chart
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