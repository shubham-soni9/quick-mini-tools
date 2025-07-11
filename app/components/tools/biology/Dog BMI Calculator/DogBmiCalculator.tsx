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
  ReferenceDot
} from 'recharts';

// --- Data & Helper Functions ---

const LBS_TO_KG = 0.453592;

const BREED_DATA: { [key: string]: { weightKg: { male: number[], female: number[] } } } = {
  'Affenpinscher': { weightKg: { male: [3, 4], female: [3, 4] } },
  'Afghan Hound': { weightKg: { male: [23, 27], female: [23, 27] } },
  'Airedale Terrier': { weightKg: { male: [23, 29], female: [18, 23] } },
  'Akita': { weightKg: { male: [45, 59], female: [32, 45] } },
  'Alaskan Malamute': { weightKg: { male: [36, 43], female: [32, 38] } },
  'American Eskimo Dog': { weightKg: { male: [8, 16], female: [8, 16] } },
  'Australian Shepherd': { weightKg: { male: [23, 29], female: [18, 25] } },
  'Basset Hound': { weightKg: { male: [23, 29], female: [20, 27] } },
  'Beagle': { weightKg: { male: [10, 11], female: [9, 10] } },
  'Bernese Mountain Dog': { weightKg: { male: [38, 50], female: [32, 43] } },
  'Boston Terrier': { weightKg: { male: [7, 11], female: [7, 11] } },
  'Boxer': { weightKg: { male: [27, 32], female: [22, 29] } },
  'Bulldog': { weightKg: { male: [22, 25], female: [18, 23] } },
  'Chihuahua': { weightKg: { male: [1.5, 3], female: [1.5, 3] } },
  'Cocker Spaniel': { weightKg: { male: [13, 16], female: [11, 14] } },
  'Collie': { weightKg: { male: [27, 34], female: [23, 29] } },
  'Dachshund (Standard)': { weightKg: { male: [7.3, 14.5], female: [7.3, 14.5] } },
  'Dalmatian': { weightKg: { male: [23, 27], female: [20, 25] } },
  'Doberman Pinscher': { weightKg: { male: [34, 45], female: [27, 38] } },
  'French Bulldog': { weightKg: { male: [9, 13], female: [8, 12] } },
  'German Shepherd': { weightKg: { male: [30, 40], female: [22, 32] } },
  'Golden Retriever': { weightKg: { male: [29, 34], female: [25, 29] } },
  'Great Dane': { weightKg: { male: [54, 90], female: [45, 59] } },
  'Labrador Retriever': { weightKg: { male: [29, 36], female: [25, 32] } },
  'Pomeranian': { weightKg: { male: [1.4, 3.2], female: [1.4, 3.2] } },
  'Poodle (Standard)': { weightKg: { male: [20, 32], female: [20, 27] } },
  'Pug': { weightKg: { male: [6, 8], female: [6, 8] } },
  'Rottweiler': { weightKg: { male: [50, 60], female: [35, 48] } },
  'Shetland Sheepdog': { weightKg: { male: [7, 11], female: [7, 11] } },
  'Shih Tzu': { weightKg: { male: [4, 7.2], female: [4, 7.2] } },
  'Siberian Husky': { weightKg: { male: [20, 27], female: [16, 23] } },
  'Yorkshire Terrier': { weightKg: { male: [2, 3.2], female: [2, 3.2] } },
};


// --- Main Component ---

