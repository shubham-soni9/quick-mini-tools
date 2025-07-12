"use client";

import { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

const ColumnCalculator = () => {
  // --- State Management ---
  const [columnLength, setColumnLength] = useState<number>(10); // in feet
  const [youngsModulus, setYoungsModulus] = useState<number>(29000000); // in psi (for steel)
  const [momentOfInertia, setMomentOfInertia] = useState<number>(100); // in in^4
  const [endCondition, setEndCondition] = useState<'pinned-pinned' | 'fixed-free' | 'fixed-pinned' | 'fixed-fixed'>('pinned-pinned');

  // Outputs
  const [criticalBucklingLoad, setCriticalBucklingLoad] = useState<string | null>(null);
  const [effectiveLengthFactor, setEffectiveLengthFactor] = useState<number | null>(null);
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateBucklingLoad = () => {
    setError('');
    setIsCalculated(false);

    // Input validation
    if (columnLength <= 0 || youngsModulus <= 0 || momentOfInertia <= 0) {
      setError('All input values must be positive numbers.');
      return;
    }

    // Determine effective length factor (K) based on end conditions
    let K: number;
    switch (endCondition) {
      case 'pinned-pinned':
        K = 1.0;
        break;
      case 'fixed-free':
        K = 2.0;
        break;
      case 'fixed-pinned':
        K = 0.7;
        break;
      case 'fixed-fixed':
        K = 0.5;
        break;
      default:
        setError('Invalid end condition selected.');
        return;
    }
    setEffectiveLengthFactor(K);

    // Convert column length to inches for consistency with E and I units
    const L_in = columnLength * 12; // Length in inches

    // Euler's Critical Buckling Load Formula: P_cr = (pi^2 * E * I) / (K * L)^2
    const P_cr = (Math.PI * Math.PI * youngsModulus * momentOfInertia) / (Math.pow(K * L_in, 2));

    setCriticalBucklingLoad(P_cr.toFixed(2));
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated || !criticalBucklingLoad) return [];
    return [
      { name: 'Critical Buckling Load', value: Number(criticalBucklingLoad), color: 'hsl(var(--p))' },
    ];
  }, [isCalculated, criticalBucklingLoad]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setColumnLength(10);
    setYoungsModulus(29000000);
    setMomentOfInertia(100);
    setEndCondition('pinned-pinned');
    setCriticalBucklingLoad(null);
    setEffectiveLengthFactor(null);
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
            <h2 className="card-title">Column Properties</h2>
            
            {/* Column Length */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Column Length (feet)</span>
              </label>
              <input 
                type="number" 
                value={columnLength} 
                onChange={(e) => setColumnLength(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 10" 
                min="0"
              />
            </div>

            {/* End Condition */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Column End Conditions</span>
              </label>
              <select 
                value={endCondition} 
                onChange={(e) => setEndCondition(e.target.value as 'pinned-pinned' | 'fixed-free' | 'fixed-pinned' | 'fixed-fixed')} 
                className="select select-bordered w-full"
              >
                <option value="pinned-pinned">Pinned-Pinned (K=1.0)</option>
                <option value="fixed-free">Fixed-Free (K=2.0)</option>
                <option value="fixed-pinned">Fixed-Pinned (K=0.7)</option>
                <option value="fixed-fixed">Fixed-Fixed (K=0.5)</option>
              </select>
            </div>

            <h3 className="card-title mt-6">Material Properties</h3>
            {/* Young's Modulus */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Young's Modulus (E) (psi)</span>
                <span className="label-text-alt text-base-content/60">e.g., Steel: 29,000,000</span>
              </label>
              <input 
                type="number" 
                value={youngsModulus} 
                onChange={(e) => setYoungsModulus(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 29000000" 
                min="0"
              />
            </div>

            {/* Moment of Inertia */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Moment of Inertia (I) (in⁴)</span>
                <span className="label-text-alt text-base-content/60">Depends on column cross-section</span>
              </label>
              <input 
                type="number" 
                value={momentOfInertia} 
                onChange={(e) => setMomentOfInertia(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 100" 
                min="0"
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
                  <p>This calculator determines the critical buckling load for a slender column using Euler's formula, based on its length, material properties, and end conditions.</p>
                  <ul className="list-disc list-inside">
                    <li><strong>Column Length:</strong> The unsupported length of the column.</li>
                    <li><strong>Young's Modulus (E):</strong> A measure of the stiffness of the column material.</li>
                    <li><strong>Moment of Inertia (I):</strong> A measure of the column's cross-sectional resistance to bending.</li>
                    <li><strong>End Condition (K):</strong> Describes how the ends of the column are supported, affecting its effective length.</li>
                  </ul>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Euler's Formula: P_cr = (π²EI) / (KL)²</p>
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
              <button onClick={calculateBucklingLoad} className="btn btn-primary w-full btn-lg">
                Calculate Buckling Load
              </button>
              {error && <p className="text-sm text-error text-center mt-2">Error: {error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter column details to calculate its critical buckling load</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculated Column Properties</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Effective Length Factor (K):</span>
                    <span className="font-bold text-primary">{effectiveLengthFactor}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Critical Buckling Load (P_cr):</span>
                    <span className="font-bold text-accent">{criticalBucklingLoad} lbs</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Critical Load Visualization</h3>
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip formatter={(value: number) => `${value.toLocaleString()} lbs`} />
                      <Legend />
                      <Bar dataKey="value" name="Critical Load">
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

export default ColumnCalculator;