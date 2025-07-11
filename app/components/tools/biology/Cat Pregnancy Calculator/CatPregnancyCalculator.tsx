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

// Main Component for the Cat Pregnancy Calculator
export default function CatPregnancyCalculator() {
  // --- State Management ---
  const [matingDate, setMatingDate] = useState(new Date().toISOString().split('T')[0]);
  const [gestationPeriod] = useState<number>(63); // Average gestation in days

  // Outputs
  const [results, setResults] = useState<{
    dueDate: Date;
    dueDateRange: { start: Date, end: Date };
    daysUntilDue: number;
    trimester1End: Date;
    trimester2End: Date;
  } | null>(null);

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateDueDate = () => {
    const startDate = new Date(matingDate + 'T00:00:00'); // Avoid timezone issues

    const dueDate = new Date(startDate);
    dueDate.setDate(startDate.getDate() + gestationPeriod);

    const earliestDueDate = new Date(startDate);
    earliestDueDate.setDate(startDate.getDate() + 58); // Earliest possible delivery [3, 6]

    const latestDueDate = new Date(startDate);
    latestDueDate.setDate(startDate.getDate() + 71); // Latest possible delivery [3, 6]
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const timeDiff = dueDate.getTime() - today.getTime();
    const daysUntilDue = Math.max(0, Math.ceil(timeDiff / (1000 * 3600 * 24)));
    
    const trimester1End = new Date(startDate);
    trimester1End.setDate(startDate.getDate() + 21); // End of first trimester [2]
    
    const trimester2End = new Date(startDate);
    trimester2End.setDate(startDate.getDate() + 42); // End of second trimester [2]


    setResults({
      dueDate,
      dueDateRange: { start: earliestDueDate, end: latestDueDate },
      daysUntilDue,
      trimester1End,
      trimester2End
    });
    setIsCalculated(true);
  };

  // --- Data for Chart (Memoized) ---
  const timelineData = useMemo(() => {
    if (!isCalculated || !results) return [];
    
    const totalDays = 63;
    const daysPassed = Math.max(0, totalDays - results.daysUntilDue);
    const daysRemaining = results.daysUntilDue;

    return [
      { name: 'Progress', days: daysPassed, label: `${daysPassed} days passed` },
      { name: 'Remaining', days: daysRemaining, label: `${daysRemaining} days to go` }
    ];
  }, [isCalculated, results]);
  
  // --- UI Helper Functions ---
  const clearAll = () => {
    setMatingDate(new Date().toISOString().split('T')[0]);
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
            <h2 className="card-title">Pregnancy Details</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">First Day of Mating</span></label>
              <input type="date" value={matingDate} onChange={(e) => setMatingDate(e.target.value)} className="input input-bordered w-full" />
               <label className="label">
                <span className="label-text-alt">Use the earliest possible date if unsure.</span>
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
                        <p>This calculator estimates your cat's due date based on the date of mating. The average gestation period for cats is about 63 to 65 days (nine weeks). [2, 5, 8]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Gestation Range:</strong> A healthy pregnancy can last anywhere from 58 to 71 days. [3, 6]</li>
                            <li><strong>Signs of Pregnancy:</strong> Look for swollen, red nipples around day 15-18 and an enlarged tummy after 2-3 weeks. [3, 4]</li>
                            <li><strong>Vet Confirmation:</strong> Always consult a vet to confirm the pregnancy, as they can perform an ultrasound as early as 25 days. [4, 8]</li>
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
                Calculate Due Date
              </button>
              {!isCalculated && <p className="text-sm text-base-content/60 text-center mt-2">Enter the mating date to estimate the kitten arrival.</p>}
            </div>
          </div>

          {isCalculated && results && (
            <>
              {/* Results Summary */}
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Estimated Delivery</h3>
                  <div className="text-center my-4">
                    <p className="text-base-content/70">Estimated Due Date</p>
                    <p className="text-4xl font-bold text-primary">{formatDate(results.dueDate)}</p>
                    <p className="text-sm mt-2">({results.daysUntilDue} days to go)</p>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="space-y-3 mt-2">
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Due Date Range:</span>
                      <span className="font-semibold text-right">{formatDate(results.dueDateRange.start)} to<br/>{formatDate(results.dueDateRange.end)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">End of 1st Trimester:</span>
                      <span className="font-semibold">{formatDate(results.trimester1End)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">End of 2nd Trimester:</span>
                      <span className="font-semibold">{formatDate(results.trimester2End)}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Timeline Chart */}
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Pregnancy Timeline</h3>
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