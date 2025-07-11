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
  ReferenceLine
} from 'recharts';

// Main Component for the qPCR Efficiency Calculator
export default function QpcrEfficiencyCalculator() {
  // --- State Management ---
  // Input
  const [slope, setSlope] = useState<number>(-3.32); // Ideal slope for 100% efficiency

  // Outputs
  const [results, setResults] = useState({
    efficiency: 0,
    amplificationFactor: 0,
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'curve' | 'gauge'>('curve');
  const [showAbout, setShowAbout] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // --- Calculation Logic ---
  const calculateEfficiency = () => {
    // Validate inputs
    if (slope >= 0) {
      setError("Slope must be a negative number.");
      setIsCalculated(false);
      return;
    }
    if (slope === 0) {
        setError("Slope cannot be zero.");
        setIsCalculated(false);
        return;
    }

    setError(null);

    // E = 10^(-1/slope)
    const amplificationFactor = Math.pow(10, (-1 / slope));

    // Efficiency (%) = (E - 1) * 100
    const efficiency = (amplificationFactor - 1) * 100;

    setResults({
      efficiency: parseFloat(efficiency.toFixed(2)),
      amplificationFactor: parseFloat(amplificationFactor.toFixed(2)),
    });
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const standardCurveData = useMemo(() => {
    if (!isCalculated || slope >= 0) return [];
    
    const data = [];
    const y_intercept = 38; // Assume a reasonable Ct intercept for visualization
    // Generate points for a representative standard curve line
    for (let logConc = 0; logConc <= 5; logConc++) {
        data.push({
            logConcentration: logConc,
            ctValue: parseFloat((slope * logConc + y_intercept).toFixed(2)),
        });
    }
    return data;
  }, [isCalculated, slope]);

  const efficiencyGaugeData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Efficiency', value: results.efficiency }
    ];
  }, [isCalculated, results.efficiency]);


  // --- UI Helper Functions ---
  const clearAll = () => {
    setSlope(-3.32);
    setResults({ efficiency: 0, amplificationFactor: 0 });
    setIsCalculated(false);
    setError(null);
  };

  const getEfficiencyStatus = () => {
    const { efficiency } = results;
    if (efficiency >= 90 && efficiency <= 110) {
      return { text: "Excellent", color: "text-success" };
    }
    if (efficiency >= 80 && efficiency < 90) {
      return { text: "Acceptable", color: "text-warning" };
    }
    if (efficiency > 110) {
      return { text: "Questionable (check for inhibitors)", color: "text-warning" };
    }
    // if (efficiency < 80)
    return { text: "Poor (check primers/reagents)", color: "text-error" };
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Input Parameter</h2>
            
            {/* Slope of the Standard Curve */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Slope of the Standard Curve</span></label>
              <input type="number" value={slope} onChange={(e) => setSlope(Number(e.target.value))} className="input input-bordered w-full" />
               <label className="label">
                <span className="label-text-alt">Obtained from plotting Ct values vs. log concentration.</span>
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
                        <p>This tool calculates qPCR reaction efficiency from the slope of a standard curve. An ideal efficiency is 100%, corresponding to a slope of -3.32.</p>
                        <p>The calculation is based on the formula:</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Efficiency (%) = (10^(-1/slope) - 1) * 100</p>
                         <ul className="list-disc list-inside">
                            <li><strong>90-110%:</strong> Excellent efficiency.</li>
                            <li><strong>&lt; 90%:</strong> Suboptimal, may indicate poor primer design or reagent issues.</li>
                            <li><strong>&gt; 110%:</strong> Suggests the presence of PCR inhibitors or pipetting errors.</li>
                        </ul>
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
              <button onClick={calculateEfficiency} className="btn btn-primary w-full btn-lg">
                 Calculate Efficiency
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter slope and click Calculate</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">PCR Efficiency:</span>
                    <span className={`font-bold text-primary ${getEfficiencyStatus().color}`}>{results.efficiency}%</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Amplification Factor (E):</span>
                    <span className="font-semibold">{results.amplificationFactor}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Assessment:</span>
                    <span className={`font-bold ${getEfficiencyStatus().color}`}>{getEfficiencyStatus().text}</span>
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
                    <a className={`tab ${activeChart === 'curve' ? 'tab-active' : ''}`} onClick={() => setActiveChart('curve')}>Standard Curve</a> 
                    <a className={`tab ${activeChart === 'gauge' ? 'tab-active' : ''}`} onClick={() => setActiveChart('gauge')}>Efficiency Gauge</a>
                  </div>
                
                <div className="h-72 mt-4">
                  {activeChart === 'curve' && (
                     <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={standardCurveData} margin={{ top: 5, right: 20, left: 0, bottom: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis 
                          type="number"
                          dataKey="logConcentration" 
                          name="Log Concentration"
                          label={{ value: 'Log Concentration (arbitrary units)', position: 'insideBottom', offset: -10 }}/>
                        <YAxis 
                          domain={['dataMin - 2', 'dataMax + 2']}
                          name="Ct Value"
                          label={{ value: 'Ct Value', angle: -90, position: 'insideLeft' }}/>
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="ctValue" name="Representative Curve" stroke="#8884d8" strokeWidth={2} dot={true} />
                      </LineChart>
                    </ResponsiveContainer>
                  )}

                   {activeChart === 'gauge' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={efficiencyGaugeData} layout="vertical" margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" domain={[0, 150]} unit="%"/>
                        <YAxis type="category" dataKey="name" hide/>
                        <Tooltip formatter={(value) => `${value}%`} />
                        <Legend />
                        <ReferenceLine x={100} stroke="green" strokeDasharray="3 3" label={{ value: "Ideal (100%)", position: "insideTop" }}/>
                        <ReferenceLine x={90} stroke="orange" strokeDasharray="3 3" />
                         <Bar dataKey="value" name="Calculated Efficiency (%)">
                             <Cell fill={getEfficiencyStatus().color === 'text-success' ? '#22c55e' : getEfficiencyStatus().color === 'text-warning' ? '#f59e0b' : '#ef4444'}/>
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