export default function DogBmiCalculator() {
  // --- State Management ---
  const [dogWeight, setDogWeight] = useState<number>(25);
  const [weightUnit, setWeightUnit] = useState<'lbs' | 'kg'>('lbs');
  const [dogBreed, setDogBreed] = useState<string>('Labrador Retriever');
  const [gender, setGender] = useState<'male' | 'female'>('male');

  const [results, setResults] = useState({
    status: '',
    statusColor: '',
    idealRange: [0, 0],
    currentWeightKg: 0,
  });

  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // --- Calculation Logic ---
  const calculateWeightAssessment = () => {
    // Validate inputs
    if (dogWeight <= 0) {
      setError("Dog weight must be a positive number.");
      setIsCalculated(false);
      return;
    }
    const breedInfo = BREED_DATA[dogBreed];
    if (!breedInfo) {
      setError("Please select a valid breed.");
      setIsCalculated(false);
      return;
    }
    setError(null);

    const weightInKg = weightUnit === 'lbs' ? dogWeight * LBS_TO_KG : dogWeight;
    const idealRangeKg = breedInfo.weightKg[gender];
    const [minIdeal, maxIdeal] = idealRangeKg;

    let status = '';
    let statusColor = '';

    if (weightInKg < minIdeal * 0.9) {
        status = 'Significantly Underweight';
        statusColor = 'text-error';
    } else if (weightInKg < minIdeal) {
        status = 'Underweight';
        statusColor = 'text-warning';
    } else if (weightInKg > maxIdeal * 1.2) {
        status = 'Significantly Overweight / Obese';
        statusColor = 'text-error';
    } else if (weightInKg > maxIdeal) {
        status = 'Overweight';
        statusColor = 'text-warning';
    } else {
        status = 'Ideal Weight';
        statusColor = 'text-success';
    }

    setResults({
        status,
        statusColor,
        idealRange: idealRangeKg,
        currentWeightKg: parseFloat(weightInKg.toFixed(2)),
    });
    setIsCalculated(true);
  };
  
  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [{
        name: dogBreed,
        min: results.idealRange[0],
        max: results.idealRange[1],
        current: results.currentWeightKg,
    }];
  }, [isCalculated, results, dogBreed]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setDogWeight(25);
    setWeightUnit('lbs');
    setDogBreed('Labrador Retriever');
    setGender('male');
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
            <h2 className="card-title">Dog's Details</h2>
            
            {/* Dog's Breed */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Breed</span></label>
              <select value={dogBreed} onChange={(e) => setDogBreed(e.target.value)} className="select select-bordered w-full">
                {Object.keys(BREED_DATA).sort().map(breed => (
                  <option key={breed} value={breed}>{breed}</option>
                ))}
              </select>
            </div>
            
            {/* Dog's Gender */}
            <div className="form-control">
                <label className="label"><span className="label-text font-medium">Gender</span></label>
                <div className="flex gap-2">
                    <button onClick={() => setGender('male')} className={`btn flex-1 ${gender === 'male' ? 'btn-primary' : ''}`}>Male</button>
                    <button onClick={() => setGender('female')} className={`btn flex-1 ${gender === 'female' ? 'btn-secondary' : ''}`}>Female</button>
                </div>
            </div>

            {/* Dog's Weight */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Current Weight</span></label>
              <div className="flex gap-2">
                <input type="number" value={dogWeight} onChange={(e) => setDogWeight(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={weightUnit} onChange={(e) => setWeightUnit(e.target.value as any)} className="select select-bordered">
                  <option value="lbs">lbs</option>
                  <option value="kg">kg</option>
                </select>
              </div>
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
                        <p>This tool helps you assess your dog's weight by comparing it to the typical weight range for its breed and gender. [4, 8] It is not a true Body Mass Index (BMI) calculator, but rather a weight assessment guide. [5, 10]</p>
                        <p>The best way to assess your pet's health is through a Body Condition Score (BCS), which involves physically feeling their ribs and observing their body shape. [12, 14] A healthy dog should have an "hourglass" figure when viewed from above, and you should be able to feel their ribs with only a thin layer of fat. [14]</p>
                        <div className="alert alert-warning text-warning-content">
                            <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                           <span>This calculator is for informational purposes only. [3] Always consult your veterinarian for a comprehensive health and weight assessment. [2]</span>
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
              <button onClick={calculateWeightAssessment} className="btn btn-primary w-full btn-lg">
                 Assess My Dog's Weight
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter your dog's details and click Assess</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <>
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Weight Assessment Results</h3>
                 <div className="text-center my-4">
                    <div className={`text-4xl font-bold ${results.statusColor}`}>{results.status}</div>
                    <div className="text-lg text-base-content/70 mt-2">
                        Ideal weight for a {gender} {dogBreed} is between <strong>{results.idealRange[0]} kg</strong> and <strong>{results.idealRange[1]} kg</strong>.
                    </div>
                     <p className="text-sm text-base-content/60 mt-1">Your dog's current weight is {results.currentWeightKg} kg.</p>
                </div>
              </div>
            </div>
            
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Weight Range Chart</h3>
                <div className="h-48 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart layout="vertical" data={chartData} margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis type="number" domain={['dataMin - 5', 'dataMax + 5']} unit=" kg"/>
                            <YAxis type="category" dataKey="name" hide />
                            <Tooltip formatter={(value, name) => [`${value} kg`, typeof name === 'string' ? name.charAt(0).toUpperCase() + name.slice(1) : name]}/>
                            <Legend />
                            <Bar dataKey="min" name="Ideal Min" stackId="a" fill="#a5f3fc" />
                            <Bar dataKey="max" name="Ideal Max" stackId="a" fill="#67e8f9" />
                            <ReferenceDot
                                y={dogBreed}
                                x={results.currentWeightKg}
                                r={8}
                                fill="#f43f5e"
                                stroke="white"
                                isFront={true}
                                ifOverflow="extendDomain" >
                                <Legend payload={[{ value: 'Your Dog', type: 'line', color: '#f43f5e' }]} />
                             </ReferenceDot>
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