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

export default function EnergyEfficiencyCalculator() {
  const [energyInput, setEnergyInput] = useState<number>(100); // units of energy
  const [usefulEnergyOutput, setUsefulEnergyOutput] = useState<number>(70); // units of energy
  const [energyEfficiency, setEnergyEfficiency] = useState<number>(0);
  const [energySaved, setEnergySaved] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);

  const calculateEfficiency = () => {
    if (energyInput <= 0 || usefulEnergyOutput < 0) {
      setError('Energy input must be positive. Useful energy output must be non-negative.');
      setIsCalculated(false);
      return;
    }
    if (usefulEnergyOutput > energyInput) {
      setError('Useful energy output cannot exceed energy input.');
      setIsCalculated(false);
      return;
    }
    setError('');

    // Energy Efficiency = (Useful Energy Output / Energy Input) * 100
    const calculatedEfficiency = (usefulEnergyOutput / energyInput) * 100;
    setEnergyEfficiency(parseFloat(calculatedEfficiency.toFixed(2)));

    // Energy Saved = Energy Input - Useful Energy Output (or wasted energy)
    const calculatedEnergySaved = energyInput - usefulEnergyOutput;
    setEnergySaved(parseFloat(calculatedEnergySaved.toFixed(2)));

    setIsCalculated(true);
  };

  const clearAll = () => {
    setEnergyInput(100);
    setUsefulEnergyOutput(70);
    setEnergyEfficiency(0);
    setEnergySaved(0);
    setIsCalculated(false);
    setError('');
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    const data = [];
    for (let i = 0; i <= energyInput; i += Math.max(1, Math.floor(energyInput / 10))) {
      const simulatedEfficiency = (i / energyInput) * 100;
      data.push({ output: i, efficiency: parseFloat(simulatedEfficiency.toFixed(2)) });
    }
    return data;
  }, [isCalculated, energyInput]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Energy Efficiency Inputs (in consistent units)</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Total Energy Input (e.g., Joules, kWh)</span></label>
              <input type="number" value={energyInput} onChange={(e) => setEnergyInput(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 100" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Useful Energy Output (e.g., Joules, kWh)</span></label>
              <input type="number" value={usefulEnergyOutput} onChange={(e) => setUsefulEnergyOutput(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 70" />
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
                        <p>The Energy Efficiency Calculator determines the efficiency of an energy conversion process or system by comparing the useful energy output to the total energy input. It also calculates the amount of energy saved or wasted.</p>
                        <p>Energy efficiency means using less energy to perform the same task, or to get the same result. It is a key strategy for reducing energy consumption and environmental impact.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Energy Efficiency (%) = (Useful Energy Output / Total Energy Input) * 100</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Energy Saved (Wasted) = Total Energy Input - Useful Energy Output</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateEfficiency} className="btn btn-primary w-full btn-lg">
                 Calculate Efficiency
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to calculate energy efficiency</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Energy Efficiency Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Energy Efficiency:</span>
                    <span className="font-bold text-primary">{energyEfficiency}%</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Energy Saved (Wasted):</span>
                    <span className="font-bold text-accent">{energySaved}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Energy Efficiency vs. Useful Energy Output</h3>
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="output" label={{ value: "Useful Energy Output", position: "insideBottom", offset: 0 }} />
                      <YAxis label={{ value: "Energy Efficiency (%)", angle: -90, position: "insideLeft" }} />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="efficiency" stroke="hsl(var(--p))" activeDot={{ r: 8 }} />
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