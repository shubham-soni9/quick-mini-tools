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
  Cell
} from 'recharts';

// Main Component for the Annealing Temperature Calculator
export default function AnnealingTempCalculator() {
  // --- State Management ---
  // Inputs
  const [primerSequence, setPrimerSequence] = useState('AGTCATGCATGCATGCATGC');
  const [saltConcentration, setSaltConcentration] = useState<number>(50); // in mM

  // Outputs
  const [results, setResults] = useState({
    meltingTemp: 0,
    annealingTemp: 0,
    gcContent: 0,
    length: 0,
  });
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'temps' | 'gc_effect'>('temps');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateAnnealingTemp = () => {
    const sequence = primerSequence.toUpperCase().trim();
    
    // Validate sequence
    if (!/^[ATGC]+$/.test(sequence) && sequence) {
      setError('Invalid characters found. Please use only A, T, G, C.');
      setIsCalculated(false);
      return;
    }
    if (sequence.length < 8) {
       setError('Primer sequence should be at least 8 bases long.');
       setIsCalculated(false);
       return;
    }
    setError('');

    const length = sequence.length;
    const gcCount = (sequence.match(/[GC]/g) || []).length;
    const gcPercent = (gcCount / length) * 100;

    // Salt-adjusted formula for Melting Temperature (Tm)
    // Tm = 81.5 + 0.41 * (%GC) - 675 / N + 16.6 * log10([Na+])
    // Salt concentration is converted from mM to M by dividing by 1000
    const saltInMolar = saltConcentration / 1000;
    const meltingTemp = 81.5 + (0.41 * gcPercent) - (675 / length) + (16.6 * Math.log10(saltInMolar));

    // Annealing Temperature (Ta) is typically 3-5°C below Tm. We use 5°C. [2, 6]
    const annealingTemp = meltingTemp - 5;

    setResults({
      meltingTemp: parseFloat(meltingTemp.toFixed(2)),
      annealingTemp: parseFloat(annealingTemp.toFixed(2)),
      gcContent: parseFloat(gcPercent.toFixed(2)),
      length: length,
    });
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const tempComparisonData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Melting (Tm)', temperature: results.meltingTemp },
      { name: 'Annealing (Ta)', temperature: results.annealingTemp }
    ];
  }, [isCalculated, results]);

  const gcFluctuationData = useMemo(() => {
    if (!isCalculated) return [];
    const data = [];
    const primerLength = results.length > 0 ? results.length : 20;
    const saltInMolar = saltConcentration / 1000;

    for (let gc = 20; gc <= 80; gc += 5) {
      const tm = 81.5 + (0.41 * gc) - (675 / primerLength) + (16.6 * Math.log10(saltInMolar));
      data.push({
        gcContent: gc,
        meltingTemp: parseFloat(tm.toFixed(2)),
      });
    }
    return data;
  }, [isCalculated, results.length, saltConcentration]);


  // --- UI Helper Functions ---
  const clearAll = () => {
    setPrimerSequence('AGTCATGCATGCATGCATGC');
    setSaltConcentration(50);
    setResults({ meltingTemp: 0, annealingTemp: 0, gcContent: 0, length: 0 });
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
            <h2 className="card-title">Primer Details</h2>
            
            {/* Primer Sequence */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Primer DNA Sequence</span></label>
              <textarea 
                value={primerSequence} 
                onChange={(e) => setPrimerSequence(e.target.value)} 
                className="textarea textarea-bordered w-full font-mono"
                rows={3}
                placeholder="e.g., AGTCATGCATGC..."
              ></textarea>
            </div>
            
            {/* Salt Concentration */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Monovalent Cation [Na+] (mM)</span></label>
              <input type="number" value={saltConcentration} onChange={(e) => setSaltConcentration(Number(e.target.value))} className="input input-bordered w-full" />
              <label className="label">
                <span className="label-text-alt">Standard PCR buffer is often ~50 mM</span>
              </label>
            </div>
            
            {/* Action Buttons */}
            <div className="flex justify-end">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Clear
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
                        <p>This calculator estimates the melting temperature (Tm) and annealing temperature (Ta) of a PCR primer. [6] A successful PCR reaction requires primers to bind specifically to the template DNA, which occurs at the annealing temperature. [8]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Melting Temp (Tm):</strong> The temperature at which 50% of the DNA duplex dissociates to become single-stranded. [5]</li>
                            <li><strong>Annealing Temp (Ta):</strong> The optimal temperature for primers to bind. It's usually set 3-5°C below the Tm. [2, 6]</li>
                            <li><strong>For PCR with two primers:</strong> Calculate the Tm for each primer separately. Use the lower of the two Tm values to determine the final annealing temperature for your reaction. [8]</li>
                        </ul>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Tm = 81.5 + 0.41(%GC) - 675/N + 16.6*log10([Na+])</p>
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
              <button onClick={calculateAnnealingTemp} className="btn btn-primary w-full btn-lg">
                 Calculate
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter your primer details and click Calculate</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Melting Temp (Tm):</span>
                    <span className="font-bold text-primary">{results.meltingTemp.toFixed(2)} °C</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Annealing Temp (Ta):</span>
                    <span className="font-bold text-accent">{results.annealingTemp.toFixed(2)} °C</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Primer Length:</span>
                    <span className="font-semibold">{results.length} bp</span>
                  </div>
                   <div className="flex justify-between items-center">
                    <span className="text-base-content/70">GC Content:</span>
                    <span className="font-semibold">{results.gcContent.toFixed(2)} %</span>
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
                    <a className={`tab ${activeChart === 'temps' ? 'tab-active' : ''}`} onClick={() => setActiveChart('temps')}>Temperature Profile</a> 
                    <a className={`tab ${activeChart === 'gc_effect' ? 'tab-active' : ''}`} onClick={() => setActiveChart('gc_effect')}>GC Content Impact</a>
                  </div>
                
                <div className="h-72 mt-4">
                  {activeChart === 'temps' && (
                     <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={tempComparisonData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis unit="°C" />
                        <Tooltip formatter={(value) => `${value}°C`} />
                        <Bar dataKey="temperature" name="Temperature (°C)">
                            <Cell fill="hsl(var(--p))" />
                            <Cell fill="hsl(var(--a))" />
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  )}

                   {activeChart === 'gc_effect' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={gcFluctuationData} margin={{ top: 5, right: 20, left: -20, bottom: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="gcContent" unit="%" label={{ value: 'GC Content (%)', position: 'insideBottom', offset: -10 }}/>
                        <YAxis domain={['dataMin - 5', 'dataMax + 5']} unit="°C"/>
                        <Tooltip formatter={(value, name) => [`${value}°C`, 'Melting Temp']}/>
                        <Legend verticalAlign="top" />
                        <Line type="monotone" dataKey="meltingTemp" name={`Tm for a ${results.length}bp Primer`} stroke="hsl(var(--s))" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                      </LineChart>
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