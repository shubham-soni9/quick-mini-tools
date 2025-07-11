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

// --- Helper Functions ---

/**
 * Sorts a two-letter allele pair, putting uppercase first.
 * e.g., "aA" -> "Aa"
 */
const sortAllelePair = (pair: string): string => {
  return pair.split('').sort((a, b) => {
    if (a.toLowerCase() === b.toLowerCase()) {
      return a < b ? -1 : 1; // 'A' comes before 'a'
    }
    return a.toLowerCase() < b.toLowerCase() ? -1 : 1;
  }).join('');
};


/**
 * Generates all possible unique gametes from a parent genotype.
 * e.g., "AaBb" -> ["AB", "Ab", "aB", "ab"]
 * e.g., "AABb" -> ["AB", "Ab"]
 */
const getGametes = (genotype: string): string[] => {
  const g = genotype;
  const gametes = [
    g[0] + g[2],
    g[0] + g[3],
    g[1] + g[2],
    g[1] + g[3],
  ];
  // Return only unique gametes
  return Array.from(new Set(gametes));
};

/**
 * Sorts a full offspring genotype for consistency.
 * e.g., "bAaB" -> "AaBb"
 */
const sortOffspringGenotype = (genotype: string): string => {
  const gene1 = sortAllelePair(genotype[0] + genotype[2]);
  const gene2 = sortAllelePair(genotype[1] + genotype[3]);
  return gene1 + gene2;
};

/**
 * Determines the phenotype from a genotype.
 * e.g., "AaBb" -> "Dominant/Dominant"
 */
const getPhenotype = (genotype: string): string => {
    // Check for dominant allele (uppercase) in the first gene pair
    const pheno1 = (genotype[0] === genotype[0].toUpperCase()) ? "Dominant" : "Recessive";
    // Check for dominant allele in the second gene pair
    const pheno2 = (genotype[2] === genotype[2].toUpperCase()) ? "Dominant" : "Recessive";

    return `${pheno1} / ${pheno2}`;
}

const PHENOTYPE_COLORS = ["#82ca9d", "#8884d8", "#ffc658", "#ff8042"];


// --- Main Component ---

