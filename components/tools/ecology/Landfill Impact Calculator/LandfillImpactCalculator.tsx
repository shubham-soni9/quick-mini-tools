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

export default function LandfillImpactCalculator() {
  const [organicWasteMass, setOrganicWasteMass] = useState<number>(1000); // tonnes
  const [decompositionRate, setDecompositionRate] = useState<number>(0.05); // % per year
  const [methaneGenerationPotential, setMethaneGenerationPotential] = useState<number>(0.5); // tonnes CH4/tonne organic waste
  const [years, setYears] = useState<number>(20);
  const [totalMethaneEmissions, setTotalMethaneEmissions] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);

  const calculateLandfillImpact = () => {
    if (organicWasteMass <= 0 || decompositionRate <= 0 || decompositionRate > 1 || methaneGenerationPotential < 0 || years <= 0) {
      setError('Organic waste mass and years must be positive. Decomposition rate between 0 and 1. Methane potential non-negative.');
      setIsCalculated(false);
      return;
    }
    setError('');

    let cumulativeMethane = 0;
    let remainingWaste = organicWasteMass;

    for (let i = 0; i < years; i++) {
      const decomposedWaste = remainingWaste * decompositionRate;
      const methaneEmittedThisYear = decomposedWaste * methaneGenerationPotential;
      cumulativeMethane += methaneEmittedThisYear;
      remainingWaste -= decomposedWaste;
    }
    setTotalMethaneEmissions(parseFloat(cumulativeMethane.toFixed(2)));
    setIsCalculated(true);
  };

  const clearAll = () => {
    setOrganicWasteMass(1000);
    setDecompositionRate(0.05);
    setMethaneGenerationPotential(0.5);
    setYears(20);
    setTotalMethaneEmissions(0);
    setIsCalculated(false);
    setError('');
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    const data = [];
    let currentRemainingWaste = organicWasteMass;
    let currentCumulativeMethane = 0;

    for (let i = 0; i <= years; i++) {
      const decomposedWaste = currentRemainingWaste * decompositionRate;
      const methaneEmittedThisYear = decomposedWaste * methaneGenerationPotential;
      currentCumulativeMethane += methaneEmittedThisYear;
      currentRemainingWaste -= decomposedWaste;
      data.push({ year: i, cumulativeMethane: parseFloat(currentCumulativeMethane.toFixed(2)) });
    }
    return data;
  }, [isCalculated, organicWasteMass, decompositionRate, methaneGenerationPotential, years]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Landfill Impact Inputs</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Total Organic Waste Mass (tonnes)</span></label>
              <input type="number" value={organicWasteMass} onChange={(e) => setOrganicWasteMass(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1000" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Decomposition Rate (% per year as decimal)</span></label>
              <input type="number" value={decompositionRate} onChange={(e) => setDecompositionRate(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.05 (for 5% per year)" step="0.01" min="0" max="1" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Methane Generation Potential (tonnes CH₄/tonne organic waste)</span></label>
              <input type="number" value={methaneGenerationPotential} onChange={(e) => setMethaneGenerationPotential(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.5" step="0.01" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Simulation Duration (years)</span></label>
              <input type="number" value={years} onChange={(e) => setYears(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 20" />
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
                        <p>The Landfill Impact Calculator estimates the total methane emissions from organic waste in a landfill over a specified period, based on the initial waste mass, decomposition rate, and methane generation potential.</p>
                        <p>Landfills are major sources of greenhouse gas emissions, particularly methane, which is produced during the anaerobic decomposition of organic waste.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Methane Emitted (this year) = Remaining Waste * Decomposition Rate * Methane Generation Potential</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Total Methane Emissions = Sum of Methane Emitted Each Year</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateLandfillImpact} className="btn btn-primary w-full btn-lg">
                 Calculate Landfill Impact
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to estimate landfill methane emissions</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Estimated Total Methane Emissions</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Methane Emissions:</span>
                    <span className="font-bold text-primary">{totalMethaneEmissions} tonnes CH₄</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Cumulative Methane Emissions Over Time</h3>
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="year" label={{ value: "Year", position: "insideBottom", offset: 0 }} />
                      <YAxis label={{ value: "Cumulative Methane (tonnes CH₄)", angle: -90, position: "insideLeft" }} />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="cumulativeMethane" stroke="hsl(var(--p))" activeDot={{ r: 8 }} />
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