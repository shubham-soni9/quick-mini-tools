"use client";

import { useState, useMemo } from 'react';
import { addDays, format, differenceInDays } from 'date-fns';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';

// --- Type Definitions ---
interface TimelinePoint {
  name: string;
  day: number;
  event: string;
}

interface TimelineDataPoint extends TimelinePoint {
  status: 'Completed' | 'Upcoming';
}

interface CalculationResults {
  estimatedFoalingDate: string | null;
  foalingDateRange: string[];
  pregnancyTimeline: TimelinePoint[];
  currentDay: number;
}

/**
 * A responsive and user-friendly mare gestation calculator.
 * It estimates a horse's foaling date and provides a timeline of key pregnancy milestones based on the last breeding date.
 * The interface is built with DaisyUI and includes a visual timeline chart created with Recharts.
 */
export default function MareGestationCalculator() {
  // --- State Management ---
  const [breedingDate, setBreedingDate] = useState(new Date().toISOString().split('T')[0]);
  const [results, setResults] = useState<CalculationResults>({
    estimatedFoalingDate: null,
    foalingDateRange: [],
    pregnancyTimeline: [],
    currentDay: 0,
  });
  const [error, setError] = useState('');

  // --- UI State ---
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // --- Constants ---
  const AVERAGE_GESTATION_DAYS = 340; // A commonly used average [2, 4]
  const MIN_GESTATION_DAYS = 320;     // Lower end of the normal range [1, 2]
  const MAX_GESTATION_DAYS = 365;     // Upper end of the normal range [1, 2]

  // --- Calculation Logic ---
  const calculateFoalingDate = () => {
    const startDate = new Date(breedingDate);
    if (isNaN(startDate.getTime())) {
      setError('Please select a valid breeding date.');
      setIsCalculated(false);
      return;
    }

    const foalingDate = addDays(startDate, AVERAGE_GESTATION_DAYS);
    const minFoalingDate = addDays(startDate, MIN_GESTATION_DAYS);
    const maxFoalingDate = addDays(startDate, MAX_GESTATION_DAYS);
    const today = new Date();
    const currentDayOfGestation = differenceInDays(today, startDate);

    // Key milestones during a mare's pregnancy. [2, 13]
    const timeline: TimelinePoint[] = [
      { name: 'Ultrasound #1', day: 14, event: 'Confirm pregnancy & check for twins.' },
      { name: 'Heartbeat Scan', day: 25, event: 'Heartbeat is detectable via ultrasound.' },
      { name: 'Fetal Sexing', day: 60, event: 'Fetal sex can be determined.' },
      { name: 'Vaccination #1', day: 150, event: 'Administer first EHV-1 vaccination.' },
      { name: 'Vaccination #2', day: 210, event: 'Administer second EHV-1 vaccination.' },
      { name: 'Third Trimester', day: 226, event: 'Rapid fetal growth begins.' },
      { name: 'Vaccination #3', day: 270, event: 'Administer third EHV-1 vaccination.' },
      { name: 'Pre-Foaling Prep', day: 300, event: 'Increase nutrition, pre-foaling shots.' },
      { name: 'Udder Development', day: 310, event: 'Mammary glands start to develop.' },
      { name: 'Foaling Watch', day: 320, event: 'Begin close monitoring for signs of labor.' },
      { name: 'Due Date', day: 340, event: 'Average due date. Foaling is imminent.' },
    ];

    setResults({
      estimatedFoalingDate: format(foalingDate, 'MMMM do, yyyy'),
      foalingDateRange: [format(minFoalingDate, 'MMMM do'), format(maxFoalingDate, 'MMMM do, yyyy')],
      pregnancyTimeline: timeline,
      currentDay: currentDayOfGestation > 0 ? currentDayOfGestation : 0,
    });
    setError('');
    setIsCalculated(true);
  };
  
  // --- Data for Chart ---
  const timelineData = useMemo((): TimelineDataPoint[] => {
    if (!isCalculated) return [];
    
    return results.pregnancyTimeline.map(point => ({
        ...point,
        status: results.currentDay >= point.day ? 'Completed' : 'Upcoming',
    }));

  }, [isCalculated, results]);


  // --- UI Helper Functions ---
  const clearAll = () => {
    setBreedingDate(new Date().toISOString().split('T')[0]);
    setResults({ estimatedFoalingDate: null, foalingDateRange: [], pregnancyTimeline: [], currentDay: 0 });
    setError('');
    setIsCalculated(false);
  };
  
  const getProgressPercentage = () => {
      if(!isCalculated || results.currentDay < 0) return 0;
      if(results.currentDay > AVERAGE_GESTATION_DAYS) return 100;
      return (results.currentDay / AVERAGE_GESTATION_DAYS) * 100;
  }

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Gestation Details</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Last Breeding Date</span></label>
              <input type="date" value={breedingDate} onChange={(e) => setBreedingDate(e.target.value)} className="input input-bordered w-full" />
               <label className="label">
                <span className="label-text-alt">Use the date of the last successful breeding.</span>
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
                        <p>This calculator estimates a mare's foaling date. The average gestation period for a horse is approximately 340 days, or 11 months. [2, 4, 6]</p>
                        <p>However, the normal range can vary significantly, typically falling between 320 and 365 days. [1, 2, 8] Factors like the mare's breed, age, and the time of year can influence the exact length of the pregnancy. [6, 9]</p>
                        <p>This tool should be used for estimation purposes. Always consult a veterinarian for accurate pregnancy diagnosis and professional advice on caring for your mare. [10]</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Timeline */}
        <div className="flex-1 space-y-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateFoalingDate} className="btn btn-primary w-full btn-lg">
                 Calculate Foaling Date
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter the breeding date to see the estimated foaling date.</p>}
            </div>
          </div>

          {isCalculated && (
            <>
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body text-center">
                  <h3 className="text-base text-base-content/70">Estimated Foaling Date</h3>
                  <p className="text-4xl font-bold text-primary my-2">{results.estimatedFoalingDate}</p>
                   <div className="flex justify-center items-center text-sm">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                     <span>Expected Range: {results.foalingDateRange[0]} - {results.foalingDateRange[1]}</span>
                  </div>
                </div>
              </div>

              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Pregnancy Progress</h3>
                   <div className="flex items-center gap-4">
                        <progress className="progress progress-primary w-full" value={getProgressPercentage()} max="100"></progress>
                        <span className="font-bold">{getProgressPercentage().toFixed(0)}%</span>
                   </div>
                   <p className="text-sm text-center mt-1">Day <span className="font-semibold">{results.currentDay}</span> of {AVERAGE_GESTATION_DAYS}</p>
                   
                   <div className="mt-6 h-96">
                       <h4 className="font-semibold text-center mb-4">Key Milestones</h4>
                       <ResponsiveContainer width="100%" height="100%">
                           <BarChart layout="vertical" data={timelineData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                               <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                               <XAxis type="number" domain={[0, AVERAGE_GESTATION_DAYS]} hide />
                               <YAxis type="category" dataKey="event" width={180} tick={{ fontSize: 12, fill: 'currentColor' }} interval={0} />
                               <Tooltip 
                                 contentStyle={{backgroundColor: 'hsl(var(--b1))', border: '1px solid hsl(var(--b3))'}}
                                 labelStyle={{color: 'hsl(var(--bc))'}}
                                 formatter={(value, name, props) => [`Day ${props.payload.day}`, props.payload.status]} 
                                />
                               <Bar dataKey="day" name="Milestone Day">
                                   {
                                       timelineData.map((entry, index) => (
                                           <Cell key={`cell-${index}`} fill={entry.status === 'Completed' ? 'hsl(var(--p))' : 'hsl(var(--b3))'} />
                                       ))
                                   }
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