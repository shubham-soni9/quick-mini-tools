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

export default function SimpsonDiversityCalculator() {
  // --- State Management ---
  // Inputs
  const [speciesData, setSpeciesData] = useState<string>(`Oak 20
Maple 15
Pine 10
Birch 8
Spruce 5
Willow 3`);

  // Outputs
  const [results, setResults] = useState({
    simpsonIndexD: 0, // Simpson's Index (D)
    simpsonIndexInv: 0, // Inverse Simpson Index (1/D)
    simpsonEvenness: 0, // Simpson's Evenness (E)
    speciesCount: 0,
  });
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'diversity' | 'abundance'>('diversity');
  const [showAbout, setShowAbout] = useState(true);
  const [diversityChartData, setDiversityChartData] = useState<Array<{name: string, value: number}>>([]);
  const [abundanceChartData, setAbundanceChartData] = useState<Array<{name: string, count: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  // --- Calculation Logic ---
  const calculateSimpsonDiversity = async () => {
    setError('');
    setIsCalculated(false);
    setDiversityChartData([]);
    setAbundanceChartData([]);

    if (!speciesData.trim()) {
      setError('Please enter species abundance data.');
      return;
    }

    const lines = speciesData.split(/\n/).map(line => line.trim()).filter(line => line !== '');
    const abundances: number[] = [];
    const speciesNames: string[] = [];

    for (const line of lines) {
      const parts = line.split(/\s*,\s*|\s+/); // Split by comma or space
      if (parts.length === 2) {
        const name = parts[0];
        const count = parseFloat(parts[1]);
        if (isNaN(count) || count < 0) {
          setError('Invalid abundance data. Please enter a valid number for each species.');
          return;
        }
        speciesNames.push(name);
        abundances.push(count);
      } else if (parts.length === 1) {
        const count = parseFloat(parts[0]);
        if (isNaN(count) || count < 0) {
          setError('Invalid abundance data. Please enter a valid number for each species.');
          return;
        }
        speciesNames.push(`Species ${abundances.length + 1}`); // Assign generic name if only count is provided
        abundances.push(count);
      } else {
        setError('Invalid data format. Please enter species name and abundance (e.g., "Oak 10" or "Oak,10").');
        return;
      }
    }

    if (abundances.length === 0) {
      setError('No valid species data entered.');
      return;
    }

    const totalIndividuals = abundances.reduce((sum, count) => sum + count, 0);
    if (totalIndividuals === 0) {
      setError('Total number of individuals cannot be zero.');
      return;
    }

    let sum_n_n_minus_1 = 0;
    abundances.forEach(count => {
      sum_n_n_minus_1 += count * (count - 1);
    });

    const simpsonIndexD = sum_n_n_minus_1 / (totalIndividuals * (totalIndividuals - 1));
    const simpsonIndexInv = simpsonIndexD > 0 ? 1 / simpsonIndexD : 0;

    const speciesCount = abundances.length;
    const simpsonEvenness = simpsonIndexInv > 0 && speciesCount > 0 ? simpsonIndexInv / speciesCount : 0;

    setResults({
      simpsonIndexD: parseFloat(simpsonIndexD.toFixed(4)),
      simpsonIndexInv: parseFloat(simpsonIndexInv.toFixed(4)),
      simpsonEvenness: parseFloat(simpsonEvenness.toFixed(4)),
      speciesCount: speciesCount,
    });
    setIsCalculated(true);
    setIsChartLoading(true);

    setTimeout(() => {
      // Generate diversity chart data
      const diversityData = [
        { name: 'Simpson Index (D)', value: parseFloat(simpsonIndexD.toFixed(4)) },
        { name: 'Inverse Simpson Index (1/D)', value: parseFloat(simpsonIndexInv.toFixed(4)) },
        { name: 'Simpson Evenness (E)', value: parseFloat(simpsonEvenness.toFixed(4)) }
      ];
      setDiversityChartData(diversityData);

      // Generate abundance chart data
      const abundanceData = [];
      for (let i = 0; i < lines.length; i++) {
        const parts = lines[i].split(/\s*,\s*|\s+/);
        if (parts.length === 2) {
          abundanceData.push({ name: parts[0], count: parseFloat(parts[1]) });
        } else if (parts.length === 1) {
          abundanceData.push({ name: `Species ${abundanceData.length + 1}`, count: parseFloat(parts[0]) });
        }
      }
      setAbundanceChartData(abundanceData.sort((a, b) => b.count - a.count));
      
      setIsChartLoading(false);
    }, 0);
  };

  // --- UI Helper Functions ---
  const clearAll = () => {
    setSpeciesData('');
    setResults({ simpsonIndexD: 0, simpsonIndexInv: 0, simpsonEvenness: 0, speciesCount: 0 });
    setIsCalculated(false);
    setError('');
    setDiversityChartData([]);
    setAbundanceChartData([]);
    setIsChartLoading(false);
  };
  
  const getDiversityLevel = () => {
      if(results.simpsonIndexInv >= 10) return { text: "Very High Diversity", color: "text-success"};
      if(results.simpsonIndexInv >= 5) return { text: "High Diversity", color: "text-primary"};
      if(results.simpsonIndexInv >= 2) return { text: "Moderate Diversity", color: "text-info"};
      if(results.simpsonIndexInv > 1) return { text: "Low Diversity", color: "text-warning"};
      return {text: "No Diversity", color: "text-base-content"}
  }

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Species Abundance Data</h2>
            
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
                        <p>The Simpson Diversity Index is a measure of diversity that takes into account the number of species present, as well as the abundance of each species. It is a dominance index, meaning it gives more weight to common or dominant species.</p>
                        <p>This calculator computes three forms of the Simpson Index: D (dominance), 1/D (inverse Simpson), and E (evenness).</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Simpson Index (D) = Σ (ni * (ni - 1)) / (N * (N - 1))</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Inverse Simpson Index (1/D) = 1 / D</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Simpson Evenness (E) = (1/D) / S</p>
                        <p className="text-xs text-base-content/60">Where ni is the number of individuals of species i, N is the total number of individuals, and S is the total number of species.</p>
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
              <button onClick={calculateSimpsonDiversity} className="btn btn-primary w-full btn-lg">
                 Calculate Simpson Diversity
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter species data to calculate diversity</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Simpson Diversity Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Simpson Index (D):</span>
                    <span className="font-bold text-primary">{results.simpsonIndexD.toFixed(4)}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Inverse Simpson Index (1/D):</span>
                    <span className="font-bold text-accent">{results.simpsonIndexInv.toFixed(4)}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Simpson Evenness (E):</span>
                    <span className="font-bold text-info">{results.simpsonEvenness.toFixed(4)}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Number of Species (S):</span>
                    <span className="font-bold text-secondary">{results.speciesCount}</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Diversity Level (based on 1/D):</span>
                    <span className={`font-bold ${getDiversityLevel().color}`}>
                      {getDiversityLevel().text}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                 <div className="tabs tabs-boxed">
                    <a className={`tab ${activeChart === 'diversity' ? 'tab-active' : ''}`} onClick={() => setActiveChart('diversity')}>Diversity Metrics</a> 
                    <a className={`tab ${activeChart === 'abundance' ? 'tab-active' : ''}`} onClick={() => setActiveChart('abundance')}>Species Abundance</a>
                  </div>
                
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : activeChart === 'diversity' && diversityChartData.length > 0 ? (
                     <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={diversityChartData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                           <CartesianGrid strokeDasharray="3 3" />
                           <XAxis dataKey="name" />
                           <YAxis>
                               <Label value="Value" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                           </YAxis>
                           <Tooltip formatter={(value: number) => value.toFixed(4)} />
                           <Legend />
                           <Bar dataKey="value" name="Value">
                               <Cell fill="#3B82F6" /> {/* Blue */}
                               <Cell fill="#10B981" /> {/* Green */}
                               <Cell fill="#8B5CF6" /> {/* Purple */}
                           </Bar>
                        </BarChart>
                     </ResponsiveContainer>
                  ) : activeChart === 'abundance' && abundanceChartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={abundanceChartData} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" allowDecimals={false}/>
                        <YAxis type="category" dataKey="name" width={100} />
                        <Tooltip formatter={(value: number) => `${value.toFixed(0)} individuals`} />
                        <Bar dataKey="count" name="Individuals" barSize={40} fill="#F59E0B" /> {/* Orange */}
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