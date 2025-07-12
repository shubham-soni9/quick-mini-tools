"use client";

import { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

const speciesData = {
  budgerigar: { name: 'Budgerigar', lifespan: 8 },
  cockatiel: { name: 'Cockatiel', lifespan: 20 },
  african_grey: { name: 'African Grey Parrot', lifespan: 50 },
  macaw: { name: 'Macaw', lifespan: 60 },
};

type SpeciesKey = keyof typeof speciesData;

// Main Component for the Bird Age Calculator
export default function BirdAgeCalculator() {
  // --- State Management ---
  const [birdAge, setBirdAge] = useState<number>(5);
  const [species, setSpecies] = useState<SpeciesKey>('cockatiel');

  const [results, setResults] = useState({ humanEquivalent: 0 });
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateAge = () => {
    if (birdAge <= 0) {
      setIsCalculated(false);
      return;
    }
    const birdLifespan = speciesData[species].lifespan;
    const humanLifespan = 80; // Assumed average human lifespan for comparison

    // Non-linear conversion: first bird year is rapid maturation.
    const firstYearHumanEquivalent = 18; 
    
    let humanEquivalent;
    if (birdAge <= 1) {
      humanEquivalent = birdAge * firstYearHumanEquivalent;
    } else {
      const remainingBirdLife = birdLifespan - 1;
      const remainingHumanLife = humanLifespan - firstYearHumanEquivalent;
      const yearsAfterFirst = birdAge - 1;
      humanEquivalent = firstYearHumanEquivalent + (yearsAfterFirst / remainingBirdLife) * remainingHumanLife;
    }

    setResults({ humanEquivalent: Math.min(humanEquivalent, humanLifespan) }); // Cap at human lifespan
    setIsCalculated(true);
  };
  
  // --- UI Helper Functions ---
  const clearAll = () => {
    setBirdAge(5);
    setSpecies('cockatiel');
    setResults({ humanEquivalent: 0 });
    setIsCalculated(false);
  };
  
  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: speciesData[species].name, age: parseFloat(birdAge.toFixed(2)) },
      { name: 'Human Equivalent', age: parseFloat(results.humanEquivalent.toFixed(2)) }
    ];
  }, [isCalculated, results.humanEquivalent, birdAge, species]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Bird's Details</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Bird Species</span></label>
              <select value={species} onChange={(e) => setSpecies(e.target.value as SpeciesKey)} className="select select-bordered w-full">
                {Object.entries(speciesData).map(([key, {name}]) => (
                  <option key={key} value={key}>{name}</option>
                ))}
              </select>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Current Age (in years)</span></label>
              <input type="number" value={birdAge} onChange={(e) => setBirdAge(Number(e.target.value))} className="input input-bordered w-full" />
            </div>

            <div className="flex justify-end">
              <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                Clear All
              </button>
            </div>
            
            <div className="divider my-0 py-0"></div>
            {/* About Section */}
            <div className="form-control">
              <div className="py-1"></div>
              <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start -ml-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                About this tool
              </button>
              <div className="py-1"></div>
              {showAbout && (
                <div className="text-sm text-base-content/70 p-2 space-y-2">
                  <p>This calculator provides a fun approximation of a bird's age in human years. It uses a non-linear scale to account for birds' rapid maturation.</p>
                  <p className="font-bold">This is for entertainment only. A bird's real biological age is complex and depends on species, diet, genetics, and care.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Charts */}
        <div className="flex-1 space-y-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateAge} className="btn btn-primary w-full btn-lg">Calculate Human Age</button>
              {!isCalculated && <p className="text-sm text-base-content/60 text-center mt-2">Enter your bird's details and click Calculate</p>}
            </div>
          </div>

          {isCalculated && (
            <>
              <div className="card bg-base-100">
                <div className="card-body">
                  <h3 className="card-title text-base">Age Comparison</h3>
                  <div className="flex justify-between items-center text-lg mt-2">
                    <span className="text-base-content/70">Equivalent Human Age:</span>
                    <span className="font-bold text-primary">~ {results.humanEquivalent.toFixed(0)} years old</span>
                  </div>
                </div>
              </div>
              
              <div className="card bg-base-100">
                <div className="card-body">
                   <h3 className="card-title text-base mb-4">Age in Years</h3>
                   <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip formatter={(value) => `${value} years`} />
                        <Bar dataKey="age" name="Age">
                           {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={index === 0 ? '#8884d8' : '#82ca9d'} />
                          ))}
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