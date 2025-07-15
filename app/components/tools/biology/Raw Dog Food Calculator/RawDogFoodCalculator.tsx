"use client";

import { useState, useMemo } from 'react';
import {
  PieChart,
  Pie,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell
} from 'recharts';

// --- Constants ---
const LBS_TO_KG = 0.453592;
const KG_TO_G = 1000;
const G_TO_OZ = 0.035274;

const FEEDING_PERCENTAGES: { [key: string]: { percent: number; description: string } } = {
  'Puppy (4-12 months)': { percent: 4.5, description: "Higher percentage for growth" },
  'Adult (Active)': { percent: 3.0, description: "For highly active or working dogs" },
  'Adult (Normal)': { percent: 2.5, description: "Standard for a healthy, moderately active adult" },
  'Adult (Less Active/Senior)': { percent: 2.0, description: "For less active or older dogs to maintain weight" },
  'Weight Loss': { percent: 1.5, description: "Reduced amount to help with weight management" }
};

const BARF_RATIOS = {
    muscleMeat: 0.80,
    edibleBone: 0.10,
    liver: 0.05,
    otherOrgan: 0.05
};

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

// --- Main Component ---
export default function RawDogFoodCalculator() {
  // --- State Management ---
  const [dogWeight, setDogWeight] = useState<number>(50);
  const [weightUnit, setWeightUnit] = useState<'lbs' | 'kg'>('lbs');
  const [lifeStage, setLifeStage] = useState<string>('Adult (Normal)');
  const [mealsPerDay, setMealsPerDay] = useState<number>(2);

  const [results, setResults] = useState({
    totalDailyGrams: 0,
    gramsPerMeal: 0,
    breakdown: { muscleMeat: 0, edibleBone: 0, liver: 0, otherOrgan: 0 }
  });

  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // --- Calculation Logic ---
  const calculateRawDiet = () => {
    if (dogWeight <= 0) {
      setError("Dog's weight must be a positive number.");
      setIsCalculated(false);
      return;
    }
    setError(null);

    const weightInKg = weightUnit === 'lbs' ? dogWeight * LBS_TO_KG : dogWeight;
    const feedingPercent = FEEDING_PERCENTAGES[lifeStage].percent / 100;
    
    const totalDailyGrams = weightInKg * feedingPercent * KG_TO_G;
    const gramsPerMeal = totalDailyGrams / mealsPerDay;

    const breakdown = {
        muscleMeat: totalDailyGrams * BARF_RATIOS.muscleMeat,
        edibleBone: totalDailyGrams * BARF_RATIOS.edibleBone,
        liver: totalDailyGrams * BARF_RATIOS.liver,
        otherOrgan: totalDailyGrams * BARF_RATIOS.otherOrgan
    };

    setResults({
        totalDailyGrams: parseFloat(totalDailyGrams.toFixed(1)),
        gramsPerMeal: parseFloat(gramsPerMeal.toFixed(1)),
        breakdown: {
            muscleMeat: parseFloat(breakdown.muscleMeat.toFixed(1)),
            edibleBone: parseFloat(breakdown.edibleBone.toFixed(1)),
            liver: parseFloat(breakdown.liver.toFixed(1)),
            otherOrgan: parseFloat(breakdown.otherOrgan.toFixed(1))
        }
    });
    setIsCalculated(true);
  };
  
  const pieChartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
        { name: 'Muscle Meat (80%)', value: results.breakdown.muscleMeat },
        { name: 'Edible Bone (10%)', value: results.breakdown.edibleBone },
        { name: 'Liver (5%)', value: results.breakdown.liver },
        { name: 'Other Organs (5%)', value: results.breakdown.otherOrgan },
    ];
  }, [isCalculated, results]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setDogWeight(50);
    setWeightUnit('lbs');
    setLifeStage('Adult (Normal)');
    setMealsPerDay(2);
    setIsCalculated(false);
    setError(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Dog's Information</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Dog's Weight</span></label>
              <div className="flex gap-2">
                <input type="number" value={dogWeight} onChange={(e) => setDogWeight(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={weightUnit} onChange={(e) => setWeightUnit(e.target.value as 'lbs' | 'kg')} className="select select-bordered">
                  <option value="lbs">lbs</option>
                  <option value="kg">kg</option>
                </select>
              </div>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Life Stage / Activity Level</span></label>
              <select value={lifeStage} onChange={(e) => setLifeStage(e.target.value)} className="select select-bordered w-full">
                {Object.keys(FEEDING_PERCENTAGES).map(stage => (
                  <option key={stage} value={stage}>{stage}</option>
                ))}
              </select>
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Meals Per Day</span></label>
              <select value={mealsPerDay} onChange={(e) => setMealsPerDay(Number(e.target.value))} className="select select-bordered w-full">
                  <option value={1}>1 Meal</option>
                  <option value={2}>2 Meals</option>
                  <option value={3}>3 Meals</option>
              </select>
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
                        <p>This calculator provides a starting point for a Biologically Appropriate Raw Food (BARF) diet based on the popular 80/10/5/5 model (80% muscle meat, 10% bone, 5% liver, 5% other organ). [2, 5]</p>
                        <ul className="list-disc list-inside">
                           <li><strong>Adjust as Needed:</strong> This is a guideline. Monitor your dog's body condition and adjust the total amount up or down to maintain a healthy weight. [3]</li>
                           <li><strong>Variety is Key:</strong> Rotate different proteins (e.g., chicken, beef, turkey) and organs to ensure a wide range of nutrients. [3]</li>
                        </ul>
                        <div className="alert alert-error text-error-content">
                             <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                           <span><strong>IMPORTANT:</strong> Raw feeding carries risks and may not be suitable for all dogs, especially those with certain health conditions. [8] Always consult a veterinarian or certified canine nutritionist before starting a raw diet to ensure it is balanced and safe for your pet. [3, 8]</span>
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
              <button onClick={calculateRawDiet} className="btn btn-primary w-full btn-lg">
                 Calculate Daily Ration
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter your dog's info to calculate their daily raw food needs</p>}
            </div>
          </div>

          {isCalculated && (
            <>
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Feeding Recommendation</h3>
                <div className="text-center my-4">
                    <div className="text-5xl font-bold text-secondary">{results.totalDailyGrams} g</div>
                    <div className="text-lg text-base-content/70">Total Food Per Day</div>
                    <p className="text-sm text-base-content/60 mt-1">~ {(results.totalDailyGrams * G_TO_OZ).toFixed(1)} oz per day</p>
                </div>
                 <div className="divider text-sm">Per Meal</div>
                <p className="text-center text-xl font-medium">
                    {results.gramsPerMeal} g / meal ({mealsPerDay}x daily)
                </p>
              </div>
            </div>
            
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Daily Diet Breakdown (80/10/5/5)</h3>
                <div className="h-72 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                       <PieChart>
                          <Pie
                            data={pieChartData}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                            label={(entry) => `${entry.value}g`}
                          >
                            {pieChartData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip formatter={(value) => `${value}g`}/>
                          <Legend />
                        </PieChart>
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