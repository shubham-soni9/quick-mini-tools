"use client";

import { useState, useMemo } from 'react';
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

// Helper function to get gametes from a genotype
const getGametes = (genotype: string): string[] => {
  if (genotype.length === 2) { // Monohybrid cross
    return [genotype[0], genotype[1]];
  }
  if (genotype.length === 4) { // Dihybrid cross
    const g = genotype;
    const gametes = new Set<string>();
    gametes.add(g[0] + g[2]);
    gametes.add(g[0] + g[3]);
    gametes.add(g[1] + g[2]);
    gametes.add(g[1] + g[3]);
    return Array.from(gametes);
  }
  return [];
};

// Main Component for the Punnett Square Calculator
export default function PunnettSquareCalculator() {
  // --- State Management ---
  const [parent1, setParent1] = useState('AaBb');
  const [parent2, setParent2] = useState('AaBb');
  
  // Outputs
  const [results, setResults] = useState<{
    punnettSquare: string[][];
    genotypes: { name: string, count: number }[];
    phenotypes: { name: string, count: number }[];
    genotypeRatio: string;
    phenotypeRatio: string;
  } | null>(null);

  const [error, setError] = useState('');
  
  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'genotype' | 'phenotype'>('genotype');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculatePunnettSquare = () => {
    // Basic validation
    if (parent1.length !== parent2.length || (parent1.length !== 2 && parent1.length !== 4)) {
      setError('Genotypes must be of the same length (2 for monohybrid, 4 for dihybrid).');
      setIsCalculated(false);
      return;
    }
    if (!/^[A-Za-z]+$/.test(parent1) || !/^[A-Za-z]+$/.test(parent2)) {
      setError('Please use only letters for genotypes.');
      setIsCalculated(false);
      return;
    }
    setError('');

    const gametes1 = getGametes(parent1);
    const gametes2 = getGametes(parent2);

    const squareSize = gametes1.length;
    const punnettSquare: string[][] = Array(squareSize).fill(null).map(() => Array(squareSize).fill(''));
    const genotypeCounts: { [key: string]: number } = {};
    const phenotypeCounts: { [key: string]: number } = {};

    for (let i = 0; i < squareSize; i++) {
      for (let j = 0; j < squareSize; j++) {
        const allele1 = gametes1[i];
        const allele2 = gametes2[j];
        
        let combined = '';
        for (let k = 0; k < allele1.length; k++) {
          const pair = [allele1[k], allele2[k]].sort((a,b) => a.toLowerCase().localeCompare(b.toLowerCase()) || b.localeCompare(a));
          combined += pair.join('');
        }
        
        punnettSquare[i][j] = combined;
        genotypeCounts[combined] = (genotypeCounts[combined] || 0) + 1;
      }
    }

    // Calculate Phenotypes
    Object.keys(genotypeCounts).forEach(genotype => {
      let phenotype = '';
      for (let i = 0; i < genotype.length; i += 2) {
        phenotype += genotype[i]; // Dominant allele determines phenotype
      }
      phenotypeCounts[phenotype] = (phenotypeCounts[phenotype] || 0) + genotypeCounts[genotype];
    });

    const formatRatio = (counts: { [key: string]: number }) => {
      const values = Object.values(counts);
      const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b);
      const divisor = values.reduce(gcd);
      return Object.values(counts).map(v => v / divisor).join(':');
    };
    
    setResults({
      punnettSquare,
      genotypes: Object.entries(genotypeCounts).map(([name, count]) => ({ name, count })),
      phenotypes: Object.entries(phenotypeCounts).map(([name, count]) => ({ name: `Trait ${name}`, count })),
      genotypeRatio: formatRatio(genotypeCounts),
      phenotypeRatio: formatRatio(phenotypeCounts),
    });
    setIsCalculated(true);
  };
  
  const parent1Gametes = useMemo(() => getGametes(parent1), [parent1]);
  const parent2Gametes = useMemo(() => getGametes(parent2), [parent2]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setParent1('AaBb');
    setParent2('AaBb');
    setResults(null);
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Parental Genotypes</h2>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Parent 1 Genotype</span></label>
              <input type="text" value={parent1} onChange={(e) => setParent1(e.target.value)} className="input input-bordered w-full font-mono" placeholder="e.g., Aa or AaBb" />
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Parent 2 Genotype</span></label>
              <input type="text" value={parent2} onChange={(e) => setParent2(e.target.value)} className="input input-bordered w-full font-mono" placeholder="e.g., Aa or AaBb" />
            </div>
            <div className="flex justify-end">
              <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                Clear
              </button>
            </div>
            <div className="py-2">
              <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start px-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                About this tool
              </button>
              {showAbout && (
                <div className="text-sm text-base-content/70 p-2 space-y-2">
                  <p>The Punnett square is a diagram used to predict the outcomes of a genetic cross. [2, 6] It shows all possible combinations of parental alleles. [5] This calculator supports monohybrid (one trait, e.g., 'Aa') and dihybrid (two traits, e.g., 'AaBb') crosses.</p>
                  <ul className="list-disc list-inside">
                    <li><strong>Genotype:</strong> The genetic makeup of an organism (e.g., AA, Aa, aa). [19]</li>
                    <li><strong>Phenotype:</strong> The observable physical traits (e.g., tall, short). [19]</li>
                    <li>Dominant alleles (capital letters) mask recessive alleles (lowercase letters). [24]</li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculatePunnettSquare} className="btn btn-primary w-full btn-lg">
                Calculate Offspring
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter parental genotypes to predict offspring traits.</p>}
            </div>
          </div>

          {isCalculated && results && (
            <>
              {/* Punnett Square Display */}
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                    <h3 className="card-title text-base">Punnett Square</h3>
                    <div className="overflow-x-auto">
                        <table className="table table-fixed border-collapse text-center">
                            <tbody>
                                <tr>
                                    <td className="border border-base-300 w-1/5"></td>
                                    {parent1Gametes.map(g => <td key={g} className="border border-base-300 font-bold bg-base-200">{g}</td>)}
                                </tr>
                                {parent2Gametes.map((g2, i) => (
                                    <tr key={i}>
                                        <td className="border border-base-300 font-bold bg-base-200">{g2}</td>
                                        {parent1Gametes.map((g1, j) => (
                                            <td key={j} className="border border-base-300">{results.punnettSquare[i][j]}</td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
              </div>

              {/* Results Summary */}
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Predicted Ratios</h3>
                  <div className="space-y-3 mt-2">
                    <div className="flex justify-between items-center text-lg">
                      <span className="text-base-content/70">Genotypic Ratio:</span>
                      <span className="font-bold text-primary">{results.genotypeRatio}</span>
                    </div>
                    <div className="divider my-0"></div>
                    <div className="flex justify-between items-center text-lg">
                      <span className="text-base-content/70">Phenotypic Ratio:</span>
                      <span className="font-bold text-accent">{results.phenotypeRatio}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Charts Section */}
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <div className="tabs tabs-boxed">
                    <a className={`tab ${activeChart === 'genotype' ? 'tab-active' : ''}`} onClick={() => setActiveChart('genotype')}>Genotype Frequency</a>
                    <a className={`tab ${activeChart === 'phenotype' ? 'tab-active' : ''}`} onClick={() => setActiveChart('phenotype')}>Phenotype Frequency</a>
                  </div>
                  <div className="h-72 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={activeChart === 'genotype' ? results.genotypes : results.phenotypes} margin={{ top: 5, right: 20, left: 0, bottom: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" angle={-25} textAnchor="end" />
                        <YAxis allowDecimals={false} />
                        <Tooltip />
                        <Bar dataKey="count" name="Count" fill={activeChart === 'genotype' ? "hsl(var(--p))" : "hsl(var(--a))"} />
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