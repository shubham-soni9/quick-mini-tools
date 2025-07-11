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
  ReferenceArea
} from 'recharts';

/**
 * A responsive and user-friendly calculator to estimate a cat's Feline Body Mass Index (FBMI).
 * This tool helps cat owners get an idea of their pet's body condition based on physical measurements.
 * The UI is built with DaisyUI and features a clear visual chart from Recharts.
 */
export default function CatBmiCalculator() {
  // --- State Management ---
  // Inputs
  const [ribCage, setRibCage] = useState(13); // inches or cm
  const [legLength, setLegLength] = useState(5); // inches or cm
  const [unit, setUnit] = useState('in');

  // Results
  const [results, setResults] = useState({
    bmi: 0,
    interpretation: '',
    interpretationClass: ''
  });
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateBmi = () => {
    // Validate inputs
    if (ribCage <= 0 || legLength <= 0) {
      setError('Measurements must be positive numbers.');
      setIsCalculated(false);
      return;
    }

    // 1. Standardize measurements to inches
    const ribCageIn = unit === 'cm' ? ribCage / 2.54 : ribCage;
    const legLengthIn = unit === 'cm' ? legLength / 2.54 : legLength;

    // 2. Calculate Feline Body Mass Index (FBMI) as a body fat percentage
    // This formula is widely cited for cat body condition assessment. [1, 2, 7]
    const bodyFatPercent = (((ribCageIn / 0.7062) - legLengthIn) / 0.9156);
    
    // 3. Interpret the result
    let interpretation, interpretationClass;
    if (bodyFatPercent < 15) {
      interpretation = 'Underweight';
      interpretationClass = 'text-warning';
    } else if (bodyFatPercent >= 15 && bodyFatPercent < 30) {
      interpretation = 'Ideal Weight';
      interpretationClass = 'text-success';
    } else if (bodyFatPercent >= 30 && bodyFatPercent < 42) {
      interpretation = 'Overweight';
      interpretationClass = 'text-warning';
    } else { // >= 42
      interpretation = 'Obese';
      interpretationClass = 'text-error';
    }

    setResults({
      bmi: parseFloat(bodyFatPercent.toFixed(2)),
      interpretation,
      interpretationClass
    });
    setError('');
    setIsCalculated(true);
  };
  
  // --- Memoized Data for Chart ---
  const chartData = useMemo(() => {
    if(!isCalculated) return [];
    return [
      { name: 'Body Fat %', value: results.bmi }
    ];
  }, [isCalculated, results]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setRibCage(13);
    setLegLength(5);
    setUnit('in');
    setResults({ bmi: 0, interpretation: '', interpretationClass: '' });
    setError('');
    setIsCalculated(false);
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/f">
          <div className="card-body space-y-4">
            <h2 className="card-title">Cat's Measurements</h2>
            
             <div className="form-control">
                <label className="label"><span className="label-text font-medium">Measurement Unit</span></label>
                <select value={unit} onChange={(e) => setUnit(e.target.value)} className="select select-bordered w-full">
                    <option value="in">Inches (in)</option>
                    <option value="cm">Centimeters (cm)</option>
                </select>
             </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Rib Cage Circumference</span></label>
              <div className="input-group">
                <input type="number" value={ribCage} onChange={(e) => setRibCage(Number(e.target.value))} className="input input-bordered w-full" />
                <span>{unit}</span>
              </div>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Lower Leg Length</span></label>
               <div className="input-group">
                <input type="number" value={legLength} onChange={(e) => setLegLength(Number(e.target.value))} className="input input-bordered w-full" />
                <span>{unit}</span>
              </div>
               <label className="label">
                <span className="label-text-alt">Measure from the knee to the ankle (LIM).</span>
              </label>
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
                        <p>This calculator estimates your cat's body fat percentage using the Feline Body Mass Index (FBMI) method. It's a helpful tool to gauge if your cat is at a healthy weight. [1, 2, 7]</p>
                        <p>Unlike Body Condition Scoring (BCS), which is a visual assessment, FBMI uses physical measurements for a more quantitative result. [1]</p>
                        <p className="font-bold text-error-content">Disclaimer: This tool provides an estimate and is not a substitute for a professional veterinary diagnosis. Always consult your vet for health and diet advice. [6]</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Chart */}
        <div className="flex-1 space-y-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateBmi} className="btn btn-primary w-full btn-lg">
                 Calculate Cat BMI
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter your cat's measurements to get started.</p>}
            </div>
          </div>

          {isCalculated && (
            <>
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Body Condition Assessment</h3>
                  <div className="text-center my-4">
                      <div className="text-base-content/70">Estimated Body Fat Percentage</div>
                      <div className="text-5xl font-bold my-1">{results.bmi}%</div>
                      <div className={`font-semibold text-xl ${results.interpretationClass}`}>{results.interpretation}</div>
                  </div>
                </div>
              </div>

              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">FBMI Scale</h3>
                  <div className="h-48 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart layout="vertical" data={chartData} margin={{ top: 5, right: 30, left: 10, bottom: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" domain={[0, 50]} unit="%">
                           <label value="Body Fat Percentage" offset={-15} position="insideBottom" />
                        </XAxis>
                        <YAxis type="category" dataKey="name" hide />
                        <Tooltip formatter={(value) => [`${value}%`, 'Body Fat']} />
                        <Legend />
                        
                        <ReferenceArea x1={15} x2={30} fill="#82ca9d" fillOpacity={0.2} label={{ value: "Ideal", position: "insideTop" }}/>
                        <ReferenceArea x1={30} x2={42} fill="#ffc658" fillOpacity={0.2} label={{ value: "Overweight", position: "insideTop" }}/>

                        <Bar dataKey="value" name="Your Cat's FBMI" fill="#3b82f6" />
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