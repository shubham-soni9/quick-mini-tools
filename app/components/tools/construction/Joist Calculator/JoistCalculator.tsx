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

export default function JoistCalculator() {
  const [spanLength, setSpanLength] = useState<number>(0);
  const [joistSpacing, setJoistSpacing] = useState<number>(16); // Default to 16 inches on center
  const [joistDepth, setJoistDepth] = useState<number>(0);
  const [joistWidth, setJoistWidth] = useState<number>(0);
  const [materialType, setMaterialType] = useState<string>('wood'); // wood, engineered
  const [liveLoad, setLiveLoad] = useState<number>(40); // psf
  const [deadLoad, setDeadLoad] = useState<number>(10); // psf

  const [results, setResults] = useState({
    totalLoad: 0,
    requiredMomentOfInertia: 0,
    actualMomentOfInertia: 0,
    isSafe: false,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateJoist = () => {
    if (spanLength <= 0 || joistSpacing <= 0 || joistDepth <= 0 || joistWidth <= 0 || liveLoad <= 0 || deadLoad <= 0) {
      setError('Please enter valid positive numbers for all fields.');
      setIsCalculated(false);
      return;
    }

    setError('');

    const totalLoad = liveLoad + deadLoad; // psf

    // Simplified calculation for required Moment of Inertia (I) for deflection
    // This is a highly simplified example and does not replace engineering calculations.
    // For a uniformly distributed load, deflection = (5 * w * L^4) / (384 * E * I)
    // Where w = load per linear foot, L = span, E = Modulus of Elasticity, I = Moment of Inertia
    // We'll assume a target deflection limit (e.g., L/360) and a typical E for wood.
    // This is a placeholder and needs actual engineering formulas and material properties.
    const E = materialType === 'wood' ? 1200000 : 1800000; // psi (example values)
    const deflectionLimit = spanLength * 12 / 360; // inches
    const loadPerLinearFoot = (totalLoad * joistSpacing) / 12; // lbs/linear inch

    // Rearranging deflection formula to solve for I:
    // I = (5 * w * L^3) / (384 * E * deflectionLimit)
    const requiredMomentOfInertia = (5 * loadPerLinearFoot * Math.pow(spanLength * 12, 3)) / (384 * E * deflectionLimit);

    // Actual Moment of Inertia for a rectangular section (I = b*h^3 / 12)
    const actualMomentOfInertia = (joistWidth * Math.pow(joistDepth, 3)) / 12;

    const isSafe = actualMomentOfInertia >= requiredMomentOfInertia;

    setResults({
      totalLoad: parseFloat(totalLoad.toFixed(2)),
      requiredMomentOfInertia: parseFloat(requiredMomentOfInertia.toFixed(2)),
      actualMomentOfInertia: parseFloat(actualMomentOfInertia.toFixed(2)),
      isSafe: isSafe,
    });
    setIsCalculated(true);
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Required Moment of Inertia', value: results.requiredMomentOfInertia },
      { name: 'Actual Moment of Inertia', value: results.actualMomentOfInertia },
    ];
  }, [isCalculated, results.requiredMomentOfInertia, results.actualMomentOfInertia]);

  const clearAll = () => {
    setSpanLength(0);
    setJoistSpacing(16);
    setJoistDepth(0);
    setJoistWidth(0);
    setMaterialType('wood');
    setLiveLoad(40);
    setDeadLoad(10);
    setResults({ totalLoad: 0, requiredMomentOfInertia: 0, actualMomentOfInertia: 0, isSafe: false });
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Joist Inputs</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Span Length (feet)</span></label>
              <input type="number" value={spanLength} onChange={(e) => setSpanLength(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 12" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Joist Spacing (inches on center)</span></label>
              <input type="number" value={joistSpacing} onChange={(e) => setJoistSpacing(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 16" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Joist Depth (inches)</span></label>
              <input type="number" value={joistDepth} onChange={(e) => setJoistDepth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 9.25 (for 2x10)" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Joist Width (inches)</span></label>
              <input type="number" value={joistWidth} onChange={(e) => setJoistWidth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1.5 (for 2x material)" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Material Type</span></label>
              <select className="select select-bordered w-full" value={materialType} onChange={(e) => setMaterialType(e.target.value)}>
                <option value="wood">Wood (Lumber)</option>
                <option value="engineered">Engineered Wood (I-Joist)</option>
              </select>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Live Load (psf)</span></label>
              <input type="number" value={liveLoad} onChange={(e) => setLiveLoad(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 40" />
              <label className="label">
                <span className="label-text-alt">Occupancy load in pounds per square foot</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Dead Load (psf)</span></label>
              <input type="number" value={deadLoad} onChange={(e) => setDeadLoad(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" />
              <label className="label">
                <span className="label-text-alt">Weight of structure and permanent fixtures in pounds per square foot</span>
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
                        <p>This calculator provides a simplified estimation for joist sizing based on span, spacing, and loads. It calculates the required and actual moment of inertia to check for deflection safety. This tool is for preliminary estimates only and does not replace professional engineering design.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateJoist} className="btn btn-primary w-full btn-lg">
                 Calculate Joist Requirements
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter dimensions and loads to calculate joist requirements</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Load:</span>
                    <span className="font-bold text-primary">{results.totalLoad} psf</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Required Moment of Inertia (I):</span>
                    <span className="font-bold text-accent">{results.requiredMomentOfInertia} in⁴</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Actual Moment of Inertia (I):</span>
                    <span className="font-bold text-info">{results.actualMomentOfInertia} in⁴</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Safety Check:</span>
                    <span className={`font-bold ${results.isSafe ? 'text-success' : 'text-error'}`}>
                      {results.isSafe ? 'Safe (Actual I >= Required I)' : 'Unsafe (Actual I < Required I)'}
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
                        <Label value="Moment of Inertia (in⁴)" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip formatter={(value: number) => `${value.toFixed(2)} in⁴`} />
                      <Legend />
                      <Bar dataKey="value" name="Moment of Inertia" fill="hsl(var(--p))">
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