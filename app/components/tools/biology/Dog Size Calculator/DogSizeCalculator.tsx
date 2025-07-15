"use client";

import { useState, useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceDot
} from 'recharts';

// --- Data & Helper Functions ---

const LBS_TO_KG = 0.453592;
const KG_TO_LBS = 2.20462;

// Data represents age in months and the approximate percentage of adult weight achieved.
const GROWTH_PERCENTAGES: { [key: string]: { [age: number]: number } } = {
  'Toy (under 12 lbs)': { 1: 0.15, 2: 0.25, 3: 0.40, 4: 0.55, 6: 0.75, 8: 0.90, 10: 1.0 },
  'Small (12-25 lbs)': { 1: 0.15, 2: 0.25, 3: 0.40, 4: 0.50, 6: 0.70, 8: 0.85, 10: 0.95, 12: 1.0 },
  'Medium (25-50 lbs)': { 1: 0.10, 2: 0.20, 3: 0.30, 4: 0.40, 6: 0.60, 9: 0.80, 12: 0.95, 15: 1.0 },
  'Large (50-100 lbs)': { 1: 0.10, 2: 0.15, 3: 0.25, 4: 0.35, 6: 0.55, 9: 0.75, 12: 0.90, 15: 0.95, 18: 1.0 },
  'Giant (over 100 lbs)': { 1: 0.08, 2: 0.15, 3: 0.20, 4: 0.30, 6: 0.50, 9: 0.70, 12: 0.85, 18: 0.95, 24: 1.0 }
};

// --- Main Component ---

