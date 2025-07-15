"use client";

import { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

// Main Component for the Metacam Dosage Calculator
export default function MetacamDosageCalculator() {
  // --- State Management ---
  const [catWeight, setCatWeight] = useState<number>(5);
  const [weightUnit, setWeightUnit] = useState<'kg' | 'lbs'>('kg');
  const [doseType, setDoseType] = useState<'initial' | 'maintenance'>('initial');
  const [concentration, setConcentration] = useState<number>(0.5); // mg/mL for cats

  const [results, setResults] = useState({ requiredMg: 0, requiredMl: 0 });
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateDosage = () => {
    const weightInKg = weightUnit === 'kg' ? catWeight : catWeight / 2.20462;
    if (weightInKg <= 0 || concentration <= 0) {
      setIsCalculated(false);
      return;
    }

    // Dosage rates in mg per kg
    const rate = doseType === 'initial' ? 0.1 : 0.05;
    const requiredMg = weightInKg * rate;
    const requiredMl = requiredMg / concentration;

    setResults({ requiredMg, requiredMl });
    setIsCalculated(true);
  };

  // --- UI Helper Functions ---
  const clearAll = () => {
    setCatWeight(5);
    setWeightUnit('kg');
    setDoseType('initial');
    setConcentration(0.5);
    setResults({ requiredMg: 0, requiredMl: 0 });
    setIsCalculated(false);
  };

  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [{ 
      name: `${doseType.charAt(0).toUpperCase() + doseType.slice(1)} Dose`, 
      'Dose (mg)': parseFloat(results.requiredMg.toFixed(2)),
      'Volume (mL)': parseFloat(results.requiredMl.toFixed(2)),
    }];
  }, [isCalculated, results, doseType]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Dosage Parameters</h2>
            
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
              <label className="label"><span className="label-text font-medium">Dose Type</span></label>
              <select value={doseType} onChange={(e) => setDoseType(e.target.value as 'initial' | 'maintenance')} className="select select-bordered w-full">
                <option value="initial">Initial Dose (First Day)</option>
                <option value="maintenance">Maintenance Dose</option>
              </select>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Metacam Concentration (mg/mL)</span></label>
              <input type="number" value={concentration} onChange={(e) => setConcentration(Number(e.target.value))} className="input input-bordered w-full" />
               <label className="label">
                <span className="label-text-alt">The version for cats is typically 0.5 mg/mL.</span>
              </label>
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
                  <p>Metacam (meloxicam) is a non-steroidal anti-inflammatory drug (NSAID) used to relieve pain and inflammation in cats.</p>
                  <ul className="list-disc list-inside">
                      <li><strong>Initial Dose:</strong> 0.1 mg/kg on the first day.</li>
                      <li><strong>Maintenance Dose:</strong> 0.05 mg/kg on subsequent days.</li>
                  </ul>
                  <p className="font-extrabold text-error">DISCLAIMER: This tool is for informational purposes only. ALWAYS consult a veterinarian and follow their prescription exactly. Incorrect dosage can be dangerous.</p>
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
                  <h3 className="card-title text-base">Dosage Calculation</h3>
                  <div className="space-y-3 mt-2">
                    <div className="flex justify-between items-center text-lg">
                      <span className="text-base-content/70">Required Dose:</span>
                      <span className="font-bold text-primary">{results.requiredMg.toFixed(2)} mg</span>
                    </div>
                    <div className="divider my-0"></div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Volume to Administer:</span>
                      <span className="font-semibold">{results.requiredMl.toFixed(2)} mL</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="card bg-base-100">
                <div className="card-body">
                   <h3 className="card-title text-base mb-4">Dosage Visualization</h3>
                   <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis yAxisId="left" orientation="left" stroke="#8884d8" label={{ value: 'mg', angle: -90, position: 'insideLeft' }}/>
                        <YAxis yAxisId="right" orientation="right" stroke="#82ca9d" label={{ value: 'mL', angle: -90, position: 'insideRight' }}/>
                        <Tooltip formatter={(value, name) => `${(value as number).toFixed(2)} ${name === 'Dose (mg)' ? 'mg' : 'mL'}`} />
                        <Legend />
                        <Bar yAxisId="left" dataKey="Dose (mg)" fill="#8884d8" />
                        <Bar yAxisId="right" dataKey="Volume (mL)" fill="#82ca9d" />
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