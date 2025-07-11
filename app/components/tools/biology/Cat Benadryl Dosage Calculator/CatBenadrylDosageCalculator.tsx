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

// --- Constants ---
const LBS_TO_KG = 0.453592;
const KG_TO_LBS = 2.20462;

// Standard Dosage: 1 mg per pound of body weight
const DOSAGE_MG_PER_LB = 1;

// --- Main Component ---
export default function CatBenadrylDosageCalculator() {
  // --- State Management ---
  const [catWeight, setCatWeight] = useState<number>(10);
  const [weightUnit, setWeightUnit] = useState<'lbs' | 'kg'>('lbs');
  const [liquidConcentration, setLiquidConcentration] = useState<number>(2.5); // mg/mL for Children's Benadryl 12.5mg/5mL

  const [results, setResults] = useState({
    singleDoseMg: 0,
    tabletInfo: '',
    liquidDoseMl: 0,
  });

  const [isCalculated, setIsCalculated] = useState(false);
  const [activeTab, setActiveTab] = useState<'tablet' | 'liquid'>('tablet');
  const [showAbout, setShowAbout] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // --- Calculation Logic ---
  const calculateDosage = () => {
    if (catWeight <= 0) {
      setError("Cat's weight must be a positive number.");
      setIsCalculated(false);
      return;
    }
    setError(null);

    const weightInLbs = weightUnit === 'kg' ? catWeight * KG_TO_LBS : catWeight;
    const singleDoseMg = weightInLbs * DOSAGE_MG_PER_LB;

    // Calculate tablet dosage (assuming standard 25mg tablets)
    const tabletCount = singleDoseMg / 25;
    let tabletInfo = '';
    if (tabletCount <= 0.3) {
      tabletInfo = "¼ tablet (approx)";
    } else if (tabletCount <= 0.6) {
      tabletInfo = "½ tablet (approx)";
    } else if (tabletCount <= 0.85) {
      tabletInfo = "¾ tablet (approx)";
    } else if (tabletCount <= 1.2) {
      tabletInfo = "1 tablet (approx)";
    } else {
      tabletInfo = "Over 1 tablet - dosage may be too high. Consult a vet.";
    }

    // Calculate liquid dosage
    const liquidDoseMl = liquidConcentration > 0 ? singleDoseMg / liquidConcentration : 0;

    setResults({
      singleDoseMg: parseFloat(singleDoseMg.toFixed(2)),
      tabletInfo,
      liquidDoseMl: parseFloat(liquidDoseMl.toFixed(2)),
    });
    setIsCalculated(true);
  };
  
  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    if (activeTab === 'tablet') {
        return [{ name: '25mg Tablet', dose: results.singleDoseMg / 25, unit: 'tablets' }];
    }
    return [{ name: `${liquidConcentration}mg/mL Liquid`, dose: results.liquidDoseMl, unit: 'mL' }];
  }, [isCalculated, results, activeTab, liquidConcentration]);


  // --- UI Helper Functions ---
  const clearAll = () => {
    setCatWeight(10);
    setWeightUnit('lbs');
    setLiquidConcentration(2.5);
    setIsCalculated(false);
    setError(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Dosage Parameters</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Cat's Weight</span></label>
              <div className="flex gap-2">
                <input type="number" value={catWeight} onChange={(e) => setCatWeight(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={weightUnit} onChange={(e) => setWeightUnit(e.target.value as any)} className="select select-bordered">
                  <option value="lbs">lbs</option>
                  <option value="kg">kg</option>
                </select>
              </div>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Liquid Benadryl Concentration (mg/mL)</span></label>
              <input type="number" value={liquidConcentration} onChange={(e) => setLiquidConcentration(Number(e.target.value))} className="input input-bordered w-full" />
              <label className="label">
                <span className="label-text-alt">Children's liquid is often 2.5 mg/mL (12.5mg per 5mL). Check the label.</span>
              </label>
            </div>
            
            <div className="flex justify-end">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Clear All
                </button>
            </div>

            <div className="my-1"></div>
            <div className="form-control">
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    About this tool
                </button>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>This tool helps estimate a Benadryl (diphenhydramine) dosage for cats based on the common veterinary guideline of <strong>1 mg per pound</strong> of body weight. [5]</p>
                        <p>Benadryl is sometimes used in cats to manage allergies, motion sickness, or as a mild sedative. [3]</p>
                        <div className="alert alert-error text-error-content">
                             <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                           <span><strong>CRITICAL SAFETY WARNING:</strong> NEVER give your cat any medication without first consulting a veterinarian. Human medications can contain ingredients like <strong>xylitol or alcohol that are highly toxic</strong> to cats. [5] Only use products containing <strong>only diphenhydramine</strong> as the active ingredient.</span>
                        </div>
                    </div>
                )}
            </div>
            <div className="my-1"></div>
          </div>
        </div>

        {/* Right Side: Results */}
        <div className="flex-1 space-y-4 lg:ml-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateDosage} className="btn btn-primary w-full btn-lg">
                 Calculate Dosage
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter your cat's details and click Calculate</p>}
            </div>
          </div>

          {isCalculated && (
            <>
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Dosage Recommendation</h3>
                <div className="text-center my-4">
                    <div className="text-5xl font-bold text-secondary">{results.singleDoseMg} mg</div>
                    <div className="text-lg text-base-content/70">Estimated Single Dose</div>
                     <p className="text-sm text-base-content/60 mt-1">Typically given every 8-12 hours (2-3 times per day). Follow vet's advice.</p>
                </div>
                <div className="divider text-sm">Administration Options</div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-center">
                    <div>
                        <h4 className="font-semibold mb-2">Tablet Form (25mg)</h4>
                        <div className="p-3 bg-base-200 rounded-md text-xl font-bold">{results.tabletInfo}</div>
                    </div>
                     <div>
                        <h4 className="font-semibold mb-2">Liquid Form ({liquidConcentration}mg/mL)</h4>
                        <div className="p-3 bg-base-200 rounded-md text-xl font-bold">{results.liquidDoseMl} mL</div>
                    </div>
                </div>
                 <p className="text-xs text-center mt-4 text-base-content/60">Always verify dosage and frequency with your veterinarian before administering any medication.</p>
              </div>
            </div>
            
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                 <div className="tabs tabs-boxed">
                    <a className={`tab ${activeTab === 'tablet' ? 'tab-active' : ''}`} onClick={() => setActiveTab('tablet')}>Tablet View</a> 
                    <a className={`tab ${activeTab === 'liquid' ? 'tab-active' : ''}`} onClick={() => setActiveTab('liquid')}>Liquid View</a>
                  </div>
                <div className="h-48 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis domain={[0, 'dataMax + 0.5']}/>
                            <Tooltip formatter={(value, name, props) => [`${Number(value).toFixed(2)} ${props.payload.unit}`, "Dosage"]}/>
                            <Bar dataKey="dose" name="Calculated Dose">
                                <Cell fill={activeTab === 'tablet' ? '#8884d8' : '#82ca9d'} />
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