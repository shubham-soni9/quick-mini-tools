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

export default function BioenergyCalculator() {
  const [biomassMass, setBiomassMass] = useState<number>(1000);
  const [energyContent, setEnergyContent] = useState<number>(18);
  const [conversionEfficiency, setConversionEfficiency] = useState<number>(0.3);
  const [energyOutput, setEnergyOutput] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);

  const calculateBioenergy = () => {
    if (biomassMass <= 0 || energyContent <= 0 || conversionEfficiency <= 0 || conversionEfficiency > 1) {
      setError('Biomass mass and energy content must be positive. Conversion efficiency must be between 0 and 1.');
      setIsCalculated(false);
      return;
    }
    setError('');

    // Energy Output = Biomass Mass * Energy Content * Conversion Efficiency
    const calculatedEnergyOutput = biomassMass * energyContent * conversionEfficiency;
    setEnergyOutput(parseFloat(calculatedEnergyOutput.toFixed(2)));
    setIsCalculated(true);
  };

  const clearAll = () => {
    setBiomassMass(1000);
    setEnergyContent(18);
    setConversionEfficiency(0.3);
    setEnergyOutput(0);
    setIsCalculated(false);
    setError('');
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    const data = [];
    for (let i = 100; i <= 2000; i += 100) {
      const simulatedEnergyOutput = i * energyContent * conversionEfficiency;
      data.push({ biomassMass: i, energyOutput: parseFloat(simulatedEnergyOutput.toFixed(2)) });
    }
    return data;
  }, [isCalculated, energyContent, conversionEfficiency]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Bioenergy Inputs</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Biomass Mass (kg)</span></label>
              <input type="number" value={biomassMass} onChange={(e) => setBiomassMass(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1000" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Energy Content (MJ/kg)</span></label>
              <input type="number" value={energyContent} onChange={(e) => setEnergyContent(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 18" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Conversion Efficiency (0-1)</span></label>
              <input type="number" value={conversionEfficiency} onChange={(e) => setConversionEfficiency(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.3" step="0.01" min="0" max="1" />
              <label className="label">
                <span className="label-text-alt">e.g., 0.3 for 30% efficiency.</span>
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
                        <p>The Bioenergy Calculator estimates the potential energy output from a given mass of biomass, considering its energy content and the efficiency of the conversion process.</p>
                        <p>Bioenergy is renewable energy derived from biomass, which is organic matter from plants or animals. It can be converted into various forms of energy, including electricity, heat, and liquid fuels.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Energy Output (MJ) = Biomass Mass (kg) * Energy Content (MJ/kg) * Conversion Efficiency</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateBioenergy} className="btn btn-primary w-full btn-lg">
                 Calculate Bioenergy
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to estimate bioenergy potential</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Estimated Energy Output</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Energy Output:</span>
                    <span className="font-bold text-primary">{energyOutput} MJ</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Energy Output vs. Biomass Mass</h3>
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="biomassMass" label={{ value: "Biomass Mass (kg)", position: "insideBottom", offset: 0 }} />
                      <YAxis label={{ value: "Energy Output (MJ)", angle: -90, position: "insideLeft" }} />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="energyOutput" stroke="hsl(var(--p))" activeDot={{ r: 8 }} />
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