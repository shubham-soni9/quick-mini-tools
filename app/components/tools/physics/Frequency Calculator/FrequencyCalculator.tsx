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

// Main Component for the Frequency Calculator
export default function FrequencyCalculator() {
  // --- State Management ---
  // Inputs
  const [calculationMode, setCalculationMode] = useState<'period' | 'wavelength'>('period');
  const [period, setPeriod] = useState<number>(0.5); // in s
  const [wavelength, setWavelength] = useState<number>(343); // in m
  const [waveSpeed, setWaveSpeed] = useState<number>(343); // in m/s

  // Outputs
  const [results, setResults] = useState({
    frequency: 0,
    calculatedValue: 0, // Holds wavelength if calc from period, or period if calc from wavelength
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'waveform' | 'relation'>('waveform');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateFrequency = () => {
    let freq = 0;
    let otherValue = 0;

    if (calculationMode === 'period') {
      if (period <= 0) {
        setIsCalculated(false);
        return;
      }
      // Formula: f = 1 / T
      freq = 1 / period;
      // Also calculate corresponding wavelength: λ = v / f
      otherValue = waveSpeed / freq;
    } else { // calculationMode === 'wavelength'
      if (wavelength <= 0 || waveSpeed <= 0) {
        setIsCalculated(false);
        return;
      }
      // Formula: f = v / λ
      freq = waveSpeed / wavelength;
      // Also calculate corresponding period: T = 1 / f
      otherValue = 1 / freq;
    }

    setResults({
      frequency: freq,
      calculatedValue: otherValue,
    });
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const waveformData = useMemo(() => {
    if (!isCalculated || results.frequency === 0) return [];
    
    const data = [];
    const points = 200;
    // The period T is 1 / f
    const T = 1 / results.frequency;
    // Show two full cycles
    const duration = 2 * T;
    const timeInterval = duration / points;

    for (let i = 0; i <= points; i++) {
        const t = i * timeInterval;
        // Amplitude is A * sin(2πft) - we'll use A=1
        const amplitude = Math.sin(2 * Math.PI * results.frequency * t);
        
        data.push({
            time: parseFloat(t.toFixed(3)),
            amplitude: parseFloat(amplitude.toFixed(3)),
        });
    }
    return data;
  }, [isCalculated, results.frequency]);

  const relationData = useMemo(() => {
    if (!isCalculated || waveSpeed <= 0) return [];

    const data = [];
    const points = 100;
    const currentFreq = results.frequency;
    const maxFreq = currentFreq * 2;
    const interval = maxFreq / points;

    for (let i = 1; i <= points; i++) {
        const f = i * interval;
        const l = waveSpeed / f; // λ = v / f
        data.push({
            frequency: parseFloat(f.toFixed(2)),
            wavelength: parseFloat(l.toFixed(2)),
        });
    }
    return data;
  }, [isCalculated, results.frequency, waveSpeed]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setPeriod(0.5);
    setWavelength(343);
    setWaveSpeed(343);
    setResults({ frequency: 0, calculatedValue: 0 });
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
                <a className={`tab ${calculationMode === 'period' ? 'tab-active' : ''}`} onClick={() => setCalculationMode('period')}>From Period</a> 
                <a className={`tab ${calculationMode === 'wavelength' ? 'tab-active' : ''}`} onClick={() => setCalculationMode('wavelength')}>From Wavelength</a>
            </div>

            {calculationMode === 'period' ? (
              <div className="form-control">
                <label className="label"><span className="label-text font-medium">Period (T)</span></label>
                <div className="join w-full">
                  <input type="number" value={period} onChange={(e) => setPeriod(Number(e.target.value))} className="input input-bordered join-item w-full" placeholder="e.g., 0.5"/>
                  <span className="join-item btn btn-ghost mr-2">s</span>
                </div>
              </div>
            ) : (
              <>
                <div className="form-control">
                  <label className="label"><span className="label-text font-medium">Wavelength (λ)</span></label>
                  <div className="join w-full">
                    <input type="number" value={wavelength} onChange={(e) => setWavelength(Number(e.target.value))} className="input input-bordered join-item w-full" placeholder="e.g., 343"/>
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
                        <p>Frequency is the number of occurrences of a repeating event per unit of time. [1, 2, 7] In physics, it's used to describe oscillations and waves. [2, 7] It is measured in Hertz (Hz), equivalent to one event per second. [2, 3]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>From Period (T):</strong> Frequency is the reciprocal of the period (the duration of one cycle). [4, 6]</li>
                            <li><strong>From Wavelength (λ):</strong> Frequency is the wave's speed divided by its wavelength. [5, 8]</li>
                        </ul>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">f = 1 / T</p>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">f = v / λ</p>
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
              <button onClick={calculateFrequency} className="btn btn-primary w-full btn-lg">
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
                    <span className="text-base-content/70">Frequency (f):</span>
                    <span className="font-bold text-primary">{results.frequency.toFixed(3)} Hz</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">
                      {calculationMode === 'period' ? 'Calculated Wavelength (λ):' : 'Calculated Period (T):'}
                    </span>
                    <span className="font-semibold">{results.calculatedValue.toFixed(3)} {calculationMode === 'period' ? 'm' : 's'}</span>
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
                    <a className={`tab ${activeChart === 'relation' ? 'tab-active' : ''}`} onClick={() => setActiveChart('relation')}>f vs. λ Relation</a>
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
                            <YAxis unit=" m" name="Wavelength" label={{ value: 'Wavelength (m)', angle: -90, position: 'insideLeft' }}/>
                            <Tooltip formatter={(value, name) => [`${value} ${name === 'frequency' ? 'Hz' : 'm'}`]}/>
                            <Legend verticalAlign="top"/>
                            <Area type="monotone" dataKey="wavelength" name="Wavelength vs. Frequency" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.3}/>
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