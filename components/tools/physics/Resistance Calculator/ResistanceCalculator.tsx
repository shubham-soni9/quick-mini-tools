"use client";

import { useState, useEffect, useMemo } from 'react';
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

interface ResistanceDetails {
  voltage: number;
  current: number;
  resistance: number;
  power: number;
  resistivity: number;
  length: number;
  area: number;
  temperature: number;
  calculationType: 'ohms_law' | 'resistivity' | 'series' | 'parallel';
  material: 'copper' | 'aluminum' | 'iron' | 'silver' | 'gold' | 'custom';
  temperatureCoefficient: number;
}

interface CalculationHistory {
  id: number;
  voltage: number;
  current: number;
  resistance: number;
  power: number;
  timestamp: Date;
}

export default function ResistanceCalculator() {
  const [resistanceDetails, setResistanceDetails] = useState<ResistanceDetails>({
    voltage: 12, // 12V
    current: 2, // 2A
    resistance: 6, // 6Ω
    power: 0,
    resistivity: 1.68e-8, // Copper resistivity
    length: 1, // 1m
    area: 1e-6, // 1mm²
    temperature: 20, // 20°C
    calculationType: 'ohms_law',
    material: 'copper',
    temperatureCoefficient: 0.00393 // Copper temperature coefficient
  });

  const [calculationHistory, setCalculationHistory] = useState<CalculationHistory[]>([]);
  const [activeChart, setActiveChart] = useState<'breakdown' | 'resistance' | 'power' | 'comparison'>('breakdown');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);

  // Material properties
  const materials = useMemo(() => ({
    copper: { resistivity: 1.68e-8, tempCoeff: 0.00393 },
    aluminum: { resistivity: 2.82e-8, tempCoeff: 0.0039 },
    iron: { resistivity: 9.71e-8, tempCoeff: 0.005 },
    silver: { resistivity: 1.59e-8, tempCoeff: 0.0038 },
    gold: { resistivity: 2.44e-8, tempCoeff: 0.0034 }
  }), []);

  // Calculate resistance based on calculation type
  const calculateResistance = (voltage: number, current: number, resistivity: number, length: number, area: number, temperature: number, type: string, tempCoeff: number): number => {
    switch (type) {
      case 'ohms_law':
        // R = V/I
        return current > 0 ? voltage / current : 0;
      case 'resistivity':
        // R = ρL/A with temperature correction
        const baseResistance = (resistivity * length) / area;
        const tempCorrection = 1 + tempCoeff * (temperature - 20);
        return baseResistance * tempCorrection;
      case 'series':
        // For series resistors, just use ohms law
        return current > 0 ? voltage / current : 0;
      case 'parallel':
        // For parallel resistors, just use ohms law
        return current > 0 ? voltage / current : 0;
      default:
        return current > 0 ? voltage / current : 0;
    }
  };

  // Calculate power: P = I²R = VI
  const calculatePower = (voltage: number, current: number): number => {
    return voltage * current;
  };

  // Process resistance calculation
  const calculateResistanceResult = () => {
    const resistance = calculateResistance(
      resistanceDetails.voltage,
      resistanceDetails.current,
      resistanceDetails.resistivity,
      resistanceDetails.length,
      resistanceDetails.area,
      resistanceDetails.temperature,
      resistanceDetails.calculationType,
      resistanceDetails.temperatureCoefficient
    );
    
    const power = calculatePower(resistanceDetails.voltage, resistanceDetails.current);
    
    const newCalculation: CalculationHistory = {
      id: Date.now(),
      voltage: resistanceDetails.voltage,
      current: resistanceDetails.current,
      resistance,
      power,
      timestamp: new Date()
    };
    
    setResistanceDetails(prev => ({
      ...prev,
      resistance,
      power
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
    setResistanceDetails({
      voltage: 0,
      current: 0,
      resistance: 0,
      power: 0,
      resistivity: 1.68e-8,
      length: 1,
      area: 1e-6,
      temperature: 20,
      calculationType: 'ohms_law',
      material: 'copper',
      temperatureCoefficient: 0.00393
    });
    setIsCalculated(false);
  };

  // Update material properties when material changes
  useEffect(() => {
    if (resistanceDetails.material !== 'custom') {
      const materialProps = materials[resistanceDetails.material as keyof typeof materials];
      setResistanceDetails(prev => ({
        ...prev,
        resistivity: materialProps.resistivity,
        temperatureCoefficient: materialProps.tempCoeff
      }));
    }
  }, [resistanceDetails.material, materials]);

  // Prepare data for charts
  const breakdownData = [
    { name: 'Resistance', value: resistanceDetails.resistance },
    { name: 'Power', value: resistanceDetails.power },
    { name: 'Current', value: resistanceDetails.current }
  ];

  const COLORS = ['#0088FE', '#FF8042', '#FFBB28'];

  // Generate resistance vs voltage data
  const resistanceData = [];
  for (let v = 1; v <= 50; v += 1) {
    const resistance = calculateResistance(
      v,
      resistanceDetails.current,
      resistanceDetails.resistivity,
      resistanceDetails.length,
      resistanceDetails.area,
      resistanceDetails.temperature,
      resistanceDetails.calculationType,
      resistanceDetails.temperatureCoefficient
    );
    const power = calculatePower(v, resistanceDetails.current);
    resistanceData.push({
      voltage: v,
      resistance: resistance,
      power: power
    });
  }

  // Generate resistance vs current data
  const currentData = [];
  for (let i = 0.1; i <= 10; i += 0.1) {
    const resistance = calculateResistance(
      resistanceDetails.voltage,
      i,
      resistanceDetails.resistivity,
      resistanceDetails.length,
      resistanceDetails.area,
      resistanceDetails.temperature,
      resistanceDetails.calculationType,
      resistanceDetails.temperatureCoefficient
    );
    currentData.push({
      current: i,
      resistance: resistance,
      power: calculatePower(resistanceDetails.voltage, i)
    });
  }

  // Generate comparison data for different materials
  const materialData = Object.entries(materials).map(([material, props]) => {
    const resistance = calculateResistance(
      resistanceDetails.voltage,
      resistanceDetails.current,
      props.resistivity,
      resistanceDetails.length,
      resistanceDetails.area,
      resistanceDetails.temperature,
      'resistivity',
      props.tempCoeff
    );
    return {
      name: material.charAt(0).toUpperCase() + material.slice(1),
      resistivity: props.resistivity * 1e8, // Convert to 10^-8 Ω⋅m for display
      resistance: resistance
    };
  });

  // Custom tooltip for resistance chart
  const ResistanceTooltip = ({ active, payload, label }: {
    active?: boolean;
    payload?: Array<{ value: number }>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Voltage: {Number(label).toFixed(2)}V</p>
          <p className="text-sm">
            Resistance: <span className="font-medium">{(payload[0].value).toFixed(2)} Ω</span>
          </p>
          <p className="text-sm">
            Power: <span className="font-medium">{(payload[1].value).toFixed(2)} W</span>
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
            {/* Voltage and Current - Side by side on larger screens */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Voltage - Takes more space on large screens */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Voltage (V)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={resistanceDetails.voltage}
                    onChange={(e) => setResistanceDetails({ ...resistanceDetails, voltage: Number(e.target.value) })}
                    placeholder="Enter voltage"
                    className="input input-bordered w-full"
                    min="0"
                    step="0.1"
                    disabled={resistanceDetails.calculationType === 'resistivity'}
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Electrical potential difference
                    </span>
                  </div>
                </div>
              </div>

              {/* Current - Takes less space on large screens */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Current (A)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={resistanceDetails.current}
                    onChange={(e) => setResistanceDetails({ ...resistanceDetails, current: Number(e.target.value) })}
                    placeholder="Enter current"
                    className="input input-bordered w-full"
                    min="0"
                    step="0.01"
                    disabled={resistanceDetails.calculationType === 'resistivity'}
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Electric current flow
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Calculation Type and Material */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Calculation Type</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <select
                    value={resistanceDetails.calculationType}
                    onChange={(e) => setResistanceDetails({ ...resistanceDetails, calculationType: e.target.value as 'ohms_law' | 'resistivity' | 'series' | 'parallel' })}
                    className="select select-bordered w-full"
                  >
                    <option value="ohms_law">Ohm&apos;s Law (R = V/I)</option>
                    <option value="resistivity">Resistivity (R = ρL/A)</option>
                    <option value="series">Series Resistance</option>
                    <option value="parallel">Parallel Resistance</option>
                  </select>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Resistance calculation method
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Material</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <select
                    value={resistanceDetails.material}
                    onChange={(e) => setResistanceDetails({ ...resistanceDetails, material: e.target.value as 'copper' | 'aluminum' | 'iron' | 'silver' | 'gold' | 'custom' })}
                    className="select select-bordered w-full"
                    disabled={resistanceDetails.calculationType !== 'resistivity'}
                  >
                    <option value="copper">Copper</option>
                    <option value="aluminum">Aluminum</option>
                    <option value="iron">Iron</option>
                    <option value="silver">Silver</option>
                    <option value="gold">Gold</option>
                    <option value="custom">Custom</option>
                  </select>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Conductor material
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action buttons - positioned above Advanced Options */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Resistance: ${resistanceDetails.resistance.toFixed(2)} Ω\nPower: ${resistanceDetails.power.toFixed(2)} W\nCurrent: ${resistanceDetails.current.toFixed(2)} A`
                )}
                disabled={resistanceDetails.resistance === 0}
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
                {/* Length and Area for resistivity calculation */}
                {resistanceDetails.calculationType === 'resistivity' && (
                  <>
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-medium text-base-content">Length (m)</span>
                      </label>
                      <input
                        type="number"
                        value={resistanceDetails.length}
                        onChange={(e) => setResistanceDetails({ ...resistanceDetails, length: Number(e.target.value) })}
                        placeholder="Enter length"
                        className="input input-bordered"
                        min="0.001"
                        step="0.001"
                      />
                      <div className="mt-2 text-sm text-base-content/50">
                        <span className="block sm:inline">
                          Length of the conductor
                        </span>
                      </div>
                    </div>

                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-medium text-base-content">Cross-sectional Area (m²)</span>
                      </label>
                      <input
                        type="number"
                        value={resistanceDetails.area}
                        onChange={(e) => setResistanceDetails({ ...resistanceDetails, area: Number(e.target.value) })}
                        placeholder="Enter area"
                        className="input input-bordered"
                        min="1e-12"
                        step="1e-12"
                      />
                      <div className="mt-2 text-sm text-base-content/50">
                        <span className="block sm:inline">
                          Cross-sectional area of conductor
                        </span>
                      </div>
                    </div>
                  </>
                )}

                {/* Temperature */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Temperature (°C)</span>
                  </label>
                  <input
                    type="number"
                    value={resistanceDetails.temperature}
                    onChange={(e) => setResistanceDetails({ ...resistanceDetails, temperature: Number(e.target.value) })}
                    placeholder="Enter temperature"
                    className="input input-bordered"
                    min="-273"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Operating temperature
                    </span>
                  </div>
                </div>

                {/* Resistivity (only for custom material) */}
                {resistanceDetails.material === 'custom' && (
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Resistivity (Ω⋅m)</span>
                    </label>
                    <input
                      type="number"
                      value={resistanceDetails.resistivity}
                      onChange={(e) => setResistanceDetails({ ...resistanceDetails, resistivity: Number(e.target.value) })}
                      placeholder="Enter resistivity"
                      className="input input-bordered"
                      min="1e-12"
                      step="1e-12"
                    />
                    <div className="mt-2 text-sm text-base-content/50">
                      <span className="block sm:inline">
                        Material resistivity
                      </span>
                    </div>
                  </div>
                )}

                {/* Temperature Coefficient */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Temperature Coefficient (1/°C)</span>
                  </label>
                  <input
                    type="number"
                    value={resistanceDetails.temperatureCoefficient}
                    onChange={(e) => setResistanceDetails({ ...resistanceDetails, temperatureCoefficient: Number(e.target.value) })}
                    placeholder="Enter temperature coefficient"
                    className="input input-bordered"
                    min="-1"
                    max="1"
                    step="0.0001"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Temperature coefficient of resistance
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
                onClick={calculateResistanceResult}
                className="btn btn-primary w-full btn-lg"
                disabled={
                  (resistanceDetails.calculationType === 'resistivity' && (resistanceDetails.length <= 0 || resistanceDetails.area <= 0)) ||
                  (resistanceDetails.calculationType !== 'resistivity' && (resistanceDetails.voltage <= 0 || resistanceDetails.current <= 0))
                }
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Resistance
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter electrical parameters and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Resistance Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Resistance Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Electrical Resistance:</span>
                    <span className="font-bold text-lg text-primary">{resistanceDetails.resistance.toFixed(2)} Ω</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Power Dissipated:</span>
                    <span className="font-semibold">{resistanceDetails.power.toFixed(2)} W</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Current Flow:</span>
                    <span className="font-semibold">{resistanceDetails.current.toFixed(2)} A</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Calculation Type:</span>
                    <span className="font-semibold capitalize">
                      {resistanceDetails.calculationType.replace('_', ' ')}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Material:</span>
                    <span className="font-semibold capitalize">{resistanceDetails.material}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Formula Used:</span>
                    <span className="font-semibold text-sm">
                      {resistanceDetails.calculationType === 'ohms_law' && 'R = V/I'}
                      {resistanceDetails.calculationType === 'resistivity' && 'R = ρL/A'}
                      {resistanceDetails.calculationType === 'series' && 'R = V/I'}
                      {resistanceDetails.calculationType === 'parallel' && 'R = V/I'}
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
                      onClick={() => setActiveChart('breakdown')}
                      className={`btn btn-xs ${activeChart === 'breakdown' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Breakdown
                    </button>
                    <button
                      onClick={() => setActiveChart('resistance')}
                      className={`btn btn-xs ${activeChart === 'resistance' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Resistance
                    </button>
                    <button
                      onClick={() => setActiveChart('power')}
                      className={`btn btn-xs ${activeChart === 'power' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Power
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
                          formatter={(value) => [`${Number(value).toFixed(2)}`, '']}
                        />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'resistance' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={resistanceData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis 
                          dataKey="voltage" 
                          tickFormatter={(value) => Number(value).toFixed(2)}
                        />
                        <YAxis 
                          tickFormatter={(value) => `${value.toFixed(0)}Ω`}
                        />
                        <Tooltip content={<ResistanceTooltip />} />
                        <Area type="monotone" dataKey="resistance" stackId="1" stroke="#0088FE" fill="#0088FE" />
                        <Area type="monotone" dataKey="power" stackId="1" stroke="#FF8042" fill="#FF8042" />
                        <Legend />
                      </AreaChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'power' && (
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
                          tickFormatter={(value) => `${value.toFixed(0)}Ω`}
                        />
                        <Tooltip formatter={(value) => [`${Number(value).toFixed(2)}`, '']} />
                        <Line type="monotone" dataKey="resistance" stroke="#8884d8" strokeWidth={2} dot={false} />
                        <Legend />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'comparison' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={materialData}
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
                          tickFormatter={(value) => `${value.toFixed(0)}Ω`}
                        />
                        <Tooltip formatter={(value) => [`${Number(value).toFixed(2)} Ω`, 'Resistance']} />
                        <Legend />
                        <Bar dataKey="resistance" fill="#0088FE" name="Resistance" />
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
                    `V: ${calc.voltage}V, I: ${calc.current}A, R: ${calc.resistance.toFixed(2)}Ω, P: ${calc.power.toFixed(2)}W`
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
                    <th>Voltage (V)</th>
                    <th>Current (A)</th>
                    <th>Resistance (Ω)</th>
                    <th>Power (W)</th>
                    <th>Time</th>
                  </tr>
                </thead>
                <tbody>
                  {calculationHistory.map((calc) => (
                    <tr key={calc.id}>
                      <td className="font-mono">{calc.voltage.toFixed(1)}</td>
                      <td className="font-mono">{calc.current.toFixed(2)}</td>
                      <td className="font-mono">{calc.resistance.toFixed(2)}</td>
                      <td className="font-mono">{calc.power.toFixed(2)}</td>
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