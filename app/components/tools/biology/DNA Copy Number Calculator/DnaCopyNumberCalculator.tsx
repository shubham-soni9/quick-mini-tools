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
  Label
} from 'recharts';

/**
 * A responsive and user-friendly calculator to determine the copy number of DNA or RNA.
 * It calculates the initial number of molecules from a given mass and length,
 * and also projects the amplified copy number after a specified number of PCR cycles.
 * The UI is built with DaisyUI and features interactive charts with Recharts.
 */
export default function DnaCopyNumberCalculator() {
  // --- State Management ---
  // Inputs
  const [nucleicAcidMass, setNucleicAcidMass] = useState(100); // in nanograms (ng)
  const [nucleicAcidLength, setNucleicAcidLength] = useState(500); // in base pairs (bp) or bases (nt)
  const [nucleicAcidType, setNucleicAcidType] = useState<'dsDNA' | 'ssDNA' | 'ssRNA'>('dsDNA');
  const [pcrCycles, setPcrCycles] = useState(30);
  const [pcrEfficiency, setPcrEfficiency] = useState(100); // in percent

  // Outputs
  const [results, setResults] = useState({
    initialCopies: 0,
    finalCopies: 0,
  });
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'amplification' | 'comparison'>('amplification');
  const [showAbout, setShowAbout] = useState(true);

  // --- Constants ---
  const AVOGADRO_CONSTANT = 6.022e23;
  const MW_PER_UNIT = {
    dsDNA: 650, // Average MW of a double-stranded base pair (g/mol/bp) [7]
    ssDNA: 330, // Average MW of a single-stranded DNA base (g/mol/nt) [8]
    ssRNA: 340, // Average MW of a single-stranded RNA base (g/mol/nt) [9]
  };

  // --- Calculation Logic ---
  const calculateCopyNumber = () => {
    // Input validation
    if (nucleicAcidMass <= 0 || nucleicAcidLength <= 0 || pcrCycles < 0 || pcrEfficiency < 0) {
      setError('All input values must be positive.');
      setIsCalculated(false);
      return;
    }

    // Formula: Copies = (Mass in g * Avogadro's Constant) / (Length * MW per base/bp) [6, 7]
    const massInGrams = nucleicAcidMass * 1e-9;
    const molecularWeight = nucleicAcidLength * MW_PER_UNIT[nucleicAcidType];
    const initialCopyNum = (massInGrams * AVOGADRO_CONSTANT) / molecularWeight;

    // PCR Amplification Formula: Final Copies = Initial Copies * (1 + Efficiency)^cycles [2]
    const efficiencyFactor = pcrEfficiency / 100;
    const finalCopyNum = initialCopyNum * Math.pow(1 + efficiencyFactor, pcrCycles);

    setResults({
      initialCopies: initialCopyNum,
      finalCopies: finalCopyNum,
    });
    setError('');
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const amplificationData = useMemo(() => {
    if (!isCalculated) return [];
    const data = [];
    const efficiencyFactor = pcrEfficiency / 100;
    for (let i = 0; i <= pcrCycles; i++) {
        data.push({
            cycle: i,
            copies: results.initialCopies * Math.pow(1 + efficiencyFactor, i),
        });
    }
    return data;
  }, [isCalculated, results.initialCopies, pcrCycles, pcrEfficiency]);

  const comparisonData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Initial', copies: results.initialCopies },
      { name: 'After PCR', copies: results.finalCopies }
    ];
  }, [isCalculated, results]);


  // --- UI Helper Functions ---
  const clearAll = () => {
    setNucleicAcidMass(100);
    setNucleicAcidLength(500);
    setNucleicAcidType('dsDNA');
    setPcrCycles(30);
    setPcrEfficiency(100);
    setResults({ initialCopies: 0, finalCopies: 0 });
    setError('');
    setIsCalculated(false);
  };
  
  const formatNumber = (num) => {
    if (num === 0) return '0';
    if (num < 1e3 && num > 1e-3) return num.toFixed(2);
    return num.toExponential(2);
  }

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Input Parameters</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Nucleic Acid Type</span></label>
              <select value={nucleicAcidType} onChange={(e) => setNucleicAcidType(e.target.value as 'dsDNA' | 'ssDNA' | 'ssRNA')} className="select select-bordered w-full">
                <option value="dsDNA">Double-Stranded DNA (dsDNA)</option>
                <option value="ssDNA">Single-Stranded DNA (ssDNA)</option>
                <option value="ssRNA">Single-Stranded RNA (ssRNA)</option>
              </select>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Amount of Nucleic Acid (ng)</span></label>
              <input type="number" value={nucleicAcidMass} onChange={(e) => setNucleicAcidMass(Number(e.target.value))} className="input input-bordered w-full" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Length ({nucleicAcidType === 'dsDNA' ? 'bp' : 'nt'})</span></label>
              <input type="number" value={nucleicAcidLength} onChange={(e) => setNucleicAcidLength(Number(e.target.value))} className="input input-bordered w-full" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Number of PCR Cycles</span></label>
              <input type="number" value={pcrCycles} onChange={(e) => setPcrCycles(Number(e.target.value))} className="input input-bordered w-full" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">PCR Efficiency (%)</span></label>
              <input type="number" value={pcrEfficiency} onChange={(e) => setPcrEfficiency(Number(e.target.value))} className="input input-bordered w-full" />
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
                        <p>This tool calculates the number of copies of a nucleic acid template in a sample, a crucial metric for applications like qPCR. [1, 10]</p>
                        <p>It first determines the initial copy number from the sample's mass and the template's length using Avogadro's constant. [6, 8] It then calculates the theoretical yield after PCR amplification. [2]</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Copies = (Mass × 6.022×10²³) / (Length × Avg. MW)</p>
                        <ul className="list-disc list-inside text-xs">
                           <li><strong>dsDNA MW:</strong> ~650 g/mol/bp. [7, 8]</li>
                           <li><strong>ssDNA MW:</strong> ~330 g/mol/nt. [8, 9]</li>
                           <li><strong>ssRNA MW:</strong> ~340 g/mol/nt. [9, 14]</li>
                        </ul>
                    </div>
                )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Charts */}
        <div className="flex-1 space-y-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateCopyNumber} className="btn btn-primary w-full btn-lg">
                 Calculate Copy Number
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter parameters and click Calculate</p>}
            </div>
          </div>

          {isCalculated && (
            <>
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Calculation Results</h3>
                  <div className="space-y-3 mt-2">
                    <div className="flex justify-between items-center text-lg">
                      <span className="text-base-content/70">Initial Copy Number:</span>
                      <span className="font-bold text-primary">{formatNumber(results.initialCopies)}</span>
                    </div>
                    <div className="divider my-0"></div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Copies After {pcrCycles} Cycles:</span>
                      <span className="font-semibold">{formatNumber(results.finalCopies)}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                   <div className="tabs tabs-boxed">
                      <a className={`tab ${activeChart === 'amplification' ? 'tab-active' : ''}`} onClick={() => setActiveChart('amplification')}>PCR Amplification Curve</a> 
                      <a className={`tab ${activeChart === 'comparison' ? 'tab-active' : ''}`} onClick={() => setActiveChart('comparison')}>Initial vs Final</a>
                    </div>
                  
                  <div className="h-72 mt-4">
                    {activeChart === 'amplification' && (
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={amplificationData} margin={{ top: 5, right: 30, left: 20, bottom: 20 }}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="cycle">
                            <Label value="PCR Cycle" offset={-15} position="insideBottom" />
                          </XAxis>
                          <YAxis scale="log" domain={['auto', 'auto']} tickFormatter={(tick) => tick.toExponential(0)}>
                            <Label value="Copy Number" angle={-90} position="insideLeft" />
                          </YAxis>
                          <Tooltip formatter={(value) => [formatNumber(value), 'Copies']} />
                          <Legend verticalAlign="top" />
                          <Line type="monotone" dataKey="copies" name="Amplified Copies" stroke="#8884d8" strokeWidth={2} dot={false} />
                        </LineChart>
                      </ResponsiveContainer>
                    )}

                   {activeChart === 'comparison' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={comparisonData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }} logScale={true}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis tickFormatter={(tick) => tick.toExponential(0)}/>
                        <Tooltip formatter={(value) => [formatNumber(value), "Copies"]} />
                        <Legend />
                        <Bar dataKey="copies" name="Copy Number">
                            <Cell fill="#8884d8" />
                            <Cell fill="#82ca9d" />
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  )}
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