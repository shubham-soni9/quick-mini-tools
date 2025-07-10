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

interface IdealGasDetails {
  pressure: number;
  volume: number;
  temperature: number;
  moles: number;
  gasConstant: number;
  calculationType: 'pressure' | 'volume' | 'temperature' | 'moles';
  unitSystem: 'SI' | 'Imperial';
  gasType: string;
  molarMass: number;
}

interface CalculationHistory {
  id: number;
  pressure: number;
  volume: number;
  temperature: number;
  moles: number;
  calculationType: string;
  gasType: string;
  timestamp: Date;
}

export default function IdealGasLawCalculator() {
  const [details, setDetails] = useState<IdealGasDetails>({
    pressure: 101325,
    volume: 0.001,
    temperature: 298.15,
    moles: 0.0408,
    gasConstant: 8.314,
    calculationType: 'pressure',
    unitSystem: 'SI',
    gasType: 'Air',
    molarMass: 28.97
  });

  const [history, setHistory] = useState<CalculationHistory[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'history'>(null);
  const [activeChart, setActiveChart] = useState<'pressure' | 'volume' | 'temperature' | 'comparison'>('pressure');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);

  // Gas properties (molar mass in g/mol)
  const gasProperties = {
    'Air': { molarMass: 28.97, color: '#87CEEB' },
    'Nitrogen': { molarMass: 28.01, color: '#4682B4' },
    'Oxygen': { molarMass: 32.00, color: '#FF6B6B' },
    'Hydrogen': { molarMass: 2.02, color: '#98FB98' },
    'Helium': { molarMass: 4.00, color: '#FFD700' },
    'Carbon Dioxide': { molarMass: 44.01, color: '#32CD32' },
    'Methane': { molarMass: 16.04, color: '#FFA500' },
    'Argon': { molarMass: 39.95, color: '#9370DB' },
    'Neon': { molarMass: 20.18, color: '#FF69B4' },
    'Krypton': { molarMass: 83.80, color: '#20B2AA' }
  };

  // Calculate using ideal gas law: PV = nRT
  const calculateIdealGas = () => {
    let result = 0;
    
    switch (details.calculationType) {
      case 'pressure':
        result = (details.moles * details.gasConstant * details.temperature) / details.volume;
        setDetails(prev => ({ ...prev, pressure: result }));
        break;
      case 'volume':
        result = (details.moles * details.gasConstant * details.temperature) / details.pressure;
        setDetails(prev => ({ ...prev, volume: result }));
        break;
      case 'temperature':
        result = (details.pressure * details.volume) / (details.moles * details.gasConstant);
        setDetails(prev => ({ ...prev, temperature: result }));
        break;
      case 'moles':
        result = (details.pressure * details.volume) / (details.gasConstant * details.temperature);
        setDetails(prev => ({ ...prev, moles: result }));
        break;
    }

    // Add to history
    const newCalculation: CalculationHistory = {
      id: Date.now(),
      pressure: details.calculationType === 'pressure' ? result : details.pressure,
      volume: details.calculationType === 'volume' ? result : details.volume,
      temperature: details.calculationType === 'temperature' ? result : details.temperature,
      moles: details.calculationType === 'moles' ? result : details.moles,
      calculationType: details.calculationType,
      gasType: details.gasType,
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
      pressure: 0,
      volume: 0,
      temperature: 0,
      moles: 0,
      gasConstant: 8.314,
      calculationType: 'pressure',
      unitSystem: 'SI',
      gasType: 'Air',
      molarMass: 28.97
    });
    setIsCalculated(false);
  };

  // Prepare data for charts
  const pressureData = [
    { name: 'Pressure', value: details.pressure },
    { name: 'Volume', value: details.volume * 1000 }, // Convert to L for better visualization
    { name: 'Temperature', value: details.temperature - 273.15 } // Convert to °C
  ];

  const COLORS = ['#0088FE', '#FF8042', '#00C49F'];

  // Pressure vs Volume data (Boyle's Law)
  const pressureVolumeData = [];
  const pressureRange = details.pressure * 0.5;
  for (let p = details.pressure - pressureRange; p <= details.pressure + pressureRange; p += pressureRange / 10) {
    if (p > 0) {
      const v = (details.moles * details.gasConstant * details.temperature) / p;
      pressureVolumeData.push({
        pressure: p / 1000, // Convert to kPa
        volume: v * 1000, // Convert to L
        temperature: details.temperature - 273.15
      });
    }
  }

  // Temperature vs Pressure data (Gay-Lussac's Law)
  const temperaturePressureData = [];
  const tempRange = 100;
  for (let t = details.temperature - tempRange; t <= details.temperature + tempRange; t += 10) {
    if (t > 0) {
      const p = (details.moles * details.gasConstant * t) / details.volume;
      temperaturePressureData.push({
        temperature: t - 273.15, // Convert to °C
        pressure: p / 1000, // Convert to kPa
        volume: details.volume * 1000
      });
    }
  }

  // Gas comparison data
  const gasComparisonData = Object.entries(gasProperties).map(([gas, props]) => ({
    gas,
    molarMass: props.molarMass,
    pressure: (details.moles * details.gasConstant * details.temperature) / details.volume,
    color: props.color
  }));

  return (
    <div className="space-y-3">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            {/* Calculation Type and Gas Type */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Calculate</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <select
                    value={details.calculationType}
                    onChange={(e) => setDetails({ ...details, calculationType: e.target.value as 'pressure' | 'volume' | 'temperature' | 'moles' })}
                    className="select select-bordered w-full"
                  >
                    <option value="pressure">Pressure</option>
                    <option value="volume">Volume</option>
                    <option value="temperature">Temperature</option>
                    <option value="moles">Moles</option>
                  </select>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Variable to calculate using PV = nRT
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Gas Type</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <select
                    value={details.gasType}
                    onChange={(e) => {
                      const gasType = e.target.value;
                      setDetails({
                        ...details,
                        gasType,
                        molarMass: gasProperties[gasType as keyof typeof gasProperties]?.molarMass || 28.97
                      });
                    }}
                    className="select select-bordered w-full"
                  >
                    {Object.keys(gasProperties).map(gas => (
                      <option key={gas} value={gas}>{gas}</option>
                    ))}
                  </select>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Type of gas affects molar mass
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Input Values */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {details.calculationType !== 'pressure' && (
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Pressure (Pa)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={details.pressure}
                    onChange={(e) => setDetails({ ...details, pressure: Number(e.target.value) })}
                    placeholder="Enter pressure"
                    className="input input-bordered w-full"
                    min="0"
                    step="100"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Pressure in Pascals (Pa)
                    </span>
                  </div>
                </div>
              )}

              {details.calculationType !== 'volume' && (
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Volume (m³)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={details.volume}
                    onChange={(e) => setDetails({ ...details, volume: Number(e.target.value) })}
                    placeholder="Enter volume"
                    className="input input-bordered w-full"
                    min="0"
                    step="0.001"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Volume in cubic meters (m³)
                    </span>
                  </div>
                </div>
              )}

              {details.calculationType !== 'temperature' && (
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Temperature (K)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={details.temperature}
                    onChange={(e) => setDetails({ ...details, temperature: Number(e.target.value) })}
                    placeholder="Enter temperature"
                    className="input input-bordered w-full"
                    min="0"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Temperature in Kelvin (K)
                    </span>
                  </div>
                </div>
              )}

              {details.calculationType !== 'moles' && (
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Moles (mol)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={details.moles}
                    onChange={(e) => setDetails({ ...details, moles: Number(e.target.value) })}
                    placeholder="Enter moles"
                    className="input input-bordered w-full"
                    min="0"
                    step="0.001"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Number of moles (mol)
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Gas: ${details.gasType}\nPressure: ${details.pressure.toFixed(2)} Pa\nVolume: ${details.volume.toFixed(6)} m³\nTemperature: ${details.temperature.toFixed(2)} K\nMoles: ${details.moles.toFixed(6)} mol`,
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
                {/* Gas Constant */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Gas Constant (J/mol·K)</span>
                  </label>
                  <input
                    type="number"
                    value={details.gasConstant}
                    onChange={(e) => setDetails({ ...details, gasConstant: Number(e.target.value) })}
                    placeholder="Enter gas constant"
                    className="input input-bordered w-full"
                    step="0.001"
                    min="0"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Universal gas constant (default: 8.314 J/mol·K)
                    </span>
                  </div>
                </div>

                {/* Unit System */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Unit System</span>
                  </label>
                  <select
                    value={details.unitSystem}
                    onChange={(e) => setDetails({ ...details, unitSystem: e.target.value as 'SI' | 'Imperial' })}
                    className="select select-bordered w-full"
                  >
                    <option value="SI">SI Units</option>
                    <option value="Imperial">Imperial Units</option>
                  </select>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Unit system for calculations
                    </span>
                  </div>
                </div>

                {/* Molar Mass */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Molar Mass (g/mol)</span>
                  </label>
                  <input
                    type="number"
                    value={details.molarMass}
                    onChange={(e) => setDetails({ ...details, molarMass: Number(e.target.value) })}
                    placeholder="Enter molar mass"
                    className="input input-bordered w-full"
                    step="0.01"
                    min="0"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Molar mass of the gas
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
                onClick={calculateIdealGas}
                className="btn btn-primary w-full btn-lg"
                disabled={
                  (details.calculationType !== 'pressure' && details.pressure <= 0) ||
                  (details.calculationType !== 'volume' && details.volume <= 0) ||
                  (details.calculationType !== 'temperature' && details.temperature <= 0) ||
                  (details.calculationType !== 'moles' && details.moles <= 0)
                }
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate {details.calculationType.charAt(0).toUpperCase() + details.calculationType.slice(1)}
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter gas properties and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Gas Law Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Ideal Gas Law Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Pressure:</span>
                    <span className="font-bold text-lg text-primary">{details.pressure.toFixed(2)} Pa</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Volume:</span>
                    <span className="font-semibold">{(details.volume * 1000).toFixed(3)} L</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Temperature:</span>
                    <span className="font-semibold">{details.temperature.toFixed(2)} K ({(details.temperature - 273.15).toFixed(2)}°C)</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Moles:</span>
                    <span className="font-semibold">{details.moles.toFixed(6)} mol</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Gas Type:</span>
                    <span className="font-semibold">{details.gasType}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Molar Mass:</span>
                    <span className="font-semibold text-warning">{details.molarMass} g/mol</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">PV/nRT:</span>
                    <span className="font-semibold">
                      {((details.pressure * details.volume) / (details.moles * details.gasConstant * details.temperature)).toFixed(6)}
                    </span>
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
                      onClick={() => setActiveChart('pressure')}
                      className={`btn btn-xs ${activeChart === 'pressure' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Pressure
                    </button>
                    <button
                      onClick={() => setActiveChart('volume')}
                      className={`btn btn-xs ${activeChart === 'volume' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Volume
                    </button>
                    <button
                      onClick={() => setActiveChart('temperature')}
                      className={`btn btn-xs ${activeChart === 'temperature' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Temperature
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
                  {activeChart === 'pressure' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={pressureData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                        >
                          {pressureData.map((entry, index) => (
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
                  
                  {activeChart === 'volume' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={pressureVolumeData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="pressure" />
                        <YAxis 
                          tickFormatter={(value) => `${value.toFixed(2)} L`}
                        />
                        <Tooltip 
                          formatter={(value, name) => [
                            name === 'pressure' ? `${Number(value).toFixed(2)} kPa` : `${Number(value).toFixed(2)} L`,
                            name === 'pressure' ? 'Pressure' : 'Volume'
                          ]}
                          labelFormatter={(label) => `Pressure: ${label} kPa`}
                        />
                        <Legend />
                        <Line type="monotone" dataKey="volume" stroke="#8884d8" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'temperature' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={temperaturePressureData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="temperature" />
                        <YAxis 
                          tickFormatter={(value) => `${value.toFixed(0)} kPa`}
                        />
                        <Tooltip 
                          formatter={(value, name) => [
                            name === 'temperature' ? `${Number(value).toFixed(2)}°C` : `${Number(value).toFixed(2)} kPa`,
                            name === 'temperature' ? 'Temperature' : 'Pressure'
                          ]}
                          labelFormatter={(label) => `Temperature: ${label}°C`}
                        />
                        <Legend />
                        <Line type="monotone" dataKey="pressure" stroke="#82ca9d" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'comparison' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={gasComparisonData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="gas" />
                        <YAxis 
                          tickFormatter={(value) => `${(value / 1000).toFixed(1)} kPa`}
                        />
                        <Tooltip 
                          formatter={(value) => [`${(Number(value) / 1000).toFixed(2)} kPa`, 'Pressure']}
                        />
                        <Legend />
                        <Bar dataKey="pressure" fill="#FF8042" />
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
                    `${calc.gasType}: P=${calc.pressure.toFixed(2)}Pa, V=${(calc.volume * 1000).toFixed(3)}L, T=${calc.temperature.toFixed(2)}K, n=${calc.moles.toFixed(6)}mol`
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
                    <th>Gas</th>
                    <th>Pressure (Pa)</th>
                    <th>Volume (L)</th>
                    <th>Temperature (K)</th>
                    <th>Moles (mol)</th>
                    <th>Calculated</th>
                    <th>Time</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((calc) => (
                    <tr key={calc.id}>
                      <td className="font-medium">{calc.gasType}</td>
                      <td className="font-mono">{calc.pressure.toFixed(2)}</td>
                      <td className="font-mono">{(calc.volume * 1000).toFixed(3)}</td>
                      <td className="font-mono">{calc.temperature.toFixed(2)}</td>
                      <td className="font-mono">{calc.moles.toFixed(6)}</td>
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