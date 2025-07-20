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

// Main Component for the Doppler Effect Calculator
type DopplerEffectCalculatorProps = {
  initialSourceFreq?: number;
  initialObserverVel?: number;
};

export default function DopplerEffectCalculator({ 
  initialSourceFreq = 1000, 
  initialObserverVel = 0 
}: DopplerEffectCalculatorProps) {
  // --- State Management ---
  // Inputs
  const [sourceFrequency, setSourceFrequency] = useState<number>(initialSourceFreq); // in Hz
  const [sourceVelocity, setSourceVelocity] = useState<number>(20); // in m/s
  const [observerVelocity, setObserverVelocity] = useState<number>(initialObserverVel); // in m/s
  const [waveSpeed, setWaveSpeed] = useState<number>(343); // Speed of sound in air in m/s
  const [sourceDirection, setSourceDirection] = useState<'towards' | 'away'>('towards');
  const [observerDirection, setObserverDirection] = useState<'towards' | 'away'>('towards');

  // Outputs
  const [results, setResults] = useState({
    observedFrequency: 0,
    frequencyShift: 0,
    wavelengthShift: 0,
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'shift' | 'wave'>('shift');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateDopplerEffect = () => {
    // Validate inputs
    if (sourceFrequency <= 0 || waveSpeed <= 0) {
      setIsCalculated(false);
      return;
    }

    // Determine the sign for velocities based on direction.
    // Observer: + if towards, - if away.
    const v_o = observerDirection === 'towards' ? observerVelocity : -observerVelocity;
    // Source: - if towards, + if away.
    const v_s = sourceDirection === 'towards' ? -sourceVelocity : sourceVelocity;
    
    // Doppler effect formula: f' = f * (v + v_o) / (v + v_s)
    // where v is wave speed, v_o is observer velocity, v_s is source velocity.
    const numerator = waveSpeed + v_o;
    const denominator = waveSpeed + v_s;
    
    // Prevent division by zero if source is moving at the speed of the wave away from the observer
    if (denominator === 0) {
        // Handle this edge case, maybe by showing an error or infinity
        setResults({ observedFrequency: Infinity, frequencyShift: Infinity, wavelengthShift: Infinity });
        setIsCalculated(true);
        return;
    }

    const observedFreq = sourceFrequency * (numerator / denominator);
    const freqShift = observedFreq - sourceFrequency;

    const sourceWavelength = waveSpeed / sourceFrequency;
    const observedWavelength = waveSpeed / observedFreq;
    const waveShift = observedWavelength - sourceWavelength;

    setResults({
      observedFrequency: observedFreq,
      frequencyShift: freqShift,
      wavelengthShift: waveShift,
    });
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const comparisonData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Source', frequency: parseFloat(sourceFrequency.toFixed(2)) },
      { name: 'Observed', frequency: parseFloat(results.observedFrequency.toFixed(2)) }
    ];
  }, [isCalculated, results.observedFrequency, sourceFrequency]);

  const waveData = useMemo(() => {
    if (!isCalculated) return [];
    const data = [];
    const points = 100;
    const duration = 0.02; // 20ms of wave
    const sourcePeriod = 1 / sourceFrequency;
    const observedPeriod = 1 / results.observedFrequency;

    for (let i = 0; i <= points; i++) {
        const t = (i / points) * duration;
        data.push({
            time: t * 1000, // in ms
            sourceWave: Math.sin(2 * Math.PI * t / sourcePeriod),
            observedWave: Math.sin(2 * Math.PI * t / observedPeriod),
        });
    }
    return data;
  }, [isCalculated, results.observedFrequency, sourceFrequency]);


  // --- UI Helper Functions ---
  const clearAll = () => {
    setSourceFrequency(1000);
    setSourceVelocity(20);
    setObserverVelocity(10);
    setWaveSpeed(343);
    setSourceDirection('towards');
    setObserverDirection('towards');
    setResults({ observedFrequency: 0, frequencyShift: 0, wavelengthShift: 0 });
    setIsCalculated(false);
  };

  const getShiftType = () => {
    if (results.frequencyShift > 0) return { text: "Blueshift (Higher Pitch)", color: "text-blue-500" };
    if (results.frequencyShift < 0) return { text: "Redshift (Lower Pitch)", color: "text-red-500" };
    return { text: "No Shift", color: "text-base-content" };
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Input Parameters</h2>
            
            {/* Source Frequency */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Source Frequency (Hz)</span></label>
              <input type="number" value={sourceFrequency} onChange={(e) => setSourceFrequency(Number(e.target.value))} className="input input-bordered w-full" />
            </div>

            {/* Source Velocity & Direction */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Source Velocity (m/s)</span></label>
              <div className="flex gap-2">
                <input type="number" value={sourceVelocity} onChange={(e) => setSourceVelocity(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={sourceDirection} onChange={(e) => setSourceDirection(e.target.value as 'towards' | 'away')} className="select select-bordered">
                  <option value="towards">Towards Observer</option>
                  <option value="away">Away from Observer</option>
                </select>
              </div>
            </div>

            {/* Observer Velocity & Direction */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Observer Velocity (m/s)</span></label>
              <div className="flex gap-2">
                <input type="number" value={observerVelocity} onChange={(e) => setObserverVelocity(Number(e.target.value))} className="input input-bordered flex-1" />
                <select value={observerDirection} onChange={(e) => setObserverDirection(e.target.value as 'towards' | 'away')} className="select select-bordered">
                  <option value="towards">Towards Source</option>
                  <option value="away">Away from Source</option>
                </select>
              </div>
            </div>

            {/* Speed of Wave */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Speed of Wave in Medium (m/s)</span></label>
              <input type="number" value={waveSpeed} onChange={(e) => setWaveSpeed(Number(e.target.value))} className="input input-bordered w-full" />
              <label className="label">
                <span className="label-text-alt">Default is speed of sound in air (~343 m/s)</span>
              </label>
            </div>
            
            {/* Action Buttons */}
            <div className="flex justify-end">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Clear All
                </button>
            </div>

            {/* About Section */}
            <div className="form-control">
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    About this Tool
                </button>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>The Doppler Effect describes the change in frequency of a wave in relation to an observer who is moving relative to the wave source. It's commonly heard when a siren passes by.</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Blueshift:</strong> Frequency increases as the source and observer move closer.</li>
                            <li><strong>Redshift:</strong> Frequency decreases as they move apart.</li>
                        </ul>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">f' = f * (v + v_o) / (v + v_s)</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Charts */}
        <div className="flex-1 space-y-4">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateDopplerEffect} className="btn btn-primary w-full btn-lg">
                 Calculate
              </button>
              {!isCalculated && <p className="text-sm text-base-content/60 text-center mt-2">Enter parameters and click Calculate</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Observed Frequency:</span>
                    <span className="font-bold text-primary">{results.observedFrequency.toFixed(3)} Hz</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Frequency Shift:</span>
                    <span className={`font-semibold ${getShiftType().color}`}>{results.frequencyShift > 0 ? '+' : ''}{results.frequencyShift.toFixed(3)} Hz</span>
                  </div>
                   <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Wavelength Shift:</span>
                    <span className="font-semibold">{results.wavelengthShift > 0 ? '+' : ''}{results.wavelengthShift.toFixed(4)} m</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Result Type:</span>
                    <span className={`font-bold ${getShiftType().color}`}>{getShiftType().text}</span>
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
                    <a className={`tab ${activeChart === 'shift' ? 'tab-active' : ''}`} onClick={() => setActiveChart('shift')}>Frequency Shift</a> 
                    <a className={`tab ${activeChart === 'wave' ? 'tab-active' : ''}`} onClick={() => setActiveChart('wave')}>Wave Comparison</a>
                  </div>
                
                <div className="h-72 mt-4">
                  {activeChart === 'shift' && (
                     <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={comparisonData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip formatter={(value) => `${value} Hz`} />
                        <Legend />
                        <Bar dataKey="frequency" name="Frequency (Hz)">
                            {comparisonData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={index === 0 ? '#8884d8' : '#82ca9d'} />
                            ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  )}

                   {activeChart === 'wave' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={waveData} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="time" unit="ms" />
                        <YAxis domain={[-1.1, 1.1]}/>
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="sourceWave" name="Source Wave" stroke="#8884d8" strokeWidth={2} dot={false} />
                        <Line type="monotone" dataKey="observedWave" name="Observed Wave" stroke="#82ca9d" strokeWidth={2} dot={false} />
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