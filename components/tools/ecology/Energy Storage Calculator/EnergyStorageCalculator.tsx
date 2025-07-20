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

export default function EnergyStorageCalculator() {
  const [capacity, setCapacity] = useState<number>(100); // kWh
  const [chargeEfficiency, setChargeEfficiency] = useState<number>(0.9); // 0-1
  const [dischargeEfficiency, setDischargeEfficiency] = useState<number>(0.9); // 0-1
  const [totalStoredEnergy, setTotalStoredEnergy] = useState<number>(0);
  const [roundTripEfficiency, setRoundTripEfficiency] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);

  const calculateEnergyStorage = () => {
    if (capacity <= 0 || chargeEfficiency <= 0 || chargeEfficiency > 1 || dischargeEfficiency <= 0 || dischargeEfficiency > 1) {
      setError('Capacity must be positive. Efficiencies must be between 0 and 1.');
      setIsCalculated(false);
      return;
    }
    setError('');

    // Total Stored Energy = Capacity * Charge Efficiency
    const calculatedTotalStoredEnergy = capacity * chargeEfficiency;
    setTotalStoredEnergy(parseFloat(calculatedTotalStoredEnergy.toFixed(2)));

    // Round-Trip Efficiency = Charge Efficiency * Discharge Efficiency
    const calculatedRoundTripEfficiency = chargeEfficiency * dischargeEfficiency;
    setRoundTripEfficiency(parseFloat(calculatedRoundTripEfficiency.toFixed(2)));

    setIsCalculated(true);
  };

  const clearAll = () => {
    setCapacity(100);
    setChargeEfficiency(0.9);
    setDischargeEfficiency(0.9);
    setTotalStoredEnergy(0);
    setRoundTripEfficiency(0);
    setIsCalculated(false);
    setError('');
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    const data = [];
    for (let i = 10; i <= 500; i += 50) {
      const simulatedStoredEnergy = i * chargeEfficiency;
      data.push({ capacity: i, storedEnergy: parseFloat(simulatedStoredEnergy.toFixed(2)) });
    }
    return data;
  }, [isCalculated, chargeEfficiency]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Energy Storage Inputs</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Rated Storage Capacity (kWh)</span></label>
              <input type="number" value={capacity} onChange={(e) => setCapacity(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 100" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Charge Efficiency (0-1)</span></label>
              <input type="number" value={chargeEfficiency} onChange={(e) => setChargeEfficiency(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.9" step="0.01" min="0" max="1" />
              <label className="label">
                <span className="label-text-alt">e.g., 0.9 for 90% efficiency.</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Discharge Efficiency (0-1)</span></label>
              <input type="number" value={dischargeEfficiency} onChange={(e) => setDischargeEfficiency(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.9" step="0.01" min="0" max="1" />
              <label className="label">
                <span className="label-text-alt">e.g., 0.9 for 90% efficiency.</span>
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
                        <p>The Energy Storage Calculator estimates the actual energy stored in a system and its overall round-trip efficiency, based on its rated capacity and charging/discharging efficiencies.</p>
                        <p>Energy storage is the capture of energy produced at one time for use at a later time. It is crucial for integrating intermittent renewable energy sources like solar and wind into the grid.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Total Stored Energy = Rated Capacity * Charge Efficiency</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Round-Trip Efficiency = Charge Efficiency * Discharge Efficiency</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateEnergyStorage} className="btn btn-primary w-full btn-lg">
                 Calculate Storage Metrics
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to estimate energy storage metrics</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Energy Storage Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Stored Energy:</span>
                    <span className="font-bold text-primary">{totalStoredEnergy} kWh</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Round-Trip Efficiency:</span>
                    <span className="font-bold text-accent">{roundTripEfficiency * 100}%</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Total Stored Energy vs. Rated Capacity</h3>
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="capacity" label={{ value: "Rated Capacity (kWh)", position: "insideBottom", offset: 0 }} />
                      <YAxis label={{ value: "Total Stored Energy (kWh)", angle: -90, position: "insideLeft" }} />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="storedEnergy" stroke="hsl(var(--p))" activeDot={{ r: 8 }} />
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