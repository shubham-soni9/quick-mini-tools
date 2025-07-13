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

export default function PanelBoardCalculator() {
  const [mainBreakerAmps, setMainBreakerAmps] = useState<number>(100); // Amperes
  const [num15AmpCircuits, setNum15AmpCircuits] = useState<number>(0);
  const [num20AmpCircuits, setNum20AmpCircuits] = useState<number>(0);
  const [num30AmpCircuits, setNum30AmpCircuits] = useState<number>(0);
  const [num50AmpCircuits, setNum50AmpCircuits] = useState<number>(0);
  const [voltage, setVoltage] = useState<number>(240); // Volts (for main service)

  const [results, setResults] = useState({
    totalCalculatedLoad: 0,
    availableCapacity: 0,
    isAdequate: false,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculatePanelBoard = () => {
    if (mainBreakerAmps <= 0 || num15AmpCircuits < 0 || num20AmpCircuits < 0 || num30AmpCircuits < 0 || num50AmpCircuits < 0 || voltage <= 0) {
      setError('Please enter valid positive numbers for Main Breaker Amps and Voltage, and non-negative for number of circuits.');
      setIsCalculated(false);
      return;
    }

    setError('');

    // Simplified load calculation (not NEC compliant, for estimation only)
    // Assuming 80% of breaker rating for continuous loads
    const load15Amp = num15AmpCircuits * 15 * 0.8; // Amps
    const load20Amp = num20AmpCircuits * 20 * 0.8; // Amps
    const load30Amp = num30AmpCircuits * 30 * 0.8; // Amps
    const load50Amp = num50AmpCircuits * 50 * 0.8; // Amps

    const totalCalculatedLoad = load15Amp + load20Amp + load30Amp + load50Amp;
    const availableCapacity = mainBreakerAmps - totalCalculatedLoad;
    const isAdequate = availableCapacity >= 0; // Panel is adequate if available capacity is non-negative

    setResults({
      totalCalculatedLoad: parseFloat(totalCalculatedLoad.toFixed(2)),
      availableCapacity: parseFloat(availableCapacity.toFixed(2)),
      isAdequate: isAdequate,
    });
    setIsCalculated(true);
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Total Calculated Load (Amps)', value: results.totalCalculatedLoad },
      { name: 'Main Breaker Capacity (Amps)', value: mainBreakerAmps },
    ];
  }, [isCalculated, results.totalCalculatedLoad, mainBreakerAmps]);

  const clearAll = () => {
    setMainBreakerAmps(100);
    setNum15AmpCircuits(0);
    setNum20AmpCircuits(0);
    setNum30AmpCircuits(0);
    setNum50AmpCircuits(0);
    setVoltage(240);
    setResults({
      totalCalculatedLoad: 0,
      availableCapacity: 0,
      isAdequate: false,
    });
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Panel Board Inputs</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Main Breaker Amps</span></label>
              <input type="number" value={mainBreakerAmps} onChange={(e) => setMainBreakerAmps(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 100, 150, 200" />
              <label className="label">
                <span className="label-text-alt">Rating of the main circuit breaker in the panel</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Number of 15 Amp Circuits</span></label>
              <input type="number" value={num15AmpCircuits} onChange={(e) => setNum15AmpCircuits(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Number of 20 Amp Circuits</span></label>
              <input type="number" value={num20AmpCircuits} onChange={(e) => setNum20AmpCircuits(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 3" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Number of 30 Amp Circuits</span></label>
              <input type="number" value={num30AmpCircuits} onChange={(e) => setNum30AmpCircuits(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Number of 50 Amp Circuits</span></label>
              <input type="number" value={num50AmpCircuits} onChange={(e) => setNum50AmpCircuits(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">System Voltage (Volts)</span></label>
              <input type="number" value={voltage} onChange={(e) => setVoltage(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 120, 240" />
              <label className="label">
                <span className="label-text-alt">Voltage of the main electrical service (e.g., 240V for residential)</span>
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
                        <p>This calculator provides a simplified estimation of the total electrical load on a panel board based on the number and amperage of its circuits. It helps assess if the main breaker capacity is adequate for the connected loads. This tool is for preliminary estimates only and does not replace professional electrical design or local code compliance.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculatePanelBoard} className="btn btn-primary w-full btn-lg">
                 Calculate Panel Board
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter panel board details to calculate load requirements</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Calculated Load:</span>
                    <span className="font-bold text-primary">{results.totalCalculatedLoad} Amps</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Available Capacity:</span>
                    <span className="font-bold text-accent">{results.availableCapacity} Amps</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Panel Adequacy:</span>
                    <span className={`font-bold ${results.isAdequate ? 'text-success' : 'text-error'}`}>
                      {results.isAdequate ? 'Adequate' : 'Inadequate (Load Exceeds Capacity)'}
                    </span>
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
                        <Label value="Amperes" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip formatter={(value: number) => `${value.toFixed(2)} Amps`} />
                      <Legend />
                      <Bar dataKey="value" name="Amps" fill="hsl(var(--p))">
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={index === 0 ? 'hsl(var(--wa))' : 'hsl(var(--su))'} />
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