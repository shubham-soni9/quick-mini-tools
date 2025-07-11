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
 * A responsive and user-friendly cell dilution calculator.
 * It calculates the necessary volumes for diluting a stock cell suspension
 * to a desired final concentration and volume using the C1V1 = C2V2 formula.
 * The user interface is built with DaisyUI and features interactive charts with Recharts.
 */
export default function CellDilutionCalculator() {
  // --- State Management ---
  // Inputs
  const [initialConcentration, setInitialConcentration] = useState(1e6); // Default: 1,000,000 cells/mL
  const [finalConcentration, setFinalConcentration] = useState(5e4);   // Default: 50,000 cells/mL
  const [finalVolume, setFinalVolume] = useState(10);                   // Default: 10 mL

  // Outputs
  const [results, setResults] = useState({
    initialVolumeNeeded: 0,
    diluentVolumeNeeded: 0,
  });
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'volume' | 'concentration'>('volume');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateDilution = () => {
    // Input validation
    if (initialConcentration <= 0 || finalConcentration < 0 || finalVolume <= 0) {
      setError('All input values must be positive.');
      setIsCalculated(false);
      return;
    }
    if (initialConcentration < finalConcentration) {
      setError('Initial concentration must be greater than or equal to the final concentration.');
      setIsCalculated(false);
      return;
    }

    // Dilution formula: C1V1 = C2V2  => V1 = (C2 * V2) / C1. [1, 3]
    const v1 = (finalConcentration * finalVolume) / initialConcentration;
    const diluentVolume = finalVolume - v1;

    setResults({
      initialVolumeNeeded: parseFloat(v1.toFixed(2)),
      diluentVolumeNeeded: parseFloat(diluentVolume.toFixed(2)),
    });
    setError(''); // Clear previous errors on successful calculation
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized for performance) ---
  const volumeCompositionData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Stock', volume: results.initialVolumeNeeded },
      { name: 'Diluent', volume: results.diluentVolumeNeeded }
    ];
  }, [isCalculated, results]);

  const concentrationComparisonData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Initial', concentration: initialConcentration },
      { name: 'Final', concentration: finalConcentration }
    ];
  }, [isCalculated, initialConcentration, finalConcentration]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setInitialConcentration(1e6);
    setFinalConcentration(5e4);
    setFinalVolume(10);
    setResults({ initialVolumeNeeded: 0, diluentVolumeNeeded: 0 });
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
              <label className="label"><span className="label-text font-medium">Initial Concentration (cells/mL)</span></label>
              <input type="number" value={initialConcentration} onChange={(e) => setInitialConcentration(Number(e.target.value))} className="input input-bordered w-full" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Desired Final Concentration (cells/mL)</span></label>
              <input type="number" value={finalConcentration} onChange={(e) => setFinalConcentration(Number(e.target.value))} className="input input-bordered w-full" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Desired Final Volume (mL)</span></label>
              <input type="number" value={finalVolume} onChange={(e) => setFinalVolume(Number(e.target.value))} className="input input-bordered w-full" />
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
                        <p>This calculator helps determine the volumes needed to dilute a stock cell suspension to a desired final concentration and volume, a common task in biology labs. [12]</p>
                        <p>It uses the fundamental dilution formula: [10]</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">C₁V₁ = C₂V₂</p>
                        <ul className="list-disc list-inside text-xs">
                            <li><strong>C₁</strong>: Initial concentration of your stock. [4]</li>
                            <li><strong>V₁</strong>: Initial volume of your stock to use (this is calculated). [4]</li>
                            <li><strong>C₂</strong>: Desired final concentration. [4]</li>
                            <li><strong>V₂</strong>: Desired final volume. [4]</li>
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
              <button onClick={calculateDilution} className="btn btn-primary w-full btn-lg">
                 Calculate Dilution
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter parameters and click Calculate</p>}
            </div>
          </div>

          {isCalculated && (
            <>
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Dilution Plan</h3>
                  <div className="space-y-3 mt-2">
                    <div className="flex justify-between items-center text-lg">
                      <span className="text-base-content/70">Stock Volume to Add:</span>
                      <span className="font-bold text-primary">{results.initialVolumeNeeded.toLocaleString()} mL</span>
                    </div>
                    <div className="divider my-0"></div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Diluent Volume to Add:</span>
                      <span className="font-semibold">{results.diluentVolumeNeeded.toLocaleString()} mL</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Total Final Volume:</span>
                      <span className="font-semibold">{Number(finalVolume.toFixed(2)).toLocaleString()} mL</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <div className="tabs tabs-boxed">
                      <button className={`tab ${activeChart === 'volume' ? 'tab-active' : ''}`} onClick={() => setActiveChart('volume')}>Volume Composition</button> 
                      <button className={`tab ${activeChart === 'concentration' ? 'tab-active' : ''}`} onClick={() => setActiveChart('concentration')}>Concentration Change</button>
                    </div>
                  
                  <div className="h-72 mt-4">
                    {activeChart === 'volume' && (
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={volumeCompositionData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" />
                          <YAxis unit=" mL"/>
                          <Tooltip
                            formatter={(value: number | string) => [
                              `${Number(value).toLocaleString()} mL`,
                              "Volume"
                            ]}
                          />
                          <Legend />
                          <Bar dataKey="volume" name="Volume (mL)">
                              <Cell fill="#3b82f6" />
                              <Cell fill="#84cc16" />
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    )}

                    {activeChart === 'concentration' && (
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={concentrationComparisonData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" />
                          <YAxis tickFormatter={(tick) => tick.toExponential(0)} label={{ value: 'cells/mL', angle: -90, position: 'insideLeft' }} />
                          <Tooltip formatter={(value) => [`${(value as number).toLocaleString()} cells/mL`, 'Concentration']} />
                          <Legend />
                          <Bar dataKey="concentration" name="Concentration">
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