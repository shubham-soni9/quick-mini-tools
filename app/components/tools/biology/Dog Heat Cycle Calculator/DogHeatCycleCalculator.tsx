"use client";

import { useState } from 'react';

// --- Helper Functions ---

const formatDate = (date: Date): string => date.toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric'
});

const formatShortDate = (date: Date): string => date.toLocaleDateString('en-US', {
    month: 'short', day: 'numeric'
});

// --- Main Component ---

export default function DogHeatCycleCalculator() {
  // --- State Management ---
  const [lastHeatDate, setLastHeatDate] = useState(new Date().toISOString().split('T')[0]);
  const [cycleLength, setCycleLength] = useState<number>(6); // in months

  const [results, setResults] = useState({
    nextHeatDate: '',
    daysUntilNext: 0,
    timeline: [] as { stage: string, startDate: string, endDate: string, duration: string, description: string }[]
  });

  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // --- Calculation Logic ---
  const calculateNextCycle = () => {
    if (!lastHeatDate) {
      setError("Please select the start date of the last heat cycle.");
      setIsCalculated(false);
      return;
    }
    setError(null);

    const startDate = new Date(lastHeatDate + 'T00:00:00');

    const addDays = (baseDate: Date, days: number): Date => {
      const newDate = new Date(baseDate);
      newDate.setDate(baseDate.getDate() + days);
      return newDate;
    };
    
    // Calculate next heat start date
    const nextHeatStartDate = new Date(startDate);
    nextHeatStartDate.setMonth(startDate.getMonth() + cycleLength);

    // Calculate Days Remaining
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const timeDiff = nextHeatStartDate.getTime() - today.getTime();
    const daysUntilNext = Math.max(0, Math.ceil(timeDiff / (1000 * 3600 * 24)));

    // Calculate timeline for the NEXT cycle
    const proestrusStart = nextHeatStartDate;
    const proestrusEnd = addDays(proestrusStart, 9);
    
    const estrusStart = addDays(proestrusEnd, 1);
    const estrusEnd = addDays(estrusStart, 9);

    const diestrusStart = addDays(estrusEnd, 1);
    const diestrusEnd = addDays(diestrusStart, 70);

    const anestrusStart = addDays(diestrusEnd, 1);
    const nextNextHeatStart = new Date(nextHeatStartDate);
    nextNextHeatStart.setMonth(nextHeatStartDate.getMonth() + cycleLength);
    const anestrusEnd = addDays(nextNextHeatStart, -1);
    
    const timeline = [
        { stage: "Proestrus", startDate: formatShortDate(proestrusStart), endDate: formatShortDate(proestrusEnd), duration: "~9 days", description: "Start of heat. Swelling and discharge appear. Attracts males, but not yet receptive. [5, 12]" },
        { stage: "Estrus", startDate: formatShortDate(estrusStart), endDate: formatShortDate(estrusEnd), duration: "~9 days", description: "Fertile period. The dog is receptive to mating. Discharge may lighten. [5, 12]" },
        { stage: "Diestrus", startDate: formatShortDate(diestrusStart), endDate: formatShortDate(diestrusEnd), duration: "~2 months", description: "Body acts as if pregnant (whether she is or not). Ends when the body resets. [12]" },
        { stage: "Anestrus", startDate: formatShortDate(anestrusStart), endDate: formatShortDate(anestrusEnd), duration: "Varies", description: "The long period of hormonal inactivity and rest between cycles. [5]" },
    ];

    setResults({
      nextHeatDate: formatDate(nextHeatStartDate),
      daysUntilNext,
      timeline,
    });
    setIsCalculated(true);
  };

  // --- UI Helper Functions ---
  const clearAll = () => {
    setLastHeatDate(new Date().toISOString().split('T')[0]);
    setCycleLength(6);
    setIsCalculated(false);
    setError(null);
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Heat Cycle Information</h2>
            
            {/* Last Heat Date */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Start Date of Last Heat Cycle</span></label>
              <input type="date" value={lastHeatDate} onChange={(e) => setLastHeatDate(e.target.value)} className="input input-bordered w-full" />
            </div>

            {/* Average Cycle Length */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Average Time Between Cycles</span></label>
              <select value={cycleLength} onChange={(e) => setCycleLength(Number(e.target.value))} className="select select-bordered w-full">
                <option value={4}>4 Months</option>
                <option value={5}>5 Months</option>
                <option value={6}>6 Months (Average)</option>
                <option value={7}>7 Months</option>
                <option value={8}>8 Months</option>
                <option value={9}>9 Months</option>
                <option value={10}>10 Months</option>
                <option value={12}>12 Months (Large Breeds)</option>
              </select>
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
                        <p>This calculator provides an estimation of a female dog's next heat cycle (estrous cycle) based on her previous cycle. [2, 3]</p>
                        <p>A dog's heat cycle has four stages: Proestrus, Estrus, Diestrus, and Anestrus. [12] The average time between cycles is about <strong>six months</strong>, but this can vary significantly based on breed, size, and individual factors. [3, 8] Smaller breeds may cycle more often, while giant breeds might only cycle once every 12-18 months. [8]</p>
                        <div className="alert alert-warning text-warning-content">
                            <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                            <span>This is an estimation only. For breeding or medical decisions, please consult your veterinarian.</span>
                        </div>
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
              <button onClick={calculateNextCycle} className="btn btn-primary w-full btn-lg">
                 Estimate Next Heat Cycle
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter cycle info to estimate the next heat date</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <>
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Next Cycle Estimation</h3>
                  <div className="text-center my-4">
                      <div className="text-5xl font-bold text-secondary">{results.daysUntilNext}</div>
                      <div className="text-lg text-base-content/70">Days Until Next Estimated Cycle</div>
                  </div>
                  <div className="flex justify-between items-center text-lg mt-2">
                    <span className="text-base-content/70">Estimated Start Date:</span>
                    <span className="font-bold text-primary">{results.nextHeatDate}</span>
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Estimated Timeline for Next Cycle</h3>
                  <div className="space-y-4 mt-4">
                    {results.timeline.map((item, index) => (
                        <div key={index} className="p-3 rounded-lg border border-base-300">
                            <div className="flex justify-between items-center">
                                <div className="font-bold text-lg text-secondary">{item.stage}</div>
                                <div className="text-sm font-medium">{item.duration}</div>
                            </div>
                            <div className="text-sm text-base-content/70 mb-2">{item.startDate} - {item.endDate}</div>
                            <p className="text-sm">{item.description}</p>
                        </div>
                    ))}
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