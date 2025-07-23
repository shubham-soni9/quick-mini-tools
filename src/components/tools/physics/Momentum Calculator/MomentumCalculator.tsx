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
  ResponsiveContainer
} from 'recharts';

interface MomentumData {
  mass: number;
  velocity: number;
  momentum: number;
  kineticEnergy: number;
  impulse: number;
  force: number;
  time: number;
}

interface MomentumComparison {
  mass: number;
  momentum: number;
  kineticEnergy: number;
}

export default function MomentumCalculator() {
  const [momentumData, setMomentumData] = useState<MomentumData>({
    mass: 10,
    velocity: 20,
    momentum: 0,
    kineticEnergy: 0,
    impulse: 0,
    force: 0,
    time: 1
  });

  const [comparisonData, setComparisonData] = useState<MomentumComparison[]>([]);
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'momentum' | 'energy' | 'comparison'>('momentum');
  const [copied, setCopied] = useState(false);

  // Calculate linear momentum: p = m × v
  const calculateMomentum = (mass: number, velocity: number): number => {
    const momentum = mass * velocity;
    return Math.round(momentum * 100) / 100;
  };

  // Calculate kinetic energy: KE = ½ × m × v²
  const calculateKineticEnergy = (mass: number, velocity: number): number => {
    const kineticEnergy = 0.5 * mass * Math.pow(velocity, 2);
    return Math.round(kineticEnergy * 100) / 100;
  };

  // Calculate impulse: J = F × t = Δp
  const calculateImpulse = (force: number, time: number): number => {
    const impulse = force * time;
    return Math.round(impulse * 100) / 100;
  };

  // Calculate force from impulse: F = J / t
  const calculateForce = (impulse: number, time: number): number => {
    if (time <= 0) return 0;
    const force = impulse / time;
    return Math.round(force * 100) / 100;
  };

  // Calculate momentum
  const calculateMomentumAnalysis = () => {
    const { mass, velocity, force, time } = momentumData;
    
    if (mass <= 0) {
      return;
    }

    const momentum = calculateMomentum(mass, velocity);
    const kineticEnergy = calculateKineticEnergy(mass, velocity);
    const impulse = calculateImpulse(force, time);
    const calculatedForce = calculateForce(impulse, time);

    setMomentumData(prev => ({
      ...prev,
      momentum: momentum,
      kineticEnergy: kineticEnergy,
      impulse: impulse,
      force: calculatedForce
    }));

    setIsCalculated(true);
  };

  // Generate comparison data for different masses
  const generateComparisonData = (velocity: number): MomentumComparison[] => {
    const data: MomentumComparison[] = [];
    
    for (let mass = 1; mass <= 50; mass += 2) {
      const momentum = calculateMomentum(mass, velocity);
      const kineticEnergy = calculateKineticEnergy(mass, velocity);
      
      data.push({
        mass: mass,
        momentum: momentum,
        kineticEnergy: kineticEnergy
      });
    }
    
    return data;
  };

  // Copy results to clipboard
  const copyToClipboard = () => {
    const content = `Momentum Analysis Results:
Mass: ${momentumData.mass} kg
Velocity: ${momentumData.velocity} m/s
Linear Momentum: ${momentumData.momentum} kg⋅m/s
Kinetic Energy: ${momentumData.kineticEnergy} J
Impulse: ${momentumData.impulse} N⋅s
Force: ${momentumData.force} N
Time: ${momentumData.time} s`;
    
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Clear all
  const clearAll = () => {
    setMomentumData({
      mass: 0,
      velocity: 0,
      momentum: 0,
      kineticEnergy: 0,
      impulse: 0,
      force: 0,
      time: 1
    });
    setComparisonData([]);
    setIsCalculated(false);
  };

  // Update comparison data when velocity changes
  useEffect(() => {
    if (momentumData.velocity > 0) {
      const comparison = generateComparisonData(momentumData.velocity);
      setComparisonData(comparison);
    }
  }, [momentumData.velocity]);

  // Custom tooltip for momentum chart
  const MomentumTooltip = ({ 
    active, 
    payload, 
    label 
  }: {
    active?: boolean;
    payload?: Array<{value: number}>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Mass: {label} kg</p>
          <p className="text-sm">Momentum: {payload[0].value} kg⋅m/s</p>
        </div>
      );
    }
    return null;
  };

  // Custom tooltip for energy chart
  const EnergyTooltip = ({ 
    active, 
    payload, 
    label 
  }: {
    active?: boolean;
    payload?: Array<{value: number}>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Mass: {label} kg</p>
          <p className="text-sm">Kinetic Energy: {payload[0].value} J</p>
        </div>
      );
    }
    return null;
  };

  // Custom tooltip for comparison chart
  const ComparisonTooltip = ({ 
    active, 
    payload, 
    label 
  }: {
    active?: boolean;
    payload?: Array<{value: number}>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Mass: {label} kg</p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-blue-500 mr-1"></span>
            Momentum: {payload[0].value} kg⋅m/s
          </p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-orange-500 mr-1"></span>
            Kinetic Energy: {payload[1].value} J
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
            {/* Mass and Velocity - Side by side on larger screens */}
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
                    value={momentumData.mass}
                    onChange={(e) => setMomentumData({ ...momentumData, mass: Number(e.target.value) })}
                    placeholder="Enter mass"
                    className="input input-bordered w-full"
                    min="0"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Mass of the object in kilograms
                    </span>
                  </div>
                </div>
              </div>

              {/* Velocity */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Velocity (m/s)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={momentumData.velocity}
                    onChange={(e) => setMomentumData({ ...momentumData, velocity: Number(e.target.value) })}
                    placeholder="Enter velocity"
                    className="input input-bordered w-full"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Velocity of the object in m/s
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Force and Time */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Force */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Force (N)</span>
                  </label>
                  <input
                    type="number"
                    value={momentumData.force}
                    onChange={(e) => setMomentumData({ ...momentumData, force: Number(e.target.value) })}
                    placeholder="Enter force"
                    className="input input-bordered w-full"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Applied force in newtons
                    </span>
                  </div>
                </div>
              </div>

              {/* Time */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Time (s)</span>
                  </label>
                  <input
                    type="number"
                    value={momentumData.time}
                    onChange={(e) => setMomentumData({ ...momentumData, time: Number(e.target.value) })}
                    placeholder="Enter time"
                    className="input input-bordered w-full"
                    min="0"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Time duration in seconds
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={copyToClipboard}
                disabled={!isCalculated}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>{copied ? 'Copied!' : 'Copy Results'}</span>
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
                onClick={calculateMomentumAnalysis}
                className="btn btn-primary w-full btn-lg"
                disabled={momentumData.mass <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Calculate Momentum
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter object parameters and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Results Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Momentum Analysis Results</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Linear Momentum:</span>
                    <span className="font-bold text-lg text-primary">{momentumData.momentum} kg⋅m/s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Kinetic Energy:</span>
                    <span className="font-semibold">{momentumData.kineticEnergy} J</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Impulse:</span>
                    <span className="font-semibold text-warning">{momentumData.impulse} N⋅s</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Mass:</span>
                    <span className="font-semibold">{momentumData.mass} kg</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Velocity:</span>
                    <span className="font-semibold">{momentumData.velocity} m/s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Force:</span>
                    <span className="font-semibold">{momentumData.force} N</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Time:</span>
                    <span className="font-semibold">{momentumData.time} s</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Physics Formulas */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Physics Formulas</h3>
                <div className="space-y-3 text-sm">
                  <div className="bg-base-200 p-3 rounded-lg">
                    <p className="font-semibold mb-2">Linear Momentum:</p>
                    <p className="font-mono">p = m × v</p>
                    <p className="text-base-content/60 mt-1">
                      Where m is mass and v is velocity
                    </p>
                  </div>
                  <div className="bg-base-200 p-3 rounded-lg">
                    <p className="font-semibold mb-2">Kinetic Energy:</p>
                    <p className="font-mono">KE = ½ × m × v²</p>
                    <p className="text-base-content/60 mt-1">
                      Energy due to motion
                    </p>
                  </div>
                  <div className="bg-base-200 p-3 rounded-lg">
                    <p className="font-semibold mb-2">Impulse:</p>
                    <p className="font-mono">J = F × t = Δp</p>
                    <p className="text-base-content/60 mt-1">
                      Change in momentum equals impulse
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Charts Section - Only show when calculated */}
      {isCalculated && comparisonData.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <div className="flex justify-between items-center mb-4">
              <h3 className="card-title text-base">Mass Analysis</h3>
              <div className="flex gap-1">
                <button
                  onClick={() => setActiveChart('momentum')}
                  className={`btn btn-xs ${activeChart === 'momentum' ? 'btn-primary' : 'btn-ghost'}`}
                >
                  Momentum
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
              {activeChart === 'momentum' && (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={comparisonData}
                    margin={{
                      top: 10,
                      right: 30,
                      left: 0,
                      bottom: 0,
                    }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="mass" name="Mass (kg)" />
                    <YAxis name="Momentum (kg⋅m/s)" />
                    <Tooltip content={<MomentumTooltip />} />
                    <Line type="monotone" dataKey="momentum" stroke="#8884d8" strokeWidth={2} dot={false} name="Momentum" />
                    <Legend />
                  </LineChart>
                </ResponsiveContainer>
              )}
              
              {activeChart === 'energy' && (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={comparisonData}
                    margin={{
                      top: 10,
                      right: 30,
                      left: 0,
                      bottom: 0,
                    }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="mass" name="Mass (kg)" />
                    <YAxis name="Kinetic Energy (J)" />
                    <Tooltip content={<EnergyTooltip />} />
                    <Line type="monotone" dataKey="kineticEnergy" stroke="#82ca9d" strokeWidth={2} dot={false} name="Kinetic Energy" />
                    <Legend />
                  </LineChart>
                </ResponsiveContainer>
              )}
              
              {activeChart === 'comparison' && (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={comparisonData.slice(0, 20)} // Show first 20 data points for clarity
                    margin={{
                      top: 10,
                      right: 30,
                      left: 0,
                      bottom: 0,
                    }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="mass" name="Mass (kg)" />
                    <YAxis name="Value" />
                    <Tooltip content={<ComparisonTooltip />} />
                    <Legend />
                    <Bar dataKey="momentum" fill="#0088FE" name="Momentum" />
                    <Bar dataKey="kineticEnergy" fill="#FF8042" name="Kinetic Energy" />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Physics Explanation */}
      {isCalculated && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Physics Explanation</h3>
            <div className="space-y-3 text-sm">
              <p className="text-base-content/80">
                <strong>Linear Momentum</strong> is a vector quantity that represents the product of an object's mass and velocity. It is a fundamental concept in physics that describes the motion of objects.
              </p>
              <p className="text-base-content/80">
                <strong>Key Concepts:</strong>
              </p>
              <ul className="list-disc list-inside space-y-1 text-base-content/70">
                <li>Momentum is conserved in isolated systems</li>
                <li>Momentum is directly proportional to both mass and velocity</li>
                <li>Kinetic energy is proportional to mass and the square of velocity</li>
                <li>Impulse equals the change in momentum</li>
                <li>Momentum is a vector quantity (has direction)</li>
                <li>Conservation of momentum is fundamental to collision analysis</li>
              </ul>
              <p className="text-base-content/80">
                <strong>Applications:</strong> Collision analysis, rocket propulsion, sports physics, vehicle safety, and understanding motion in physics.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}