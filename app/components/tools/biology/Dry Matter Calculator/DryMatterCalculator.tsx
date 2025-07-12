"use client";

import { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// Main Component for the Dry Matter Calculator
export default function DryMatterCalculator() {
  // --- State Management ---
  const [moisture, setMoisture] = useState<number>(10);
  const [protein, setProtein] = useState<number>(26);
  const [fat, setFat] = useState<number>(15);
  const [fiber, setFiber] = useState<number>(4);

  const [results, setResults] = useState({ dryProtein: 0, dryFat: 0, dryFiber: 0 });
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateDryMatter = () => {
    if (moisture >= 100 || moisture < 0) {
        setIsCalculated(false);
        return;
    }
    const dryMatterPercentage = 100 - moisture;
    if (dryMatterPercentage <= 0) {
        setIsCalculated(false);
        return;
    }
    const dryProtein = (protein / dryMatterPercentage) * 100;
    const dryFat = (fat / dryMatterPercentage) * 100;
    const dryFiber = (fiber / dryMatterPercentage) * 100;

    setResults({ dryProtein, dryFat, dryFiber });
    setIsCalculated(true);
  };

  // --- UI Helper Functions ---
  const clearAll = () => {
    setMoisture(10);
    setProtein(26);
    setFat(15);
    setFiber(4);
    setResults({ dryProtein: 0, dryFat: 0, dryFiber: 0 });
    setIsCalculated(false);
  };

  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
        { name: 'Protein', 'As-Fed (%)': protein, 'Dry Matter (%)': parseFloat(results.dryProtein.toFixed(2)) },
        { name: 'Fat', 'As-Fed (%)': fat, 'Dry Matter (%)': parseFloat(results.dryFat.toFixed(2)) },
        { name: 'Fiber', 'As-Fed (%)': fiber, 'Dry Matter (%)': parseFloat(results.dryFiber.toFixed(2)) },
    ];
  }, [isCalculated, results, protein, fat, fiber]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Guaranteed Analysis (%)</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Moisture</span></label>
              <input type="number" value={moisture} onChange={(e) => setMoisture(Number(e.target.value))} className="input input-bordered w-full" />
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Crude Protein</span></label>
              <input type="number" value={protein} onChange={(e) => setProtein(Number(e.target.value))} className="input input-bordered w-full" />
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Crude Fat</span></label>
              <input type="number" value={fat} onChange={(e) => setFat(Number(e.target.value))} className="input input-bordered w-full" />
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Crude Fiber</span></label>
              <input type="number" value={fiber} onChange={(e) => setFiber(Number(e.target.value))} className="input input-bordered w-full" />
            </div>

            <div className="flex justify-end">
              <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                Clear All
              </button>
            </div>
            <div className="divider my-0 py-0"></div>
            {/* About Section */}
            <div className="form-control">
              <div className="py-1"></div>
              <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start -ml-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                About this tool
              </button>
              <div className="py-1"></div>
              {showAbout && (
                <div className="text-sm text-base-content/70 p-2 space-y-2">
                  <p>Comparing pet food with different moisture levels (like wet vs. dry food) can be misleading. This calculator converts the "as-fed" values from the label to a "dry matter" basis, providing a true nutritional comparison.</p>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Dry % = (Nutrient % / (100 - Moisture %)) * 100</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Charts */}
        <div className="flex-1 space-y-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateDryMatter} className="btn btn-primary w-full btn-lg">Calculate Dry Matter</button>
              {!isCalculated && <p className="text-sm text-base-content/60 text-center mt-2">Enter values from the label and click Calculate</p>}
            </div>
          </div>

          {isCalculated && (
            <>
              <div className="card bg-base-100">
                <div className="card-body">
                  <h3 className="card-title text-base">Dry Matter Basis Results</h3>
                  <div className="space-y-3 mt-2">
                    <div className="flex justify-between items-center text-lg">
                      <span className="text-base-content/70">Dry Protein:</span>
                      <span className="font-bold text-primary">{results.dryProtein.toFixed(2)} %</span>
                    </div>
                    <div className="divider my-0"></div>
                    <div className="flex justify-between items-center text-lg">
                      <span className="text-base-content/70">Dry Fat:</span>
                      <span className="font-semibold">{results.dryFat.toFixed(2)} %</span>
                    </div>
                     <div className="divider my-0"></div>
                    <div className="flex justify-between items-center text-lg">
                      <span className="text-base-content/70">Dry Fiber:</span>
                      <span className="font-semibold">{results.dryFiber.toFixed(2)} %</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="card bg-base-100">
                <div className="card-body">
                   <h3 className="card-title text-base mb-4">Nutrient Comparison (%)</h3>
                   <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip formatter={(value) => `${value}%`} />
                        <Legend />
                        <Bar dataKey="As-Fed (%)" fill="#8884d8" />
                        <Bar dataKey="Dry Matter (%)" fill="#82ca9d" />
                      </BarChart>
                    </ResponsiveContainer>
                   </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}