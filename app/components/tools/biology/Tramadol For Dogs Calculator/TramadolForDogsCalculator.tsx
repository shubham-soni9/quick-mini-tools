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
 * A responsive and user-friendly calculator to estimate the recommended dose of tramadol for dogs.
 * This tool is for informational purposes only and features a prominent disclaimer.
 * It calculates a dose range based on weight and a selectable mg/kg dosage.
 * The UI is built with DaisyUI and features Recharts for data visualization.
 */
export default function TramadolForDogsCalculator() {
  // --- State Management ---
  const [weight, setWeight] = useState(40);
  const [weightUnit, setWeightUnit] = useState('lbs');
  const [dosage, setDosage] = useState(2); // mg per kg

  // Results
  const [results, setResults] = useState<{
    calculatedDose: number;
    doseRange: number[];
  }>({
    calculatedDose: 0,
    doseRange: [],
  });
  const [error, setError] = useState('');

  // --- UI State ---
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // --- Dosage Constants ---
  const MIN_DOSAGE = 1; // mg/kg
  const MAX_DOSAGE = 5; // mg/kg

  // --- Calculation Logic ---
  const calculateDose = () => {
    // Validate inputs
    if (weight <= 0 || dosage < 0) {
      setError('Weight and dosage must be positive numbers.');
      setIsCalculated(false);
      return;
    }

    // 1. Standardize weight to kilograms (kg)
    const weightInKg = weightUnit === 'lbs' ? weight / 2.20462 : weight;

    // 2. Calculate the specific dose and the typical range
    const calculatedDose = weightInKg * dosage;
    const minDose = weightInKg * MIN_DOSAGE;
    const maxDose = weightInKg * MAX_DOSAGE;
    
    setResults({
      calculatedDose: parseFloat(calculatedDose.toFixed(2)),
      doseRange: [parseFloat(minDose.toFixed(2)), parseFloat(maxDose.toFixed(2))],
    });
    setError('');
    setIsCalculated(true);
  };
  
  // --- Memoized Data for Chart ---
  const chartData = useMemo(() => {
    if(!isCalculated) return [];
    return [
      { name: `Low End (${MIN_DOSAGE} mg/kg)`, dose: results.doseRange[0] },
      { name: `Selected Dose (${dosage} mg/kg)`, dose: results.calculatedDose },
      { name: `High End (${MAX_DOSAGE} mg/kg)`, dose: results.doseRange[1] },
    ];
  }, [isCalculated, results, dosage]);


  // --- UI Helper Functions ---
  const clearAll = () => {
    setWeight(40);
    setWeightUnit('lbs');
    setDosage(2);
    setResults({ calculatedDose: 0, doseRange: [] });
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
            <h2 className="card-title">Dosage Calculation Inputs</h2>

            <div className="alert alert-error">
                <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <span><b>Veterinary Use Only.</b> This tool provides an estimate and does not replace professional veterinary advice.</span>
            </div>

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
                <label className="label">
                    <span className="label-text font-medium">Dosage Rate (mg/kg)</span>
                </label>
                 <div className="flex items-center gap-4">
                    <span className="text-sm">{MIN_DOSAGE}</span>
                    <input 
                        type="range"
                        min={MIN_DOSAGE}
                        max={MAX_DOSAGE}
                        step="0.5"
                        value={dosage}
                        onChange={(e) => setDosage(Number(e.target.value))}
                        className="range range-primary"
                    />
                    <span className="text-sm">{MAX_DOSAGE}</span>
                </div>
                <div className="text-center font-semibold text-primary mt-1">{dosage} mg/kg</div>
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
                        <p>Tramadol is an opioid analgesic used to manage mild to moderate pain in dogs, often for conditions like osteoarthritis or post-operative recovery. [2, 3, 4] It is a prescription medication and should only be given under the direction of a veterinarian. [3]</p>
                        <p>The typical dosage for dogs ranges from 1 to 5 mg per kilogram of body weight, administered every 8 to 12 hours. [5] Some sources may cite a higher range up to 10 mg/kg for severe pain. [1, 4]</p>
                        <p className="font-bold text-error-content">Disclaimer: This calculator is for educational purposes only. Never give your dog tramadol without a prescription from a licensed veterinarian. Human formulations of tramadol can contain acetaminophen, which is toxic to dogs. [1, 5] An incorrect dose can lead to serious side effects. [6]</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Chart */}
        <div className="flex-1 space-y-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateDose} className="btn btn-primary w-full btn-lg">
                 Calculate Tramadol Dose
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter your dog's details to estimate the dose.</p>}
            </div>
          </div>

          {isCalculated && (
            <>
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Estimated Dosage per Administration</h3>
                  <div className="text-center my-4">
                      <div className="text-base-content/70">Calculated Dose for a {weight}{weightUnit} dog at {dosage} mg/kg:</div>
                      <div className="text-4xl font-bold text-primary my-1">{results.calculatedDose} mg</div>
                  </div>
                  <div className="text-center text-sm">
                    <p>The typical recommended dose range for this dog is between <span className="font-semibold">{results.doseRange[0]} mg</span> and <span className="font-semibold">{results.doseRange[1]} mg</span>.</p>
                    <p className="mt-2">This dose is typically given every 8 to 12 hours. [5]</p>
                  </div>
                </div>
              </div>

              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Dosage Range Visualization</h3>
                  <div className="h-72 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" tick={{ fontSize: 12 }} interval={0}/>
                        <YAxis unit=" mg" />
                        <Tooltip formatter={(value) => [`${value} mg`, 'Dose']} />
                        <Legend />
                        <Bar dataKey="dose" name="Calculated Dose (mg)">
                            <Cell fill="#8884d8" />
                            <Cell fill="#82ca9d" />
                            <Cell fill="#ffc658" />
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