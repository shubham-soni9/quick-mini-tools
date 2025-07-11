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
  ResponsiveContainer
} from 'recharts';

// --- Data & Helper Functions ---

const IN_TO_CM = 2.54;
const CM_TO_IN = 1 / 2.54;

// Standard crate sizes are based on length. Dimensions can vary by manufacturer.
const STANDARD_CRATES = [
  { name: '22-24 inch', length: 24, width: 18, height: 19 },
  { name: '30 inch', length: 30, width: 19, height: 21 },
  { name: '36 inch', length: 36, width: 23, height: 25 },
  { name: '42 inch', length: 42, width: 28, height: 30 },
  { name: '48 inch', length: 48, width: 30, height: 33 },
  { name: '54 inch', length: 54, width: 37, height: 45 },
];


// --- Main Component ---

export default function DogCrateSizeCalculator() {
  // --- State Management ---
  const [dogLength, setDogLength] = useState<number>(20);
  const [dogHeight, setDogHeight] = useState<number>(18);
  const [unit, setUnit] = useState<'in' | 'cm'>('in');

  const [results, setResults] = useState({
    recLengthIn: 0,
    recHeightIn: 0,
    recWidthIn: 0,
    recommendedCrate: { name: '', length: 0, width: 0, height: 0 },
    customMessage: ''
  });

  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // --- Calculation Logic ---
  const calculateCrateSize = () => {
    // Validate inputs
    if (dogLength <= 0 || dogHeight <= 0) {
      setError("Dog's length and height must be positive numbers.");
      setIsCalculated(false);
      return;
    }
    setError(null);

    // Convert all measurements to inches for calculation
    const lengthIn = unit === 'cm' ? dogLength * CM_TO_IN : dogLength;
    const heightIn = unit === 'cm' ? dogHeight * CM_TO_IN : dogHeight;

    // Add buffer for comfort (4 inches is a common recommendation)
    const requiredLength = lengthIn + 4;
    const requiredHeight = heightIn + 4;
    
    // Find the smallest standard crate that fits
    const suitableCrate = STANDARD_CRATES.find(
        crate => crate.length >= requiredLength && crate.height >= requiredHeight
    );
    
    let customMessage = '';
    if (!suitableCrate) {
        customMessage = "Your dog is very large. You may need a custom or specialty-sized crate.";
    }

    setResults({
      recLengthIn: parseFloat(requiredLength.toFixed(2)),
      recHeightIn: parseFloat(requiredHeight.toFixed(2)),
      recWidthIn: parseFloat((lengthIn * 0.75).toFixed(2)), // Estimate a comfortable width
      recommendedCrate: suitableCrate || { name: 'Custom Build', length: requiredLength, width: lengthIn * 0.75, height: requiredHeight },
      customMessage
    });

    setIsCalculated(true);
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    
    const lengthIn = unit === 'cm' ? dogLength * CM_TO_IN : dogLength;
    const heightIn = unit === 'cm' ? dogHeight * CM_TO_IN : dogHeight;
    
    return [
        { name: 'Length', 'Your Dog (in)': parseFloat(lengthIn.toFixed(2)), 'Crate (in)': results.recommendedCrate.length },
        { name: 'Height', 'Your Dog (in)': parseFloat(heightIn.toFixed(2)), 'Crate (in)': results.recommendedCrate.height },
    ];
  }, [isCalculated, results, dogLength, dogHeight, unit]);


  // --- UI Helper Functions ---
  const clearAll = () => {
    setDogLength(20);
    setDogHeight(18);
    setUnit('in');
    setIsCalculated(false);
    setError(null);
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Dog's Measurements</h2>
            
            {/* Measurement Unit */}
            <div className="form-control">
                <label className="label"><span className="label-text font-medium">Unit</span></label>
                <div className="flex gap-2">
                    <button onClick={() => setUnit('in')} className={`btn flex-1 ${unit === 'in' ? 'btn-primary' : ''}`}>Inches</button>
                    <button onClick={() => setUnit('cm')} className={`btn flex-1 ${unit === 'cm' ? 'btn-secondary' : ''}`}>Centimeters</button>
                </div>
            </div>

            {/* Dog's Length */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Dog's Length</span></label>
              <input type="number" value={dogLength} onChange={(e) => setDogLength(Number(e.target.value))} className="input input-bordered w-full" />
              <label className="label">
                <span className="label-text-alt">From nose tip to the base of the tail.</span>
              </label>
            </div>

            {/* Dog's Height */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Dog's Height</span></label>
              <input type="number" value={dogHeight} onChange={(e) => setDogHeight(Number(e.target.value))} className="input input-bordered w-full" />
              <label className="label">
                <span className="label-text-alt">From the floor to the top of the head/ears while standing.</span>
              </label>
            </div>
            
            {/* Action Buttons */}
            <div className="flex justify-end">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Clear All
                </button>
            </div>

            <div className="my-1"></div>
            {/* About Section */}
            <div className="form-control">
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    About this tool
                </button>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>This calculator helps you find the right size crate for your dog, ensuring they have a safe and comfortable space.</p>
                        <p><strong>The Golden Rule:</strong> A dog's crate should be large enough for them to <strong>stand up, turn around, and lie down comfortably</strong>. It should not be so large that they can use one end for sleeping and the other as a toilet.</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Length:</strong> Dog's length (nose to tail base) + 4 inches (~10 cm).</li>
                            <li><strong>Height:</strong> Dog's height (floor to head) + 4 inches (~10 cm).</li>
                        </ul>
                        <div className="alert alert-info text-info-content">
                            <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            <span>Crate dimensions vary by brand. Always check the actual internal measurements of a crate before purchasing. This calculator is a guide.</span>
                        </div>
                    </div>
                )}
            </div>
            <div className="my-1"></div>
          </div>
        </div>

        {/* Right Side: Results & Charts */}
        <div className="flex-1 space-y-4 lg:ml-4">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateCrateSize} className="btn btn-primary w-full btn-lg">
                 Find Crate Size
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter your dog's measurements to find the right crate size</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <>
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Recommended Crate Size</h3>
                 <div className="text-center my-4">
                    <div className="text-5xl font-bold text-secondary">{results.recommendedCrate.name}</div>
                    <div className="text-lg text-base-content/70 mt-2">
                        L: {results.recommendedCrate.length} in | W: {results.recommendedCrate.width} in | H: {results.recommendedCrate.height} in
                    </div>
                     <p className="text-sm text-base-content/60 mt-1">
                        (L: {(results.recommendedCrate.length * IN_TO_CM).toFixed(0)} cm | 
                         W: {(results.recommendedCrate.width * IN_TO_CM).toFixed(0)} cm |
                         H: {(results.recommendedCrate.height * IN_TO_CM).toFixed(0)} cm)
                     </p>
                     {results.customMessage && <p className="text-info mt-2">{results.customMessage}</p>}
                </div>
                <div className="divider text-sm">Minimum Required Dimensions</div>
                <p className="text-center text-base-content/80">
                    Your dog needs a crate that is at least <strong>{results.recLengthIn} inches</strong> long and <strong>{results.recHeightIn} inches</strong> tall.
                </p>
              </div>
            </div>
            
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Size Comparison Chart</h3>
                <div className="h-72 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis unit=" in" />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="Your Dog (in)" fill="#8884d8" />
                            <Bar dataKey="Crate (in)" fill="#82ca9d" />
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