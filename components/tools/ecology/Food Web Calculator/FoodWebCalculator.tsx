"use client";

import { useState, useMemo } from 'react';
import {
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

export default function FoodWebCalculator() {
  const [producerBiomass, setProducerBiomass] = useState<number>(10000); // kg
  const [trophicLevels, setTrophicLevels] = useState<number>(4); // number of levels
  const [transferEfficiency, setTransferEfficiency] = useState<number>(10); // percentage
  const [biomassAtEachLevel, setBiomassAtEachLevel] = useState<number[]>([]);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);

  const calculateFoodWeb = async () => {
    if (producerBiomass <= 0 || trophicLevels <= 0 || transferEfficiency <= 0 || transferEfficiency > 100) {
      setError('Producer biomass must be positive. Trophic levels must be positive. Transfer efficiency must be between 1 and 100.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    const biomassLevels: number[] = [];
    let currentBiomass = producerBiomass;
    biomassLevels.push(currentBiomass);

    for (let i = 1; i < trophicLevels; i++) {
      currentBiomass = currentBiomass * (transferEfficiency / 100);
      biomassLevels.push(currentBiomass);
    }
    setBiomassAtEachLevel(biomassLevels.map(b => parseFloat(b.toFixed(2))));
    setIsCalculated(true);
    setIsChartLoading(true);

    // Calculate chart data asynchronously to prevent UI blocking
    setTimeout(() => {
      const data = biomassLevels.map((biomass, index) => ({
        name: `Level ${index + 1}`,
        biomass: parseFloat(biomass.toFixed(2)),
      }));
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setProducerBiomass(10000);
    setTrophicLevels(4);
    setTransferEfficiency(10);
    setBiomassAtEachLevel([]);
    setIsCalculated(false);
    setError('');
    setChartData([]);
    setIsChartLoading(false);
  };

  const [chartData, setChartData] = useState<Array<{name: string, biomass: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Food Web Inputs</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Producer Biomass (kg)</span></label>
              <input type="number" value={producerBiomass} onChange={(e) => setProducerBiomass(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10000" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Number of Trophic Levels</span></label>
              <input type="number" value={trophicLevels} onChange={(e) => setTrophicLevels(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 4" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Biomass Transfer Efficiency (%)</span></label>
              <input type="number" value={transferEfficiency} onChange={(e) => setTransferEfficiency(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" min="1" max="100" />
              <label className="label">
                <span className="label-text-alt">Typically around 10% (the 10% rule).</span>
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
                        <p>The Food Web Calculator simulates the transfer of biomass between trophic levels in an ecosystem, based on initial producer biomass and a specified transfer efficiency (e.g., the 10% rule).</p>
                        <p>A food web illustrates the complex feeding relationships within an ecosystem, showing how energy and nutrients flow from one organism to another.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Biomass at next trophic level = Biomass at current trophic level * (Transfer Efficiency / 100)</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateFoodWeb} className="btn btn-primary w-full btn-lg">
                 Calculate Food Web Biomass
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to simulate food web biomass</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Biomass at Each Trophic Level</h3>
                <div className="space-y-3 mt-2">
                  {biomassAtEachLevel.map((biomass, index) => (
                    <div key={index} className="flex justify-between items-center text-lg">
                      <span className="text-base-content/70">Level {index + 1}:</span>
                      <span className="font-bold text-primary">{biomass} kg</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Biomass Pyramid</h3>
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                      <span className="ml-2 text-base-content/70">Generating chart...</span>
                    </div>
                  ) : chartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" label={{ value: "Biomass (kg)", position: "insideBottom", offset: 0 }} />
                        <YAxis type="category" dataKey="name" width={100} />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="biomass" fill="#10b981" />
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex items-center justify-center h-full text-base-content/60">
                      Click "Calculate Food Web Biomass" to generate chart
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