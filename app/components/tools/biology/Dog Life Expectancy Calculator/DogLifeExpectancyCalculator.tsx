"use client";

import { useState, useMemo } from 'react';
import { differenceInDays } from 'date-fns';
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

// Data sourced from AKC and various veterinary studies.
const BREED_DATA = [
  { id: 'affenpinscher', name: 'Affenpinscher', min: 12, max: 15 },
  { id: 'afghan_hound', name: 'Afghan Hound', min: 12, max: 18 },
  { id: 'airedale_terrier', name: 'Airedale Terrier', min: 11, max: 14 },
  { id: 'akita', name: 'Akita', min: 10, max: 13 },
  { id: 'alaskan_malamute', name: 'Alaskan Malamute', min: 10, max: 14 },
  { id: 'australian_shepherd', name: 'Australian Shepherd', min: 12, max: 15 },
  { id: 'basset_hound', name: 'Basset Hound', min: 12, max: 13 },
  { id: 'beagle', name: 'Beagle', min: 10, max: 15 },
  { id: 'bernese_mountain_dog', name: 'Bernese Mountain Dog', min: 7, max: 10 },
  { id: 'bichon_frise', name: 'Bichon Frise', min: 14, max: 15 },
  { id: 'border_collie', name: 'Border Collie', min: 12, max: 15 },
  { id: 'border_terrier', name: 'Border Terrier', min: 12, max: 15 },
  { id: 'boston_terrier', name: 'Boston Terrier', min: 11, max: 13 },
  { id: 'boxer', name: 'Boxer', min: 10, max: 12 },
  { id: 'bulldog', name: 'Bulldog', min: 8, max: 10 },
  { id: 'cavalier_king_charles', name: 'Cavalier King Charles Spaniel', min: 12, max: 15 },
  { id: 'chihuahua', name: 'Chihuahua', min: 14, max: 16 },
  { id: 'cocker_spaniel', name: 'Cocker Spaniel', min: 10, max: 14 },
  { id: 'dachshund', name: 'Dachshund', min: 12, max: 16 },
  { id: 'dalmatian', name: 'Dalmatian', min: 11, max: 13 },
  { id: 'doberman', name: 'Doberman Pinscher', min: 10, max: 12 },
  { id: 'english_springer_spaniel', name: 'English Springer Spaniel', min: 12, max: 14 },
  { id: 'french_bulldog', name: 'French Bulldog', min: 10, max: 12 },
  { id: 'german_shepherd', name: 'German Shepherd', min: 9, max: 13 },
  { id: 'golden_retriever', name: 'Golden Retriever', min: 10, max: 12 },
  { id: 'great_dane', name: 'Great Dane', min: 7, max: 10 },
  { id: 'havanese', name: 'Havanese', min: 14, max: 16 },
  { id: 'irish_setter', name: 'Irish Setter', min: 12, max: 15 },
  { id: 'jack_russell_terrier', name: 'Jack Russell Terrier', min: 13, max: 16 },
  { id: 'labrador_retriever', name: 'Labrador Retriever', min: 11, max: 13 },
  { id: 'maltese', name: 'Maltese', min: 12, max: 15 },
  { id: 'miniature_schnauzer', name: 'Miniature Schnauzer', min: 12, max: 15 },
  { id: 'newfoundland', name: 'Newfoundland', min: 9, max: 10 },
  { id: 'pembroke_welsh_corgi', name: 'Pembroke Welsh Corgi', min: 12, max: 13 },
  { id: 'pomeranian', name: 'Pomeranian', min: 12, max: 16 },
  { id: 'poodle', name: 'Poodle (Miniature)', min: 10, max: 18 },
  { id: 'poodle_standard', name: 'Poodle (Standard)', min: 10, max: 18 },
  { id: 'pug', name: 'Pug', min: 13, max: 15 },
  { id: 'rottweiler', name: 'Rottweiler', min: 9, max: 10 },
  { id: 'shetland_sheepdog', name: 'Shetland Sheepdog', min: 12, max: 14 },
  { id: 'shih_tzu', name: 'Shih Tzu', min: 10, max: 18 },
  { id: 'siberian_husky', name: 'Siberian Husky', min: 12, max: 14 },
  { id: 'west_highland_white_terrier', name: 'West Highland White Terrier', min: 13, max: 15 },
  { id: 'yorkshire_terrier', name: 'Yorkshire Terrier', min: 11, max: 15 },
].sort((a, b) => a.name.localeCompare(b.name));


/**
 * A responsive and user-friendly calculator to estimate a dog's life expectancy.
 * It uses breed-specific data and a modern formula to calculate the dog's equivalent "human age".
 * The UI is built with DaisyUI and features Recharts for clear data visualization.
 */