export default function DihybridCrossCalculator() {
  // --- State Management ---
  const [parent1, setParent1] = useState<string>("AaBb");
  const [parent2, setParent2] = useState<string>("AaBb");

  const [results, setResults] = useState({
    punnettSquare: { gametes1: [], gametes2: [], grid: [[]] },
    genotypeRatio: {},
    phenotypeRatio: {},
    totalOffspring: 0,
  });

  const [isCalculated, setIsCalculated] = useState(false);
  const [activeTab, setActiveTab] = useState<'punnett' | 'phenotype' | 'genotype'>('punnett');
  const [showAbout, setShowAbout] = useState(true);
  const [error, setError] = useState<string | null>(null);


  // --- Calculation Logic ---
  const calculateDihybridCross = () => {
    // Validate inputs
    if (parent1.length !== 4 || parent2.length !== 4 || !/^[a-zA-Z]+$/.test(parent1) || !/^[a-zA-Z]+$/.test(parent2)) {
      setError("Please enter a valid 4-letter genotype for each parent (e.g., 'AaBb').");
      setIsCalculated(false);
      return;
    }
    setError(null);

    // 1. Get gametes for each parent
    const gametes1 = getGametes(parent1);
    const gametes2 = getGametes(parent2);

    // 2. Create Punnett square and list of all offspring
    const grid: string[][] = [];
    const allOffspring: string[] = [];
    const genotypeCounts: { [key: string]: number } = {};
    const phenotypeCounts: { [key: string]: number } = {};

    gametes1.forEach(g1 => {
      const row: string[] = [];
      gametes2.forEach(g2 => {
        const combined = g1 + g2;
        const sortedGeno = sortOffspringGenotype(combined);
        row.push(sortedGeno);
        allOffspring.push(sortedGeno);
      });
      grid.push(row);
    });

    // 3. Calculate genotype and phenotype ratios
    allOffspring.forEach(geno => {
        // Count genotypes
        genotypeCounts[geno] = (genotypeCounts[geno] || 0) + 1;
        // Count phenotypes
        const pheno = getPhenotype(geno);
        phenotypeCounts[pheno] = (phenotypeCounts[pheno] || 0) + 1;
    });

    setResults({
      punnettSquare: { gametes1, gametes2, grid },
      genotypeRatio: genotypeCounts,
      phenotypeRatio: phenotypeCounts,
      totalOffspring: allOffspring.length,
    });
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated) return { phenotype: [], genotype: [] };
    
    const phenotype = Object.entries(results.phenotypeRatio)
      .map(([name, count]) => ({ name, count, ratio: `${count}/${results.totalOffspring}` }))
      .sort((a,b) => b.count - a.count);

    const genotype = Object.entries(results.genotypeRatio)
      .map(([name, count]) => ({ name, count, ratio: `${count}/${results.totalOffspring}` }))
      .sort((a,b) => b.count - a.count);

    return { phenotype, genotype };
  }, [isCalculated, results]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setParent1("AaBb");
    setParent2("AaBb");
    setResults({ punnettSquare: { gametes1: [], gametes2: [], grid: [[]] }, genotypeRatio: {}, phenotypeRatio: {}, totalOffspring: 0 });
    setIsCalculated(false);
    setError(null);
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Parent Genotypes</h2>
            
            {/* Parent 1 Genotype */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Parent 1 Genotype</span></label>
              <input type="text" value={parent1} onChange={(e) => setParent1(e.target.value)} maxLength={4} className="input input-bordered w-full font-mono" />
            </div>

            {/* Parent 2 Genotype */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Parent 2 Genotype</span></label>
              <input type="text" value={parent2} onChange={(e) => setParent2(e.target.value)} maxLength={4} className="input input-bordered w-full font-mono" />
              <label className="label">
                <span className="label-text-alt">Enter a 4-letter genotype, e.g., "AaBb". Case matters.</span>
              </label>
            </div>
            
            {/* Action Buttons */}
            <div className="flex justify-end">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Clear All
                </button>
            </div>

            <div className="my-1"></div>
            {/* About Section */}
            <div className="form-control">
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    About this tool
                </button>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>A dihybrid cross involves two genes, and it is used to predict the genetic outcomes for the offspring of two parents.</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Genotype:</strong> The genetic makeup (e.g., AaBb).</li>
                            <li><strong>Phenotype:</strong> The observable traits (e.g., Dominant/Recessive).</li>
                            <li>This calculator assumes standard Mendelian inheritance where uppercase alleles are dominant over lowercase recessive alleles.</li>
                        </ul>
                        <p>The classic dihybrid cross between two heterozygous parents (AaBb x AaBb) results in a <strong>9:3:3:1</strong> phenotype ratio.</p>
                    </div>
                )}
            </div>
            <div className="my-1"></div>
          </div>
        </div>

        {/* Right Side: Results & Charts */}
        <div className="flex-1 space-y-4 lg:ml-4">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateDihybridCross} className="btn btn-primary w-full btn-lg">
                 Calculate Cross
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter parent genotypes and click Calculate</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Inheritance Ratios</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                    <div>
                        <h4 className="font-semibold mb-1">Phenotype Ratio</h4>
                        <ul className="list-disc list-inside text-sm">
                            {chartData.phenotype.map(p => <li key={p.name}>{p.count} - {p.name}</li>)}
                        </ul>
                    </div>
                     <div>
                        <h4 className="font-semibold mb-1">Genotype Ratio</h4>
                        <ul className="list-disc list-inside text-sm">
                             {chartData.genotype.map(g => <li key={g.name} className="font-mono">{g.count} - {g.name}</li>)}
                        </ul>
                    </div>
                </div>
              </div>
            </div>
          )}

          {/* Punnett Square & Charts Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                 <div className="tabs tabs-boxed">
                    <a className={`tab ${activeTab === 'punnett' ? 'tab-active' : ''}`} onClick={() => setActiveTab('punnett')}>Punnett Square</a> 
                    <a className={`tab ${activeTab === 'phenotype' ? 'tab-active' : ''}`} onClick={() => setActiveTab('phenotype')}>Phenotype Chart</a>
                    <a className={`tab ${activeTab === 'genotype' ? 'tab-active' : ''}`} onClick={() => setActiveTab('genotype')}>Genotype Chart</a>
                  </div>
                
                <div className="mt-4 overflow-x-auto">
                  {activeTab === 'punnett' && (
                     <table className="table table-bordered text-center w-full">
                        <thead>
                            <tr>
                                <th className="bg-base-200"></th>
                                {results.punnettSquare.gametes2.map((g, idx) => <th key={idx} className="font-mono bg-base-200">{g}</th>)}
                            </tr>
                        </thead>
                        <tbody>
                            {results.punnettSquare.gametes1.map((g1, rowIndex) => (
                                <tr key={rowIndex}>
                                    <th className="font-mono bg-base-200">{g1}</th>
                                    {results.punnettSquare.grid[rowIndex].map((offspring, colIndex) => (
                                        <td key={colIndex} className="font-mono">{offspring}</td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                     </table>
                  )}

                  <div className="h-72">
                    {activeTab === 'phenotype' && (
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartData.phenotype} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis allowDecimals={false} />
                                <Tooltip formatter={(value, name, props) => [`${value} (${props.payload.ratio})`, "Count"]}/>
                                <Legend formatter={(value) => "Phenotype Count"} />
                                <Bar dataKey="count">
                                    {chartData.phenotype.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={PHENOTYPE_COLORS[index % PHENOTYPE_COLORS.length]} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    )}

                    {activeTab === 'genotype' && (
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartData.genotype} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis allowDecimals={false} />
                                <Tooltip formatter={(value, name, props) => [`${value} (${props.payload.ratio})`, "Count"]}/>
                                <Legend formatter={(value) => "Genotype Count"} />
                                <Bar dataKey="count" fill="#8884d8" />
                            </BarChart>
                        </ResponsiveContainer>
                    )}
                   </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}