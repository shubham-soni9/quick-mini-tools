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
  AreaChart,
  Area
} from 'recharts';
import AmountInWords from '@/app/components/AmountInWords';
import CurrencySelector from '@/app/components/CurrencySelector';
import { getCurrencySymbol } from '@/app/components/utils/currencyUtils';

interface ArrowSpeedDetails {
  drawWeight: number;
  arrowWeight: number;
  drawLength: number;
  bowEfficiency: number;
  arrowSpeed: number;
  kineticEnergy: number;
  momentum: number;
  trajectory: Array<{distance: number; height: number; time: number}>;
  distanceData: Array<{distance: number; height: number; time: number}>;
}

interface CalculationMethod {
  id: string;
  name: string;
  description: string;
  formula: string;
}

const calculationMethods: CalculationMethod[] = [
  {
    id: 'standard',
    name: 'Standard Formula',
    description: 'Most commonly used formula for arrow speed calculation',
    formula: 'Speed = √(2 × Draw Weight × Draw Length × Efficiency / Arrow Weight)'
  },
  {
    id: 'advanced',
    name: 'Advanced Formula',
    description: 'More precise calculation including air resistance factors',
    formula: 'Speed = √(2 × Draw Weight × Draw Length × Efficiency / Arrow Weight) × 0.95'
  },
  {
    id: 'simplified',
    name: 'Simplified Formula',
    description: 'Quick estimation for basic calculations',
    formula: 'Speed = Draw Weight × 2.5 / √Arrow Weight'
  }
];

