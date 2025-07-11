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

/**
 * A responsive and user-friendly dog pregnancy calculator.
 * It estimates the due date and provides a timeline of key pregnancy milestones based on the mating date.
 * The interface is built with DaisyUI and includes a visual timeline.
 */
export default function DogPregnancyCalculator() {
  // --- State Management ---
  const [matingDate, setMatingDate] = useState(new Date().toISOString().split('T')[0]);
  
  interface PregnancyResult {
    estimatedDueDate: string | null;
    dueDateRange: string[];
    pregnancyTimeline: Array<{
      name: string;
      day: number;
      event: string;
    }>;
    currentDay: number;
  }
  
  const [results, setResults] = useState<PregnancyResult>({
    estimatedDueDate: null,
    dueDateRange: [],
    pregnancyTimeline: [],
    currentDay: 0,
  });
  const [error, setError] = useState('');

  // --- UI State ---
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // --- Constants ---
  const AVERAGE_GESTATION_DAYS = 63;
  const MIN_GESTATION_DAYS = 58;
  const MAX_GESTATION_DAYS = 68;

  // --- Calculation Logic ---
  const calculateDueDate = () => {
    const startDate = new Date(matingDate);
    if (isNaN(startDate.getTime())) {
      setError('Please select a valid mating date.');
      setIsCalculated(false);
      return;
    }

    const dueDate = addDays(startDate, AVERAGE_GESTATION_DAYS);
    const minDueDate = addDays(startDate, MIN_GESTATION_DAYS);
    const maxDueDate = addDays(startDate, MAX_GESTATION_DAYS);
    const today = new Date();
    const currentDayOfGestation = differenceInDays(today, startDate);


    const timeline = [
      { name: 'Mating', day: 0, event: 'Fertilization window begins.' },
      { name: 'Ultrasound', day: 25, event: 'Pregnancy can be confirmed by ultrasound.' },
      { name: 'Palpation', day: 28, event: 'Vet may be able to feel puppies.' },
      { name: 'Appetite Change', day: 35, event: 'Appetite may increase; morning sickness possible.' },
      { name: 'X-Ray', day: 45, event: 'Best time for an X-ray to count puppies.' },
      { name: 'Nesting', day: 60, event: 'Nesting behavior may begin.' },
      { name: 'Labor', day: 62, event: 'Watch for signs of labor (temperature drop, restlessness).' },
      { name: 'Due Date', day: 63, event: 'Average due date. Pups are on their way!' },
    ];

    setResults({
      estimatedDueDate: format(dueDate, 'MMMM do, yyyy'),
      dueDateRange: [format(minDueDate, 'MMMM do'), format(maxDueDate, 'MMMM do, yyyy')],
      pregnancyTimeline: timeline,
      currentDay: currentDayOfGestation > 0 ? currentDayOfGestation : 0,
    });
    setError('');
    setIsCalculated(true);
  };
  
  // --- Data for Chart ---
  const timelineData = useMemo(() => {
    if (!isCalculated) return [];
    
    const filledTimeline = results.pregnancyTimeline.map(point => {
        const isCompleted = results.currentDay >= point.day;
        return {
            ...point,
            status: isCompleted ? 'Completed' : 'Upcoming',
            displayDay: `Day ${point.day}`
        };
    });

    return filledTimeline;

  }, [isCalculated, results]);


  // --- UI Helper Functions ---
  const clearAll = () => {
    setMatingDate(new Date().toISOString().split('T')[0]);
    setResults({ 
      estimatedDueDate: null, 
      dueDateRange: [], 
      pregnancyTimeline: [], 
      currentDay: 0 
    });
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
            <h2 className="card-title">Pregnancy Details</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Date of First Mating</span></label>
              <input type="date" value={matingDate} onChange={(e) => setMatingDate(e.target.value)} className="input input-bordered w-full" />
               <label className="label">
                <span className="label-text-alt">Use the first day of mating for the most accurate result.</span>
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
                        <p>This calculator estimates your dog's due date based on the date of mating. The average gestation period for a dog is about 63 days (9 weeks). [10, 14, 15]</p>
                        <p>However, this can vary, with a normal range between 58 and 68 days. [2, 3, 5] This variation is because sperm can live for several days inside the female, and the exact moment of ovulation can be hard to pinpoint. [13, 19]</p>
                        <p>Use this calculator as an estimation and always consult with a veterinarian for professional advice and to confirm the pregnancy through methods like ultrasound or hormone tests. [1, 10, 17]</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Timeline */}
        <div className="flex-1 space-y-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateDueDate} className="btn btn-primary w-full btn-lg">
                 Calculate Due Date
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter the mating date to see the estimated due date.</p>}
            </div>
          </div>

          {isCalculated && (
            <>
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body text-center">
                  <h3 className="text-base text-base-content/70">Estimated Due Date</h3>
                  <p className="text-4xl font-bold text-primary my-2">{results.estimatedDueDate}</p>
                   <div className="flex justify-center items-center text-sm">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                     <span>Expected Range: {results.dueDateRange[0]} - {results.dueDateRange[1]}</span>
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
                   
                   <div className="mt-6 h-64">
                       <h4 className="font-semibold text-center mb-4">Key Milestones</h4>
                       <ResponsiveContainer width="100%" height="100%">
                           <BarChart layout="vertical" data={timelineData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                               <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                               <XAxis type="number" domain={[0, AVERAGE_GESTATION_DAYS]} hide />
                               <YAxis type="category" dataKey="event" width={150} tick={{ fontSize: 12, fill: 'currentColor' }} interval={0} />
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