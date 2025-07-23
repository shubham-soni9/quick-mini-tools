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

interface ElectricPotentialDetails {
  charge: number;
  distance: number;
  potential: number;
  fieldStrength: number;
  energy: number;
  chargeType: 'point' | 'line' | 'plane';
  medium: 'vacuum' | 'air' | 'water' | 'oil';
  dielectricConstant: number;
  referencePoint: number;
}

interface CalculationHistory {
  id: number;
  charge: number;
  distance: number;
  potential: number;
  fieldStrength: number;
  timestamp: Date;
}

type ElectricPotentialCalculatorProps = {
  initialCharge?: number;
  initialDistance?: number;
};

export default function ElectricPotentialCalculator({ 
  initialCharge = 1e-9, 
  initialDistance = 0.1 
}: ElectricPotentialCalculatorProps) {
  const [electricPotentialDetails, setElectricPotentialDetails] = useState<ElectricPotentialDetails>({
    charge: initialCharge, 
    distance: initialDistance, 
    potential: 0,
    fieldStrength: 0,
    energy: 0,
    chargeType: 'point',
    medium: 'vacuum',
    dielectricConstant: 1,
    referencePoint: 0.1
  });

  const [calculationHistory, setCalculationHistory] = useState<CalculationHistory[]>([]);

  const [activeChart, setActiveChart] = useState<'breakdown' | 'potential' | 'energy' | 'comparison'>('breakdown');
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

  // Calculate electric potential: V = kQ/r
  const calculatePotential = (charge: number, distance: number, dielectricConstant: number, type: string): number => {
    switch (type) {
      case 'point':
        return (k * charge) / (distance * dielectricConstant);
      case 'line':
        // For infinite line charge: V = λ/(2πε₀) * ln(r₀/r)
        return (k * charge) / (distance * dielectricConstant) * Math.log(electricPotentialDetails.referencePoint / distance);
      case 'plane':
        // For infinite plane: V = σ/(2ε₀) * r
        return (k * charge) / (2 * dielectricConstant) * distance;
      default:
        return (k * charge) / (distance * dielectricConstant);
    }
  };

  // Calculate electric field strength: E = kQ/r²
  const calculateFieldStrength = (charge: number, distance: number, dielectricConstant: number, type: string): number => {
    switch (type) {
      case 'point':
        return (k * Math.abs(charge)) / (distance * distance * dielectricConstant);
      case 'line':
        return (k * Math.abs(charge)) / (distance * dielectricConstant);
      case 'plane':
        return (k * Math.abs(charge)) / (2 * dielectricConstant);
      default:
        return (k * Math.abs(charge)) / (distance * distance * dielectricConstant);
    }
  };

  // Calculate potential energy: U = qV
  const calculateEnergy = (potential: number, testCharge: number = 1e-6): number => {
    return potential * testCharge;
  };

  // Process electric potential calculation
  const calculateElectricPotentialResult = () => {
    const potential = calculatePotential(
      electricPotentialDetails.charge,
      electricPotentialDetails.distance,
      electricPotentialDetails.dielectricConstant,
      electricPotentialDetails.chargeType
    );
    
    const fieldStrength = calculateFieldStrength(
      electricPotentialDetails.charge,
      electricPotentialDetails.distance,
      electricPotentialDetails.dielectricConstant,
      electricPotentialDetails.chargeType
    );
    
    const energy = calculateEnergy(potential);
    
    const newCalculation: CalculationHistory = {
      id: Date.now(),
      charge: electricPotentialDetails.charge,
      distance: electricPotentialDetails.distance,
      potential,
      fieldStrength,
      timestamp: new Date()
    };
    
    setElectricPotentialDetails(prev => ({
      ...prev,
      potential,
      fieldStrength,
      energy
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
    setElectricPotentialDetails({
      charge: 0,
      distance: 0,
      potential: 0,
      fieldStrength: 0,
      energy: 0,
      chargeType: 'point',
      medium: 'vacuum',
      dielectricConstant: 1,
      referencePoint: 0.1
    });
    setIsCalculated(false);
  };

  // Update dielectric constant when medium changes
  useEffect(() => {
    setElectricPotentialDetails(prev => ({
      ...prev,
      dielectricConstant: dielectricConstants[prev.medium]
    }));
  }, [electricPotentialDetails.medium]);

  // Prepare data for charts
  const breakdownData = [
    { name: 'Potential', value: Math.abs(electricPotentialDetails.potential) },
    { name: 'Field Strength', value: electricPotentialDetails.fieldStrength },
    { name: 'Energy', value: electricPotentialDetails.energy }
  ];

  const COLORS = ['#0088FE', '#FF8042', '#FFBB28'];

  // Generate potential vs distance data
  const potentialData = [];
  for (let d = 0.01; d <= 1; d += 0.01) {
    const potential = calculatePotential(
      electricPotentialDetails.charge,
      d,
      electricPotentialDetails.dielectricConstant,
      electricPotentialDetails.chargeType
    );
    const field = calculateFieldStrength(
      electricPotentialDetails.charge,
      d,
      electricPotentialDetails.dielectricConstant,
      electricPotentialDetails.chargeType
    );
    potentialData.push({
      distance: d,
      potential: Math.abs(potential),
      field: field
    });
  }

  // Generate potential vs charge data
  const chargeData = [];
  for (let q = -5e-6; q <= 5e-6; q += 1e-7) {
    const potential = calculatePotential(
      q,
      electricPotentialDetails.distance,
      electricPotentialDetails.dielectricConstant,
      electricPotentialDetails.chargeType
    );
    chargeData.push({
      charge: q * 1e6, // Convert to μC for display
      potential: Math.abs(potential),
      sign: q >= 0 ? 'Positive' : 'Negative'
    });
  }

  // Generate comparison data for different media
  const mediaData = [
    { name: 'Vacuum', constant: 1, potential: Math.abs(calculatePotential(electricPotentialDetails.charge, electricPotentialDetails.distance, 1, electricPotentialDetails.chargeType)) },
    { name: 'Air', constant: 1.0006, potential: Math.abs(calculatePotential(electricPotentialDetails.charge, electricPotentialDetails.distance, 1.0006, electricPotentialDetails.chargeType)) },
    { name: 'Water', constant: 80, potential: Math.abs(calculatePotential(electricPotentialDetails.charge, electricPotentialDetails.distance, 80, electricPotentialDetails.chargeType)) },
    { name: 'Oil', constant: 2.2, potential: Math.abs(calculatePotential(electricPotentialDetails.charge, electricPotentialDetails.distance, 2.2, electricPotentialDetails.chargeType)) }
  ];

  // Custom tooltip for potential chart
  const PotentialTooltip = ({ active, payload, label }: {
    active?: boolean;
    payload?: Array<{ value: number; name?: string }>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Distance: {Number(label).toFixed(2)}m</p>
          <p className="text-sm">
            Potential: <span className="font-medium">{(payload[0].value).toFixed(2)} V</span>
          </p>
          <p className="text-sm">
            Field: <span className="font-medium">{(payload[1].value).toFixed(2)} N/C</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-3">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            {/* Charge and Distance - Side by side on larger screens */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Charge - Takes more space on large screens */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Charge (C)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={electricPotentialDetails.charge}
                    onChange={(e) => setElectricPotentialDetails({ ...electricPotentialDetails, charge: Number(e.target.value) })}
                    placeholder="Enter charge"
                    className="input input-bordered w-full"
                    step="1e-9"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Electric charge in coulombs
                    </span>
                  </div>
                </div>
              </div>

              {/* Distance - Takes less space on large screens */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Distance (m)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={electricPotentialDetails.distance}
                    onChange={(e) => setElectricPotentialDetails({ ...electricPotentialDetails, distance: Number(e.target.value) })}
                    placeholder="Enter distance"
                    className="input input-bordered w-full"
                    min="0.001"
                    step="0.001"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Distance from charge
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Charge Type and Medium */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Charge Type</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <select
                    value={electricPotentialDetails.chargeType}
                    onChange={(e) => setElectricPotentialDetails({ ...electricPotentialDetails, chargeType: e.target.value as 'point' | 'line' | 'plane' })}
                    className="select select-bordered w-full"
                  >
                    <option value="point">Point Charge</option>
                    <option value="line">Line Charge</option>
                    <option value="plane">Plane Charge</option>
                  </select>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Type of charge distribution
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Medium</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <select
                    value={electricPotentialDetails.medium}
                    onChange={(e) => setElectricPotentialDetails({ ...electricPotentialDetails, medium: e.target.value as 'vacuum' | 'air' | 'water' | 'oil' })}
                    className="select select-bordered w-full"
                  >
                    <option value="vacuum">Vacuum</option>
                    <option value="air">Air</option>
                    <option value="water">Water</option>
                    <option value="oil">Oil</option>
                  </select>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Dielectric medium
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action buttons - positioned above Advanced Options */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Potential: ${electricPotentialDetails.potential.toExponential(2)} V\nField Strength: ${electricPotentialDetails.fieldStrength.toExponential(2)} N/C\nEnergy: ${electricPotentialDetails.energy.toExponential(2)} J`,
                  'summary'
                )}
                disabled={electricPotentialDetails.potential === 0}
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
                {/* Dielectric Constant */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Dielectric Constant (εᵣ)</span>
                  </label>
                  <input
                    type="number"
                    value={electricPotentialDetails.dielectricConstant}
                    onChange={(e) => setElectricPotentialDetails({ ...electricPotentialDetails, dielectricConstant: Number(e.target.value) })}
                    placeholder="Enter dielectric constant"
                    className="input input-bordered"
                    min="1"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Relative permittivity of the medium
                    </span>
                  </div>
                </div>

                {/* Reference Point for Line Charge */}
                {electricPotentialDetails.chargeType === 'line' && (
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Reference Point (m)</span>
                    </label>
                    <input
                      type="number"
                      value={electricPotentialDetails.referencePoint}
                      onChange={(e) => setElectricPotentialDetails({ ...electricPotentialDetails, referencePoint: Number(e.target.value) })}
                      placeholder="Enter reference point"
                      className="input input-bordered"
                      min="0.001"
                      step="0.001"
                    />
                    <div className="mt-2 text-sm text-base-content/50">
                      <span className="block sm:inline">
                        Reference distance for line charge potential
                      </span>
                    </div>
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
                onClick={calculateElectricPotentialResult}
                className="btn btn-primary w-full btn-lg"
                disabled={electricPotentialDetails.charge === 0 || electricPotentialDetails.distance <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Electric Potential
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter charge details and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Electric Potential Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Electric Potential Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Electric Potential:</span>
                    <span className="font-bold text-lg text-primary">{electricPotentialDetails.potential.toExponential(2)} V</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Field Strength:</span>
                    <span className="font-semibold">{electricPotentialDetails.fieldStrength.toExponential(2)} N/C</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Potential Energy:</span>
                    <span className="font-semibold">{electricPotentialDetails.energy.toExponential(2)} J</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Charge Type:</span>
                    <span className="font-semibold capitalize">{electricPotentialDetails.chargeType}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Medium:</span>
                    <span className="font-semibold capitalize">{electricPotentialDetails.medium}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Formula Used:</span>
                    <span className="font-semibold text-sm">V = kQ/(rεᵣ)</span>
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
                      onClick={() => setActiveChart('potential')}
                      className={`btn btn-xs ${activeChart === 'potential' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Potential
                    </button>
                    <button
                      onClick={() => setActiveChart('energy')}
                      className={`btn btn-xs ${activeChart === 'energy' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Energy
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
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                        >
                          {breakdownData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip 
                          formatter={(value) => [`${Number(value).toExponential(2)}`, '']}
                        />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'potential' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={potentialData}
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
                          tickFormatter={(value) => Number(value).toFixed(2)}
                        />
                        <YAxis 
                          tickFormatter={(value) => `${Number(value).toExponential(1)}`}
                        />
                        <Tooltip content={<PotentialTooltip />} />
                        <Area type="monotone" dataKey="potential" stackId="1" stroke="#0088FE" fill="#0088FE" />
                        <Area type="monotone" dataKey="field" stackId="1" stroke="#FF8042" fill="#FF8042" />
                        <Legend />
                      </AreaChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'energy' && (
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
                          tickFormatter={(value) => Number(value).toFixed(2)}
                        />
                        <YAxis 
                          tickFormatter={(value) => `${Number(value).toExponential(1)}`}
                        />
                        <Tooltip formatter={(value) => [`${Number(value).toExponential(2)}`, '']} />
                        <Line type="monotone" dataKey="potential" stroke="#8884d8" strokeWidth={2} dot={false} />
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
                          tickFormatter={(value) => `${Number(value).toExponential(1)}`}
                        />
                        <Tooltip formatter={(value) => [`${Number(value).toExponential(2)} V`, 'Potential']} />
                        <Legend />
                        <Bar dataKey="potential" fill="#0088FE" name="Potential" />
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
                    `Charge: ${calc.charge.toExponential(2)}C, Distance: ${calc.distance}m, Potential: ${calc.potential.toExponential(2)}V, Field: ${calc.fieldStrength.toExponential(2)}N/C`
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
                    <th>Charge (C)</th>
                    <th>Distance (m)</th>
                    <th>Potential (V)</th>
                    <th>Field (N/C)</th>
                    <th>Time</th>
                  </tr>
                </thead>
                <tbody>
                  {calculationHistory.map((calc) => (
                    <tr key={calc.id}>
                      <td className="font-mono">{calc.charge.toExponential(2)}</td>
                      <td className="font-mono">{calc.distance.toFixed(3)}</td>
                      <td className="font-mono">{calc.potential.toExponential(2)}</td>
                      <td className="font-mono">{calc.fieldStrength.toExponential(2)}</td>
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