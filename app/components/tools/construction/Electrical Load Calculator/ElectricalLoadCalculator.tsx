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

export default function ElectricalLoadCalculator() {
  const [voltage, setVoltage] = useState<number>(120); // Volts
  const [current, setCurrent] = useState<number>(0); // Amperes
  const [powerFactor, setPowerFactor] = useState<number>(1); // For AC circuits
  const [numPhases, setNumPhases] = useState<number>(1); // 1 for single-phase, 3 for three-phase

  const [results, setResults] = useState({
    apparentPower: 0,
    realPower: 0,
    reactivePower: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateElectricalLoad = () => {
    if (voltage <= 0 || current < 0 || powerFactor < 0 || powerFactor > 1 || (numPhases !== 1 && numPhases !== 3)) {
      setError('Please enter valid positive numbers for Voltage, non-negative for Current, Power Factor between 0 and 1, and 1 or 3 for Phases.');
      setIsCalculated(false);
      return;
    }

    setError('');

    let apparentPower = 0;
    if (numPhases === 1) {
      apparentPower = voltage * current; // VA
    } else if (numPhases === 3) {
      apparentPower = Math.sqrt(3) * voltage * current; // VA
    }

    const realPower = apparentPower * powerFactor; // Watts
    const reactivePower = apparentPower * Math.sin(Math.acos(powerFactor)); // VAR

    setResults({
      apparentPower: parseFloat(apparentPower.toFixed(2)),
      realPower: parseFloat(realPower.toFixed(2)),
      reactivePower: parseFloat(reactivePower.toFixed(2)),
    });
    setIsCalculated(true);
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Real Power (Watts)', value: results.realPower },
      { name: 'Reactive Power (VAR)', value: results.reactivePower },
      { name: 'Apparent Power (VA)', value: results.apparentPower },
    ];
  }, [isCalculated, results.realPower, results.reactivePower, results.apparentPower]);

  const clearAll = () => {
    setVoltage(120);
    setCurrent(0);
    setPowerFactor(1);
    setNumPhases(1);
    setResults({
      apparentPower: 0,
      realPower: 0,
      reactivePower: 0,
    });
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Electrical Load Inputs</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Voltage (Volts)</span></label>
              <input type="number" value={voltage} onChange={(e) => setVoltage(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 120 or 240" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Current (Amperes)</span></label>
              <input type="number" value={current} onChange={(e) => setCurrent(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 15" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Power Factor (0 to 1)</span></label>
              <input type="number" value={powerFactor} onChange={(e) => setPowerFactor(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.8 for inductive loads, 1 for resistive" step="0.01" />
              <label className="label">
                <span className="label-text-alt">Ratio of real power to apparent power (1 for purely resistive loads)</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Number of Phases</span></label>
              <select className="select select-bordered w-full" value={numPhases} onChange={(e) => setNumPhases(Number(e.target.value))}>
                <option value={1}>Single-Phase</option>
                <option value={3}>Three-Phase</option>
              </select>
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
                        <p>This calculator helps determine various electrical load parameters like apparent power, real power, and reactive power based on voltage, current, power factor, and number of phases. Essential for electrical system design and energy management.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateElectricalLoad} className="btn btn-primary w-full btn-lg">
                 Calculate Electrical Load
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter electrical parameters to calculate loads</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Apparent Power (S):</span>
                    <span className="font-bold text-primary">{results.apparentPower} VA</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Real Power (P):</span>
                    <span className="font-bold text-accent">{results.realPower} Watts</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Reactive Power (Q):</span>
                    <span className="font-bold text-info">{results.reactivePower} VAR</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis>
                        <Label value="Power (VA/Watts/VAR)" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip formatter={(value: number, name: string) => `${value.toFixed(2)} ${name.includes('Apparent') ? 'VA' : name.includes('Real') ? 'Watts' : 'VAR'}`} />
                      <Legend />
                      <Bar dataKey="value" name="Power" fill="hsl(var(--p))">
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={index === 0 ? 'hsl(var(--wa))' : index === 1 ? 'hsl(var(--su))' : 'hsl(var(--sf))'} />
                        ))}
                      </Bar>
                    </BarChart>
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