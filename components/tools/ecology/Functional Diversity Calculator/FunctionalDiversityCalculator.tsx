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

export default function FunctionalDiversityCalculator() {
  const [numberOfSpecies, setNumberOfSpecies] = useState<number>(10);
  const [numberOfFunctionalTraits, setNumberOfFunctionalTraits] = useState<number>(5);
  const [averageTraitDissimilarity, setAverageTraitDissimilarity] = useState<number>(0.5); // 0-1
  const [functionalDiversityIndex, setFunctionalDiversityIndex] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);
  const [chartData, setChartData] = useState<Array<{name: string, value: number, fill: string}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  const calculateFunctionalDiversity = async () => {
    if (numberOfSpecies <= 0 || numberOfFunctionalTraits <= 0 || averageTraitDissimilarity < 0 || averageTraitDissimilarity > 1) {
      setError('Number of species and traits must be positive. Trait dissimilarity must be between 0 and 1.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    // Simplified Functional Diversity Index: Number of Species * Number of Functional Traits * Average Trait Dissimilarity
    const index = numberOfSpecies * numberOfFunctionalTraits * averageTraitDissimilarity;
    setFunctionalDiversityIndex(parseFloat(index.toFixed(2)));
    setIsCalculated(true);
    setIsChartLoading(true);

    setTimeout(() => {
      setChartData([
        { name: 'Number of Species', value: numberOfSpecies, fill: 'hsl(var(--p))' },
        { name: 'Number of Traits', value: numberOfFunctionalTraits, fill: 'hsl(var(--a))' },
        { name: 'Trait Dissimilarity', value: averageTraitDissimilarity * 10, fill: 'hsl(var(--su))' }, // Scale for visualization
      ]);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setNumberOfSpecies(10);
    setNumberOfFunctionalTraits(5);
    setAverageTraitDissimilarity(0.5);
    setFunctionalDiversityIndex(0);
    setIsCalculated(false);
    setError('');
    setChartData([]);
    setIsChartLoading(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Functional Diversity Inputs</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Number of Species</span></label>
              <input type="number" value={numberOfSpecies} onChange={(e) => setNumberOfSpecies(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Number of Functional Traits</span></label>
              <input type="number" value={numberOfFunctionalTraits} onChange={(e) => setNumberOfFunctionalTraits(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Average Trait Dissimilarity (0-1)</span></label>
              <input type="number" value={averageTraitDissimilarity} onChange={(e) => setAverageTraitDissimilarity(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.5" step="0.01" min="0" max="1" />
              <label className="label">
                <span className="label-text-alt">0=all species have same traits, 1=all species have very different traits.</span>
              </label>
            </div>
            
            <div className="flex justify-end">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Clear All
                </button>
            </div>

            <div className="py-2">
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start px-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    About this tool
                </button>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>The Functional Diversity Calculator estimates a simplified 'Functional Diversity Index' based on the number of species, the number of functional traits considered, and the average dissimilarity of those traits among species.</p>
                        <p>Functional diversity refers to the range of functions that organisms perform in an ecosystem. It is a key aspect of biodiversity that influences ecosystem processes and services.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Functional Diversity Index = Number of Species * Number of Functional Traits * Average Trait Dissimilarity</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateFunctionalDiversity} className="btn btn-primary w-full btn-lg">
                 Calculate Functional Diversity
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to estimate functional diversity</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Estimated Functional Diversity Index</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Functional Diversity Index:</span>
                    <span className="font-bold text-primary">{functionalDiversityIndex}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Contribution to Functional Diversity</h3>
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : chartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" label={{ value: "Contribution to Index", position: "insideBottom", offset: 0 }} />
                        <YAxis type="category" dataKey="name" width={100} />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="value">
                          {chartData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.fill} />
                          ))}
                        </Bar>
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