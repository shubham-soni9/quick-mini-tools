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

export default function ShannonDiversityCalculator() {
  // --- State Management ---
  // Inputs
  const [speciesData, setSpeciesData] = useState<string>(`Oak 15
Maple 12
Pine 8
Birch 6
Spruce 4
Willow 3`);
  
  // Outputs
  const [results, setResults] = useState({
    shannonIndex: 0,
    evenness: 0,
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
  const calculateShannonDiversity = async () => {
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

    let shannonIndex = 0;
    abundances.forEach(count => {
      if (count > 0) {
        const proportion = count / totalIndividuals;
        shannonIndex -= proportion * Math.log(proportion);
      }
    });

    const speciesCount = abundances.length;
    const evenness = speciesCount > 0 ? shannonIndex / Math.log(speciesCount) : 0;

    setResults({
      shannonIndex: parseFloat(shannonIndex.toFixed(4)),
      evenness: parseFloat(evenness.toFixed(4)),
      speciesCount: speciesCount,
    });
    setIsCalculated(true);
    setIsChartLoading(true);

    setTimeout(() => {
      // Generate diversity chart data
      const diversityData = [
        { name: 'Shannon Index (H)', value: parseFloat(shannonIndex.toFixed(4)) },
        { name: 'Evenness (E)', value: parseFloat(evenness.toFixed(4)) }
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
    setResults({ shannonIndex: 0, evenness: 0, speciesCount: 0 });
    setIsCalculated(false);
    setError('');
    setDiversityChartData([]);
    setAbundanceChartData([]);
    setIsChartLoading(false);
  };

  const getDiversityLevel = () => {
    if(results.shannonIndex >= 3) return { text: "Very High Diversity", color: "text-success"};
    if(results.shannonIndex >= 2) return { text: "High Diversity", color: "text-primary"};
    if(results.shannonIndex >= 1) return { text: "Moderate Diversity", color: "text-info"};
    if(results.shannonIndex > 0) return { text: "Low Diversity", color: "text-warning"};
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
              <label className="label">
                <span className="label-text font-medium">Enter Species Name and Abundance</span>
              </label>
              <textarea 
                className="textarea textarea-bordered h-48 w-full"
                placeholder="Enter species name and its count per line (e.g.,&#10;Oak 10&#10;Maple 5&#10;Pine 8&#10;&#10;Or just counts:&#10;10&#10;5&#10;8)"
                value={speciesData}
                onChange={(e) => setSpeciesData(e.target.value)}
              ></textarea>
              <label className="label">
                <span className="label-text-alt">Each line: SpeciesName Count (e.g., "Oak 10") or just Count (e.g., "10")</span>
              </label>
            </div>
            
            {/* Action Buttons */}
            <div className="flex justify-end">
              <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                Clear All
              </button>
            </div>

            {/* About Section */}
            <div className="py-2">
              <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start px-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
                About this tool
              </button>
              {showAbout && (
                <div className="text-sm text-base-content/70 p-2 space-y-2">
                  <p>The Shannon Diversity Index (H') is a widely used metric in ecology to quantify biodiversity. It takes into account both the number of species (richness) and the evenness of their abundance. A higher Shannon index value indicates greater diversity.</p>
                  <p>This calculator allows you to input species abundance data and compute the Shannon Diversity Index and Pielou's Evenness (J').</p>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Shannon Index (H') = - Σ (pi * ln(pi))</p>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Pielou's Evenness (J') = H' / ln(S)</p>
                  <p className="text-xs text-base-content/60">Where pi is the proportion of individuals belonging to the i-th species, and S is the total number of species.</p>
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
              <button onClick={calculateShannonDiversity} className="btn btn-primary w-full btn-lg">
                Calculate Shannon Diversity
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter species data to calculate diversity</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Shannon Diversity Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Shannon Diversity Index (H'):</span>
                    <span className="font-bold text-primary">{results.shannonIndex.toFixed(4)}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Pielou's Evenness (J'):</span>
                    <span className="font-bold text-accent">{results.evenness.toFixed(4)}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Number of Species (S):</span>
                    <span className="font-bold text-info">{results.speciesCount}</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Diversity Level:</span>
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
                  <a className={`tab ${activeChart === 'diversity' ? 'tab-active' : ''}`} onClick={() => setActiveChart('diversity')}>
                    Diversity Metrics
                  </a> 
                  <a className={`tab ${activeChart === 'abundance' ? 'tab-active' : ''}`} onClick={() => setActiveChart('abundance')}>
                    Species Abundance
                  </a>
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
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  ) : activeChart === 'abundance' && abundanceChartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={abundanceChartData} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" allowDecimals={false}/>
                        <YAxis type="category" dataKey="name" width={100} />
                        <Tooltip formatter={(value) => `${Number(value).toFixed(0)} individuals`} />
                        <Bar dataKey="count" name="Individuals" barSize={40} fill="#8B5CF6" /> {/* Purple */}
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