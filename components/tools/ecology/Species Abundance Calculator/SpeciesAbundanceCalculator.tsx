"use client";

import { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
  Label
} from 'recharts';

export default function SpeciesAbundanceCalculator() {
  // --- State Management ---
  // Inputs
  const [speciesData, setSpeciesData] = useState<string>(`Oak 25
Maple 18
Pine 12
Birch 9
Spruce 6
Willow 4
Cedar 3`);

  // Outputs
  const [results, setResults] = useState<{
    totalIndividuals: number;
    uniqueSpecies: number;
    speciesAbundances: { name: string; count: number; relativeAbundance: number }[];
    dominantSpecies?: { name: string; count: number; relativeAbundance: number };
  } | null>(null);
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'abundance' | 'relative'>('abundance');
  const [showAbout, setShowAbout] = useState(true);
  const [abundanceChartData, setAbundanceChartData] = useState<Array<{name: string, count: number}>>([]);
  const [relativeAbundanceChartData, setRelativeAbundanceChartData] = useState<Array<{name: string, relativeAbundance: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  // --- Calculation Logic ---
  const calculateSpeciesAbundance = async () => {
    setError('');
    setIsCalculated(false);
    setResults(null);
    setAbundanceChartData([]);
    setRelativeAbundanceChartData([]);

    if (!speciesData.trim()) {
      setError('Please enter species abundance data.');
      return;
    }

    const lines = speciesData.split(/\n/).map(line => line.trim()).filter(line => line !== '');
    const abundanceMap = new Map<string, number>();

    for (const line of lines) {
      const parts = line.split(/\s*,\s*|\s+/); // Split by comma or space
      let name: string;
      let count: number;

      if (parts.length === 2) {
        name = parts[0];
        count = parseFloat(parts[1]);
      } else if (parts.length === 1) {
        count = parseFloat(parts[0]);
        name = `Species ${abundanceMap.size + 1}`; // Assign generic name if only count is provided
      } else {
        setError('Invalid data format. Please enter species name and abundance (e.g., "Oak 10" or "Oak,10").');
        return;
      }

      if (isNaN(count) || count < 0) {
        setError('Invalid abundance data. Please enter a valid non-negative number for each species.');
        return;
      }
      abundanceMap.set(name, (abundanceMap.get(name) || 0) + count);
    }

    if (abundanceMap.size === 0) {
      setError('No valid species data entered.');
      return;
    }

    const totalIndividuals = Array.from(abundanceMap.values()).reduce((sum, c) => sum + c, 0);
    if (totalIndividuals === 0) {
      setError('Total number of individuals cannot be zero.');
      return;
    }

    const speciesAbundances = Array.from(abundanceMap.entries()).map(([name, count]) => ({
      name,
      count,
      relativeAbundance: (count / totalIndividuals) * 100,
    })).sort((a, b) => b.count - a.count);

    const dominantSpecies = speciesAbundances.length > 0 ? speciesAbundances[0] : undefined;

    setResults({
      totalIndividuals,
      uniqueSpecies: abundanceMap.size,
      speciesAbundances,
      dominantSpecies,
    });
    setIsCalculated(true);
    setIsChartLoading(true);

    setTimeout(() => {
      // Generate abundance chart data
      const abundanceData = speciesAbundances.map(s => ({ name: s.name, count: s.count }));
      setAbundanceChartData(abundanceData);

      // Generate relative abundance chart data
      const relativeData = speciesAbundances.map(s => ({ name: s.name, relativeAbundance: s.relativeAbundance }));
      setRelativeAbundanceChartData(relativeData);
      
      setIsChartLoading(false);
    }, 0);
  };

  // --- UI Helper Functions ---
  const clearAll = () => {
    setSpeciesData('');
    setResults(null);
    setIsCalculated(false);
    setError('');
    setAbundanceChartData([]);
    setRelativeAbundanceChartData([]);
    setIsChartLoading(false);
  };
  
  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Species Abundance Data Input</h2>
            
            {/* Species Data Input */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Enter Species Name and Abundance</span></label>
              <textarea 
                className="textarea textarea-bordered h-48 w-full"
                placeholder="Enter species name and its count per line (e.g.,\nOak 10\nMaple 5\nPine 8\n\nOr just counts:\n10\n5\n8)"
                value={speciesData}
                onChange={(e) => setSpeciesData(e.target.value)}
              ></textarea>
              <label className="label">
                <span className="label-text-alt">Each line: SpeciesName Count (e.g., \"Oak 10\") or just Count (e.g., \"10\")</span>
              </label>
            </div>
            
            {/* Action Buttons */}
            <div className="flex justify-end">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Clear All
                </button>
            </div>

            {/* About Section */}
            <div className="py-2">
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start px-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    About this tool
                </button>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>Species abundance refers to the number of individuals per species in a given area. It is a crucial metric in ecology for understanding the distribution and population sizes of different species within a community.</p>
                        <p>This calculator helps you analyze species abundance patterns, providing insights into the relative commonness or rarity of species in your dataset. It calculates total individuals, unique species, and the relative abundance of each species.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Relative Abundance = (Count of Species / Total Individuals) * 100</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Charts */}
        <div className="flex-1 space-y-4 lg:pl-4">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateSpeciesAbundance} className="btn btn-primary w-full btn-lg">
                 Calculate Species Abundance
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter species data to calculate abundance</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && results && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Species Abundance Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Individuals:</span>
                    <span className="font-bold text-primary">{results.totalIndividuals}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Unique Species:</span>
                    <span className="font-bold text-accent">{results.uniqueSpecies}</span>
                  </div>
                  {results.dominantSpecies && (
                    <div className="flex justify-between items-center text-lg">
                      <span className="text-base-content/70">Dominant Species:</span>
                      <span className="font-bold text-info">{results.dominantSpecies.name} ({results.dominantSpecies.relativeAbundance.toFixed(2)}%)</span>
                    </div>
                  )}
                  <div className="divider my-0"></div>
                  <h4 className="text-base font-semibold mt-4">Species Abundance List:</h4>
                  <div className="overflow-x-auto">
                    <table className="table w-full table-zebra">
                      <thead>
                        <tr>
                          <th>Species</th>
                          <th>Count</th>
                          <th>Relative Abundance (%)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {results.speciesAbundances.map((s, index) => (
                          <tr key={index}>
                            <td>{s.name}</td>
                            <td>{s.count}</td>
                            <td>{s.relativeAbundance.toFixed(2)}%</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {isCalculated && results && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                 <div className="tabs tabs-boxed">
                    <a className={`tab ${activeChart === 'abundance' ? 'tab-active' : ''}`} onClick={() => setActiveChart('abundance')}>Absolute Abundance</a> 
                    <a className={`tab ${activeChart === 'relative' ? 'tab-active' : ''}`} onClick={() => setActiveChart('relative')}>Relative Abundance</a>
                  </div>
                
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : activeChart === 'abundance' && abundanceChartData.length > 0 ? (
                     <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={abundanceChartData} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                           <CartesianGrid strokeDasharray="3 3" />
                           <XAxis type="number" allowDecimals={false}/>
                           <YAxis type="category" dataKey="name" width={100} />
                           <Tooltip formatter={(value) => `${Number(value).toFixed(0)} individuals`} />
                           <Legend />
                           <Bar dataKey="count" name="Individuals" barSize={40} fill="#3B82F6" /> {/* Blue */}
                        </BarChart>
                     </ResponsiveContainer>
                  ) : activeChart === 'relative' && relativeAbundanceChartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={relativeAbundanceChartData} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" domain={[0, 100]}/>
                        <YAxis type="category" dataKey="name" width={100} />
                        <Tooltip formatter={(value) => `${Number(value).toFixed(2)}%`} />
                        <Legend />
                        <Bar dataKey="relativeAbundance" name="Relative Abundance" barSize={40} fill="#10B981" /> {/* Green */}
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex items-center justify-center h-full text-base-content/60">
                      Click calculate to generate chart
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}