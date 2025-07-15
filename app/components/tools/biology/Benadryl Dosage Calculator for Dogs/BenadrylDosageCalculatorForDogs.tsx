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

// Main Component for the Benadryl Dosage Calculator
export default function BenadrylDosageCalculator() {
  // --- State Management ---
  // Inputs
  const [dogWeight, setDogWeight] = useState<number>(50);
  const [weightUnit, setWeightUnit] = useState<'lbs' | 'kg'>('lbs');
  const [formulation, setFormulation] = useState<'tablets25' | 'liquid12_5'>('tablets25');

  // Outputs
  const [results, setResults] = useState<{
    totalMgDose: number;
    formulationAmount: number;
    formulationUnit: string;
  } | null>(null);
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'context' | 'amount'>('context');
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

    // Convert weight to pounds (lbs) if it's in kilograms (kg)
    const weightInLbs = weightUnit === 'kg' ? dogWeight * 2.20462 : dogWeight;
    
    // Standard dosage is 1 mg of Diphenhydramine per pound of body weight [1, 2, 4]
    const totalMgDose = weightInLbs * 1;

    let formulationAmount = 0;
    let formulationUnit = '';

    switch (formulation) {
      case 'tablets25':
        // Standard tablets are 25 mg [2, 5]
        formulationAmount = totalMgDose / 25;
        formulationUnit = 'tablet(s)';
        break;
      case 'liquid12_5':
        // Children's liquid is typically 12.5 mg per 5 mL [4, 5]
        formulationAmount = (totalMgDose / 12.5) * 5;
        formulationUnit = 'mL';
        break;
    }
    
    setResults({
      totalMgDose: parseFloat(totalMgDose.toFixed(2)),
      formulationAmount: parseFloat(formulationAmount.toFixed(2)),
      formulationUnit,
    });
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const dosageContextData = useMemo(() => {
     const weights = [10, 25, 50, 75, 100];
     return weights.map(w => ({
         name: `${w} lbs`,
         dose: w * 1, // 1mg/lb
     }));
  }, []);

  const formulationAmountData = useMemo(() => {
    if(!isCalculated || !results) return [];
    return [{ name: results.formulationUnit, amount: results.formulationAmount }];
  }, [isCalculated, results]);
  
  const currentWeightInLbs = weightUnit === 'kg' ? dogWeight * 2.20462 : dogWeight;


  // --- UI Helper Functions ---
  const clearAll = () => {
    setDogWeight(50);
    setWeightUnit('lbs');
    setFormulation('tablets25');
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
            
             <div className="form-control">
              <label className="label"><span className="label-text font-medium">Benadryl Formulation</span></label>
              <select value={formulation} onChange={(e) => setFormulation(e.target.value as 'tablets25' | 'liquid12_5')} className="select select-bordered w-full">
                <option value="tablets25">Tablets (25 mg)</option>
                <option value="liquid12_5">Liquid (12.5 mg / 5 mL)</option>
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
                        <p>This tool calculates a recommended dosage of Benadryl (Diphenhydramine) for dogs, commonly used for allergies, anxiety, and motion sickness. [1, 3] The standard dosage is typically 1 mg per pound of body weight, given 2-3 times per day (every 8-12 hours). [1, 2, 4]</p>
                        <div role="alert" className="alert alert-warning mt-2">
                          <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                          <span><strong>Important:</strong> This calculator is for informational purposes ONLY. Always consult your veterinarian before giving any medication to your pet to ensure safety, proper dosage, and to confirm it's appropriate for your dog's specific condition. [1, 3]</span>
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
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter your dog's details to calculate a dosage.</p>}
            </div>
          </div>

          {isCalculated && results && (
            <>
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Recommended Single Dose</h3>
                  <div className="text-center my-4">
                    <p className="text-5xl font-bold text-primary">{results.formulationAmount} <span className='text-4xl'>{results.formulationUnit}</span></p>
                    <p className="text-base-content/70 mt-2">(which is {results.totalMgDose} mg of Diphenhydramine)</p>
                  </div>
                  <div className="divider my-0"></div>
                   <div className="flex justify-center items-center text-center mt-2">
                      <p className="text-base-content/80">This dose can typically be given every 8-12 hours (2-3 times a day). Do not exceed the vet's recommendation. [1, 4]</p>
                   </div>
                </div>
              </div>

              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <div className="tabs tabs-boxed">
                    <a className={`tab ${activeChart === 'context' ? 'tab-active' : ''}`} onClick={() => setActiveChart('context')}>Dosage by Weight</a> 
                    <a className={`tab ${activeChart === 'amount' ? 'tab-active' : ''}`} onClick={() => setActiveChart('amount')}>Calculated Amount</a>
                  </div>
                
                  <div className="h-72 mt-4">
                    {activeChart === 'context' && (
                       <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={dosageContextData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" />
                          <YAxis unit="mg" />
                          <Tooltip formatter={(value) => typeof value === 'number' ? value.toFixed(2) : value} />
                          <Legend payload={[{ value: 'Your Dog\'s Dose', type: 'rect', color: 'hsl(var(--a))' }, { value: 'Standard Doses', type: 'rect', color: 'hsl(var(--p))' }]}/>
                          <Bar dataKey="dose" name="Dosage (mg)">
                            {dosageContextData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={Math.abs(parseFloat(entry.name) - currentWeightInLbs) < 5 ? 'hsl(var(--a))' : 'hsl(var(--p))'} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    )}

                     {activeChart === 'amount' && (
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={formulationAmountData} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis type="number" domain={[0, (dataMax: number) => dataMax * 1.2]}/>
                          <YAxis type="category" dataKey="name" width={80} />
                          <Tooltip formatter={(value) => typeof value === 'number' ? value.toFixed(2) : value} />
                          <Bar dataKey="amount" name="Calculated Amount" barSize={50} fill="hsl(var(--p))" />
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