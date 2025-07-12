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

export default function TreeDiameterCalculator() {
  // --- State Management ---
  const [circumference, setCircumference] = useState<number | ''>('');
  const [result, setResult] = useState<number>(0);
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateTreeDiameter = () => {
    if (circumference === '' || isNaN(Number(circumference)) || Number(circumference) <= 0) {
      setError('Please enter a valid positive number for Tree Circumference.');
      setIsCalculated(false);
      return;
    }
    setError('');

    const circ = Number(circumference);
    // Formula for diameter: Diameter = Circumference / π
    const diameter = circ / Math.PI;

    setResult(parseFloat(diameter.toFixed(2)));
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Estimated Diameter', value: result }
    ];
  }, [isCalculated, result]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setCircumference('');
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
            <h2 className="card-title">Tree Diameter Calculation</h2>
            
            {/* Circumference Input */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Tree Circumference (cm)</span></label>
              <input
                type="number"
                value={circumference}
                onChange={(e) => setCircumference(e.target.value === '' ? '' : Number(e.target.value))}
                className="input input-bordered w-full"
                placeholder="e.g., 150"
                min="0"
              />
              <label className="label">
                <span className="label-text-alt">Measure the circumference of the tree trunk at breast height (approx. 1.37m or 4.5ft from ground).</span>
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
                        <p>The Tree Diameter Calculator is a simple tool designed to help you quickly determine the diameter of a tree trunk based on its circumference. This measurement, often taken at breast height (DBH), is a fundamental metric in forestry, arboriculture, and ecological studies. It's used for estimating tree age, biomass, timber volume, and assessing overall tree health and growth.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Diameter (cm) = Circumference (cm) / π</p>
                        <p>Knowing the diameter is crucial for various applications, from planning tree removal or planting to conducting scientific research on forest stands. Our calculator simplifies this conversion, providing accurate results instantly.</p>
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
              <button onClick={calculateTreeDiameter} className="btn btn-primary w-full btn-lg">
                 Calculate Tree Diameter
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter tree circumference to calculate its diameter</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculated Tree Diameter</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Estimated Diameter:</span>
                    <span className="font-bold text-primary">{result.toFixed(2)} cm</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Chart Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Diameter Visualization</h3>
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis>
                        <Label value="Diameter (cm)" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip formatter={(value: number) => `${value.toFixed(2)} cm`} />
                      <Legend />
                      <Bar dataKey="value" name="Estimated Diameter">
                        <Cell fill="hsl(var(--nf))" /> {/* Neutral color from DaisyUI */}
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