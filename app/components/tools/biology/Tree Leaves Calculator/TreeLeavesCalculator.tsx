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

export default function TreeLeavesCalculator() {
  // --- State Management ---
  const [treeHeight, setTreeHeight] = useState<number | ''>('');
  const [canopyDiameter, setCanopyDiameter] = useState<number | ''>('');
  const [result, setResult] = useState<number>(0);
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateTreeLeaves = () => {
    if (treeHeight === '' || isNaN(Number(treeHeight)) || Number(treeHeight) <= 0) {
      setError('Please enter a valid positive number for Tree Height.');
      setIsCalculated(false);
      return;
    }
    if (canopyDiameter === '' || isNaN(Number(canopyDiameter)) || Number(canopyDiameter) <= 0) {
      setError('Please enter a valid positive number for Canopy Diameter.');
      setIsCalculated(false);
      return;
    }
    setError('');

    const height = Number(treeHeight);
    const diameter = Number(canopyDiameter);
    const radius = diameter / 2;

    // Simplified model: Estimate canopy volume as a cylinder and multiply by a leaf density factor.
    // This is a very rough approximation for demonstration purposes.
    const canopyVolume = Math.PI * Math.pow(radius, 2) * height;
    const leafDensityFactor = 1500; // A hypothetical constant: leaves per cubic meter of canopy volume
    const estimatedLeaves = canopyVolume * leafDensityFactor;

    setResult(parseFloat(estimatedLeaves.toFixed(0))); // Round to whole number for leaves
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Estimated Leaves', value: result }
    ];
  }, [isCalculated, result]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setTreeHeight('');
    setCanopyDiameter('');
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
            <h2 className="card-title">Tree Leaves Estimation</h2>
            
            {/* Tree Height Input */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Tree Height (meters)</span></label>
              <input
                type="number"
                value={treeHeight}
                onChange={(e) => setTreeHeight(e.target.value === '' ? '' : Number(e.target.value))}
                className="input input-bordered w-full"
                placeholder="e.g., 10"
                min="0"
              />
              <label className="label">
                <span className="label-text-alt">Enter the total height of the tree.</span>
              </label>
            </div>
            
            {/* Canopy Diameter Input */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Canopy Diameter (meters)</span></label>
              <input
                type="number"
                value={canopyDiameter}
                onChange={(e) => setCanopyDiameter(e.target.value === '' ? '' : Number(e.target.value))}
                className="input input-bordered w-full"
                placeholder="e.g., 5"
                min="0"
              />
              <label className="label">
                <span className="label-text-alt">Enter the average diameter of the tree's crown.</span>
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
                        <p>The Tree Leaves Calculator provides a simplified estimation of the number of leaves on a tree based on its height and canopy diameter. This tool is designed to offer a rough approximation for educational or general curiosity purposes, as accurately counting leaves on a real tree is an incredibly complex task influenced by numerous factors like tree species, age, health, environmental conditions, and leaf density.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Estimated Leaves ≈ Canopy Volume × Leaf Density Factor</p>
                        <p>Our calculator models the tree canopy as a cylinder and applies a general leaf density factor to the calculated volume. While this method provides a quick estimate, it's important to remember that actual leaf counts can vary significantly. This tool is best used for illustrative purposes rather than precise scientific measurement.</p>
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
              <button onClick={calculateTreeLeaves} className="btn btn-primary w-full btn-lg">
                 Estimate Tree Leaves
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter tree dimensions to estimate the number of leaves</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Estimated Number of Leaves</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Estimated Leaves:</span>
                    <span className="font-bold text-primary">{result.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Chart Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Leaf Estimation Visualization</h3>
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis>
                        <Label value="Number of Leaves" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip formatter={(value: number) => value.toLocaleString()} />
                      <Legend />
                      <Bar dataKey="value" name="Estimated Leaves">
                        <Cell fill="hsl(var(--s))" /> {/* Secondary color from DaisyUI */}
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