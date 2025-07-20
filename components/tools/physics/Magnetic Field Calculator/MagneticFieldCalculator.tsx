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

interface MagneticFieldDetails {
  current: number;
  distance: number;
  fieldStrength: number;
  force: number;
  flux: number;
  fieldType: 'wire' | 'loop' | 'solenoid' | 'toroid';
  medium: 'vacuum' | 'air' | 'iron' | 'steel';
  permeability: number;
  turns: number;
  radius: number;
}

interface CalculationHistory {
  id: number;
  current: number;
  distance: number;
  fieldStrength: number;
  force: number;
  timestamp: Date;
}

export default function MagneticFieldCalculator() {
  const [magneticFieldDetails, setMagneticFieldDetails] = useState<MagneticFieldDetails>({
    current: 1, // 1 A
    distance: 0.1, // 10 cm
    fieldStrength: 0,
    force: 0,
    flux: 0,
    fieldType: 'wire',
    medium: 'vacuum',
    permeability: 1.257e-6,
    turns: 1,
    radius: 0.05
  });

  const [calculationHistory, setCalculationHistory] = useState<CalculationHistory[]>([]);

  const [activeChart, setActiveChart] = useState<'breakdown' | 'field' | 'force' | 'comparison'>('breakdown');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);

  // Permeability of free space
  const mu0 = 4 * Math.PI * 1e-7; // H/m

  // Relative permeability for different media
  const relativePermeability = {
    vacuum: 1,
    air: 1.00000037,
    iron: 5000,
    steel: 100
  };

  // Calculate magnetic field strength based on field type
  const calculateFieldStrength = (current: number, distance: number, permeability: number, type: string, turns: number, radius: number): number => {
    switch (type) {
      case 'wire':
        // B = μ₀I/(2πr)
        return (permeability * current) / (2 * Math.PI * distance);
      case 'loop':
        // B = μ₀I/(2r) at center
        return (permeability * current) / (2 * radius);
      case 'solenoid':
        // B = μ₀nI where n = N/L
        const length = 0.1; // Assume 10cm length
        const n = turns / length;
        return permeability * n * current;
      case 'toroid':
        // B = μ₀NI/(2πr)
        return (permeability * turns * current) / (2 * Math.PI * radius);
      default:
        return (permeability * current) / (2 * Math.PI * distance);
    }
  };

  // Calculate magnetic force: F = qvB
  const calculateForce = (fieldStrength: number, charge: number = 1.6e-19, velocity: number = 1e6): number => {
    return charge * velocity * fieldStrength;
  };

  // Calculate magnetic flux: Φ = BA
  const calculateFlux = (fieldStrength: number, area: number = Math.PI * 0.01 * 0.01): number => {
    return fieldStrength * area;
  };

  // Process magnetic field calculation
  const calculateMagneticFieldResult = () => {
    const fieldStrength = calculateFieldStrength(
      magneticFieldDetails.current,
      magneticFieldDetails.distance,
      magneticFieldDetails.permeability,
      magneticFieldDetails.fieldType,
      magneticFieldDetails.turns,
      magneticFieldDetails.radius
    );
    
    const force = calculateForce(fieldStrength);
    const flux = calculateFlux(fieldStrength);
    
    const newCalculation: CalculationHistory = {
      id: Date.now(),
      current: magneticFieldDetails.current,
      distance: magneticFieldDetails.distance,
      fieldStrength,
      force,
      timestamp: new Date()
    };
    
    setMagneticFieldDetails(prev => ({
      ...prev,
      fieldStrength,
      force,
      flux
    }));
    
    setCalculationHistory(prev => [newCalculation, ...prev.slice(0, 9)]);
    setIsCalculated(true);
  };

  // Copy to clipboard
  const copyToClipboard = (content: string) => {
    navigator.clipboard.writeText(content);
  };

  // Clear all
  const clearAll = () => {
    setMagneticFieldDetails({
      current: 0,
      distance: 0,
      fieldStrength: 0,
      force: 0,
      flux: 0,
      fieldType: 'wire',
      medium: 'vacuum',
      permeability: mu0,
      turns: 1,
      radius: 0.05
    });
    setIsCalculated(false);
  };

  // Update permeability when medium changes
  useEffect(() => {
    setMagneticFieldDetails(prev => ({
      ...prev,
      permeability: mu0 * relativePermeability[prev.medium]
    }));
  }, [magneticFieldDetails.medium]);

  // Prepare data for charts
  const breakdownData = [
    { name: 'Field Strength', value: magneticFieldDetails.fieldStrength },
    { name: 'Force', value: magneticFieldDetails.force },
    { name: 'Flux', value: magneticFieldDetails.flux }
  ];

  const COLORS = ['#0088FE', '#FF8042', '#FFBB28'];

  // Generate field vs distance data
  const fieldData = [];
  for (let d = 0.01; d <= 1; d += 0.01) {
    const field = calculateFieldStrength(
      magneticFieldDetails.current,
      d,
      magneticFieldDetails.permeability,
      magneticFieldDetails.fieldType,
      magneticFieldDetails.turns,
      magneticFieldDetails.radius
    );
    const force = calculateForce(field);
    fieldData.push({
      distance: d,
      field: field,
      force: force
    });
  }

  // Generate field vs current data
  const currentData = [];
  for (let i = 0.1; i <= 10; i += 0.1) {
    const field = calculateFieldStrength(
      i,
      magneticFieldDetails.distance,
      magneticFieldDetails.permeability,
      magneticFieldDetails.fieldType,
      magneticFieldDetails.turns,
      magneticFieldDetails.radius
    );
    currentData.push({
      current: i,
      field: field,
      force: calculateForce(field)
    });
  }

  // Generate comparison data for different media
  const mediaData = [
    { name: 'Vacuum', permeability: mu0, field: calculateFieldStrength(magneticFieldDetails.current, magneticFieldDetails.distance, mu0, magneticFieldDetails.fieldType, magneticFieldDetails.turns, magneticFieldDetails.radius) },
    { name: 'Air', permeability: mu0 * relativePermeability.air, field: calculateFieldStrength(magneticFieldDetails.current, magneticFieldDetails.distance, mu0 * relativePermeability.air, magneticFieldDetails.fieldType, magneticFieldDetails.turns, magneticFieldDetails.radius) },
    { name: 'Iron', permeability: mu0 * relativePermeability.iron, field: calculateFieldStrength(magneticFieldDetails.current, magneticFieldDetails.distance, mu0 * relativePermeability.iron, magneticFieldDetails.fieldType, magneticFieldDetails.turns, magneticFieldDetails.radius) },
    { name: 'Steel', permeability: mu0 * relativePermeability.steel, field: calculateFieldStrength(magneticFieldDetails.current, magneticFieldDetails.distance, mu0 * relativePermeability.steel, magneticFieldDetails.fieldType, magneticFieldDetails.turns, magneticFieldDetails.radius) }
  ];

  // Custom tooltip for field chart
  const FieldTooltip = ({ active, payload, label }: {
    active?: boolean;
    payload?: Array<{ value: number }>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Distance: {Number(label).toFixed(2)}m</p>
          <p className="text-sm">
            Field: <span className="font-medium">{(payload[0].value).toFixed(2)} T</span>
          </p>
          <p className="text-sm">
            Force: <span className="font-medium">{(payload[1].value).toFixed(2)} N</span>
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
            {/* Current and Distance - Side by side on larger screens */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Current - Takes more space on large screens */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Current (A)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={magneticFieldDetails.current}
                    onChange={(e) => setMagneticFieldDetails({ ...magneticFieldDetails, current: Number(e.target.value) })}
                    placeholder="Enter current"
                    className="input input-bordered w-full"
                    min="0.001"
                    step="0.001"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Electric current in amperes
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
                    value={magneticFieldDetails.distance}
                    onChange={(e) => setMagneticFieldDetails({ ...magneticFieldDetails, distance: Number(e.target.value) })}
                    placeholder="Enter distance"
                    className="input input-bordered w-full"
                    min="0.001"
                    step="0.001"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Distance from current source
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Field Type and Medium */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Field Type</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <select
                    value={magneticFieldDetails.fieldType}
                    onChange={(e) => setMagneticFieldDetails({ ...magneticFieldDetails, fieldType: e.target.value as 'wire' | 'loop' | 'solenoid' | 'toroid' })}
                    className="select select-bordered w-full"
                  >
                    <option value="wire">Straight Wire</option>
                    <option value="loop">Circular Loop</option>
                    <option value="solenoid">Solenoid</option>
                    <option value="toroid">Toroid</option>
                  </select>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Type of current-carrying conductor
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
                    value={magneticFieldDetails.medium}
                    onChange={(e) => setMagneticFieldDetails({ ...magneticFieldDetails, medium: e.target.value as 'vacuum' | 'air' | 'iron' | 'steel' })}
                    className="select select-bordered w-full"
                  >
                    <option value="vacuum">Vacuum</option>
                    <option value="air">Air</option>
                    <option value="iron">Iron</option>
                    <option value="steel">Steel</option>
                  </select>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Magnetic medium
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action buttons - positioned above Advanced Options */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Field Strength: ${magneticFieldDetails.fieldStrength.toExponential(2)} T\nForce: ${magneticFieldDetails.force.toExponential(2)} N\nFlux: ${magneticFieldDetails.flux.toExponential(2)} Wb`
                )}
                disabled={magneticFieldDetails.fieldStrength === 0}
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
                {/* Number of Turns */}
                {(magneticFieldDetails.fieldType === 'solenoid' || magneticFieldDetails.fieldType === 'toroid') && (
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Number of Turns</span>
                    </label>
                    <input
                      type="number"
                      value={magneticFieldDetails.turns}
                      onChange={(e) => setMagneticFieldDetails({ ...magneticFieldDetails, turns: Number(e.target.value) })}
                      placeholder="Enter number of turns"
                      className="input input-bordered"
                      min="1"
                      step="1"
                    />
                  </div>
                )}

                {/* Radius */}
                {(magneticFieldDetails.fieldType === 'loop' || magneticFieldDetails.fieldType === 'toroid') && (
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Radius (m)</span>
                    </label>
                    <input
                      type="number"
                      value={magneticFieldDetails.radius}
                      onChange={(e) => setMagneticFieldDetails({ ...magneticFieldDetails, radius: Number(e.target.value) })}
                      placeholder="Enter radius"
                      className="input input-bordered"
                      min="0.001"
                      step="0.001"
                    />
                  </div>
                )}

                {/* Permeability */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Permeability (H/m)</span>
                  </label>
                  <input
                    type="number"
                    value={magneticFieldDetails.permeability}
                    onChange={(e) => setMagneticFieldDetails({ ...magneticFieldDetails, permeability: Number(e.target.value) })}
                    placeholder="Enter permeability"
                    className="input input-bordered"
                    min="1e-7"
                    step="1e-7"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Magnetic permeability of the medium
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
                onClick={calculateMagneticFieldResult}
                className="btn btn-primary w-full btn-lg"
                disabled={magneticFieldDetails.current <= 0 || magneticFieldDetails.distance <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Magnetic Field
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter current details and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Magnetic Field Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Magnetic Field Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Field Strength:</span>
                    <span className="font-bold text-lg text-primary">{magneticFieldDetails.fieldStrength.toExponential(2)} T</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Magnetic Force:</span>
                    <span className="font-semibold">{magneticFieldDetails.force.toExponential(2)} N</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Magnetic Flux:</span>
                    <span className="font-semibold">{magneticFieldDetails.flux.toExponential(2)} Wb</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Field Type:</span>
                    <span className="font-semibold capitalize">{magneticFieldDetails.fieldType}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Medium:</span>
                    <span className="font-semibold capitalize">{magneticFieldDetails.medium}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Formula Used:</span>
                    <span className="font-semibold text-sm">B = μI/(2πr)</span>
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
                      onClick={() => setActiveChart('field')}
                      className={`btn btn-xs ${activeChart === 'field' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Field
                    </button>
                    <button
                      onClick={() => setActiveChart('force')}
                      className={`btn btn-xs ${activeChart === 'force' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Force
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
                  
                  {activeChart === 'field' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={fieldData}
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
                          tickFormatter={(value) => `${value.toExponential(1)}`}
                        />
                        <Tooltip content={<FieldTooltip />} />
                        <Area type="monotone" dataKey="field" stackId="1" stroke="#0088FE" fill="#0088FE" />
                        <Area type="monotone" dataKey="force" stackId="1" stroke="#FF8042" fill="#FF8042" />
                        <Legend />
                      </AreaChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'force' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={currentData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis 
                          dataKey="current" 
                          tickFormatter={(value) => Number(value).toFixed(2)}
                        />
                        <YAxis 
                          tickFormatter={(value) => `${value.toExponential(1)}`}
                        />
                        <Tooltip formatter={(value) => [`${Number(value).toExponential(2)}`, '']} />
                        <Line type="monotone" dataKey="field" stroke="#8884d8" strokeWidth={2} dot={false} />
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
                          tickFormatter={(value) => `${value.toExponential(1)}`}
                        />
                        <Tooltip formatter={(value) => [`${Number(value).toExponential(2)} T`, 'Field Strength']} />
                        <Legend />
                        <Bar dataKey="field" fill="#0088FE" name="Field Strength" />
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
                    `Current: ${calc.current}A, Distance: ${calc.distance}m, Field: ${calc.fieldStrength.toExponential(2)}T, Force: ${calc.force.toExponential(2)}N`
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
                    <th>Current (A)</th>
                    <th>Distance (m)</th>
                    <th>Field (T)</th>
                    <th>Force (N)</th>
                    <th>Time</th>
                  </tr>
                </thead>
                <tbody>
                  {calculationHistory.map((calc) => (
                    <tr key={calc.id}>
                      <td className="font-mono">{calc.current.toFixed(3)}</td>
                      <td className="font-mono">{calc.distance.toFixed(3)}</td>
                      <td className="font-mono">{calc.fieldStrength.toExponential(2)}</td>
                      <td className="font-mono">{calc.force.toExponential(2)}</td>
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