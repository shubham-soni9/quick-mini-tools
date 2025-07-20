"use client";

import { useState } from 'react';
import {
  LineChart,
  Line,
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

export default function ConservationGeneticsCalculator() {
  const [alleleFrequencies, setAlleleFrequencies] = useState<string>("0.5,0.5"); // Comma-separated allele frequencies
  const [populationSize, setPopulationSize] = useState<number>(100);
  const [expectedHeterozygosity, setExpectedHeterozygosity] = useState<number>(0);
  const [inbreedingCoefficient, setInbreedingCoefficient] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);
  const [chartData, setChartData] = useState<Array<{population: number, inbreeding: number, heterozygosity: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  const calculateGenetics = async () => {
    const freqs = alleleFrequencies.split(',').map(Number).filter(f => !isNaN(f) && f >= 0 && f <= 1);
    const sumFreqs = freqs.reduce((sum, f) => sum + f, 0);

    if (freqs.length < 2 || Math.abs(sumFreqs - 1) > 0.01) {
      setError('Please enter at least two allele frequencies that sum approximately to 1.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    if (populationSize <= 0) {
      setError('Population size must be a positive number.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    // Expected Heterozygosity (He) = 1 - Sum(pi^2)
    const sumPiSquared = freqs.reduce((sum, p) => sum + p * p, 0);
    const he = 1 - sumPiSquared;
    setExpectedHeterozygosity(parseFloat(he.toFixed(4)));

    // Inbreeding Coefficient (F) = 1 / (2 * Ne) where Ne is effective population size
    // For simplicity, assuming Ne = N (population size) here
    const f = 1 / (2 * populationSize);
    setInbreedingCoefficient(parseFloat(f.toFixed(4)));

    setIsCalculated(true);
    setIsChartLoading(true);

    setTimeout(() => {
      const data = [];
      for (let i = 10; i <= 1000; i += 50) {
        const simulatedF = 1 / (2 * i);
        const simulatedHe = he; // Using calculated He value
        data.push({ population: i, inbreeding: parseFloat(simulatedF.toFixed(4)), heterozygosity: parseFloat(simulatedHe.toFixed(4)) });
      }
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setAlleleFrequencies("0.5,0.5");
    setPopulationSize(100);
    setExpectedHeterozygosity(0);
    setInbreedingCoefficient(0);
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
            <h2 className="card-title">Conservation Genetics Inputs</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Allele Frequencies (comma-separated, sum to ~1)</span></label>
              <input type="text" value={alleleFrequencies} onChange={(e) => setAlleleFrequencies(e.target.value)} className="input input-bordered w-full" placeholder="e.g., 0.5,0.5 or 0.2,0.3,0.5" />
              <label className="label">
                <span className="label-text-alt">For two alleles, enter p,q. For multiple, enter p1,p2,p3...</span>
              </label>
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Population Size (N)</span></label>
              <input type="number" value={populationSize} onChange={(e) => setPopulationSize(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 100" />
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
                        <p>The Conservation Genetics Calculator helps assess the genetic health of a population by estimating key metrics like expected heterozygosity and inbreeding coefficient.</p>
                        <p>Conservation genetics applies genetic principles and methods to the conservation of biodiversity. It focuses on understanding and managing genetic diversity within and among populations to prevent extinction.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Expected Heterozygosity (He) = 1 - Σ(pi²)</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Inbreeding Coefficient (F) = 1 / (2 * N) (for random mating, where N is population size)</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateGenetics} className="btn btn-primary w-full btn-lg">
                 Calculate Genetic Metrics
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to estimate genetic diversity and inbreeding</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Genetic Health Estimates</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Expected Heterozygosity (He):</span>
                    <span className="font-bold text-primary">{expectedHeterozygosity}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Inbreeding Coefficient (F):</span>
                    <span className="font-bold text-accent">{inbreedingCoefficient}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Inbreeding Coefficient vs. Population Size</h3>
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : chartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="population" label={{ value: "Population Size (N)", position: "insideBottom", offset: 0 }} />
                        <YAxis label={{ value: "Inbreeding Coefficient (F)", angle: -90, position: "insideLeft" }} />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="inbreeding" stroke="#10b981" activeDot={{ r: 8 }} />
                      </LineChart>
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