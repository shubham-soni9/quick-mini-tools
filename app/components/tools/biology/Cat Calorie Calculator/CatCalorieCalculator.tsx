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

// Multipliers for Daily Energy Requirement (DER) based on life stage
const DER_MULTIPLIERS = {
    ideal_neutered: 1.2,
    ideal_intact: 1.4,
    overweight_loss: 0.8,
    underweight_gain: 1.6,
    kitten: 2.5,
    senior: 1.1,
};

// Main Component for the Cat Calorie Calculator
export default function CatCalorieCalculator() {
  // --- State Management ---
  // Inputs
  const [catWeight, setCatWeight] = useState<number>(10);
  const [weightUnit, setWeightUnit] = useState<'lbs' | 'kg'>('lbs');
  const [catCondition, setCatCondition] = useState<keyof typeof DER_MULTIPLIERS>('ideal_neutered');

  // Outputs
  const [results, setResults] = useState<{
    rer: number; // Resting Energy Requirement
    der: number; // Daily Energy Requirement
  } | null>(null);
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'calories' | 'context'>('calories');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateCalories = () => {
    // Validate inputs
    if (catWeight <= 0) {
      setError('Cat weight must be a positive number.');
      setIsCalculated(false);
      return;
    }
    setError('');

    // Convert weight to kilograms (kg)
    const weightInKg = weightUnit === 'lbs' ? catWeight / 2.20462 : catWeight;
    
    // RER formula: 70 * (weight_in_kg ^ 0.75) [2, 5, 6]
    const rer = 70 * Math.pow(weightInKg, 0.75);

    // DER = RER * multiplier
    const multiplier = DER_MULTIPLIERS[catCondition];
    const der = rer * multiplier;
    
    setResults({
      rer: Math.round(rer),
      der: Math.round(der),
    });
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const calorieData = useMemo(() => {
    if(!isCalculated || !results) return [];
    return [
        { name: 'Resting (RER)', calories: results.rer },
        { name: 'Daily (DER)', calories: results.der },
    ];
  }, [isCalculated, results]);

  const calorieContextData = useMemo(() => {
     const weights = [5, 8, 10, 12, 15]; // In lbs
     return weights.map(w => {
         const weightInKg = w / 2.20462;
         const rer = 70 * Math.pow(weightInKg, 0.75);
         // Using the most common condition (neutered adult) for context
         const der = rer * DER_MULTIPLIERS.ideal_neutered; 
         return {
             name: `${w} lbs`,
             calories: Math.round(der),
         }
     });
  }, []);
  
  const currentWeightInLbs = weightUnit === 'kg' ? catWeight * 2.20462 : catWeight;


  // --- UI Helper Functions ---
  const clearAll = () => {
    setCatWeight(10);
    setWeightUnit('lbs');
    setCatCondition('ideal_neutered');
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
            <h2 className="card-title">Cat's Details</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Cat's Weight</span></label>
              <div className="flex gap-2">
                <input type="number" value={catWeight} onChange={(e) => setCatWeight(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={weightUnit} onChange={(e) => setWeightUnit(e.target.value as 'lbs' | 'kg')} className="select select-bordered">
                  <option value="lbs">lbs (pounds)</option>
                  <option value="kg">kg (kilograms)</option>
                </select>
              </div>
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Cat's Condition</span></label>
              <select value={catCondition} onChange={(e) => setCatCondition(e.target.value as keyof typeof DER_MULTIPLIERS)} className="select select-bordered w-full">
                <option value="ideal_neutered">Neutered Adult</option>
                <option value="ideal_intact">Intact Adult</option>
                <option value="overweight_loss">Overweight (for weight loss)</option>
                <option value="underweight_gain">Underweight (for weight gain)</option>
                <option value="kitten">Kitten (&lt;1 year)</option>
                <option value="senior">Senior (7+ years)</option>
              </select>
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
                        <p>This calculator estimates your cat's daily calorie needs using a two-step process common in veterinary nutrition. [2, 5]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Resting Energy Requirement (RER):</strong> The calories needed for basic functions at rest. Calculated as `70 * (weight_kg^0.75)`. [6]</li>
                            <li><strong>Daily Energy Requirement (DER):</strong> RER is multiplied by a factor based on the cat's life stage and condition to find its total daily needs. [2]</li>
                        </ul>
                        <div role="alert" className="alert alert-warning mt-2">
                          <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                          <span><strong>Consult Your Vet:</strong> This is an estimate. Your veterinarian can provide the most accurate recommendation based on a physical examination. Always consult them before changing your cat's diet. [1, 3]</span>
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
              <button onClick={calculateCalories} className="btn btn-primary w-full btn-lg">
                 Calculate Calories
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter your cat's details to estimate its daily calorie needs.</p>}
            </div>
          </div>

          {isCalculated && results && (
            <>
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Daily Calorie Recommendation</h3>
                   <div className="text-center my-4">
                    <p className="text-base-content/70">Total Daily Needs (DER)</p>
                    <p className="text-5xl font-bold text-primary">{results.der}</p>
                    <p className="text-base-content/70 mt-2">kcal / day</p>
                  </div>
                  <div className="divider my-0"></div>
                   <div className="flex justify-center items-center text-center mt-2">
                        <p className="text-sm text-base-content/80">Basal needs at rest (RER) are approximately <strong>{results.rer} kcal/day</strong>.</p>
                   </div>
                </div>
              </div>

              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <div className="tabs tabs-boxed">
                    <a className={`tab ${activeChart === 'calories' ? 'tab-active' : ''}`} onClick={() => setActiveChart('calories')}>Your Cat's Needs</a> 
                    <a className={`tab ${activeChart === 'context' ? 'tab-active' : ''}`} onClick={() => setActiveChart('context')}>Needs by Weight</a>
                  </div>
                
                  <div className="h-72 mt-4">
                    {activeChart === 'calories' && (
                       <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={calorieData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                           <CartesianGrid strokeDasharray="3 3" />
                           <XAxis dataKey="name" />
                           <YAxis unit=" kcal" />
                           <Tooltip formatter={(value) => `${value} kcal`} />
                           <Bar dataKey="calories" name="Calories (kcal)">
                             <Cell fill="hsl(var(--p))" />
                             <Cell fill="hsl(var(--a))" />
                           </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    )}

                     {activeChart === 'context' && (
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={calorieContextData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" />
                          <YAxis unit=" kcal" />
                          <Tooltip formatter={(value) => `${value} kcal`} />
                          <Legend payload={[{ value: 'Your Cat\'s Weight', type: 'rect', color: 'hsl(var(--a))' }, { value: 'Other Weights', type: 'rect', color: 'hsl(var(--p))' }]}/>
                          <Bar dataKey="calories" name="Daily Calories (kcal)">
                            {calorieContextData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={Math.abs(parseFloat(entry.name) - currentWeightInLbs) < 2 ? 'hsl(var(--a))' : 'hsl(var(--p))'} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    )}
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