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

const BREED_GESTATION_PERIODS: { [key: string]: number } = {
    'Angus': 283,
    'Hereford': 288,
    'Holstein': 280,
    'Jersey': 279,
    'Charolais': 286,
    'Simmental': 287,
    'Limousin': 289,
    'Brown Swiss': 288,
    'Ayrshire': 282,
    'Guernsey': 286,
    'Brangus': 290,
    'Gelbvieh': 287,
    'Brahman': 291,
    'Average': 283,
};

// --- Main Component ---

export default function CowGestationCalculator() {
  // --- State Management ---
  const [breedingDate, setBreedingDate] = useState(new Date().toISOString().split('T')[0]);
  const [cowBreed, setCowBreed] = useState<string>('Average');

  const [results, setResults] = useState({
    estimatedCalvingDate: '',
    calvingWindowStart: '',
    calvingWindowEnd: '',
    daysRemaining: 0
  });

  const [isCalculated, setIsCalculated] = useState(false);
  const [activeTab, setActiveTab] = useState<'details' | 'comparison'>('details');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateGestation = () => {
    const gestationDays = BREED_GESTATION_PERIODS[cowBreed];
    const startDate = new Date(breedingDate + 'T00:00:00'); // Avoid timezone issues

    // Calculate Estimated Date
    const estimatedDate = new Date(startDate);
    estimatedDate.setDate(startDate.getDate() + gestationDays);

    // Calculate Calving Window (e.g., +/- 5 days)
    const windowStart = new Date(estimatedDate);
    windowStart.setDate(estimatedDate.getDate() - 5);

    const windowEnd = new Date(estimatedDate);
    windowEnd.setDate(estimatedDate.getDate() + 5);
    
    // Calculate Days Remaining
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Normalize today's date
    const timeDiff = estimatedDate.getTime() - today.getTime();
    const daysRemaining = Math.max(0, Math.ceil(timeDiff / (1000 * 3600 * 24)));

    const formatDate = (date: Date) => date.toLocaleDateString('en-US', {
        year: 'numeric', month: 'long', day: 'numeric'
    });

    setResults({
      estimatedCalvingDate: formatDate(estimatedDate),
      calvingWindowStart: formatDate(windowStart),
      calvingWindowEnd: formatDate(windowEnd),
      daysRemaining: daysRemaining
    });
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const comparisonData = useMemo(() => {
    return Object.entries(BREED_GESTATION_PERIODS)
      .map(([name, days]) => ({ name, days }))
      .sort((a,b) => a.days - b.days);
  }, []);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setBreedingDate(new Date().toISOString().split('T')[0]);
    setCowBreed('Average');
    setIsCalculated(false);
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Breeding Information</h2>
            
            {/* Breeding Date */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Breeding Date / AI Date</span></label>
              <input type="date" value={breedingDate} onChange={(e) => setBreedingDate(e.target.value)} className="input input-bordered w-full" />
            </div>

            {/* Cow Breed */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Cow Breed</span></label>
              <select value={cowBreed} onChange={(e) => setCowBreed(e.target.value)} className="select select-bordered w-full">
                {Object.keys(BREED_GESTATION_PERIODS).map(breed => (
                  <option key={breed} value={breed}>{breed}</option>
                ))}
              </select>
               <label className="label">
                <span className="label-text-alt">Gestation period varies by breed.</span>
              </label>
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
                        <p>This calculator estimates the calving date for a cow based on the breeding date and the specific breed's average gestation period. The average gestation for most cattle is around 283 days, but this can vary. [1, 5]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Gestation Period:</strong> The length of pregnancy, which differs between breeds like Holstein (280 days), Angus (283 days), and Brahman (291 days). [3]</li>
                            <li><strong>Calving Window:</strong> The estimated date is an average. Calving can often occur a few days before or after this date.</li>
                        </ul>
                        <p>Always use this calculator as a guide and observe the cow for signs of calving as the date approaches.</p>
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
                 Calculate Calving Date
              </button>
              {!isCalculated && <p className="text-sm text-base-content/60 text-center mt-2">Enter breeding info and click Calculate</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calving Estimation</h3>
                <div className="text-center my-4">
                    <div className="text-5xl font-bold text-secondary">{results.daysRemaining}</div>
                    <div className="text-lg text-base-content/70">Days Until Estimated Calving</div>
                </div>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Estimated Due Date:</span>
                    <span className="font-bold text-primary">{results.estimatedCalvingDate}</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Typical Calving Window:</span>
                    <span className="font-semibold">{results.calvingWindowStart} to {results.calvingWindowEnd}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Chart Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                 <div className="tabs tabs-boxed">
                    <a className={`tab tab-sm sm:tab-md ${activeTab === 'comparison' ? 'tab-active' : ''}`} onClick={() => setActiveTab('comparison')}>Breed Gestation Comparison</a> 
                  </div>
                
                <div className="h-72 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={comparisonData} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis type="number" domain={['dataMin - 2', 'dataMax + 2']} />
                            <YAxis type="category" dataKey="name" width={80} />
                            <Tooltip formatter={(value) => `${value} days`}/>
                            <Legend />
                            <Bar dataKey="days" name="Avg. Gestation (days)">
                                {comparisonData.map((entry) => (
                                    <Cell key={`cell-${entry.name}`} fill={entry.name === cowBreed ? '#82ca9d' : '#8884d8'} />
                                ))}
                            </Bar>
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