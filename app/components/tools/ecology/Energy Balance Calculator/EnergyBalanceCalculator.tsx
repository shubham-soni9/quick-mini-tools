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

export default function EnergyBalanceCalculator() {
  const [energyInput, setEnergyInput] = useState<number>(100); // units of energy
  const [energyOutput, setEnergyOutput] = useState<number>(120); // units of energy
  const [netEnergyGain, setNetEnergyGain] = useState<number>(0);
  const [eroi, setEroi] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);

  const calculateEnergyBalance = () => {
    if (energyInput <= 0 || energyOutput < 0) {
      setError('Energy input must be positive. Energy output must be non-negative.');
      setIsCalculated(false);
      return;
    }
    setError('');

    // Net Energy Gain (NEG) = Energy Output - Energy Input
    const calculatedNEG = energyOutput - energyInput;
    setNetEnergyGain(parseFloat(calculatedNEG.toFixed(2)));

    // Energy Return on Investment (EROI) = Energy Output / Energy Input
    const calculatedEROI = energyOutput / energyInput;
    setEroi(parseFloat(calculatedEROI.toFixed(2)));

    setIsCalculated(true);
  };

  const clearAll = () => {
    setEnergyInput(100);
    setEnergyOutput(120);
    setNetEnergyGain(0);
    setEroi(0);
    setIsCalculated(false);
    setError('');
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    const data = [];
    for (let i = 50; i <= 200; i += 10) {
      const simulatedNEG = i - energyInput;
      data.push({ output: i, neg: parseFloat(simulatedNEG.toFixed(2)) });
    }
    return data;
  }, [isCalculated, energyInput]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Energy Balance Inputs (in consistent units)</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Energy Input (e.g., Joules, kWh, Calories)</span></label>
              <input type="number" value={energyInput} onChange={(e) => setEnergyInput(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 100" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Energy Output (e.g., Joules, kWh, Calories)</span></label>
              <input type="number" value={energyOutput} onChange={(e) => setEnergyOutput(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 120" />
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
                        <p>The Energy Balance Calculator helps assess the efficiency and viability of energy systems by calculating Net Energy Gain (NEG) and Energy Return on Investment (EROI).</p>
                        <p>Energy balance is a fundamental concept in ecology and energy studies, referring to the relationship between energy inputs and outputs in a system.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Net Energy Gain (NEG) = Energy Output - Energy Input</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Energy Return on Investment (EROI) = Energy Output / Energy Input</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateEnergyBalance} className="btn btn-primary w-full btn-lg">
                 Calculate Energy Balance
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to calculate energy balance metrics</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Energy Balance Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Net Energy Gain (NEG):</span>
                    <span className="font-bold text-primary">{netEnergyGain}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Energy Return on Investment (EROI):</span>
                    <span className="font-bold text-accent">{eroi}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Net Energy Gain vs. Energy Output</h3>
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="output" label={{ value: "Energy Output", position: "insideBottom", offset: 0 }} stroke="#6B7280" />
                      <YAxis label={{ value: "Net Energy Gain", angle: -90, position: "insideLeft" }} stroke="#6B7280" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#1F2937', 
                          border: '1px solid #374151',
                          borderRadius: '8px',
                          color: '#F9FAFB'
                        }}
                      />
                      <Legend />
                      <Line 
                        type="monotone" 
                        dataKey="neg" 
                        stroke="#10B981" 
                        strokeWidth={3}
                        activeDot={{ r: 8, fill: '#059669', stroke: '#047857' }}
                        dot={{ fill: '#10B981', stroke: '#059669', strokeWidth: 2, r: 4 }}
                      />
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