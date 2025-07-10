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

interface WaveSpeedDetails {
  frequency: number;
  wavelength: number;
  waveSpeed: number;
  period: number;
  angularFrequency: number;
  calculationType: 'speed' | 'frequency' | 'wavelength';
  unit: 'm/s' | 'km/s' | 'cm/s';
  medium: string;
  waveType: 'sound' | 'light' | 'water' | 'radio';
}

interface CalculationHistory {
  id: number;
  frequency: number;
  wavelength: number;
  waveSpeed: number;
  calculationType: string;
  medium: string;
  waveType: string;
  timestamp: Date;
}

export default function WaveSpeedCalculator() {
  const [details, setDetails] = useState<WaveSpeedDetails>({
    frequency: 1000,
    wavelength: 0.343,
    waveSpeed: 0,
    period: 0.001,
    angularFrequency: 6283.19,
    calculationType: 'speed',
    unit: 'm/s',
    medium: 'Air',
    waveType: 'sound'
  });

  const [history, setHistory] = useState<CalculationHistory[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'history'>(null);
  const [activeChart, setActiveChart] = useState<'speed' | 'frequency' | 'wavelength' | 'comparison'>('speed');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);

  // Medium properties for different wave types
  const mediumProperties = {
    'Air': { 
      sound: 343, 
      light: 299792458, 
      water: 343, 
      radio: 299792458,
      color: '#87CEEB' 
    },
    'Water': { 
      sound: 1482, 
      light: 225000000, 
      water: 1482, 
      radio: 225000000,
      color: '#4682B4' 
    },
    'Steel': { 
      sound: 5960, 
      light: 299792458, 
      water: 5960, 
      radio: 299792458,
      color: '#696969' 
    },
    'Glass': { 
      sound: 4540, 
      light: 200000000, 
      water: 4540, 
      radio: 200000000,
      color: '#FFD700' 
    },
    'Vacuum': { 
      sound: 0, 
      light: 299792458, 
      water: 0, 
      radio: 299792458,
      color: '#000080' 
    }
  };

  // Calculate wave speed using v = fλ
  const calculateWaveSpeed = () => {
    let result = 0;
    
    switch (details.calculationType) {
      case 'speed':
        result = details.frequency * details.wavelength;
        setDetails(prev => ({ 
          ...prev, 
          waveSpeed: result,
          period: 1 / details.frequency,
          angularFrequency: 2 * Math.PI * details.frequency
        }));
        break;
      case 'frequency':
        result = details.waveSpeed / details.wavelength;
        setDetails(prev => ({ 
          ...prev, 
          frequency: result,
          period: 1 / result,
          angularFrequency: 2 * Math.PI * result
        }));
        break;
      case 'wavelength':
        result = details.waveSpeed / details.frequency;
        setDetails(prev => ({ 
          ...prev, 
          wavelength: result,
          period: 1 / details.frequency,
          angularFrequency: 2 * Math.PI * details.frequency
        }));
        break;
    }

    // Add to history
    const newCalculation: CalculationHistory = {
      id: Date.now(),
      frequency: details.calculationType === 'frequency' ? result : details.frequency,
      wavelength: details.calculationType === 'wavelength' ? result : details.wavelength,
      waveSpeed: details.calculationType === 'speed' ? result : details.waveSpeed,
      calculationType: details.calculationType,
      medium: details.medium,
      waveType: details.waveType,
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
      frequency: 0,
      wavelength: 0,
      waveSpeed: 0,
      period: 0,
      angularFrequency: 0,
      calculationType: 'speed',
      unit: 'm/s',
      medium: 'Air',
      waveType: 'sound'
    });
    setIsCalculated(false);
  };

  // Prepare data for charts
  const speedData = [
    { name: 'Wave Speed', value: details.waveSpeed },
    { name: 'Frequency', value: details.frequency },
    { name: 'Wavelength', value: details.wavelength }
  ];

  const COLORS = ['#0088FE', '#FF8042', '#00C49F'];

  // Frequency vs Speed data
  const frequencySpeedData = [];
  const freqRange = details.frequency * 2;
  for (let f = details.frequency * 0.1; f <= freqRange; f += freqRange / 20) {
    if (f > 0) {
      const v = f * details.wavelength;
      frequencySpeedData.push({
        frequency: f,
        speed: v,
        wavelength: details.wavelength
      });
    }
  }

  // Medium comparison data
  const mediumComparisonData = Object.entries(mediumProperties).map(([medium, props]) => ({
    medium,
    sound: props.sound,
    light: props.light / 1000000, // Convert to km/s for better visualization
    water: props.water,
    color: props.color
  }));

  // Wave properties data
  const wavePropertiesData = [
    { property: 'Wave Speed', value: details.waveSpeed, unit: 'm/s' },
    { property: 'Frequency', value: details.frequency, unit: 'Hz' },
    { property: 'Wavelength', value: details.wavelength, unit: 'm' },
    { property: 'Period', value: details.period, unit: 's' }
  ];

  return (
    <div className="space-y-3">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            {/* Calculation Type and Wave Type */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Calculate</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <select
                    value={details.calculationType}
                    onChange={(e) => setDetails({ ...details, calculationType: e.target.value as 'speed' | 'frequency' | 'wavelength' })}
                    className="select select-bordered w-full"
                  >
                    <option value="speed">Wave Speed</option>
                    <option value="frequency">Frequency</option>
                    <option value="wavelength">Wavelength</option>
                  </select>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Variable to calculate using v = fλ
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Wave Type</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <select
                    value={details.waveType}
                    onChange={(e) => setDetails({ ...details, waveType: e.target.value as 'sound' | 'light' | 'water' | 'radio' })}
                    className="select select-bordered w-full"
                  >
                    <option value="sound">Sound Wave</option>
                    <option value="light">Light Wave</option>
                    <option value="water">Water Wave</option>
                    <option value="radio">Radio Wave</option>
                  </select>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Type of wave being analyzed
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Medium Selection */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Medium</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <select
                value={details.medium}
                onChange={(e) => {
                  const medium = e.target.value;
                  const mediumData = mediumProperties[medium as keyof typeof mediumProperties];
                  setDetails({
                    ...details,
                    medium,
                    waveSpeed: mediumData[details.waveType] || 343
                  });
                }}
                className="select select-bordered w-full"
              >
                {Object.keys(mediumProperties).map(medium => (
                  <option key={medium} value={medium}>{medium}</option>
                ))}
              </select>
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Medium through which wave propagates
                </span>
              </div>
            </div>

            {/* Input Values */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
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
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Frequency in Hertz (Hz)
                    </span>
                  </div>
                </div>
              )}

              {details.calculationType !== 'wavelength' && (
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Wavelength (m)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={details.wavelength}
                    onChange={(e) => setDetails({ ...details, wavelength: Number(e.target.value) })}
                    placeholder="Enter wavelength"
                    className="input input-bordered w-full"
                    min="0"
                    step="0.001"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Wavelength in meters (m)
                    </span>
                  </div>
                </div>
              )}

              {details.calculationType !== 'speed' && (
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Wave Speed (m/s)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={details.waveSpeed}
                    onChange={(e) => setDetails({ ...details, waveSpeed: Number(e.target.value) })}
                    placeholder="Enter wave speed"
                    className="input input-bordered w-full"
                    min="0"
                    step="1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Speed of wave in medium
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Wave Type: ${details.waveType}\nMedium: ${details.medium}\nFrequency: ${details.frequency} Hz\nWavelength: ${details.wavelength} m\nWave Speed: ${details.waveSpeed} m/s`,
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
                {/* Unit Selection */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Speed Unit</span>
                  </label>
                  <select
                    value={details.unit}
                    onChange={(e) => setDetails({ ...details, unit: e.target.value as 'm/s' | 'km/s' | 'cm/s' })}
                    className="select select-bordered w-full"
                  >
                    <option value="m/s">Meters per second (m/s)</option>
                    <option value="km/s">Kilometers per second (km/s)</option>
                    <option value="cm/s">Centimeters per second (cm/s)</option>
                  </select>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Unit for wave speed display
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
                onClick={calculateWaveSpeed}
                className="btn btn-primary w-full btn-lg"
                disabled={
                  (details.calculationType !== 'frequency' && details.frequency <= 0) ||
                  (details.calculationType !== 'wavelength' && details.wavelength <= 0) ||
                  (details.calculationType !== 'speed' && details.waveSpeed <= 0)
                }
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate {details.calculationType.charAt(0).toUpperCase() + details.calculationType.slice(1)}
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter wave properties and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Wave Speed Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Wave Speed Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Wave Speed:</span>
                    <span className="font-bold text-lg text-primary">{details.waveSpeed} m/s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Frequency:</span>
                    <span className="font-semibold">{details.frequency} Hz</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Wavelength:</span>
                    <span className="font-semibold">{details.wavelength} m</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Period:</span>
                    <span className="font-semibold">{details.period.toFixed(6)} s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Wave Type:</span>
                    <span className="font-semibold capitalize">{details.waveType}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Medium:</span>
                    <span className="font-semibold">{details.medium}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Angular Frequency:</span>
                    <span className="font-semibold text-warning">{details.angularFrequency.toFixed(2)} rad/s</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Formula:</span>
                    <span className="font-semibold">v = fλ</span>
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
                      onClick={() => setActiveChart('speed')}
                      className={`btn btn-xs ${activeChart === 'speed' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Speed
                    </button>
                    <button
                      onClick={() => setActiveChart('frequency')}
                      className={`btn btn-xs ${activeChart === 'frequency' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Frequency
                    </button>
                    <button
                      onClick={() => setActiveChart('wavelength')}
                      className={`btn btn-xs ${activeChart === 'wavelength' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Wavelength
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
                  {activeChart === 'speed' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={speedData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                        >
                          {speedData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip 
                          formatter={(value) => [`${Number(value).toFixed(2)}`, '']}
                        />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'frequency' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={frequencySpeedData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="frequency" />
                        <YAxis 
                          tickFormatter={(value) => `${value.toFixed(0)} m/s`}
                        />
                        <Tooltip 
                          formatter={(value, name) => [
                            name === 'frequency' ? `${Number(value).toFixed(2)} Hz` : `${Number(value).toFixed(2)} m/s`,
                            name === 'frequency' ? 'Frequency' : 'Speed'
                          ]}
                          labelFormatter={(label) => `Frequency: ${label} Hz`}
                        />
                        <Legend />
                        <Line type="monotone" dataKey="speed" stroke="#8884d8" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'wavelength' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={wavePropertiesData}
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
                          formatter={(value, name) => [`${Number(value).toFixed(6)} ${name}`, '']}
                        />
                        <Legend />
                        <Bar dataKey="value" fill="#82ca9d" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'comparison' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={mediumComparisonData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="medium" />
                        <YAxis 
                          tickFormatter={(value) => `${(value / 1000).toFixed(1)} km/s`}
                        />
                        <Tooltip 
                          formatter={(value) => [`${(Number(value) / 1000).toFixed(2)} km/s`, 'Wave Speed']}
                        />
                        <Legend />
                        <Bar dataKey="sound" stackId="a" fill="#0088FE" name="Sound" />
                        <Bar dataKey="light" stackId="a" fill="#FF8042" name="Light" />
                        <Bar dataKey="water" stackId="a" fill="#00C49F" name="Water" />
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
                    `${calc.waveType}: f=${calc.frequency}Hz, λ=${calc.wavelength}m, v=${calc.waveSpeed}m/s (${calc.medium})`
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
                    <th>Wave Type</th>
                    <th>Medium</th>
                    <th>Frequency (Hz)</th>
                    <th>Wavelength (m)</th>
                    <th>Wave Speed (m/s)</th>
                    <th>Calculated</th>
                    <th>Time</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((calc) => (
                    <tr key={calc.id}>
                      <td className="font-medium capitalize">{calc.waveType}</td>
                      <td className="font-medium">{calc.medium}</td>
                      <td className="font-mono">{calc.frequency}</td>
                      <td className="font-mono">{calc.wavelength.toFixed(6)}</td>
                      <td className="font-mono">{calc.waveSpeed}</td>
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