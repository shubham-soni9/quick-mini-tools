"use client";

import { useState, useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';

// Main Component for the Amplitude Calculator
export default function AmplitudeCalculator() {
  // State for the input value and its type (e.g., Peak, RMS)
  const [inputValue, setInputValue] = useState<number>(10);
  const [inputType, setInputType] = useState<'peak' | 'peakToPeak' | 'rms' | 'average'>('peak');

  // State to hold the calculated results
  const [results, setResults] = useState({
    peak: 0,
    peakToPeak: 0,
    rms: 0,
    average: 0
  });

  // State to manage UI elements visibility
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'wave' | 'comparison'>('wave');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateAmplitude = () => {
    if (inputValue <= 0) {
      // Reset if input is invalid
      setIsCalculated(false);
      setResults({ peak: 0, peakToPeak: 0, rms: 0, average: 0 });
      return;
    }

    let peak = 0;

    // First, convert the input value to the Peak value, as it's the base for other calculations.
    switch (inputType) {
      case 'peak':
        peak = inputValue;
        break;
      case 'peakToPeak':
        peak = inputValue / 2;
        break;
      case 'rms':
        peak = inputValue / 0.707; // Vp = Vrms / 0.707
        break;
      case 'average':
        peak = inputValue / 0.637; // Vp = Vavg / 0.637
        break;
    }

    // Now, calculate all other values from the determined Peak value.
    const newResults = {
      peak: peak,
      peakToPeak: peak * 2,
      rms: peak * 0.707,
      average: peak * 0.637
    };

    setResults(newResults);
    setIsCalculated(true);
  };

  // --- Data for Charts ---
  // Memoize chart data to prevent recalculation on every render
  const sineWaveData = useMemo(() => {
    if (!isCalculated) return [];
    const data = [];
    // Generate points for one full cycle (2 * PI)
    for (let i = 0; i <= 360; i += 5) {
      const angle = i * (Math.PI / 180); // Convert degrees to radians
      data.push({
        angle: i,
        voltage: results.peak * Math.sin(angle)
      });
    }
    return data;
  }, [isCalculated, results.peak]);

  const comparisonData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Peak', value: parseFloat(results.peak.toFixed(3)) },
      { name: 'Peak-to-Peak', value: parseFloat(results.peakToPeak.toFixed(3)) },
      { name: 'RMS', value: parseFloat(results.rms.toFixed(3)) },
      { name: 'Average', value: parseFloat(results.average.toFixed(3)) }
    ];
  }, [isCalculated, results]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setInputValue(0);
    setInputType('peak');
    setResults({ peak: 0, peakToPeak: 0, rms: 0, average: 0 });
    setIsCalculated(false);
  };

  // Typed tooltip for waveform
  const WaveTooltip = ({
    active,
    payload,
    label
  }: {
    active?: boolean;
    payload?: Array<{value: number}>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-3 shadow-md rounded-md border border-gray-200 bg-base-100">
          <p className="font-semibold">{`Angle: ${label}°`}</p>
          <p className="text-sm text-info">
            {`Voltage: ${payload[0].value.toFixed(3)} V`}
          </p>
        </div>
      );
    }
    return null;
  };

  // Typed tooltip for comparison chart
  const ComparisonTooltip = ({
    active,
    payload,
    label
  }: {
    active?: boolean;
    payload?: Array<{value: number; name: string}>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-3 shadow-md rounded-md border border-gray-200 bg-base-100">
          <p className="font-semibold">{label}</p>
          <p className="text-sm text-info">
            {`Amplitude: ${payload[0].value.toFixed(3)} V`}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-4">
      {/* --- Main Grid Layout --- */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* --- Left Side: Input & About --- */}
        <div className="card bg-base-100 h-fit w-full lg:w-1/3">
          <div className="card-body space-y-4">
            <h2 className="card-title">Input Parameters</h2>

            {/* Input Value */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Input Value</span>
              </label>
              <input
                type="number"
                value={inputValue}
                onChange={(e) => setInputValue(Number(e.target.value))}
                placeholder="Enter value"
                className="input input-bordered w-full"
                min="0"
              />
            </div>

            {/* Input Type Selector */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content mr-2">Input Type</span>
              </label>
              <select
                value={inputType}
                onChange={(e) => setInputType(e.target.value as 'peak' | 'peakToPeak' | 'rms' | 'average')}
                className="select select-bordered"
              >
                <option value="peak">Peak (Vp)</option>
                <option value="peakToPeak">Peak-to-Peak (Vpp)</option>
                <option value="rms">RMS (Vrms)</option>
                <option value="average">Average (Vavg)</option>
              </select>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-2 mt-4">
              <button
                onClick={clearAll}
                className="btn btn-outline btn-sm gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                Clear
              </button>
            </div>

            {/* About Section */}
            <div className="form-control">
                <button
                    onClick={() => setShowAbout(!showAbout)}
                    className="btn btn-ghost btn-sm justify-start mt-4"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    About this Tool
                </button>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>An Amplitude Calculator helps convert between different measurements of a sine wave's amplitude. [5] For a symmetrical sine wave:</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Peak (Vp):</strong> The maximum voltage from the zero line. [15]</li>
                            <li><strong>Peak-to-Peak (Vpp):</strong> The full voltage between the positive and negative peaks (Vpp = 2 * Vp). [9]</li>
                            <li><strong>RMS (Vrms):</strong> The "effective" DC equivalent voltage. For a sine wave, Vrms = Vp * 0.707. [12]</li>
                            <li><strong>Average (Vavg):</strong> The average value over one half-cycle. For a sine wave, Vavg = Vp * 0.637. [12]</li>
                        </ul>
                    </div>
                )}
            </div>
          </div>
        </div>

        {/* --- Right Side: Results & Charts --- */}
        <div className="flex-1 space-y-4">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button
                onClick={calculateAmplitude}
                className="btn btn-primary w-full btn-lg"
                disabled={inputValue <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                Calculate Amplitude
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter an input value and click Calculate
                </p>
              )}
            </div>
          </div>

          {/* Results Summary - Shows after calculation */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculated Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Peak (Vp):</span>
                    <span className="font-bold text-primary">{results.peak.toFixed(3)} V</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Peak-to-Peak (Vpp):</span>
                    <span className="font-semibold">{results.peakToPeak.toFixed(3)} V</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">RMS (Vrms):</span>
                    <span className="font-semibold">{results.rms.toFixed(3)} V</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Average (Vavg):</span>
                    <span className="font-semibold">{results.average.toFixed(3)} V</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section - Shows after calculation */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                 <div className="tabs tabs-boxed">
                    <a className={`tab ${activeChart === 'wave' ? 'tab-active' : ''}`} onClick={() => setActiveChart('wave')}>Wave Form</a> 
                    <a className={`tab ${activeChart === 'comparison' ? 'tab-active' : ''}`} onClick={() => setActiveChart('comparison')}>Value Comparison</a>
                  </div>
                
                <div className="h-72 mt-4">
                  {activeChart === 'wave' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={sineWaveData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="angle" unit="°" />
                        <YAxis />
                        <Tooltip content={<WaveTooltip />} />
                        <Line type="monotone" dataKey="voltage" name="Sine Wave" stroke="#8884d8" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  )}

                  {activeChart === 'comparison' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={comparisonData} margin={{ top: 5, right: 20, left: 30, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="category" dataKey="name" />
                        <YAxis />
                        <Tooltip content={<ComparisonTooltip />} />
                        <Bar dataKey="value" name="Amplitude (V)" fill="#82ca9d" />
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