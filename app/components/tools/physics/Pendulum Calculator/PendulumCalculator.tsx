"use client";

import { useState, useEffect } from 'react';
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
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area
} from 'recharts';

interface PendulumDetails {
  length: number;
  gravity: number;
  mass: number;
  period: number;
  frequency: number;
  angularFrequency: number;
  amplitude: number;
  calculationType: 'period' | 'frequency' | 'length' | 'gravity';
  pendulumType: 'simple' | 'physical' | 'conical';
  damping: number;
}

interface CalculationHistory {
  id: number;
  length: number;
  gravity: number;
  mass: number;
  period: number;
  frequency: number;
  calculationType: string;
  pendulumType: string;
  timestamp: Date;
}

export default function PendulumCalculator() {
  const [details, setDetails] = useState<PendulumDetails>({
    length: 1.0,
    gravity: 9.81,
    mass: 1.0,
    period: 0,
    frequency: 0,
    angularFrequency: 0,
    amplitude: 15,
    calculationType: 'period',
    pendulumType: 'simple',
    damping: 0
  });

  const [history, setHistory] = useState<CalculationHistory[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'history'>(null);
  const [activeChart, setActiveChart] = useState<'period' | 'frequency' | 'length' | 'comparison'>('period');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);

  // Gravity values for different locations
  const gravityValues = {
    'Earth (Standard)': 9.81,
    'Moon': 1.62,
    'Mars': 3.71,
    'Jupiter': 24.79,
    'Saturn': 10.44,
    'Venus': 8.87,
    'Mercury': 3.70,
    'Uranus': 8.69,
    'Neptune': 11.15,
    'Pluto': 0.62
  };

  // Calculate pendulum properties using T = 2π√(L/g)
  const calculatePendulum = () => {
    let result = 0;
    
    switch (details.calculationType) {
      case 'period':
        // T = 2π√(L/g)
        result = 2 * Math.PI * Math.sqrt(details.length / details.gravity);
        setDetails(prev => ({ 
          ...prev, 
          period: result,
          frequency: 1 / result,
          angularFrequency: 2 * Math.PI / result
        }));
        break;
      case 'frequency':
        // f = 1/T = 1/(2π√(L/g))
        result = 1 / (2 * Math.PI * Math.sqrt(details.length / details.gravity));
        setDetails(prev => ({ 
          ...prev, 
          frequency: result,
          period: 1 / result,
          angularFrequency: 2 * Math.PI * result
        }));
        break;
      case 'length':
        // L = gT²/(4π²)
        result = details.gravity * Math.pow(details.period, 2) / (4 * Math.pow(Math.PI, 2));
        setDetails(prev => ({ 
          ...prev, 
          length: result,
          frequency: 1 / details.period,
          angularFrequency: 2 * Math.PI / details.period
        }));
        break;
      case 'gravity':
        // g = 4π²L/T²
        result = 4 * Math.pow(Math.PI, 2) * details.length / Math.pow(details.period, 2);
        setDetails(prev => ({ 
          ...prev, 
          gravity: result,
          frequency: 1 / details.period,
          angularFrequency: 2 * Math.PI / details.period
        }));
        break;
    }

    // Add to history
    const newCalculation: CalculationHistory = {
      id: Date.now(),
      length: details.calculationType === 'length' ? result : details.length,
      gravity: details.calculationType === 'gravity' ? result : details.gravity,
      mass: details.mass,
      period: details.calculationType === 'period' ? result : details.period,
      frequency: details.calculationType === 'frequency' ? result : details.frequency,
      calculationType: details.calculationType,
      pendulumType: details.pendulumType,
      timestamp: new Date()
    };

    setHistory(prev => [newCalculation, ...prev.slice(0, 9)]);
    setIsCalculated(true);
  };

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'history') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Clear all
  const clearAll = () => {
    setDetails({
      length: 0,
      gravity: 9.81,
      mass: 0,
      period: 0,
      frequency: 0,
      angularFrequency: 0,
      amplitude: 0,
      calculationType: 'period',
      pendulumType: 'simple',
      damping: 0
    });
    setIsCalculated(false);
  };

  // Prepare data for charts
  const periodData = [
    { name: 'Period', value: details.period },
    { name: 'Frequency', value: details.frequency },
    { name: 'Length', value: details.length }
  ];

  const COLORS = ['#0088FE', '#FF8042', '#00C49F'];

  // Length vs Period data
  const lengthPeriodData = [];
  const lengthRange = details.length * 3;
  for (let l = details.length * 0.1; l <= lengthRange; l += lengthRange / 20) {
    if (l > 0) {
      const t = 2 * Math.PI * Math.sqrt(l / details.gravity);
      lengthPeriodData.push({
        length: l,
        period: t,
        frequency: 1 / t
      });
    }
  }

  // Gravity comparison data
  const gravityComparisonData = Object.entries(gravityValues).map(([location, g]) => ({
    location,
    gravity: g,
    period: 2 * Math.PI * Math.sqrt(details.length / g),
    frequency: 1 / (2 * Math.PI * Math.sqrt(details.length / g))
  }));

  // Pendulum properties data
  const pendulumPropertiesData = [
    { property: 'Period', value: details.period, unit: 's' },
    { property: 'Frequency', value: details.frequency, unit: 'Hz' },
    { property: 'Length', value: details.length, unit: 'm' },
    { property: 'Angular Frequency', value: details.angularFrequency, unit: 'rad/s' }
  ];

  return (
    <div className="space-y-3">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            {/* Calculation Type and Pendulum Type */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Calculate</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <select
                    value={details.calculationType}
                    onChange={(e) => setDetails({ ...details, calculationType: e.target.value as 'period' | 'frequency' | 'length' | 'gravity' })}
                    className="select select-bordered w-full"
                  >
                    <option value="period">Period</option>
                    <option value="frequency">Frequency</option>
                    <option value="length">Length</option>
                    <option value="gravity">Gravity</option>
                  </select>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Variable to calculate using T = 2π√(L/g)
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Pendulum Type</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <select
                    value={details.pendulumType}
                    onChange={(e) => setDetails({ ...details, pendulumType: e.target.value as 'simple' | 'physical' | 'conical' })}
                    className="select select-bordered w-full"
                  >
                    <option value="simple">Simple Pendulum</option>
                    <option value="physical">Physical Pendulum</option>
                    <option value="conical">Conical Pendulum</option>
                  </select>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Type of pendulum being analyzed
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Input Values */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {details.calculationType !== 'length' && (
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Length (m)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={details.length}
                    onChange={(e) => setDetails({ ...details, length: Number(e.target.value) })}
                    placeholder="Enter length"
                    className="input input-bordered w-full"
                    min="0"
                    step="0.01"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Length of pendulum in meters
                    </span>
                  </div>
                </div>
              )}

              {details.calculationType !== 'gravity' && (
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Gravity (m/s²)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={details.gravity}
                    onChange={(e) => setDetails({ ...details, gravity: Number(e.target.value) })}
                    placeholder="Enter gravity"
                    className="input input-bordered w-full"
                    min="0"
                    step="0.01"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Gravitational acceleration
                    </span>
                  </div>
                </div>
              )}

              {details.calculationType !== 'period' && (
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Period (s)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={details.period}
                    onChange={(e) => setDetails({ ...details, period: Number(e.target.value) })}
                    placeholder="Enter period"
                    className="input input-bordered w-full"
                    min="0"
                    step="0.001"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Time for one complete oscillation
                    </span>
                  </div>
                </div>
              )}

              {details.calculationType !== 'frequency' && (
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Frequency (Hz)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={details.frequency}
                    onChange={(e) => setDetails({ ...details, frequency: Number(e.target.value) })}
                    placeholder="Enter frequency"
                    className="input input-bordered w-full"
                    min="0"
                    step="0.001"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Number of oscillations per second
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Mass and Amplitude */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Mass (kg)</span>
                </label>
                <input
                  type="number"
                  value={details.mass}
                  onChange={(e) => setDetails({ ...details, mass: Number(e.target.value) })}
                  placeholder="Enter mass"
                  className="input input-bordered w-full"
                  min="0"
                  step="0.1"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Mass of pendulum bob
                  </span>
                </div>
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Amplitude (°)</span>
                </label>
                <input
                  type="number"
                  value={details.amplitude}
                  onChange={(e) => setDetails({ ...details, amplitude: Number(e.target.value) })}
                  placeholder="Enter amplitude"
                  className="input input-bordered w-full"
                  min="0"
                  max="90"
                  step="1"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Maximum angular displacement
                  </span>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Pendulum Type: ${details.pendulumType}\nLength: ${details.length} m\nGravity: ${details.gravity} m/s²\nPeriod: ${details.period.toFixed(3)} s\nFrequency: ${details.frequency.toFixed(3)} Hz`,
                  'summary'
                )}
                disabled={!isCalculated}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>Copy Summary</span>
              </button>
              <button
                onClick={clearAll}
                className="btn btn-outline btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                <span className="hidden sm:inline">Clear</span>
              </button>
            </div>

            {/* Advanced Options */}
            <div className="form-control">
              <button
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="btn btn-ghost btn-sm justify-start"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
                Advanced Options
              </button>
            </div>

            {showAdvanced && (
              <div className="space-y-4 p-4 bg-base-200/50 rounded-lg">
                {/* Gravity Presets */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Gravity Preset</span>
                  </label>
                  <select
                    onChange={(e) => {
                      const location = e.target.value;
                      const gravity = gravityValues[location as keyof typeof gravityValues];
                      setDetails({ ...details, gravity });
                    }}
                    className="select select-bordered w-full"
                  >
                    <option value="">Select location...</option>
                    {Object.keys(gravityValues).map(location => (
                      <option key={location} value={location}>{location}</option>
                    ))}
                  </select>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Predefined gravity values for different locations
                    </span>
                  </div>
                </div>

                {/* Damping */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Damping Coefficient</span>
                  </label>
                  <input
                    type="number"
                    value={details.damping}
                    onChange={(e) => setDetails({ ...details, damping: Number(e.target.value) })}
                    placeholder="Enter damping coefficient"
                    className="input input-bordered w-full"
                    min="0"
                    step="0.01"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Air resistance and friction effects
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Results Section - Right Side */}
        <div className="space-y-3">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button
                onClick={calculatePendulum}
                className="btn btn-primary w-full btn-lg"
                disabled={
                  (details.calculationType !== 'length' && details.length <= 0) ||
                  (details.calculationType !== 'gravity' && details.gravity <= 0) ||
                  (details.calculationType !== 'period' && details.period <= 0) ||
                  (details.calculationType !== 'frequency' && details.frequency <= 0)
                }
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate {details.calculationType.charAt(0).toUpperCase() + details.calculationType.slice(1)}
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter pendulum properties and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Pendulum Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Pendulum Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Period:</span>
                    <span className="font-bold text-lg text-primary">{details.period.toFixed(3)} s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Frequency:</span>
                    <span className="font-semibold">{details.frequency.toFixed(3)} Hz</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Length:</span>
                    <span className="font-semibold">{details.length} m</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Gravity:</span>
                    <span className="font-semibold">{details.gravity} m/s²</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Mass:</span>
                    <span className="font-semibold">{details.mass} kg</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Amplitude:</span>
                    <span className="font-semibold">{details.amplitude}°</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Angular Frequency:</span>
                    <span className="font-semibold text-warning">{details.angularFrequency.toFixed(2)} rad/s</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Formula:</span>
                    <span className="font-semibold">T = 2π√(L/g)</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="card-title text-base">Visual Analysis</h3>
                  <div className="flex gap-1">
                    <button
                      onClick={() => setActiveChart('period')}
                      className={`btn btn-xs ${activeChart === 'period' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Period
                    </button>
                    <button
                      onClick={() => setActiveChart('frequency')}
                      className={`btn btn-xs ${activeChart === 'frequency' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Frequency
                    </button>
                    <button
                      onClick={() => setActiveChart('length')}
                      className={`btn btn-xs ${activeChart === 'length' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Length
                    </button>
                    <button
                      onClick={() => setActiveChart('comparison')}
                      className={`btn btn-xs ${activeChart === 'comparison' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Compare
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {activeChart === 'period' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={periodData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                        >
                          {periodData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip 
                          formatter={(value) => [`${Number(value).toFixed(3)}`, '']}
                        />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'frequency' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={lengthPeriodData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="length" />
                        <YAxis 
                          tickFormatter={(value) => `${value.toFixed(2)} s`}
                        />
                        <Tooltip 
                          formatter={(value, name) => [
                            name === 'length' ? `${Number(value).toFixed(2)} m` : `${Number(value).toFixed(3)} s`,
                            name === 'length' ? 'Length' : 'Period'
                          ]}
                          labelFormatter={(label) => `Length: ${label} m`}
                        />
                        <Legend />
                        <Line type="monotone" dataKey="period" stroke="#8884d8" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'length' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={pendulumPropertiesData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="property" />
                        <YAxis />
                        <Tooltip 
                          formatter={(value, name) => [`${Number(value).toFixed(3)} ${name}`, '']}
                        />
                        <Legend />
                        <Bar dataKey="value" fill="#82ca9d" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'comparison' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={gravityComparisonData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="location" />
                        <YAxis 
                          tickFormatter={(value) => `${value.toFixed(2)} s`}
                        />
                        <Tooltip 
                          formatter={(value) => [`${Number(value).toFixed(3)} s`, 'Period']}
                        />
                        <Legend />
                        <Bar dataKey="period" fill="#FF8042" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Calculation History */}
      {history.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <div className="flex justify-between items-center mb-4">
              <h3 className="card-title text-base">Calculation History</h3>
              <button
                onClick={() => copyToClipboard(
                  history.map(calc => 
                    `${calc.pendulumType}: L=${calc.length}m, g=${calc.gravity}m/s², T=${calc.period.toFixed(3)}s, f=${calc.frequency.toFixed(3)}Hz`
                  ).join('\n'),
                  'history'
                )}
                className="btn btn-outline btn-sm"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Copy History
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Length (m)</th>
                    <th>Gravity (m/s²)</th>
                    <th>Mass (kg)</th>
                    <th>Period (s)</th>
                    <th>Frequency (Hz)</th>
                    <th>Calculated</th>
                    <th>Time</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((calc) => (
                    <tr key={calc.id}>
                      <td className="font-medium capitalize">{calc.pendulumType}</td>
                      <td className="font-mono">{calc.length}</td>
                      <td className="font-mono">{calc.gravity}</td>
                      <td className="font-mono">{calc.mass}</td>
                      <td className="font-mono">{calc.period.toFixed(3)}</td>
                      <td className="font-mono">{calc.frequency.toFixed(3)}</td>
                      <td className="font-medium text-primary">{calc.calculationType}</td>
                      <td className="text-sm text-base-content/60">
                        {calc.timestamp.toLocaleTimeString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}