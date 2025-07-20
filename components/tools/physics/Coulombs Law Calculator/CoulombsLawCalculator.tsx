"use client";

import React, { useEffect, useState } from 'react';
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

interface CoulombsLawDetails {
  charge1: number;
  charge2: number;
  distance: number;
  force: number;
  electricField: number;
  potentialEnergy: number;
  calculationType: 'force' | 'field' | 'energy';
  medium: 'vacuum' | 'air' | 'water' | 'oil';
  dielectricConstant: number;
}

interface CalculationHistory {
  id: number;
  charge1: number;
  charge2: number;
  distance: number;
  force: number;
  electricField: number;
  timestamp: Date;
}

type CoulombsLawCalculatorProps = {
  initialCharge1?: number;
  initialCharge2?: number;
};

export default function CoulombsLawCalculator({ 
  initialCharge1 = 1e-6, 
  initialCharge2 = -1e-6 
}: CoulombsLawCalculatorProps): React.JSX.Element {
  const [coulombsLawDetails, setCoulombsLawDetails] = useState<CoulombsLawDetails>({
    charge1: initialCharge1,
    charge2: initialCharge2,
    distance: 0.1, // 10 cm
    force: 0,
    electricField: 0,
    potentialEnergy: 0,
    calculationType: 'force',
    medium: 'vacuum',
    dielectricConstant: 1
  });

  const [calculationHistory, setCalculationHistory] = useState<CalculationHistory[]>([]);

  const [activeChart, setActiveChart] = useState<'breakdown' | 'force' | 'field' | 'comparison'>('breakdown');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);
  const [copied, setCopied] = useState<'summary' | 'history' | null>(null);

  // Coulomb's constant
  const k = 8.99e9; // N⋅m²/C²

  // Dielectric constants for different media
  const dielectricConstants = {
    vacuum: 1,
    air: 1.0006,
    water: 80,
    oil: 2.2
  };

  // Calculate electrostatic force: F = k|q₁q₂|/r²
  const calculateForce = (charge1: number, charge2: number, distance: number, dielectricConstant: number): number => {
    return (k * Math.abs(charge1 * charge2)) / (distance * distance * dielectricConstant);
  };

  // Calculate electric field: E = k|q|/r²
  const calculateElectricField = (charge: number, distance: number, dielectricConstant: number): number => {
    return (k * Math.abs(charge)) / (distance * distance * dielectricConstant);
  };

  // Calculate potential energy: U = kq₁q₂/r
  const calculatePotentialEnergy = (charge1: number, charge2: number, distance: number, dielectricConstant: number): number => {
    return (k * charge1 * charge2) / (distance * dielectricConstant);
  };

  // Process Coulomb's law calculation
  const calculateCoulombsLawResult = () => {
    const force = calculateForce(
      coulombsLawDetails.charge1,
      coulombsLawDetails.charge2,
      coulombsLawDetails.distance,
      coulombsLawDetails.dielectricConstant
    );
    
    const electricField = calculateElectricField(
      coulombsLawDetails.charge1,
      coulombsLawDetails.distance,
      coulombsLawDetails.dielectricConstant
    );
    
    const potentialEnergy = calculatePotentialEnergy(
      coulombsLawDetails.charge1,
      coulombsLawDetails.charge2,
      coulombsLawDetails.distance,
      coulombsLawDetails.dielectricConstant
    );
    
    const newCalculation: CalculationHistory = {
      id: Date.now(),
      charge1: coulombsLawDetails.charge1,
      charge2: coulombsLawDetails.charge2,
      distance: coulombsLawDetails.distance,
      force,
      electricField,
      timestamp: new Date()
    };
    
    setCoulombsLawDetails(prev => ({
      ...prev,
      force,
      electricField,
      potentialEnergy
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
    setCoulombsLawDetails({
      charge1: 0,
      charge2: 0,
      distance: 0,
      force: 0,
      electricField: 0,
      potentialEnergy: 0,
      calculationType: 'force',
      medium: 'vacuum',
      dielectricConstant: 1
    });
    setIsCalculated(false);
  };

  // Update dielectric constant when medium changes
  useEffect(() => {
    setCoulombsLawDetails(prev => ({
      ...prev,
      dielectricConstant: dielectricConstants[prev.medium]
    }));
  }, [coulombsLawDetails.medium]);

  // Prepare data for charts
  const breakdownData = [
    { name: 'Force', value: coulombsLawDetails.force },
    { name: 'Electric Field', value: coulombsLawDetails.electricField },
    { name: 'Potential Energy', value: Math.abs(coulombsLawDetails.potentialEnergy) }
  ];

  const COLORS = ['#0088FE', '#FF8042', '#FFBB28'];

  // Generate force vs distance data
  const forceData = [];
  for (let d = 0.01; d <= 1; d += 0.01) {
    const force = calculateForce(
      coulombsLawDetails.charge1,
      coulombsLawDetails.charge2,
      d,
      coulombsLawDetails.dielectricConstant
    );
    const field = calculateElectricField(
      coulombsLawDetails.charge1,
      d,
      coulombsLawDetails.dielectricConstant
    );
    forceData.push({
      distance: d,
      force: force,
      field: field
    });
  }

  // Generate force vs charge data
  const chargeData = [];
  for (let q = -5e-6; q <= 5e-6; q += 1e-7) {
    const force = calculateForce(
      coulombsLawDetails.charge1,
      q,
      coulombsLawDetails.distance,
      coulombsLawDetails.dielectricConstant
    );
    chargeData.push({
      charge: q * 1e6, // Convert to μC for display
      force: force,
      sign: q >= 0 ? 'Positive' : 'Negative'
    });
  }

  // Generate comparison data for different media
  const mediaData = [
    { name: 'Vacuum', constant: 1, force: calculateForce(coulombsLawDetails.charge1, coulombsLawDetails.charge2, coulombsLawDetails.distance, 1) },
    { name: 'Air', constant: 1.0006, force: calculateForce(coulombsLawDetails.charge1, coulombsLawDetails.charge2, coulombsLawDetails.distance, 1.0006) },
    { name: 'Water', constant: 80, force: calculateForce(coulombsLawDetails.charge1, coulombsLawDetails.charge2, coulombsLawDetails.distance, 80) },
    { name: 'Oil', constant: 2.2, force: calculateForce(coulombsLawDetails.charge1, coulombsLawDetails.charge2, coulombsLawDetails.distance, 2.2) }
  ];

  // Custom tooltip for force chart
  const ForceTooltip = ({ active, payload, label }: {
    active?: boolean;
    payload?: Array<{ value: number; name?: string }>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Distance: {Number(label).toFixed(2)}m</p>
          <p className="text-sm">
            Force: <span className="font-medium">{(payload[0].value * 1e6).toFixed(2)} μN</span>
          </p>
          <p className="text-sm">
            Field: <span className="font-medium">{(payload[1].value).toFixed(2)} N/C</span>
          </p>
        </div>
      );
    }
    return null;
  };

  // Custom tooltip for charge chart
  const ChargeTooltip = ({ active, payload, label }: {
    active?: boolean;
    payload?: Array<{ value: number; name?: string }>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Charge: {Number(label).toFixed(2)}μC</p>
          <p className="text-sm">
            Force: <span className="font-medium">{(payload[0].value * 1e6).toFixed(2)} μN</span>
          </p>
        </div>
      );
    }
    return null;
  };

  // Custom tooltip for media comparison
  const MediaTooltip = ({ active, payload, label }: {
    active?: boolean;
    payload?: Array<{ value: number; name?: string }>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">
            Force: <span className="font-medium">{(payload[0].value * 1e6).toFixed(2)} μN</span>
          </p>
        </div>
      );
    }
    return null;
  };

  // Get force direction
  const getForceDirection = () => {
    if (coulombsLawDetails.charge1 * coulombsLawDetails.charge2 > 0) return 'Repulsive';
    if (coulombsLawDetails.charge1 * coulombsLawDetails.charge2 < 0) return 'Attractive';
    return 'No force';
  };

  // Format charge for display
  const formatCharge = (charge: number) => {
    if (Math.abs(charge) >= 1e-3) return `${(charge * 1e3).toFixed(3)} mC`;
    if (Math.abs(charge) >= 1e-6) return `${(charge * 1e6).toFixed(3)} μC`;
    if (Math.abs(charge) >= 1e-9) return `${(charge * 1e9).toFixed(3)} nC`;
    return `${(charge * 1e12).toFixed(3)} pC`;
  };

  return (
    <div className="space-y-3">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            {/* Charges and Distance */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Charge 1 */}
              <div className="w-full lg:w-1/3">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Charge 1 (C)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={coulombsLawDetails.charge1}
                    onChange={(e) => setCoulombsLawDetails({ ...coulombsLawDetails, charge1: Number(e.target.value) })}
                    placeholder="Enter charge 1"
                    className="input input-bordered w-full"
                    step="1e-9"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    {formatCharge(coulombsLawDetails.charge1)}
                  </div>
                </div>
              </div>

              {/* Charge 2 */}
              <div className="w-full lg:w-1/3">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Charge 2 (C)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={coulombsLawDetails.charge2}
                    onChange={(e) => setCoulombsLawDetails({ ...coulombsLawDetails, charge2: Number(e.target.value) })}
                    placeholder="Enter charge 2"
                    className="input input-bordered w-full"
                    step="1e-9"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    {formatCharge(coulombsLawDetails.charge2)}
                  </div>
                </div>
              </div>

              {/* Distance */}
              <div className="w-full lg:w-1/3">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Distance (m)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={coulombsLawDetails.distance}
                    onChange={(e) => setCoulombsLawDetails({ ...coulombsLawDetails, distance: Number(e.target.value) })}
                    placeholder="Enter distance"
                    className="input input-bordered w-full"
                    min="0.001"
                    step="0.001"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    {(coulombsLawDetails.distance * 100).toFixed(1)} cm
                  </div>
                </div>
              </div>
            </div>

            {/* Medium Selection */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Medium</span>
              </label>
              <select
                value={coulombsLawDetails.medium}
                onChange={(e) => setCoulombsLawDetails({ ...coulombsLawDetails, medium: e.target.value as 'vacuum' | 'air' | 'water' | 'oil' })}
                className="select select-bordered w-full"
              >
                <option value="vacuum">Vacuum</option>
                <option value="air">Air</option>
                <option value="water">Water</option>
                <option value="oil">Oil</option>
              </select>
              <div className="mt-2 text-sm text-base-content/50">
                Dielectric constant: {coulombsLawDetails.dielectricConstant}
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Charge 1: ${formatCharge(coulombsLawDetails.charge1)}\nCharge 2: ${formatCharge(coulombsLawDetails.charge2)}\nDistance: ${coulombsLawDetails.distance.toFixed(2)}m\nForce: ${(coulombsLawDetails.force * 1e6).toFixed(2)} μN\nDirection: ${getForceDirection()}`,
                  'summary'
                )}
                disabled={coulombsLawDetails.force === 0}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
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
                {/* Calculation Type */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Calculation Type</span>
                  </label>
                  <select
                    value={coulombsLawDetails.calculationType}
                    onChange={(e) => setCoulombsLawDetails({ ...coulombsLawDetails, calculationType: e.target.value as 'force' | 'field' | 'energy' })}
                    className="select select-bordered w-full"
                  >
                    <option value="force">Force Analysis</option>
                    <option value="field">Electric Field</option>
                    <option value="energy">Potential Energy</option>
                  </select>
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
                onClick={calculateCoulombsLawResult}
                className="btn btn-primary w-full btn-lg"
                disabled={coulombsLawDetails.charge1 === 0 || coulombsLawDetails.charge2 === 0 || coulombsLawDetails.distance <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Force
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter charge values and distance to calculate electrostatic force
                </p>
              )}
            </div>
          </div>

          {/* Results Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Force Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Electrostatic Force:</span>
                    <span className="font-bold text-lg text-primary">{(coulombsLawDetails.force * 1e6).toFixed(2)} μN</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Force Direction:</span>
                    <span className="font-semibold text-warning">{getForceDirection()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Electric Field:</span>
                    <span className="font-semibold">{coulombsLawDetails.electricField.toFixed(2)} N/C</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Potential Energy:</span>
                    <span className="font-semibold">{(coulombsLawDetails.potentialEnergy * 1e6).toFixed(2)} μJ</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Medium:</span>
                    <span className="font-semibold capitalize">{coulombsLawDetails.medium}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Distance:</span>
                    <span className="font-semibold">{coulombsLawDetails.distance.toFixed(2)}m ({(coulombsLawDetails.distance * 100).toFixed(1)} cm)</span>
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
                      onClick={() => setActiveChart('force')}
                      className={`btn btn-xs ${activeChart === 'force' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Force
                    </button>
                    <button
                      onClick={() => setActiveChart('field')}
                      className={`btn btn-xs ${activeChart === 'field' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Field
                    </button>
                    <button
                      onClick={() => setActiveChart('comparison')}
                      className={`btn btn-xs ${activeChart === 'comparison' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Media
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
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                        >
                          {breakdownData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip 
                          formatter={(value) => [typeof value === 'number' ? value.toFixed(3) : value, '']}
                        />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'force' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={forceData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis 
                          dataKey="distance" 
                          tickFormatter={(value) => value.toFixed(2)}
                        />
                        <YAxis 
                          tickFormatter={(value) => `${(value * 1e6).toFixed(0)}μN`}
                        />
                        <Tooltip content={<ForceTooltip />} />
                        <Area type="monotone" dataKey="force" stackId="1" stroke="#0088FE" fill="#0088FE" />
                        <Area type="monotone" dataKey="field" stackId="2" stroke="#FF8042" fill="#FF8042" />
                        <Legend />
                      </AreaChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'field' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={chargeData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis 
                          dataKey="charge" 
                          tickFormatter={(value) => value.toFixed(2)}
                        />
                        <YAxis 
                          tickFormatter={(value) => `${(value * 1e6).toFixed(0)}μN`}
                        />
                        <Tooltip content={<ChargeTooltip />} />
                        <Line type="monotone" dataKey="force" stroke="#8884d8" strokeWidth={2} dot={false} />
                        <Legend />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'comparison' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={mediaData}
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
                          tickFormatter={(value) => `${(value * 1e6).toFixed(0)}μN`}
                        />
                        <Tooltip content={<MediaTooltip />} />
                        <Legend />
                        <Bar dataKey="force" fill="#0088FE" name="Force" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Quick Actions - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Quick Actions</h3>
                <div className="space-y-2">
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => copyToClipboard(
                        calculationHistory.map(row => 
                          `Charge 1: ${formatCharge(row.charge1)}, Charge 2: ${formatCharge(row.charge2)}, Distance: ${row.distance.toFixed(2)}m, Force: ${(row.force * 1e6).toFixed(2)} μN`
                        ).join('\n'),
                        'history'
                      )}
                      disabled={calculationHistory.length === 0}
                      className="btn btn-outline btn-sm"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      {copied === 'history' ? 'Copied!' : 'Copy History'}
                    </button>
                  </div>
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
            <h3 className="card-title text-base">Calculation History</h3>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Time</th>
                    <th>Charge 1</th>
                    <th>Charge 2</th>
                    <th>Distance</th>
                    <th>Force (μN)</th>
                    <th>Field (N/C)</th>
                  </tr>
                </thead>
                <tbody>
                  {calculationHistory.map((row) => (
                    <tr key={row.id}>
                      <td className="font-mono">{row.timestamp.toLocaleTimeString()}</td>
                      <td className="font-mono">{formatCharge(row.charge1)}</td>
                      <td className="font-mono">{formatCharge(row.charge2)}</td>
                      <td className="font-mono">{row.distance.toFixed(2)}m</td>
                      <td className="font-mono">{(row.force * 1e6).toFixed(2)}</td>
                      <td className="font-mono">{row.electricField.toFixed(2)}</td>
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