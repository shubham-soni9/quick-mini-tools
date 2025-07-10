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

interface OhmsLawDetails {
  voltage: number;
  current: number;
  resistance: number;
  power: number;
  energy: number;
  calculationType: 'voltage' | 'current' | 'resistance' | 'power';
  time: number;
  circuitType: 'series' | 'parallel' | 'single';
  temperature: number;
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

export default function OhmsLawCalculator() {
  const [ohmsLawDetails, setOhmsLawDetails] = useState<OhmsLawDetails>({
    voltage: 12, // 12V
    current: 2, // 2A
    resistance: 6, // 6Ω
    power: 0,
    energy: 0,
    calculationType: 'voltage',
    time: 1,
    circuitType: 'single',
    temperature: 20,
    temperatureCoefficient: 0.00393
  });

  const [calculationHistory, setCalculationHistory] = useState<CalculationHistory[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'history'>(null);
  const [activeChart, setActiveChart] = useState<'breakdown' | 'voltage' | 'current' | 'comparison'>('breakdown');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);

  // Calculate voltage: V = IR
  const calculateVoltage = (current: number, resistance: number): number => {
    return current * resistance;
  };

  // Calculate current: I = V/R
  const calculateCurrent = (voltage: number, resistance: number): number => {
    return resistance > 0 ? voltage / resistance : 0;
  };

  // Calculate resistance: R = V/I
  const calculateResistance = (voltage: number, current: number): number => {
    return current > 0 ? voltage / current : 0;
  };

  // Calculate power: P = VI = I²R = V²/R
  const calculatePower = (voltage: number, current: number, resistance: number): number => {
    return voltage * current;
  };

  // Calculate energy: E = Pt
  const calculateEnergy = (power: number, time: number): number => {
    return power * time;
  };

  // Process Ohm's law calculation
  const calculateOhmsLawResult = () => {
    let voltage = ohmsLawDetails.voltage;
    let current = ohmsLawDetails.current;
    let resistance = ohmsLawDetails.resistance;
    let power = 0;

    switch (ohmsLawDetails.calculationType) {
      case 'voltage':
        voltage = calculateVoltage(current, resistance);
        break;
      case 'current':
        current = calculateCurrent(voltage, resistance);
        break;
      case 'resistance':
        resistance = calculateResistance(voltage, current);
        break;
      case 'power':
        // For power calculation, we need at least two values
        if (voltage > 0 && current > 0) {
          power = calculatePower(voltage, current, resistance);
        } else if (voltage > 0 && resistance > 0) {
          current = calculateCurrent(voltage, resistance);
          power = calculatePower(voltage, current, resistance);
        } else if (current > 0 && resistance > 0) {
          voltage = calculateVoltage(current, resistance);
          power = calculatePower(voltage, current, resistance);
        }
        break;
    }

    // Calculate power if not already calculated
    if (power === 0) {
      power = calculatePower(voltage, current, resistance);
    }

    const energy = calculateEnergy(power, ohmsLawDetails.time);
    
    const newCalculation: CalculationHistory = {
      id: Date.now(),
      voltage,
      current,
      resistance,
      power,
      timestamp: new Date()
    };
    
    setOhmsLawDetails(prev => ({
      ...prev,
      voltage,
      current,
      resistance,
      power,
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
    setOhmsLawDetails({
      voltage: 0,
      current: 0,
      resistance: 0,
      power: 0,
      energy: 0,
      calculationType: 'voltage',
      time: 1,
      circuitType: 'single',
      temperature: 20,
      temperatureCoefficient: 0.00393
    });
    setIsCalculated(false);
  };

  // Prepare data for charts
  const breakdownData = [
    { name: 'Voltage', value: ohmsLawDetails.voltage },
    { name: 'Current', value: ohmsLawDetails.current },
    { name: 'Power', value: ohmsLawDetails.power }
  ];

  const COLORS = ['#0088FE', '#FF8042', '#FFBB28'];

  // Generate voltage vs current data
  const voltageData = [];
  for (let v = 1; v <= 24; v += 1) {
    const current = calculateCurrent(v, ohmsLawDetails.resistance);
    const power = calculatePower(v, current, ohmsLawDetails.resistance);
    voltageData.push({
      voltage: v,
      current: current,
      power: power
    });
  }

  // Generate current vs resistance data
  const currentData = [];
  for (let r = 1; r <= 20; r += 0.5) {
    const current = calculateCurrent(ohmsLawDetails.voltage, r);
    const power = calculatePower(ohmsLawDetails.voltage, current, r);
    currentData.push({
      resistance: r,
      current: current,
      power: power
    });
  }

  // Generate power vs voltage data
  const powerData = [];
  for (let v = 1; v <= 24; v += 1) {
    const current = calculateCurrent(v, ohmsLawDetails.resistance);
    const power = calculatePower(v, current, ohmsLawDetails.resistance);
    powerData.push({
      voltage: v,
      power: power,
      current: current
    });
  }

  // Generate comparison data for different calculation types
  const typeData = [
    { name: 'V = IR', type: 'voltage', value: calculateVoltage(ohmsLawDetails.current, ohmsLawDetails.resistance) },
    { name: 'I = V/R', type: 'current', value: calculateCurrent(ohmsLawDetails.voltage, ohmsLawDetails.resistance) },
    { name: 'R = V/I', type: 'resistance', value: calculateResistance(ohmsLawDetails.voltage, ohmsLawDetails.current) },
    { name: 'P = VI', type: 'power', value: calculatePower(ohmsLawDetails.voltage, ohmsLawDetails.current, ohmsLawDetails.resistance) }
  ];

  // Custom tooltip for voltage chart
  const VoltageTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Voltage: {label}V</p>
          <p className="text-sm">
            Current: <span className="font-medium">{payload[0].value.toFixed(3)}A</span>
          </p>
          <p className="text-sm">
            Power: <span className="font-medium">{payload[1].value.toFixed(3)}W</span>
          </p>
        </div>
      );
    }
    return null;
  };

  // Custom tooltip for current chart
  const CurrentTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Resistance: {label}Ω</p>
          <p className="text-sm">
            Current: <span className="font-medium">{payload[0].value.toFixed(3)}A</span>
          </p>
          <p className="text-sm">
            Power: <span className="font-medium">{payload[1].value.toFixed(3)}W</span>
          </p>
        </div>
      );
    }
    return null;
  };

  // Custom tooltip for power chart
  const PowerTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Voltage: {label}V</p>
          <p className="text-sm">
            Power: <span className="font-medium">{payload[0].value.toFixed(3)}W</span>
          </p>
          <p className="text-sm">
            Current: <span className="font-medium">{payload[1].value.toFixed(3)}A</span>
          </p>
        </div>
      );
    }
    return null;
  };

  // Custom tooltip for comparison chart
  const ComparisonTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">
            Value: <span className="font-medium">{payload[0].value.toFixed(3)}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  // Get power rating
  const getPowerRating = () => {
    const power = ohmsLawDetails.power;
    if (power < 1) return 'Low Power';
    if (power < 10) return 'Medium Power';
    if (power < 100) return 'High Power';
    return 'Very High Power';
  };

  return (
    <div className="space-y-3">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            {/* Circuit Parameters */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Voltage */}
              <div className="w-full lg:w-1/3">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Voltage (V)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={ohmsLawDetails.voltage}
                    onChange={(e) => setOhmsLawDetails({ ...ohmsLawDetails, voltage: Number(e.target.value) })}
                    placeholder="Enter voltage"
                    className="input input-bordered w-full"
                    min="0"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    Electrical potential difference
                  </div>
                </div>
              </div>

              {/* Current */}
              <div className="w-full lg:w-1/3">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Current (A)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={ohmsLawDetails.current}
                    onChange={(e) => setOhmsLawDetails({ ...ohmsLawDetails, current: Number(e.target.value) })}
                    placeholder="Enter current"
                    className="input input-bordered w-full"
                    min="0"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    Flow of electrical charge
                  </div>
                </div>
              </div>

              {/* Resistance */}
              <div className="w-full lg:w-1/3">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Resistance (Ω)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={ohmsLawDetails.resistance}
                    onChange={(e) => setOhmsLawDetails({ ...ohmsLawDetails, resistance: Number(e.target.value) })}
                    placeholder="Enter resistance"
                    className="input input-bordered w-full"
                    min="0"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    Opposition to current flow
                  </div>
                </div>
              </div>
            </div>

            {/* Circuit Type */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Circuit Type</span>
              </label>
              <select
                value={ohmsLawDetails.circuitType}
                onChange={(e) => setOhmsLawDetails({ ...ohmsLawDetails, circuitType: e.target.value as 'series' | 'parallel' | 'single' })}
                className="select select-bordered w-full"
              >
                <option value="single">Single Component</option>
                <option value="series">Series Circuit</option>
                <option value="parallel">Parallel Circuit</option>
              </select>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Voltage: ${ohmsLawDetails.voltage}V\nCurrent: ${ohmsLawDetails.current}A\nResistance: ${ohmsLawDetails.resistance}Ω\nPower: ${ohmsLawDetails.power.toFixed(3)}W\nEnergy: ${ohmsLawDetails.energy.toFixed(3)}Wh`,
                  'summary'
                )}
                disabled={ohmsLawDetails.power === 0}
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
                {/* Calculation Type */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Calculation Type</span>
                  </label>
                  <select
                    value={ohmsLawDetails.calculationType}
                    onChange={(e) => setOhmsLawDetails({ ...ohmsLawDetails, calculationType: e.target.value as 'voltage' | 'current' | 'resistance' | 'power' })}
                    className="select select-bordered w-full"
                  >
                    <option value="voltage">Calculate Voltage (V = IR)</option>
                    <option value="current">Calculate Current (I = V/R)</option>
                    <option value="resistance">Calculate Resistance (R = V/I)</option>
                    <option value="power">Calculate Power (P = VI)</option>
                  </select>
                </div>

                {/* Time */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Time (hours)</span>
                  </label>
                  <input
                    type="number"
                    value={ohmsLawDetails.time}
                    onChange={(e) => setOhmsLawDetails({ ...ohmsLawDetails, time: Number(e.target.value) })}
                    placeholder="Enter time"
                    className="input input-bordered w-full"
                    min="0"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    For energy calculation
                  </div>
                </div>

                {/* Temperature */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Temperature (°C)</span>
                  </label>
                  <input
                    type="number"
                    value={ohmsLawDetails.temperature}
                    onChange={(e) => setOhmsLawDetails({ ...ohmsLawDetails, temperature: Number(e.target.value) })}
                    placeholder="Enter temperature"
                    className="input input-bordered w-full"
                    min="-273"
                    step="1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    For temperature coefficient calculations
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
                onClick={calculateOhmsLawResult}
                className="btn btn-primary w-full btn-lg"
                disabled={ohmsLawDetails.voltage <= 0 || ohmsLawDetails.current <= 0 || ohmsLawDetails.resistance <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Circuit
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter circuit parameters to calculate Ohm's law relationships
                </p>
              )}
            </div>
          </div>

          {/* Results Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Circuit Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Voltage:</span>
                    <span className="font-bold text-lg text-primary">{ohmsLawDetails.voltage.toFixed(3)}V</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Current:</span>
                    <span className="font-semibold">{ohmsLawDetails.current.toFixed(3)}A</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Resistance:</span>
                    <span className="font-semibold">{ohmsLawDetails.resistance.toFixed(3)}Ω</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Power:</span>
                    <span className="font-semibold">{ohmsLawDetails.power.toFixed(3)}W</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Energy:</span>
                    <span className="font-semibold">{ohmsLawDetails.energy.toFixed(3)}Wh</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Power Rating:</span>
                    <span className="font-semibold text-warning">{getPowerRating()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Circuit Type:</span>
                    <span className="font-semibold capitalize">{ohmsLawDetails.circuitType}</span>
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
                      onClick={() => setActiveChart('voltage')}
                      className={`btn btn-xs ${activeChart === 'voltage' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Voltage
                    </button>
                    <button
                      onClick={() => setActiveChart('current')}
                      className={`btn btn-xs ${activeChart === 'current' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Current
                    </button>
                    <button
                      onClick={() => setActiveChart('comparison')}
                      className={`btn btn-xs ${activeChart === 'comparison' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Formulas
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
                  
                  {activeChart === 'voltage' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={voltageData}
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
                          tickFormatter={(value) => `${value.toFixed(1)}A`}
                        />
                        <Tooltip content={<VoltageTooltip />} />
                        <Area type="monotone" dataKey="current" stackId="1" stroke="#0088FE" fill="#0088FE" />
                        <Area type="monotone" dataKey="power" stackId="2" stroke="#FF8042" fill="#FF8042" />
                        <Legend />
                      </AreaChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'current' && (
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
                        <XAxis dataKey="resistance" />
                        <YAxis 
                          tickFormatter={(value) => `${value.toFixed(1)}A`}
                        />
                        <Tooltip content={<CurrentTooltip />} />
                        <Line type="monotone" dataKey="current" stroke="#8884d8" strokeWidth={2} dot={false} />
                        <Legend />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'comparison' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={typeData}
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
                          tickFormatter={(value) => `${value.toFixed(1)}`}
                        />
                        <Tooltip content={<ComparisonTooltip />} />
                        <Legend />
                        <Bar dataKey="value" fill="#0088FE" name="Value" />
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
                          `Voltage: ${row.voltage}V, Current: ${row.current}A, Resistance: ${row.resistance}Ω, Power: ${row.power.toFixed(3)}W`
                        ).join('\n'),
                        'history'
                      )}
                      disabled={calculationHistory.length === 0}
                      className="btn btn-outline btn-sm"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      Copy History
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
                    <th>Voltage (V)</th>
                    <th>Current (A)</th>
                    <th>Resistance (Ω)</th>
                    <th>Power (W)</th>
                  </tr>
                </thead>
                <tbody>
                  {calculationHistory.map((row) => (
                    <tr key={row.id}>
                      <td className="font-mono">{row.timestamp.toLocaleTimeString()}</td>
                      <td className="font-mono">{row.voltage.toFixed(3)}</td>
                      <td className="font-mono">{row.current.toFixed(3)}</td>
                      <td className="font-mono">{row.resistance.toFixed(3)}</td>
                      <td className="font-mono">{row.power.toFixed(3)}</td>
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