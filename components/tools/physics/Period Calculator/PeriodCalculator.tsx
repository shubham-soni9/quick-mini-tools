"use client";

import { useState, useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts';

// Main Component for the Period Calculator
export default function PeriodCalculator() {
  // --- State Management ---
  // Inputs
  const [calculationMode, setCalculationMode] = useState<'frequency' | 'wavelength'>('frequency');
  const [frequency, setFrequency] = useState<number>(2); // in Hz
  const [wavelength, setWavelength] = useState<number>(171.5); // in m
  const [waveSpeed, setWaveSpeed] = useState<number>(343); // in m/s

  // Outputs
  const [results, setResults] = useState({
    period: 0,
    calculatedValue: 0, // Holds wavelength if calc from freq, or freq if calc from wavelength
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'waveform' | 'relation'>('waveform');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculatePeriod = () => {
    let T = 0;
    let otherValue = 0;

    if (calculationMode === 'frequency') {
      if (frequency <= 0) {
        setIsCalculated(false);
        return;
      }
      // Formula: T = 1 / f
      T = 1 / frequency;
      // Also calculate corresponding wavelength: λ = v / f
      otherValue = waveSpeed / frequency;
    } else { // calculationMode === 'wavelength'
      if (wavelength <= 0 || waveSpeed <= 0) {
        setIsCalculated(false);
        return;
      }
      // Formula: T = λ / v
      T = wavelength / waveSpeed;
      // Also calculate corresponding frequency: f = 1 / T
      otherValue = 1 / T;
    }

    setResults({
      period: T,
      calculatedValue: otherValue,
    });
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const waveformData = useMemo(() => {
    if (!isCalculated || results.period === 0) return [];
    
    const data = [];
    const points = 200;
    // Show two full cycles on the graph
    const duration = 2 * results.period;
    const timeInterval = duration / points;

    for (let i = 0; i <= points; i++) {
        const t = i * timeInterval;
        // Amplitude is A * sin(2πt / T) - we'll use A=1
        const amplitude = Math.sin((2 * Math.PI * t) / results.period);
        
        data.push({
            time: parseFloat(t.toFixed(3)),
            amplitude: parseFloat(amplitude.toFixed(3)),
        });
    }
    return data;
  }, [isCalculated, results.period]);

  const relationData = useMemo(() => {
    if (!isCalculated) return [];

    const data = [];
    const points = 100;
    const currentFreq = calculationMode === 'frequency' ? frequency : results.calculatedValue;
    const maxFreq = currentFreq > 0 ? currentFreq * 2 : 10;
    const interval = maxFreq / points;

    for (let i = 1; i <= points; i++) {
        const f = i * interval;
        const T = 1 / f; // T = 1 / f
        data.push({
            frequency: parseFloat(f.toFixed(2)),
            period: parseFloat(T.toFixed(3)),
        });
    }
    return data;
  }, [isCalculated, frequency, results.calculatedValue, calculationMode]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setFrequency(2);
    setWavelength(171.5);
    setWaveSpeed(343);
    setResults({ period: 0, calculatedValue: 0 });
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
            
            <div className="tabs tabs-boxed">
                <a className={`tab ${calculationMode === 'frequency' ? 'tab-active' : ''}`} onClick={() => setCalculationMode('frequency')}>From Frequency</a> 
                <a className={`tab ${calculationMode === 'wavelength' ? 'tab-active' : ''}`} onClick={() => setCalculationMode('wavelength')}>From Wavelength</a>
            </div>

            {calculationMode === 'frequency' ? (
              <div className="form-control">
                <label className="label"><span className="label-text font-medium">Frequency (f)</span></label>
                <div className="join w-full">
                  <input type="number" value={frequency} onChange={(e) => setFrequency(Number(e.target.value))} className="input input-bordered join-item w-full" placeholder="e.g., 2"/>
                  <span className="join-item btn btn-ghost mr-2">Hz</span>
                </div>
              </div>
            ) : (
              <>
                <div className="form-control">
                  <label className="label"><span className="label-text font-medium">Wavelength (λ)</span></label>
                  <div className="join w-full">
                    <input type="number" value={wavelength} onChange={(e) => setWavelength(Number(e.target.value))} className="input input-bordered join-item w-full" placeholder="e.g., 171.5"/>
                    <span className="join-item btn btn-ghost mr-2">m</span>
                  </div>
                </div>
                <div className="form-control">
                  <label className="label"><span className="label-text font-medium">Speed of Wave (v)</span></label>
                  <div className="join w-full">
                    <input type="number" value={waveSpeed} onChange={(e) => setWaveSpeed(Number(e.target.value))} className="input input-bordered join-item w-full" placeholder="e.g., 343"/>
                    <span className="join-item btn btn-ghost mr-2">m/s</span>
                  </div>
                   <label className="label">
                    <span className="label-text-alt">Default is speed of sound in air (~343 m/s)</span>
                  </label>
                </div>
              </>
            )}

            {/* Action Buttons */}
            <div className="flex justify-end">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Clear All
                </button>
            </div>

            {/* About Section */}
            <div className="form-control">
              <div className="mb-2 mt-[-0.5rem]">
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start pl-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    About this tool
                </button>
              </div>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>The period (T) of a wave is the time it takes to complete one full cycle or oscillation. [1, 5, 8, 12] It is a fundamental property of periodic motion and is measured in units of time, such as seconds (s). [1, 7]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>From Frequency (f):</strong> The period is the reciprocal of the frequency. [1, 3, 6, 14] A high frequency corresponds to a short period, and vice-versa. [9, 10, 11]</li>
                            <li><strong>From Wavelength (λ):</strong> The period can be found by dividing the wavelength by the wave speed. [21, 22]</li>
                        </ul>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">T = 1 / f</p>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">T = λ / v</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Charts */}
        <div className="flex-1 flex flex-col gap-4">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculatePeriod} className="btn btn-primary w-full btn-lg">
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
                    <span className="text-base-content/70">Period (T):</span>
                    <span className="font-bold text-primary">{results.period.toFixed(3)} s</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">
                      {calculationMode === 'frequency' ? 'Calculated Wavelength (λ):' : 'Calculated Frequency (f):'}
                    </span>
                    <span className="font-semibold">{results.calculatedValue.toFixed(3)} {calculationMode === 'frequency' ? 'm' : 'Hz'}</span>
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
                    <a className={`tab ${activeChart === 'waveform' ? 'tab-active' : ''}`} onClick={() => setActiveChart('waveform')}>Waveform</a> 
                    <a className={`tab ${activeChart === 'relation' ? 'tab-active' : ''}`} onClick={() => setActiveChart('relation')}>T vs. f Relation</a>
                  </div>
                
                <div className="h-72 mt-4">
                   {activeChart === 'waveform' && (
                     <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={waveformData} margin={{ top: 5, right: 20, left: -10, bottom: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="time" unit="s" label={{ value: 'Time (s)', position: 'insideBottom', offset: -10 }}/>
                            <YAxis label={{ value: 'Amplitude', angle: -90, position: 'insideLeft' }} domain={[-1.1, 1.1]}/>
                            <Tooltip formatter={(value, name) => [typeof value === 'number' ? value.toFixed(3) : value, 'Amplitude']} />
                            <Legend verticalAlign="top"/>
                            <Line type="monotone" dataKey="amplitude" name="Waveform" stroke="#8884d8" strokeWidth={2} dot={false} />
                        </LineChart>
                    </ResponsiveContainer>
                   )}
                   {activeChart === 'relation' && (
                     <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={relationData} margin={{ top: 5, right: 30, left: 0, bottom: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="frequency" type="number" unit=" Hz" name="Frequency" domain={['dataMin', 'dataMax']} label={{ value: 'Frequency (Hz)', position: 'insideBottom', offset: -10 }}/>
                            <YAxis unit=" s" name="Period" label={{ value: 'Period (s)', angle: -90, position: 'insideLeft' }}/>
                            <Tooltip formatter={(value, name) => [`${value} ${name === 'frequency' ? 'Hz' : 's'}`]}/>
                            <Legend verticalAlign="top"/>
                            <Area type="monotone" dataKey="period" name="Period vs. Frequency" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.3}/>
                        </AreaChart>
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