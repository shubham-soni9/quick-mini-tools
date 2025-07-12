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

export default function BasalAreaCalculator() {
  // --- State Management ---
  const [dbh, setDbh] = useState<number | ''>(''); // Diameter at Breast Height
  const [result, setResult] = useState<number>(0);
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateBasalArea = () => {
    if (dbh === '' || isNaN(Number(dbh)) || Number(dbh) <= 0) {
      setError('Please enter a valid positive number for Diameter at Breast Height.');
      setIsCalculated(false);
      return;
    }
    setError('');
    const diameter = Number(dbh);
    // Formula for basal area: BA = π * (DBH/2)^2 or BA = π * (DBH^2) / 4
    const basalArea = Math.PI * Math.pow(diameter, 2) / 4;
    setResult(parseFloat(basalArea.toFixed(2)));
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Basal Area', value: result }
    ];
  }, [isCalculated, result]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setDbh('');
    setResult(0);
    setError('');
    setIsCalculated(false);
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Basal Area Calculation</h2>
            
            {/* DBH Input */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Diameter at Breast Height (DBH) in cm</span></label>
              <input
                type="number"
                value={dbh}
                onChange={(e) => setDbh(e.target.value === '' ? '' : Number(e.target.value))}
                className="input input-bordered w-full"
                placeholder="e.g., 30"
                min="0"
              />
              <label className="label">
                <span className="label-text-alt">Enter the diameter of the tree at breast height (1.37m or 4.5ft above ground).</span>
              </label>
            </div>
            
            {/* Action Buttons */}
            <div className="flex justify-end">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Clear All
                </button>
            </div>

            {/* About Section */}
            <div className="py-2">
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start px-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    About this tool
                </button>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>The Basal Area Calculator determines the cross-sectional area of a tree stem at breast height (typically 1.37 meters or 4.5 feet above ground). It's a fundamental measurement in forestry for assessing tree growth, stand density, and timber volume. This calculator simplifies the process by taking the Diameter at Breast Height (DBH) as input and applying the standard formula to provide the basal area.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Basal Area (m²) = π * (DBH/2)²</p>
                        <p>Understanding basal area is crucial for foresters and ecologists to make informed decisions about forest management, thinning operations, and ecological studies. A higher basal area generally indicates a denser stand of trees.</p>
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
              <button onClick={calculateBasalArea} className="btn btn-primary w-full btn-lg">
                 Calculate Basal Area
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter DBH to calculate the basal area</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculated Basal Area</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Basal Area:</span>
                    <span className="font-bold text-primary">{result.toFixed(2)} m²</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Chart Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Basal Area Visualization</h3>
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis>
                        <Label value="Basal Area (m²)" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip formatter={(value: number) => `${value.toFixed(2)} m²`} />
                      <Legend />
                      <Bar dataKey="value" name="Basal Area">
                        <Cell fill="hsl(var(--p))" /> {/* Primary color from DaisyUI */}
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