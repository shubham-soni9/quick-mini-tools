"use client";

import { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell
} from 'recharts';

/**
 * A responsive and user-friendly calculator to determine a dog's daily calorie needs.
 * It uses the Resting Energy Requirement (RER) formula and applies multipliers based on
 * the dog's weight, age, activity level, and neutered status to provide a tailored recommendation.
 * The UI is built with DaisyUI and features Recharts for data visualization.
 */
export default function DogNutritionCalculator() {
  // --- State Management ---
  const [weight, setWeight] = useState(25);
  const [weightUnit, setWeightUnit] = useState('lbs');
  const [age, setAge] = useState('adult'); // puppy_young, puppy_older, adult
  const [neuteredStatus, setNeuteredStatus] = useState('neutered'); // neutered, intact
  const [activityLevel, setActivityLevel] = useState('typical'); // inactive, typical, active

  const [results, setResults] = useState({
    dailyCalories: 0,
    rer: 0,
  });
  const [error, setError] = useState('');

  // --- UI State ---
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateCalories = () => {
    // Validate inputs
    if (weight <= 0) {
      setError('Dog\'s weight must be a positive number.');
      setIsCalculated(false);
      return;
    }

    // 1. Convert weight to kilograms
    const weightInKg = weightUnit === 'lbs' ? weight / 2.20462 : weight;

    // 2. Calculate Resting Energy Requirement (RER)
    // Formula: RER = 70 * (weight_in_kg ^ 0.75) [2, 7]
    const rer = 70 * Math.pow(weightInKg, 0.75);

    // 3. Determine the multiplier based on life stage and activity
    let multiplier = 1.6;
    if (age === 'puppy_young') {
      multiplier = 3.0; // For puppies 0-4 months [8]
    } else if (age === 'puppy_older') {
      multiplier = 2.0; // For puppies 4 months to adult [8]
    } else { // Adult dog logic
      switch (activityLevel) {
        case 'inactive':
          multiplier = 1.2; // Inactive or senior dogs [8]
          break;
        case 'active':
          multiplier = 3.0; // Active, working, or sporting dogs (can range from 2.0 to 5.0) [8]
          break;
        case 'typical':
        default:
          multiplier = neuteredStatus === 'neutered' ? 1.6 : 1.8; // Typical neutered or intact adult [8]
          break;
      }
    }
    
    // 4. Calculate total daily calories (Maintenance Energy Requirement or MER)
    const dailyCalories = rer * multiplier;

    setResults({
      dailyCalories: Math.round(dailyCalories),
      rer: Math.round(rer),
    });
    setError('');
    setIsCalculated(true);
  };
  
  // --- Data for Chart (Memoized) ---
  const chartData = useMemo(() => {
    if(!isCalculated) return [];
    
    const maintenance = results.dailyCalories;
    // For weight loss, a common recommendation is to feed based on RER, or 80% of current intake.
    const weightLoss = Math.round(results.rer); 
    const weightGain = Math.round(maintenance * 1.2);
    
    return [
        { name: 'Weight Loss Plan', calories: weightLoss },
        { name: 'Maintenance', calories: maintenance },
        { name: 'Weight Gain Plan', calories: weightGain }
    ];

  }, [isCalculated, results]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setWeight(25);
    setWeightUnit('lbs');
    setAge('adult');
    setNeuteredStatus('neutered');
    setActivityLevel('typical');
    setResults({ dailyCalories: 0, rer: 0 });
    setError('');
    setIsCalculated(false);
  };
  
  const isPuppy = age === 'puppy_young' || age === 'puppy_older';

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/f">
          <div className="card-body space-y-4">
            <h2 className="card-title">Dog's Details</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Dog's Weight</span></label>
              <div className="flex gap-2">
                <input type="number" value={weight} onChange={(e) => setWeight(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={weightUnit} onChange={(e) => setWeightUnit(e.target.value as 'lbs' | 'kg')} className="select select-bordered">
                  <option value="lbs">lbs</option>
                  <option value="kg">kg</option>
                </select>
              </div>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Age</span></label>
              <select value={age} onChange={(e) => setAge(e.target.value as 'puppy_young' | 'puppy_older' | 'adult')} className="select select-bordered w-full">
                <option value="adult">Adult (1+ year)</option>
                <option value="puppy_older">Puppy (4-12 months)</option>
                <option value="puppy_young">Puppy (0-4 months)</option>
              </select>
            </div>
            
            {/* Adult-specific options */}
            <div className={`space-y-4 transition-opacity ${isPuppy ? 'opacity-50' : 'opacity-100'}`}>
              <div className="form-control">
                <label className="label"><span className="label-text font-medium">Neutered Status</span></label>
                <select value={neuteredStatus} onChange={(e) => setNeuteredStatus(e.target.value as 'neutered' | 'intact')} className="select select-bordered w-full" disabled={isPuppy}>
                  <option value="neutered">Neutered / Spayed</option>
                  <option value="intact">Intact</option>
                </select>
              </div>

              <div className="form-control">
                <label className="label"><span className="label-text font-medium">Activity Level</span></label>
                <select value={activityLevel} onChange={(e) => setActivityLevel(e.target.value as 'inactive' | 'typical' | 'active')} className="select select-bordered w-full" disabled={isPuppy}>
                  <option value="typical">Typical (walks, playtime)</option>
                  <option value="inactive">Inactive / Senior</option>
                  <option value="active">Active / Working Dog</option>
                </select>
              </div>
            </div>
            
            <div className="flex justify-end">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Clear All
                </button>
            </div>
            <div className="space-y-1"></div>
            <div className="form-control">
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    About this tool
                </button>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>This calculator estimates your dog's daily calorie needs, a key factor in maintaining a healthy weight. [4] It starts by calculating the Resting Energy Requirement (RER), the basic energy needed for essential body functions. [2]</p>
                        <p>It then multiplies the RER by a factor that accounts for the dog's life stage (puppy, adult), activity level, and neutered status to find the total daily requirement. [8, 12]</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Daily Calories = (70 × kg⁰⁷⁵) × Multiplier</p>
                        <p>This is an estimate. Always consult your veterinarian to determine the best diet for your dog's specific needs. [4, 10]</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Chart */}
        <div className="flex-1 space-y-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateCalories} className="btn btn-primary w-full btn-lg">
                 Calculate Calorie Needs
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter your dog's details and click Calculate.</p>}
            </div>
          </div>

          {isCalculated && (
            <>
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Nutrition Summary</h3>
                  <div className="space-y-3 mt-2">
                    <div className="flex justify-between items-center text-xl">
                      <span className="text-base-content/70">Recommended Daily Intake:</span>
                      <span className="font-bold text-primary">{results.dailyCalories.toLocaleString()} kcal</span>
                    </div>
                    <div className="divider my-0"></div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-base-content/70">Resting Energy Needs (RER):</span>
                      <span className="font-semibold">{results.rer.toLocaleString()} kcal</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Calorie Goals for Weight Management</h3>
                  <div className="h-72 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis unit=" kcal" width={80}/>
                        <Tooltip formatter={(value) => [`${(value as number).toLocaleString()} kcal/day`, 'Target']} />
                        <Legend />
                        <Bar dataKey="calories" name="Target Calories">
                            <Cell fill="#f87171" />
                            <Cell fill="#3b82f6" />
                            <Cell fill="#facc15" />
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