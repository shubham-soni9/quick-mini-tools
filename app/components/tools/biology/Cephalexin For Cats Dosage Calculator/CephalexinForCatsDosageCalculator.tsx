"use client";

import { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// Main Component for the Cephalexin Dosage Calculator
export default function CephalexinDosageCalculator() {
  // --- State Management ---
  const [catWeight, setCatWeight] = useState<number>(5);
  const [weightUnit, setWeightUnit] = useState<'kg' | 'lbs'>('kg');
  const [medicationForm, setMedicationForm] = useState<'liquid' | 'tablet'>('liquid');
  const [liquidConcentration, setLiquidConcentration] = useState<number>(50); // mg/mL
  const [tabletStrength, setTabletStrength] = useState<number>(250); // mg
  
  const [results, setResults] = useState({ minDose: 0, maxDose: 0, adminAmountMin: 0, adminAmountMax: 0 });
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateDosage = () => {
    const weightInKg = weightUnit === 'kg' ? catWeight : catWeight / 2.20462;
    if (weightInKg <= 0) {
      setIsCalculated(false);
      return;
    }

    // Standard dosage range: 22 to 30 mg/kg
    const minDose = weightInKg * 22;
    const maxDose = weightInKg * 30;

    let adminAmountMin = 0, adminAmountMax = 0;
    if (medicationForm === 'liquid' && liquidConcentration > 0) {
      adminAmountMin = minDose / liquidConcentration;
      adminAmountMax = maxDose / liquidConcentration;
    } else if (medicationForm === 'tablet' && tabletStrength > 0) {
      adminAmountMin = minDose / tabletStrength;
      adminAmountMax = maxDose / tabletStrength;
    }
    
    setResults({ minDose, maxDose, adminAmountMin, adminAmountMax });
    setIsCalculated(true);
  };
  
  // --- UI Helper Functions ---
  const clearAll = () => {
    setCatWeight(5);
    setWeightUnit('kg');
    setMedicationForm('liquid');
    setLiquidConcentration(50);
    setTabletStrength(250);
    setResults({ minDose: 0, maxDose: 0, adminAmountMin: 0, adminAmountMax: 0 });
    setIsCalculated(false);
  };
  
  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Dosage Range', 'Minimum Dose (mg)': parseFloat(results.minDose.toFixed(2)), 'Maximum Dose (mg)': parseFloat(results.maxDose.toFixed(2)) }
    ];
  }, [isCalculated, results]);
  
  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Input Parameters</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Cat's Weight</span></label>
              <div className="flex gap-2">
                <input type="number" value={catWeight} onChange={(e) => setCatWeight(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={weightUnit} onChange={(e) => setWeightUnit(e.target.value as 'kg' | 'lbs')} className="select select-bordered mr-2">
                  <option value="kg">kg</option>
                  <option value="lbs">lbs</option>
                </select>
              </div>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Medication Form</span></label>
              <select value={medicationForm} onChange={(e) => setMedicationForm(e.target.value as 'liquid' | 'tablet')} className="select select-bordered w-full">
                <option value="liquid">Liquid Suspension</option>
                <option value="tablet">Tablets</option>
              </select>
            </div>
            
            {medicationForm === 'liquid' && (
              <div className="form-control">
                <label className="label"><span className="label-text font-medium">Liquid Concentration (mg/mL)</span></label>
                <input type="number" value={liquidConcentration} onChange={(e) => setLiquidConcentration(Number(e.target.value))} className="input input-bordered w-full" />
              </div>
            )}
            
            {medicationForm === 'tablet' && (
               <div className="form-control">
                <label className="label"><span className="label-text font-medium">Tablet Strength (mg)</span></label>
                <input type="number" value={tabletStrength} onChange={(e) => setTabletStrength(Number(e.target.value))} className="input input-bordered w-full" />
              </div>
            )}

            <div className="flex justify-end">
              <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                  Clear All
              </button>
            </div>
             <div className="divider my-0 py-0"></div>
            {/* About Section */}
             <div className="form-control">
                 <div className="py-1"></div>
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start -ml-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    About this tool
                </button>
                 <div className="py-1"></div>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>Cephalexin is a broad-spectrum antibiotic used to treat bacterial infections in cats, including skin, urinary tract, and respiratory infections.</p>
                        <p className="font-bold">Disclaimer: This tool provides a general dosage range (22-30 mg/kg). Always follow the precise dosage and schedule prescribed by your veterinarian.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Charts */}
        <div className="flex-1 space-y-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateDosage} className="btn btn-primary w-full btn-lg">Calculate Dosage</button>
              {!isCalculated && <p className="text-sm text-base-content/60 text-center mt-2">Enter parameters and click Calculate</p>}
            </div>
          </div>

          {isCalculated && (
            <>
              <div className="card bg-base-100">
                <div className="card-body">
                  <h3 className="card-title text-base">Dosage Results</h3>
                  <div className="space-y-3 mt-2">
                    <div className="flex justify-between items-center text-lg">
                      <span className="text-base-content/70">Total Dose / administration:</span>
                      <span className="font-bold text-primary">{results.minDose.toFixed(2)} - {results.maxDose.toFixed(2)} mg</span>
                    </div>
                    <div className="divider my-0"></div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Amount to Administer:</span>
                      <span className="font-semibold text-accent">{results.adminAmountMin.toFixed(2)} - {results.adminAmountMax.toFixed(2)} {medicationForm === 'liquid' ? 'mL' : 'tablets'}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="card bg-base-100">
                <div className="card-body">
                   <h3 className="card-title text-base mb-4">Dose Visualization (mg per administration)</h3>
                   <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip formatter={(value, name) => `${value} mg`} />
                            <Legend />
                            <Bar dataKey="Minimum Dose (mg)" stackId="a" fill="#8884d8" />
                            <Bar dataKey="Maximum Dose (mg)" stackId="b" fill="#82ca9d" />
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