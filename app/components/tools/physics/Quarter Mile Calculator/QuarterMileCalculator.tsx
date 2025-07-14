"use client";

import { useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

// --- TYPE DEFINITIONS ---
interface ICarSpecs {
  horsepower: number;
  weight: number;
  weightUnit: 'lbs' | 'kg';
}

interface IQuarterMileResults {
  time: number;
  trapSpeedMph: number;
  trapSpeedKph: number;
}

interface ISensitivityDataPoint {
  weight: number;
  time: number;
  speed: number;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    value: number;
    dataKey: string;
  }>;
  label?: string;
  unit?: string;
  valueName?: string;
  valueUnit?: string;
}

// --- CONSTANTS ---
const KG_TO_LBS_CONVERSION_FACTOR = 2.20462;

// --- MAIN COMPONENT ---
export default function QuarterMileCalculator() {
  // --- STATE MANAGEMENT ---
  const [specs, setSpecs] = useState<ICarSpecs>({
    horsepower: 450,
    weight: 3500,
    weightUnit: 'lbs'
  });

  const [results, setResults] = useState<IQuarterMileResults | null>(null);
  const [isCalculated, setIsCalculated] = useState<boolean>(false);
  const [sensitivityData, setSensitivityData] = useState<ISensitivityDataPoint[]>([]);
  const [activeChart, setActiveChart] = useState<'time' | 'speed'>('time');

  // --- CALCULATION LOGIC ---

  /**
   * Calculates Quarter Mile ET and Trap Speed based on the Moroso Power/Speed Formula.
   * Formula:
   * ET = 5.825 * (Weight / Horsepower)^(1/3)
   * Speed = 234 * (Horsepower / Weight)^(1/3)
   * Note: These formulas require weight in LBS.
   */
  const handleCalculate = () => {
    if (specs.horsepower <= 0 || specs.weight <= 0 || isNaN(specs.horsepower) || isNaN(specs.weight)) {
      // Prevent calculation with invalid inputs
      return;
    }

    const weightInLbs = specs.weightUnit === 'kg' ? specs.weight * KG_TO_LBS_CONVERSION_FACTOR : specs.weight;
    const powerToWeightRatio = weightInLbs / specs.horsepower;

    // Calculate core results
    const quarterMileTime = 5.825 * Math.pow(powerToWeightRatio, 1 / 3);
    const trapSpeedMph = 234 * Math.pow(1 / powerToWeightRatio, 1 / 3);
    const trapSpeedKph = trapSpeedMph * 1.60934;

    setResults({
      time: quarterMileTime,
      trapSpeedMph: trapSpeedMph,
      trapSpeedKph: trapSpeedKph
    });
    
    // Generate data for sensitivity analysis charts
    generateSensitivityData(specs.horsepower, weightInLbs);

    setIsCalculated(true);
  };

  /**
   * Generates data points for charts by varying the weight while keeping horsepower constant.
   * This shows the user how sensitive their results are to changes in weight.
   */
  const generateSensitivityData = (hp: number, baseWeightLbs: number) => {
    const data: ISensitivityDataPoint[] = [];
    // We'll create 11 data points, from -20% to +20% of the original weight
    for (let i = -5; i <= 5; i++) {
      const weightVariation = baseWeightLbs * (i * 0.04); // a 4% step
      const currentWeight = baseWeightLbs + weightVariation;
      const pwrRatio = currentWeight / hp;
      
      const time = 5.825 * Math.pow(pwrRatio, 1 / 3);
      const speed = 234 * Math.pow(1 / pwrRatio, 1 / 3);
      
      data.push({
        // Convert weight back to the user's selected unit for the chart's x-axis
        weight: Math.round(specs.weightUnit === 'kg' ? currentWeight / KG_TO_LBS_CONVERSION_FACTOR : currentWeight),
        time: parseFloat(time.toFixed(3)),
        speed: parseFloat(speed.toFixed(2)),
      });
    }
    setSensitivityData(data);
  };


  // --- UI HANDLERS ---
  const handleClear = () => {
    setSpecs({ horsepower: 0, weight: 0, weightUnit: 'lbs' });
    setResults(null);
    setIsCalculated(false);
    setSensitivityData([]);
  };

  const handleWeightUnitChange = (unit: 'lbs' | 'kg') => {
    setSpecs(prev => ({...prev, weightUnit: unit}));
  };

  // --- CUSTOM RECHARTS TOOLTIP COMPONENTS ---
  const CustomTooltip = ({ active, payload, label, unit, valueName, valueUnit }: CustomTooltipProps) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-3 shadow-lg rounded-md bg-base-100 border border-base-300">
          <p className="label font-bold">{`${label?.toLocaleString()} ${unit}`}</p>
          <p className="text-info font-semibold">{`${valueName}: ${payload[0].value} ${valueUnit}`}</p>
        </div>
      );
    }
    return null;
  };

  // --- RENDER ---
  return (
    <div className="w-full max-w-7xl mx-auto p-2 space-y-4">
      {/* Main container with two-column layout on large screens */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* --- Left Column: Inputs --- */}
        <div className="card bg-base-100 shadow-lg w-full lg:w-1/3 h-fit">
          <div className="card-body">
            <h2 className="card-title text-xl mb-4">Vehicle Specifications</h2>

            {/* Horsepower Input */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Engine Horsepower (HP)</span>
              </label>
              <input
                type="number"
                value={specs.horsepower || ''}
                onChange={(e) => {
                  const value = e.target.value === '' ? 0 : Number(e.target.value);
                  setSpecs({ ...specs, horsepower: value });
                }}
                placeholder="e.g., 450"
                className="input input-bordered w-full"
                min="1"
              />
              <label className="label">
                <span className="label-text-alt">The peak power output of the engine.</span>
              </label>
            </div>

            {/* Weight Input */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Vehicle Weight</span>
              </label>
              <div className="flex gap-2">
                 <input
                    type="number"
                    value={specs.weight || ''}
                    onChange={(e) => {
                      const value = e.target.value === '' ? 0 : Number(e.target.value);
                      setSpecs({ ...specs, weight: value });
                    }}
                    placeholder="e.g., 3500"
                    className="input input-bordered w-full"
                    min="1"
                  />
                  <div className="join">
                    <button 
                      className={`btn join-item ${specs.weightUnit === 'lbs' ? 'btn-primary' : ''}`}
                      onClick={() => handleWeightUnitChange('lbs')}
                    >
                      lbs
                    </button>
                    <button 
                      className={`btn join-item ${specs.weightUnit === 'kg' ? 'btn-primary' : ''}`}
                      onClick={() => handleWeightUnitChange('kg')}
                    >
                      kg
                    </button>
                  </div>
              </div>
               <label className="label">
                <span className="label-text-alt">Total vehicle weight including the driver.</span>
              </label>
            </div>
            
            {/* Action Buttons */}
            <div className="card-actions justify-end mt-4">
               <button onClick={handleClear} className="btn btn-ghost">
                Clear
              </button>
              <button
                onClick={handleCalculate}
                className="btn btn-primary w-full lg:w-auto"
                disabled={specs.horsepower <= 0 || specs.weight <= 0 || isNaN(specs.horsepower) || isNaN(specs.weight)}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                Calculate
              </button>
            </div>
          </div>
        </div>

        {/* --- Right Column: Results & Visuals --- */}
        <div className="w-full lg:w-2/3 space-y-4">
          
          {/* Results Display */}
          <div className="card bg-base-100 shadow-lg">
            <div className="card-body">
              <h2 className="card-title text-xl mb-2">Estimated Performance</h2>
              {!isCalculated ? (
                <div className="text-center py-8 text-base-content/60">
                  <p>Enter your vehicle&apos;s specs and click &quot;Calculate&quot; to see the results.</p>
                </div>
              ) : (
                <div className="stats stats-vertical lg:stats-horizontal shadow w-full">
                  <div className="stat">
                    <div className="stat-title">Quarter Mile Time</div>
                    <div className="stat-value text-primary">{results?.time.toFixed(3)}s</div>
                    <div className="stat-desc">Elapsed Time (ET)</div>
                  </div>
                  
                  <div className="stat">
                    <div className="stat-title">Trap Speed (MPH)</div>
                    <div className="stat-value text-secondary">{results?.trapSpeedMph.toFixed(2)}</div>
                    <div className="stat-desc">Miles Per Hour</div>
                  </div>
                  
                  <div className="stat">
                    <div className="stat-title">Trap Speed (KPH)</div>
                    <div className="stat-value">{results?.trapSpeedKph.toFixed(2)}</div>
                    <div className="stat-desc">Kilometers Per Hour</div>
                  </div>
                </div>
              )}
            </div>
          </div>
          
          {/* Charts Display */}
          {isCalculated && sensitivityData.length > 0 && (
            <div className="card bg-base-100 shadow-lg">
              <div className="card-body">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
                  <h2 className="card-title text-xl">Sensitivity Analysis</h2>
                  <div className="tabs tabs-boxed mt-2 sm:mt-0">
                    <a className={`tab ${activeChart === 'time' ? 'tab-active' : ''}`} onClick={() => setActiveChart('time')}>Time vs. Weight</a>
                    <a className={`tab ${activeChart === 'speed' ? 'tab-active' : ''}`} onClick={() => setActiveChart('speed')}>Speed vs. Weight</a>
                  </div>
                </div>

                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    {activeChart === 'time' ? (
                      <LineChart data={sensitivityData} margin={{ top: 5, right: 20, left: 0, bottom: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis 
                          dataKey="weight" 
                          name="Weight" 
                          label={{ value: `Weight (${specs.weightUnit})`, position: 'insideBottom', offset: -15 }}
                          tickFormatter={(value) => value.toLocaleString()}
                        />
                        <YAxis 
                          domain={['dataMin - 0.1', 'dataMax + 0.1']} 
                          label={{ value: 'Time (s)', angle: -90, position: 'insideLeft' }} 
                          tickFormatter={(value) => value.toFixed(2)}
                        />
                        <Tooltip content={<CustomTooltip unit={specs.weightUnit} valueName="Time" valueUnit="s" />} />
                        <Legend verticalAlign="top" height={36} />
                        <Line type="monotone" dataKey="time" name="Quarter Mile Time" stroke="#8884d8" strokeWidth={2} activeDot={{ r: 8 }} />
                      </LineChart>
                    ) : (
                      <LineChart data={sensitivityData} margin={{ top: 5, right: 20, left: 0, bottom: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis 
                          dataKey="weight" 
                          name="Weight" 
                          label={{ value: `Weight (${specs.weightUnit})`, position: 'insideBottom', offset: -15 }} 
                          tickFormatter={(value) => value.toLocaleString()}
                        />
                        <YAxis 
                          label={{ value: 'Speed (mph)', angle: -90, position: 'insideLeft' }} 
                          tickFormatter={(value) => value.toFixed(1)}
                        />
                        <Tooltip content={<CustomTooltip unit={specs.weightUnit} valueName="Speed" valueUnit="mph" />} />
                        <Legend verticalAlign="top" height={36} />
                        <Line type="monotone" dataKey="speed" name="Trap Speed" stroke="#82ca9d" strokeWidth={2} activeDot={{ r: 8 }} />
                      </LineChart>
                    )}
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* --- About Section --- */}
      <div className="card bg-base-100 shadow-lg">
        <div className="card-body prose max-w-none">
            <h2 className="card-title">About the Quarter Mile Calculator</h2>
            <p>
                The quarter-mile (402m) is a standard distance in drag racing used to measure a vehicle&apos;s acceleration performance. This calculator provides an <strong>estimate</strong> of the time (Elapsed Time or ET) and final speed (Trap Speed) a vehicle might achieve over this distance based on its power and weight.
            </p>
            <h3>How It Works</h3>
            <p>
                The calculation is based on the <strong>Moroso Power/Speed Formula</strong>, a widely recognized empirical formula developed by Dick Moroso. It provides a solid theoretical baseline by relating horsepower to weight:
            </p>
            <ul>
                <li><strong>Elapsed Time (ET) Formula:</strong> <code>ET = 5.825 * (Weight / Horsepower)^(1/3)</code></li>
                <li><strong>Trap Speed Formula:</strong> <code>Trap Speed = 234 * (Horsepower / Weight)^(1/3)</code></li>
            </ul>
            <h3>Important Considerations</h3>
            <p>
                This tool provides a simplified estimate. Real-world results are influenced by many other factors not included in this calculation, such as:
            </p>
            <ul>
                <li><strong>Traction:</strong> Tire type, suspension setup, and track conditions.</li>
                <li><strong>Drivetrain:</strong> Transmission type (manual/auto), gearing, and drivetrain loss.</li>
                <li><strong>Aerodynamics:</strong> The vehicle&apos;s drag coefficient becomes significant at higher speeds.</li>
                <li><strong>Environmental Conditions:</strong> Air density, temperature, and altitude.</li>
                <li><strong>Driver Skill:</strong> Reaction time and shifting efficiency.</li>
            </ul>
            <p>
                For the most accurate results, use the vehicle&apos;s total weight (including the driver and any cargo) and its peak horsepower at the wheels (WHP), if available.
            </p>
        </div>
      </div>
    </div>
  );
}