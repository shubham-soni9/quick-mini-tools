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

interface BlastRadiusDetails {
  explosiveMass: number;
  explosiveType: 'TNT' | 'C4' | 'RDX' | 'PETN' | 'ANFO' | 'custom';
  customTNTEquivalent: number;
  distance: number;
  atmosphericPressure: number;
  temperature: number;
  humidity: number;
  blastRadius: number;
  overpressure: number;
  impulse: number;
  safetyDistance: number;
}

interface DistanceAnalysis {
  distance: number;
  overpressure: number;
  impulse: number;
  safetyFactor: number;
}

export default function BlastRadiusCalculator() {
  const [blastDetails, setBlastDetails] = useState<BlastRadiusDetails>({
    explosiveMass: 1,
    explosiveType: 'TNT',
    customTNTEquivalent: 1,
    distance: 10,
    atmosphericPressure: 101.325,
    temperature: 20,
    humidity: 50,
    blastRadius: 0,
    overpressure: 0,
    impulse: 0,
    safetyDistance: 0
  });

  const [distanceAnalysis, setDistanceAnalysis] = useState<DistanceAnalysis[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'analysis'>(null);
  const [activeChart, setActiveChart] = useState<'overpressure' | 'impulse' | 'safety' | 'comparison'>('overpressure');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);

  // TNT equivalent factors for different explosives
  const explosiveFactors = {
    'TNT': 1.0,
    'C4': 1.34,
    'RDX': 1.6,
    'PETN': 1.66,
    'ANFO': 0.8,
    'custom': 1.0
  };

  // Calculate TNT equivalent mass
  const calculateTNTEquivalent = (mass: number, type: string, customFactor: number): number => {
    const factor = type === 'custom' ? customFactor : explosiveFactors[type as keyof typeof explosiveFactors];
    return mass * factor;
  };

  // Calculate blast radius using Hopkinson scaling law
  const calculateBlastRadiusValue = (tntEquivalent: number, distance: number): number => {
    // Hopkinson scaling: R = k * (W^(1/3)) where W is TNT equivalent mass
    const k = 0.1; // Empirical constant
    return k * Math.pow(tntEquivalent, 1/3);
  };

  // Calculate overpressure using modified Friedlander equation
  const calculateOverpressure = (tntEquivalent: number, distance: number, atmosphericPressure: number): number => {
    // Scaled distance: Z = R / W^(1/3)
    const scaledDistance = distance / Math.pow(tntEquivalent, 1/3);
    
    // Simplified overpressure calculation
    if (scaledDistance < 0.5) {
      return atmosphericPressure * 10; // Very close to explosion
    } else if (scaledDistance < 2) {
      return atmosphericPressure * (1 + 2 / scaledDistance);
    } else {
      return atmosphericPressure * (1 + 0.5 / scaledDistance);
    }
  };

  // Calculate impulse (pressure-time integral)
  const calculateImpulse = (overpressure: number, distance: number, tntEquivalent: number): number => {
    // Simplified impulse calculation
    const duration = 0.01 * Math.pow(tntEquivalent, 1/6); // Approximate duration
    return overpressure * duration;
  };

  // Calculate safety distance based on overpressure thresholds
  const calculateSafetyDistance = (tntEquivalent: number, atmosphericPressure: number): number => {
    // Safety threshold: 3.5 kPa (0.5 psi) for minor damage
    const safetyOverpressure = 3.5;
    const scaledDistance = Math.sqrt(tntEquivalent) / safetyOverpressure;
    return scaledDistance * Math.pow(tntEquivalent, 1/3);
  };

  // Calculate distance analysis for charting
  const calculateDistanceAnalysis = (tntEquivalent: number, atmosphericPressure: number): DistanceAnalysis[] => {
    const analysis: DistanceAnalysis[] = [];
    const maxDistance = Math.max(blastDetails.distance * 2, 50);
    
    for (let dist = 1; dist <= maxDistance; dist += maxDistance / 20) {
      const overpressure = calculateOverpressure(tntEquivalent, dist, atmosphericPressure);
      const impulse = calculateImpulse(overpressure, dist, tntEquivalent);
      const safetyFactor = overpressure < 3.5 ? 1 : overpressure / 3.5;
      
      analysis.push({
        distance: Math.round(dist * 100) / 100,
        overpressure: Math.round(overpressure * 100) / 100,
        impulse: Math.round(impulse * 1000) / 1000,
        safetyFactor: Math.round(safetyFactor * 100) / 100
      });
    }
    
    return analysis;
  };

  // Process blast radius calculation
  const calculateBlastRadius = () => {
    const tntEquivalent = calculateTNTEquivalent(
      blastDetails.explosiveMass,
      blastDetails.explosiveType,
      blastDetails.customTNTEquivalent
    );
    
    const blastRadius = calculateBlastRadiusValue(tntEquivalent, blastDetails.distance);
    const overpressure = calculateOverpressure(tntEquivalent, blastDetails.distance, blastDetails.atmosphericPressure);
    const impulse = calculateImpulse(overpressure, blastDetails.distance, tntEquivalent);
    const safetyDistance = calculateSafetyDistance(tntEquivalent, blastDetails.atmosphericPressure);
    
    const analysis = calculateDistanceAnalysis(tntEquivalent, blastDetails.atmosphericPressure);

    setBlastDetails(prev => ({
      ...prev,
      blastRadius: Math.round(blastRadius * 1000) / 1000,
      overpressure: Math.round(overpressure * 100) / 100,
      impulse: Math.round(impulse * 1000) / 1000,
      safetyDistance: Math.round(safetyDistance * 100) / 100
    }));

    setDistanceAnalysis(analysis);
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
    setBlastDetails({
      explosiveMass: 1,
      explosiveType: 'TNT',
      customTNTEquivalent: 1,
      distance: 10,
      atmosphericPressure: 101.325,
      temperature: 20,
      humidity: 50,
      blastRadius: 0,
      overpressure: 0,
      impulse: 0,
      safetyDistance: 0
    });
    setDistanceAnalysis([]);
    setIsCalculated(false);
  };

  // Prepare data for charts
  const blastData = isCalculated ? [
    { name: 'Blast Radius', value: blastDetails.blastRadius, unit: 'm' },
    { name: 'Safety Distance', value: blastDetails.safetyDistance, unit: 'm' },
    { name: 'Current Distance', value: blastDetails.distance, unit: 'm' }
  ] : [];

  const COLORS = ['#FF6B6B', '#4ECDC4', '#45B7D1'];

  // Prepare comparison data
  const comparisonData = isCalculated ? [
    { parameter: 'Overpressure', value: blastDetails.overpressure, unit: 'kPa' },
    { parameter: 'Impulse', value: blastDetails.impulse, unit: 'kPa·s' },
    { parameter: 'Safety Factor', value: blastDetails.overpressure < 3.5 ? 1 : blastDetails.overpressure / 3.5, unit: '' }
  ] : [];

  // Custom tooltip for distance analysis
  const DistanceTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const overpressure = payload.find((item: any) => item.dataKey === 'overpressure')?.value;
      const impulse = payload.find((item: any) => item.dataKey === 'impulse')?.value;
      const safetyFactor = payload.find((item: any) => item.dataKey === 'safetyFactor')?.value;
      
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Distance: {label} m</p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-red-500 mr-1"></span>
            Overpressure: <span className="font-medium">{overpressure?.toFixed(2)} kPa</span>
          </p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-blue-500 mr-1"></span>
            Impulse: <span className="font-medium">{impulse?.toFixed(3)} kPa·s</span>
          </p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-green-500 mr-1"></span>
            Safety Factor: <span className="font-medium">{safetyFactor?.toFixed(2)}</span>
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
            {/* Explosive Type Selection */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Explosive Type</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <select
                value={blastDetails.explosiveType}
                onChange={(e) => setBlastDetails({ ...blastDetails, explosiveType: e.target.value as any })}
                className="select select-bordered w-full"
              >
                <option value="TNT">TNT (Trinitrotoluene)</option>
                <option value="C4">C4 (Composition C-4)</option>
                <option value="RDX">RDX (Cyclonite)</option>
                <option value="PETN">PETN (Pentaerythritol Tetranitrate)</option>
                <option value="ANFO">ANFO (Ammonium Nitrate Fuel Oil)</option>
                <option value="custom">Custom TNT Equivalent</option>
              </select>
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Select the type of explosive material
                </span>
              </div>
            </div>

            {/* Explosive Mass and Distance - Side by side on larger screens */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Explosive Mass */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Explosive Mass (kg)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={blastDetails.explosiveMass}
                    onChange={(e) => setBlastDetails({ ...blastDetails, explosiveMass: Number(e.target.value) })}
                    placeholder="Enter explosive mass"
                    className="input input-bordered w-full"
                    min="0.001"
                    step="0.001"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Mass of explosive material in kilograms
                    </span>
                  </div>
                </div>
              </div>

              {/* Distance */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Distance from Blast (m)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={blastDetails.distance}
                    onChange={(e) => setBlastDetails({ ...blastDetails, distance: Number(e.target.value) })}
                    placeholder="Enter distance"
                    className="input input-bordered w-full"
                    min="0.1"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Distance from explosion center in meters
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Custom TNT Equivalent - Only show when custom is selected */}
            {blastDetails.explosiveType === 'custom' && (
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Custom TNT Equivalent Factor</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="number"
                  value={blastDetails.customTNTEquivalent}
                  onChange={(e) => setBlastDetails({ ...blastDetails, customTNTEquivalent: Number(e.target.value) })}
                  placeholder="Enter TNT equivalent factor"
                  className="input input-bordered w-full"
                  min="0.1"
                  step="0.1"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Relative explosive power compared to TNT (TNT = 1.0)
                  </span>
                </div>
              </div>
            )}

            {/* Atmospheric Conditions */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Atmospheric Pressure */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Atmospheric Pressure (kPa)</span>
                    <span className="label-text-alt text-base-content/60">Optional</span>
                  </label>
                  <input
                    type="number"
                    value={blastDetails.atmosphericPressure}
                    onChange={(e) => setBlastDetails({ ...blastDetails, atmosphericPressure: Number(e.target.value) })}
                    placeholder="Enter atmospheric pressure"
                    className="input input-bordered w-full"
                    min="50"
                    max="150"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Standard: 101.325 kPa (sea level)
                    </span>
                  </div>
                </div>
              </div>

              {/* Temperature */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Temperature (°C)</span>
                    <span className="label-text-alt text-base-content/60">Optional</span>
                  </label>
                  <input
                    type="number"
                    value={blastDetails.temperature}
                    onChange={(e) => setBlastDetails({ ...blastDetails, temperature: Number(e.target.value) })}
                    placeholder="Enter temperature"
                    className="input input-bordered w-full"
                    min="-50"
                    max="100"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Ambient temperature in Celsius
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Blast Radius: ${blastDetails.blastRadius.toFixed(3)} m\nOverpressure: ${blastDetails.overpressure.toFixed(2)} kPa\nImpulse: ${blastDetails.impulse.toFixed(3)} kPa·s\nSafety Distance: ${blastDetails.safetyDistance.toFixed(2)} m`,
                  'summary'
                )}
                disabled={blastDetails.blastRadius === 0}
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
                  <p className="mb-2">Advanced blast modeling and safety analysis features:</p>
                  <p>• Hopkinson scaling law for blast radius</p>
                  <p>• Modified Friedlander equation for overpressure</p>
                  <p>• Safety distance calculations based on damage thresholds</p>
                  <p>• Atmospheric condition effects on blast propagation</p>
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
                onClick={calculateBlastRadius}
                className="btn btn-primary w-full btn-lg"
                disabled={
                  blastDetails.explosiveMass <= 0 ||
                  blastDetails.distance <= 0 ||
                  (blastDetails.explosiveType === 'custom' && blastDetails.customTNTEquivalent <= 0)
                }
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Calculate Blast Radius
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter explosive parameters and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Blast Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Blast Analysis Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Blast Radius:</span>
                    <span className="font-bold text-lg text-primary">{blastDetails.blastRadius.toFixed(3)} m</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Overpressure:</span>
                    <span className="font-semibold text-warning">{blastDetails.overpressure.toFixed(2)} kPa</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Impulse:</span>
                    <span className="font-semibold">{blastDetails.impulse.toFixed(3)} kPa·s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Safety Distance:</span>
                    <span className="font-semibold text-success">{blastDetails.safetyDistance.toFixed(2)} m</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Explosive Type:</span>
                    <span className="font-semibold capitalize">
                      {blastDetails.explosiveType}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">TNT Equivalent:</span>
                    <span className="font-semibold">
                      {calculateTNTEquivalent(blastDetails.explosiveMass, blastDetails.explosiveType, blastDetails.customTNTEquivalent).toFixed(3)} kg
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Safety Status:</span>
                    <span className={`font-semibold ${blastDetails.overpressure < 3.5 ? 'text-success' : 'text-error'}`}>
                      {blastDetails.overpressure < 3.5 ? 'Safe' : 'Dangerous'}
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
                      onClick={() => setActiveChart('overpressure')}
                      className={`btn btn-xs ${activeChart === 'overpressure' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Overpressure
                    </button>
                    <button
                      onClick={() => setActiveChart('impulse')}
                      className={`btn btn-xs ${activeChart === 'impulse' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Impulse
                    </button>
                    <button
                      onClick={() => setActiveChart('safety')}
                      className={`btn btn-xs ${activeChart === 'safety' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Safety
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
                  {activeChart === 'overpressure' && distanceAnalysis.length > 0 && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={distanceAnalysis}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="distance" />
                        <YAxis />
                        <Tooltip />
                        <Line type="monotone" dataKey="overpressure" stroke="#FF6B6B" strokeWidth={2} />
                        <Legend />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'overpressure' && distanceAnalysis.length === 0 && (
                    <div className="flex items-center justify-center h-full">
                      <div className="text-center text-base-content/60">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                        <p>Calculate blast radius to view overpressure chart</p>
                      </div>
                    </div>
                  )}
                  
                  {activeChart === 'impulse' && distanceAnalysis.length > 0 && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={distanceAnalysis}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="distance" />
                        <YAxis />
                        <Tooltip />
                        <Line type="monotone" dataKey="impulse" stroke="#4ECDC4" strokeWidth={2} />
                        <Legend />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'impulse' && distanceAnalysis.length === 0 && (
                    <div className="flex items-center justify-center h-full">
                      <div className="text-center text-base-content/60">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                        <p>Calculate blast radius to view impulse chart</p>
                      </div>
                    </div>
                  )}
                  
                  {activeChart === 'safety' && distanceAnalysis.length > 0 && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={distanceAnalysis}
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
                        <Tooltip content={<DistanceTooltip />} />
                        <Area type="monotone" dataKey="overpressure" stackId="1" stroke="#FF6B6B" fill="#FF6B6B" />
                        <Area type="monotone" dataKey="impulse" stackId="1" stroke="#4ECDC4" fill="#4ECDC4" />
                        <Area type="monotone" dataKey="safetyFactor" stackId="1" stroke="#45B7D1" fill="#45B7D1" />
                        <Legend />
                      </AreaChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'safety' && distanceAnalysis.length === 0 && (
                    <div className="flex items-center justify-center h-full">
                      <div className="text-center text-base-content/60">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                        <p>Calculate blast radius to view safety analysis</p>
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
                        <p>Calculate blast radius to view comparison</p>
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
                        distanceAnalysis.map(item => 
                          `Distance: ${item.distance} m, Overpressure: ${item.overpressure.toFixed(2)} kPa, Impulse: ${item.impulse.toFixed(3)} kPa·s, Safety Factor: ${item.safetyFactor.toFixed(2)}`
                        ).join('\n'),
                        'analysis'
                      )}
                      disabled={distanceAnalysis.length === 0}
                      className="btn btn-outline btn-sm"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      Copy Distance Analysis
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Distance Analysis Table */}
      {isCalculated && distanceAnalysis.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Distance Analysis</h3>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Distance (m)</th>
                    <th>Overpressure (kPa)</th>
                    <th>Impulse (kPa·s)</th>
                    <th>Safety Factor</th>
                    <th>Safety Status</th>
                  </tr>
                </thead>
                <tbody>
                  {distanceAnalysis.map((item, index) => (
                    <tr key={index}>
                      <td className="font-mono">{item.distance.toFixed(2)}</td>
                      <td className="font-mono">{item.overpressure.toFixed(2)}</td>
                      <td className="font-mono">{item.impulse.toFixed(3)}</td>
                      <td className="font-mono">{item.safetyFactor.toFixed(2)}</td>
                      <td>
                        <span className={`badge ${item.overpressure < 3.5 ? 'badge-success' : 'badge-error'}`}>
                          {item.overpressure < 3.5 ? 'Safe' : 'Dangerous'}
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