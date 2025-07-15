"use client";

import { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Main Component for the Fish Oil Dosage Calculator
export default function FishOilDosageCalculator() {
  // --- State Management ---
  const [catWeight, setCatWeight] = useState<number>(5);
  const [weightUnit, setWeightUnit] = useState<'kg' | 'lbs'>('kg');
  const [epaAmount, setEpaAmount] = useState<number>(180); // mg per unit (mL or capsule)
  const [dhaAmount, setDhaAmount] = useState<number>(120); // mg per unit (mL or capsule)
  const [unitType, setUnitType] = useState<'mL' | 'capsule'>('mL');

  const [results, setResults] = useState({ requiredDose: 0, adminAmount: 0 });
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateDosage = () => {
    const weightInKg = weightUnit === 'kg' ? catWeight : catWeight / 2.20462;
    const totalOmega3PerUnit = epaAmount + dhaAmount;
    if (weightInKg <= 0 || totalOmega3PerUnit <= 0) {
      setIsCalculated(false);
      return;
    }

    // Recommended therapeutic dose: 40mg of combined EPA+DHA per kg
    const requiredDose = weightInKg * 40;
    const adminAmount = requiredDose / totalOmega3PerUnit;

    setResults({ requiredDose, adminAmount });
    setIsCalculated(true);
  };

  // --- UI Helper Functions ---
  const clearAll = () => {
    setCatWeight(5);
    setWeightUnit('kg');
    setEpaAmount(180);
    setDhaAmount(120);
    setUnitType('mL');
    setResults({ requiredDose: 0, adminAmount: 0 });
    setIsCalculated(false);
  };
  
  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    const totalPerUnit = epaAmount + dhaAmount;
    return [
        { name: 'EPA', value: (results.adminAmount * epaAmount) },
        { name: 'DHA', value: (results.adminAmount * dhaAmount) }
    ];
  }, [isCalculated, results, epaAmount, dhaAmount]);
  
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
              <label className="label"><span className="label-text font-medium">Fish Oil Unit</span></label>
              <select value={unitType} onChange={(e) => setUnitType(e.target.value as 'mL' | 'capsule')} className="select select-bordered w-full">
                <option value="mL">per mL (Liquid)</option>
                <option value="capsule">per Capsule</option>
              </select>
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">EPA per {unitType} (mg)</span></label>
              <input type="number" value={epaAmount} onChange={(e) => setEpaAmount(Number(e.target.value))} className="input input-bordered w-full" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">DHA per {unitType} (mg)</span></label>
              <input type="number" value={dhaAmount} onChange={(e) => setDhaAmount(Number(e.target.value))} className="input input-bordered w-full" />
            </div>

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
                        <p>Fish oil, rich in Omega-3 fatty acids like EPA and DHA, supports a cat's joint health, skin, coat, and cognitive function.</p>
                        <p>This tool calculates a therapeutic dose based on a general recommendation of 40mg/kg of combined EPA+DHA. For general wellness, a lower dose may be sufficient. Always consult your vet before starting any new supplement.</p>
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
                      <span className="text-base-content/70">Total EPA+DHA / day:</span>
                      <span className="font-bold text-primary">{results.requiredDose.toFixed(2)} mg</span>
                    </div>
                    <div className="divider my-0"></div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Amount to Administer:</span>
                      <span className="font-semibold text-accent">{results.adminAmount.toFixed(2)} {unitType === 'mL' ? 'mL' : unitType + 's'} / day</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="card bg-base-100">
                <div className="card-body">
                   <h3 className="card-title text-base mb-4">EPA & DHA in Daily Dose (mg)</h3>
                   <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip formatter={(value) => `${(value as number).toFixed(2)} mg`} />
                            <Bar dataKey="value" name="Amount" >
                                <Bar dataKey="value" fill="#8884d8" />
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