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
  Cell
} from 'recharts';

// --- Type Definitions ---
interface GenotypeRatio {
  name: string;
  count: number;
  value: number;
}

interface PhenotypeRatio {
  name: string;
  count: number;
  value: number;
}

interface Results {
  punnettSquare: string[][];
  gametes1: string[];
  gametes2: string[];
  genotypeRatio: GenotypeRatio[];
  phenotypeRatio: PhenotypeRatio[];
}

/**
 * A responsive and user-friendly calculator for determining the outcomes of a trihybrid cross.
 * It generates an 8x8 Punnett square and calculates the resulting genotype and phenotype ratios.
 * Assumes independent assortment and complete dominance for all three traits.
 * The UI is built with DaisyUI and features interactive charts with Recharts.
 */
export default function TrihybridCrossCalculator() {
  // --- State Management ---
  const [parent1Geno, setParent1Geno] = useState('AaBbCc');
  const [parent2Geno, setParent2Geno] = useState('AaBbCc');

  const [results, setResults] = useState<Results>({
    punnettSquare: [],
    gametes1: [],
    gametes2: [],
    genotypeRatio: [],
    phenotypeRatio: [],
  });
  const [error, setError] = useState('');

  // --- UI State ---
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeTab, setActiveTab] = useState<'punnett' | 'genotype' | 'phenotype'>('punnett');
  const [showAbout, setShowAbout] = useState(true);

  // --- Helper Functions ---
  const validateGenotype = (geno: string): boolean => {
    return /^[A-Za-z]{6}$/.test(geno) &&
           geno[0].toLowerCase() === geno[1].toLowerCase() &&
           geno[2].toLowerCase() === geno[3].toLowerCase() &&
           geno[4].toLowerCase() === geno[5].toLowerCase();
  };
  
  const sortAlleles = (a: string, b: string): string => {
    return a.toLowerCase() === b.toLowerCase() ? [a, b].sort((x, y) => y.localeCompare(x)).join('') : `${a}${b}`;
  };

  const getGametes = (genotype: string): string[] => {
    const alleles1 = [genotype[0], genotype[1]];
    const alleles2 = [genotype[2], genotype[3]];
    const alleles3 = [genotype[4], genotype[5]];
    const gametes = new Set<string>();
    for (const a1 of alleles1) {
      for (const a2 of alleles2) {
        for (const a3 of alleles3) {
          gametes.add(a1 + a2 + a3);
        }
      }
    }
    return Array.from(gametes);
  };
  
  const getPhenotype = (genotype: string): string => {
      const p1 = (genotype[0] === genotype[0].toUpperCase() || genotype[1] === genotype[0].toUpperCase()) ? "Dom A" : "Rec a";
      const p2 = (genotype[2] === genotype[2].toUpperCase() || genotype[3] === genotype[2].toUpperCase()) ? "Dom B" : "Rec b";
      const p3 = (genotype[4] === genotype[4].toUpperCase() || genotype[5] === genotype[4].toUpperCase()) ? "Dom C" : "Rec c";
      return `${p1}, ${p2}, ${p3}`;
  };

  // --- Calculation Logic ---
  const calculateCross = (): void => {
    if (!validateGenotype(parent1Geno) || !validateGenotype(parent2Geno)) {
      setError('Invalid genotype format. Please use 6 letters representing 3 traits (e.g., AaBbCc).');
      setIsCalculated(false);
      return;
    }

    const gametes1 = getGametes(parent1Geno);
    const gametes2 = getGametes(parent2Geno);
    const square: string[][] = [];
    const allOffspring: string[] = [];
    
    for (const g2 of gametes2) {
      const row: string[] = [];
      for (const g1 of gametes1) {
        const offspringGeno = sortAlleles(g1[0], g2[0]) + sortAlleles(g1[1], g2[1]) + sortAlleles(g1[2], g2[2]);
        row.push(offspringGeno);
        allOffspring.push(offspringGeno);
      }
      square.push(row);
    }
    
    const totalOffspring = allOffspring.length;
    
    const genotypeCounts: Record<string, number> = allOffspring.reduce((acc: Record<string, number>, geno: string) => {
        acc[geno] = (acc[geno] || 0) + 1;
        return acc;
    }, {});

    const genotypeRatio: GenotypeRatio[] = Object.entries(genotypeCounts).map(([name, count]) => ({
        name,
        count,
        value: (count / totalOffspring) * 100
    })).sort((a, b) => b.count - a.count);
    
    const phenotypeCounts: Record<string, number> = allOffspring.reduce((acc: Record<string, number>, geno: string) => {
        const pheno = getPhenotype(geno);
        acc[pheno] = (acc[pheno] || 0) + 1;
        return acc;
    }, {});
    
    const phenotypeRatio: PhenotypeRatio[] = Object.entries(phenotypeCounts).map(([name, count]) => ({
        name,
        count,
        value: (count / totalOffspring) * 100
    })).sort((a, b) => b.count - a.count);

    setResults({
      punnettSquare: square,
      gametes1: gametes1,
      gametes2: gametes2,
      genotypeRatio: genotypeRatio,
      phenotypeRatio: phenotypeRatio
    });
    setError('');
    setIsCalculated(true);
  };

  // --- UI Helper Functions ---
  const clearAll = (): void => {
    setParent1Geno('AaBbCc');
    setParent2Geno('AaBbCc');
    setResults({ punnettSquare: [], gametes1: [], gametes2: [], genotypeRatio: [], phenotypeRatio: [] });
    setError('');
    setIsCalculated(false);
  };
  
  const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff8042', '#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Parental Genotypes</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Parent 1 Genotype</span></label>
              <input type="text" value={parent1Geno} onChange={(e) => setParent1Geno(e.target.value)} className="input input-bordered w-full font-mono" maxLength={6} />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Parent 2 Genotype</span></label>
              <input type="text" value={parent2Geno} onChange={(e) => setParent2Geno(e.target.value)} className="input input-bordered w-full font-mono" maxLength={6} />
              <label className="label">
                <span className="label-text-alt">E.g., AABBCC, AaBbCc, aabbcc</span>
              </label>
            </div>
            
            <div className="flex justify-end">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Clear All
                </button>
            </div>
            <div className="space-y-1"></div>
            <div className="form-control">
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    About this tool
                </button>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>A trihybrid cross is a genetic cross that examines the inheritance of three different traits simultaneously. [13] This calculator uses a Punnett square, a diagram named after Reginald C. Punnett, to predict the probable genotypes of offspring. [7, 12]</p>
                        <p>The tool first determines the possible gametes from each parent. [5] For a heterozygous parent (e.g., AaBbCc), there are 2³ = 8 possible gametes. [3, 5, 6] It then combines these gametes in an 8x8 grid to show all 64 potential offspring genotypes. [1] Based on this, it calculates the genotype and phenotype ratios. For a standard heterozygous cross (AaBbCc x AaBbCc), the expected phenotype ratio is 27:9:9:9:3:3:3:1. [8, 10]</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Charts */}
        <div className="flex-1 space-y-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateCross} className="btn btn-primary w-full btn-lg">
                 Generate Punnett Square
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter parental genotypes and click the button.</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                    <div className="tabs tabs-boxed">
                        <button className={`tab ${activeTab === 'punnett' ? 'tab-active' : ''}`} onClick={() => setActiveTab('punnett')}>Punnett Square</button> 
                        <button className={`tab ${activeTab === 'genotype' ? 'tab-active' : ''}`} onClick={() => setActiveTab('genotype')}>Genotype Ratio</button>
                        <button className={`tab ${activeTab === 'phenotype' ? 'tab-active' : ''}`} onClick={() => setActiveTab('phenotype')}>Phenotype Ratio</button>
                    </div>

                    <div className="mt-4">
                        {activeTab === 'punnett' && (
                             <div className="overflow-x-auto">
                                <table className="table table-fixed border-collapse border border-base-300 w-full text-center text-xs sm:text-sm">
                                    <thead className="bg-base-200">
                                        <tr>
                                            <th className="border border-base-300 p-1"></th>
                                            {results.gametes1.map((gamete: string, i: number) => <th key={i} className="font-mono p-1 border border-base-300">{gamete}</th>)}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {results.punnettSquare.map((row: string[], i: number) => (
                                            <tr key={i}>
                                                <th className="font-mono p-1 border border-base-300 bg-base-200">{results.gametes2[i]}</th>
                                                {row.map((geno: string, j: number) => <td key={j} className="font-mono p-1 border border-base-300">{geno}</td>)}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                         {(activeTab === 'genotype' || activeTab === 'phenotype') && (
                            <div className="h-96">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart 
                                        data={activeTab === 'genotype' ? results.genotypeRatio : results.phenotypeRatio}
                                        layout="vertical"
                                        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                                    >
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis type="number" domain={[0, 100]} unit="%"/>
                                        <YAxis type="category" dataKey="name" width={120} interval={0} tick={{fontSize: 12}}/>
                                        <Tooltip formatter={(value: number, name: string, props: { payload: { count: number } }) => [`${value.toFixed(2)}% (${props.payload.count}/${results.punnettSquare.flat().length})`, 'Frequency']} />
                                        <Legend />
                                        <Bar dataKey="value" name="Frequency (%)">
                                            {(activeTab === 'genotype' ? results.genotypeRatio : results.phenotypeRatio).map((entry: GenotypeRatio | PhenotypeRatio, index: number) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                            ))}
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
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