"use client";

import { useState, useMemo } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
  Label
} from 'recharts';

// Main Component for the Dog Age Calculator
export default function DogAgeCalculator() {
  // --- State Management ---
  // Inputs
  const [dogYears, setDogYears] = useState<number>(5);
  const [dogMonths, setDogMonths] = useState<number>(0);
  const [dogSize, setDogSize] = useState<'small' | 'medium' | 'large' | 'giant'>('medium');

  // Outputs
  const [results, setResults] = useState<{
    humanAge: number;
    lifeStage: string;
  } | null>(null);
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'comparison' | 'curve'>('comparison');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateHumanAge = () => {
    // Validate inputs
    if (dogYears < 0 || dogMonths < 0 || (dogYears === 0 && dogMonths === 0)) {
      setError('Please enter a valid, positive age for your dog.');
      setIsCalculated(false);
      return;
    }
    setError('');

    // Combine years and months into a decimal age
    const totalAge = dogYears + dogMonths / 12;
    let humanAge = 0;

    // Based on AVMA guidelines: 1st year ≈ 15 years, 2nd year ≈ 9 years
    // After that, aging depends on size. [2, 4]
    if (totalAge <= 1) {
      humanAge = totalAge * 15;
    } else if (totalAge <= 2) {
      humanAge = 15 + (totalAge - 1) * 9;
    } else {
      humanAge = 24; // Age 2 is equivalent to 24 human years
      const yearsAfterTwo = totalAge - 2;
      let multiplier = 5; // Medium dogs
      if (dogSize === 'small') multiplier = 4;
      if (dogSize === 'large') multiplier = 6;
      if (dogSize === 'giant') multiplier = 7.5;
      humanAge += yearsAfterTwo * multiplier;
    }
    
    // Determine life stage based on chronological age and size
    let lifeStage = 'Adult';
    if(totalAge < 0.5) lifeStage = 'Puppy';
    else if(totalAge < 2) lifeStage = 'Adolescent';
    else if (
        (dogSize === 'small' && totalAge > 10) ||
        (dogSize === 'medium' && totalAge > 9) ||
        (dogSize === 'large' && totalAge > 7) ||
        (dogSize === 'giant' && totalAge > 6)
    ) {
        lifeStage = 'Senior';
    }

    setResults({
      humanAge: parseFloat(humanAge.toFixed(1)),
      lifeStage
    });
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const ageComparisonData = useMemo(() => {
    if(!isCalculated || !results) return [];
    const totalAge = dogYears + dogMonths / 12;
    return [
        { name: 'Dog\'s Age', age: parseFloat(totalAge.toFixed(1))},
        { name: 'Human Equivalent', age: results.humanAge },
    ];
  }, [isCalculated, results, dogYears, dogMonths]);
  
  const agingCurveData = useMemo(() => {
      const data = [];
      for (let age = 1; age <= 20; age++) {
          const calculate = (size: 'small' | 'medium' | 'large' | 'giant') => {
              if (age <= 1) return 15;
              if (age <= 2) return 24;
              let multiplier = 5;
              if (size === 'small') multiplier = 4;
              if (size === 'large') multiplier = 6;
              if (size === 'giant') multiplier = 7.5;
              return 24 + (age - 2) * multiplier;
          }
          data.push({
              dogAge: age,
              Small: calculate('small'),
              Medium: calculate('medium'),
              Large: calculate('large'),
              Giant: calculate('giant'),
          });
      }
      return data;
  }, []);


  // --- UI Helper Functions ---
  const clearAll = () => {
    setDogYears(5);
    setDogMonths(0);
    setDogSize('medium');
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
            <h2 className="card-title">Dog's Details</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Dog's Age</span></label>
              <div className="flex gap-2">
                <input type="number" value={dogYears} onChange={(e) => setDogYears(Number(e.target.value))} className="input input-bordered flex-1" placeholder="Years" />
                <input type="number" value={dogMonths} onChange={(e) => setDogMonths(Number(e.target.value))} className="input input-bordered flex-1" placeholder="Months" />
              </div>
            </div>
            
             <div className="form-control">
              <label className="label"><span className="label-text font-medium">Dog's Size Category</span></label>
              <select value={dogSize} onChange={(e) => setDogSize(e.target.value as 'small' | 'medium' | 'large' | 'giant')} className="select select-bordered w-full">
                <option value="small">Small (0-20 lbs)</option>
                <option value="medium">Medium (21-50 lbs)</option>
                <option value="large">Large (51-90 lbs)</option>
                <option value="giant">Giant (90+ lbs)</option>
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
                        <p>This calculator provides a more accurate estimate of your dog's age in human years than the old "multiply by 7" rule. [3, 5] Modern understanding, supported by organizations like the American Veterinary Medical Association (AVMA), shows that dogs age rapidly in their first two years and then the rate slows down, varying by size. [2, 4]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>First Year:</strong> Equivalent to about 15 human years.</li>
                            <li><strong>Second Year:</strong> Adds about 9 human years.</li>
                            <li><strong>After Age 2:</strong> Each additional year is 4-7.5 human years, with larger dogs aging faster. [2]</li>
                        </ul>
                    </div>
                )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Charts */}
        <div className="flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateHumanAge} className="btn btn-primary w-full btn-lg">
                 Calculate Age
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter your dog's age and size to see the result.</p>}
            </div>
          </div>

          {isCalculated && results && (
            <>
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Age & Life Stage</h3>
                  <div className="text-center my-4">
                    <p className="text-base-content/70">Your dog is about</p>
                    <p className="text-5xl font-bold text-primary">{results.humanAge} years old</p>
                    <p className="text-base-content/70 mt-2">in human years</p>
                  </div>
                  <div className="divider my-0"></div>
                   <div className="flex justify-between items-center text-center mt-2">
                      <span className="text-base-content/70">Life Stage:</span>
                      <span className="font-bold text-lg">{results.lifeStage}</span>
                   </div>
                </div>
              </div>

              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <div className="tabs tabs-boxed">
                    <a className={`tab ${activeChart === 'comparison' ? 'tab-active' : ''}`} onClick={() => setActiveChart('comparison')}>Age Comparison</a> 
                    <a className={`tab ${activeChart === 'curve' ? 'tab-active' : ''}`} onClick={() => setActiveChart('curve')}>Aging Curves</a>
                  </div>
                
                  <div className="h-72 mt-4">
                    {activeChart === 'comparison' && (
                       <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={ageComparisonData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" />
                          <YAxis unit=" yrs" />
                          <Tooltip formatter={(value) => `${value} years`} />
                          <Bar dataKey="age" name="Age (years)">
                            <Cell fill="hsl(var(--a))" />
                            <Cell fill="hsl(var(--p))" />
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    )}

                     {activeChart === 'curve' && (
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={agingCurveData} margin={{ top: 5, right: 20, left: -10, bottom: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="dogAge" type="number">
                                <Label value="Dog's Chronological Age" offset={-15} position="insideBottom" />
                            </XAxis>
                            <YAxis>
                                <Label value="Human Equivalent Age" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                            </YAxis>
                            <Tooltip />
                            <Legend verticalAlign="top"/>
                            <Line type="monotone" dataKey="Small" stroke="#82ca9d" strokeWidth={2} dot={false} />
                            <Line type="monotone" dataKey="Medium" stroke="#8884d8" strokeWidth={2} dot={false} />
                            <Line type="monotone" dataKey="Large" stroke="#ffc658" strokeWidth={2} dot={false} />
                            <Line type="monotone" dataKey="Giant" stroke="#ff8042" strokeWidth={2} dot={false} />
                        </LineChart>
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