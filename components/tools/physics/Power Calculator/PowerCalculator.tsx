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
  Cell,
  AreaChart,
  Area
} from 'recharts';

interface PowerDetails {
  voltage: number;
  current: number;
  resistance: number;
  power: number;
  energy: number;
  efficiency: number;
  calculationType: 'voltage_current' | 'voltage_resistance' | 'current_resistance' | 'energy_time';
  time: number;
  powerFactor: number;
}

interface CalculationHistory {
  id: number;
  voltage: number;
  current: number;
  resistance: number;
  power: number;
  timestamp: Date;
}

export default function PowerCalculator() {
  const [powerDetails, setPowerDetails] = useState<PowerDetails>({
    voltage: 12, // 12V
    current: 2, // 2A
    resistance: 6, // 6Ω
    power: 0,
    energy: 0,
    efficiency: 100,
    calculationType: 'voltage_current',
    time: 1,
    powerFactor: 1
  });

  const [calculationHistory, setCalculationHistory] = useState<CalculationHistory[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'history'>(null);
  const [activeChart, setActiveChart] = useState<'breakdown' | 'power' | 'energy' | 'comparison'>('breakdown');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);

  // Calculate power based on calculation type
  const calculatePower = (voltage: number, current: number, resistance: number, type: string, powerFactor: number = 1): number => {
    switch (type) {
      case 'voltage_current':
        // P = VI
        return voltage * current * powerFactor;
      case 'voltage_resistance':
        // P = V²/R
        return (voltage * voltage) / resistance * powerFactor;
      case 'current_resistance':
        // P = I²R
        return current * current * resistance * powerFactor;
      case 'energy_time':
        // P = E/t
        return powerDetails.energy / powerDetails.time * powerFactor;
      default:
        return voltage * current * powerFactor;
    }
  };

  // Calculate energy: E = Pt
  const calculateEnergy = (power: number, time: number): number => {
    return power * time;
  };

  // Calculate efficiency: η = (P_out / P_in) × 100
  const calculateEfficiency = (outputPower: number, inputPower: number): number => {
    if (inputPower === 0) return 0;
    return (outputPower / inputPower) * 100;
  };

  // Process power calculation
  const calculatePowerResult = () => {
    const power = calculatePower(
      powerDetails.voltage,
      powerDetails.current,
      powerDetails.resistance,
      powerDetails.calculationType,
      powerDetails.powerFactor
    );
    
    const energy = calculateEnergy(power, powerDetails.time);
    const efficiency = calculateEfficiency(power, power * (100 / powerDetails.efficiency));
    
    const newCalculation: CalculationHistory = {
      id: Date.now(),
      voltage: powerDetails.voltage,
      current: powerDetails.current,
      resistance: powerDetails.resistance,
      power,
      timestamp: new Date()
    };
    
    setPowerDetails(prev => ({
      ...prev,
      power,
      energy,
      efficiency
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
    setPowerDetails({
      voltage: 0,
      current: 0,
      resistance: 0,
      power: 0,
      energy: 0,
      efficiency: 100,
      calculationType: 'voltage_current',
      time: 1,
      powerFactor: 1
    });
    setIsCalculated(false);
  };

  // Prepare data for charts
  const breakdownData = [
    { name: 'Power', value: powerDetails.power },
    { name: 'Energy', value: powerDetails.energy },
    { name: 'Efficiency', value: powerDetails.efficiency }
  ];

  const COLORS = ['#0088FE', '#FF8042', '#FFBB28'];

  // Generate power vs voltage data
  const powerData = [];
  for (let v = 1; v <= 50; v += 1) {
    const power = calculatePower(
      v,
      powerDetails.current,
      powerDetails.resistance,
      powerDetails.calculationType,
      powerDetails.powerFactor
    );
    const energy = calculateEnergy(power, powerDetails.time);
    powerData.push({
      voltage: v,
      power: power,
      energy: energy
    });
  }

  // Generate power vs current data
  const currentData = [];
  for (let i = 0.1; i <= 10; i += 0.1) {
    const power = calculatePower(
      powerDetails.voltage,
      i,
      powerDetails.resistance,
      powerDetails.calculationType,
      powerDetails.powerFactor
    );
    currentData.push({
      current: i,
      power: power,
      energy: calculateEnergy(power, powerDetails.time)
    });
  }

  // Generate comparison data for different calculation types
  const typeData = [
    { name: 'V×I', type: 'voltage_current', power: calculatePower(powerDetails.voltage, powerDetails.current, powerDetails.resistance, 'voltage_current', powerDetails.powerFactor) },
    { name: 'V²/R', type: 'voltage_resistance', power: calculatePower(powerDetails.voltage, powerDetails.current, powerDetails.resistance, 'voltage_resistance', powerDetails.powerFactor) },
    { name: 'I²R', type: 'current_resistance', power: calculatePower(powerDetails.voltage, powerDetails.current, powerDetails.resistance, 'current_resistance', powerDetails.powerFactor) }
  ];

  // Custom tooltip for power chart
  const PowerTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Voltage: {Number(label).toFixed(2)}V</p>
          <p className="text-sm">
            Power: <span className="font-medium">{(payload[0].value).toFixed(2)} W</span>
          </p>
          <p className="text-sm">
            Energy: <span className="font-medium">{(payload[1].value).toFixed(2)} Wh</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-3">
      {copied && (
        <div className="alert alert-success shadow-sm mb-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current flex-shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4" /></svg>
          <span>{copied === 'summary' ? 'Summary copied to clipboard!' : 'History copied to clipboard!'}</span>
        </div>
      )}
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
                    value={powerDetails.voltage}
                    onChange={(e) => setPowerDetails({ ...powerDetails, voltage: Number(e.target.value) })}
                    placeholder="Enter voltage"
                    className="input input-bordered w-full"
                    min="0"
                    step="0.1"
                    disabled={powerDetails.calculationType === 'energy_time'}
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
                    value={powerDetails.current}
                    onChange={(e) => setPowerDetails({ ...powerDetails, current: Number(e.target.value) })}
                    placeholder="Enter current"
                    className="input input-bordered w-full"
                    min="0"
                    step="0.01"
                    disabled={powerDetails.calculationType === 'energy_time'}
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Electric current flow
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Resistance and Calculation Type */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Resistance (Ω)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={powerDetails.resistance}
                    onChange={(e) => setPowerDetails({ ...powerDetails, resistance: Number(e.target.value) })}
                    placeholder="Enter resistance"
                    className="input input-bordered w-full"
                    min="0.1"
                    step="0.1"
                    disabled={powerDetails.calculationType === 'energy_time'}
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Electrical resistance
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Calculation Type</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <select
                    value={powerDetails.calculationType}
                    onChange={(e) => setPowerDetails({ ...powerDetails, calculationType: e.target.value as 'voltage_current' | 'voltage_resistance' | 'current_resistance' | 'energy_time' })}
                    className="select select-bordered w-full"
                  >
                    <option value="voltage_current">Voltage × Current (P = VI)</option>
                    <option value="voltage_resistance">Voltage² ÷ Resistance (P = V²/R)</option>
                    <option value="current_resistance">Current² × Resistance (P = I²R)</option>
                    <option value="energy_time">Energy ÷ Time (P = E/t)</option>
                  </select>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Power calculation method
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action buttons - positioned above Advanced Options */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Power: ${powerDetails.power.toFixed(2)} W\nEnergy: ${powerDetails.energy.toFixed(2)} Wh\nEfficiency: ${powerDetails.efficiency.toFixed(1)}%`,
                  'summary'
                )}
                disabled={powerDetails.power === 0}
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
                {/* Time */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Time (hours)</span>
                  </label>
                  <input
                    type="number"
                    value={powerDetails.time}
                    onChange={(e) => setPowerDetails({ ...powerDetails, time: Number(e.target.value) })}
                    placeholder="Enter time"
                    className="input input-bordered"
                    min="0.001"
                    step="0.001"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Time period for energy calculation
                    </span>
                  </div>
                </div>

                {/* Power Factor */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Power Factor</span>
                  </label>
                  <input
                    type="number"
                    value={powerDetails.powerFactor}
                    onChange={(e) => setPowerDetails({ ...powerDetails, powerFactor: Number(e.target.value) })}
                    placeholder="Enter power factor"
                    className="input input-bordered"
                    min="0"
                    max="1"
                    step="0.01"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Power factor for AC circuits (0-1)
                    </span>
                  </div>
                </div>

                {/* Efficiency */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Efficiency (%)</span>
                  </label>
                  <input
                    type="number"
                    value={powerDetails.efficiency}
                    onChange={(e) => setPowerDetails({ ...powerDetails, efficiency: Number(e.target.value) })}
                    placeholder="Enter efficiency"
                    className="input input-bordered"
                    min="0"
                    max="100"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      System efficiency percentage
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
                onClick={calculatePowerResult}
                className="btn btn-primary w-full btn-lg"
                disabled={
                  (powerDetails.calculationType === 'energy_time' && powerDetails.energy <= 0) ||
                  (powerDetails.calculationType !== 'energy_time' && (powerDetails.voltage <= 0 || powerDetails.current <= 0 || powerDetails.resistance <= 0))
                }
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Power
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter electrical parameters and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Power Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Power Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Electrical Power:</span>
                    <span className="font-bold text-lg text-primary">{powerDetails.power.toFixed(2)} W</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Energy Consumed:</span>
                    <span className="font-semibold">{powerDetails.energy.toFixed(2)} Wh</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Efficiency:</span>
                    <span className="font-semibold">{powerDetails.efficiency.toFixed(1)}%</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Calculation Type:</span>
                    <span className="font-semibold capitalize">
                      {powerDetails.calculationType.replace('_', ' ')}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Power Factor:</span>
                    <span className="font-semibold">{powerDetails.powerFactor}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Formula Used:</span>
                    <span className="font-semibold text-sm">
                      {powerDetails.calculationType === 'voltage_current' && 'P = VI'}
                      {powerDetails.calculationType === 'voltage_resistance' && 'P = V²/R'}
                      {powerDetails.calculationType === 'current_resistance' && 'P = I²R'}
                      {powerDetails.calculationType === 'energy_time' && 'P = E/t'}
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
                      onClick={() => setActiveChart('power')}
                      className={`btn btn-xs ${activeChart === 'power' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Power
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
                          formatter={(value) => [`${Number(value).toFixed(2)}`, '']}
                        />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'power' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={powerData}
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
                          tickFormatter={(value) => `${value.toFixed(0)}W`}
                        />
                        <Tooltip content={<PowerTooltip />} />
                        <Area type="monotone" dataKey="power" stackId="1" stroke="#0088FE" fill="#0088FE" />
                        <Area type="monotone" dataKey="energy" stackId="1" stroke="#FF8042" fill="#FF8042" />
                        <Legend />
                      </AreaChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'energy' && (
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
                          tickFormatter={(value) => `${value.toFixed(0)}W`}
                        />
                        <Tooltip formatter={(value) => [`${Number(value).toFixed(2)}`, '']} />
                        <Line type="monotone" dataKey="power" stroke="#8884d8" strokeWidth={2} dot={false} />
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
                          tickFormatter={(value) => `${value.toFixed(0)}W`}
                        />
                        <Tooltip formatter={(value) => [`${Number(value).toFixed(2)} W`, 'Power']} />
                        <Legend />
                        <Bar dataKey="power" fill="#0088FE" name="Power" />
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
                    `V: ${calc.voltage}V, I: ${calc.current}A, R: ${calc.resistance}Ω, P: ${calc.power.toFixed(2)}W`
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
                      <td className="font-mono">{calc.resistance.toFixed(1)}</td>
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