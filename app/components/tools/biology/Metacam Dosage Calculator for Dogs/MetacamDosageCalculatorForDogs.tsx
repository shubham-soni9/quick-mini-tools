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
  Label
} from 'recharts';

// Main Component for the Metacam Dosage Calculator
export default function MetacamDosageCalculator() {
  // --- State Management ---
  // Inputs
  const [dogWeight, setDogWeight] = useState<number>(45);
  const [weightUnit, setWeightUnit] = useState<'lbs' | 'kg'>('lbs');
  const [concentration] = useState<number>(1.5); // Common oral suspension for dogs is 1.5 mg/mL [5, 9]

  // Outputs
  const [results, setResults] = useState<{
    initialDoseMg: number;
    initialDoseMl: number;
    maintenanceDoseMg: number;
    maintenanceDoseMl: number;
  } | null>(null);
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'doses' | 'context'>('doses');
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

    // Convert weight to kilograms (kg)
    const weightInKg = weightUnit === 'lbs' ? dogWeight / 2.20462 : dogWeight;
    
    // Initial dose is 0.2 mg/kg on the first day [1, 3, 5]
    const initialDoseMg = weightInKg * 0.2;
    const initialDoseMl = initialDoseMg / concentration;

    // Maintenance dose is 0.1 mg/kg on subsequent days [1, 3, 5]
    const maintenanceDoseMg = weightInKg * 0.1;
    const maintenanceDoseMl = maintenanceDoseMg / concentration;
    
    setResults({
      initialDoseMg: parseFloat(initialDoseMg.toFixed(2)),
      initialDoseMl: parseFloat(initialDoseMl.toFixed(2)),
      maintenanceDoseMg: parseFloat(maintenanceDoseMg.toFixed(2)),
      maintenanceDoseMl: parseFloat(maintenanceDoseMl.toFixed(2)),
    });
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const doseComparisonData = useMemo(() => {
    if(!isCalculated || !results) return [];
    return [
        { name: 'Initial Dose', dose_ml: results.initialDoseMl },
        { name: 'Maintenance Dose', dose_ml: results.maintenanceDoseMl },
    ];
  }, [isCalculated, results]);

  const dosageContextData = useMemo(() => {
     const weights = [10, 25, 50, 75, 100]; // In lbs
     return weights.map(w => {
         const weightInKg = w / 2.20462;
         const maintenanceDoseMg = weightInKg * 0.1;
         return {
             name: `${w} lbs`,
             dose_ml: parseFloat((maintenanceDoseMg / concentration).toFixed(2)),
         }
     });
  }, [concentration]);
  
  const currentWeightInLbs = weightUnit === 'kg' ? dogWeight * 2.20462 : dogWeight;


  // --- UI Helper Functions ---
  const clearAll = () => {
    setDogWeight(45);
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
                <select value={weightUnit} onChange={(e) => setWeightUnit(e.target.value as any)} className="select select-bordered">
                  <option value="lbs">lbs (pounds)</option>
                  <option value="kg">kg (kilograms)</option>
                </select>
              </div>
            </div>
            
             <div className="form-control">
                <label className="label"><span className="label-text font-medium">Metacam Formulation</span></label>
                <input type="text" readOnly value={`Oral Suspension (${concentration} mg/mL)`} className="input input-bordered w-full bg-base-200" />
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
                        <p>Metacam (active ingredient: meloxicam) is a non-steroidal anti-inflammatory drug (NSAID) used to relieve pain and inflammation in dogs, often for conditions like osteoarthritis. [1, 2]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Initial Dose:</strong> A higher dose of 0.2 mg/kg (0.09 mg/lb) is given on the first day only. [1, 3]</li>
                            <li><strong>Maintenance Dose:</strong> A lower dose of 0.1 mg/kg (0.045 mg/lb) is given once daily thereafter. [1, 3]</li>
                        </ul>
                        <div role="alert" className="alert alert-error mt-2">
                          <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                          <span><strong>VETERINARIAN CONSULTATION IS ESSENTIAL.</strong> Metacam is a prescription medication. Never administer it without a vet's diagnosis and prescription. This tool is for informational purposes only. [1, 2, 4]</span>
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
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter your dog's weight to calculate a dose estimate.</p>}
            </div>
          </div>

          {isCalculated && results && (
            <>
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Recommended Dosages</h3>
                   <div className="space-y-3 mt-2">
                    <div className="p-4 rounded-lg bg-base-200">
                      <p className="text-base-content/70 font-semibold">Initial Dose (Day 1 Only)</p>
                      <p className="text-3xl font-bold text-primary">{results.initialDoseMl} mL</p>
                      <p className="text-sm text-base-content/60">({results.initialDoseMg} mg)</p>
                    </div>
                     <div className="p-4 rounded-lg bg-base-200">
                      <p className="text-base-content/70 font-semibold">Maintenance Dose (Daily)</p>
                      <p className="text-3xl font-bold text-accent">{results.maintenanceDoseMl} mL</p>
                      <p className="text-sm text-base-content/60">({results.maintenanceDoseMg} mg)</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <div className="tabs tabs-boxed">
                    <a className={`tab ${activeChart === 'doses' ? 'tab-active' : ''}`} onClick={() => setActiveChart('doses')}>Dose Comparison</a> 
                    <a className={`tab ${activeChart === 'context' ? 'tab-active' : ''}`} onClick={() => setActiveChart('context')}>Dosage by Weight</a>
                  </div>
                
                  <div className="h-72 mt-4">
                    {activeChart === 'doses' && (
                       <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={doseComparisonData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                           <CartesianGrid strokeDasharray="3 3" />
                           <XAxis dataKey="name" />
                           <YAxis unit=" mL" />
                           <Tooltip formatter={(value) => `${value} mL`} />
                           <Bar dataKey="dose_ml" name="Dose (mL)">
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
                          <YAxis unit=" mL" />
                          <Tooltip formatter={(value) => `${value} mL`} />
                          <Legend payload={[{ value: 'Your Dog\'s Dose', type: 'rect', color: 'hsl(var(--a))' }, { value: 'Standard Weights', type: 'rect', color: 'hsl(var(--p))' }]}/>
                          <Bar dataKey="dose_ml" name="Maintenance Dose (mL)">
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