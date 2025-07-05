"use client";

import { useState, useEffect } from 'react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

interface ForceCalculation {
  mass: number;
  acceleration: number;
  force: number;
  weight: number;
  gravity: number;
  unit: 'N' | 'kN' | 'lbf' | 'kgf';
  massUnit: 'kg' | 'g' | 'lb' | 'slug';
  accelerationUnit: 'm/s²' | 'ft/s²' | 'cm/s²';
}

interface ForceComparison {
  type: string;
  force: number;
  description: string;
}

export default function ForceCalculator() {
  const [forceCalc, setForceCalc] = useState<ForceCalculation>({
    mass: 10,
    acceleration: 9.81,
    force: 0,
    weight: 0,
    gravity: 9.81,
    unit: 'N',
    massUnit: 'kg',
    accelerationUnit: 'm/s²'
  });

  const [copied, setCopied] = useState<null | 'summary' | 'comparison'>(null);
  const [activeChart, setActiveChart] = useState<'force' | 'comparison' | 'units' | 'gravity'>('force');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);
  const [forceComparisons, setForceComparisons] = useState<ForceComparison[]>([]);

  // Conversion factors
  const unitConversions = {
    N: 1,
    kN: 1000,
    lbf: 4.44822,
    kgf: 9.80665
  };

  const massConversions = {
    kg: 1,
    g: 0.001,
    lb: 0.453592,
    slug: 14.5939
  };

  const accelerationConversions = {
    'm/s²': 1,
    'ft/s²': 0.3048,
    'cm/s²': 0.01
  };

  // Calculate force using F = ma
  const calculateForce = (mass: number, acceleration: number): number => {
    return mass * acceleration;
  };

  // Convert units
  const convertForce = (force: number, fromUnit: string, toUnit: string): number => {
    const baseForce = force / unitConversions[fromUnit as keyof typeof unitConversions];
    return baseForce * unitConversions[toUnit as keyof typeof unitConversions];
  };

  const convertMass = (mass: number, fromUnit: string, toUnit: string): number => {
    const baseMass = mass / massConversions[fromUnit as keyof typeof massConversions];
    return baseMass * massConversions[toUnit as keyof typeof massConversions];
  };

  const convertAcceleration = (acceleration: number, fromUnit: string, toUnit: string): number => {
    const baseAcceleration = acceleration / accelerationConversions[fromUnit as keyof typeof accelerationConversions];
    return baseAcceleration * accelerationConversions[toUnit as keyof typeof accelerationConversions];
  };

  // Process force calculation
  const calculateForceResult = () => {
    const massInKg = convertMass(forceCalc.mass, forceCalc.massUnit, 'kg');
    const accelerationInMs2 = convertAcceleration(forceCalc.acceleration, forceCalc.accelerationUnit, 'm/s²');
    
    const forceInN = calculateForce(massInKg, accelerationInMs2);
    const weightInN = calculateForce(massInKg, forceCalc.gravity);
    
    const forceInUnit = convertForce(forceInN, 'N', forceCalc.unit);
    const weightInUnit = convertForce(weightInN, 'N', forceCalc.unit);

    setForceCalc(prev => ({
      ...prev,
      force: Math.round(forceInUnit * 1000) / 1000,
      weight: Math.round(weightInUnit * 1000) / 1000
    }));

    // Generate force comparisons
    const comparisons: ForceComparison[] = [
      {
        type: 'Gravity on Earth',
        force: convertForce(calculateForce(massInKg, 9.81), 'N', forceCalc.unit),
        description: 'Force due to Earth\'s gravity'
      },
      {
        type: 'Gravity on Moon',
        force: convertForce(calculateForce(massInKg, 1.62), 'N', forceCalc.unit),
        description: 'Force due to Moon\'s gravity'
      },
      {
        type: 'Gravity on Mars',
        force: convertForce(calculateForce(massInKg, 3.71), 'N', forceCalc.unit),
        description: 'Force due to Mars\' gravity'
      },
      {
        type: 'Car Acceleration',
        force: convertForce(calculateForce(massInKg, 3), 'N', forceCalc.unit),
        description: 'Force during moderate car acceleration'
      },
      {
        type: 'Free Fall',
        force: convertForce(calculateForce(massInKg, 9.81), 'N', forceCalc.unit),
        description: 'Force during free fall on Earth'
      },
      {
        type: 'Space Station',
        force: convertForce(calculateForce(massInKg, 0), 'N', forceCalc.unit),
        description: 'Force in microgravity environment'
      }
    ];

    setForceComparisons(comparisons);
    setIsCalculated(true);
  };

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'comparison') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Clear all
  const clearAll = () => {
    setForceCalc({
      mass: 0,
      acceleration: 9.81,
      force: 0,
      weight: 0,
      gravity: 9.81,
      unit: 'N',
      massUnit: 'kg',
      accelerationUnit: 'm/s²'
    });
    setForceComparisons([]);
    setIsCalculated(false);
  };

  // Prepare data for charts
  const forceData = [
    { name: 'Applied Force', value: forceCalc.force },
    { name: 'Weight Force', value: forceCalc.weight }
  ];

  const comparisonData = forceComparisons.map(comp => ({
    name: comp.type,
    force: Math.round(comp.force * 1000) / 1000
  }));

  const unitComparisonData = [
    { unit: 'N', value: convertForce(forceCalc.force, forceCalc.unit, 'N') },
    { unit: 'kN', value: convertForce(forceCalc.force, forceCalc.unit, 'kN') },
    { unit: 'lbf', value: convertForce(forceCalc.force, forceCalc.unit, 'lbf') },
    { unit: 'kgf', value: convertForce(forceCalc.force, forceCalc.unit, 'kgf') }
  ];

  const gravityData = [
    { planet: 'Earth', gravity: 9.81, force: convertForce(calculateForce(convertMass(forceCalc.mass, forceCalc.massUnit, 'kg'), 9.81), 'N', forceCalc.unit) },
    { planet: 'Moon', gravity: 1.62, force: convertForce(calculateForce(convertMass(forceCalc.mass, forceCalc.massUnit, 'kg'), 1.62), 'N', forceCalc.unit) },
    { planet: 'Mars', gravity: 3.71, force: convertForce(calculateForce(convertMass(forceCalc.mass, forceCalc.massUnit, 'kg'), 3.71), 'N', forceCalc.unit) },
    { planet: 'Jupiter', gravity: 24.79, force: convertForce(calculateForce(convertMass(forceCalc.mass, forceCalc.massUnit, 'kg'), 24.79), 'N', forceCalc.unit) },
    { planet: 'Venus', gravity: 8.87, force: convertForce(calculateForce(convertMass(forceCalc.mass, forceCalc.massUnit, 'kg'), 8.87), 'N', forceCalc.unit) }
  ];

  const COLORS = ['#0088FE', '#FF8042', '#FFBB28', '#00C49F', '#FF6B6B'];

  // Custom tooltips
  const ForceTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">
            Force: <span className="font-medium">{payload[0].value} {forceCalc.unit}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const ComparisonTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">
            Force: <span className="font-medium">{payload[0].value} {forceCalc.unit}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const GravityTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">
            Gravity: <span className="font-medium">{payload[0].payload.gravity} m/s²</span>
          </p>
          <p className="text-sm">
            Force: <span className="font-medium">{payload[0].value} {forceCalc.unit}</span>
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
            {/* Mass and Acceleration - Side by side on larger screens */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Mass - Takes more space on large screens */}
              <div className="w-full lg:w-3/4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Mass</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={forceCalc.mass}
                      onChange={(e) => setForceCalc({ ...forceCalc, mass: Number(e.target.value) })}
                      placeholder="Enter mass"
                      className="input input-bordered flex-1"
                      min="0"
                      step="0.1"
                    />
                    <select
                      value={forceCalc.massUnit}
                      onChange={(e) => setForceCalc({ ...forceCalc, massUnit: e.target.value as 'kg' | 'g' | 'lb' | 'slug' })}
                      className="select select-bordered"
                    >
                      <option value="kg">kg</option>
                      <option value="g">g</option>
                      <option value="lb">lb</option>
                      <option value="slug">slug</option>
                    </select>
                  </div>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Enter the mass of the object
                    </span>
                  </div>
                </div>
              </div>

              {/* Acceleration - Takes less space on large screens */}
              <div className="w-full lg:w-1/4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Acceleration</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={forceCalc.acceleration}
                      onChange={(e) => setForceCalc({ ...forceCalc, acceleration: Number(e.target.value) })}
                      placeholder="Enter acceleration"
                      className="input input-bordered flex-1"
                      step="0.01"
                    />
                    <select
                      value={forceCalc.accelerationUnit}
                      onChange={(e) => setForceCalc({ ...forceCalc, accelerationUnit: e.target.value as 'm/s²' | 'ft/s²' | 'cm/s²' })}
                      className="select select-bordered text-xs"
                    >
                      <option value="m/s²">m/s²</option>
                      <option value="ft/s²">ft/s²</option>
                      <option value="cm/s²">cm/s²</option>
                    </select>
                  </div>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Acceleration applied to the object
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Force Unit */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content mr-3">Force Unit</span>
              </label>
              <select
                value={forceCalc.unit}
                onChange={(e) => setForceCalc({ ...forceCalc, unit: e.target.value as 'N' | 'kN' | 'lbf' | 'kgf' })}
                className="select select-bordered"
              >
                <option value="N">Newton (N)</option>
                <option value="kN">Kilonewton (kN)</option>
                <option value="lbf">Pound-force (lbf)</option>
                <option value="kgf">Kilogram-force (kgf)</option>
              </select>
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Unit for displaying force results
                </span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Mass: ${forceCalc.mass} ${forceCalc.massUnit}\nAcceleration: ${forceCalc.acceleration} ${forceCalc.accelerationUnit}\nForce: ${forceCalc.force} ${forceCalc.unit}\nWeight: ${forceCalc.weight} ${forceCalc.unit}`,
                  'summary'
                )}
                disabled={forceCalc.force === 0}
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
                {/* Gravity */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content mr-3">Gravity (m/s²)</span>
                  </label>
                  <input
                    type="number"
                    value={forceCalc.gravity}
                    onChange={(e) => setForceCalc({ ...forceCalc, gravity: Number(e.target.value) })}
                    placeholder="Enter gravity"
                    className="input input-bordered"
                    min="0"
                    step="0.01"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Gravitational acceleration for weight calculation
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
                onClick={calculateForceResult}
                className="btn btn-primary w-full btn-lg"
                disabled={forceCalc.mass <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Force
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter mass and acceleration to calculate force
                </p>
              )}
            </div>
          </div>

          {/* Force Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Force Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Applied Force:</span>
                    <span className="font-bold text-lg text-primary">{forceCalc.force} {forceCalc.unit}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Weight Force:</span>
                    <span className="font-semibold">{forceCalc.weight} {forceCalc.unit}</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Mass:</span>
                    <span className="font-semibold">
                      {forceCalc.mass} {forceCalc.massUnit}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Acceleration:</span>
                    <span className="font-semibold">
                      {forceCalc.acceleration} {forceCalc.accelerationUnit}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Formula Used:</span>
                    <span className="font-mono text-sm">F = ma</span>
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
                    <button
                      onClick={() => setActiveChart('units')}
                      className={`btn btn-xs ${activeChart === 'units' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Units
                    </button>
                    <button
                      onClick={() => setActiveChart('gravity')}
                      className={`btn btn-xs ${activeChart === 'gravity' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Gravity
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {activeChart === 'force' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={forceData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                        >
                          {forceData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip 
                          formatter={(value) => [`${Number(value).toFixed(3)} ${forceCalc.unit}`, '']}
                        />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'comparison' && (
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
                        <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                        <YAxis 
                          tickFormatter={(value) => `${value} ${forceCalc.unit}`}
                        />
                        <Tooltip content={<ComparisonTooltip />} />
                        <Bar dataKey="force" fill="#0088FE" />
                        <Legend />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'units' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={unitComparisonData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="unit" />
                        <YAxis />
                        <Tooltip 
                          formatter={(value) => [Number(value).toFixed(3), 'Force']}
                        />
                        <Bar dataKey="value" fill="#00C49F" />
                        <Legend />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'gravity' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={gravityData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="planet" />
                        <YAxis 
                          tickFormatter={(value) => `${value} ${forceCalc.unit}`}
                        />
                        <Tooltip content={<GravityTooltip />} />
                        <Bar dataKey="force" fill="#FF6B6B" />
                        <Legend />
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
                        forceComparisons.map(comp => 
                          `${comp.type}: ${comp.force.toFixed(3)} ${forceCalc.unit} - ${comp.description}`
                        ).join('\n'),
                        'comparison'
                      )}
                      disabled={forceComparisons.length === 0}
                      className="btn btn-outline btn-sm"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      Copy Comparisons
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Force Comparisons */}
      {isCalculated && forceComparisons.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Force Comparisons</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {forceComparisons.map((comparison, index) => (
                <div key={index} className="card bg-base-200">
                  <div className="card-body p-4">
                    <h4 className="card-title text-sm">{comparison.type}</h4>
                    <p className="text-2xl font-bold text-primary">
                      {comparison.force.toFixed(3)} {forceCalc.unit}
                    </p>
                    <p className="text-xs text-base-content/70">
                      {comparison.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
