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
  Cell
} from 'recharts';

/**
 * A responsive and user-friendly calculator to determine how much food a dog needs.
 * It first calculates the dog's daily calorie requirement based on weight, age, and activity level.
 * It then uses the calorie density of a specific food to provide a precise feeding amount in cups.
 * The UI is built with DaisyUI and features Recharts for data visualization.
 */
export default function DogFoodCalculator() {
  // --- State Management ---
  // Dog Details
  const [weight, setWeight] = useState(25);
  const [weightUnit, setWeightUnit] = useState('lbs');
  const [age, setAge] = useState('adult');
  const [neuteredStatus, setNeuteredStatus] = useState('neutered');
  const [activityLevel, setActivityLevel] = useState('typical');
  
  // Food Details
  const [foodCalories, setFoodCalories] = useState(350); // kcal per cup

  // Results
  const [results, setResults] = useState({
    dailyCalories: 0,
    foodAmount: 0,
    rer: 0,
  });
  const [error, setError] = useState('');

  // --- UI State ---
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateFoodAmount = () => {
    // Validate inputs
    if (weight <= 0 || foodCalories <= 0) {
      setError('Weight and food calories must be positive numbers.');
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
    if (age === 'puppy_young') multiplier = 3.0; // Puppies 0-4 months [8]
    else if (age === 'puppy_older') multiplier = 2.0; // Puppies 4 months to adult [8]
    else { // Adult dog logic
      switch (activityLevel) {
        case 'inactive': multiplier = 1.2; break;
        case 'active': multiplier = 3.0; break;
        default: multiplier = neuteredStatus === 'neutered' ? 1.6 : 1.8; break;
      }
    }
    
    // 4. Calculate total daily calories (MER)
    const dailyCalories = rer * multiplier;
    
    // 5. Calculate food amount
    const foodAmount = dailyCalories / foodCalories;

    setResults({
      dailyCalories: Math.round(dailyCalories),
      foodAmount: parseFloat(foodAmount.toFixed(2)),
      rer: Math.round(rer),
    });
    setError('');
    setIsCalculated(true);
  };
  
  // --- Data for Chart (Memoized) ---
  const chartData = useMemo(() => {
    if(!isCalculated || foodCalories <= 0) return [];
    
    const maintenanceAmount = results.foodAmount;
    const weightLossCals = results.rer;
    const weightGainCals = results.dailyCalories * 1.2;

    return [
        { name: 'Weight Loss', amount: parseFloat((weightLossCals / foodCalories).toFixed(2)) },
        { name: 'Maintenance', amount: maintenanceAmount },
        { name: 'Weight Gain', amount: parseFloat((weightGainCals / foodCalories).toFixed(2)) }
    ];

  }, [isCalculated, results, foodCalories]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setWeight(25);
    setWeightUnit('lbs');
    setAge('adult');
    setNeuteredStatus('neutered');
    setActivityLevel('typical');
    setFoodCalories(350);
    setResults({ dailyCalories: 0, foodAmount: 0, rer: 0 });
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
            <h2 className="card-title">Feeding Details</h2>

            {/* Dog Details Section */}
            <div>
                <h3 className="font-medium text-lg mb-2">About Your Dog</h3>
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
                
                <div className={`space-y-4 mt-4 transition-opacity ${isPuppy ? 'opacity-50' : 'opacity-100'}`}>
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
            </div>

            {/* Food Details Section */}
            <div className="divider"></div>
            <div>
                <h3 className="font-medium text-lg mb-2">About The Food</h3>
                 <div className="form-control">
                  <label className="label"><span className="label-text font-medium">Calories per Cup (kcal)</span></label>
                  <input type="number" value={foodCalories} onChange={(e) => setFoodCalories(Number(e.target.value))} className="input input-bordered w-full" />
                  <label className="label">
                    <span className="label-text-alt">Check the "Calorie Content" on your dog food bag. [1]</span>
                  </label>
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
                        <p>This calculator helps you determine how much to feed your dog by combining their specific energy needs with the calorie content of their food. [4, 7]</p>
                        <ol className="list-decimal list-inside text-xs">
                            <li>First, it calculates your dog's daily calorie needs based on weight, age, and activity. [2]</li>
                            <li>Then, it divides that number by the "kcal/cup" value from your dog food label. [1]</li>
                            <li>The result is a tailored daily feeding recommendation in cups.</li>
                        </ol>
                        <p>This provides a more accurate starting point than the general guidelines on the food bag. [12] Always monitor your dog's body condition and adjust as needed, in consultation with your vet. [10]</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Chart */}
        <div className="flex-1 space-y-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateFoodAmount} className="btn btn-primary w-full btn-lg">
                 Calculate Feeding Amount
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter your dog's and their food's details.</p>}
            </div>
          </div>

          {isCalculated && (
            <>
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Daily Feeding Recommendation</h3>
                  <div className="space-y-3 mt-2">
                    <div className="flex justify-between items-center text-xl">
                      <span className="text-base-content/70">Amount to Feed Daily:</span>
                      <span className="font-bold text-primary">{results.foodAmount.toLocaleString()} cups</span>
                    </div>
                    <div className="divider my-0"></div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-base-content/70">Total Daily Calories:</span>
                      <span className="font-semibold">{results.dailyCalories.toLocaleString()} kcal</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Feeding Amounts for Weight Management</h3>
                  <div className="h-72 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis unit=" cups" width={80}/>
                        <Tooltip formatter={(value) => [`${(value as number).toLocaleString()} cups/day`, 'Target']} />
                        <Legend />
                        <Bar dataKey="amount" name="Daily Amount">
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