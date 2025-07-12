"use client";

import { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

const ActivationEnergyCalculator = () => {
  // --- State Management ---
  const [k1, setK1] = useState<number>(0.0001);
  const [t1, setT1] = useState<number>(298);
  const [k2, setK2] = useState<number>(0.0002);
  const [t2, setT2] = useState<number>(308);
  const R = 8.314; // Gas constant in J/(mol*K)

  // Outputs
  const [activationEnergy, setActivationEnergy] = useState<number | null>(null);
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateActivationEnergy = () => {
    setError('');
    setIsCalculated(false);

    if (k1 <= 0 || k2 <= 0 || t1 <= 0 || t2 <= 0) {
      setError('Rate constants and temperatures must be positive numbers.');
      return;
    }
    if (t1 === t2) {
        setError('Temperatures T1 and T2 must be different.');
        return;
    }

    const ea = -(R * Math.log(k2 / k1)) / ((1 / t2) - (1 / t1));

    setActivationEnergy(ea);
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated || activationEnergy === null) return [];
    return [
      { name: 'Activation Energy', value: activationEnergy / 1000 } // in kJ/mol
    ];
  }, [isCalculated, activationEnergy]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setK1(0.0001);
    setT1(298);
    setK2(0.0002);
    setT2(308);
    setActivationEnergy(null);
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Arrhenius Equation Parameters</h2>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Rate Constant k1</span>
              </label>
              <input 
                type="number" 
                value={k1} 
                onChange={(e) => setK1(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 0.0001" 
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Temperature T1 (Kelvin)</span>
              </label>
              <input 
                type="number" 
                value={t1} 
                onChange={(e) => setT1(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 298" 
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Rate Constant k2</span>
              </label>
              <input 
                type="number" 
                value={k2} 
                onChange={(e) => setK2(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 0.0002" 
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Temperature T2 (Kelvin)</span>
              </label>
              <input 
                type="number" 
                value={t2} 
                onChange={(e) => setT2(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 308" 
              />
            </div>
            
            {/* Action Buttons */}
            <div className="flex justify-end">
              <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                Clear All
              </button>
            </div>

            {/* About Section */}
            <div className="py-2">
              <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start px-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
                About this tool
              </button>
              {showAbout && (
                <div className="text-sm text-base-content/70 p-2 space-y-2">
                  <p>This calculator determines the activation energy of a reaction using the two-point form of the Arrhenius equation.</p>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Ea = -R * ln(k2/k1) / (1/T2 - 1/T1)</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Charts */}
        <div className="flex-1 space-y-4 lg:pl-4">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateActivationEnergy} className="btn btn-primary w-full btn-lg">
                Calculate Activation Energy
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter reaction data to calculate the activation energy</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && activationEnergy !== null && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculated Activation Energy</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Activation Energy (Ea):</span>
                    <span className="font-bold text-primary">{(activationEnergy / 1000).toFixed(2)} kJ/mol</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70"></span>
                    <span className="font-bold text-accent">{activationEnergy.toFixed(2)} J/mol</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Activation Energy Visualization</h3>
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip formatter={(value: number) => `${value.toLocaleString()} kJ/mol`} />
                      <Legend />
                      <Bar dataKey="value" name="Activation Energy (kJ/mol)">
                        <Cell fill="hsl(var(--p))" />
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
};

export default ActivationEnergyCalculator;
