"use client";

import { useState } from 'react';
import { 
  LineChart, 
  Line, 
  CartesianGrid, 
  ResponsiveContainer, 
  Tooltip, 
  XAxis, 
  YAxis, 
  PieChart, 
  Pie, 
  Cell, 
  Legend,
  AreaChart,
  Area,
  BarChart,
  Bar
} from 'recharts';

interface CapacitanceDetails {
  area: number;
  distance: number;
  dielectricConstant: number;
  capacitance: number;
  energy: number;
  charge: number;
  voltage: number;
  capacitanceType: 'parallel' | 'series' | 'single';
  numberOfCapacitors: number;
}

interface CalculationHistory {
  id: number;
  area: number;
  distance: number;
  dielectricConstant: number;
  capacitance: number;
  energy: number;
  timestamp: Date;
}

type CapacitanceCalculatorProps = {
  initialArea?: number;
  initialDistance?: number;
};

const CapacitanceCalculator = ({ 
  initialArea = 0.01, 
  initialDistance = 0.001 
}: CapacitanceCalculatorProps) => {
  const [capacitanceDetails, setCapacitanceDetails] = useState<CapacitanceDetails>({
    area: initialArea,
    distance: initialDistance,
    dielectricConstant: 1, // Air
    capacitance: 0,
    energy: 0,
    charge: 0,
    voltage: 12,
    capacitanceType: 'single',
    numberOfCapacitors: 1
  });

  const [calculationHistory, setCalculationHistory] = useState<CalculationHistory[]>([]);

  const [activeChart, setActiveChart] = useState<'breakdown' | 'energy' | 'charge' | 'comparison'>('breakdown');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);
  const [copied, setCopied] = useState<'summary' | 'history' | null>(null);

  // Permittivity of free space
  const epsilon0 = 8.854e-12; // F/m

  // Calculate capacitance using C = ε₀εᵣA/d
  const calculateCapacitance = (area: number, distance: number, dielectricConstant: number, type: string, count: number): number => {
    const singleCapacitance = (epsilon0 * dielectricConstant * area) / distance;
    
    switch (type) {
      case 'parallel':
        return singleCapacitance * count;
      case 'series':
        return singleCapacitance / count;
      default:
        return singleCapacitance;
    }
  };

  // Calculate energy stored in capacitor: E = ½CV²
  const calculateEnergy = (capacitance: number, voltage: number): number => {
    return 0.5 * capacitance * voltage * voltage;
  };

  // Calculate charge stored: Q = CV
  const calculateCharge = (capacitance: number, voltage: number): number => {
    return capacitance * voltage;
  };

  // Process capacitance calculation
  const calculateCapacitanceResult = () => {
    const capacitance = calculateCapacitance(
      capacitanceDetails.area,
      capacitanceDetails.distance,
      capacitanceDetails.dielectricConstant,
      capacitanceDetails.capacitanceType,
      capacitanceDetails.numberOfCapacitors
    );
    
    const energy = calculateEnergy(capacitance, capacitanceDetails.voltage);
    const charge = calculateCharge(capacitance, capacitanceDetails.voltage);
    
    const newCalculation: CalculationHistory = {
      id: Date.now(),
      area: capacitanceDetails.area,
      distance: capacitanceDetails.distance,
      dielectricConstant: capacitanceDetails.dielectricConstant,
      capacitance,
      energy,
      timestamp: new Date()
    };
    
    setCapacitanceDetails(prev => ({
      ...prev,
      capacitance,
      energy,
      charge
    }));
    
    setCalculationHistory(prev => [newCalculation, ...prev.slice(0, 9)]);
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
    setCapacitanceDetails({
      area: 0,
      distance: 0,
      dielectricConstant: 1,
      capacitance: 0,
      energy: 0,
      charge: 0,
      voltage: 12,
      capacitanceType: 'single',
      numberOfCapacitors: 1
    });
    setIsCalculated(false);
  };

  // Consolidated typed input handler
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    setCapacitanceDetails(prev => ({
      ...prev,
      [name]: name === 'area' || name === 'distance' || name === 'dielectricConstant' || 
              name === 'voltage' || name === 'numberOfCapacitors'
        ? Number(value)
        : value
    }));
  };

  // Prepare data for charts
  const breakdownData = [
    { name: 'Capacitance', value: capacitanceDetails.capacitance },
    { name: 'Energy', value: capacitanceDetails.energy },
    { name: 'Charge', value: capacitanceDetails.charge }
  ];

  const COLORS = ['#0088FE', '#FF8042', '#FFBB28'];

  // Generate energy vs voltage data
  const energyData = [];
  for (let v = 1; v <= 50; v += 1) {
    const energy = calculateEnergy(capacitanceDetails.capacitance, v);
    energyData.push({
      voltage: v,
      energy: energy,
      charge: calculateCharge(capacitanceDetails.capacitance, v)
    });
  }

  // Generate capacitance vs area data
  const areaData = [];
  for (let a = 0.001; a <= 0.1; a += 0.001) {
    const cap = calculateCapacitance(a, capacitanceDetails.distance, capacitanceDetails.dielectricConstant, 'single', 1);
    areaData.push({
      area: a * 10000, // Convert to cm²
      capacitance: cap * 1e6, // Convert to μF
      energy: calculateEnergy(cap, capacitanceDetails.voltage)
    });
  }

  // Generate comparison data for different dielectric constants
  const dielectricData = [
    { name: 'Air', constant: 1, capacitance: calculateCapacitance(capacitanceDetails.area, capacitanceDetails.distance, 1, 'single', 1) },
    { name: 'Paper', constant: 3.5, capacitance: calculateCapacitance(capacitanceDetails.area, capacitanceDetails.distance, 3.5, 'single', 1) },
    { name: 'Glass', constant: 5, capacitance: calculateCapacitance(capacitanceDetails.area, capacitanceDetails.distance, 5, 'single', 1) },
    { name: 'Mica', constant: 6, capacitance: calculateCapacitance(capacitanceDetails.area, capacitanceDetails.distance, 6, 'single', 1) },
    { name: 'Ceramic', constant: 80, capacitance: calculateCapacitance(capacitanceDetails.area, capacitanceDetails.distance, 80, 'single', 1) }
  ];

  // Custom tooltip for energy chart
  const EnergyTooltip = ({ 
    active, 
    payload, 
    label 
  }: {
    active?: boolean;
    payload?: Array<{ value: number }>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      const value = payload[0].value ?? 0;
      
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Voltage: {label}V</p>
          <p className="text-sm">
            Energy: <span className="font-medium">{(value * 1e6).toFixed(3)} μJ</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const renderCustomizedLabel = ({
    name, 
    percent
  }: {
    name: string;
    percent: number;
  }) => {
    return `${name}: ${(percent * 100).toFixed(0)}%`;
  };

  return (
    <div className="space-y-3">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            {/* Area and Distance - Side by side on larger screens */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Area - Takes more space on large screens */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Plate Area (m²)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    name="area"
                    value={capacitanceDetails.area}
                    onChange={handleInputChange}
                    placeholder="Enter plate area"
                    className="input input-bordered w-full"
                    min="0.0001"
                    step="0.0001"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Area of capacitor plates in square meters
                    </span>
                  </div>
                </div>
              </div>

              {/* Distance - Takes less space on large screens */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Plate Separation (m)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    name="distance"
                    value={capacitanceDetails.distance}
                    onChange={handleInputChange}
                    placeholder="Enter separation distance"
                    className="input input-bordered w-full"
                    min="0.0001"
                    step="0.0001"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Distance between capacitor plates
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Dielectric Constant and Voltage */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Dielectric Constant (εᵣ)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    name="dielectricConstant"
                    value={capacitanceDetails.dielectricConstant}
                    onChange={handleInputChange}
                    placeholder="Enter dielectric constant"
                    className="input input-bordered w-full"
                    min="1"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Relative permittivity of dielectric material
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Voltage (V)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    name="voltage"
                    value={capacitanceDetails.voltage}
                    onChange={handleInputChange}
                    placeholder="Enter voltage"
                    className="input input-bordered w-full"
                    min="0"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Applied voltage across capacitor
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action buttons - positioned above Advanced Options */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Capacitance: ${(capacitanceDetails.capacitance * 1e6).toFixed(3)} μF\nEnergy: ${(capacitanceDetails.energy * 1e6).toFixed(3)} μJ\nCharge: ${(capacitanceDetails.charge * 1e6).toFixed(3)} μC`,
                  'summary'
                )}
                disabled={capacitanceDetails.capacitance === 0}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>{copied === 'summary' ? 'Copied!' : 'Copy Summary'}</span>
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
                {/* Capacitor Configuration */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Capacitor Configuration</span>
                  </label>
                  <select
                    name="capacitanceType"
                    value={capacitanceDetails.capacitanceType}
                    onChange={handleInputChange}
                    className="select select-bordered"
                  >
                    <option value="single">Single Capacitor</option>
                    <option value="parallel">Parallel Connection</option>
                    <option value="series">Series Connection</option>
                  </select>
                </div>

                {/* Number of Capacitors */}
                {capacitanceDetails.capacitanceType !== 'single' && (
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Number of Capacitors</span>
                    </label>
                    <input
                      type="number"
                      name="numberOfCapacitors"
                      value={capacitanceDetails.numberOfCapacitors}
                      onChange={handleInputChange}
                      placeholder="Enter number of capacitors"
                      className="input input-bordered"
                      min="2"
                      max="10"
                      step="1"
                    />
                  </div>
                )}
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
                onClick={calculateCapacitanceResult}
                className="btn btn-primary w-full btn-lg"
                disabled={capacitanceDetails.area <= 0 || capacitanceDetails.distance <= 0 || capacitanceDetails.dielectricConstant <= 0 || capacitanceDetails.voltage <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Capacitance
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter capacitor details and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Capacitance Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Capacitance Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Capacitance:</span>
                    <span className="font-bold text-lg text-primary">{(capacitanceDetails.capacitance * 1e6).toFixed(3)} μF</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Energy Stored:</span>
                    <span className="font-semibold">{(capacitanceDetails.energy * 1e6).toFixed(3)} μJ</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Charge Stored:</span>
                    <span className="font-semibold">{(capacitanceDetails.charge * 1e6).toFixed(3)} μC</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Configuration:</span>
                    <span className="font-semibold capitalize">
                      {capacitanceDetails.capacitanceType}
                      {capacitanceDetails.capacitanceType !== 'single' && ` (${capacitanceDetails.numberOfCapacitors} capacitors)`}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Formula Used:</span>
                    <span className="font-semibold text-sm">C = ε₀εᵣA/d</span>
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
                      onClick={() => setActiveChart('breakdown')}
                      className={`btn btn-xs ${activeChart === 'breakdown' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Breakdown
                    </button>
                    <button
                      onClick={() => setActiveChart('energy')}
                      className={`btn btn-xs ${activeChart === 'energy' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Energy
                    </button>
                    <button
                      onClick={() => setActiveChart('charge')}
                      className={`btn btn-xs ${activeChart === 'charge' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Charge
                    </button>
                    <button
                      onClick={() => setActiveChart('comparison')}
                      className={`btn btn-xs ${activeChart === 'comparison' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Comparison
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {activeChart === 'breakdown' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={breakdownData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={renderCustomizedLabel}
                        >
                          {breakdownData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip 
                          formatter={(value) => [`${(Number(value) * 1e6).toFixed(3)}`, '']}
                        />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'energy' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={energyData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="voltage" />
                        <YAxis 
                          tickFormatter={(value) => `${Number(value).toFixed(1)}μF`}
                        />
                        <Tooltip content={<EnergyTooltip />} />
                        <Area type="monotone" dataKey="energy" stackId="1" stroke="#0088FE" fill="#0088FE" />
                        <Area type="monotone" dataKey="charge" stackId="1" stroke="#FF8042" fill="#FF8042" />
                        <Legend />
                      </AreaChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'charge' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={areaData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="area" />
                        <YAxis 
                          tickFormatter={(value) => `${Number(value).toFixed(1)}μF`}
                        />
                        <Tooltip formatter={(value) => [`${Number(value).toFixed(3)}`, '']} />
                        <Line type="monotone" dataKey="capacitance" stroke="#8884d8" strokeWidth={2} dot={false} />
                        <Legend />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'comparison' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={dielectricData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis 
                          tickFormatter={(value) => `${Number(value).toFixed(1)}μF`}
                        />
                        <Tooltip formatter={(value) => [`${Number(value).toFixed(3)} μF`, 'Capacitance']} />
                        <Legend />
                        <Bar dataKey="capacitance" fill="#0088FE" name="Capacitance" />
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
      {isCalculated && calculationHistory.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <div className="flex justify-between items-center mb-4">
              <h3 className="card-title text-base">Calculation History</h3>
              <button
                onClick={() => copyToClipboard(
                  calculationHistory.map(calc => 
                    `Area: ${calc.area}m², Distance: ${calc.distance}m, εᵣ: ${calc.dielectricConstant}, C: ${(calc.capacitance * 1e6).toFixed(3)}μF, E: ${(calc.energy * 1e6).toFixed(3)}μJ`
                  ).join('\n'),
                  'history'
                )}
                className="btn btn-outline btn-sm"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                {copied === 'history' ? 'Copied!' : 'Copy History'}
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Area (m²)</th>
                    <th>Distance (m)</th>
                    <th>εᵣ</th>
                    <th>Capacitance (μF)</th>
                    <th>Energy (μJ)</th>
                    <th>Time</th>
                  </tr>
                </thead>
                <tbody>
                  {calculationHistory.map((calc) => (
                    <tr key={calc.id}>
                      <td className="font-mono">{calc.area.toFixed(4)}</td>
                      <td className="font-mono">{calc.distance.toFixed(4)}</td>
                      <td className="font-mono">{calc.dielectricConstant}</td>
                      <td className="font-mono">{(calc.capacitance * 1e6).toFixed(3)}</td>
                      <td className="font-mono">{(calc.energy * 1e6).toFixed(3)}</td>
                      <td className="text-sm">{calc.timestamp.toLocaleTimeString()}</td>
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

export default CapacitanceCalculator;