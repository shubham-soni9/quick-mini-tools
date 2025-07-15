"use client";

import { useState, useMemo } from 'react';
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

// Main Component for the Allele Frequency Calculator
export default function AlleleFrequencyCalculator() {
  // --- State Management ---
  // Inputs
  const [prevalence, setPrevalence] = useState<number>(2000); // 1 in X people
  const [inheritance, setInheritance] = useState<'recessive' | 'dominant'>('recessive');

  // Outputs
  const [results, setResults] = useState({
    q: 0, // recessive allele frequency
    p: 0, // dominant allele frequency
    q_squared: 0, // homozygous recessive genotype frequency
    p_squared: 0, // homozygous dominant genotype frequency
    two_pq: 0, // heterozygous genotype frequency
  });
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'genotype' | 'allele'>('genotype');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateAlleleFrequency = () => {
    // Validate inputs
    if (prevalence <= 0) {
      setError('Prevalence must be a positive number.');
      setIsCalculated(false);
      return;
    }
    if (inheritance === 'dominant' && prevalence <= 1) {
        setError('For dominant diseases, prevalence must be greater than 1.');
        setIsCalculated(false);
        return;
    }
    setError('');

    let p, q, p_squared, q_squared, two_pq;
    const diseaseFrequency = 1 / prevalence;

    if (inheritance === 'recessive') {
      // For recessive diseases, the disease frequency is q² [2, 7]
      q_squared = diseaseFrequency;
      q = Math.sqrt(q_squared);
      p = 1 - q;
      p_squared = p * p;
      two_pq = 2 * p * q;
    } else { // Autosomal Dominant
      // For dominant diseases, affected individuals are p² + 2pq.
      // It's easier to calculate from unaffected individuals, who are q².
      q_squared = 1 - diseaseFrequency;
      q = Math.sqrt(q_squared);
      p = 1 - q;
      p_squared = p * p;
      two_pq = 2 * p * q;
    }

    setResults({
      q: parseFloat(q.toFixed(4)),
      p: parseFloat(p.toFixed(4)),
      q_squared: parseFloat(q_squared.toFixed(4)),
      p_squared: parseFloat(p_squared.toFixed(4)),
      two_pq: parseFloat(two_pq.toFixed(4)),
    });
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const genotypeFrequencyData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'AA (p²)', frequency: results.p_squared * 100 },
      { name: 'Aa (2pq)', frequency: results.two_pq * 100 },
      { name: 'aa (q²)', frequency: results.q_squared * 100 },
    ];
  }, [isCalculated, results]);

  const alleleFrequencyData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Dominant (p)', frequency: results.p * 100 },
      { name: 'Recessive (q)', frequency: results.q * 100 }
    ];
  }, [isCalculated, results]);


  // --- UI Helper Functions ---
  const clearAll = () => {
    setPrevalence(2000);
    setInheritance('recessive');
    setResults({ q: 0, p: 0, q_squared: 0, p_squared: 0, two_pq: 0 });
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Population Parameters</h2>
            
            {/* Disease Prevalence */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Disease Prevalence (1 in X)</span></label>
              <div className='flex items-center gap-2'>
                <span className='mr-2'>1 in</span>
                <input type="number" value={prevalence} onChange={(e) => setPrevalence(Number(e.target.value))} className="input input-bordered w-full" />
              </div>
            </div>
            
            {/* Inheritance Pattern */}
             <div className="form-control">
              <label className="label"><span className="label-text font-medium">Inheritance Pattern</span></label>
              <select value={inheritance} onChange={(e) => setInheritance(e.target.value as 'recessive' | 'dominant')} className="select select-bordered w-full">
                <option value="recessive">Autosomal Recessive</option>
                <option value="dominant">Autosomal Dominant</option>
              </select>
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
                        <p>This calculator uses the Hardy-Weinberg equation to estimate the frequency of alleles in a population based on the prevalence of a genetic disease. [5, 8, 9] This principle assumes the population is in equilibrium (not evolving). [6]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>p:</strong> Frequency of the dominant allele (A).</li>
                            <li><strong>q:</strong> Frequency of the recessive allele (a).</li>
                            <li><strong>p²:</strong> Frequency of homozygous dominant individuals (AA).</li>
                            <li><strong>2pq:</strong> Frequency of heterozygous individuals (Aa), often carriers. [2]</li>
                             <li><strong>q²:</strong> Frequency of homozygous recessive individuals (aa).</li>
                        </ul>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">p + q = 1</p>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">p² + 2pq + q² = 1</p>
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
              <button onClick={calculateAlleleFrequency} className="btn btn-primary w-full btn-lg">
                 Calculate Frequencies
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter population data to calculate allele frequencies</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculated Frequencies</h3>
                <div className="grid grid-cols-2 gap-x-4 gap-y-3 mt-2">
                    <div>
                        <span className="text-base-content/70">Dominant Allele (p):</span>
                        <p className="font-bold text-lg text-primary">{results.p} ({ (results.p * 100).toFixed(2) }%)</p>
                    </div>
                     <div>
                        <span className="text-base-content/70">Recessive Allele (q):</span>
                        <p className="font-bold text-lg text-accent">{results.q} ({ (results.q * 100).toFixed(2) }%)</p>
                    </div>

                    <div className="col-span-2 divider my-0"></div>

                     <div>
                        <span className="text-base-content/70">Homozygous Dominant (p²):</span>
                        <p className="font-semibold">{ (results.p_squared * 100).toFixed(2) }%</p>
                    </div>
                    <div>
                        <span className="text-base-content/70">Heterozygous (2pq):</span>
                        <p className="font-semibold">{ (results.two_pq * 100).toFixed(2) }%</p>
                    </div>
                     <div>
                        <span className="text-base-content/70">Homozygous Recessive (q²):</span>
                        <p className="font-semibold">{ (results.q_squared * 100).toFixed(2) }%</p>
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
                    <a className={`tab ${activeChart === 'genotype' ? 'tab-active' : ''}`} onClick={() => setActiveChart('genotype')}>Genotype Frequencies</a> 
                    <a className={`tab ${activeChart === 'allele' ? 'tab-active' : ''}`} onClick={() => setActiveChart('allele')}>Allele Frequencies</a>
                  </div>
                
                <div className="h-72 mt-4">
                  {activeChart === 'genotype' && (
                     <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={genotypeFrequencyData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis unit="%" />
                        <Tooltip formatter={(value: number) => `${value.toFixed(2)}%`} />
                        <Bar dataKey="frequency" name="Frequency (%)">
                           <Cell fill="hsl(var(--p))" />
                           <Cell fill="hsl(var(--a))" />
                           <Cell fill="hsl(var(--s))" />
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  )}

                   {activeChart === 'allele' && (
                    <ResponsiveContainer width="100%" height="100%">
                       <BarChart data={alleleFrequencyData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis unit="%" />
                        <Tooltip formatter={(value: number) => `${value.toFixed(2)}%`} />
                        <Bar dataKey="frequency" name="Frequency (%)">
                            <Cell fill="hsl(var(--p))" />
                            <Cell fill="hsl(var(--a))" />
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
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