export default function DogSizeCalculator() {
  // --- State Management ---
  const [currentWeight, setCurrentWeight] = useState<number>(15);
  const [weightUnit, setWeightUnit] = useState<'lbs' | 'kg'>('lbs');
  const [currentAge, setCurrentAge] = useState<number>(4);
  const [ageUnit, setAgeUnit] = useState<'months' | 'weeks'>('months');
  const [breedSize, setBreedSize] = useState<string>('Medium (25-50 lbs)');

  const [results, setResults] = useState({
    estimatedAdultWeightLbs: [0, 0],
    estimatedAdultWeightKg: [0, 0],
  });

  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // --- Calculation Logic ---
  const calculateAdultSize = () => {
    if (currentWeight <= 0 || currentAge <= 0) {
      setError("Weight and age must be positive numbers.");
      setIsCalculated(false);
      return;
    }

    const ageInMonths = ageUnit === 'weeks' ? currentAge / 4.345 : currentAge;
    const growthData = GROWTH_PERCENTAGES[breedSize];
    const knownAges = Object.keys(growthData).map(Number);
    const maxAgeInData = Math.max(...knownAges);

    if (ageInMonths > maxAgeInData) {
      setError(`The calculation is unreliable for ${breedSize} breeds older than ${maxAgeInData} months. Your dog is likely close to its adult size.`);
      setIsCalculated(false);
      return;
    }
    setError(null);
    
    // Find the growth percentage at the current age, interpolating if necessary
    let growthPercent = 0;
    if (growthData[ageInMonths]) {
        growthPercent = growthData[ageInMonths];
    } else {
        const lowerAge = Math.max(...knownAges.filter(a => a < ageInMonths));
        const upperAge = Math.min(...knownAges.filter(a => a > ageInMonths));
        if (lowerAge && upperAge && isFinite(lowerAge) && isFinite(upperAge)) {
            const lowerPercent = growthData[lowerAge];
            const upperPercent = growthData[upperAge];
            // Linear interpolation
            growthPercent = lowerPercent + ((ageInMonths - lowerAge) / (upperAge - lowerAge)) * (upperPercent - lowerPercent);
        } else {
            growthPercent = growthData[knownAges[0]]; // fallback to earliest data point
        }
    }

    const weightInLbs = weightUnit === 'kg' ? currentWeight * KG_TO_LBS : currentWeight;
    const estimatedAdultWeightLbs = weightInLbs / growthPercent;
    
    // Provide a range for the estimate
    const minWeightLbs = estimatedAdultWeightLbs * 0.9;
    const maxWeightLbs = estimatedAdultWeightLbs * 1.1;

    setResults({
      estimatedAdultWeightLbs: [parseFloat(minWeightLbs.toFixed(1)), parseFloat(maxWeightLbs.toFixed(1))],
      estimatedAdultWeightKg: [parseFloat((minWeightLbs * LBS_TO_KG).toFixed(1)), parseFloat((maxWeightLbs * LBS_TO_KG).toFixed(1))],
    });
    setIsCalculated(true);
  };
  
  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    
    const [minLbs] = results.estimatedAdultWeightLbs;
    const growthData = GROWTH_PERCENTAGES[breedSize];
    
    return Object.entries(growthData).map(([age, percent]) => ({
      age: Number(age),
      weight: parseFloat((minLbs * percent).toFixed(1)),
    }));
  }, [isCalculated, results, breedSize]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setCurrentWeight(15);
    setWeightUnit('lbs');
    setCurrentAge(4);
    setAgeUnit('months');
    setBreedSize('Medium (25-50 lbs)');
    setIsCalculated(false);
    setError(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Puppy's Details</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Breed Size Category</span></label>
              <select value={breedSize} onChange={(e) => setBreedSize(e.target.value)} className="select select-bordered w-full">
                {Object.keys(GROWTH_PERCENTAGES).map(size => (
                  <option key={size} value={size}>{size}</option>
                ))}
              </select>
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Current Age</span></label>
              <div className="flex gap-2">
                <input type="number" value={currentAge} onChange={(e) => setCurrentAge(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={ageUnit} onChange={(e) => setAgeUnit(e.target.value as 'months' | 'weeks')} className="select select-bordered">
                  <option value="months">Months</option>
                  <option value="weeks">Weeks</option>
                </select>
              </div>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Current Weight</span></label>
              <div className="flex gap-2">
                <input type="number" value={currentWeight} onChange={(e) => setCurrentWeight(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={weightUnit} onChange={(e) => setWeightUnit(e.target.value as 'lbs' | 'kg')} className="select select-bordered">
                  <option value="lbs">lbs</option>
                  <option value="kg">kg</option>
                </select>
              </div>
            </div>
            
            <div className="flex justify-end">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Clear All
                </button>
            </div>

            <div className="my-1"></div>
            <div className="form-control">
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    About this tool
                </button>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>This calculator provides an estimate of your puppy's adult weight based on their current age, weight, and breed size category.</p>
                        <p>Different sized dogs grow at different rates. For example, a toy poodle is nearly full-grown at 10 months, while a Great Dane can continue growing for up to 2 years. This tool uses a growth rate formula specific to each size category for a more accurate prediction.</p>
                        <div className="alert alert-warning text-warning-content">
                            <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                            <span>This is an estimate only. Individual growth can be affected by genetics, diet, and health. The calculation is most reliable for puppies under 12 months.</span>
                        </div>
                    </div>
                )}
            </div>
            <div className="my-1"></div>
          </div>
        </div>

        {/* Right Side: Results */}
        <div className="flex-1 space-y-4 lg:ml-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateAdultSize} className="btn btn-primary w-full btn-lg">
                 Estimate Adult Weight
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter your puppy's details and click Estimate</p>}
            </div>
          </div>

          {isCalculated && (
            <>
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Weight Estimation</h3>
                <div className="text-center my-4">
                    <div className="text-5xl font-bold text-secondary">
                        {results.estimatedAdultWeightLbs[0]} - {results.estimatedAdultWeightLbs[1]} lbs
                    </div>
                    <div className="text-lg text-base-content/70">
                        ({results.estimatedAdultWeightKg[0]} - {results.estimatedAdultWeightKg[1]} kg)
                    </div>
                </div>
              </div>
            </div>
            
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Estimated Growth Curve</h3>
                <div className="h-72 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis 
                                type="number" 
                                dataKey="age" 
                                name="Age" 
                                unit=" mo" 
                                domain={[0, 'dataMax']}
                                label={{ value: 'Age (Months)', position: 'insideBottom', offset: -10 }}/>
                            <YAxis 
                                unit=" lbs"
                                domain={[0, 'dataMax + 10']}
                                label={{ value: 'Weight (lbs)', angle: -90, position: 'insideLeft' }}/>
                            <Tooltip formatter={(value, name) => [`${value} lbs`, 'Weight']}/>
                            <Legend />
                            <Line type="monotone" dataKey="weight" name="Estimated Growth" stroke="#8884d8" strokeWidth={2} dot={true} />
                            <ReferenceDot 
                                x={ageUnit === 'weeks' ? currentAge / 4.345 : currentAge} 
                                y={weightUnit === 'kg' ? currentWeight * KG_TO_LBS : currentWeight}
                                r={8} 
                                fill="#82ca9d" 
                                stroke="white"
                                ifOverflow="extendDomain">
                                <Legend payload={[{ value: 'Your Puppy', type: 'line', color: '#82ca9d' }]} />
                            </ReferenceDot>
                        </LineChart>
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