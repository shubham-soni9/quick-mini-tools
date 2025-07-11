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

/**
 * A user-friendly and mobile-responsive ligation calculator.
 * It determines the optimal mass of an insert for a cloning reaction based on the vector's properties and a desired molar ratio.
 * The interface is built with DaisyUI, and it features interactive charts created with Recharts.
 */
export default function LigationCalculator() {
  // --- State Management ---
  // Inputs
  const [vectorLength, setVectorLength] = useState(5000); // in base pairs (bp)
  const [vectorMass, setVectorMass] = useState(100);     // in nanograms (ng)
  const [insertLength, setInsertLength] = useState(1000); // in base pairs (bp)
  const [molarRatio, setMolarRatio] = useState(3);       // Insert:Vector molar ratio

  // Outputs
  const [results, setResults] = useState({
    insertMassNeeded: 0,
  });
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'mass' | 'length'>('mass');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateLigation = () => {
    // Input validation
    if (vectorLength <= 0 || vectorMass <= 0 || insertLength <= 0 || molarRatio <= 0) {
      setError('All input values must be positive.');
      setIsCalculated(false);
      return;
    }

    // Ligation formula: Insert Mass = (Vector Mass * Insert Length / Vector Length) * Molar Ratio [6, 9, 13]
    const insertMass = (vectorMass * (insertLength / vectorLength)) * molarRatio;

    setResults({
      insertMassNeeded: parseFloat(insertMass.toFixed(2)),
    });
    setError(''); // Clear previous errors
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized for performance) ---
  const massComparisonData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Vector', mass: vectorMass },
      { name: 'Insert', mass: results.insertMassNeeded }
    ];
  }, [isCalculated, results.insertMassNeeded, vectorMass]);

  const lengthComparisonData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Vector', length: vectorLength },
      { name: 'Insert', length: insertLength }
    ];
  }, [isCalculated, vectorLength, insertLength]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setVectorLength(5000);
    setVectorMass(100);
    setInsertLength(1000);
    setMolarRatio(3);
    setResults({ insertMassNeeded: 0 });
    setError('');
    setIsCalculated(false);
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Input Parameters</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Vector Length (bp)</span></label>
              <input type="number" value={vectorLength} onChange={(e) => setVectorLength(Number(e.target.value))} className="input input-bordered w-full" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Vector Mass (ng)</span></label>
              <input type="number" value={vectorMass} onChange={(e) => setVectorMass(Number(e.target.value))} className="input input-bordered w-full" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Insert Length (bp)</span></label>
              <input type="number" value={insertLength} onChange={(e) => setInsertLength(Number(e.target.value))} className="input input-bordered w-full" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Molar Ratio (Insert:Vector)</span></label>
              <input type="number" value={molarRatio} onChange={(e) => setMolarRatio(Number(e.target.value))} className="input input-bordered w-full" />
              <label className="label">
                <span className="label-text-alt">A 3:1 ratio is a common starting point. [4, 8, 11]</span>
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
                        <p>This calculator determines the required mass of an insert for a ligation reaction, a key step in molecular cloning. [13, 14] The goal is to join an insert DNA fragment into a vector (like a plasmid). [13]</p>
                        <p>Achieving an optimal molar ratio of insert to vector molecules is crucial for successful ligation. [13] This tool uses the following formula: [6, 9]</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Insert Mass = (Vector Mass × Insert Length / Vector Length) × Molar Ratio</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Charts */}
        <div className="flex-1 space-y-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateLigation} className="btn btn-primary w-full btn-lg">
                 Calculate Insert Mass
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter parameters and click Calculate</p>}
            </div>
          </div>

          {isCalculated && (
            <>
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Ligation Plan</h3>
                  <div className="space-y-3 mt-2">
                    <div className="flex justify-between items-center text-lg">
                      <span className="text-base-content/70">Required Insert Mass:</span>
                      <span className="font-bold text-primary">{results.insertMassNeeded.toLocaleString()} ng</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <div className="tabs tabs-boxed">
                      <button className={`tab ${activeChart === 'mass' ? 'tab-active' : ''}`} onClick={() => setActiveChart('mass')}>Mass Comparison</button> 
                      <button className={`tab ${activeChart === 'length' ? 'tab-active' : ''}`} onClick={() => setActiveChart('length')}>Length Comparison</button>
                    </div>
                  
                  <div className="h-72 mt-4">
                    {activeChart === 'mass' && (
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={massComparisonData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" />
                          <YAxis unit=" ng"/>
                          <Tooltip formatter={(value, name) => [`${(value as number).toLocaleString()} ng`, typeof name === 'string' ? name.charAt(0).toUpperCase() + name.slice(1) : name]} />
                          <Legend />
                          <Bar dataKey="mass" name="Mass (ng)">
                              <Cell fill="#8884d8" />
                              <Cell fill="#82ca9d" />
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    )}

                    {activeChart === 'length' && (
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={lengthComparisonData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" />
                          <YAxis label={{ value: 'Base Pairs (bp)', angle: -90, position: 'insideLeft' }}/>
                          <Tooltip formatter={(value) => [`${(value as number).toLocaleString()} bp`, 'Length']} />
                          <Legend />
                          <Bar dataKey="length" name="Length (bp)">
                              <Cell fill="#f97316" />
                              <Cell fill="#a855f7" />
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