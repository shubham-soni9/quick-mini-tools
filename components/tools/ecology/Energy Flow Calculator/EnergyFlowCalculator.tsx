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

export default function EnergyFlowCalculator() {
  const [producerEnergy, setProducerEnergy] = useState<number>(10000); // units of energy
  const [trophicLevels, setTrophicLevels] = useState<number>(3); // number of levels
  const [transferEfficiency, setTransferEfficiency] = useState<number>(10); // percentage
  const [energyAtEachLevel, setEnergyAtEachLevel] = useState<number[]>([]);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);

  const calculateEnergyFlow = async () => {
    if (producerEnergy <= 0 || trophicLevels <= 0 || transferEfficiency <= 0 || transferEfficiency > 100) {
      setError('Producer energy must be positive. Trophic levels must be positive. Transfer efficiency must be between 1 and 100.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    const energyLevels: number[] = [];
    let currentEnergy = producerEnergy;
    energyLevels.push(currentEnergy);

    for (let i = 1; i < trophicLevels; i++) {
      currentEnergy = currentEnergy * (transferEfficiency / 100);
      energyLevels.push(currentEnergy);
    }
    setEnergyAtEachLevel(energyLevels.map(e => parseFloat(e.toFixed(2))));
    setIsCalculated(true);
    setIsChartLoading(true);

    // Calculate chart data asynchronously to prevent UI blocking
    setTimeout(() => {
      const data = energyLevels.map((energy, index) => ({
        name: `Level ${index + 1}`,
        energy: parseFloat(energy.toFixed(2)),
      }));
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setProducerEnergy(10000);
    setTrophicLevels(3);
    setTransferEfficiency(10);
    setEnergyAtEachLevel([]);
    setIsCalculated(false);
    setError('');
    setChartData([]);
    setIsChartLoading(false);
  };

  const [chartData, setChartData] = useState<Array<{name: string, energy: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Energy Flow Inputs (in consistent units)</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Producer Energy (e.g., kcal, Joules)</span></label>
              <input type="number" value={producerEnergy} onChange={(e) => setProducerEnergy(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10000" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Number of Trophic Levels</span></label>
              <input type="number" value={trophicLevels} onChange={(e) => setTrophicLevels(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 3" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Energy Transfer Efficiency (%)</span></label>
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
                        <p>The Energy Flow Calculator simulates the transfer of energy between trophic levels in an ecosystem, based on the initial energy at the producer level and a specified transfer efficiency (e.g., the 10% rule).</p>
                        <p>Energy flow is a fundamental concept in ecology, describing the movement of energy through an ecosystem, typically from producers to consumers.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Energy at next trophic level = Energy at current trophic level * (Transfer Efficiency / 100)</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateEnergyFlow} className="btn btn-primary w-full btn-lg">
                 Calculate Energy Flow
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to simulate energy transfer</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Energy at Each Trophic Level</h3>
                <div className="space-y-3 mt-2">
                  {energyAtEachLevel.map((energy, index) => (
                    <div key={index} className="flex justify-between items-center text-lg">
                      <span className="text-base-content/70">Level {index + 1}:</span>
                      <span className="font-bold text-primary">{energy}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Energy Pyramid</h3>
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
                        <XAxis type="number" label={{ value: "Energy (units)", position: "insideBottom", offset: 0 }} />
                        <YAxis type="category" dataKey="name" width={100} />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="energy" fill="#10b981" />
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex items-center justify-center h-full text-base-content/60">
                      Click "Calculate Energy Flow" to generate chart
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