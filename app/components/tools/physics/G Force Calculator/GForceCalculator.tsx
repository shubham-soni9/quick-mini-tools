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

interface GForceDetails {
  velocity: number;
  radius: number;
  acceleration: number;
  mass: number;
  time: number;
  angularVelocity: number;
  centripetalForce: number;
  gForce: number;
  tangentialVelocity: number;
  period: number;
  frequency: number;
}

interface TimeAnalysis {
  time: number;
  velocity: number;
  acceleration: number;
  gForce: number;
  centripetalForce: number;
}

export default function GForceCalculator() {
  const [gForceDetails, setGForceDetails] = useState<GForceDetails>({
    velocity: 10,
    radius: 5,
    acceleration: 0,
    mass: 1,
    time: 0,
    angularVelocity: 0,
    centripetalForce: 0,
    gForce: 0,
    tangentialVelocity: 0,
    period: 0,
    frequency: 0
  });

  const [timeAnalysis, setTimeAnalysis] = useState<TimeAnalysis[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'analysis'>(null);
  const [activeChart, setActiveChart] = useState<'gforce' | 'velocity' | 'acceleration' | 'comparison'>('gforce');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);
  const [calculationType, setCalculationType] = useState<'centripetal' | 'linear' | 'angular'>('centripetal');

  // Calculate angular velocity from linear velocity and radius
  const calculateAngularVelocity = (velocity: number, radius: number): number => {
    if (radius === 0) return 0;
    return velocity / radius;
  };

  // Calculate centripetal acceleration
  const calculateCentripetalAcceleration = (velocity: number, radius: number): number => {
    if (radius === 0) return 0;
    return (velocity * velocity) / radius;
  };

  // Calculate centripetal force
  const calculateCentripetalForce = (mass: number, velocity: number, radius: number): number => {
    if (radius === 0) return 0;
    return (mass * velocity * velocity) / radius;
  };

  // Calculate G-force (acceleration in terms of gravitational acceleration)
  const calculateGForceValue = (acceleration: number): number => {
    const g = 9.81; // Standard gravitational acceleration
    return acceleration / g;
  };

  // Calculate tangential velocity from angular velocity
  const calculateTangentialVelocity = (angularVelocity: number, radius: number): number => {
    return angularVelocity * radius;
  };

  // Calculate period from angular velocity
  const calculatePeriod = (angularVelocity: number): number => {
    if (angularVelocity === 0) return 0;
    return (2 * Math.PI) / angularVelocity;
  };

  // Calculate frequency from period
  const calculateFrequency = (period: number): number => {
    if (period === 0) return 0;
    return 1 / period;
  };

  // Calculate time analysis for charting
  const calculateTimeAnalysis = (initialVelocity: number, radius: number, mass: number, timeRange: number): TimeAnalysis[] => {
    const analysis: TimeAnalysis[] = [];
    const steps = 20;
    
    for (let i = 0; i <= steps; i++) {
      const time = (i / steps) * timeRange;
      const velocity = initialVelocity + (time * 2); // Simple linear acceleration model
      const acceleration = calculateCentripetalAcceleration(velocity, radius);
             const gForce = calculateGForceValue(acceleration);
      const centripetalForce = calculateCentripetalForce(mass, velocity, radius);
      
      analysis.push({
        time: Math.round(time * 100) / 100,
        velocity: Math.round(velocity * 100) / 100,
        acceleration: Math.round(acceleration * 100) / 100,
        gForce: Math.round(gForce * 1000) / 1000,
        centripetalForce: Math.round(centripetalForce * 100) / 100
      });
    }
    
    return analysis;
  };

  // Process G-force calculation
  const calculateGForce = () => {
    let acceleration = 0;
    let angularVelocity = 0;
    let centripetalForce = 0;
    let gForce = 0;
    let tangentialVelocity = 0;
    let period = 0;
    let frequency = 0;

    if (calculationType === 'centripetal') {
      angularVelocity = calculateAngularVelocity(gForceDetails.velocity, gForceDetails.radius);
      acceleration = calculateCentripetalAcceleration(gForceDetails.velocity, gForceDetails.radius);
      centripetalForce = calculateCentripetalForce(gForceDetails.mass, gForceDetails.velocity, gForceDetails.radius);
      gForce = calculateGForceValue(acceleration);
      tangentialVelocity = gForceDetails.velocity;
      period = calculatePeriod(angularVelocity);
      frequency = calculateFrequency(period);
    } else if (calculationType === 'linear') {
      acceleration = gForceDetails.acceleration;
      gForce = calculateGForceValue(acceleration);
      centripetalForce = gForceDetails.mass * acceleration;
      tangentialVelocity = gForceDetails.velocity;
      angularVelocity = 0;
      period = 0;
      frequency = 0;
    } else if (calculationType === 'angular') {
      angularVelocity = gForceDetails.angularVelocity;
      tangentialVelocity = calculateTangentialVelocity(angularVelocity, gForceDetails.radius);
      acceleration = calculateCentripetalAcceleration(tangentialVelocity, gForceDetails.radius);
      centripetalForce = calculateCentripetalForce(gForceDetails.mass, tangentialVelocity, gForceDetails.radius);
      gForce = calculateGForceValue(acceleration);
      period = calculatePeriod(angularVelocity);
      frequency = calculateFrequency(period);
    }

    const analysis = calculateTimeAnalysis(
      calculationType === 'angular' ? tangentialVelocity : gForceDetails.velocity,
      gForceDetails.radius,
      gForceDetails.mass,
      gForceDetails.time || 10
    );

    setGForceDetails(prev => ({
      ...prev,
      angularVelocity: Math.round(angularVelocity * 1000) / 1000,
      centripetalForce: Math.round(centripetalForce * 100) / 100,
      gForce: Math.round(gForce * 1000) / 1000,
      tangentialVelocity: Math.round(tangentialVelocity * 100) / 100,
      period: Math.round(period * 1000) / 1000,
      frequency: Math.round(frequency * 1000) / 1000
    }));

    setTimeAnalysis(analysis);
    setIsCalculated(true);
  };

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'analysis') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Clear all
  const clearAll = () => {
    setGForceDetails({
      velocity: 10,
      radius: 5,
      acceleration: 0,
      mass: 1,
      time: 0,
      angularVelocity: 0,
      centripetalForce: 0,
      gForce: 0,
      tangentialVelocity: 0,
      period: 0,
      frequency: 0
    });
    setTimeAnalysis([]);
    setIsCalculated(false);
  };

  // Prepare data for charts
  const gForceData = isCalculated ? [
    { name: 'G-Force', value: gForceDetails.gForce, unit: 'g' },
    { name: 'Centripetal Force', value: gForceDetails.centripetalForce, unit: 'N' },
    { name: 'Acceleration', value: gForceDetails.gForce * 9.81, unit: 'm/s²' }
  ] : [];

  const COLORS = ['#FF6B6B', '#4ECDC4', '#45B7D1'];

  // Prepare comparison data
  const comparisonData = isCalculated ? [
    { parameter: 'G-Force', value: gForceDetails.gForce, unit: 'g' },
    { parameter: 'Centripetal Force', value: gForceDetails.centripetalForce, unit: 'N' },
    { parameter: 'Angular Velocity', value: gForceDetails.angularVelocity, unit: 'rad/s' },
    { parameter: 'Frequency', value: gForceDetails.frequency, unit: 'Hz' }
  ] : [];

  // Custom tooltip for time analysis
  const TimeTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const velocity = payload.find((item: any) => item.dataKey === 'velocity')?.value;
      const acceleration = payload.find((item: any) => item.dataKey === 'acceleration')?.value;
      const gForce = payload.find((item: any) => item.dataKey === 'gForce')?.value;
      const centripetalForce = payload.find((item: any) => item.dataKey === 'centripetalForce')?.value;
      
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Time: {label} s</p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-blue-500 mr-1"></span>
            Velocity: <span className="font-medium">{velocity?.toFixed(2)} m/s</span>
          </p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-green-500 mr-1"></span>
            Acceleration: <span className="font-medium">{acceleration?.toFixed(2)} m/s²</span>
          </p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-red-500 mr-1"></span>
            G-Force: <span className="font-medium">{gForce?.toFixed(3)} g</span>
          </p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-orange-500 mr-1"></span>
            Centripetal Force: <span className="font-medium">{centripetalForce?.toFixed(2)} N</span>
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
            {/* Calculation Type Selection */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Calculation Type</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <select
                value={calculationType}
                onChange={(e) => setCalculationType(e.target.value as 'centripetal' | 'linear' | 'angular')}
                className="select select-bordered w-full"
              >
                <option value="centripetal">Centripetal Motion</option>
                <option value="linear">Linear Acceleration</option>
                <option value="angular">Angular Motion</option>
              </select>
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Choose the type of motion to calculate G-force
                </span>
              </div>
            </div>

            {/* Mass and Time - Side by side on larger screens */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Mass */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Mass (kg)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={gForceDetails.mass}
                    onChange={(e) => setGForceDetails({ ...gForceDetails, mass: Number(e.target.value) })}
                    placeholder="Enter mass"
                    className="input input-bordered w-full"
                    min="0.001"
                    step="0.001"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Mass of the object in kilograms
                    </span>
                  </div>
                </div>
              </div>

              {/* Time */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Time Range (s)</span>
                    <span className="label-text-alt text-base-content/60">Optional</span>
                  </label>
                  <input
                    type="number"
                    value={gForceDetails.time}
                    onChange={(e) => setGForceDetails({ ...gForceDetails, time: Number(e.target.value) })}
                    placeholder="Enter time range"
                    className="input input-bordered w-full"
                    min="0"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Time range for analysis (default: 10s)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Dynamic inputs based on calculation type */}
            {calculationType === 'centripetal' && (
              <div className="flex flex-col lg:flex-row gap-4">
                {/* Velocity */}
                <div className="w-full lg:w-1/2">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Linear Velocity (m/s)</span>
                      <span className="label-text-alt text-base-content/60">Required</span>
                    </label>
                    <input
                      type="number"
                      value={gForceDetails.velocity}
                      onChange={(e) => setGForceDetails({ ...gForceDetails, velocity: Number(e.target.value) })}
                      placeholder="Enter velocity"
                      className="input input-bordered w-full"
                      min="0"
                      step="0.1"
                    />
                    <div className="mt-2 text-sm text-base-content/50">
                      <span className="block sm:inline">
                        Linear velocity in meters per second
                      </span>
                    </div>
                  </div>
                </div>

                {/* Radius */}
                <div className="w-full lg:w-1/2">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Radius (m)</span>
                      <span className="label-text-alt text-base-content/60">Required</span>
                    </label>
                    <input
                      type="number"
                      value={gForceDetails.radius}
                      onChange={(e) => setGForceDetails({ ...gForceDetails, radius: Number(e.target.value) })}
                      placeholder="Enter radius"
                      className="input input-bordered w-full"
                      min="0.001"
                      step="0.001"
                    />
                    <div className="mt-2 text-sm text-base-content/50">
                      <span className="block sm:inline">
                        Radius of circular motion in meters
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {calculationType === 'linear' && (
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Linear Acceleration (m/s²)</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="number"
                  value={gForceDetails.acceleration}
                  onChange={(e) => setGForceDetails({ ...gForceDetails, acceleration: Number(e.target.value) })}
                  placeholder="Enter acceleration"
                  className="input input-bordered w-full"
                  step="0.1"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Linear acceleration in meters per second squared
                  </span>
                </div>
              </div>
            )}

            {calculationType === 'angular' && (
              <div className="flex flex-col lg:flex-row gap-4">
                {/* Angular Velocity */}
                <div className="w-full lg:w-1/2">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Angular Velocity (rad/s)</span>
                      <span className="label-text-alt text-base-content/60">Required</span>
                    </label>
                    <input
                      type="number"
                      value={gForceDetails.angularVelocity}
                      onChange={(e) => setGForceDetails({ ...gForceDetails, angularVelocity: Number(e.target.value) })}
                      placeholder="Enter angular velocity"
                      className="input input-bordered w-full"
                      min="0"
                      step="0.1"
                    />
                    <div className="mt-2 text-sm text-base-content/50">
                      <span className="block sm:inline">
                        Angular velocity in radians per second
                      </span>
                    </div>
                  </div>
                </div>

                {/* Radius */}
                <div className="w-full lg:w-1/2">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Radius (m)</span>
                      <span className="label-text-alt text-base-content/60">Required</span>
                    </label>
                    <input
                      type="number"
                      value={gForceDetails.radius}
                      onChange={(e) => setGForceDetails({ ...gForceDetails, radius: Number(e.target.value) })}
                      placeholder="Enter radius"
                      className="input input-bordered w-full"
                      min="0.001"
                      step="0.001"
                    />
                    <div className="mt-2 text-sm text-base-content/50">
                      <span className="block sm:inline">
                        Radius of circular motion in meters
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `G-Force: ${gForceDetails.gForce.toFixed(3)} g\nCentripetal Force: ${gForceDetails.centripetalForce.toFixed(2)} N\nAngular Velocity: ${gForceDetails.angularVelocity.toFixed(3)} rad/s\nFrequency: ${gForceDetails.frequency.toFixed(3)} Hz`,
                  'summary'
                )}
                disabled={gForceDetails.gForce === 0}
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
                <div className="text-sm text-base-content/70">
                  <p className="mb-2">Advanced G-force analysis and motion modeling features:</p>
                  <p>• Centripetal force calculations for circular motion</p>
                  <p>• Linear acceleration G-force analysis</p>
                  <p>• Angular motion and frequency calculations</p>
                  <p>• Time-based motion analysis and visualization</p>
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
                onClick={calculateGForce}
                className="btn btn-primary w-full btn-lg"
                disabled={
                  gForceDetails.mass <= 0 ||
                  (calculationType === 'centripetal' && (gForceDetails.velocity <= 0 || gForceDetails.radius <= 0)) ||
                  (calculationType === 'linear' && gForceDetails.acceleration === 0) ||
                  (calculationType === 'angular' && (gForceDetails.angularVelocity <= 0 || gForceDetails.radius <= 0))
                }
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Calculate G-Force
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter motion parameters and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* G-Force Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">G-Force Analysis Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">G-Force:</span>
                    <span className="font-bold text-lg text-primary">{gForceDetails.gForce.toFixed(3)} g</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Centripetal Force:</span>
                    <span className="font-semibold text-warning">{gForceDetails.centripetalForce.toFixed(2)} N</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Angular Velocity:</span>
                    <span className="font-semibold">{gForceDetails.angularVelocity.toFixed(3)} rad/s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Frequency:</span>
                    <span className="font-semibold text-success">{gForceDetails.frequency.toFixed(3)} Hz</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Motion Type:</span>
                    <span className="font-semibold capitalize">
                      {calculationType} Motion
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Tangential Velocity:</span>
                    <span className="font-semibold">
                      {gForceDetails.tangentialVelocity.toFixed(2)} m/s
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Period:</span>
                    <span className="font-semibold">
                      {gForceDetails.period.toFixed(3)} s
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Safety Status:</span>
                    <span className={`font-semibold ${gForceDetails.gForce < 5 ? 'text-success' : 'text-error'}`}>
                      {gForceDetails.gForce < 5 ? 'Safe' : 'High G-Force'}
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
                      onClick={() => setActiveChart('gforce')}
                      className={`btn btn-xs ${activeChart === 'gforce' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      G-Force
                    </button>
                    <button
                      onClick={() => setActiveChart('velocity')}
                      className={`btn btn-xs ${activeChart === 'velocity' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Velocity
                    </button>
                    <button
                      onClick={() => setActiveChart('acceleration')}
                      className={`btn btn-xs ${activeChart === 'acceleration' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Acceleration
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
                  {activeChart === 'gforce' && timeAnalysis.length > 0 && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={timeAnalysis}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="time" />
                        <YAxis />
                        <Tooltip />
                        <Line type="monotone" dataKey="gForce" stroke="#FF6B6B" strokeWidth={2} />
                        <Legend />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'gforce' && timeAnalysis.length === 0 && (
                    <div className="flex items-center justify-center h-full">
                      <div className="text-center text-base-content/60">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                        <p>Calculate G-force to view chart</p>
                      </div>
                    </div>
                  )}
                  
                  {activeChart === 'velocity' && timeAnalysis.length > 0 && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={timeAnalysis}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="time" />
                        <YAxis />
                        <Tooltip />
                        <Line type="monotone" dataKey="velocity" stroke="#4ECDC4" strokeWidth={2} />
                        <Legend />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'velocity' && timeAnalysis.length === 0 && (
                    <div className="flex items-center justify-center h-full">
                      <div className="text-center text-base-content/60">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                        <p>Calculate G-force to view velocity chart</p>
                      </div>
                    </div>
                  )}
                  
                  {activeChart === 'acceleration' && timeAnalysis.length > 0 && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={timeAnalysis}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="time" />
                        <YAxis />
                        <Tooltip content={<TimeTooltip />} />
                        <Area type="monotone" dataKey="acceleration" stackId="1" stroke="#45B7D1" fill="#45B7D1" />
                        <Area type="monotone" dataKey="gForce" stackId="1" stroke="#FF6B6B" fill="#FF6B6B" />
                        <Area type="monotone" dataKey="centripetalForce" stackId="1" stroke="#4ECDC4" fill="#4ECDC4" />
                        <Legend />
                      </AreaChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'acceleration' && timeAnalysis.length === 0 && (
                    <div className="flex items-center justify-center h-full">
                      <div className="text-center text-base-content/60">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                        <p>Calculate G-force to view acceleration analysis</p>
                      </div>
                    </div>
                  )}
                  
                  {activeChart === 'comparison' && comparisonData.length > 0 && (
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
                        <XAxis dataKey="parameter" />
                        <YAxis />
                        <Tooltip 
                          formatter={(value, name) => [
                            `${value} ${comparisonData.find(item => item.parameter === name)?.unit || ''}`, 
                            name
                          ]}
                        />
                        <Bar dataKey="value" fill="#8884d8" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'comparison' && comparisonData.length === 0 && (
                    <div className="flex items-center justify-center h-full">
                      <div className="text-center text-base-content/60">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                        <p>Calculate G-force to view comparison</p>
                      </div>
                    </div>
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
                        timeAnalysis.map(item => 
                          `Time: ${item.time} s, Velocity: ${item.velocity.toFixed(2)} m/s, Acceleration: ${item.acceleration.toFixed(2)} m/s², G-Force: ${item.gForce.toFixed(3)} g, Centripetal Force: ${item.centripetalForce.toFixed(2)} N`
                        ).join('\n'),
                        'analysis'
                      )}
                      disabled={timeAnalysis.length === 0}
                      className="btn btn-outline btn-sm"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      Copy Time Analysis
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Time Analysis Table */}
      {isCalculated && timeAnalysis.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Time Analysis</h3>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Time (s)</th>
                    <th>Velocity (m/s)</th>
                    <th>Acceleration (m/s²)</th>
                    <th>G-Force (g)</th>
                    <th>Centripetal Force (N)</th>
                    <th>Safety Status</th>
                  </tr>
                </thead>
                <tbody>
                  {timeAnalysis.map((item, index) => (
                    <tr key={index}>
                      <td className="font-mono">{item.time.toFixed(2)}</td>
                      <td className="font-mono">{item.velocity.toFixed(2)}</td>
                      <td className="font-mono">{item.acceleration.toFixed(2)}</td>
                      <td className="font-mono">{item.gForce.toFixed(3)}</td>
                      <td className="font-mono">{item.centripetalForce.toFixed(2)}</td>
                      <td>
                        <span className={`badge ${item.gForce < 5 ? 'badge-success' : 'badge-error'}`}>
                          {item.gForce < 5 ? 'Safe' : 'High G-Force'}
                        </span>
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