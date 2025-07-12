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

export default function TreeHeightCalculator() {
  // --- State Management ---
  const [distanceToTree, setDistanceToTree] = useState<number | ''>('');
  const [angleToTop, setAngleToTop] = useState<number | ''>('');
  const [eyeHeight, setEyeHeight] = useState<number | ''>('');
  const [result, setResult] = useState<number>(0);
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateTreeHeight = () => {
    if (distanceToTree === '' || isNaN(Number(distanceToTree)) || Number(distanceToTree) <= 0) {
      setError('Please enter a valid positive number for Distance to Tree.');
      setIsCalculated(false);
      return;
    }
    if (angleToTop === '' || isNaN(Number(angleToTop))) {
      setError('Please enter a valid number for Angle to Top.');
      setIsCalculated(false);
      return;
    }
    if (eyeHeight === '' || isNaN(Number(eyeHeight)) || Number(eyeHeight) < 0) {
      setError('Please enter a valid non-negative number for Eye Height.');
      setIsCalculated(false);
      return;
    }
    setError('');

    const distance = Number(distanceToTree);
    const angleRad = Number(angleToTop) * (Math.PI / 180); // Convert degrees to radians
    const heightEyeToTop = distance * Math.tan(angleRad);
    const totalHeight = heightEyeToTop + Number(eyeHeight);

    setResult(parseFloat(totalHeight.toFixed(2)));
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Estimated Height', value: result }
    ];
  }, [isCalculated, result]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setDistanceToTree('');
    setAngleToTop('');
    setEyeHeight('');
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
            <h2 className="card-title">Tree Height Estimation</h2>
            
            {/* Distance to Tree Input */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Distance to Tree (meters)</span></label>
              <input
                type="number"
                value={distanceToTree}
                onChange={(e) => setDistanceToTree(e.target.value === '' ? '' : Number(e.target.value))}
                className="input input-bordered w-full"
                placeholder="e.g., 20"
                min="0"
              />
              <label className="label">
                <span className="label-text-alt">Horizontal distance from your measurement point to the base of the tree.</span>
              </label>
            </div>
            
            {/* Angle to Top Input */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Angle to Top (degrees)</span></label>
              <input
                type="number"
                value={angleToTop}
                onChange={(e) => setAngleToTop(e.target.value === '' ? '' : Number(e.target.value))}
                className="input input-bordered w-full"
                placeholder="e.g., 45"
              />
              <label className="label">
                <span className="label-text-alt">Angle of elevation from your eye level to the very top of the tree.</span>
              </label>
            </div>

            {/* Eye Height Input */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Your Eye Height (meters)</span></label>
              <input
                type="number"
                value={eyeHeight}
                onChange={(e) => setEyeHeight(e.target.value === '' ? '' : Number(e.target.value))}
                className="input input-bordered w-full"
                placeholder="e.g., 1.75"
                min="0"
              />
              <label className="label">
                <span className="label-text-alt">Your eye level height from the ground.</span>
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
                        <p>The Tree Height Calculator uses basic trigonometry to estimate the height of a tree or any other tall object. This non-invasive method is widely used in forestry, surveying, and outdoor activities where direct measurement is impractical or impossible. By inputting your distance from the object, the angle of elevation to its top, and your eye height, the calculator applies the tangent function to determine the object's total height.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Tree Height = (Distance to Tree × tan(Angle to Top)) + Eye Height</p>
                        <p>This tool is ideal for quick estimations in the field, helping you assess tree dimensions for various purposes, from timber volume estimation to landscape planning and simply satisfying your curiosity about the giants around you.</p>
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
              <button onClick={calculateTreeHeight} className="btn btn-primary w-full btn-lg">
                 Calculate Tree Height
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter measurements to estimate tree height</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Estimated Tree Height</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Estimated Height:</span>
                    <span className="font-bold text-primary">{result.toFixed(2)} meters</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Chart Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Height Visualization</h3>
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis>
                        <Label value="Height (meters)" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip formatter={(value: number) => `${value.toFixed(2)} meters`} />
                      <Legend />
                      <Bar dataKey="value" name="Estimated Height">
                        <Cell fill="hsl(var(--su))" /> {/* Success color from DaisyUI */}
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