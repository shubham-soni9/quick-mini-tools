"use client";

import { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

const AngleCalculator = () => {
  // --- State Management ---
  const [sideA, setSideA] = useState<number>(3);
  const [sideB, setSideB] = useState<number>(4);
  const [sideC, setSideC] = useState<number>(5);
  const [angleA, setAngleA] = useState<number | null>(null);
  const [angleB, setAngleB] = useState<number | null>(null);
  const [angleC, setAngleC] = useState<number | null>(90);
  const [solveFor, setSolveFor] = useState<'sides' | 'angles'>('angles');

  // Outputs
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculate = () => {
    setError('');
    setIsCalculated(false);

    if (solveFor === 'angles') {
      if (sideA <= 0 || sideB <= 0 || sideC <= 0) {
        setError('All side lengths must be positive numbers.');
        return;
      }
      // Law of Cosines
      const cosA = (sideB * sideB + sideC * sideC - sideA * sideA) / (2 * sideB * sideC);
      const cosB = (sideA * sideA + sideC * sideC - sideB * sideB) / (2 * sideA * sideC);
      const cosC = (sideA * sideA + sideB * sideB - sideC * sideC) / (2 * sideA * sideB);

      if (cosA < -1 || cosA > 1 || cosB < -1 || cosB > 1 || cosC < -1 || cosC > 1) {
        setError("The given side lengths do not form a valid triangle.");
        return;
      }

      const angleA_rad = Math.acos(cosA);
      const angleB_rad = Math.acos(cosB);
      const angleC_rad = Math.acos(cosC);

      setAngleA(+(angleA_rad * 180 / Math.PI).toFixed(2));
      setAngleB(+(angleB_rad * 180 / Math.PI).toFixed(2));
      setAngleC(+(angleC_rad * 180 / Math.PI).toFixed(2));
    }
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated || angleA === null || angleB === null || angleC === null) return [];
    return [
      { name: 'Angle A', angle: angleA },
      { name: 'Angle B', angle: angleB },
      { name: 'Angle C', angle: angleC },
    ];
  }, [isCalculated, angleA, angleB, angleC]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setSideA(3);
    setSideB(4);
    setSideC(5);
    setAngleA(null);
    setAngleB(null);
    setAngleC(90);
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
            <h2 className="card-title">Triangle Properties</h2>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Side A</span>
              </label>
              <input 
                type="number" 
                value={sideA} 
                onChange={(e) => setSideA(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 3" 
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Side B</span>
              </label>
              <input 
                type="number" 
                value={sideB} 
                onChange={(e) => setSideB(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 4" 
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Side C</span>
              </label>
              <input 
                type="number" 
                value={sideC} 
                onChange={(e) => setSideC(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 5" 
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
                  <p>This calculator helps you find the angles of a triangle given the lengths of its three sides.</p>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Angle A = acos((B² + C² - A²) / 2BC)</p>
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
              <button onClick={calculate} className="btn btn-primary w-full btn-lg">
                Calculate Angles
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter side lengths to calculate the angles</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculated Angles</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Angle A:</span>
                    <span className="font-bold text-primary">{angleA}°</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Angle B:</span>
                    <span className="font-bold text-accent">{angleB}°</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Angle C:</span>
                    <span className="font-bold text-accent">{angleC}°</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Angle Visualization</h3>
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip formatter={(value: number) => `${value.toLocaleString()}°`} />
                      <Legend />
                      <Bar dataKey="angle" name="Angle (degrees)">
                        <Cell fill="hsl(var(--p))" />
                        <Cell fill="hsl(var(--a))" />
                        <Cell fill="hsl(var(--s))" />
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

export default AngleCalculator;