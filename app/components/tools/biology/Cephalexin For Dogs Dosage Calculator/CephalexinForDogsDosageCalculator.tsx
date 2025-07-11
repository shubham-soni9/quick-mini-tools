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

// --- Helper Functions ---

const LBS_TO_KG = 0.453592;

const TABLET_STRENGTHS = [150, 250, 300, 500, 600];
const LIQUID_STRENGTHS = [50]; // in mg/mL

// --- Main Component ---

export default function CephalexinDosageCalculator() {
  // --- State Management ---
  const [dogWeight, setDogWeight] = useState<number>(50);
  const [weightUnit, setWeightUnit] = useState<'lbs' | 'kg'>('lbs');
  const [dosagePerUnit, setDosagePerUnit] = useState<number>(22); // mg/kg, a common recommendation
  const [frequency, setFrequency] = useState<number>(2); // twice daily

  const [results, setResults] = useState({
    totalDailyDose: 0,
    singleDose: 0,
    tabletOptions: [] as { strength: number; count: string }[],
    liquidDose: 0,
  });

  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // --- Calculation Logic ---
  const calculateDosage = () => {
    // Validate inputs
    if (dogWeight <= 0 || dosagePerUnit <= 0) {
      setError("Dog weight and dosage must be positive numbers.");
      setIsCalculated(false);
      return;
    }
    setError(null);

    const weightInKg = weightUnit === 'lbs' ? dogWeight * LBS_TO_KG : dogWeight;
    const singleDoseMg = weightInKg * dosagePerUnit;
    const totalDailyDoseMg = singleDoseMg * frequency;
    
    // Calculate tablet options
    const tabletOptions = TABLET_STRENGTHS.map(strength => {
        const exactCount = singleDoseMg / strength;
        let recommendation = "";
        // Provide practical advice for splitting tablets
        if (exactCount <= 0.25) recommendation = "¼ tablet";
        else if (exactCount <= 0.4) recommendation = "¼ to ½ tablet";
        else if (exactCount <= 0.6) recommendation = "½ tablet";
        else if (exactCount <= 0.85) recommendation = "¾ tablet";
        else if (exactCount <= 1.15) recommendation = "1 tablet";
        else if (exactCount <= 1.4) recommendation = "1¼ tablets";
        else if (exactCount <= 1.6) recommendation = "1½ tablets";
        else if (exactCount <= 1.85) recommendation = "1¾ tablets";
        else if (exactCount <= 2.15) recommendation = "2 tablets";
        else recommendation = `${exactCount.toFixed(1)} tablets`;
        
        return { strength, count: recommendation };
    });

    // Calculate liquid dose
    const liquidDoseMl = singleDoseMg / LIQUID_STRENGTHS[0]; // Assuming 50mg/mL

    setResults({
      totalDailyDose: parseFloat(totalDailyDoseMg.toFixed(2)),
      singleDose: parseFloat(singleDoseMg.toFixed(2)),
      tabletOptions,
      liquidDose: parseFloat(liquidDoseMl.toFixed(2)),
    });

    setIsCalculated(true);
  };

  // --- UI Helper Functions ---
  const clearAll = () => {
    setDogWeight(50);
    setWeightUnit('lbs');
    setDosagePerUnit(22);
    setFrequency(2);
    setIsCalculated(false);
    setError(null);
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Dosage Parameters</h2>
            
            {/* Dog's Weight */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Dog's Weight</span></label>
              <div className="flex gap-2">
                <input type="number" value={dogWeight} onChange={(e) => setDogWeight(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={weightUnit} onChange={(e) => setWeightUnit(e.target.value as any)} className="select select-bordered">
                  <option value="lbs">lbs</option>
                  <option value="kg">kg</option>
                </select>
              </div>
            </div>

            {/* Prescribed Dosage */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Prescribed Dosage (mg/kg)</span></label>
              <input type="number" value={dosagePerUnit} onChange={(e) => setDosagePerUnit(Number(e.target.value))} className="input input-bordered w-full" />
              <label className="label">
                <span className="label-text-alt">A common dosage is 22 mg/kg. [3, 11] Always use the dose prescribed by your vet.</span>
              </label>
            </div>

            {/* Frequency */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Frequency Per Day</span></label>
               <select value={frequency} onChange={(e) => setFrequency(Number(e.target.value))} className="select select-bordered w-full">
                  <option value={1}>Once</option>
                  <option value={2}>Twice</option>
                  <option value={3}>Three times</option>
                </select>
                <label className="label">
                  <span className="label-text-alt">Typically given every 12 hours (twice daily). [2]</span>
                </label>
            </div>
            
            {/* Action Buttons */}
            <div className="flex justify-end">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Clear All
                </button>
            </div>

            <div className="my-1"></div>
            {/* About Section */}
            <div className="form-control">
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    About this tool
                </button>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>This calculator computes the appropriate dose of Cephalexin (also known as Keflex or Rilexine) for dogs. [3] <strong>This tool is for informational purposes only and does not replace professional veterinary advice.</strong> Always consult your veterinarian for a diagnosis and prescription.</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Common Uses:</strong> Cephalexin is an antibiotic used for bacterial infections, most commonly skin infections (pyoderma), urinary tract infections (UTIs), and ear infections. [2, 10]</li>
                            <li><strong>Administration:</strong> It can be given with or without food. [3, 6] If vomiting occurs, try giving the next dose with a small meal. [5]</li>
                            <li><strong>Important:</strong> Complete the full course of antibiotics as prescribed, even if your dog seems better, to prevent antibiotic resistance. [2, 12]</li>
                        </ul>
                        <div className="alert alert-warning text-warning-content">
                            <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                            <span>Never give your dog medication intended for humans without veterinary approval. [6] Overdosing can be dangerous. [9]</span>
                        </div>
                    </div>
                )}
            </div>
            <div className="my-1"></div>
          </div>
        </div>

        {/* Right Side: Results & Charts */}
        <div className="flex-1 space-y-4 lg:ml-4">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateDosage} className="btn btn-primary w-full btn-lg">
                 Calculate Dosage
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter your dog's details and click Calculate</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Dosage Calculation</h3>
                
                 <div className="text-center my-4">
                    <div className="text-5xl font-bold text-secondary">{results.singleDose} mg</div>
                    <div className="text-lg text-base-content/70">Per Single Dose ({frequency}x per day)</div>
                    <p className="text-sm text-base-content/60 mt-1">Total Daily Dose: {results.totalDailyDose} mg</p>
                </div>
                
                <div className="divider">Dosage Options</div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Tablet Options */}
                    <div>
                        <h4 className="font-semibold text-center mb-2">Tablet/Capsule Form</h4>
                        <ul className="space-y-1 text-sm">
                            {results.tabletOptions.map(opt => (
                                <li key={opt.strength} className="flex justify-between p-2 bg-base-200 rounded-md">
                                    <span>{opt.strength} mg:</span>
                                    <span className="font-semibold">{opt.count}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    {/* Liquid Option */}
                     <div>
                        <h4 className="font-semibold text-center mb-2">Liquid Form (50mg/mL)</h4>
                         <div className="p-2 bg-base-200 rounded-md text-center">
                             <div className="text-2xl font-bold">{results.liquidDose} mL</div>
                             <div className="text-sm">per single dose</div>
                         </div>
                    </div>
                </div>

              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}