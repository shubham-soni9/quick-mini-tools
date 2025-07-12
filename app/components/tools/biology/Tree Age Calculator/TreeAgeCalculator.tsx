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

// Growth factors (approximate, for demonstration)
const growthFactors = {
  'Oak': 3.0, // cm/year
  'Maple': 2.5,
  'Pine': 2.0,
  'Birch': 2.0,
  'Cherry': 2.5,
  'Other/General': 2.5, // Default or average
};

export default function TreeAgeCalculator() {
  // --- State Management ---
  const [circumference, setCircumference] = useState<number | ''>('');
  const [selectedSpecies, setSelectedSpecies] = useState<string>('Other/General');
  const [result, setResult] = useState<number>(0);
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateTreeAge = () => {
    if (circumference === '' || isNaN(Number(circumference)) || Number(circumference) <= 0) {
      setError('Please enter a valid positive number for Tree Circumference.');
      setIsCalculated(false);
      return;
    }
    const currentGrowthFactor = growthFactors[selectedSpecies as keyof typeof growthFactors];
    if (!currentGrowthFactor || currentGrowthFactor <= 0) {
      setError('Invalid growth factor for selected species. Please select a valid species.');
      setIsCalculated(false);
      return;
    }
    setError('');

    const circ = Number(circumference);
    const estimatedAge = circ / currentGrowthFactor;

    setResult(parseFloat(estimatedAge.toFixed(0))); // Age in whole years
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Estimated Age', value: result }
    ];
  }, [isCalculated, result]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setCircumference('');
    setSelectedSpecies('Other/General');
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
            <h2 className="card-title">Tree Age Estimation</h2>
            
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
            
            {/* Species Selection */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Tree Species</span></label>
              <select
                value={selectedSpecies}
                onChange={(e) => setSelectedSpecies(e.target.value)}
                className="select select-bordered w-full"
              >
                {Object.keys(growthFactors).map((species) => (
                  <option key={species} value={species}>{species}</option>
                ))}
              </select>
              <label className="label">
                <span className="label-text-alt">Select the tree species for a more accurate growth factor.</span>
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
                        <p>The Tree Age Calculator estimates the age of a tree based on its circumference and a species-specific growth factor. This method provides a good approximation for many trees without requiring invasive techniques like coring. It's a useful tool for arborists, forest enthusiasts, and anyone curious about the age of the trees around them.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Estimated Age (Years) = Circumference (cm) / Growth Factor (cm/year)</p>
                        <p>The growth factor is an average rate at which a tree's circumference increases each year. It varies significantly by tree species, growing conditions, and climate. Our calculator provides common growth factors for several species, but for the most accurate results, it's best to find a local growth factor for your specific tree type and region.</p>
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
              <button onClick={calculateTreeAge} className="btn btn-primary w-full btn-lg">
                 Estimate Tree Age
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter tree dimensions and select species to estimate age</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Estimated Tree Age</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Estimated Age:</span>
                    <span className="font-bold text-primary">{result.toFixed(0)} years</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Chart Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Age Visualization</h3>
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis>
                        <Label value="Age (Years)" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip formatter={(value: number) => `${value.toFixed(0)} years`} />
                      <Legend />
                      <Bar dataKey="value" name="Estimated Age">
                        <Cell fill="hsl(var(--in))" /> {/* Info color from DaisyUI */}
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