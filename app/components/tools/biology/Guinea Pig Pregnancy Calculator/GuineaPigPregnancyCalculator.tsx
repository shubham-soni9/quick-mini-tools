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

// --- Data & Helper Functions ---

const GUINEA_PIG_GESTATION = {
    MIN: 59,
    AVERAGE: 65,
    MAX: 72,
};

// --- Main Component ---

export default function GuineaPigPregnancyCalculator() {
  // --- State Management ---
  const [matingDate, setMatingDate] = useState(new Date().toISOString().split('T')[0]);

  const [results, setResults] = useState({
    estimatedDueDate: '',
    dueDateWindowStart: '',
    dueDateWindowEnd: '',
    daysRemaining: 0
  });

  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateGestation = () => {
    const startDate = new Date(matingDate + 'T00:00:00'); // Avoid timezone issues by setting time to midnight

    // Calculate Estimated Date using average
    const estimatedDate = new Date(startDate);
    estimatedDate.setDate(startDate.getDate() + GUINEA_PIG_GESTATION.AVERAGE);

    // Calculate Due Date Window
    const windowStart = new Date(startDate);
    windowStart.setDate(startDate.getDate() + GUINEA_PIG_GESTATION.MIN);

    const windowEnd = new Date(startDate);
    windowEnd.setDate(startDate.getDate() + GUINEA_PIG_GESTATION.MAX);
    
    // Calculate Days Remaining until the average due date
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Normalize today's date
    const timeDiff = estimatedDate.getTime() - today.getTime();
    const daysRemaining = Math.max(0, Math.ceil(timeDiff / (1000 * 3600 * 24)));

    const formatDate = (date: Date) => date.toLocaleDateString('en-US', {
        year: 'numeric', month: 'long', day: 'numeric'
    });

    setResults({
      estimatedDueDate: formatDate(estimatedDate),
      dueDateWindowStart: formatDate(windowStart),
      dueDateWindowEnd: formatDate(windowEnd),
      daysRemaining: daysRemaining
    });
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const timelineData = useMemo(() => {
    return [
        { name: 'Gestation Period', min: GUINEA_PIG_GESTATION.MIN, avg: GUINEA_PIG_GESTATION.AVERAGE, max: GUINEA_PIG_GESTATION.MAX }
    ];
  }, []);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setMatingDate(new Date().toISOString().split('T')[0]);
    setIsCalculated(false);
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Mating Information</h2>
            
            {/* Mating Date */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Date of Mating</span></label>
              <input type="date" value={matingDate} onChange={(e) => setMatingDate(e.target.value)} className="input input-bordered w-full" />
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
                        <p>This calculator estimates the due date for a pregnant guinea pig (sow) based on the date of mating.</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Gestation Period:</strong> The pregnancy of a guinea pig is quite long for a rodent, typically lasting between <strong>59 and 72 days</strong>.</li>
                            <li><strong>Pups:</strong> Baby guinea pigs, called pups, are born precocial – fully furred, with their eyes open, and able to run shortly after birth.</li>
                            <li><strong>Litter Size:</strong> Average litter size is 2 to 4 pups, but can range from 1 to 8.</li>
                        </ul>
                        <p>This calculator provides a likely date range, but always observe your sow for signs of labor as the estimated due date approaches.</p>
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
              <button onClick={calculateGestation} className="btn btn-primary w-full btn-lg">
                 Calculate Due Date
              </button>
              {!isCalculated && <p className="text-sm text-base-content/60 text-center mt-2">Enter mating date and click Calculate</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Birth Estimation</h3>
                 <div className="text-center my-4">
                    <div className="text-5xl font-bold text-secondary">{results.daysRemaining}</div>
                    <div className="text-lg text-base-content/70">Days Until Average Due Date</div>
                </div>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Average Due Date:</span>
                    <span className="font-bold text-primary">{results.estimatedDueDate}</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Likely Birth Window:</span>
                    <span className="font-semibold text-right">{results.dueDateWindowStart} to <br/> {results.dueDateWindowEnd}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Chart Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                 <h4 className="card-title text-base">Gestation Timeline</h4>
                <div className="h-48 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={timelineData} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis type="number" domain={[0, 'dataMax + 5']} unit=" days"/>
                            <YAxis type="category" dataKey="name" hide/>
                            <Tooltip formatter={(value) => `${value} days`}/>
                            <Legend />
                            <Bar dataKey="min" name="Minimum" stackId="a" fill="#8884d8" />
                            <Bar dataKey="avg" name="Average" stackId="a" fill="#82ca9d" label={{ position: 'right', formatter: (val: number) => `${val} days` }} />
                            <Bar dataKey="max" name="Maximum" stackId="a" fill="#ffc658" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}