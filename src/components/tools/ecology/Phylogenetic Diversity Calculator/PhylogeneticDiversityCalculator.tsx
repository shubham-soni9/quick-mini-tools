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
  ResponsiveContainer
} from 'recharts';

export default function PhylogeneticDiversityCalculator() {
  // --- State Management ---
  // Inputs
  const [speciesData, setSpeciesData] = useState<string>(`Mammoth 3.2
Elephant 2.8
Giraffe 2.1
Lion 1.8
Tiger 1.6
Leopard 1.4
Cheetah 1.2`);

  // Outputs
  const [results, setResults] = useState<{
    totalPhylogeneticDiversity: number;
    uniqueSpeciesCount: number;
    speciesContributions: { name: string; contribution: number }[];
  } | null>(null);
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'contributions'>('contributions');
  const [showAbout, setShowAbout] = useState(true);
  const [contributionsChartData, setContributionsChartData] = useState<Array<{name: string, contribution: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  // --- Calculation Logic ---
  const calculatePhylogeneticDiversity = async () => {
    setError('');
    setIsCalculated(false);
    setResults(null);
    setContributionsChartData([]);

    if (!speciesData.trim()) {
      setError('Please enter species data with evolutionary distinctness values.');
      return;
    }

    const lines = speciesData.split(/\n/).map(line => line.trim()).filter(line => line !== '');
    const speciesContributions: { name: string; contribution: number }[] = [];
    let totalPhylogeneticDiversity = 0;

    for (const line of lines) {
      const parts = line.split(/\s*,\s*|\s+/); // Split by comma or space
      let name: string;
      let contribution: number;

      if (parts.length === 2) {
        name = parts[0];
        contribution = parseFloat(parts[1]);
      } else if (parts.length === 1) {
        contribution = parseFloat(parts[0]);
        name = `Species ${speciesContributions.length + 1}`; // Assign generic name if only value is provided
      } else {
        setError('Invalid data format. Please enter species name and evolutionary distinctness (e.g., "SpeciesA 1.5" or "SpeciesA,1.5").');
        return;
      }

      if (isNaN(contribution) || contribution < 0) {
        setError('Invalid evolutionary distinctness value. Please enter a valid non-negative number for each species.');
        return;
      }
      speciesContributions.push({ name, contribution });
      totalPhylogeneticDiversity += contribution;
    }

    if (speciesContributions.length === 0) {
      setError('No valid species data entered.');
      return;
    }

    setResults({
      totalPhylogeneticDiversity: parseFloat(totalPhylogeneticDiversity.toFixed(4)),
      uniqueSpeciesCount: speciesContributions.length,
      speciesContributions: speciesContributions.sort((a, b) => b.contribution - a.contribution),
    });
    setIsCalculated(true);
    setIsChartLoading(true);

    setTimeout(() => {
      setContributionsChartData(speciesContributions.map(s => ({ name: s.name, contribution: s.contribution })));
      setIsChartLoading(false);
    }, 0);
  };

  // --- UI Helper Functions ---
  const clearAll = () => {
    setSpeciesData('');
    setResults(null);
    setIsCalculated(false);
    setError('');
    setContributionsChartData([]);
    setIsChartLoading(false);
  };
  
  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Phylogenetic Data Input</h2>
            
            {/* Species Data Input */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Enter Species and Evolutionary Distinctness</span></label>
              <textarea 
                className="textarea textarea-bordered h-48 w-full"
                placeholder="Enter species name and its evolutionary distinctness value per line (e.g.,\nSpeciesA 1.5\nSpeciesB 2.1\nSpeciesC 0.8\n\nOr just values:\n1.5\n2.1\n0.8)"
                value={speciesData}
                onChange={(e) => setSpeciesData(e.target.value)}
              ></textarea>
              <label className="label">
                <span className="label-text-alt">Each line: SpeciesName Value (e.g., \"SpeciesA 1.5\") or just Value (e.g., \"1.5\")</span>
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
                        <p>Phylogenetic diversity (PD) is a measure of biodiversity that incorporates the evolutionary relationships among species. It quantifies the amount of evolutionary history represented by a set of species.</p>
                        <p>This calculator allows you to input species and their evolutionary distinctness values (e.g., branch lengths from a phylogenetic tree) to calculate the total phylogenetic diversity of a community. It helps assess the conservation value of species based on their unique evolutionary heritage.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Phylogenetic Diversity = Sum of Evolutionary Distinctness Values for all species</p>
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
              <button onClick={calculatePhylogeneticDiversity} className="btn btn-primary w-full btn-lg">
                 Calculate Phylogenetic Diversity
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter species data to calculate phylogenetic diversity</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && results && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Phylogenetic Diversity Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Phylogenetic Diversity:</span>
                    <span className="font-bold text-primary">{results.totalPhylogeneticDiversity.toFixed(4)}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Unique Species Count:</span>
                    <span className="font-bold text-accent">{results.uniqueSpeciesCount}</span>
                  </div>
                  <div className="divider my-0"></div>
                  <h4 className="text-base font-semibold mt-4">Species Contributions:</h4>
                  <div className="overflow-x-auto">
                    <table className="table w-full table-zebra">
                      <thead>
                        <tr>
                          <th>Species</th>
                          <th>Contribution</th>
                        </tr>
                      </thead>
                      <tbody>
                        {results.speciesContributions.map((s, index) => (
                          <tr key={index}>
                            <td>{s.name}</td>
                            <td>{s.contribution.toFixed(4)}</td>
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
                    <a className={`tab ${activeChart === 'contributions' ? 'tab-active' : ''}`} onClick={() => setActiveChart('contributions')}>Species Contributions</a> 
                  </div>
                
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : activeChart === 'contributions' && contributionsChartData.length > 0 ? (
                     <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={contributionsChartData} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                           <CartesianGrid strokeDasharray="3 3" />
                           <XAxis type="number" allowDecimals={false} />
                           <YAxis type="category" dataKey="name" width={100} />
                           <Tooltip
                             formatter={(value: number | string) => {
                               if (typeof value === 'number') {
                                 return value.toFixed(4);
                               }
                               if (typeof value === 'string') {
                                 const num = Number(value);
                                 return isNaN(num) ? value : num.toFixed(4);
                               }
                               return String(value);
                             }}
                           />
                           <Legend />
                           <Bar dataKey="contribution" name="Evolutionary Contribution" barSize={40} fill="#8B5CF6" /> {/* Purple */}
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