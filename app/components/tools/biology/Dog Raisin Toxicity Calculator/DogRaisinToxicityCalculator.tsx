"use client";

import { useState, useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Label
} from 'recharts';

// Constants for raisin toxicity
const AVG_RAISIN_WEIGHT_G = 1.0; // Using an average weight for a standard raisin. [7, 10]
const TOXIC_DOSE_G_PER_KG = 2.8; // Lowest reported dose causing acute kidney injury. [1, 4, 8]

// Main Component for the Dog Raisin Toxicity Calculator
export default function DogRaisinToxicityCalculator() {
  // --- State Management ---
  // Inputs
  const [dogWeight, setDogWeight] = useState<number>(40);
  const [weightUnit, setWeightUnit] = useState<'lbs' | 'kg'>('lbs');
  const [raisinsEaten, setRaisinsEaten] = useState<number>(20);

  // Outputs
  const [results, setResults] = useState<{
    doseGramsPerKg: number;
    level: 'Low' | 'Moderate' | 'High' | 'Severe';
    message: string;
    alertClass: string;
  } | null>(null);
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateToxicity = () => {
    // Validate inputs
    if (dogWeight <= 0 || raisinsEaten <= 0) {
      setError('Weight and raisin count must be positive numbers.');
      setIsCalculated(false);
      return;
    }
    setError('');

    // Convert inputs to standard units: weight to kg
    const weightInKg = weightUnit === 'lbs' ? dogWeight / 2.20462 : dogWeight;
    const totalGramsEaten = raisinsEaten * AVG_RAISIN_WEIGHT_G;
    const doseGramsPerKg = totalGramsEaten / weightInKg;

    // Determine toxicity level. Any ingestion is a concern.
    let level: 'Low' | 'Moderate' | 'High' | 'Severe' = 'Low';
    let message = "Even a small amount can be toxic. It is safest to contact your veterinarian immediately for guidance.";
    let alertClass = "alert-info";

    if (doseGramsPerKg >= TOXIC_DOSE_G_PER_KG / 2 && doseGramsPerKg < TOXIC_DOSE_G_PER_KG) {
      level = 'Moderate';
      message = "This is a potentially dangerous dose. Immediate veterinary consultation is strongly recommended.";
      alertClass = "alert-warning";
    } else if (doseGramsPerKg >= TOXIC_DOSE_G_PER_KG) {
      level = 'High';
      message = "This is a high-risk, toxic dose associated with kidney failure. This is a critical emergency. Seek immediate veterinary care.";
      alertClass = "alert-error";
    } else if (doseGramsPerKg >= TOXIC_DOSE_G_PER_KG * 1.5) {
        level = 'Severe';
        message = "This is a severe and potentially lethal dose. This is a critical emergency. Seek immediate veterinary care without delay.";
        alertClass = "alert-error";
    }

    setResults({
      doseGramsPerKg: parseFloat(doseGramsPerKg.toFixed(2)),
      level,
      message,
      alertClass
    });
    setIsCalculated(true);
  };
  
    // --- Data for Chart ---
    const toxicityLevelData = useMemo(() => [
        { name: 'Moderate Risk', threshold: TOXIC_DOSE_G_PER_KG / 2 },
        { name: 'High Risk (AKI)', threshold: TOXIC_DOSE_G_PER_KG },
        { name: 'Severe Risk', threshold: TOXIC_DOSE_G_PER_KG * 1.5 },
    ], []);


  // --- UI Helper Functions ---
  const clearAll = () => {
    setDogWeight(40);
    setWeightUnit('lbs');
    setRaisinsEaten(20);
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
            <h2 className="card-title">Toxicity Parameters</h2>
            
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
              <label className="label"><span className="label-text font-medium">Number of Raisins Eaten</span></label>
              <input type="number" value={raisinsEaten} onChange={(e) => setRaisinsEaten(Number(e.target.value))} className="input input-bordered w-full" />
               <label className="label">
                <span className="label-text-alt">Based on a standard raisin of ~1 gram. [7, 10]</span>
              </label>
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
                        <p>Raisins and grapes are highly toxic to dogs and can cause acute kidney injury. [1, 9, 15] The exact toxic substance is unknown, and sensitivity varies greatly among dogs. [9, 13]</p>
                        <ul className='list-disc list-inside'>
                            <li>The lowest reported toxic dose associated with kidney failure is <strong>2.8 grams of raisins per kg</strong> of body weight. [1, 4, 7]</li>
                            <li>Symptoms like vomiting and diarrhea can appear within hours. [9, 15] Kidney failure may develop within 24-72 hours. [14, 16]</li>
                        </ul>
                        <div role="alert" className="alert alert-error mt-2">
                          <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                          <span><strong>EMERGENCY DISCLAIMER:</strong> Any ingestion of raisins or grapes by a dog should be considered a potential emergency. This tool is for informational purposes only. Contact your veterinarian or an animal poison control center immediately. [12, 16]</span>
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
              <button onClick={calculateToxicity} className="btn btn-primary w-full btn-lg">
                 Assess Toxicity Risk
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter details to assess the potential risk.</p>}
            </div>
          </div>

          {isCalculated && results && (
            <>
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Toxicity Assessment</h3>
                   <div className="text-center my-4">
                    <p className="text-base-content/70">Estimated Ingested Dose</p>
                    <p className="text-5xl font-bold text-primary">{results.doseGramsPerKg} <span className='text-3xl'>g/kg</span></p>
                  </div>
                  <div role="alert" className={`alert ${results.alertClass}`}>
                     <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                    <div>
                        <h3 className="font-bold">Risk Level: {results.level}</h3>
                        <div className="text-xs">{results.message}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Toxicity Risk Levels (g/kg)</h3>
                  <div className="h-72 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart layout='vertical' data={toxicityLevelData} margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                           <CartesianGrid strokeDasharray="3 3" />
                           <XAxis type='number' domain={[0, (dataMax: number) => Math.max(dataMax, results.doseGramsPerKg) * 1.2]} unit=" g/kg"/>
                           <YAxis type='category' dataKey="name" width={120} />
                           <Tooltip />
                           <Bar dataKey="threshold" name="Risk Threshold (g/kg)" fill="hsl(var(--p))" />
                           <ReferenceLine x={results.doseGramsPerKg} stroke="hsl(var(--a))" strokeWidth={4}>
                                <Label value={`Your Dog: ${results.doseGramsPerKg} g/kg`} position="top" fill="hsl(var(--a))" />
                           </ReferenceLine>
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