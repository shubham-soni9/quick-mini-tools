"use client";

import { useState, useMemo } from 'react';

// --- Data & Helper Functions ---

const RABBIT_GESTATION = {
    PALPATION: 12,      // Ideal day to check for pregnancy
    NEST_BOX: 28,       // Day to add the nest box
    DUE_DAY_MIN: 31,    // Most common due date
    DUE_DAY_MAX: 33,    // Normal upper limit
    OVERDUE: 34,        // When to be concerned
};

const formatDate = (date: Date): string => date.toLocaleDateString('en-US', {
    weekday: 'short', year: 'numeric', month: 'long', day: 'numeric'
});

// --- Main Component ---

export default function RabbitGestationCalculator() {
  // --- State Management ---
  const [matingDate, setMatingDate] = useState(new Date().toISOString().split('T')[0]);

  const [results, setResults] = useState({
    estimatedDueDate: '',
    kindlingWindowStart: '',
    kindlingWindowEnd: '',
    daysRemaining: 0,
    milestones: [] as { name: string; date: string; day: number }[]
  });

  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateGestation = () => {
    const startDate = new Date(matingDate + 'T00:00:00'); // Avoid timezone issues

    const calculateDate = (daysToAdd: number): Date => {
      const newDate = new Date(startDate);
      newDate.setDate(startDate.getDate() + daysToAdd);
      return newDate;
    };

    // Calculate all key dates
    const estimatedDate = calculateDate(RABBIT_GESTATION.DUE_DAY_MIN);
    const windowStart = estimatedDate;
    const windowEnd = calculateDate(RABBIT_GESTATION.DUE_DAY_MAX);
    const palpationDate = calculateDate(RABBIT_GESTATION.PALPATION);
    const nestBoxDate = calculateDate(RABBIT_GESTATION.NEST_BOX);
    
    // Calculate Days Remaining until the primary due date
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Normalize today's date
    const timeDiff = estimatedDate.getTime() - today.getTime();
    const daysRemaining = Math.max(0, Math.ceil(timeDiff / (1000 * 3600 * 24)));
    
    const milestones = [
        { name: "Mating Date", date: formatDate(startDate), day: 0 },
        { name: "Check for Pregnancy (Palpate)", date: formatDate(palpationDate), day: RABBIT_GESTATION.PALPATION },
        { name: "Add Nest Box", date: formatDate(nestBoxDate), day: RABBIT_GESTATION.NEST_BOX },
        { name: "Estimated Due Date", date: formatDate(estimatedDate), day: RABBIT_GESTATION.DUE_DAY_MIN },
        { name: "End of Due Window", date: formatDate(windowEnd), day: RABBIT_GESTATION.DUE_DAY_MAX },
    ];

    setResults({
      estimatedDueDate: formatDate(estimatedDate),
      kindlingWindowStart: formatDate(windowStart),
      kindlingWindowEnd: formatDate(windowEnd),
      daysRemaining: daysRemaining,
      milestones: milestones
    });
    setIsCalculated(true);
  };

  // --- UI Helper Functions ---
  const clearAll = () => {
    setMatingDate(new Date().toISOString().split('T')[0]);
    setIsCalculated(false);
  };
  
  const getMilestoneStatus = (day: number) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const startDate = new Date(matingDate + 'T00:00:00');
    const daysPassed = Math.floor((today.getTime() - startDate.getTime()) / (1000 * 3600 * 24));
    
    if (daysPassed >= day) {
        return "text-success"; // Completed
    }
    return "text-base-content"; // Upcoming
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
                        <p>This calculator estimates key dates in a rabbit's (doe's) pregnancy based on the mating date.</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Gestation Period:</strong> A rabbit's pregnancy typically lasts <strong>31 to 33 days</strong>.</li>
                            <li><strong>Palpation:</strong> Around day 10-14, you can gently feel the doe's abdomen to check for marble-sized embryos.</li>
                            <li><strong>Nest Box:</strong> A nest box should be provided near the end of the pregnancy (around day 28) for the doe to prepare for kindling (giving birth).</li>
                        </ul>
                        <p>Use this calculator as a guide and observe your doe for signs of nesting and labor as the due date approaches.</p>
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
                 Calculate Gestation Timeline
              </button>
              {!isCalculated && <p className="text-sm text-base-content/60 text-center mt-2">Enter mating date and click Calculate</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <>
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Kindling Estimation</h3>
                  <div className="text-center my-4">
                      <div className="text-5xl font-bold text-secondary">{results.daysRemaining}</div>
                      <div className="text-lg text-base-content/70">Days Until Estimated Due Date</div>
                  </div>
                  <div className="space-y-3 mt-2">
                    <div className="flex justify-between items-center text-lg">
                      <span className="text-base-content/70">Estimated Due Date:</span>
                      <span className="font-bold text-primary">{results.estimatedDueDate}</span>
                    </div>
                    <div className="divider my-0"></div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Likely Kindling Window:</span>
                      <span className="font-semibold text-right">{results.kindlingWindowStart} to <br/> {results.kindlingWindowEnd}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Milestones Timeline */}
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Pregnancy Timeline</h3>
                  <ul className="timeline timeline-vertical mt-4">
                    {results.milestones.map((milestone, index) => (
                      <li key={index}>
                        {index !== 0 && <hr/>}
                        <div className="timeline-start text-xs md:text-sm">{milestone.date}</div>
                        <div className="timeline-middle">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={`w-5 h-5 ${getMilestoneStatus(milestone.day)}`}><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" /></svg>
                        </div>
                        <div className={`timeline-end md:text-base font-medium ${getMilestoneStatus(milestone.day)}`}>
                            {milestone.name} <span className="text-xs font-normal text-base-content/60">(Day {milestone.day})</span>
                        </div>
                        {index !== results.milestones.length - 1 && <hr/>}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}