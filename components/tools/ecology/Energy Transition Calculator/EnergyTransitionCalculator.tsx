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

export default function EnergyTransitionCalculator() {
  const [initialFossilFuelShare, setInitialFossilFuelShare] = useState<number>(80); // %
  const [renewableEnergyGrowthRate, setRenewableEnergyGrowthRate] = useState<number>(5); // % per year
  const [yearsToSimulate, setYearsToSimulate] = useState<number>(30);
  const [finalFossilFuelShare, setFinalFossilFuelShare] = useState<number>(0);
  const [finalRenewableShare, setFinalRenewableShare] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);

  const calculateTransition = () => {
    if (initialFossilFuelShare < 0 || initialFossilFuelShare > 100 || renewableEnergyGrowthRate < 0 || yearsToSimulate <= 0) {
      setError('Initial fossil fuel share must be between 0 and 100. Growth rate non-negative. Years positive.');
      setIsCalculated(false);
      return;
    }
    setError('');

    let currentFossilFuelShare = initialFossilFuelShare;
    let currentRenewableShare = 100 - initialFossilFuelShare;

    const annualGrowthFactor = 1 + (renewableEnergyGrowthRate / 100);

    for (let i = 0; i < yearsToSimulate; i++) {
      // Simple model: renewable share grows, fossil fuel share shrinks proportionally
      currentRenewableShare = currentRenewableShare * annualGrowthFactor;
      if (currentRenewableShare > 100) currentRenewableShare = 100; // Cap at 100%
      currentFossilFuelShare = 100 - currentRenewableShare;
      if (currentFossilFuelShare < 0) currentFossilFuelShare = 0; // Cap at 0%
    }

    setFinalFossilFuelShare(parseFloat(currentFossilFuelShare.toFixed(2)));
    setFinalRenewableShare(parseFloat(currentRenewableShare.toFixed(2)));
    setIsCalculated(true);
  };

  const clearAll = () => {
    setInitialFossilFuelShare(80);
    setRenewableEnergyGrowthRate(5);
    setYearsToSimulate(30);
    setFinalFossilFuelShare(0);
    setFinalRenewableShare(0);
    setIsCalculated(false);
    setError('');
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    const data = [];
    let currentFossil = initialFossilFuelShare;
    let currentRenewable = 100 - initialFossilFuelShare;
    const annualGrowthFactor = 1 + (renewableEnergyGrowthRate / 100);

    for (let i = 0; i <= yearsToSimulate; i++) {
      data.push({
        year: i,
        fossilFuel: parseFloat(currentFossil.toFixed(2)),
        renewable: parseFloat(currentRenewable.toFixed(2)),
      });
      currentRenewable = currentRenewable * annualGrowthFactor;
      if (currentRenewable > 100) currentRenewable = 100;
      currentFossil = 100 - currentRenewable;
      if (currentFossil < 0) currentFossil = 0;
    }
    return data;
  }, [isCalculated, initialFossilFuelShare, renewableEnergyGrowthRate, yearsToSimulate]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Energy Transition Inputs</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Initial Fossil Fuel Share (%)</span></label>
              <input type="number" value={initialFossilFuelShare} onChange={(e) => setInitialFossilFuelShare(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 80" min="0" max="100" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Renewable Energy Growth Rate (% per year)</span></label>
              <input type="number" value={renewableEnergyGrowthRate} onChange={(e) => setRenewableEnergyGrowthRate(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Years to Simulate</span></label>
              <input type="number" value={yearsToSimulate} onChange={(e) => setYearsToSimulate(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 30" />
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
                        <p>The Energy Transition Calculator simulates the shift in energy mix from fossil fuels to renewable energy sources over time, based on an initial fossil fuel share and a renewable energy growth rate.</p>
                        <p>Energy transition refers to the global shift from fossil fuel-based energy systems to renewable energy sources, driven by concerns about climate change, energy security, and sustainability.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Renewable Share (Year N) = Initial Renewable Share * (1 + Growth Rate)^N</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Fossil Fuel Share (Year N) = 100 - Renewable Share (Year N)</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateTransition} className="btn btn-primary w-full btn-lg">
                 Simulate Energy Transition
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to simulate energy transition</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Simulated Energy Mix After {yearsToSimulate} Years</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Final Fossil Fuel Share:</span>
                    <span className="font-bold text-primary">{finalFossilFuelShare}%</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Final Renewable Share:</span>
                    <span className="font-bold text-accent">{finalRenewableShare}%</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Energy Mix Over Time</h3>
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="year" label={{ value: "Year", position: "insideBottom", offset: 0 }} />
                      <YAxis label={{ value: "Energy Share (%)", angle: -90, position: "insideLeft" }} />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="fossilFuel" stroke="hsl(var(--wa))" name="Fossil Fuel" />
                      <Line type="monotone" dataKey="renewable" stroke="hsl(var(--su))" name="Renewable Energy" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}