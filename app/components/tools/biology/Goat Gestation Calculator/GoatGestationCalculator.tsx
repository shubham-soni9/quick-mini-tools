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
  Cell,
  LabelList
} from 'recharts';

// Main Component for the Goat Gestation Calculator
export default function GoatGestationCalculator() {
  // --- State Management ---
  const [breedingDate, setBreedingDate] = useState(new Date().toISOString().split('T')[0]);
  const [gestationPeriod] = useState<number>(150); // Average gestation in days [1, 3, 5]

  // Outputs
  const [results, setResults] = useState<{
    dueDate: Date;
    dueDateRange: { start: Date, end: Date };
    daysUntilDue: number;
    trimester1End: Date;
    trimester2End: Date;
    trimester3Start: Date;
  } | null>(null);

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateDueDate = () => {
    const startDate = new Date(breedingDate + 'T00:00:00'); // Avoid timezone issues

    const dueDate = new Date(startDate);
    dueDate.setDate(startDate.getDate() + gestationPeriod);

    const earliestDueDate = new Date(startDate);
    earliestDueDate.setDate(startDate.getDate() + 145); // Earliest possible delivery [1, 2, 5]

    const latestDueDate = new Date(startDate);
    latestDueDate.setDate(startDate.getDate() + 155); // Latest possible delivery [1, 2]
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const timeDiff = dueDate.getTime() - today.getTime();
    const daysUntilDue = Math.max(0, Math.ceil(timeDiff / (1000 * 3600 * 24)));
    
    // Trimesters are roughly 50 days each [6]
    const trimester1End = new Date(startDate);
    trimester1End.setDate(startDate.getDate() + 49);
    
    const trimester2End = new Date(startDate);
    trimester2End.setDate(startDate.getDate() + 100);
    
    const trimester3Start = new Date(startDate);
    trimester3Start.setDate(startDate.getDate() + 101); // [4]

    setResults({
      dueDate,
      dueDateRange: { start: earliestDueDate, end: latestDueDate },
      daysUntilDue,
      trimester1End,
      trimester2End,
      trimester3Start,
    });
    setIsCalculated(true);
  };

  // --- Data for Chart (Memoized) ---
  const timelineData = useMemo(() => {
    if (!isCalculated || !results) return [];
    
    const totalDays = gestationPeriod;
    const daysPassed = Math.max(0, totalDays - results.daysUntilDue);
    const daysRemaining = results.daysUntilDue;

    return [
      { name: 'Progress', days: daysPassed, label: `${daysPassed} days passed` },
      { name: 'Remaining', days: daysRemaining, label: `${daysRemaining} days to go` }
    ];
  }, [isCalculated, results, gestationPeriod]);
  
  // --- UI Helper Functions ---
  const clearAll = () => {
    setBreedingDate(new Date().toISOString().split('T')[0]);
    setResults(null);
    setIsCalculated(false);
  };
  
  const formatDate = (date: Date) => {
      return new Intl.DateTimeFormat('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }).format(date);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Breeding Information</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Date of Breeding</span></label>
              <input type="date" value={breedingDate} onChange={(e) => setBreedingDate(e.target.value)} className="input input-bordered w-full" />
               <label className="label">
                <span className="label-text-alt">If multiple matings occurred, use the earliest date. [2]</span>
              </label>
            </div>
            
            <div className="flex justify-end">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Clear
                </button>
            </div>

            <div className="py-2">
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start px-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    About this tool
                </button>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>This calculator estimates a goat's due date (kidding date) based on when she was bred. The average gestation period for a goat is 150 days, or about 5 months. [3, 5, 9]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Gestation Range:</strong> A normal, healthy pregnancy can last from 145 to 155 days. [1, 2, 5] Factors like breed, litter size, and environment can affect the length. [1]</li>
                            <li><strong>Trimesters:</strong> Goat pregnancy is divided into three trimesters of about 50 days each. [6] The final trimester is when most fetal growth occurs, and the doe's nutritional needs are highest. [1]</li>
                            <li><strong>Confirmation:</strong> For an accurate confirmation of pregnancy and to monitor the kids' health, always consult with a qualified veterinarian. [2, 3]</li>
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
              <button onClick={calculateDueDate} className="btn btn-primary w-full btn-lg">
                Calculate Kidding Date
              </button>
              {!isCalculated && <p className="text-sm text-base-content/60 text-center mt-2">Enter the breeding date to estimate when kids will arrive.</p>}
            </div>
          </div>

          {isCalculated && results && (
            <>
              {/* Results Summary */}
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Estimated Kidding Dates</h3>
                  <div className="text-center my-4">
                    <p className="text-base-content/70">Estimated Due Date</p>
                    <p className="text-4xl font-bold text-primary">{formatDate(results.dueDate)}</p>
                    <p className="text-sm mt-2">({results.daysUntilDue} days to go)</p>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="space-y-3 mt-2">
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Kidding Window:</span>
                      <span className="font-semibold text-right">{formatDate(results.dueDateRange.start)} to<br/>{formatDate(results.dueDateRange.end)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">End of 1st Trimester:</span>
                      <span className="font-semibold">{formatDate(results.trimester1End)}</span>
                    </div>
                     <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Start of 3rd Trimester:</span>
                      <span className="font-semibold">{formatDate(results.trimester3Start)}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Timeline Chart */}
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Gestation Timeline</h3>
                  <div className="h-40 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart layout="vertical" data={timelineData} stackOffset="expand">
                             <XAxis hide type="number" />
                             <YAxis hide type="category" dataKey="name" />
                             <Tooltip formatter={(value, name, props) => [`${props.payload.days} days`, props.payload.name]}/>
                             <Bar dataKey="days" stackId="a" isAnimationActive={false}>
                                {timelineData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={index === 0 ? 'hsl(var(--p))' : 'hsl(var(--b1))'} className={index === 0 ? '' : 'stroke-base-content/20 stroke-1'}/>
                                ))}
                                <LabelList dataKey="label" position="center" fill="#ffffff" stroke="hsl(var(--bc))" strokeWidth={0.5} />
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