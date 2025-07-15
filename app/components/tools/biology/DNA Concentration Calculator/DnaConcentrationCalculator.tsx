"use client";

import { useState, useMemo } from 'react';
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
  ReferenceDot
} from 'recharts';

// Main Component for the DNA Concentration Calculator
export default function DnaConcentrationCalculator() {
  // --- State Management ---
  // Inputs
  const [absorbance260, setAbsorbance260] = useState<number>(0.75);
  const [absorbance280, setAbsorbance280] = useState<number>(0.42);
  const [nucleicAcidType, setNucleicAcidType] = useState<'dsDNA' | 'ssDNA' | 'RNA' | 'Oligonucleotide'>('dsDNA');

  // Outputs
  const [results, setResults] = useState({
    concentration: 0, // in µg/mL
    purityRatio: 0,
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'spectrum' | 'comparison'>('spectrum');
  const [showAbout, setShowAbout] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Conversion factors (µg/mL per 1 A260 unit)
  const CONVERSION_FACTORS = useMemo(() => ({
    dsDNA: 50,
    ssDNA: 33,
    RNA: 40,
    Oligonucleotide: 33, // Typically single-stranded
  }), []);

  // --- Calculation Logic ---
  const calculateConcentration = () => {
    // Validate inputs
    if (absorbance260 < 0 || absorbance280 < 0) {
      setError("Absorbance values cannot be negative.");
      setIsCalculated(false);
      return;
    }
    
    // Avoid division by zero for purity ratio
    if (absorbance280 === 0 && absorbance260 > 0) {
      setError("A280 cannot be zero if A260 is non-zero. Purity cannot be calculated.");
      setIsCalculated(false);
      return;
    }
    
    setError(null);

    const factor = CONVERSION_FACTORS[nucleicAcidType];
    const calculatedConcentration = absorbance260 * factor;
    const calculatedPurityRatio = absorbance280 > 0 ? absorbance260 / absorbance280 : 0;

    setResults({
      concentration: parseFloat(calculatedConcentration.toFixed(2)),
      purityRatio: parseFloat(calculatedPurityRatio.toFixed(2)),
    });
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const spectrumData = useMemo(() => {
    if (!isCalculated) return [];
    // Idealized curve data
    return [
        { wavelength: 220, absorbance: results.purityRatio > 0 ? (absorbance260 / 1.5) * 0.7 : 0 },
        { wavelength: 230, absorbance: results.purityRatio > 0 ? (absorbance260 / 1.5) * 0.45 : 0 },
        { wavelength: 240, absorbance: results.purityRatio > 0 ? absorbance260 * 0.75 : 0 },
        { wavelength: 250, absorbance: results.purityRatio > 0 ? absorbance260 * 0.95 : 0 },
        { wavelength: 260, absorbance: absorbance260 },
        { wavelength: 270, absorbance: results.purityRatio > 0 ? absorbance260 * 0.8 : 0 },
        { wavelength: 280, absorbance: absorbance280 },
        { wavelength: 290, absorbance: results.purityRatio > 0 ? absorbance280 * 0.5 : 0 },
        { wavelength: 300, absorbance: results.purityRatio > 0 ? absorbance280 * 0.2 : 0 },
    ];
  }, [isCalculated, results, absorbance260, absorbance280]);
  
  const comparisonData = useMemo(() => {
    if (!isCalculated) return [];
    return Object.entries(CONVERSION_FACTORS).map(([type, factor]) => ({
      name: type,
      concentration: parseFloat((absorbance260 * factor).toFixed(2)),
    }));
  }, [isCalculated, absorbance260, CONVERSION_FACTORS]);


  // --- UI Helper Functions ---
  const clearAll = () => {
    setAbsorbance260(0.75);
    setAbsorbance280(0.42);
    setNucleicAcidType('dsDNA');
    setResults({ concentration: 0, purityRatio: 0 });
    setIsCalculated(false);
    setError(null);
  };

  const getPurityStatus = () => {
    const { purityRatio } = results;
    if (purityRatio === 0) return { text: "N/A", color: "text-base-content" };

    const isRna = nucleicAcidType === 'RNA';
    const pureMin = isRna ? 1.95 : 1.75;
    const pureMax = isRna ? 2.05 : 1.85;

    if (purityRatio >= pureMin && purityRatio <= pureMax) {
      return { text: "Pure Sample", color: "text-success" };
    }
    if (purityRatio < pureMin) {
      return { text: "Indicates protein contamination", color: "text-warning" };
    }
    // if (purityRatio > pureMax)
    return { text: "Indicates contamination or other issues", color: "text-warning" };
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Input Parameters</h2>
            
            {/* Absorbance at 260 nm */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Absorbance at 260 nm (A₂₆₀)</span></label>
              <input type="number" value={absorbance260} onChange={(e) => setAbsorbance260(Number(e.target.value))} className="input input-bordered w-full" />
            </div>

            {/* Absorbance at 280 nm */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Absorbance at 280 nm (A₂₈₀)</span></label>
              <input type="number" value={absorbance280} onChange={(e) => setAbsorbance280(Number(e.target.value))} className="input input-bordered w-full" />
               <label className="label">
                <span className="label-text-alt">Used for purity check (A₂₆₀/A₂₈₀ ratio)</span>
              </label>
            </div>

            {/* Type of Nucleic Acid */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Type of Nucleic Acid</span></label>
              <select value={nucleicAcidType} onChange={(e) => setNucleicAcidType(e.target.value as NucleicAcidType)} className="select select-bordered w-full">
                <option value="dsDNA">dsDNA (Double-stranded)</option>
                <option value="ssDNA">ssDNA (Single-stranded)</option>
                <option value="RNA">RNA</option>
                <option value="Oligonucleotide">Oligonucleotide</option>
              </select>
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
                        <p>This tool calculates the concentration of nucleic acids based on absorbance readings from a spectrophotometer, assuming a 1 cm path length.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Conc. (µg/mL) = A₂₆₀ × Factor</p>
                        <ul className="list-disc list-inside">
                            <li><strong>dsDNA Factor:</strong> 50</li>
                            <li><strong>ssDNA/Oligo Factor:</strong> 33</li>
                            <li><strong>RNA Factor:</strong> 40</li>
                        </ul>
                        <p>The <strong>A₂₆₀/A₂₈₀ ratio</strong> is used to assess purity. A ratio of ~1.8 is pure for DNA, and ~2.0 is pure for RNA. Lower ratios suggest protein contamination.</p>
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
              <button onClick={calculateConcentration} className="btn btn-primary w-full btn-lg">
                 Calculate Concentration
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter parameters and click Calculate</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Concentration:</span>
                    <span className="font-bold text-primary">{results.concentration} µg/mL</span>
                  </div>
                   <div className="flex justify-between items-center text-md">
                     <span className="text-base-content/70"></span>
                    <span className="font-semibold text-primary/80">{results.concentration} ng/µL</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">A₂₆₀/A₂₈₀ Purity Ratio:</span>
                    <span className="font-semibold">{results.purityRatio}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Purity Assessment:</span>
                    <span className={`font-bold ${getPurityStatus().color}`}>{getPurityStatus().text}</span>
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
                    <a className={`tab ${activeChart === 'spectrum' ? 'tab-active' : ''}`} onClick={() => setActiveChart('spectrum')}>Purity Spectrum</a> 
                    <a className={`tab ${activeChart === 'comparison' ? 'tab-active' : ''}`} onClick={() => setActiveChart('comparison')}>Type Comparison</a>
                  </div>
                
                <div className="h-72 mt-4">
                  {activeChart === 'spectrum' && (
                     <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={spectrumData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="wavelength" unit=" nm" name="Wavelength" />
                        <YAxis domain={[0, 'dataMax + 0.1']} />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="absorbance" name="Idealized Spectrum" stroke="#8884d8" strokeWidth={2} dot={false} />
                        <ReferenceDot x={260} y={absorbance260} r={5} fill="#82ca9d" stroke="white" ifOverflow="extendDomain" />
                        <ReferenceDot x={280} y={absorbance280} r={5} fill="#e67e22" stroke="white" ifOverflow="extendDomain" />
                      </LineChart>
                    </ResponsiveContainer>
                  )}

                   {activeChart === 'comparison' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={comparisonData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip formatter={(value) => `${value} µg/mL`} />
                        <Legend />
                        <Bar dataKey="concentration" name="Concentration (µg/mL)">
                          {comparisonData.map((entry) => (
                              <Cell key={`cell-${entry.name}`} fill={entry.name === nucleicAcidType ? '#82ca9d' : '#8884d8'} />
                          ))}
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