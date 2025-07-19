"use client";

import { useState, useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

// Main Component for the Angular Frequency Calculator
export default function AngularFrequencyCalculator() {
  // --- State Management ---
  // Inputs
  const [calculationMode, setCalculationMode] = useState<'frequency' | 'period'>('frequency');
  const [frequency, setFrequency] = useState<number>(1); // in Hz
  const [period, setPeriod] = useState<number>(1); // in s

  // Outputs
  const [results, setResults] = useState({
    angularFrequency: 0,
    calculatedValue: 0, // Will hold period if calc from freq, or freq if calc from period
  });

  // Chart data state - stores the values used for calculation
  const [chartCalculationData, setChartCalculationData] = useState({
    angularFrequency: 0,
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateAngularFrequency = () => {
    let omega = 0;
    let otherValue = 0;

    if (calculationMode === 'frequency') {
      if (frequency <= 0) {
        setIsCalculated(false);
        return;
      }
      // Formula: ω = 2 * π * f
      omega = 2 * Math.PI * frequency;
      // Also calculate the corresponding period T = 1/f
      otherValue = 1 / frequency;
    } else { // calculationMode === 'period'
      if (period <= 0) {
        setIsCalculated(false);
        return;
      }
      // Formula: ω = 2 * π / T
      omega = (2 * Math.PI) / period;
      // Also calculate the corresponding frequency f = 1/T
      otherValue = 1 / period;
    }

    setResults({
      angularFrequency: omega,
      calculatedValue: otherValue,
    });
    
    // Store the values used for calculation to prevent chart updates on input changes
    setChartCalculationData({
      angularFrequency: omega,
    });
    
    setIsCalculated(true);
  };

  // --- Data for Chart (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated || chartCalculationData.angularFrequency === 0) return [];
    
    const data = [];
    const points = 200;
    // The period T is 2π / ω
    const T = (2 * Math.PI) / chartCalculationData.angularFrequency;
    // Show two full cycles on the graph
    const duration = 2 * T;
    const timeInterval = duration / points;

    for (let i = 0; i <= points; i++) {
        const t = i * timeInterval;
        // Amplitude is A * sin(ωt) - we'll use A=1 for simplicity
        const amplitude = Math.sin(chartCalculationData.angularFrequency * t);
        
        data.push({
            time: parseFloat(t.toFixed(3)),
            amplitude: parseFloat(amplitude.toFixed(3)),
        });
    }
    return data;
  }, [isCalculated, chartCalculationData]);

  // Typed tooltip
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
          <p className="font-semibold">{`Time: ${label}s`}</p>
          <p className="text-sm text-info">
            {`Amplitude: ${payload[0].value.toFixed(3)}`}
          </p>
        </div>
      );
    }
    return null;
  };

  // Consolidated input handler
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const numericValue = Number(value);
    
    if (name === 'frequency') setFrequency(numericValue);
    else if (name === 'period') setPeriod(numericValue);
  };

  // --- UI Helper Functions ---
  const clearAll = () => {
    setFrequency(1);
    setPeriod(1);
    setResults({ angularFrequency: 0, calculatedValue: 0 });
    setChartCalculationData({
      angularFrequency: 0,
    });
    setIsCalculated(false);
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Input Parameter</h2>
            
            <div className="tabs tabs-boxed">
                <a className={`tab ${calculationMode === 'frequency' ? 'tab-active' : ''}`} onClick={() => setCalculationMode('frequency')}>From Frequency</a> 
                <a className={`tab ${calculationMode === 'period' ? 'tab-active' : ''}`} onClick={() => setCalculationMode('period')}>From Period</a>
            </div>

            {calculationMode === 'frequency' && (
              <div className="form-control">
                <label className="label"><span className="label-text font-medium">Frequency (f)</span></label>
                <div className="join w-full">
                  <input 
                    type="number"
                    name="frequency"
                    value={frequency}
                    onChange={handleInputChange}
                    className="input input-bordered join-item w-full"
                    placeholder="e.g., 1"
                  />
                  <span className="join-item btn btn-ghost">Hz</span>
                </div>
              </div>
            )}
            
            {calculationMode === 'period' && (
              <div className="form-control">
                <label className="label"><span className="label-text font-medium">Period (T)</span></label>
                <div className="join w-full">
                  <input 
                    type="number"
                    name="period"
                    value={period}
                    onChange={handleInputChange}
                    className="input input-bordered join-item w-full"
                    placeholder="e.g., 1"
                  />
                  <span className="join-item btn btn-ghost">s</span>
                </div>
              </div>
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
                        <p>Angular frequency (ω), also known as radial or circular frequency, is a scalar measure of rotation rate. [1, 2] It describes the angular displacement per unit of time and is a key concept in analyzing oscillations and waves. [1, 5, 9]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>From Frequency (f):</strong> Calculated as the frequency (in Hz) multiplied by 2π. [1, 8]</li>
                            <li><strong>From Period (T):</strong> Calculated as 2π divided by the period (in seconds). [3, 4, 7]</li>
                        </ul>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">ω = 2πf = 2π / T</p>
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
              <button onClick={calculateAngularFrequency} className="btn btn-primary w-full btn-lg">
                 Calculate
              </button>
              {!isCalculated && <p className="text-sm text-base-content/60 text-center mt-2">Enter a parameter and click Calculate</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Angular Frequency (ω):</span>
                    <span className="font-bold text-primary">{results.angularFrequency.toFixed(4)} rad/s</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">
                      {calculationMode === 'frequency' ? 'Calculated Period (T):' : 'Calculated Frequency (f):'}
                    </span>
                    <span className="font-semibold">{results.calculatedValue.toFixed(4)} {calculationMode === 'frequency' ? 's' : 'Hz'}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                 <h3 className="card-title text-base mb-2">Waveform Visualization</h3>
                <div className="h-72 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="time" unit="s" label={{ value: 'Time (s)', position: 'insideBottom', offset: -5 }}/>
                            <YAxis label={{ value: 'Amplitude', angle: -90, position: 'insideLeft' }} domain={[-1.1, 1.1]}/>
                            <Tooltip content={<WaveTooltip />} />
                            <Line type="monotone" dataKey="amplitude" name="Waveform (sin(ωt))" stroke="#8884d8" strokeWidth={2} dot={false} />
                        </LineChart>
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