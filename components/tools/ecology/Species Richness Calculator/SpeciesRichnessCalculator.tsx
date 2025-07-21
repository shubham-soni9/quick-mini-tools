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

export default function SpeciesRichnessCalculator() {
  // --- State Management ---
  // Inputs
  const [speciesList, setSpeciesList] = useState<string>(`Oak
Maple
Pine
Oak
Birch
Maple
Spruce
Oak
Pine
Willow
Maple
Birch
Oak
Spruce
Pine`);

  // Outputs
  const [results, setResults] = useState({
    speciesCount: 0,
    uniqueSpeciesCount: 0,
  });
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'richness' | 'abundance'>('richness');
  const [showAbout, setShowAbout] = useState(true);
  const [richnessChartData, setRichnessChartData] = useState<Array<{name: string, value: number}>>([]);
  const [abundanceChartData, setAbundanceChartData] = useState<Array<{name: string, count: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  // --- Calculation Logic ---
  const calculateSpeciesRichness = async () => {
    setError('');
    setIsCalculated(false);
    setRichnessChartData([]);
    setAbundanceChartData([]);

    if (!speciesList.trim()) {
      setError('Please enter a list of species.');
      return;
    }

    const speciesArray = speciesList.split(/\n|,/).map(s => s.trim()).filter(s => s !== '');
    const uniqueSpecies = new Set(speciesArray);

    setResults({
      speciesCount: speciesArray.length,
      uniqueSpeciesCount: uniqueSpecies.size,
    });
    setIsCalculated(true);
    setIsChartLoading(true);

    setTimeout(() => {
      // Generate richness chart data
      const richnessData = [
        { name: 'Total Species Observed', value: speciesArray.length },
        { name: 'Unique Species (Richness)', value: uniqueSpecies.size }
      ];
      setRichnessChartData(richnessData);

      // Generate abundance chart data
      const abundanceMap = new Map<string, number>();
      speciesArray.forEach(species => {
        abundanceMap.set(species, (abundanceMap.get(species) || 0) + 1);
      });
      const abundanceData = Array.from(abundanceMap.entries()).map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count);
      setAbundanceChartData(abundanceData);
      
      setIsChartLoading(false);
    }, 0);
  };

  // --- UI Helper Functions ---
  const clearAll = () => {
    setSpeciesList('');
    setResults({ speciesCount: 0, uniqueSpeciesCount: 0 });
    setIsCalculated(false);
    setError('');
    setRichnessChartData([]);
    setAbundanceChartData([]);
    setIsChartLoading(false);
  };
  
  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Species Data Input</h2>
            
            {/* Species List Input */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Enter Species List</span></label>
              <textarea 
                className="textarea textarea-bordered h-48 w-full"
                placeholder="Enter species names, one per line or separated by commas (e.g., Oak, Maple, Pine, Oak)"
                value={speciesList}
                onChange={(e) => setSpeciesList(e.target.value)}
              ></textarea>
              <label className="label">
                <span className="label-text-alt">List all observed species. Duplicates are allowed.</span>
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
                        <p>Species richness is a fundamental measure in ecology, representing the number of different species present in a given ecological community, landscape, or region. It is one of the simplest and most widely used measures of biodiversity.</p>
                        <p>This calculator helps you determine the species richness from a list of observed species. It counts both the total number of species observations and the number of unique species, providing a clear picture of the diversity in your dataset.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Species Richness = Number of Unique Species</p>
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
              <button onClick={calculateSpeciesRichness} className="btn btn-primary w-full btn-lg">
                 Calculate Species Richness
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter species data to calculate richness</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Species Richness Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Species Observations:</span>
                    <span className="font-bold text-primary">{results.speciesCount}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Unique Species (Richness):</span>
                    <span className="font-bold text-accent">{results.uniqueSpeciesCount}</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Diversity Level:</span>
                    <span className={`font-bold ${results.uniqueSpeciesCount > 10 ? 'text-success' : results.uniqueSpeciesCount > 5 ? 'text-info' : 'text-warning'}`}>
                      {results.uniqueSpeciesCount > 10 ? 'High Diversity' : results.uniqueSpeciesCount > 5 ? 'Moderate Diversity' : 'Low Diversity'}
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
                    <a className={`tab ${activeChart === 'richness' ? 'tab-active' : ''}`} onClick={() => setActiveChart('richness')}>Richness Overview</a> 
                    <a className={`tab ${activeChart === 'abundance' ? 'tab-active' : ''}`} onClick={() => setActiveChart('abundance')}>Species Abundance</a>
                  </div>
                
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : activeChart === 'richness' && richnessChartData.length > 0 ? (
                     <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={richnessChartData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                           <CartesianGrid strokeDasharray="3 3" />
                           <XAxis dataKey="name" />
                           <YAxis allowDecimals={false}>
                               <Label value="Count" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                           </YAxis>
                           <Tooltip formatter={(value: number) => value.toFixed(0)} />
                           <Legend />
                           <Bar dataKey="value" name="Count">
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
                        <Tooltip formatter={(value: number) => `${value.toFixed(0)} observations`} />
                        <Bar dataKey="count" name="Observations" barSize={40} fill="#8B5CF6" /> {/* Purple */}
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