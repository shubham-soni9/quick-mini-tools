"use client";

import { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

// Main Component for the Cricket Thermometer
export default function CricketThermometer() {
  // --- State Management ---
  const [chirpsPerMinute, setChirpsPerMinute] = useState<number>(120);

  const [results, setResults] = useState({ tempFahrenheit: 0, tempCelsius: 0 });
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateTemperature = () => {
    if (chirpsPerMinute <= 0) {
      setIsCalculated(false);
      return;
    }

    // Dolbear's Law: T(°F) = 50 + ((N60 - 40) / 4)
    const tempF = 50 + ((chirpsPerMinute - 40) / 4);
    // Conversion to Celsius: T(°C) = (T(°F) - 32) * 5/9
    const tempC = (tempF - 32) * 5 / 9;

    setResults({ tempFahrenheit: tempF, tempCelsius: tempC });
    setIsCalculated(true);
  };

  // --- UI Helper Functions ---
  const clearAll = () => {
    setChirpsPerMinute(120);
    setResults({ tempFahrenheit: 0, tempCelsius: 0 });
    setIsCalculated(false);
  };

  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Fahrenheit', temperature: parseFloat(results.tempFahrenheit.toFixed(2)) },
      { name: 'Celsius', temperature: parseFloat(results.tempCelsius.toFixed(2)) }
    ];
  }, [isCalculated, results]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Input Parameter</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Number of Chirps in 1 Minute</span></label>
              <input type="number" value={chirpsPerMinute} onChange={(e) => setChirpsPerMinute(Number(e.target.value))} className="input input-bordered w-full" />
              <label className="label">
                <span className="label-text-alt">Listen for one minute and count the chirps.</span>
              </label>
            </div>

            <div className="flex justify-end">
              <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                Clear All
              </button>
            </div>

            <div className="divider my-0 py-0"></div>
            {/* About Section */}
            <div className="form-control">
              <div className="py-1"></div>
              <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start -ml-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                About this tool
              </button>
              <div className="py-1"></div>
              {showAbout && (
                <div className="text-sm text-base-content/70 p-2 space-y-2">
                  <p>This tool is based on Dolbear's Law, an observation that the rate at which crickets chirp is related to the air temperature.</p>
                  <p>While not perfectly accurate, it's a fun way to estimate the temperature without a thermometer!</p>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">T(°F) = 50 + ((Chirps/min - 40) / 4)</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Charts */}
        <div className="flex-1 space-y-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateTemperature} className="btn btn-primary w-full btn-lg">Estimate Temperature</button>
              {!isCalculated && <p className="text-sm text-base-content/60 text-center mt-2">Enter chirp count and click Estimate</p>}
            </div>
          </div>

          {isCalculated && (
            <>
              <div className="card bg-base-100">
                <div className="card-body">
                  <h3 className="card-title text-base">Temperature Estimation</h3>
                  <div className="space-y-3 mt-2">
                    <div className="flex justify-between items-center text-lg">
                      <span className="text-base-content/70">Fahrenheit:</span>
                      <span className="font-bold text-primary">{results.tempFahrenheit.toFixed(2)} °F</span>
                    </div>
                    <div className="divider my-0"></div>
                    <div className="flex justify-between items-center text-lg">
                      <span className="text-base-content/70">Celsius:</span>
                      <span className="font-semibold">{results.tempCelsius.toFixed(2)} °C</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="card bg-base-100">
                <div className="card-body">
                   <h3 className="card-title text-base mb-4">Temperature Scale Comparison</h3>
                   <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip formatter={(value, name) => `${value}°`} />
                        <Bar dataKey="temperature" name="Temperature">
                          <Cell key="cell-0" fill="#ff7300" />
                          <Cell key="cell-1" fill="#387908" />
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                   </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}