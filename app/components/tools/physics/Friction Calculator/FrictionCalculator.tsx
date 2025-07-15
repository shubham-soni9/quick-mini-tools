"use client";

import { useState } from 'react';
import { Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

interface FrictionInputs {
  mass: number;
  coefficientOfFriction: number;
  appliedForce: number;
  angle: number;
  gravity: number;
}

interface FrictionResults {
  normalForce: number;
  frictionalForce: number;
  netForce: number;
  acceleration: number;
  isMoving: boolean;
  maxStaticFriction: number;
}

type FrictionCalculatorProps = {
  initialCoefficient?: number;
  initialNormalForce?: number;
};

export default function FrictionCalculator({ 
  initialCoefficient = 0.3, 
  initialNormalForce = 10 
}: FrictionCalculatorProps): React.JSX.Element {
  const [inputs, setInputs] = useState<FrictionInputs>({
    mass: 10,
    coefficientOfFriction: initialCoefficient,
    appliedForce: 50,
    angle: 0,
    gravity: 9.81
  });

  const [results, setResults] = useState<FrictionResults | null>(null);
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'forces' | 'comparison'>('forces');
  const [copied, setCopied] = useState<null | 'summary' | 'data'>(null);

  // Calculate friction forces
  const calculateFriction = () => {
    const { mass, coefficientOfFriction, appliedForce, angle, gravity } = inputs;
    
    // Convert angle to radians
    const angleRad = (angle * Math.PI) / 180;
    
    // Calculate components of applied force
    const horizontalForce = appliedForce * Math.cos(angleRad);
    const verticalForce = appliedForce * Math.sin(angleRad);
    
    // Calculate normal force (weight - vertical component of applied force)
    const weight = mass * gravity;
    const normalForce = Math.max(0, weight - verticalForce);
    
    // Calculate frictional forces
    const staticFriction = coefficientOfFriction * normalForce;
    const kineticFriction = 0.8 * staticFriction; // Kinetic friction is typically 80% of static
    
    // Determine if object is moving
    const isMoving = horizontalForce > staticFriction;
    const frictionalForce = isMoving ? kineticFriction : horizontalForce;
    
    // Calculate net force and acceleration
    const netForce = horizontalForce - frictionalForce;
    const acceleration = netForce / mass;
    
    setResults({
      normalForce: parseFloat(normalForce.toFixed(2)),
      frictionalForce: parseFloat(frictionalForce.toFixed(2)),
      netForce: parseFloat(netForce.toFixed(2)),
      acceleration: parseFloat(acceleration.toFixed(2)),
      isMoving,
      maxStaticFriction: parseFloat(staticFriction.toFixed(2))
    });
    setIsCalculated(true);
  };

  const clearAll = () => {
    setInputs({
      mass: 10,
      coefficientOfFriction: initialCoefficient,
      appliedForce: 50,
      angle: 0,
      gravity: 9.81
    });
    setResults(null);
    setIsCalculated(false);
  };

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'data') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Data for charts
  const forcesData = results ? [
    { name: 'Applied Force', value: parseFloat(inputs.appliedForce.toFixed(2)), color: '#3B82F6' },
    { name: 'Frictional Force', value: results.frictionalForce, color: '#EF4444' },
    { name: 'Net Force', value: results.netForce, color: '#10B981' }
  ] : [];

  const comparisonData = results ? [
    { name: 'Static Friction', value: results.maxStaticFriction, color: '#F59E0B' },
    { name: 'Kinetic Friction', value: parseFloat((results.maxStaticFriction * 0.8).toFixed(2)), color: '#8B5CF6' }
  ] : [];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-3 shadow-lg rounded-md bg-base-100 border border-base-300">
          <p className="font-semibold">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} style={{ color: entry.color }}>
              {`${entry.name}: ${entry.value.toFixed(2)} N`}
            </p>
          ))}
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
            <h2 className="card-title text-xl">Friction Parameters</h2>
            <p className="text-sm text-base-content/70 -mt-2 mb-4">Calculate frictional forces and motion.</p>

            {/* Mass */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Mass</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <div className="join w-full">
                <input
                  type="number"
                  value={inputs.mass}
                  onChange={(e) => setInputs({ ...inputs, mass: Number(e.target.value) })}
                  placeholder="Enter mass"
                  className="input input-bordered join-item w-full"
                  min="0.1"
                  step="0.01"
                />
                <span className="btn join-item pointer-events-none">kg</span>
              </div>
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Mass of the object in kilograms
                </span>
              </div>
            </div>

            {/* Coefficient of Friction */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Coefficient of Friction</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={inputs.coefficientOfFriction}
                onChange={(e) => setInputs({ ...inputs, coefficientOfFriction: Number(e.target.value) })}
                placeholder="Enter coefficient"
                className="input input-bordered w-full"
                min="0"
                max="2"
                step="0.01"
              />
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Ice: ~0.03, Wood: ~0.3, Rubber: ~0.8
                </span>
              </div>
            </div>

            {/* Applied Force */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Applied Force</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <div className="join w-full">
                <input
                  type="number"
                  value={inputs.appliedForce}
                  onChange={(e) => setInputs({ ...inputs, appliedForce: Number(e.target.value) })}
                  placeholder="Enter force"
                  className="input input-bordered join-item w-full"
                  min="0"
                  step="0.01"
                />
                <span className="btn join-item pointer-events-none">N</span>
              </div>
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Force applied to the object
                </span>
              </div>
            </div>

            {/* Angle */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Angle</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <div className="join w-full">
                <input
                  type="number"
                  value={inputs.angle}
                  onChange={(e) => setInputs({ ...inputs, angle: Number(e.target.value) })}
                  placeholder="Enter angle"
                  className="input input-bordered join-item w-full"
                  min="0"
                  max="90"
                  step="0.1"
                />
                <span className="btn join-item pointer-events-none">°</span>
              </div>
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  0° = horizontal, 90° = vertical
                </span>
              </div>
            </div>

            {/* Gravity */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Gravitational Acceleration</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <div className="join w-full">
                <input
                  type="number"
                  value={inputs.gravity}
                  onChange={(e) => setInputs({ ...inputs, gravity: Number(e.target.value) })}
                  placeholder="Enter gravity"
                  className="input input-bordered join-item w-full"
                  min="0"
                  step="0.01"
                />
                <span className="btn join-item pointer-events-none">m/s²</span>
              </div>
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Gravitational acceleration
                </span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Mass: ${inputs.mass.toFixed(2)}kg\nCoefficient: ${inputs.coefficientOfFriction.toFixed(2)}\nApplied Force: ${inputs.appliedForce.toFixed(2)}N\nAngle: ${inputs.angle.toFixed(2)}°\nGravity: ${inputs.gravity.toFixed(2)}m/s²\nNormal Force: ${results?.normalForce.toFixed(2)}N\nFrictional Force: ${results?.frictionalForce.toFixed(2)}N\nNet Force: ${results?.netForce.toFixed(2)}N\nAcceleration: ${results?.acceleration.toFixed(2)}m/s²`,
                  'summary'
                )}
                disabled={!isCalculated}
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
          </div>
        </div>

        {/* Results Section - Right Side */}
        <div className="space-y-3">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button
                onClick={calculateFriction}
                className="btn btn-primary w-full btn-lg"
                disabled={inputs.mass <= 0 || inputs.coefficientOfFriction < 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Calculate Friction
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter parameters and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Results */}
          {!isCalculated ? (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body items-center text-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-base-content/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                <h2 className="card-title text-xl mt-4">Results will be shown here</h2>
                <p className="text-base-content/60">Enter your parameters and click "Calculate".</p>
              </div>
            </div>
          ) : (
            <>
              {/* Summary Results */}
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Friction Analysis</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Normal Force:</span>
                      <span className="font-bold text-lg text-primary">{results?.normalForce.toFixed(2)} N</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Frictional Force:</span>
                      <span className="font-semibold text-secondary">{results?.frictionalForce.toFixed(2)} N</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Net Force:</span>
                      <span className="font-semibold">{results?.netForce.toFixed(2)} N</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Acceleration:</span>
                      <span className="font-semibold">{results?.acceleration.toFixed(2)} m/s²</span>
                    </div>
                    <div className="divider"></div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Status:</span>
                      <span className={`font-semibold ${results?.isMoving ? 'text-success' : 'text-warning'}`}>
                        {results?.isMoving ? 'Moving' : 'At Rest'}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Max Static Friction:</span>
                      <span className="font-semibold">{results?.maxStaticFriction.toFixed(2)} N</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Charts */}
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="card-title text-base">Force Analysis</h3>
                    <div className="flex gap-1">
                      <button
                        onClick={() => setActiveChart('forces')}
                        className={`btn btn-xs ${activeChart === 'forces' ? 'btn-primary' : 'btn-ghost'}`}
                      >
                        Forces
                      </button>
                      <button
                        onClick={() => setActiveChart('comparison')}
                        className={`btn btn-xs ${activeChart === 'comparison' ? 'btn-primary' : 'btn-ghost'}`}
                      >
                        Friction Types
                      </button>
                    </div>
                  </div>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      {activeChart === 'forces' ? (
                        <BarChart data={forcesData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" />
                          <YAxis 
                            unit=" N" 
                            tickFormatter={(value) => Number(value).toFixed(2)}
                          />
                          <Tooltip content={<CustomTooltip />} />
                          <Bar dataKey="value" fill="#8884d8">
                            {forcesData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Bar>
                        </BarChart>
                      ) : (
                        <PieChart>
                          <Pie
                            data={comparisonData}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                            label={({ name, value }) => `${name}: ${value.toFixed(2)} N`}
                          >
                            {comparisonData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip formatter={(value) => [`${Number(value).toFixed(2)} N`, '']} />
                          <Legend />
                        </PieChart>
                      )}
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              {isCalculated && (
                <div className="card bg-base-100 shadow-xs">
                  <div className="card-body">
                    <h3 className="card-title text-base">Quick Actions</h3>
                    <div className="space-y-2">
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={() => copyToClipboard(
                            forcesData.map(row => 
                              `${row.name}: ${row.value.toFixed(2)}N`
                            ).join('\n'),
                            'data'
                          )}
                          disabled={forcesData.length === 0}
                          className="btn btn-outline btn-sm"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                          Copy Data
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About Friction</h3>
          <div className="space-y-3 text-sm">
            <div className="alert alert-info">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              <div>
                <h4 className="font-bold">Static vs Kinetic Friction</h4>
                <div className="text-xs">Static friction prevents motion, while kinetic friction opposes motion. Kinetic friction is typically 80% of static friction.</div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-base-200 p-3 rounded-lg">
                <h4 className="font-semibold text-primary">Key Formulas</h4>
                <ul className="text-xs space-y-1 mt-2">
                  <li>• Normal Force = mg - F_vertical</li>
                  <li>• Static Friction = μ_s × N</li>
                  <li>• Kinetic Friction = μ_k × N</li>
                  <li>• Net Force = F_applied - F_friction</li>
                </ul>
              </div>
              <div className="bg-base-200 p-3 rounded-lg">
                <h4 className="font-semibold text-secondary">Common Coefficients</h4>
                <ul className="text-xs space-y-1 mt-2">
                  <li>• Ice on Ice: 0.03</li>
                  <li>• Wood on Wood: 0.3</li>
                  <li>• Rubber on Concrete: 0.8</li>
                  <li>• Steel on Steel: 0.6</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}