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

export default function FenceCalculator() {
  const [fenceLength, setFenceLength] = useState<number>(0); // feet
  const [postSpacing, setPostSpacing] = useState<number>(8); // feet on center
  const [numGates, setNumGates] = useState<number>(0);
  const [materialType, setMaterialType] = useState<string>('wood'); // wood, vinyl, chainlink
  const [postSize, setPostSize] = useState<number>(4); // inches (e.g., 4x4, 6x6)
  const [panelWidth, setPanelWidth] = useState<number>(8); // feet (for panel fences)

  const [results, setResults] = useState({
    numPosts: 0,
    numPanels: 0,
    totalLinearFeet: 0,
    estimatedCost: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateFence = () => {
    if (fenceLength <= 0 || postSpacing <= 0 || numGates < 0 || postSize <= 0 || panelWidth <= 0) {
      setError('Please enter valid positive numbers for Fence Length, Post Spacing, Post Size, Panel Width, and non-negative for Number of Gates.');
      setIsCalculated(false);
      return;
    }

    setError('');

    const calculatedNumPosts = Math.ceil(fenceLength / postSpacing) + 1 + (numGates * 2); // +1 for end post, +2 for each gate
    const calculatedNumPanels = Math.ceil(fenceLength / panelWidth);
    const calculatedTotalLinearFeet = fenceLength;

    let costPerFoot = 0;
    if (materialType === 'wood') {
      costPerFoot = 25; // Example: $25 per linear foot
    } else if (materialType === 'vinyl') {
      costPerFoot = 40; // Example: $40 per linear foot
    } else if (materialType === 'chainlink') {
      costPerFoot = 15; // Example: $15 per linear foot
    }

    const estimatedCost = calculatedTotalLinearFeet * costPerFoot + (numGates * 300); // Example gate cost

    setResults({
      numPosts: calculatedNumPosts,
      numPanels: calculatedNumPanels,
      totalLinearFeet: parseFloat(calculatedTotalLinearFeet.toFixed(2)),
      estimatedCost: parseFloat(estimatedCost.toFixed(2)),
    });
    setIsCalculated(true);
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Number of Posts', value: results.numPosts },
      { name: 'Number of Panels', value: results.numPanels },
      { name: 'Estimated Cost ($)', value: results.estimatedCost },
    ];
  }, [isCalculated, results.numPosts, results.numPanels, results.estimatedCost]);

  const clearAll = () => {
    setFenceLength(0);
    setPostSpacing(8);
    setNumGates(0);
    setMaterialType('wood');
    setPostSize(4);
    setPanelWidth(8);
    setResults({
      numPosts: 0,
      numPanels: 0,
      totalLinearFeet: 0,
      estimatedCost: 0,
    });
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Fence Inputs</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Fence Length (feet)</span></label>
              <input type="number" value={fenceLength} onChange={(e) => setFenceLength(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 100" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Post Spacing (feet on center)</span></label>
              <input type="number" value={postSpacing} onChange={(e) => setPostSpacing(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 8" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Number of Gates</span></label>
              <input type="number" value={numGates} onChange={(e) => setNumGates(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Material Type</span></label>
              <select className="select select-bordered w-full" value={materialType} onChange={(e) => setMaterialType(e.target.value)}>
                <option value="wood">Wood</option>
                <option value="vinyl">Vinyl</option>
                <option value="chainlink">Chainlink</option>
              </select>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Post Size (inches, e.g., 4 for 4x4)</span></label>
              <input type="number" value={postSize} onChange={(e) => setPostSize(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 4" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Panel Width (feet, for panel fences)</span></label>
              <input type="number" value={panelWidth} onChange={(e) => setPanelWidth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 8" />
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
                        <p>This calculator helps estimate the materials needed for a fence, including the number of posts, panels, and an estimated cost, based on fence length, post spacing, and material type. It is useful for preliminary budgeting and planning.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateFence} className="btn btn-primary w-full btn-lg">
                 Calculate Fence Materials
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter fence details to calculate material requirements</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Number of Posts:</span>
                    <span className="font-bold text-primary">{results.numPosts}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Number of Panels:</span>
                    <span className="font-bold text-accent">{results.numPanels}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Linear Feet:</span>
                    <span className="font-bold text-info">{results.totalLinearFeet} ft</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Estimated Cost:</span>
                    <span className="font-bold text-warning">${results.estimatedCost}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && chartData.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis>
                        <Label value="Quantity/Cost" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip formatter={(value: number, name: string) => `${value.toFixed(2)}${name.includes('Cost') ? ' $' : ''}`} />
                      <Legend />
                      <Bar dataKey="value" name="Value" fill="hsl(var(--p))">
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={index === 0 ? 'hsl(var(--wa))' : index === 1 ? 'hsl(var(--su))' : 'hsl(var(--sf))'} />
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