export default function ArrowSpeedCalculator() {
  const [arrowDetails, setArrowDetails] = useState<ArrowSpeedDetails>({
    drawWeight: 50,
    arrowWeight: 400,
    drawLength: 28,
    bowEfficiency: 75,
    arrowSpeed: 0,
    kineticEnergy: 0,
    momentum: 0,
    trajectory: [],
    distanceData: []
  });

  const [selectedMethod, setSelectedMethod] = useState<string>('standard');
  const [copied, setCopied] = useState<null | 'summary' | 'trajectory'>(null);
  const [activeChart, setActiveChart] = useState<'trajectory' | 'energy' | 'comparison' | 'distance'>('trajectory');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState('INR');
  const [elevationAngle, setElevationAngle] = useState(0);
  const [windSpeed, setWindSpeed] = useState(0);
  const [windDirection, setWindDirection] = useState(0);

  // Calculate arrow speed using different methods
  const calculateArrowSpeed = (method: string, drawWeight: number, arrowWeight: number, drawLength: number, efficiency: number): number => {
    const efficiencyDecimal = efficiency / 100;
    
    switch (method) {
      case 'standard':
        return Math.sqrt((2 * drawWeight * drawLength * efficiencyDecimal) / arrowWeight) * 0.3048; // Convert to m/s
      case 'advanced':
        return Math.sqrt((2 * drawWeight * drawLength * efficiencyDecimal) / arrowWeight) * 0.3048 * 0.95;
      case 'simplified':
        return (drawWeight * 2.5) / Math.sqrt(arrowWeight) * 0.3048;
      default:
        return Math.sqrt((2 * drawWeight * drawLength * efficiencyDecimal) / arrowWeight) * 0.3048;
    }
  };

  // Calculate kinetic energy
  const calculateKineticEnergy = (speed: number, weight: number): number => {
    return 0.5 * (weight / 1000) * Math.pow(speed, 2); // Convert to Joules
  };

  // Calculate momentum
  const calculateMomentum = (speed: number, weight: number): number => {
    return (weight / 1000) * speed; // kg⋅m/s
  };

  // Calculate trajectory
  const calculateTrajectory = (speed: number, angle: number, weight: number): Array<{distance: number; height: number; time: number}> => {
    const g = 9.81; // m/s²
    const angleRad = (angle * Math.PI) / 180;
    const v0x = speed * Math.cos(angleRad);
    const v0y = speed * Math.sin(angleRad);
    
    const trajectory = [];
    const timeStep = 0.1; // seconds
    let time = 0;
    let x = 0;
    let y = 0;
    
    while (y >= 0 && time < 10) {
      x = v0x * time;
      y = v0y * time - 0.5 * g * Math.pow(time, 2);
      
      if (y >= 0) {
        trajectory.push({
          distance: x,
          height: y,
          time: time
        });
      }
      
      time += timeStep;
    }
    
    return trajectory;
  };

  // Process calculation
  const calculateArrow = () => {
    const speed = calculateArrowSpeed(
      selectedMethod,
      arrowDetails.drawWeight,
      arrowDetails.arrowWeight,
      arrowDetails.drawLength,
      arrowDetails.bowEfficiency
    );
    
    const kineticEnergy = calculateKineticEnergy(speed, arrowDetails.arrowWeight);
    const momentum = calculateMomentum(speed, arrowDetails.arrowWeight);
    const trajectory = calculateTrajectory(speed, elevationAngle, arrowDetails.arrowWeight);
    
    setArrowDetails(prev => ({
      ...prev,
      arrowSpeed: speed,
      kineticEnergy,
      momentum,
      trajectory,
      distanceData: trajectory
    }));
    
    setIsCalculated(true);
  };

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'trajectory') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Clear all
  const clearAll = () => {
    setArrowDetails({
      drawWeight: 0,
      arrowWeight: 0,
      drawLength: 0,
      bowEfficiency: 75,
      arrowSpeed: 0,
      kineticEnergy: 0,
      momentum: 0,
      trajectory: [],
      distanceData: []
    });
    setElevationAngle(0);
    setWindSpeed(0);
    setWindDirection(0);
    setIsCalculated(false);
  };

  // Prepare data for charts
  const trajectoryData = arrowDetails.trajectory.map(point => ({
    distance: Math.round(point.distance * 100) / 100,
    height: Math.round(point.height * 100) / 100,
    time: Math.round(point.time * 100) / 100
  }));

  const energyComparisonData = [
    { name: 'Kinetic Energy', value: Math.round(arrowDetails.kineticEnergy * 100) / 100, unit: 'J' },
    { name: 'Momentum', value: Math.round(arrowDetails.momentum * 100) / 100, unit: 'kg⋅m/s' }
  ];

  const speedComparisonData = calculationMethods.map(method => ({
    method: method.name,
    speed: Math.round(calculateArrowSpeed(
      method.id,
      arrowDetails.drawWeight,
      arrowDetails.arrowWeight,
      arrowDetails.drawLength,
      arrowDetails.bowEfficiency
    ) * 100) / 100
  }));

  // Custom tooltip for trajectory chart
  const TrajectoryTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Distance: {label} m</p>
          <p className="text-sm">
            Height: <span className="font-medium">{payload[0].value} m</span>
          </p>
          <p className="text-sm">
            Time: <span className="font-medium">{payload[1]?.value || 0} s</span>
          </p>
        </div>
      );
    }
    return null;
  };

  // Custom tooltip for energy chart
  const EnergyTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">
            Value: <span className="font-medium">{payload[0].value} {payload[0].payload.unit}</span>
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
            {/* Draw Weight and Arrow Weight - Side by side on larger screens */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Draw Weight */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Draw Weight (lbs)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={arrowDetails.drawWeight}
                    onChange={(e) => setArrowDetails({ ...arrowDetails, drawWeight: Number(e.target.value) })}
                    placeholder="Enter draw weight"
                    className="input input-bordered w-full"
                    min="0"
                    max="200"
                    step="1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      The force required to draw the bow to full draw
                    </span>
                  </div>
                </div>
              </div>

              {/* Arrow Weight */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Arrow Weight (grains)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={arrowDetails.arrowWeight}
                    onChange={(e) => setArrowDetails({ ...arrowDetails, arrowWeight: Number(e.target.value) })}
                    placeholder="Enter arrow weight"
                    className="input input-bordered w-full"
                    min="0"
                    max="1000"
                    step="1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Weight of the arrow in grains (1 grain = 0.0648 grams)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Draw Length and Bow Efficiency */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Draw Length */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Draw Length (inches)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={arrowDetails.drawLength}
                    onChange={(e) => setArrowDetails({ ...arrowDetails, drawLength: Number(e.target.value) })}
                    placeholder="Enter draw length"
                    className="input input-bordered w-full"
                    min="20"
                    max="35"
                    step="0.5"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Distance from nock to pivot point at full draw
                    </span>
                  </div>
                </div>
              </div>

              {/* Bow Efficiency */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Bow Efficiency (%)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={arrowDetails.bowEfficiency}
                    onChange={(e) => setArrowDetails({ ...arrowDetails, bowEfficiency: Number(e.target.value) })}
                    placeholder="Enter efficiency"
                    className="input input-bordered w-full"
                    min="50"
                    max="95"
                    step="1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Efficiency of energy transfer (typically 70-85%)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Calculation Method Selection */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Calculation Method</span>
              </label>
              <select
                value={selectedMethod}
                onChange={(e) => setSelectedMethod(e.target.value)}
                className="select select-bordered w-full"
              >
                {calculationMethods.map(method => (
                  <option key={method.id} value={method.id}>
                    {method.name}
                  </option>
                ))}
              </select>
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  {calculationMethods.find(m => m.id === selectedMethod)?.description}
                </span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Draw Weight: ${arrowDetails.drawWeight} lbs\nArrow Weight: ${arrowDetails.arrowWeight} grains\nArrow Speed: ${arrowDetails.arrowSpeed.toFixed(2)} m/s\nKinetic Energy: ${arrowDetails.kineticEnergy.toFixed(2)} J`,
                  'summary'
                )}
                disabled={arrowDetails.arrowSpeed === 0}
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
                {/* Elevation Angle */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Elevation Angle (degrees)</span>
                  </label>
                  <input
                    type="number"
                    value={elevationAngle}
                    onChange={(e) => setElevationAngle(Number(e.target.value))}
                    placeholder="Enter elevation angle"
                    className="input input-bordered w-full"
                    min="0"
                    max="90"
                    step="1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Angle of elevation for trajectory calculation
                    </span>
                  </div>
                </div>

                {/* Wind Speed */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Wind Speed (m/s)</span>
                  </label>
                  <input
                    type="number"
                    value={windSpeed}
                    onChange={(e) => setWindSpeed(Number(e.target.value))}
                    placeholder="Enter wind speed"
                    className="input input-bordered w-full"
                    min="0"
                    max="50"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Wind speed affecting arrow flight
                    </span>
                  </div>
                </div>

                {/* Wind Direction */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Wind Direction (degrees)</span>
                  </label>
                  <input
                    type="number"
                    value={windDirection}
                    onChange={(e) => setWindDirection(Number(e.target.value))}
                    placeholder="Enter wind direction"
                    className="input input-bordered w-full"
                    min="0"
                    max="360"
                    step="1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Wind direction relative to arrow flight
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
                onClick={calculateArrow}
                className="btn btn-primary w-full btn-lg"
                disabled={arrowDetails.drawWeight <= 0 || arrowDetails.arrowWeight <= 0 || arrowDetails.drawLength <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Calculate Arrow Speed
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter arrow details and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Arrow Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Arrow Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Arrow Speed:</span>
                    <span className="font-bold text-lg text-primary">{arrowDetails.arrowSpeed.toFixed(2)} m/s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Speed (fps):</span>
                    <span className="font-semibold">{(arrowDetails.arrowSpeed * 3.28084).toFixed(1)} fps</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Kinetic Energy:</span>
                    <span className="font-semibold">{arrowDetails.kineticEnergy.toFixed(2)} J</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Momentum:</span>
                    <span className="font-semibold">{arrowDetails.momentum.toFixed(3)} kg⋅m/s</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Draw Weight:</span>
                    <span className="font-semibold">{arrowDetails.drawWeight} lbs</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Arrow Weight:</span>
                    <span className="font-semibold">{arrowDetails.arrowWeight} grains</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Draw Length:</span>
                    <span className="font-semibold">{arrowDetails.drawLength} inches</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Bow Efficiency:</span>
                    <span className="font-semibold">{arrowDetails.bowEfficiency}%</span>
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
                      onClick={() => setActiveChart('trajectory')}
                      className={`btn btn-xs ${activeChart === 'trajectory' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Trajectory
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
                      Methods
                    </button>
                    <button
                      onClick={() => setActiveChart('distance')}
                      className={`btn btn-xs ${activeChart === 'distance' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Distance
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {activeChart === 'trajectory' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={trajectoryData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="distance" />
                        <YAxis />
                        <Tooltip content={<TrajectoryTooltip />} />
                        <Line type="monotone" dataKey="height" stroke="#8884d8" strokeWidth={2} dot={false} />
                        <Legend />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'energy' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={energyComparisonData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip content={<EnergyTooltip />} />
                        <Bar dataKey="value" fill="#8884d8" />
                        <Legend />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'comparison' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={speedComparisonData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="method" />
                        <YAxis />
                        <Tooltip formatter={(value) => [`${value} m/s`, 'Speed']} />
                        <Bar dataKey="speed" fill="#82ca9d" />
                        <Legend />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'distance' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={trajectoryData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="distance" />
                        <YAxis />
                        <Tooltip />
                        <Area type="monotone" dataKey="height" stroke="#8884d8" fill="#8884d8" />
                        <Legend />
                      </AreaChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Trajectory Data Table */}
      {isCalculated && trajectoryData.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Trajectory Data</h3>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Distance (m)</th>
                    <th>Height (m)</th>
                    <th>Time (s)</th>
                  </tr>
                </thead>
                <tbody>
                  {trajectoryData.slice(0, 20).map((point, index) => (
                    <tr key={index}>
                      <td className="font-mono">{point.distance}</td>
                      <td className="font-mono">{point.height}</td>
                      <td className="font-mono">{point.time}</td>
                    </tr>
                  ))}
                  {trajectoryData.length > 20 && (
                    <tr>
                      <td colSpan={3} className="text-center text-base-content/60">
                        ... and {trajectoryData.length - 20} more data points
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