export default function DogLifeExpectancyCalculator() {
  // --- State Management ---
  const [breed, setBreed] = useState('labrador_retriever');
  const [birthDate, setBirthDate] = useState('2022-01-01');

  const [results, setResults] = useState({
    lifeExpectancyRange: '',
    humanAge: '', // changed from 0 to '' (string)
    currentAgeYears: 0,
    avgLife: 0
  });
  const [error, setError] = useState('');

  // --- UI State ---
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateLifeExpectancy = () => {
    const startDate = new Date(birthDate);
    if (isNaN(startDate.getTime()) || startDate > new Date()) {
      setError('Please select a valid past birth date.');
      setIsCalculated(false);
      return;
    }

    // 1. Calculate current age in fractional years
    const ageInDays = differenceInDays(new Date(), startDate);
    const currentAge = ageInDays / 365.25;

    // 2. Get breed data
    const selectedBreedData = BREED_DATA.find(b => b.id === breed);
    if (!selectedBreedData) {
      setError('Please select a breed.');
      setIsCalculated(false);
      return;
    }
    const { min, max } = selectedBreedData;
    const avgLife = (min + max) / 2;
    
    // 3. Calculate human age using the modern epigenetic clock formula
    // Formula: Human Age = 16 * ln(Dog Age) + 31 [1, 5, 8]
    let humanAgeDisplay = 'N/A (under 1 year)';
    if (currentAge >= 1) {
        humanAgeDisplay = Math.round(16 * Math.log(currentAge) + 31).toString();
    }

    setResults({
      lifeExpectancyRange: `${min}–${max} years`,
      humanAge: humanAgeDisplay, // now always string
      currentAgeYears: parseFloat(currentAge.toFixed(1)),
      avgLife: avgLife
    });
    setError('');
    setIsCalculated(true);
  };
  
  // --- Data for Chart (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    
    const remainingYears = Math.max(0, results.avgLife - results.currentAgeYears);
    
    return [
      { name: 'Average Lifespan', 'Years Lived': results.currentAgeYears, 'Years Remaining': parseFloat(remainingYears.toFixed(1)) }
    ];

  }, [isCalculated, results]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setBreed('labrador_retriever');
    setBirthDate('2022-01-01');
    setResults({ lifeExpectancyRange: '', humanAge: '', currentAgeYears: 0, avgLife: 0 });
    setError('');
    setIsCalculated(false);
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/f">
          <div className="card-body space-y-4">
            <h2 className="card-title">Dog's Information</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Dog's Breed</span></label>
              <select value={breed} onChange={(e) => setBreed(e.target.value)} className="select select-bordered w-full">
                {BREED_DATA.map(b => (
                  <option key={b.id} value={b.id}>{b.name}</option>
                ))}
              </select>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Dog's Birth Date</span></label>
              <input type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} className="input input-bordered w-full" />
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
                        <p>This calculator estimates your dog's lifespan and equivalent human age based on their breed. Factors like size and genetics play a significant role, with smaller dogs generally living longer than larger dogs. [6, 11]</p>
                        <p>It also calculates a more accurate "human age" using a formula developed by researchers at the University of California San Diego, which is based on changes to DNA over time (epigenetic clocks). [1, 5, 8]</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Human Age = 16 * ln(Dog Age) + 31</p>
                        <p>This provides a better comparison than the old "1 dog year = 7 human years" rule. [1, 8] Remember, this is an estimate; diet, healthcare, and lifestyle are also crucial factors. [13]</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Chart */}
        <div className="flex-1 space-y-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateLifeExpectancy} className="btn btn-primary w-full btn-lg">
                 Calculate Life Expectancy
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter your dog's details to see their estimated lifespan.</p>}
            </div>
          </div>

          {isCalculated && (
            <>
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Life Expectancy Estimate</h3>
                  <div className="space-y-3 mt-2">
                    <div className="flex justify-between items-center text-lg">
                      <span className="text-base-content/70">Breed's Average Lifespan:</span>
                      <span className="font-bold text-primary">{results.lifeExpectancyRange}</span>
                    </div>
                    <div className="divider my-0"></div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Current Age:</span>
                      <span className="font-semibold">{results.currentAgeYears} years</span>
                    </div>
                     <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Equivalent Human Age:</span>
                      <span className="font-semibold">{results.humanAge} years</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Lifespan Visualization</h3>
                  <div className="h-48 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart layout="vertical" data={chartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" unit=" years" domain={[0, (dataMax: number) => Math.ceil(dataMax * 1.1)]} />
                        <YAxis type="category" dataKey="name" hide />
                        <Tooltip formatter={(value, name) => [`${value} years`, name]} />
                        <Legend />
                        <Bar dataKey="Years Lived" stackId="a" fill="#8884d8" />
                        <Bar dataKey="Years Remaining" stackId="a" fill="#82ca9d" />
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