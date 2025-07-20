"use client";

import { useState, useMemo } from 'react';
import {
  LineChart,
  Line,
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

export default function CircularEconomyCalculator() {
  const [virginMaterialInput, setVirginMaterialInput] = useState<number>(1000);
  const [recycledContentInput, setRecycledContentInput] = useState<number>(200);
  const [wasteGenerated, setWasteGenerated] = useState<number>(500);
  const [productsReusedRepaired, setProductsReusedRepaired] = useState<number>(100);
  const [circularityScore, setCircularityScore] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);

  const calculateCircularity = () => {
    if (virginMaterialInput < 0 || recycledContentInput < 0 || wasteGenerated < 0 || productsReusedRepaired < 0) {
      setError('All input values must be non-negative.');
      setIsCalculated(false);
      return;
    }
    if (virginMaterialInput + recycledContentInput === 0) {
      setError('Total material input cannot be zero.');
      setIsCalculated(false);
      return;
    }
    setError('');

    // Simplified Circularity Score: (Recycled Content + Reused/Repaired) / (Virgin Material + Recycled Content + Waste Generated)
    const totalInput = virginMaterialInput + recycledContentInput;
    const circularFlows = recycledContentInput + productsReusedRepaired;
    const score = circularFlows / (totalInput + wasteGenerated); // A simplified metric

    setCircularityScore(parseFloat(score.toFixed(2)));
    setIsCalculated(true);
  };

  const clearAll = () => {
    setVirginMaterialInput(1000);
    setRecycledContentInput(200);
    setWasteGenerated(500);
    setProductsReusedRepaired(100);
    setCircularityScore(0);
    setIsCalculated(false);
    setError('');
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Virgin Material Input', value: virginMaterialInput, fill: 'hsl(var(--p))' },
      { name: 'Recycled Content Input', value: recycledContentInput, fill: 'hsl(var(--su))' },
      { name: 'Waste Generated', value: wasteGenerated, fill: 'hsl(var(--wa))' },
      { name: 'Products Reused/Repaired', value: productsReusedRepaired, fill: 'hsl(var(--a))' },
    ];
  }, [isCalculated, virginMaterialInput, recycledContentInput, wasteGenerated, productsReusedRepaired]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Circular Economy Inputs (in units of mass, e.g., kg or tonnes)</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Virgin Material Input</span></label>
              <input type="number" value={virginMaterialInput} onChange={(e) => setVirginMaterialInput(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1000" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Recycled Content Input</span></label>
              <input type="number" value={recycledContentInput} onChange={(e) => setRecycledContentInput(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 200" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Waste Generated</span></label>
              <input type="number" value={wasteGenerated} onChange={(e) => setWasteGenerated(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 500" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Products Reused/Repaired</span></label>
              <input type="number" value={productsReusedRepaired} onChange={(e) => setProductsReusedRepaired(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 100" />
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
                        <p>The Circular Economy Calculator helps assess the circularity of material flows within a system (e.g., a product, a company, or a region). It provides a simplified 'Circularity Score' based on key inputs related to virgin material use, recycled content, waste generation, and reuse/repair activities.</p>
                        <p>A circular economy aims to keep resources in use for as long as possible, extract the maximum value from them whilst in use, then recover and regenerate products and materials at the end of each service life.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Circularity Score = (Recycled Content Input + Products Reused/Repaired) / (Virgin Material Input + Recycled Content Input + Waste Generated)</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateCircularity} className="btn btn-primary w-full btn-lg">
                 Calculate Circularity
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to calculate circularity metrics</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Circularity Metrics</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Circularity Score:</span>
                    <span className="font-bold text-primary">{circularityScore}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Material Flow Breakdown</h3>
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis label={{ value: "Mass (e.g., kg or tonnes)", angle: -90, position: "insideLeft" }} />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="value">
                        {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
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