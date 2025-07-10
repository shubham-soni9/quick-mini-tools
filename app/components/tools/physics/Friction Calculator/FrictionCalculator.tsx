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
  Cell
} from 'recharts';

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

export default function FrictionCalculator() {
  const [inputs, setInputs] = useState<FrictionInputs>({
    mass: 10,
    coefficientOfFriction: 0.3,
    appliedForce: 50,
    angle: 0,
    gravity: 9.81
  });

  const [results, setResults] = useState<FrictionResults | null>(null);
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'forces' | 'comparison'>('forces');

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
      normalForce,
      frictionalForce,
      netForce,
      acceleration,
      isMoving,
      maxStaticFriction: staticFriction
    });
    setIsCalculated(true);
  };

  const clearAll = () => {
    setInputs({
      mass: 10,
      coefficientOfFriction: 0.3,
      appliedForce: 50,
      angle: 0,
      gravity: 9.81
    });
    setResults(null);
    setIsCalculated(false);
  };

  // Data for charts
  const forcesData = results ? [
    { name: 'Applied Force', value: inputs.appliedForce, color: '#3B82F6' },
    { name: 'Frictional Force', value: results.frictionalForce, color: '#EF4444' },
    { name: 'Net Force', value: results.netForce, color: '#10B981' }
  ] : [];

  const comparisonData = results ? [
    { name: 'Static Friction', value: results.maxStaticFriction, color: '#F59E0B' },
    { name: 'Kinetic Friction', value: results.maxStaticFriction * 0.8, color: '#8B5CF6' }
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
    <div className="container mx-auto p-2 sm:p-4">
      <div className="flex flex-col lg:flex-row gap-4">
        
        {/* Left Column - Inputs */}
        <div className="card bg-base-100 shadow-xl w-full lg:w-1/3 h-fit">
          <div className="card-body">
            <h2 className="card-title text-2xl">Friction Parameters</h2>
            <p className="text-sm text-base-content/70 -mt-2 mb-4">Calculate frictional forces and motion.</p>

            {/* Mass */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Mass (kg)</span>
              </label>
              <input
                type="number"
                value={inputs.mass}
                onChange={(e) => setInputs({ ...inputs, mass: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0.1"
                step="0.1"
              />
            </div>

            {/* Coefficient of Friction */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Coefficient of Friction</span>
              </label>
              <input
                type="number"
                value={inputs.coefficientOfFriction}
                onChange={(e) => setInputs({ ...inputs, coefficientOfFriction: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                max="2"
                step="0.01"
              />
              <div className="label">
                <span className="label-text-alt text-base-content/60">
                  Ice: ~0.03, Wood: ~0.3, Rubber: ~0.8
                </span>
              </div>
            </div>

            {/* Applied Force */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Applied Force (N)</span>
              </label>
              <input
                type="number"
                value={inputs.appliedForce}
                onChange={(e) => setInputs({ ...inputs, appliedForce: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                step="1"
              />
            </div>

            {/* Angle */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Angle (degrees)</span>
              </label>
              <input
                type="number"
                value={inputs.angle}
                onChange={(e) => setInputs({ ...inputs, angle: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                max="90"
                step="1"
              />
              <div className="label">
                <span className="label-text-alt text-base-content/60">0° = horizontal, 90° = vertical</span>
              </div>
            </div>

            {/* Gravity */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Gravitational Acceleration (m/s²)</span>
              </label>
              <input
                type="number"
                value={inputs.gravity}
                onChange={(e) => setInputs({ ...inputs, gravity: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                step="0.1"
              />
            </div>

            {/* Action Buttons */}
            <div className="card-actions justify-between items-center mt-6">
              <button onClick={clearAll} className="btn btn-ghost">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                Clear
              </button>
              <button
                onClick={calculateFriction}
                className="btn btn-primary btn-lg"
                disabled={inputs.mass <= 0 || inputs.coefficientOfFriction < 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Calculate
              </button>
            </div>
          </div>
        </div>

        {/* Right Column - Results */}
        <div className="flex-1 space-y-4">
          {!isCalculated ? (
            <div className="card bg-base-100 shadow-xl h-full">
              <div className="card-body items-center justify-center text-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-base-content/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                <h2 className="card-title text-xl mt-4">Results will be shown here</h2>
                <p className="text-base-content/60">Enter your parameters and click "Calculate".</p>
              </div>
            </div>
          ) : (
            <>
              {/* Summary Results */}
              <div className="card bg-base-100 shadow-xl">
                <div className="card-body">
                  <h3 className="card-title">Friction Analysis</h3>
                  <div className="stats stats-vertical lg:stats-horizontal shadow-inner bg-base-200">
                    <div className="stat">
                      <div className="stat-title">Normal Force</div>
                      <div className="stat-value text-primary">{results?.normalForce.toFixed(2)} N</div>
                      <div className="stat-desc">Perpendicular to surface</div>
                    </div>
                    <div className="stat">
                      <div className="stat-title">Frictional Force</div>
                      <div className="stat-value text-secondary">{results?.frictionalForce.toFixed(2)} N</div>
                      <div className="stat-desc">{results?.isMoving ? 'Kinetic' : 'Static'} friction</div>
                    </div>
                    <div className="stat">
                      <div className="stat-title">Net Force</div>
                      <div className="stat-value">{results?.netForce.toFixed(2)} N</div>
                      <div className="stat-desc">Resultant force</div>
                    </div>
                    <div className="stat">
                      <div className="stat-title">Acceleration</div>
                      <div className="stat-value">{results?.acceleration.toFixed(2)} m/s²</div>
                      <div className="stat-desc">{results?.isMoving ? 'Moving' : 'At rest'}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Charts */}
              <div className="card bg-base-100 shadow-xl">
                <div className="card-body">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="card-title">Force Analysis</h3>
                    <div className="tabs tabs-boxed">
                      <a className={`tab ${activeChart === 'forces' ? 'tab-active' : ''}`} onClick={() => setActiveChart('forces')}>Forces</a>
                      <a className={`tab ${activeChart === 'comparison' ? 'tab-active' : ''}`} onClick={() => setActiveChart('comparison')}>Friction Types</a>
                    </div>
                  </div>
                  <div className="h-64 sm:h-80 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      {activeChart === 'forces' ? (
                        <BarChart data={forcesData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" />
                          <YAxis unit=" N" />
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
                            label={({ name, value }) => `${name}: ${value.toFixed(1)} N`}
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

              {/* Quick About Section */}
              <div className="card bg-base-100 shadow-xl">
                <div className="card-body">
                  <h3 className="card-title">About Friction</h3>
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
            </>
          )}
        </div>
      </div>
    </div>
  );
}