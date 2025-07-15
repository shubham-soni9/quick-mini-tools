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
  ReferenceLine,
  Label
} from 'recharts';

// Constants for Theobromine content per ounce
const THEOBROMINE_CONTENT = {
    milk: 60,       // mg per oz (average for milk chocolate)
    dark: 150,      // mg per oz (semi-sweet/dark)
    baking: 450,    // mg per oz (unsweetened baking chocolate)
    cocoa: 800      // mg per oz (dry cocoa powder)
};

// Main Component for the Dog Chocolate Toxicity Calculator
export default function DogChocolateToxicityCalculator() {
  // --- State Management ---
  // Inputs
  const [dogWeight, setDogWeight] = useState<number>(40);
  const [weightUnit, setWeightUnit] = useState<'lbs' | 'kg'>('lbs');
  const [chocolateType, setChocolateType] = useState<keyof typeof THEOBROMINE_CONTENT>('milk');
  const [chocolateAmount, setChocolateAmount] = useState<number>(4);
  const [amountUnit, setAmountUnit] = useState<'oz' | 'g'>('oz');

  // Outputs
  const [results, setResults] = useState<{
    dose: number;
    level: 'None' | 'Mild' | 'Moderate' | 'Severe' | 'Critical';
    message: string;
    alertClass: string;
  } | null>(null);
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'levels' | 'content'>('levels');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateToxicity = () => {
    // Validate inputs
    if (dogWeight <= 0 || chocolateAmount <= 0) {
      setError('Weight and amount must be positive numbers.');
      setIsCalculated(false);
      return;
    }
    setError('');

    // Convert inputs to standard units: weight to kg, amount to oz
    const weightInKg = weightUnit === 'lbs' ? dogWeight / 2.20462 : dogWeight;
    const amountInOz = amountUnit === 'g' ? chocolateAmount / 28.35 : chocolateAmount;

    // Calculate total theobromine ingested
    const totalTheobromine = amountInOz * THEOBROMINE_CONTENT[chocolateType];

    // Calculate the dose in mg per kg
    const dose = totalTheobromine / weightInKg;

    // Determine toxicity level [2, 4, 8]
    let level: 'None' | 'Mild' | 'Moderate' | 'Severe' | 'Critical' = 'None';
    let message = "This dose is unlikely to cause problems, but always monitor your pet.";
    let alertClass = "alert-success";

    if (dose >= 20 && dose < 40) {
      level = 'Mild';
      message = "Mild toxicity possible. Signs include vomiting, diarrhea, and hyperactivity. Contact your vet.";
      alertClass = "alert-info";
    } else if (dose >= 40 && dose < 60) {
      level = 'Moderate';
      message = "Moderate toxicity. May cause cardiotoxic effects like a racing heart. Immediate vet consultation is recommended.";
      alertClass = "alert-warning";
    } else if (dose >= 60 && dose < 100) {
        level = 'Severe';
        message = "Severe toxicity. Risk of seizures and neurological signs. This is a serious emergency. Contact a vet immediately.";
        alertClass = "alert-error";
    } else if (dose >= 100) {
        level = 'Critical';
        message = "Potentially lethal dose. This is a critical emergency. Seek immediate veterinary care.";
        alertClass = "alert-error";
    }
    
    setResults({
      dose: parseFloat(dose.toFixed(2)),
      level,
      message,
      alertClass
    });
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const toxicityLevelData = useMemo(() => [
    { name: 'Mild Signs', threshold: 20 },
    { name: 'Moderate (Cardiac)', threshold: 40 },
    { name: 'Severe (Seizures)', threshold: 60 },
    { name: 'Critical', threshold: 100 }
  ], []);

  const theobromineContentData = useMemo(() => [
      { name: 'Milk Choc', mg_per_oz: THEOBROMINE_CONTENT.milk, fill: '#A56A49'},
      { name: 'Dark Choc', mg_per_oz: THEOBROMINE_CONTENT.dark, fill: '#5E3B2C'},
      { name: 'Baking Choc', mg_per_oz: THEOBROMINE_CONTENT.baking, fill: '#3B2A22'},
      { name: 'Cocoa Powder', mg_per_oz: THEOBROMINE_CONTENT.cocoa, fill: '#4E2A1A'},
  ], []);


  // --- UI Helper Functions ---
  const clearAll = () => {
    setDogWeight(40);
    setWeightUnit('lbs');
    setChocolateType('milk');
    setChocolateAmount(4);
    setAmountUnit('oz');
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
              <label className="label"><span className="label-text font-medium">Type of Chocolate</span></label>
              <select value={chocolateType} onChange={(e) => setChocolateType(e.target.value as keyof typeof THEOBROMINE_CONTENT)} className="select select-bordered w-full">
                <option value="milk">Milk Chocolate</option>
                <option value="dark">Dark/Semi-Sweet Chocolate</option>
                <option value="baking">Baking Chocolate</option>
                <option value="cocoa">Dry Cocoa Powder</option>
              </select>
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Amount Eaten</span></label>
              <div className="flex gap-2">
                <input type="number" value={chocolateAmount} onChange={(e) => setChocolateAmount(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={amountUnit} onChange={(e) => setAmountUnit(e.target.value as 'oz' | 'g')} className="select select-bordered">
                  <option value="oz">oz (ounces)</option>
                  <option value="g">g (grams)</option>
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
                        <p>Chocolate contains theobromine, a substance that is toxic to dogs because they metabolize it very slowly. [1, 5, 8] This calculator estimates the toxicity level based on your dog's weight and the amount and type of chocolate consumed.</p>
                        <div role="alert" className="alert alert-error mt-2">
                          <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                          <span><strong>DISCLAIMER:</strong> This is an informational tool, NOT a substitute for professional veterinary advice. If your dog has eaten chocolate, contact your veterinarian or the Pet Poison Helpline immediately. [1, 2, 4]</span>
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
                 Calculate Toxicity
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter details to assess potential toxicity risk.</p>}
            </div>
          </div>

          {isCalculated && results && (
            <>
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Toxicity Assessment</h3>
                   <div className="text-center my-4">
                    <p className="text-base-content/70">Estimated Dose</p>
                    <p className="text-5xl font-bold text-primary">{results.dose} <span className='text-3xl'>mg/kg</span></p>
                  </div>
                  <div role="alert" className={`alert ${results.alertClass}`}>
                     <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    <div>
                        <h3 className="font-bold">Level: {results.level}</h3>
                        <div className="text-xs">{results.message}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <div className="tabs tabs-boxed">
                    <a className={`tab ${activeChart === 'levels' ? 'tab-active' : ''}`} onClick={() => setActiveChart('levels')}>Toxicity Levels</a> 
                    <a className={`tab ${activeChart === 'content' ? 'tab-active' : ''}`} onClick={() => setActiveChart('content')}>Chocolate Types</a>
                  </div>
                
                  <div className="h-72 mt-4">
                    {activeChart === 'levels' && (
                       <ResponsiveContainer width="100%" height="100%">
                        <BarChart layout='vertical' data={toxicityLevelData} margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                           <CartesianGrid strokeDasharray="3 3" />
                           <XAxis type='number' domain={[0, 'dataMax + 20']} unit=" mg/kg"/>
                           <YAxis type='category' dataKey="name" width={120} />
                           <Tooltip />
                           <Bar dataKey="threshold" name="Threshold (mg/kg)" fill="hsl(var(--p))" />
                           {results.dose > 0 && 
                            <ReferenceLine x={results.dose} stroke="hsl(var(--a))" strokeWidth={4}>
                                <Label value={`Your Dog: ${results.dose} mg/kg`} position="top" fill="hsl(var(--a))" />
                            </ReferenceLine>}
                        </BarChart>
                      </ResponsiveContainer>
                    )}

                     {activeChart === 'content' && (
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={theobromineContentData} margin={{ top: 5, right: 20, left: 0, bottom: 20 }}>
                           <CartesianGrid strokeDasharray="3 3" />
                           <XAxis dataKey="name" angle={-25} textAnchor="end" />
                           <YAxis>
                               <Label value="Theobromine (mg/oz)" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                           </YAxis>
                           <Tooltip formatter={(value) => `${value} mg/oz`}/>
                           <Bar dataKey="mg_per_oz" name="Theobromine Content">
                             {theobromineContentData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.fill} />)}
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