"use client";

import { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
  Label
} from 'recharts';

export default function SoilMicrobialActivityCalculator() {
  // --- State Management ---
  // Inputs
  const [co2Evolved, setCo2Evolved] = useState<number>(10); // mg CO2
  const [soilMass, setSoilMass] = useState<number>(100); // grams
  const [incubationTime, setIncubationTime] = useState<number>(24); // hours
  const [temperature, setTemperature] = useState<number>(25); // °C (for context)
  const [moisture, setMoisture] = useState<number>(60); // % (for context)

  // Outputs
  const [results, setResults] = useState({
    microbialRespirationRate: 0,
    activityLevel: 'Low',
  });
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);
  const [respirationData, setRespirationData] = useState<Array<{name: string, value: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  // --- Calculation Logic (Simplified for Demonstration) ---
  const calculateMicrobialActivity = async () => {
    // Validate inputs
    if (co2Evolved <= 0 || soilMass <= 0 || incubationTime <= 0) {
      setError('CO2 Evolved, Soil Mass, and Incubation Time must be positive numbers.');
      setIsCalculated(false);
      setRespirationData([]);
      setIsChartLoading(false);
      return;
    }
    setError('');

    // Convert soil mass from g to kg
    const soilMass_kg = soilMass / 1000;
    // Convert incubation time from hours to days
    const incubationTime_days = incubationTime / 24;

    // Conversion factor from CO2 to Carbon (12.011 / 44.01)
    const co2ToCarbonFactor = 12.011 / 44.01;

    // Microbial Respiration Rate (mg CO2-C / kg soil / day)
    const microbialRespirationRate = (co2Evolved * co2ToCarbonFactor) / (soilMass_kg * incubationTime_days);

    let activityLevel = 'Low';
    if (microbialRespirationRate >= 15) {
      activityLevel = 'High';
    } else if (microbialRespirationRate >= 5) {
      activityLevel = 'Moderate';
    }

    setResults({
      microbialRespirationRate: parseFloat(microbialRespirationRate.toFixed(2)),
      activityLevel: activityLevel,
    });
    setIsCalculated(true);
    setIsChartLoading(true);
    setRespirationData([]);

    setTimeout(() => {
      setRespirationData([
        { name: 'Microbial Respiration Rate', value: parseFloat(microbialRespirationRate.toFixed(2)) }
      ]);
      setIsChartLoading(false);
    }, 0);
  };

  // --- UI Helper Functions ---
  const clearAll = () => {
    setCo2Evolved(10);
    setSoilMass(100);
    setIncubationTime(24);
    setTemperature(25);
    setMoisture(60);
    setResults({ microbialRespirationRate: 0, activityLevel: 'Low' });
    setIsCalculated(false);
    setError('');
    setRespirationData([]);
    setIsChartLoading(false);
  };

  const getActivityLevelColor = (level: string) => {
    switch (level) {
      case 'High': return 'text-success';
      case 'Moderate': return 'text-warning';
      case 'Low': return 'text-error';
      default: return 'text-base-content';
    }
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Incubation Parameters</h2>
            
            {/* CO2 Evolved */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">CO2 Evolved (mg)</span></label>
              <input type="number" value={co2Evolved} onChange={(e) => setCo2Evolved(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" step="0.1" min="0" />
              <label className="label">
                <span className="label-text-alt">Amount of CO2 evolved from the soil sample during incubation.</span>
              </label>
            </div>
            
            {/* Soil Mass */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Soil Mass (g)</span></label>
              <input type="number" value={soilMass} onChange={(e) => setSoilMass(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 100" step="1" min="0" />
               <label className="label">
                <span className="label-text-alt">Mass of the dry soil sample used for incubation.</span>
              </label>
            </div>

            {/* Incubation Time */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Incubation Time (hours)</span></label>
              <input type="number" value={incubationTime} onChange={(e) => setIncubationTime(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 24" step="1" min="0" />
               <label className="label">
                <span className="label-text-alt">Duration of the incubation period.</span>
              </label>
            </div>

            <h3 className="card-title mt-4">Contextual Parameters (Not used in calculation)</h3>

            {/* Temperature */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Temperature (°C)</span></label>
              <input type="number" value={temperature} onChange={(e) => setTemperature(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 25" step="1" />
               <label className="label">
                <span className="label-text-alt">Incubation temperature (influences activity, but not directly calculated here).</span>
              </label>
            </div>

            {/* Moisture */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Moisture (%)</span></label>
              <input type="number" value={moisture} onChange={(e) => setMoisture(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 60" step="1" min="0" max="100" />
               <label className="label">
                <span className="label-text-alt">Soil moisture content (influences activity, but not directly calculated here).</span>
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
            <div className="py-2">
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start px-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    About this tool
                </button>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>This calculator estimates soil microbial respiration rate, a key indicator of soil biological activity and health. Microbial respiration is the process by which soil microorganisms decompose organic matter, releasing CO2.</p>
                        <p>Higher respiration rates generally indicate greater microbial activity and a healthy, active soil ecosystem, assuming sufficient organic matter and favorable environmental conditions.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Microbial Respiration Rate (mg CO2-C / kg soil / day) = (CO2 Evolved (mg) * (12.011 / 44.01)) / (Soil Mass (kg) * Incubation Time (days))</p>
                        <p className="text-sm text-warning mt-2">Note: This is a simplified calculation. Actual soil microbial activity is influenced by many factors including temperature, moisture, pH, and substrate availability. For precise measurements and interpretation, laboratory analysis and expert consultation are recommended.</p>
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
              <button onClick={calculateMicrobialActivity} className="btn btn-primary w-full btn-lg">
                 Calculate Microbial Activity
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter parameters to estimate soil microbial activity.</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Soil Microbial Activity Estimates</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Microbial Respiration Rate:</span>
                    <span className="font-bold text-primary">{results.microbialRespirationRate} mg CO2-C / kg soil / day</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Activity Level:</span>
                    <span className={`font-bold ${getActivityLevelColor(results.activityLevel)}`}>{results.activityLevel}</span>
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
                    <a className={`tab tab-active`} onClick={() => { /* No other tabs for now */ }}>Respiration Rate</a> 
                  </div>
                
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : respirationData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={respirationData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                         <CartesianGrid strokeDasharray="3 3" />
                         <XAxis dataKey="name" />
                         <YAxis>
                             <Label value="Rate (mg CO2-C / kg soil / day)" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                         </YAxis>
                         <Tooltip />
                         <Legend />
                         <Bar dataKey="value" name="Microbial Respiration Rate" fill="#10b981" />
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex items-center justify-center h-full text-base-content/60">
                      Click calculate to generate chart
                    </div>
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