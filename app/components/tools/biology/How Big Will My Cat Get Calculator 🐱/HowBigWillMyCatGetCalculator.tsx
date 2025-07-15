"use client";

import { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

// Main Component for the Cat Size Estimator
export default function CatSizeCalculator() {
  // --- State Management ---
  const [currentWeight, setCurrentWeight] = useState<number>(1.8);
  const [weightUnit, setWeightUnit] = useState<'kg' | 'lbs'>('kg');
  const [currentAge, setCurrentAge] = useState<number>(16); // In weeks

  const [results, setResults] = useState({ estimatedAdultWeight: 0 });
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateSize = () => {
    if (currentWeight <= 0 || currentAge <= 0 || currentAge > 52) {
      setIsCalculated(false);
      return;
    }

    // Convert weight to kg for a standard calculation unit if it's in lbs
    const weightInKg = weightUnit === 'kg' ? currentWeight : currentWeight / 2.20462;
    
    // Formula: (Weight at X weeks / X weeks) * 52 weeks = Estimated Adult Weight
    // This is a common but very rough estimation.
    const estimatedWeightInKg = (weightInKg / currentAge) * 52;
    
    // Convert back to the user's selected unit for display
    const finalEstimatedWeight = weightUnit === 'kg' ? estimatedWeightInKg : estimatedWeightInKg * 2.20462;

    setResults({ estimatedAdultWeight: finalEstimatedWeight });
    setIsCalculated(true);
  };

  // --- UI Helper Functions ---
  const clearAll = () => {
    setCurrentWeight(1.8);
    setWeightUnit('kg');
    setCurrentAge(16);
    setResults({ estimatedAdultWeight: 0 });
    setIsCalculated(false);
  };

  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Current Weight', weight: parseFloat(currentWeight.toFixed(2)) },
      { name: 'Est. Adult Weight', weight: parseFloat(results.estimatedAdultWeight.toFixed(2)) }
    ];
  }, [isCalculated, results.estimatedAdultWeight, currentWeight]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Cat's Details</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Current Age (in weeks)</span></label>
              <input type="number" value={currentAge} onChange={(e) => setCurrentAge(Number(e.target.value))} className="input input-bordered w-full" />
              <label className="label">
                <span className="label-text-alt">Most accurate for kittens 8-24 weeks old.</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Current Weight</span></label>
              <div className="flex gap-2">
                <input type="number" value={currentWeight} onChange={(e) => setCurrentWeight(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={weightUnit} onChange={(e) => setWeightUnit(e.target.value as 'kg' | 'lbs')} className="select select-bordered mr-2">
                  <option value="kg">kg</option>
                  <option value="lbs">lbs</option>
                </select>
              </div>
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
                  <p>This calculator uses a common formula to estimate a cat's adult weight based on its linear growth rate as a kitten. Most cats reach their full size around 12 months.</p>
                  <p className="font-bold">This is an estimation. Factors like breed, diet, and individual health will affect the final adult size.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Charts */}
        <div className="flex-1 space-y-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateSize} className="btn btn-primary w-full btn-lg">Estimate Adult Size</button>
              {!isCalculated && <p className="text-sm text-base-content/60 text-center mt-2">Enter your cat's details and click Estimate</p>}
            </div>
          </div>

          {isCalculated && (
            <>
              <div className="card bg-base-100">
                <div className="card-body">
                  <h3 className="card-title text-base">Size Estimation</h3>
                  <div className="flex justify-between items-center text-lg mt-2">
                    <span className="text-base-content/70">Estimated Adult Weight:</span>
                    <span className="font-bold text-primary">~ {results.estimatedAdultWeight.toFixed(2)} {weightUnit}</span>
                  </div>
                </div>
              </div>
              
              <div className="card bg-base-100">
                <div className="card-body">
                   <h3 className="card-title text-base mb-4">Weight Comparison</h3>
                   <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis label={{ value: weightUnit, angle: -90, position: 'insideLeft' }} />
                        <Tooltip formatter={(value) => `${value} ${weightUnit}`} />
                        <Bar dataKey="weight" name="Weight">
                          {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={index === 0 ? '#ffc658' : '#82ca9d'} />
                          ))}
                        </Bar>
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