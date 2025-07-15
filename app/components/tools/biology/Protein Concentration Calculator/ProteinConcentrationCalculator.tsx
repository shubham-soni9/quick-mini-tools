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

// Main Component for the Protein Concentration Calculator
export default function ProteinConcentrationCalculator() {
  // --- State Management ---
  // Inputs
  const [absorbance, setAbsorbance] = useState<number>(0.5);
  const [method, setMethod] = useState<'coefficient' | 'standard'>('coefficient');
  
  // Method 1: Extinction Coefficient
  const [extinctionCoefficient, setExtinctionCoefficient] = useState<number>(66480); // Example: BSA Molar Extinction Coefficient
  const [molecularWeight, setMolecularWeight] = useState<number>(66.5); // Example: BSA MW in kDa
  const [pathLength, setPathLength] = useState<number>(1); // in cm

  // Method 2: Standard Assay
  const [standardAbsorptivity, setStandardAbsorptivity] = useState<number>(0.667); // E1% for BSA (A of 1mg/mL solution)

  // Outputs
  const [results, setResults] = useState({
    concentrationMgMl: 0,
    concentrationUgUl: 0,
    molarConcentration: 0, // in µM
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'curve' | 'units'>('curve');
  const [showAbout, setShowAbout] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // --- Calculation Logic ---
  const calculateConcentration = () => {
    // Validate inputs
    if (absorbance < 0 || pathLength <= 0) {
      setError("Absorbance and Path Length must be positive values.");
      setIsCalculated(false);
      return;
    }
    
    let concentration = 0;
    let molarConc = 0;

    if (method === 'coefficient') {
      if (extinctionCoefficient <= 0 || molecularWeight <= 0) {
        setError("Extinction Coefficient and Molecular Weight must be greater than zero for this method.");
        setIsCalculated(false);
        return;
      }
      // Beer-Lambert Law: A = ε * c * l
      // c (M) = A / (ε * l)
      const molarity = absorbance / (extinctionCoefficient * pathLength); // in mol/L
      // Convert MW from kDa to g/mol
      const mwInGramsPerMole = molecularWeight * 1000;
      // Conc (g/L) = Molarity (mol/L) * MW (g/mol)
      // Conc (mg/mL) = Conc (g/L)
      concentration = molarity * mwInGramsPerMole;
      molarConc = molarity * 1e6; // Convert mol/L to µmol/L (µM)
    } 
    else if (method === 'standard') {
      if (standardAbsorptivity <= 0) {
        setError("Standard Absorptivity must be greater than zero.");
        setIsCalculated(false);
        return;
      }
      // Conc (mg/mL) = Absorbance / (Absorptivity of 1mg/mL solution * path length)
      concentration = absorbance / (standardAbsorptivity * pathLength);
    }
    
    setError(null);
    setResults({
      concentrationMgMl: parseFloat(concentration.toFixed(2)),
      concentrationUgUl: parseFloat(concentration.toFixed(2)), // 1 mg/mL = 1 µg/µL
      molarConcentration: parseFloat(molarConc.toFixed(2)),
    });
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const standardCurveData = useMemo(() => {
    if (!isCalculated) return [];
    
    const maxConc = Math.max(2, results.concentrationMgMl * 1.5);
    const absorptivity = method === 'standard' ? standardAbsorptivity : (absorbance / results.concentrationMgMl);
    
    if (isNaN(absorptivity) || !isFinite(absorptivity)) return [];

    return [
      { concentration: 0, absorbance: 0 },
      { concentration: maxConc, absorbance: maxConc * absorptivity }
    ];
  }, [isCalculated, results, method, standardAbsorptivity, absorbance]);

  const unitComparisonData = useMemo(() => {
    if (!isCalculated) return [];
    const data = [
      { name: 'mg/mL', value: results.concentrationMgMl },
      { name: 'µg/µL', value: results.concentrationUgUl },
    ];
    if (method === 'coefficient' && results.molarConcentration > 0) {
      data.push({ name: 'µM', value: results.molarConcentration });
    }
    return data;
  }, [isCalculated, results, method]);


  // --- UI Helper Functions ---
  const clearAll = () => {
    setAbsorbance(0.5);
    setMethod('coefficient');
    setExtinctionCoefficient(66480);
    setMolecularWeight(66.5);
    setPathLength(1);
    setStandardAbsorptivity(0.667);
    setResults({ concentrationMgMl: 0, concentrationUgUl: 0, molarConcentration: 0 });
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
            <h2 className="card-title">Input Parameters</h2>
            
            {/* Calculation Method */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Calculation Method</span></label>
              <select value={method} onChange={(e) => setMethod(e.target.value as 'coefficient' | 'standard')} className="select select-bordered w-full">
                <option value="coefficient">Using Extinction Coefficient</option>
                <option value="standard">Using Standard (e.g., Bradford)</option>
              </select>
            </div>
            
            {/* Shared Inputs */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Absorbance (e.g., A₂₈₀ or A₅₉₅)</span></label>
              <input type="number" value={absorbance} onChange={(e) => setAbsorbance(Number(e.target.value))} className="input input-bordered w-full" />
            </div>
             <div className="form-control">
              <label className="label"><span className="label-text font-medium">Path Length (cm)</span></label>
              <input type="number" value={pathLength} onChange={(e) => setPathLength(Number(e.target.value))} className="input input-bordered w-full" />
            </div>

            {/* Conditional Inputs */}
            {method === 'coefficient' && (
              <>
                <div className="form-control">
                  <label className="label"><span className="label-text font-medium">Molar Extinction Coefficient (ε)</span></label>
                  <input type="number" value={extinctionCoefficient} onChange={(e) => setExtinctionCoefficient(Number(e.target.value))} className="input input-bordered w-full" />
                   <label className="label"><span className="label-text-alt">In units of M⁻¹cm⁻¹</span></label>
                </div>
                 <div className="form-control">
                  <label className="label"><span className="label-text font-medium">Molecular Weight (kDa)</span></label>
                  <input type="number" value={molecularWeight} onChange={(e) => setMolecularWeight(Number(e.target.value))} className="input input-bordered w-full" />
                </div>
              </>
            )}

            {method === 'standard' && (
               <div className="form-control">
                  <label className="label"><span className="label-text font-medium">Standard Absorptivity (E¹%)</span></label>
                  <input type="number" value={standardAbsorptivity} onChange={(e) => setStandardAbsorptivity(Number(e.target.value))} className="input input-bordered w-full" />
                  <label className="label"><span className="label-text-alt">Absorbance of a 1 mg/mL solution. Default is for BSA.</span></label>
                </div>
            )}
            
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
                        <p>This calculator determines protein concentration from spectrophotometric readings using two common methods.</p>
                        <strong className="text-base-content">1. Extinction Coefficient Method:</strong>
                        <p>Uses the Beer-Lambert law. Requires the protein's specific molar extinction coefficient (ε) and molecular weight (MW).</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Conc (mg/mL) = (A * MW) / (ε * path)</p>
                        <strong className="text-base-content">2. Standard Assay Method:</strong>
                        <p>Compares the sample's absorbance to a standard (like BSA). Requires the absorptivity of a 1 mg/mL standard solution (E¹%).</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Conc (mg/mL) = A / (E¹% * path)</p>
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
                    <span className="font-bold text-primary">{results.concentrationMgMl} mg/mL</span>
                  </div>
                   <div className="flex justify-between items-center text-md">
                     <span className="text-base-content/70"></span>
                    <span className="font-semibold text-primary/80">{results.concentrationUgUl} µg/µL</span>
                  </div>
                  {method === 'coefficient' && (
                    <>
                      <div className="divider my-0"></div>
                      <div className="flex justify-between items-center">
                        <span className="text-base-content/70">Molar Concentration:</span>
                        <span className="font-semibold">{results.molarConcentration} µM</span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                 <div className="tabs tabs-boxed">
                    <a className={`tab ${activeChart === 'curve' ? 'tab-active' : ''}`} onClick={() => setActiveChart('curve')}>Standard Curve</a> 
                    <a className={`tab ${activeChart === 'units' ? 'tab-active' : ''}`} onClick={() => setActiveChart('units')}>Unit Comparison</a>
                  </div>
                
                <div className="h-72 mt-4">
                  {activeChart === 'curve' && (
                     <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={standardCurveData} margin={{ top: 5, right: 20, left: 0, bottom: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis 
                          type="number" 
                          dataKey="concentration" 
                          name="Concentration" 
                          unit=" mg/mL" 
                          domain={[0, 'dataMax']}
                          label={{ value: 'Concentration (mg/mL)', position: 'insideBottom', offset: -10 }}/>
                        <YAxis 
                          domain={[0, 'dataMax']}
                          label={{ value: 'Absorbance', angle: -90, position: 'insideLeft' }}/>
                        <Tooltip />
                        <Line type="monotone" dataKey="absorbance" name="Standard Curve" stroke="#8884d8" strokeWidth={2} dot={false} />
                        <ReferenceDot 
                          x={results.concentrationMgMl} 
                          y={absorbance} 
                          r={5} 
                          fill="#82ca9d" 
                          stroke="white" 
                          ifOverflow="extendDomain" 
                          />
                      </LineChart>
                    </ResponsiveContainer>
                  )}

                   {activeChart === 'units' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={unitComparisonData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="value" name="Concentration Value">
                          {unitComparisonData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={index === 0 ? '#8884d8' : index === 1 ? '#82ca9d' : '#ffc658'} />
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