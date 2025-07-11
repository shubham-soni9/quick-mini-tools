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
 * A responsive and user-friendly calculator to estimate a dog's daily water needs.
 * It provides a baseline recommendation based on weight and adjusts it based on factors like
 * activity, weather, and diet type.
 * The UI is built with DaisyUI and features Recharts for data visualization.
 */
export default function DogWaterIntakeCalculator() {
  // --- State Management ---
  // Inputs
  const [weight, setWeight] = useState(40);
  const [weightUnit, setWeightUnit] = useState('lbs');
  const [activityLevel, setActivityLevel] = useState('normal'); // inactive, normal, active
  const [weather, setWeather] = useState('normal'); // normal, hot
  const [dietType, setDietType] = useState('dry'); // dry, wet

  // Results
  const [results, setResults] = useState({
    baseIntakeOz: 0,
    adjustedIntakeOz: 0,
  });
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateIntake = () => {
    // Validate inputs
    if (weight <= 0) {
      setError('Dog\'s weight must be a positive number.');
      setIsCalculated(false);
      return;
    }

    // 1. Standardize weight to pounds (lbs)
    const weightInLbs = weightUnit === 'kg' ? weight * 2.20462 : weight;

    // 2. Calculate baseline water intake. A common rule is 1 ounce per pound of body weight. [2, 10]
    const baseIntake = weightInLbs;

    // 3. Define adjustment factors
    let activityFactor = 1.0;
    if (activityLevel === 'active') activityFactor = 1.5;

    let weatherFactor = 1.0;
    if (weather === 'hot') weatherFactor = 1.5;

    // Dogs on wet food get a significant amount of water from their diet. [11]
    let dietFactor = 1.0;
    if (dietType === 'wet') dietFactor = 0.8;

    // 4. Calculate adjusted intake
    const adjustedIntake = baseIntake * activityFactor * weatherFactor * dietFactor;

    setResults({
      baseIntakeOz: parseFloat(baseIntake.toFixed(1)),
      adjustedIntakeOz: parseFloat(adjustedIntake.toFixed(1)),
    });
    setError('');
    setIsCalculated(true);
  };
  
  // --- Memoized Data for Chart & Display ---
  const displayResults = useMemo(() => {
    if (!isCalculated) return null;
    const oz = results.adjustedIntakeOz;
    const cups = oz / 8; // 1 cup = 8 oz
    const ml = oz * 29.5735; // 1 oz = 29.5735 mL
    
    return {
      oz: oz.toLocaleString(),
      cups: cups.toFixed(1),
      ml: Math.round(ml).toLocaleString()
    };
  }, [isCalculated, results]);

  const chartData = useMemo(() => {
    if(!isCalculated) return [];
    return [
      { name: 'Baseline', intake: results.baseIntakeOz },
      { name: 'Adjusted Recommendation', intake: results.adjustedIntakeOz }
    ];
  }, [isCalculated, results]);


  // --- UI Helper Functions ---
  const clearAll = () => {
    setWeight(40);
    setWeightUnit('lbs');
    setActivityLevel('normal');
    setWeather('normal');
    setDietType('dry');
    setResults({ baseIntakeOz: 0, adjustedIntakeOz: 0 });
    setError('');
    setIsCalculated(false);
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Dog's Details & Environment</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Dog's Weight</span></label>
              <div className="flex gap-2">
                <input type="number" value={weight} onChange={(e) => setWeight(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={weightUnit} onChange={(e) => setWeightUnit(e.target.value)} className="select select-bordered">
                  <option value="lbs">lbs</option>
                  <option value="kg">kg</option>
                </select>
              </div>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Daily Activity Level</span></label>
              <select value={activityLevel} onChange={(e) => setActivityLevel(e.target.value)} className="select select-bordered w-full">
                <option value="normal">Normal / Typical</option>
                <option value="inactive">Inactive / Low Activity</option>
                <option value="active">Very Active / Working</option>
              </select>
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Primary Weather</span></label>
              <select value={weather} onChange={(e) => setWeather(e.target.value)} className="select select-bordered w-full">
                <option value="normal">Temperate / Indoors</option>
                <option value="hot">Hot Weather</option>
              </select>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Primary Diet Type</span></label>
              <select value={dietType} onChange={(e) => setDietType(e.target.value)} className="select select-bordered w-full">
                <option value="dry">Mostly Dry Food (Kibble)</option>
                <option value="wet">Mostly Wet/Canned Food</option>
              </select>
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
                        <p>This calculator provides an estimate of a dog's daily water needs, a crucial component of their health. [1] Proper hydration is essential for virtually all bodily functions, including digestion, nutrient transport, and temperature regulation. [1, 5]</p>
                        <p>A general guideline is that a dog should drink about 1 ounce of water for every pound of body weight each day (or ~60 mL per kg). [2, 10] However, this amount can change based on:</p>
                        <ul className="list-disc list-inside text-xs">
                           <li><strong>Activity:</strong> More active dogs need more water. [5]</li>
                           <li><strong>Weather:</strong> Hot weather increases the need for water to cool down. [5]</li>
                           <li><strong>Diet:</strong> Dogs eating dry kibble need to drink more water than those eating wet food. [11]</li>
                           <li><strong>Health:</strong> Certain medical conditions can affect thirst. [9]</li>
                        </ul>
                        <p>Always ensure fresh, clean water is available. Consult a vet if you notice sudden changes in your dog's drinking habits. [9]</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Chart */}
        <div className="flex-1 space-y-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateIntake} className="btn btn-primary w-full btn-lg">
                 Calculate Water Intake
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter your dog's details to see their estimated needs.</p>}
            </div>
          </div>

          {isCalculated && displayResults && (
            <>
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Estimated Daily Water Requirement</h3>
                  <div className="text-center my-4">
                      <div className="text-4xl font-bold text-primary">{displayResults.cups} Cups</div>
                      <div className="text-base-content/70 mt-2">
                          ({displayResults.oz} oz / {displayResults.ml} mL)
                      </div>
                  </div>
                </div>
              </div>

              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Intake Comparison</h3>
                  <div className="h-72 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis unit=" oz" />
                        <Tooltip formatter={(value) => [`${value} oz`, 'Intake']} />
                        <Legend />
                        <Bar dataKey="intake" name="Estimated Intake (oz)">
                            <Cell fill="#8884d8" />
                            <Cell fill="#82ca9d" />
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