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

interface HeatCapacityDetails {
  mass: number;
  specificHeat: number;
  initialTemp: number;
  finalTemp: number;
  heatEnergy: number;
  heatCapacity: number;
  material: string;
  unit: 'J/kg·K' | 'cal/g·°C' | 'kJ/kg·K';
  phase: 'solid' | 'liquid' | 'gas';
}

interface CalculationHistory {
  id: number;
  mass: number;
  specificHeat: number;
  initialTemp: number;
  finalTemp: number;
  heatEnergy: number;
  material: string;
  timestamp: Date;
}

export default function HeatCapacityCalculator() {
  const [details, setDetails] = useState<HeatCapacityDetails>({
    mass: 100,
    specificHeat: 4.18,
    initialTemp: 20,
    finalTemp: 100,
    heatEnergy: 0,
    heatCapacity: 0,
    material: 'Water',
    unit: 'J/kg·K',
    phase: 'liquid'
  });

  const [history, setHistory] = useState<CalculationHistory[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'history'>(null);
  const [activeChart, setActiveChart] = useState<'energy' | 'temperature' | 'material' | 'comparison'>('energy');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);

  // Material specific heat capacities (J/kg·K)
  const materialHeatCapacities = {
    'Water': 4186,
    'Ice': 2100,
    'Steam': 2010,
    'Aluminum': 900,
    'Iron': 450,
    'Copper': 385,
    'Lead': 130,
    'Gold': 129,
    'Silver': 235,
    'Glass': 840,
    'Concrete': 880,
    'Wood': 1700,
    'Air': 1005,
    'Ethanol': 2440,
    'Mercury': 140
  };

  // Calculate heat capacity and energy
  const calculateHeatCapacity = () => {
    const deltaT = details.finalTemp - details.initialTemp;
    const heatEnergy = details.mass * details.specificHeat * deltaT;
    const heatCapacity = details.mass * details.specificHeat;

    setDetails(prev => ({
      ...prev,
      heatEnergy,
      heatCapacity
    }));

    // Add to history
    const newCalculation: CalculationHistory = {
      id: Date.now(),
      mass: details.mass,
      specificHeat: details.specificHeat,
      initialTemp: details.initialTemp,
      finalTemp: details.finalTemp,
      heatEnergy,
      material: details.material,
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
      mass: 0,
      specificHeat: 4.18,
      initialTemp: 0,
      finalTemp: 0,
      heatEnergy: 0,
      heatCapacity: 0,
      material: 'Water',
      unit: 'J/kg·K',
      phase: 'liquid'
    });
    setIsCalculated(false);
  };

  // Prepare data for charts
  const energyData = [
    { name: 'Mass', value: details.mass },
    { name: 'Heat Energy', value: Math.abs(details.heatEnergy) },
    { name: 'Heat Capacity', value: details.heatCapacity }
  ];

  const COLORS = ['#0088FE', '#FF8042', '#00C49F'];

  // Temperature vs Energy data
  const temperatureData = [];
  const tempRange = 50;
  for (let i = details.initialTemp - tempRange; i <= details.initialTemp + tempRange; i += 5) {
    const deltaT = i - details.initialTemp;
    const energy = details.mass * details.specificHeat * deltaT;
    temperatureData.push({
      temperature: i,
      energy: energy,
      heatCapacity: details.mass * details.specificHeat
    });
  }

  // Material comparison data
  const materialComparisonData = Object.entries(materialHeatCapacities).map(([material, heatCap]) => ({
    material,
    specificHeat: heatCap,
    heatCapacity: details.mass * heatCap,
    energy: details.mass * heatCap * (details.finalTemp - details.initialTemp)
  }));

  // Comparison data for different materials
  const comparisonData = Object.entries(materialHeatCapacities).slice(0, 8).map(([material, heatCap]) => ({
    material,
    energy: details.mass * heatCap * (details.finalTemp - details.initialTemp),
    specificHeat: heatCap
  }));

  return (
    <div className="space-y-3">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            {/* Mass and Material */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="w-full lg:w-2/3">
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
                      Mass of the material in kilograms
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/3">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Material</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <select
                    value={details.material}
                    onChange={(e) => {
                      const material = e.target.value;
                      setDetails({
                        ...details,
                        material,
                        specificHeat: materialHeatCapacities[material as keyof typeof materialHeatCapacities] || 4.18
                      });
                    }}
                    className="select select-bordered w-full"
                  >
                    {Object.keys(materialHeatCapacities).map(material => (
                      <option key={material} value={material}>{material}</option>
                    ))}
                  </select>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Material type affects specific heat capacity
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Temperature Range */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Initial Temperature (°C)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={details.initialTemp}
                    onChange={(e) => setDetails({ ...details, initialTemp: Number(e.target.value) })}
                    placeholder="Enter initial temperature"
                    className="input input-bordered w-full"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Starting temperature of the material
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Final Temperature (°C)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={details.finalTemp}
                    onChange={(e) => setDetails({ ...details, finalTemp: Number(e.target.value) })}
                    placeholder="Enter final temperature"
                    className="input input-bordered w-full"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Final temperature of the material
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Mass: ${details.mass} kg\nMaterial: ${details.material}\nTemperature Change: ${details.finalTemp - details.initialTemp}°C\nHeat Energy: ${details.heatEnergy.toFixed(2)} J\nHeat Capacity: ${details.heatCapacity.toFixed(2)} J/K`,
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
                {/* Custom Specific Heat */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Custom Specific Heat Capacity</span>
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={details.specificHeat}
                      onChange={(e) => setDetails({ ...details, specificHeat: Number(e.target.value) })}
                      placeholder="Enter specific heat"
                      className="input input-bordered flex-1"
                      step="0.01"
                      min="0"
                    />
                    <select
                      value={details.unit}
                      onChange={(e) => setDetails({ ...details, unit: e.target.value as 'J/kg·K' | 'cal/g·°C' | 'kJ/kg·K' })}
                      className="select select-bordered"
                    >
                      <option value="J/kg·K">J/kg·K</option>
                      <option value="cal/g·°C">cal/g·°C</option>
                      <option value="kJ/kg·K">kJ/kg·K</option>
                    </select>
                  </div>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Specific heat capacity of the material
                    </span>
                  </div>
                </div>

                {/* Phase */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Phase</span>
                  </label>
                  <select
                    value={details.phase}
                    onChange={(e) => setDetails({ ...details, phase: e.target.value as 'solid' | 'liquid' | 'gas' })}
                    className="select select-bordered w-full"
                  >
                    <option value="solid">Solid</option>
                    <option value="liquid">Liquid</option>
                    <option value="gas">Gas</option>
                  </select>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Physical phase of the material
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
                onClick={calculateHeatCapacity}
                className="btn btn-primary w-full btn-lg"
                disabled={details.mass <= 0 || details.initialTemp === details.finalTemp}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Heat Capacity
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter material details and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Heat Capacity Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Heat Capacity Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Heat Energy:</span>
                    <span className="font-bold text-lg text-primary">{details.heatEnergy.toFixed(2)} J</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Heat Capacity:</span>
                    <span className="font-semibold">{details.heatCapacity.toFixed(2)} J/K</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Temperature Change:</span>
                    <span className="font-semibold">{details.finalTemp - details.initialTemp}°C</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Specific Heat:</span>
                    <span className="font-semibold">{details.specificHeat} J/kg·K</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Material:</span>
                    <span className="font-semibold">{details.material}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Mass:</span>
                    <span className="font-semibold text-warning">{details.mass} kg</span>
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
                      onClick={() => setActiveChart('temperature')}
                      className={`btn btn-xs ${activeChart === 'temperature' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Temperature
                    </button>
                    <button
                      onClick={() => setActiveChart('material')}
                      className={`btn btn-xs ${activeChart === 'material' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Materials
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
                          formatter={(value) => [`${Number(value).toFixed(2)}`, '']}
                        />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'temperature' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={temperatureData}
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
                          tickFormatter={(value) => `${(value / 1000).toFixed(1)} kJ`}
                        />
                        <Tooltip 
                          formatter={(value, name) => [`${(Number(value) / 1000).toFixed(2)} kJ`, name === 'energy' ? 'Energy' : 'Heat Capacity']}
                          labelFormatter={(label) => `Temperature: ${label}°C`}
                        />
                        <Legend />
                        <Line type="monotone" dataKey="energy" stroke="#8884d8" strokeWidth={2} dot={false} />
                        <Line type="monotone" dataKey="heatCapacity" stroke="#82ca9d" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'material' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={materialComparisonData}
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
                          tickFormatter={(value) => `${value.toFixed(0)} J/kg·K`}
                        />
                        <Tooltip 
                          formatter={(value) => [`${Number(value).toFixed(0)} J/kg·K`, 'Specific Heat']}
                        />
                        <Legend />
                        <Bar dataKey="specificHeat" fill="#8884d8" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'comparison' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={comparisonData}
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
                          tickFormatter={(value) => `${(value / 1000).toFixed(1)} kJ`}
                        />
                        <Tooltip 
                          formatter={(value) => [`${(Number(value) / 1000).toFixed(2)} kJ`, 'Energy']}
                        />
                        <Legend />
                        <Bar dataKey="energy" fill="#FF8042" />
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
                    `${calc.material}: ${calc.mass}kg, ${calc.heatEnergy.toFixed(2)}J (ΔT: ${calc.finalTemp - calc.initialTemp}°C)`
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
                    <th>Material</th>
                    <th>Mass (kg)</th>
                    <th>Heat Energy (J)</th>
                    <th>ΔT (°C)</th>
                    <th>Specific Heat</th>
                    <th>Time</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((calc) => (
                    <tr key={calc.id}>
                      <td className="font-medium">{calc.material}</td>
                      <td className="font-mono">{calc.mass}</td>
                      <td className="font-mono">{calc.heatEnergy.toFixed(2)}</td>
                      <td className="font-mono">{calc.finalTemp - calc.initialTemp}</td>
                      <td className="font-mono">{calc.specificHeat}</td>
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