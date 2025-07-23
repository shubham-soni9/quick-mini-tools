"use client";

import { useState } from 'react';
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
  Cell
} from 'recharts';

interface HarmonicOscillatorDetails {
  mass: number;
  springConstant: number;
  amplitude: number;
  frequency: number;
  period: number;
  angularFrequency: number;
  totalEnergy: number;
  kineticEnergy: number;
  potentialEnergy: number;
  calculationType: 'frequency' | 'period' | 'energy' | 'amplitude';
  oscillatorType: 'spring' | 'pendulum' | 'torsion';
  damping: number;
}

interface CalculationHistory {
  id: number;
  mass: number;
  springConstant: number;
  amplitude: number;
  frequency: number;
  period: number;
  totalEnergy: number;
  calculationType: string;
  oscillatorType: string;
  timestamp: Date;
}

export default function HarmonicOscillatorCalculator() {
  const [details, setDetails] = useState<HarmonicOscillatorDetails>({
    mass: 1.0,
    springConstant: 10.0,
    amplitude: 0.1,
    frequency: 0,
    period: 0,
    angularFrequency: 0,
    totalEnergy: 1,
    kineticEnergy: 0,
    potentialEnergy: 0,
    calculationType: 'frequency',
    oscillatorType: 'spring',
    damping: 0
  });

  const [history, setHistory] = useState<CalculationHistory[]>([]);

  const [activeChart, setActiveChart] = useState<'energy' | 'motion' | 'properties' | 'comparison'>('energy');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);

  // Spring constants for different materials
  const springConstants = {
    'Steel Spring': 1000,
    'Rubber Band': 50,
    'Elastic Cord': 200,
    'Coil Spring': 500,
    'Bungee Cord': 100,
    'Memory Foam': 300,
    'Silicone': 150,
    'Polyurethane': 400,
    'Natural Rubber': 80,
    'Synthetic Rubber': 120
  };

  // Calculate harmonic oscillator properties
  const calculateHarmonicOscillator = () => {
    // Validate inputs
    if (details.mass <= 0 || details.springConstant <= 0) {
      return; // Don't calculate with invalid inputs
    }
    
    // Validate additional inputs based on calculation type
    if (details.calculationType !== 'amplitude' && details.amplitude <= 0) {
      return;
    }
    if (details.calculationType !== 'energy' && details.totalEnergy <= 0) {
      return;
    }
    
    let result = 0;
    
    switch (details.calculationType) {
      case 'frequency':
        // ω = √(k/m), f = ω/(2π)
        const angularFreq = Math.sqrt(details.springConstant / details.mass);
        result = angularFreq / (2 * Math.PI);
        setDetails(prev => ({ 
          ...prev, 
          frequency: result,
          period: 1 / result,
          angularFrequency: angularFreq,
          totalEnergy: 0.5 * details.springConstant * Math.pow(details.amplitude, 2),
          kineticEnergy: 0.5 * details.mass * Math.pow(angularFreq * details.amplitude, 2),
          potentialEnergy: 0.5 * details.springConstant * Math.pow(details.amplitude, 2)
        }));
        break;
      case 'period':
        // T = 2π√(m/k)
        result = 2 * Math.PI * Math.sqrt(details.mass / details.springConstant);
        const freq = 1 / result;
        const angFreq = 2 * Math.PI * freq;
        setDetails(prev => ({ 
          ...prev, 
          period: result,
          frequency: freq,
          angularFrequency: angFreq,
          totalEnergy: 0.5 * details.springConstant * Math.pow(details.amplitude, 2),
          kineticEnergy: 0.5 * details.mass * Math.pow(angFreq * details.amplitude, 2),
          potentialEnergy: 0.5 * details.springConstant * Math.pow(details.amplitude, 2)
        }));
        break;
      case 'energy':
        // E = ½kA²
        result = 0.5 * details.springConstant * Math.pow(details.amplitude, 2);
        const angFreq2 = Math.sqrt(details.springConstant / details.mass);
        setDetails(prev => ({ 
          ...prev, 
          totalEnergy: result,
          kineticEnergy: 0.5 * details.mass * Math.pow(angFreq2 * details.amplitude, 2),
          potentialEnergy: result,
          frequency: angFreq2 / (2 * Math.PI),
          period: 1 / (angFreq2 / (2 * Math.PI)),
          angularFrequency: angFreq2
        }));
        break;
      case 'amplitude':
        // A = √(2E/k)
        result = Math.sqrt(2 * details.totalEnergy / details.springConstant);
        const angFreq3 = Math.sqrt(details.springConstant / details.mass);
        setDetails(prev => ({ 
          ...prev, 
          amplitude: result,
          totalEnergy: 0.5 * details.springConstant * Math.pow(result, 2),
          kineticEnergy: 0.5 * details.mass * Math.pow(angFreq3 * result, 2),
          potentialEnergy: 0.5 * details.springConstant * Math.pow(result, 2),
          frequency: angFreq3 / (2 * Math.PI),
          period: 1 / (angFreq3 / (2 * Math.PI)),
          angularFrequency: angFreq3
        }));
        break;
    }

    // Add to history
    const newCalculation: CalculationHistory = {
      id: Date.now(),
      mass: details.mass,
      springConstant: details.springConstant,
      amplitude: details.calculationType === 'amplitude' ? result : details.amplitude,
      frequency: details.calculationType === 'frequency' ? result : details.frequency,
      period: details.calculationType === 'period' ? result : details.period,
      totalEnergy: details.calculationType === 'energy' ? result : details.totalEnergy,
      calculationType: details.calculationType,
      oscillatorType: details.oscillatorType,
      timestamp: new Date()
    };

    setHistory(prev => [newCalculation, ...prev.slice(0, 9)]);
    setIsCalculated(true);
  };

  // Copy to clipboard
  const copyToClipboard = (content: string) => {
    navigator.clipboard.writeText(content);
  };

  // Clear all
  const clearAll = () => {
    setDetails({
      mass: 1.0,
      springConstant: 10.0,
      amplitude: 0.1,
      frequency: 0,
      period: 0,
      angularFrequency: 0,
      totalEnergy: 0,
      kineticEnergy: 0,
      potentialEnergy: 0,
      calculationType: 'frequency',
      oscillatorType: 'spring',
      damping: 0
    });
    setIsCalculated(false);
  };

  // Prepare data for charts
  const energyData = [
    { name: 'Kinetic Energy', value: details.kineticEnergy },
    { name: 'Potential Energy', value: details.potentialEnergy },
    { name: 'Total Energy', value: details.totalEnergy }
  ];

  const COLORS = ['#0088FE', '#FF8042', '#00C49F'];

  // Motion data over time
  const motionData = [];
  const timeRange = details.period > 0 ? details.period * 2 : 2; // Fallback to 2 seconds if period is 0
  const stepSize = timeRange > 0 ? timeRange / 50 : 0.04; // Fallback step size
  
  if (details.period > 0 && details.angularFrequency > 0 && details.amplitude > 0) {
    for (let t = 0; t <= timeRange; t += stepSize) {
      const displacement = details.amplitude * Math.cos(details.angularFrequency * t);
      const velocity = -details.amplitude * details.angularFrequency * Math.sin(details.angularFrequency * t);
      const acceleration = -details.amplitude * Math.pow(details.angularFrequency, 2) * Math.cos(details.angularFrequency * t);
      
      motionData.push({
        time: t,
        displacement,
        velocity,
        acceleration
      });
    }
  }

  // Spring constant comparison data
  const springComparisonData = Object.entries(springConstants).map(([material, k]) => ({
    material,
    springConstant: k,
    frequency: details.mass > 0 ? Math.sqrt(k / details.mass) / (2 * Math.PI) : 0,
    period: details.mass > 0 ? 2 * Math.PI * Math.sqrt(details.mass / k) : 0
  }));

  // Oscillator properties data
  const oscillatorPropertiesData = [
    { property: 'Frequency', value: details.frequency, unit: 'Hz' },
    { property: 'Period', value: details.period, unit: 's' },
    { property: 'Angular Frequency', value: details.angularFrequency, unit: 'rad/s' },
    { property: 'Amplitude', value: details.amplitude, unit: 'm' }
  ];

  return (
    <div className="space-y-3">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            {/* Calculation Type and Oscillator Type */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Calculate</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <select
                    value={details.calculationType}
                    onChange={(e) => setDetails({ ...details, calculationType: e.target.value as 'frequency' | 'period' | 'energy' | 'amplitude' })}
                    className="select select-bordered w-full"
                  >
                    <option value="frequency">Frequency</option>
                    <option value="period">Period</option>
                    <option value="energy">Total Energy</option>
                    <option value="amplitude">Amplitude</option>
                  </select>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Variable to calculate using ω = √(k/m)
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Oscillator Type</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <select
                    value={details.oscillatorType}
                    onChange={(e) => setDetails({ ...details, oscillatorType: e.target.value as 'spring' | 'pendulum' | 'torsion' })}
                    className="select select-bordered w-full"
                  >
                    <option value="spring">Spring-Mass System</option>
                    <option value="pendulum">Simple Pendulum</option>
                    <option value="torsion">Torsion Pendulum</option>
                  </select>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Type of harmonic oscillator
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Input Values */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Mass (kg)</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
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
                    Mass of the oscillating object
                  </span>
                </div>
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Spring Constant (N/m)</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="number"
                  value={details.springConstant}
                  onChange={(e) => setDetails({ ...details, springConstant: Number(e.target.value) })}
                  placeholder="Enter spring constant"
                  className="input input-bordered w-full"
                  min="0"
                  step="0.1"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Stiffness of the spring
                  </span>
                </div>
              </div>

              {details.calculationType !== 'amplitude' && (
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Amplitude (m)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={details.amplitude}
                    onChange={(e) => setDetails({ ...details, amplitude: Number(e.target.value) })}
                    placeholder="Enter amplitude"
                    className="input input-bordered w-full"
                    min="0"
                    step="0.01"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Maximum displacement from equilibrium
                    </span>
                  </div>
                </div>
              )}

              {details.calculationType !== 'energy' && (
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Total Energy (J)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={details.totalEnergy}
                    onChange={(e) => setDetails({ ...details, totalEnergy: Number(e.target.value) })}
                    placeholder="Enter total energy"
                    className="input input-bordered w-full"
                    min="0"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Total mechanical energy of the system
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Oscillator Type: ${details.oscillatorType}\nMass: ${details.mass} kg\nSpring Constant: ${details.springConstant} N/m\nAmplitude: ${details.amplitude} m\nFrequency: ${details.frequency.toFixed(3)} Hz\nPeriod: ${details.period.toFixed(3)} s\nTotal Energy: ${details.totalEnergy.toFixed(3)} J`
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
                {/* Spring Material Presets */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Spring Material</span>
                  </label>
                  <select
                    onChange={(e) => {
                      const material = e.target.value;
                      const springConstant = springConstants[material as keyof typeof springConstants];
                      setDetails({ ...details, springConstant });
                    }}
                    className="select select-bordered w-full"
                  >
                    <option value="">Select material...</option>
                    {Object.keys(springConstants).map(material => (
                      <option key={material} value={material}>{material}</option>
                    ))}
                  </select>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Predefined spring constants for different materials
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
                      Energy loss due to friction and air resistance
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
                onClick={calculateHarmonicOscillator}
                className="btn btn-primary w-full btn-lg"
                disabled={
                  details.mass <= 0 ||
                  details.springConstant <= 0 ||
                  (details.calculationType !== 'amplitude' && details.amplitude <= 0) ||
                  (details.calculationType !== 'energy' && details.totalEnergy <= 0)
                }
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate {details.calculationType.charAt(0).toUpperCase() + details.calculationType.slice(1)}
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter oscillator properties and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Oscillator Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Harmonic Oscillator Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Frequency:</span>
                    <span className="font-bold text-lg text-primary">{details.frequency.toFixed(3)} Hz</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Period:</span>
                    <span className="font-semibold">{details.period.toFixed(3)} s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Angular Frequency:</span>
                    <span className="font-semibold">{details.angularFrequency.toFixed(2)} rad/s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Amplitude:</span>
                    <span className="font-semibold">{details.amplitude} m</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Energy:</span>
                    <span className="font-semibold">{details.totalEnergy.toFixed(3)} J</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Kinetic Energy:</span>
                    <span className="font-semibold">{details.kineticEnergy.toFixed(3)} J</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Potential Energy:</span>
                    <span className="font-semibold text-warning">{details.potentialEnergy.toFixed(3)} J</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Formula:</span>
                    <span className="font-semibold">ω = √(k/m)</span>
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
                      onClick={() => setActiveChart('energy')}
                      className={`btn btn-xs ${activeChart === 'energy' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Energy
                    </button>
                    <button
                      onClick={() => setActiveChart('motion')}
                      className={`btn btn-xs ${activeChart === 'motion' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Motion
                    </button>
                    <button
                      onClick={() => setActiveChart('properties')}
                      className={`btn btn-xs ${activeChart === 'properties' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Properties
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
                  {activeChart === 'energy' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={energyData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                        >
                          {energyData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip 
                          formatter={(value) => [`${Number(value).toFixed(3)} J`, '']}
                        />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'motion' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={motionData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis 
                          dataKey="time" 
                          tickFormatter={(value) => Number(value).toFixed(3)}
                        />
                        <YAxis 
                          tickFormatter={(value) => Number(value).toFixed(3)}
                        />
                        <Tooltip 
                          formatter={(value, name) => [
                            `${Number(value).toFixed(3)} ${name === 'displacement' ? 'm' : name === 'velocity' ? 'm/s' : 'm/s²'}`,
                            typeof name === 'string' ? name.charAt(0).toUpperCase() + name.slice(1) : String(name)
                          ]}
                          labelFormatter={(label) => `Time: ${label} s`}
                        />
                        <Legend />
                        <Line type="monotone" dataKey="displacement" stroke="#8884d8" strokeWidth={2} dot={false} />
                        <Line type="monotone" dataKey="velocity" stroke="#82ca9d" strokeWidth={2} dot={false} />
                        <Line type="monotone" dataKey="acceleration" stroke="#ffc658" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'properties' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={oscillatorPropertiesData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="property" />
                        <YAxis 
                          tickFormatter={(value) => Number(value).toFixed(3)}
                        />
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
                        data={springComparisonData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="material" />
                        <YAxis 
                          tickFormatter={(value) => `${value.toFixed(3)} Hz`}
                        />
                        <Tooltip 
                          formatter={(value) => [`${Number(value).toFixed(3)} Hz`, 'Frequency']}
                        />
                        <Legend />
                        <Bar dataKey="frequency" fill="#FF8042" />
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
                    `${calc.oscillatorType}: m=${calc.mass}kg, k=${calc.springConstant}N/m, A=${calc.amplitude}m, f=${calc.frequency.toFixed(3)}Hz, T=${calc.period.toFixed(3)}s, E=${calc.totalEnergy.toFixed(3)}J`
                  ).join('\n')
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
                    <th>Mass (kg)</th>
                    <th>Spring Constant (N/m)</th>
                    <th>Amplitude (m)</th>
                    <th>Frequency (Hz)</th>
                    <th>Period (s)</th>
                    <th>Total Energy (J)</th>
                    <th>Calculated</th>
                    <th>Time</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((calc) => (
                    <tr key={calc.id}>
                      <td className="font-medium capitalize">{calc.oscillatorType}</td>
                      <td className="font-mono">{calc.mass}</td>
                      <td className="font-mono">{calc.springConstant}</td>
                      <td className="font-mono">{calc.amplitude}</td>
                      <td className="font-mono">{calc.frequency.toFixed(3)}</td>
                      <td className="font-mono">{calc.period.toFixed(3)}</td>
                      <td className="font-mono">{calc.totalEnergy.toFixed(3)}</td>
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