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

export default function SteelBeamCalculator() {
  const [spanLength, setSpanLength] = useState<number>(0); // feet
  const [uniformLoad, setUniformLoad] = useState<number>(0); // lbs/ft
  const [beamDepth, setBeamDepth] = useState<number>(0); // inches
  const [beamWidth, setBeamWidth] = useState<number>(0); // inches
  const [yieldStrength, setYieldStrength] = useState<number>(50); // ksi (kilopounds per square inch)

  const [results, setResults] = useState({
    maxBendingMoment: 0,
    requiredSectionModulus: 0,
    actualSectionModulus: 0,
    actualBendingStress: 0,
    isSafe: false,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateSteelBeam = () => {
    if (spanLength <= 0 || uniformLoad < 0 || beamDepth <= 0 || beamWidth <= 0 || yieldStrength <= 0) {
      setError('Please enter valid positive numbers for all fields.');
      setIsCalculated(false);
      return;
    }

    setError('');

    // Convert span length to inches for consistent units
    const spanLengthInches = spanLength * 12;

    // Convert uniform load to lbs/inch for consistent units
    const uniformLoadLbsPerInch = uniformLoad / 12;

    // Max Bending Moment for a simply supported beam with uniform load: M = (w * L^2) / 8
    // w is in lbs/inch, L is in inches, so M will be in lbs-inches
    const maxBendingMoment = (uniformLoadLbsPerInch * Math.pow(spanLengthInches, 2)) / 8;

    // Required Section Modulus: S_req = M / F_y (where F_y is yield strength in psi)
    // Convert yield strength from ksi to psi
    const yieldStrengthPsi = yieldStrength * 1000;
    const requiredSectionModulus = maxBendingMoment / yieldStrengthPsi;

    // Actual Section Modulus for a rectangular beam: S = (b * h^2) / 6
    const actualSectionModulus = (beamWidth * Math.pow(beamDepth, 2)) / 6;

    // Actual Bending Stress: f_b = M / S_actual
    const actualBendingStress = maxBendingMoment / actualSectionModulus;

    const isSafe = actualBendingStress <= yieldStrengthPsi; // Simplified check, typically uses allowable stress or factored resistance

    setResults({
      maxBendingMoment: parseFloat(maxBendingMoment.toFixed(2)),
      requiredSectionModulus: parseFloat(requiredSectionModulus.toFixed(2)),
      actualSectionModulus: parseFloat(actualSectionModulus.toFixed(2)),
      actualBendingStress: parseFloat(actualBendingStress.toFixed(2)),
      isSafe: isSafe,
    });
    setIsCalculated(true);
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Required Section Modulus (in³)', value: results.requiredSectionModulus },
      { name: 'Actual Section Modulus (in³)', value: results.actualSectionModulus },
    ];
  }, [isCalculated, results.requiredSectionModulus, results.actualSectionModulus]);

  const clearAll = () => {
    setSpanLength(0);
    setUniformLoad(0);
    setBeamDepth(0);
    setBeamWidth(0);
    setYieldStrength(50);
    setResults({
      maxBendingMoment: 0,
      requiredSectionModulus: 0,
      actualSectionModulus: 0,
      actualBendingStress: 0,
      isSafe: false,
    });
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Steel Beam Inputs</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Span Length (feet)</span></label>
              <input type="number" value={spanLength} onChange={(e) => setSpanLength(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 20" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Uniform Load (lbs/ft)</span></label>
              <input type="number" value={uniformLoad} onChange={(e) => setUniformLoad(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 500" />
              <label className="label">
                <span className="label-text-alt">Total uniformly distributed load on the beam</span>
              </label>
            </div>

            <div className="divider">Beam Dimensions (for rectangular section)</div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Beam Depth (inches)</span></label>
              <input type="number" value={beamDepth} onChange={(e) => setBeamDepth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 12" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Beam Width (inches)</span></label>
              <input type="number" value={beamWidth} onChange={(e) => setBeamWidth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 6" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Steel Yield Strength (ksi)</span></label>
              <input type="number" value={yieldStrength} onChange={(e) => setYieldStrength(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 50 (for A992 steel)" />
              <label className="label">
                <span className="label-text-alt">Yield strength of the steel in kilopounds per square inch</span>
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
                        <p>This calculator provides a simplified estimation for steel beam sizing based on span, uniform load, and beam dimensions. It calculates the required and actual section modulus and checks for bending stress. This tool is for preliminary estimates only and does not replace professional engineering design.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateSteelBeam} className="btn btn-primary w-full btn-lg">
                 Calculate Steel Beam
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter dimensions and loads to calculate steel beam properties</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Max Bending Moment:</span>
                    <span className="font-bold text-primary">{results.maxBendingMoment} lbs-in</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Required Section Modulus (S):</span>
                    <span className="font-bold text-accent">{results.requiredSectionModulus} in³</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Actual Section Modulus (S):</span>
                    <span className="font-bold text-info">{results.actualSectionModulus} in³</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Actual Bending Stress:</span>
                    <span className="font-bold text-warning">{results.actualBendingStress} psi</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Safety Check:</span>
                    <span className={`font-bold ${results.isSafe ? 'text-success' : 'text-error'}`}>
                      {results.isSafe ? 'Safe (Stress <= Yield Strength)' : 'Unsafe (Stress > Yield Strength)'}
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
                        <Label value="Section Modulus (in³)" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip formatter={(value: number) => `${value.toFixed(2)} in³`} />
                      <Legend />
                      <Bar dataKey="value" name="Section Modulus" fill="hsl(var(--p))">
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