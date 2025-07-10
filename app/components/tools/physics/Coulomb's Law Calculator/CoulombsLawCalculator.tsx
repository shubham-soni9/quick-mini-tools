'use client';

import React, { useState, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, ScatterChart, Scatter } from 'recharts';

interface ChargePair {
  charge1: number;
  charge2: number;
  distance: number;
  description: string;
}

interface CalculationResult {
  force: number;
  charge1: number;
  charge2: number;
  distance: number;
  electricField: number;
  potentialEnergy: number;
}

const CoulombsLawCalculator: React.FC = () => {
  const [charge1, setCharge1] = useState<number>(1e-6);
  const [charge2, setCharge2] = useState<number>(-1e-6);
  const [distance, setDistance] = useState<number>(0.1);
  const [calculationType, setCalculationType] = useState<'force' | 'field' | 'energy'>('force');

  // Coulomb's constant
  const k = 8.99e9; // N⋅m²/C²

  const calculateResult = useMemo((): CalculationResult => {
    const force = k * Math.abs(charge1 * charge2) / (distance * distance);
    const electricField = k * Math.abs(charge1) / (distance * distance);
    const potentialEnergy = k * charge1 * charge2 / distance;

    return {
      force,
      charge1,
      charge2,
      distance,
      electricField,
      potentialEnergy
    };
  }, [charge1, charge2, distance]);

  const generateForceData = () => {
    const data = [];
    for (let d = 0.01; d <= 1; d += 0.01) {
      const force = k * Math.abs(charge1 * charge2) / (d * d);
      data.push({
        distance: d,
        force: force,
        logForce: Math.log10(force)
      });
    }
    return data;
  };

  const generateChargeData = () => {
    const data = [];
    for (let q = -5e-6; q <= 5e-6; q += 1e-7) {
      const force = k * Math.abs(charge1 * q) / (distance * distance);
      data.push({
        charge: q * 1e6, // Convert to μC for display
        force: force,
        sign: q >= 0 ? 'Positive' : 'Negative'
      });
    }
    return data;
  };

  const generateFieldData = () => {
    const data = [];
    for (let d = 0.01; d <= 1; d += 0.01) {
      const field = k * Math.abs(charge1) / (d * d);
      data.push({
        distance: d,
        field: field
      });
    }
    return data;
  };

  const forceData = useMemo(() => generateForceData(), [charge1, charge2]);
  const chargeData = useMemo(() => generateChargeData(), [charge1, distance]);
  const fieldData = useMemo(() => generateFieldData(), [charge1]);

  const commonChargePairs: ChargePair[] = [
    { charge1: 1e-6, charge2: -1e-6, distance: 0.1, description: "Two 1μC charges, 10cm apart" },
    { charge1: 2e-6, charge2: 2e-6, distance: 0.05, description: "Two 2μC charges, 5cm apart" },
    { charge1: 5e-6, charge2: -3e-6, distance: 0.2, description: "5μC and -3μC, 20cm apart" },
    { charge1: 1e-9, charge2: 1e-9, distance: 0.01, description: "Two 1nC charges, 1cm apart" },
    { charge1: 1e-3, charge2: -1e-3, distance: 1, description: "Two 1mC charges, 1m apart" }
  ];

  const handleInputChange = (value: number, type: 'charge1' | 'charge2' | 'distance') => {
    if (type === 'distance' && value <= 0) return;
    
    switch (type) {
      case 'charge1':
        setCharge1(value);
        break;
      case 'charge2':
        setCharge2(value);
        break;
      case 'distance':
        setDistance(value);
        break;
    }
  };

  const getForceDirection = () => {
    if (charge1 * charge2 > 0) return 'Repulsive';
    if (charge1 * charge2 < 0) return 'Attractive';
    return 'No force';
  };

  const formatCharge = (charge: number) => {
    if (Math.abs(charge) >= 1e-3) return `${(charge * 1e3).toFixed(3)} mC`;
    if (Math.abs(charge) >= 1e-6) return `${(charge * 1e6).toFixed(3)} μC`;
    if (Math.abs(charge) >= 1e-9) return `${(charge * 1e9).toFixed(3)} nC`;
    return `${(charge * 1e12).toFixed(3)} pC`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-100 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Coulomb's Law Calculator</h1>
          <p className="text-lg text-gray-600">
            Calculate electrostatic forces between charged particles
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-6">
            <div className="card bg-white shadow-xl">
              <div className="card-body">
                <h2 className="card-title text-2xl text-yellow-600 mb-4">
                  <span className="text-3xl">⚡</span> Charge Parameters
                </h2>

                {/* Calculation Type Selector */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Analysis Type</span>
                  </label>
                  <select 
                    className="select select-bordered w-full"
                    value={calculationType}
                    onChange={(e) => setCalculationType(e.target.value as 'force' | 'field' | 'energy')}
                  >
                    <option value="force">Force Analysis</option>
                    <option value="field">Electric Field</option>
                    <option value="energy">Potential Energy</option>
                  </select>
                </div>

                {/* Input Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold">Charge 1 (C)</span>
                    </label>
                    <input
                      type="number"
                      className="input input-bordered"
                      value={charge1}
                      onChange={(e) => handleInputChange(parseFloat(e.target.value) || 0, 'charge1')}
                      step="1e-9"
                    />
                    <div className="text-xs text-gray-500 mt-1">
                      {formatCharge(charge1)}
                    </div>
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold">Charge 2 (C)</span>
                    </label>
                    <input
                      type="number"
                      className="input input-bordered"
                      value={charge2}
                      onChange={(e) => handleInputChange(parseFloat(e.target.value) || 0, 'charge2')}
                      step="1e-9"
                    />
                    <div className="text-xs text-gray-500 mt-1">
                      {formatCharge(charge2)}
                    </div>
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold">Distance (m)</span>
                    </label>
                    <input
                      type="number"
                      className="input input-bordered"
                      value={distance}
                      onChange={(e) => handleInputChange(parseFloat(e.target.value) || 0, 'distance')}
                      min="0.001"
                      step="0.001"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Results */}
            <div className="card bg-white shadow-xl">
              <div className="card-body">
                <h2 className="card-title text-2xl text-green-600 mb-4">
                  <span className="text-3xl">📊</span> Results
                </h2>

                <div className="stats stats-vertical lg:stats-horizontal shadow">
                  <div className="stat">
                    <div className="stat-title">Electrostatic Force</div>
                    <div className="stat-value text-blue-600">{(calculateResult.force).toExponential(2)} N</div>
                    <div className="stat-desc">{getForceDirection()}</div>
                  </div>

                  <div className="stat">
                    <div className="stat-title">Electric Field</div>
                    <div className="stat-value text-green-600">{(calculateResult.electricField).toExponential(2)} N/C</div>
                    <div className="stat-desc">At charge 2</div>
                  </div>

                  <div className="stat">
                    <div className="stat-title">Potential Energy</div>
                    <div className="stat-value text-purple-600">{(calculateResult.potentialEnergy).toExponential(2)} J</div>
                    <div className="stat-desc">System energy</div>
                  </div>
                </div>

                <div className="alert alert-info mt-4">
                  <div>
                    <span className="font-semibold">Coulomb's Law:</span> F = k|q₁q₂|/r²
                  </div>
                </div>
              </div>
            </div>

            {/* Common Examples */}
            <div className="card bg-white shadow-xl">
              <div className="card-body">
                <h2 className="card-title text-2xl text-orange-600 mb-4">
                  <span className="text-3xl">💡</span> Common Examples
                </h2>

                <div className="space-y-3">
                  {commonChargePairs.map((pair, index) => (
                    <div 
                      key={index}
                      className="flex justify-between items-center p-3 bg-orange-50 rounded-lg cursor-pointer hover:bg-orange-100"
                      onClick={() => {
                        setCharge1(pair.charge1);
                        setCharge2(pair.charge2);
                        setDistance(pair.distance);
                      }}
                    >
                      <div>
                        <p className="font-semibold text-orange-800">{pair.description}</p>
                        <p className="text-sm text-orange-600">
                          Force: {(k * Math.abs(pair.charge1 * pair.charge2) / (pair.distance * pair.distance)).toExponential(2)} N
                        </p>
                      </div>
                      <div className="text-orange-600">→</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Charts Section */}
          <div className="space-y-6">
            {/* Force vs Distance Chart */}
            <div className="card bg-white shadow-xl">
              <div className="card-body">
                <h3 className="card-title text-xl text-blue-600 mb-4">
                  <span className="text-2xl">📈</span> Force vs Distance
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={forceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="distance" label={{ value: 'Distance (m)', position: 'insideBottom', offset: -5 }} />
                    <YAxis label={{ value: 'Force (N)', angle: -90, position: 'insideLeft' }} />
                    <Tooltip formatter={(value, name) => [`${value} ${name === 'force' ? 'N' : ''}`, name === 'force' ? 'Force' : 'Log Force']} />
                    <Legend />
                    <Line type="monotone" dataKey="force" stroke="#3b82f6" strokeWidth={3} name="Force" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Force vs Charge Chart */}
            <div className="card bg-white shadow-xl">
              <div className="card-body">
                <h3 className="card-title text-xl text-green-600 mb-4">
                  <span className="text-2xl">📊</span> Force vs Charge 2
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={chargeData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="charge" label={{ value: 'Charge 2 (μC)', position: 'insideBottom', offset: -5 }} />
                    <YAxis label={{ value: 'Force (N)', angle: -90, position: 'insideLeft' }} />
                    <Tooltip formatter={(value, name) => [`${value} ${name === 'force' ? 'N' : ''}`, name === 'force' ? 'Force' : 'Sign']} />
                    <Legend />
                    <Bar dataKey="force" fill="#10b981" name="Force" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Electric Field Chart */}
            {calculationType === 'field' && (
              <div className="card bg-white shadow-xl">
                <div className="card-body">
                  <h3 className="card-title text-xl text-purple-600 mb-4">
                    <span className="text-2xl">⚡</span> Electric Field vs Distance
                  </h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={fieldData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="distance" label={{ value: 'Distance (m)', position: 'insideBottom', offset: -5 }} />
                      <YAxis label={{ value: 'Electric Field (N/C)', angle: -90, position: 'insideLeft' }} />
                      <Tooltip formatter={(value, name) => [`${value} N/C`, 'Electric Field']} />
                      <Legend />
                      <Line type="monotone" dataKey="field" stroke="#8b5cf6" strokeWidth={3} name="Electric Field" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Physics Explanation */}
        <div className="card bg-white shadow-xl mt-8">
          <div className="card-body">
            <h2 className="card-title text-2xl text-yellow-600 mb-4">
              <span className="text-3xl">🔬</span> Physics Explanation
            </h2>
            
            <div className="prose max-w-none">
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Coulomb's Law</h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-lg font-semibold text-blue-600 mb-2">The Law</h4>
                  <p className="text-gray-700 mb-4">
                    Coulomb's Law describes the electrostatic force between two charged particles. 
                    The force is directly proportional to the product of the charges and inversely 
                    proportional to the square of the distance between them.
                  </p>
                  
                  <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                    <p className="text-lg font-mono text-blue-800">
                      F = k|q₁q₂|/r²
                    </p>
                    <p className="text-sm text-blue-600 mt-2">
                      Where: k = 8.99×10⁹ N⋅m²/C², q = charge, r = distance
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-green-600 mb-2">Key Concepts</h4>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li><strong>Like Charges Repel:</strong> Positive-positive or negative-negative</li>
                    <li><strong>Unlike Charges Attract:</strong> Positive-negative</li>
                    <li><strong>Inverse Square Law:</strong> Force decreases with distance squared</li>
                    <li><strong>Superposition:</strong> Multiple charges add vectorially</li>
                    <li><strong>Conservative Force:</strong> Work done is path-independent</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6">
                <h4 className="text-lg font-semibold text-purple-600 mb-2">Force Characteristics</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h5 className="font-semibold text-purple-800">Attractive Forces</h5>
                    <p className="text-sm text-purple-700">Opposite charges attract each other with a force that increases as they get closer.</p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h5 className="font-semibold text-purple-800">Repulsive Forces</h5>
                    <p className="text-sm text-purple-700">Like charges repel each other, pushing them apart with increasing force at closer distances.</p>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <h4 className="text-lg font-semibold text-purple-600 mb-2">Applications</h4>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h5 className="font-semibold text-purple-800">⚡ Electronics</h5>
                    <p className="text-sm text-purple-700">Understanding charge interactions in circuits and devices</p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h5 className="font-semibold text-purple-800">🧲 Electromagnetism</h5>
                    <p className="text-sm text-purple-700">Foundation for understanding electric fields and magnetism</p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h5 className="font-semibold text-purple-800">🔬 Atomic Physics</h5>
                    <p className="text-sm text-purple-700">Explains electron-proton interactions in atoms</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoulombsLawCalculator; 