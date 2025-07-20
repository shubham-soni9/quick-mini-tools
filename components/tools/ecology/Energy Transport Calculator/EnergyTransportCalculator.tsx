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

export default function EnergyTransportCalculator() {
  const [initialEnergy, setInitialEnergy] = useState<number>(1000); // units of energy
  const [distance, setDistance] = useState<number>(100); // km
  const [lossRatePerKm, setLossRatePerKm] = useState<number>(0.01); // % per km
  const [energyLost, setEnergyLost] = useState<number>(0);
  const [transportEfficiency, setTransportEfficiency] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);

  const calculateEnergyTransport = () => {
    if (initialEnergy <= 0 || distance < 0 || lossRatePerKm < 0 || lossRatePerKm >= 1) {
      setError('Initial energy must be positive. Distance and loss rate must be non-negative. Loss rate must be less than 1.');
      setIsCalculated(false);
      return;
    }
    setError('');

    // Energy Lost = Initial Energy * (Loss Rate Per Km * Distance)
    const calculatedEnergyLost = initialEnergy * (lossRatePerKm * distance);
    setEnergyLost(parseFloat(calculatedEnergyLost.toFixed(2)));

    // Transport Efficiency = ((Initial Energy - Energy Lost) / Initial Energy) * 100
    const calculatedTransportEfficiency = ((initialEnergy - calculatedEnergyLost) / initialEnergy) * 100;
    setTransportEfficiency(parseFloat(calculatedTransportEfficiency.toFixed(2)));

    setIsCalculated(true);
  };

  const clearAll = () => {
    setInitialEnergy(1000);
    setDistance(100);
    setLossRatePerKm(0.01);
    setEnergyLost(0);
    setTransportEfficiency(0);
    setIsCalculated(false);
    setError('');
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    const data = [];
    for (let i = 0; i <= 500; i += 50) {
      const simulatedEnergyLost = initialEnergy * (lossRatePerKm * i);
      data.push({ distance: i, energyLost: parseFloat(simulatedEnergyLost.toFixed(2)) });
    }
    return data;
  }, [isCalculated, initialEnergy, lossRatePerKm]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Energy Transport Inputs (in consistent units)</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Initial Energy (e.g., kWh, Joules)</span></label>
              <input type="number" value={initialEnergy} onChange={(e) => setInitialEnergy(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1000" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Transport Distance (km)</span></label>
              <input type="number" value={distance} onChange={(e) => setDistance(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 100" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Energy Loss Rate Per Km (% as decimal)</span></label>
              <input type="number" value={lossRatePerKm} onChange={(e) => setLossRatePerKm(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.01 (for 1% loss per km)" step="0.001" min="0" max="0.99" />
              <label className="label">
                <span className="label-text-alt">e.g., 0.01 for 1% loss per km.</span>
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
                        <p>The Energy Transport Calculator estimates the energy lost during the transmission or transportation of energy over a given distance, and calculates the overall transport efficiency.</p>
                        <p>Energy transport refers to the movement of energy from its source of production to its point of consumption, often involving losses due to resistance, friction, or heat dissipation.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Energy Lost = Initial Energy * (Loss Rate Per Km * Distance)</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Transport Efficiency (%) = ((Initial Energy - Energy Lost) / Initial Energy) * 100</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateEnergyTransport} className="btn btn-primary w-full btn-lg">
                 Calculate Transport Metrics
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to estimate energy transport metrics</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Energy Transport Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Energy Lost:</span>
                    <span className="font-bold text-primary">{energyLost}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Transport Efficiency:</span>
                    <span className="font-bold text-accent">{transportEfficiency}%</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Energy Lost vs. Transport Distance</h3>
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="distance" label={{ value: "Transport Distance (km)", position: "insideBottom", offset: 0 }} />
                      <YAxis label={{ value: "Energy Lost", angle: -90, position: "insideLeft" }} />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="energyLost" stroke="hsl(var(--p))" activeDot={{ r: 8 }} />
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