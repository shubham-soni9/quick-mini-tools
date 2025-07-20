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
  Cell
} from 'recharts';

interface MuzzleVelocityData {
  method: 'energy' | 'momentum' | 'ballistic';
  bulletMass: number;
  powderCharge: number;
  barrelLength: number;
  muzzleVelocity: number;
  kineticEnergy: number;
  momentum: number;
  pressure: number;
  efficiency: number;
}

interface ComparisonData {
  method: string;
  velocity: number;
  energy: number;
  color: string;
}

export default function MuzzleVelocityCalculator() {
  const [muzzleData, setMuzzleData] = useState<MuzzleVelocityData>({
    method: 'energy',
    bulletMass: 10,
    powderCharge: 25,
    barrelLength: 0.5,
    muzzleVelocity: 0,
    kineticEnergy: 0,
    momentum: 0,
    pressure: 0,
    efficiency: 0
  });

  const [comparisonData, setComparisonData] = useState<ComparisonData[]>([]);
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'comparison' | 'efficiency' | 'pressure'>('comparison');
  const [copied, setCopied] = useState(false);

  // Method 1: Energy-based calculation (simplified)
  // Assumes 30% of powder energy goes to bullet kinetic energy
  const calculateEnergyMethod = (bulletMass: number, powderCharge: number): number => {
    const powderEnergy = powderCharge * 4000000; // Approximate energy density of gunpowder (J/kg)
    const bulletEnergy = powderEnergy * 0.3; // 30% efficiency
    const velocity = Math.sqrt((2 * bulletEnergy) / bulletMass);
    return Math.round(velocity * 100) / 100;
  };

  // Method 2: Momentum-based calculation
  // Uses impulse-momentum relationship
  const calculateMomentumMethod = (bulletMass: number, powderCharge: number, barrelLength: number): number => {
    const pressure = powderCharge * 1000000; // Approximate pressure (Pa)
    const force = pressure * 0.0001; // Force on bullet (simplified)
    const time = barrelLength / 300; // Approximate time in barrel
    const impulse = force * time;
    const velocity = impulse / bulletMass;
    return Math.round(velocity * 100) / 100;
  };

  // Method 3: Ballistic coefficient method
  // Uses ballistic coefficient and drag considerations
  const calculateBallisticMethod = (bulletMass: number, powderCharge: number, barrelLength: number): number => {
    const powderEnergy = powderCharge * 4000000;
    const efficiency = 0.25 + (barrelLength * 0.1); // Efficiency increases with barrel length
    const bulletEnergy = powderEnergy * efficiency;
    const velocity = Math.sqrt((2 * bulletEnergy) / bulletMass);
    return Math.round(velocity * 100) / 100;
  };

  // Calculate kinetic energy
  const calculateKineticEnergy = (mass: number, velocity: number): number => {
    const energy = 0.5 * mass * Math.pow(velocity, 2);
    return Math.round(energy * 100) / 100;
  };

  // Calculate momentum
  const calculateMomentum = (mass: number, velocity: number): number => {
    const momentum = mass * velocity;
    return Math.round(momentum * 100) / 100;
  };

  // Calculate pressure
  const calculatePressure = (powderCharge: number, barrelLength: number): number => {
    const pressure = powderCharge * 1000000 / barrelLength;
    return Math.round(pressure * 100) / 100;
  };

  // Calculate efficiency
  const calculateEfficiency = (bulletEnergy: number, powderCharge: number): number => {
    const powderEnergy = powderCharge * 4000000;
    const efficiency = (bulletEnergy / powderEnergy) * 100;
    return Math.round(efficiency * 100) / 100;
  };

  // Calculate muzzle velocity
  const calculateMuzzleVelocity = () => {
    const { method, bulletMass, powderCharge, barrelLength } = muzzleData;
    
    if (bulletMass <= 0 || powderCharge <= 0 || barrelLength <= 0) {
      return;
    }

    let velocity: number;
    
    switch (method) {
      case 'energy':
        velocity = calculateEnergyMethod(bulletMass, powderCharge);
        break;
      case 'momentum':
        velocity = calculateMomentumMethod(bulletMass, powderCharge, barrelLength);
        break;
      case 'ballistic':
        velocity = calculateBallisticMethod(bulletMass, powderCharge, barrelLength);
        break;
      default:
        velocity = 0;
    }

    const kineticEnergy = calculateKineticEnergy(bulletMass, velocity);
    const momentum = calculateMomentum(bulletMass, velocity);
    const pressure = calculatePressure(powderCharge, barrelLength);
    const efficiency = calculateEfficiency(kineticEnergy, powderCharge);

    setMuzzleData(prev => ({
      ...prev,
      muzzleVelocity: velocity,
      kineticEnergy: kineticEnergy,
      momentum: momentum,
      pressure: pressure,
      efficiency: efficiency
    }));

    setIsCalculated(true);
  };

  // Generate comparison data for all methods
  const generateComparisonData = (bulletMass: number, powderCharge: number, barrelLength: number): ComparisonData[] => {
    const energyVelocity = calculateEnergyMethod(bulletMass, powderCharge);
    const momentumVelocity = calculateMomentumMethod(bulletMass, powderCharge, barrelLength);
    const ballisticVelocity = calculateBallisticMethod(bulletMass, powderCharge, barrelLength);

    return [
      {
        method: 'Energy Method',
        velocity: energyVelocity,
        energy: calculateKineticEnergy(bulletMass, energyVelocity),
        color: '#0088FE'
      },
      {
        method: 'Momentum Method',
        velocity: momentumVelocity,
        energy: calculateKineticEnergy(bulletMass, momentumVelocity),
        color: '#FF8042'
      },
      {
        method: 'Ballistic Method',
        velocity: ballisticVelocity,
        energy: calculateKineticEnergy(bulletMass, ballisticVelocity),
        color: '#FFBB28'
      }
    ];
  };

  // Copy results to clipboard
  const copyToClipboard = () => {
    const content = `Muzzle Velocity Analysis Results:
Method: ${muzzleData.method.charAt(0).toUpperCase() + muzzleData.method.slice(1)} Method
Bullet Mass: ${muzzleData.bulletMass} g
Powder Charge: ${muzzleData.powderCharge} g
Barrel Length: ${muzzleData.barrelLength} m
Muzzle Velocity: ${muzzleData.muzzleVelocity} m/s
Kinetic Energy: ${muzzleData.kineticEnergy} J
Momentum: ${muzzleData.momentum} kg⋅m/s
Pressure: ${muzzleData.pressure} Pa
Efficiency: ${muzzleData.efficiency}%`;
    
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Clear all
  const clearAll = () => {
    setMuzzleData({
      method: 'energy',
      bulletMass: 0,
      powderCharge: 0,
      barrelLength: 0,
      muzzleVelocity: 0,
      kineticEnergy: 0,
      momentum: 0,
      pressure: 0,
      efficiency: 0
    });
    setComparisonData([]);
    setIsCalculated(false);
  };

  // Update comparison data when inputs change
  useEffect(() => {
    if (muzzleData.bulletMass > 0 && muzzleData.powderCharge > 0 && muzzleData.barrelLength > 0) {
      const comparison = generateComparisonData(muzzleData.bulletMass, muzzleData.powderCharge, muzzleData.barrelLength);
      setComparisonData(comparison);
    }
  }, [muzzleData.bulletMass, muzzleData.powderCharge, muzzleData.barrelLength]);

  // Custom tooltip for comparison chart
  const ComparisonTooltip = ({ 
    active, 
    payload 
  }: {
    active?: boolean;
    payload?: Array<{value: number; name: string}>;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{payload[0].name}</p>
          <p className="text-sm">Velocity: {payload[0].value} m/s</p>
          <p className="text-sm">Energy: {payload[1].value} J</p>
        </div>
      );
    }
    return null;
  };

  // Custom tooltip for efficiency chart
  const EfficiencyTooltip = ({ 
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
          <p className="font-semibold">Method: {label}</p>
          <p className="text-sm">Efficiency: {payload[0].value}%</p>
        </div>
      );
    }
    return null;
  };

  // Custom tooltip for pressure chart
  const PressureTooltip = ({ 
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
          <p className="font-semibold">Method: {label}</p>
          <p className="text-sm">Pressure: {payload[0].value} Pa</p>
        </div>
      );
    }
    return null;
  };

  const COLORS = ['#0088FE', '#FF8042', '#FFBB28'];

  return (
    <div className="space-y-3">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            {/* Calculation Method */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Calculation Method</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <select
                value={muzzleData.method}
                onChange={(e) => setMuzzleData({ ...muzzleData, method: e.target.value as 'energy' | 'momentum' | 'ballistic' })}
                className="select select-bordered w-full"
              >
                <option value="energy">Energy Method</option>
                <option value="momentum">Momentum Method</option>
                <option value="ballistic">Ballistic Method</option>
              </select>
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Choose the calculation method for muzzle velocity
                </span>
              </div>
            </div>

            {/* Bullet Mass and Powder Charge - Side by side on larger screens */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Bullet Mass */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Bullet Mass (g)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={muzzleData.bulletMass}
                    onChange={(e) => setMuzzleData({ ...muzzleData, bulletMass: Number(e.target.value) })}
                    placeholder="Enter bullet mass"
                    className="input input-bordered w-full"
                    min="0"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Mass of the bullet in grams
                    </span>
                  </div>
                </div>
              </div>

              {/* Powder Charge */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Powder Charge (g)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={muzzleData.powderCharge}
                    onChange={(e) => setMuzzleData({ ...muzzleData, powderCharge: Number(e.target.value) })}
                    placeholder="Enter powder charge"
                    className="input input-bordered w-full"
                    min="0"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Mass of gunpowder in grams
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Barrel Length */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Barrel Length (m)</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={muzzleData.barrelLength}
                onChange={(e) => setMuzzleData({ ...muzzleData, barrelLength: Number(e.target.value) })}
                placeholder="Enter barrel length"
                className="input input-bordered w-full"
                min="0"
                step="0.01"
              />
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Length of the gun barrel in meters
                </span>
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
                onClick={calculateMuzzleVelocity}
                className="btn btn-primary w-full btn-lg"
                disabled={muzzleData.bulletMass <= 0 || muzzleData.powderCharge <= 0 || muzzleData.barrelLength <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Calculate Muzzle Velocity
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter firearm parameters and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Results Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Muzzle Velocity Analysis</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Muzzle Velocity:</span>
                    <span className="font-bold text-lg text-primary">{muzzleData.muzzleVelocity} m/s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Kinetic Energy:</span>
                    <span className="font-semibold">{muzzleData.kineticEnergy} J</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Momentum:</span>
                    <span className="font-semibold">{muzzleData.momentum} kg⋅m/s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Efficiency:</span>
                    <span className="font-semibold text-warning">{muzzleData.efficiency}%</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Method:</span>
                    <span className="font-semibold">
                      {muzzleData.method.charAt(0).toUpperCase() + muzzleData.method.slice(1)} Method
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Bullet Mass:</span>
                    <span className="font-semibold">{muzzleData.bulletMass} g</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Powder Charge:</span>
                    <span className="font-semibold">{muzzleData.powderCharge} g</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Barrel Length:</span>
                    <span className="font-semibold">{muzzleData.barrelLength} m</span>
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
                    <p className="font-semibold mb-2">Energy Method:</p>
                    <p className="font-mono">v = √(2 × E_effective / m)</p>
                    <p className="text-base-content/60 mt-1">
                      Where E_effective is 30% of powder energy
                    </p>
                  </div>
                  <div className="bg-base-200 p-3 rounded-lg">
                    <p className="font-semibold mb-2">Momentum Method:</p>
                    <p className="font-mono">v = (F × t) / m</p>
                    <p className="text-base-content/60 mt-1">
                      Using impulse-momentum relationship
                    </p>
                  </div>
                  <div className="bg-base-200 p-3 rounded-lg">
                    <p className="font-semibold mb-2">Ballistic Method:</p>
                    <p className="font-mono">v = √(2 × E_powder × efficiency / m)</p>
                    <p className="text-base-content/60 mt-1">
                      Efficiency increases with barrel length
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
              <h3 className="card-title text-base">Method Comparison</h3>
              <div className="flex gap-1">
                <button
                  onClick={() => setActiveChart('comparison')}
                  className={`btn btn-xs ${activeChart === 'comparison' ? 'btn-primary' : 'btn-ghost'}`}
                >
                  Comparison
                </button>
                <button
                  onClick={() => setActiveChart('efficiency')}
                  className={`btn btn-xs ${activeChart === 'efficiency' ? 'btn-primary' : 'btn-ghost'}`}
                >
                  Efficiency
                </button>
                <button
                  onClick={() => setActiveChart('pressure')}
                  className={`btn btn-xs ${activeChart === 'pressure' ? 'btn-primary' : 'btn-ghost'}`}
                >
                  Pressure
                </button>
              </div>
            </div>
            
            <div className="h-64">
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
                    <XAxis dataKey="method" />
                    <YAxis name="Value" />
                    <Tooltip content={<ComparisonTooltip />} />
                    <Legend />
                    <Bar dataKey="velocity" fill="#0088FE" name="Velocity (m/s)" />
                    <Bar dataKey="energy" fill="#FF8042" name="Energy (J)" />
                  </BarChart>
                </ResponsiveContainer>
              )}
              
              {activeChart === 'efficiency' && (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={comparisonData.map(item => ({
                        name: item.method,
                        value: item.energy / (muzzleData.powderCharge * 4000000) * 100
                      }))}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                    >
                      {comparisonData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip content={<EfficiencyTooltip />} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              )}
              
              {activeChart === 'pressure' && (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={comparisonData.map(item => ({
                      method: item.method,
                      pressure: muzzleData.powderCharge * 1000000 / muzzleData.barrelLength
                    }))}
                    margin={{
                      top: 10,
                      right: 30,
                      left: 0,
                      bottom: 0,
                    }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="method" />
                    <YAxis name="Pressure (Pa)" />
                    <Tooltip content={<PressureTooltip />} />
                    <Line type="monotone" dataKey="pressure" stroke="#82ca9d" strokeWidth={2} dot={true} name="Pressure" />
                    <Legend />
                  </LineChart>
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
                <strong>Muzzle Velocity</strong> is the speed at which a projectile leaves the barrel of a firearm. It depends on the energy transfer from the burning gunpowder to the bullet.
              </p>
              <p className="text-base-content/80">
                <strong>Calculation Methods:</strong>
              </p>
              <ul className="list-disc list-inside space-y-1 text-base-content/70">
                <li><strong>Energy Method:</strong> Assumes 30% of powder energy transfers to bullet kinetic energy</li>
                <li><strong>Momentum Method:</strong> Uses impulse-momentum relationship with pressure and time</li>
                <li><strong>Ballistic Method:</strong> Considers efficiency that increases with barrel length</li>
                <li>All methods are simplified approximations for educational purposes</li>
                <li>Real muzzle velocities depend on many factors including powder type, bullet design, and barrel characteristics</li>
              </ul>
              <p className="text-base-content/80">
                <strong>Applications:</strong> Ballistics, firearms design, safety analysis, and understanding projectile motion in physics.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}