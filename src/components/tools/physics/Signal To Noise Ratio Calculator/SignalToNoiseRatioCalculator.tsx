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

type PowerUnit = 'W' | 'mW' | 'dBm';

// Main Component for the Signal-to-Noise Ratio Calculator
export default function SignalToNoiseRatioCalculator() {
  // --- State Management ---
  // Inputs
  const [signalPower, setSignalPower] = useState<number>(1);
  const [signalUnit, setSignalUnit] = useState<PowerUnit>('W');
  const [noisePower, setNoisePower] = useState<number>(0.1);
  const [noiseUnit, setNoiseUnit] = useState<PowerUnit>('W');

  // Outputs
  const [results, setResults] = useState({
    snrRatio: 0,
    snrDb: 0,
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // --- Helper function to convert any unit to Watts ---
  const convertToWatts = (power: number, unit: PowerUnit): number => {
      switch(unit) {
          case 'W': return power;
          case 'mW': return power / 1000;
          case 'dBm': return Math.pow(10, (power - 30) / 10);
          default: return 0;
      }
  }

  // --- Calculation Logic ---
  const calculateSnr = () => {
    // 1. Convert signal and noise power to a standard unit (Watts)
    const signalInWatts = convertToWatts(signalPower, signalUnit);
    const noiseInWatts = convertToWatts(noisePower, noiseUnit);

    // Validate inputs
    if (signalInWatts < 0 || noiseInWatts <= 0) {
      setIsCalculated(false);
      return;
    }

    // 2. Calculate SNR
    // SNR (ratio) = P_signal / P_noise
    const ratio = signalInWatts / noiseInWatts;
    // SNR (dB) = 10 * log10(P_signal / P_noise)
    const db = 10 * Math.log10(ratio);

    setResults({
      snrRatio: ratio,
      snrDb: db,
    });
    setIsCalculated(true);
  };
  
  // --- Data for Chart (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    
    const signalW = convertToWatts(signalPower, signalUnit);
    const noiseW = convertToWatts(noisePower, noiseUnit);

    return [
      { name: 'Signal Power', value: parseFloat(signalW.toPrecision(4)), unit: 'W' },
      { name: 'Noise Power', value: parseFloat(noiseW.toPrecision(4)), unit: 'W' },
    ];

  }, [isCalculated, signalPower, signalUnit, noisePower, noiseUnit]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setSignalPower(1);
    setSignalUnit('W');
    setNoisePower(0.1);
    setNoiseUnit('W');
    setResults({ snrRatio: 0, snrDb: 0 });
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
              <label className="label"><span className="label-text font-medium">Signal Power (P<sub>signal</sub>)</span></label>
              <div className="flex gap-2">
                <input type="number" value={signalPower} onChange={(e) => setSignalPower(Number(e.target.value))} className="input input-bordered flex-1" placeholder="e.g., 1"/>
                <select value={signalUnit} onChange={(e) => setSignalUnit(e.target.value as PowerUnit)} className="select select-bordered">
                  <option value="W">Watts (W)</option>
                  <option value="mW">Milliwatts (mW)</option>
                  <option value="dBm">dBm</option>
                </select>
              </div>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Noise Power (P<sub>noise</sub>)</span></label>
              <div className="flex gap-2">
                <input type="number" value={noisePower} onChange={(e) => setNoisePower(Number(e.target.value))} className="input input-bordered flex-1" placeholder="e.g., 0.1"/>
                <select value={noiseUnit} onChange={(e) => setNoiseUnit(e.target.value as PowerUnit)} className="select select-bordered">
                  <option value="W">Watts (W)</option>
                  <option value="mW">Milliwatts (mW)</option>
                  <option value="dBm">dBm</option>
                </select>
              </div>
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
              <div className="mb-2 mt-[-0.5rem]">
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start pl-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    About this tool
                </button>
              </div>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>The Signal-to-Noise Ratio (SNR) is a measure used in science and engineering that compares the level of a desired signal to the level of background noise. [1, 2, 3] It is a critical metric for the quality of communication channels, audio systems, and measurement instruments. [2]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>High SNR:</strong> A higher SNR value indicates a cleaner signal, with less interference from noise, which is desirable. [4]</li>
                            <li><strong>Decibels (dB):</strong> SNR is most often expressed in decibels (dB), a logarithmic scale that makes it easier to handle very large or small ratios. [5]</li>
                        </ul>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">SNR = P<sub>signal</sub> / P<sub>noise</sub></p>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">SNR (dB) = 10 × log₁₀(SNR)</p>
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
              <button onClick={calculateSnr} className="btn btn-primary w-full btn-lg">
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
                    <span className="text-base-content/70">SNR (Decibels):</span>
                    <span className="font-bold text-primary">{results.snrDb.toFixed(3)} dB</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">SNR (Ratio):</span>
                    <span className="font-semibold">{results.snrRatio.toLocaleString(undefined, { maximumFractionDigits: 2 })} : 1</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                 <h3 className="card-title text-base mb-2">Power Level Comparison</h3>
                <div className="h-72 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                         <BarChart data={chartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                           <CartesianGrid strokeDasharray="3 3" />
                           <XAxis dataKey="name" />
                           <YAxis 
                               label={{ value: 'Power (W)', angle: -90, position: 'insideLeft' }}
                               tickFormatter={(value) => new Intl.NumberFormat('en-US', { notation: 'compact', compactDisplay: 'short' }).format(value)}
                           />
                           <Tooltip formatter={(value: number, name, props) => [`${value.toLocaleString()} ${props.payload.unit}`]}/>
                           <Legend />
                           <Bar dataKey="value" name="Power in Watts">
                               {chartData.map((entry, index) => (
                                   <Cell key={`cell-${index}`} fill={index === 0 ? '#82ca9d' : '#ff7300'} />
                               ))}
                           </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}