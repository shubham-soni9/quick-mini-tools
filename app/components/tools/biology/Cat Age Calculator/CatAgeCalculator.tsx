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

// Main Component for the Cat Age Calculator
export default function CatAgeCalculator() {
  // --- State Management ---
  // Inputs
  const [catYears, setCatYears] = useState<number>(3);
  const [catMonths, setCatMonths] = useState<number>(0);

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
    if (catYears < 0 || catMonths < 0 || (catYears === 0 && catMonths === 0)) {
      setError('Please enter a valid, positive age for your cat.');
      setIsCalculated(false);
      return;
    }
    setError('');

    const totalAge = catYears + catMonths / 12;
    let humanAge = 0;

    // Formula based on AAFP and International Cat Care guidelines [2, 5]
    if (totalAge <= 1) {
      humanAge = totalAge * 15;
    } else if (totalAge <= 2) {
      humanAge = 15 + (totalAge - 1) * 9;
    } else {
      humanAge = 24 + (totalAge - 2) * 4;
    }
    
    // Determine life stage based on AAFP guidelines [2, 4]
    let lifeStage = 'Prime';
    if(totalAge <= 0.5) lifeStage = 'Kitten';
    else if(totalAge <= 2) lifeStage = 'Junior';
    else if(totalAge >= 7 && totalAge < 11) lifeStage = 'Mature';
    else if(totalAge >= 11 && totalAge < 15) lifeStage = 'Senior';
    else if(totalAge >= 15) lifeStage = 'Geriatric';

    setResults({
      humanAge: parseFloat(humanAge.toFixed(1)),
      lifeStage
    });
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const ageComparisonData = useMemo(() => {
    if(!isCalculated || !results) return [];
    const totalAge = catYears + catMonths / 12;
    return [
        { name: 'Cat\'s Age', age: parseFloat(totalAge.toFixed(1))},
        { name: 'Human Equivalent', age: results.humanAge },
    ];
  }, [isCalculated, results, catYears, catMonths]);
  
  const agingCurveData = useMemo(() => {
      const data = [];
      for (let age = 1; age <= 21; age++) {
          let humanAge = 0;
          if (age <= 1) {
            humanAge = 15;
          } else if (age <= 2) {
            humanAge = 24;
          } else {
            humanAge = 24 + (age - 2) * 4;
          }
          data.push({ catAge: age, humanAge: humanAge });
      }
      return data;
  }, []);


  // --- UI Helper Functions ---
  const clearAll = () => {
    setCatYears(3);
    setCatMonths(0);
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
            <h2 className="card-title">Cat's Details</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Cat's Current Age</span></label>
              <div className="flex gap-2">
                <input type="number" value={catYears} onChange={(e) => setCatYears(Number(e.target.value))} className="input input-bordered flex-1" placeholder="Years" />
                <input type="number" value={catMonths} onChange={(e) => setCatMonths(Number(e.target.value))} className="input input-bordered flex-1" placeholder="Months" />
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
                        <p>This calculator determines your cat's age in human years based on guidelines from the American Association of Feline Practitioners (AAFP) and International Cat Care. [2, 5] The old "1 cat year = 7 human years" theory is inaccurate. [3]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>First Year:</strong> Approximately 15 human years.</li>
                            <li><strong>Second Year:</strong> An additional 9 human years (totaling 24).</li>
                            <li><strong>Each Subsequent Year:</strong> About 4 human years.</li>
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
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter your cat's age to see its human equivalent.</p>}
            </div>
          </div>

          {isCalculated && results && (
            <>
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Age & Life Stage</h3>
                  <div className="text-center my-4">
                    <p className="text-base-content/70">Your cat is about</p>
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
                    <a className={`tab ${activeChart === 'curve' ? 'tab-active' : ''}`} onClick={() => setActiveChart('curve')}>Aging Curve</a>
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
                            <XAxis dataKey="catAge" type="number">
                                <Label value="Cat's Chronological Age" offset={-15} position="insideBottom" />
                            </XAxis>
                            <YAxis>
                                <Label value="Human Equivalent Age" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                            </YAxis>
                            <Tooltip />
                            <Legend verticalAlign='top'/>
                            <Line type="monotone" dataKey="humanAge" name="Human Equivalent Age" stroke="hsl(var(--p))" strokeWidth={2} dot={false} />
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