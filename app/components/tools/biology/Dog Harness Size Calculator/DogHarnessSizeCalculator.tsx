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
  ReferenceLine,
  Label
} from 'recharts';

// Sizing data based on common industry standards. Chest is primary.
const SIZING_CHART_IMPERIAL = [
    { size: 'XXS', chestMin: 9, chestMax: 12, neckRange: '7-9', weightRange: '< 5 lbs' },
    { size: 'XS', chestMin: 12, chestMax: 17, neckRange: '9-13', weightRange: '5-10 lbs' },
    { size: 'S', chestMin: 16, chestMax: 22, neckRange: '13-18', weightRange: '10-25 lbs' },
    { size: 'M', chestMin: 18, chestMax: 28, neckRange: '16-22', weightRange: '25-50 lbs' },
    { size: 'L', chestMin: 24, chestMax: 32, neckRange: '18-26', weightRange: '50-80 lbs' },
    { size: 'XL', chestMin: 28, chestMax: 38, neckRange: '22-31', weightRange: '80-110 lbs' },
    { size: 'XXL', chestMin: 32, chestMax: 45, neckRange: '26-36', weightRange: '> 110 lbs' },
];

// Main Component for the Dog Harness Size Calculator
export default function DogHarnessSizeCalculator() {
  // --- State Management ---
  // Inputs
  const [chestGirth, setChestGirth] = useState<number>(20);
  const [neckGirth, setNeckGirth] = useState<number>(17);
  const [unitSystem, setUnitSystem] = useState<'imperial' | 'metric'>('imperial');

  // Outputs
  const [results, setResults] = useState<{
    suggestedSize: string;
    sizeDetails: typeof SIZING_CHART_IMPERIAL[0];
    message: string;
  } | null>(null);
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateHarnessSize = () => {
    // Validate inputs
    if (chestGirth <= 0 || neckGirth <= 0) {
      setError('Measurements must be positive numbers.');
      setIsCalculated(false);
      return;
    }
    setError('');

    // Convert chest girth to inches for calculation
    const chestInInches = unitSystem === 'metric' ? chestGirth / 2.54 : chestGirth;

    let foundSize = null;
    // Find the smallest size that fits the chest girth
    for (const size of SIZING_CHART_IMPERIAL) {
      if (chestInInches > size.chestMin && chestInInches <= size.chestMax) {
        foundSize = size;
        break;
      }
    }
    
    let message = "This size should be a good fit. Always confirm with the 'two-finger rule'.";
    if(foundSize){
        const range = foundSize.chestMax - foundSize.chestMin;
        if(chestInInches < foundSize.chestMin + range * 0.2) {
            message = "Your dog is at the smaller end of this size. Ensure it can be tightened securely."
        }
        if(chestInInches > foundSize.chestMax - range * 0.2) {
            message = "Your dog is at the larger end of this size. If growing, consider the next size up."
        }
    }
    
    if (foundSize) {
        setResults({
            suggestedSize: foundSize.size,
            sizeDetails: foundSize,
            message: message
        });
    } else {
        setError("Could not determine a size. Please double-check your measurements.");
        setIsCalculated(false);
        return;
    }
    
    setIsCalculated(true);
  };
  
  const userChestGirth = unitSystem === 'metric' ? chestGirth / 2.54 : chestGirth;

  // --- UI Helper Functions ---
  const clearAll = () => {
    setChestGirth(20);
    setNeckGirth(17);
    setUnitSystem('imperial');
    setResults(null);
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Dog's Measurements</h2>
            
             <div className="form-control">
              <label className="label"><span className="label-text font-medium">Measurement Units</span></label>
              <select value={unitSystem} onChange={(e) => setUnitSystem(e.target.value as 'imperial' | 'metric')} className="select select-bordered w-full">
                <option value="imperial">in (inches)</option>
                <option value="metric">cm (centimeters)</option>
              </select>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Chest Girth (at widest point)</span></label>
              <input type="number" value={chestGirth} onChange={(e) => setChestGirth(Number(e.target.value))} className="input input-bordered w-full" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Neck Girth (at base)</span></label>
              <input type="number" value={neckGirth} onChange={(e) => setNeckGirth(Number(e.target.value))} className="input input-bordered w-full" />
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
                        <p>This calculator provides a sizing estimate for your dog's harness based on chest and neck measurements. Chest girth is the most critical measurement for a secure fit.</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Chest Girth:</strong> Measure around the widest part of your dog's chest, just behind the front legs.</li>
                            <li><strong>The "Two-Finger" Rule:</strong> A well-fitted harness should be snug, but allow you to comfortably slide two fingers between the harness and your dog's skin at any point.</li>
                        </ul>
                         <div role="alert" className="alert alert-warning mt-2">
                          <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                          <span><strong>Disclaimer:</strong> This is a general guide. Harness sizes vary greatly by brand. Always check the manufacturer's specific size chart before purchasing.</span>
                        </div>
                    </div>
                )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Charts */}
        <div className="flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateHarnessSize} className="btn btn-primary w-full btn-lg">
                 Find Harness Size
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter your dog's measurements to find a suggested size.</p>}
            </div>
          </div>

          {isCalculated && results && (
            <>
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Sizing Result</h3>
                   <div className="text-center my-4">
                    <p className="text-base-content/70">Suggested Size</p>
                    <p className="text-6xl font-bold text-primary">{results.suggestedSize}</p>
                  </div>
                  <div className="divider my-0"></div>
                   <div className="space-y-2 mt-2">
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Fits Chest Girth:</span>
                      <span className="font-semibold">{results.sizeDetails.chestMin} - {results.sizeDetails.chestMax} in</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Typical Neck Girth:</span>
                      <span className="font-semibold">{results.sizeDetails.neckRange} in</span>
                    </div>
                     <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Typical Weight:</span>
                      <span className="font-semibold">{results.sizeDetails.weightRange}</span>
                    </div>
                    <div className="text-center text-sm text-info pt-2">{results.message}</div>
                  </div>
                </div>
              </div>

              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Size Chart Comparison</h3>
                  <div className="h-72 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={SIZING_CHART_IMPERIAL} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                           <CartesianGrid strokeDasharray="3 3" />
                           <XAxis dataKey="size" />
                           <YAxis unit=" in" domain={[0, 50]} />
                           <Tooltip formatter={(value, name) => [value, name === 'chestMax' ? 'Max Chest Girth' : 'Min Chest Girth']} />
                           <Legend />
                           <Bar dataKey="chestMin" name="Min Girth" stackId="a" fill="hsl(var(--b3))" />
                           <Bar dataKey="chestMax" name="Max Girth" stackId="a" fill="hsl(var(--p))" radius={[5, 5, 0, 0]} />
                           <ReferenceLine y={userChestGirth} stroke="hsl(var(--a))" strokeWidth={2} strokeDasharray="3 3">
                                <Label value={`Your Dog: ${userChestGirth.toFixed(1)} in`} position="insideTopRight" fill="hsl(var(--a))" />
                           </ReferenceLine>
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