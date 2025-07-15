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

// Main Component for the Omega-3 For Dogs Calculator
export default function Omega3ForDogsCalculator() {
  // --- State Management ---
  // Inputs
  const [dogWeight, setDogWeight] = useState<number>(50);
  const [weightUnit, setWeightUnit] = useState<'lbs' | 'kg'>('lbs');

  // Outputs
  const [results, setResults] = useState<{
    lowDoseMg: number;
    highDoseMg: number;
  } | null>(null);
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'dosageRange' | 'context'>('dosageRange');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateDosage = () => {
    // Validate inputs
    if (dogWeight <= 0) {
      setError('Dog weight must be a positive number.');
      setIsCalculated(false);
      return;
    }
    setError('');

    // Convert weight to kilograms (kg) if it's in pounds
    const weightInKg = weightUnit === 'lbs' ? dogWeight / 2.20462 : dogWeight;
    
    // A common therapeutic dose is 75-100 mg/kg of combined EPA+DHA per day. [5]
    const lowDoseMg = weightInKg * 75;
    const highDoseMg = weightInKg * 100;
    
    setResults({
      lowDoseMg: Math.round(lowDoseMg),
      highDoseMg: Math.round(highDoseMg),
    });
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const doseRangeData = useMemo(() => {
    if(!isCalculated || !results) return [];
    return [
        { name: 'Low End of Range', dose_mg: results.lowDoseMg },
        { name: 'High End of Range', dose_mg: results.highDoseMg },
    ];
  }, [isCalculated, results]);

  const dosageContextData = useMemo(() => {
     const weights = [10, 25, 50, 75, 100]; // In lbs
     return weights.map(w => {
         const weightInKg = w / 2.20462;
         // Using an average dose of 87.5 mg/kg for the context chart
         const avgDoseMg = weightInKg * 87.5; 
         return {
             name: `${w} lbs`,
             dose_mg: Math.round(avgDoseMg),
         }
     });
  }, []);
  
  const currentWeightInLbs = weightUnit === 'kg' ? dogWeight * 2.20462 : dogWeight;


  // --- UI Helper Functions ---
  const clearAll = () => {
    setDogWeight(50);
    setWeightUnit('lbs');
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
            <h2 className="card-title">Dog's Information</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Dog's Weight</span></label>
              <div className="flex gap-2">
                <input type="number" value={dogWeight} onChange={(e) => setDogWeight(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={weightUnit} onChange={(e) => setWeightUnit(e.target.value as 'lbs' | 'kg')} className="select select-bordered">
                  <option value="lbs">lbs (pounds)</option>
                  <option value="kg">kg (kilograms)</option>
                </select>
              </div>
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
                        <p>Omega-3 fatty acids, particularly EPA and DHA from fish oil, provide numerous health benefits for dogs. They support joint health, improve skin and coat, and benefit cardiovascular and cognitive function. [1, 2, 4]</p>
                        <p>This calculator provides a general therapeutic dosage recommendation based on weight, commonly cited as <strong>75-100 mg per kg</strong> of body weight. [5]</p>
                        <div role="alert" className="alert alert-warning mt-2">
                          <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                          <span><strong>Consult Your Vet:</strong> This tool is for informational purposes only. The ideal dose depends on your dog's health, diet, and the specific supplement. Always check with your veterinarian before giving your dog any new supplement. [1, 3]</span>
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
              <button onClick={calculateDosage} className="btn btn-primary w-full btn-lg">
                 Calculate Dosage
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter your dog's weight to see a dosage recommendation.</p>}
            </div>
          </div>

          {isCalculated && results && (
            <>
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Recommended Daily Dosage</h3>
                   <div className="text-center my-4">
                    <p className="text-base-content/70">Therapeutic Range (Total EPA + DHA)</p>
                    <p className="text-5xl font-bold text-primary">{results.lowDoseMg} - {results.highDoseMg} mg</p>
                    <p className="text-sm text-base-content/60 mt-2">per day</p>
                  </div>
                  <div className="divider my-0"></div>
                   <div className="text-center text-sm mt-2 text-base-content/80">
                    Always check the supplement's label for EPA and DHA content and give with food to improve absorption and reduce side effects.
                   </div>
                </div>
              </div>

              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <div className="tabs tabs-boxed">
                    <a className={`tab ${activeChart === 'dosageRange' ? 'tab-active' : ''}`} onClick={() => setActiveChart('dosageRange')}>Your Dog's Dose</a> 
                    <a className={`tab ${activeChart === 'context' ? 'tab-active' : ''}`} onClick={() => setActiveChart('context')}>Dose by Weight</a>
                  </div>
                
                  <div className="h-72 mt-4">
                    {activeChart === 'dosageRange' && (
                       <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={doseRangeData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                           <CartesianGrid strokeDasharray="3 3" />
                           <XAxis dataKey="name" />
                           <YAxis unit=" mg" />
                           <Tooltip formatter={(value) => `${value} mg`} />
                           <Bar dataKey="dose_mg" name="Dose (mg)">
                             <Cell fill="hsl(var(--p))" />
                             <Cell fill="hsl(var(--a))" />
                           </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    )}

                     {activeChart === 'context' && (
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={dosageContextData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" />
                          <YAxis unit=" mg" />
                          <Tooltip formatter={(value) => `${value} mg`} />
                          <Legend payload={[{ value: 'Your Dog\'s Weight', type: 'rect', color: 'hsl(var(--a))' }, { value: 'Other Weights', type: 'rect', color: 'hsl(var(--p))' }]}/>
                          <Bar dataKey="dose_mg" name="Average Dose (mg)">
                            {dosageContextData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={Math.abs(parseFloat(entry.name) - currentWeightInLbs) < 10 ? 'hsl(var(--a))' : 'hsl(var(--p))'} />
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