'use client';

import React, { useState, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, ScatterChart, Scatter } from 'recharts';

interface ForcePair {
  actionForce: number;
  reactionForce: number;
  description: string;
}

interface CalculationResult {
  actionForce: number;
  reactionForce: number;
  netForce: number;
  systemAcceleration: number;
  mass1: number;
  mass2: number;
}

const NewtonsThirdLawCalculator: React.FC = () => {
  const [actionForce, setActionForce] = useState<number>(50);
  const [mass1, setMass1] = useState<number>(10);
  const [mass2, setMass2] = useState<number>(5);
  const [calculationType, setCalculationType] = useState<'forces' | 'motion' | 'collision'>('forces');

  const calculateResult = useMemo((): CalculationResult => {
    const reactionForce = -actionForce; // Equal and opposite
    const netForce = actionForce + reactionForce; // Should be zero for the system
    const systemAcceleration = netForce / (mass1 + mass2);

    return {
      actionForce,
      reactionForce,
      netForce,
      systemAcceleration,
      mass1,
      mass2
    };
  }, [actionForce, mass1, mass2]);

  const generateForceComparisonData = () => {
    const data = [];
    for (let force = 10; force <= 100; force += 10) {
      data.push({
        force: force,
        actionForce: force,
        reactionForce: -force,
        magnitude: Math.abs(force)
      });
    }
    return data;
  };

  const generateCollisionData = () => {
    const data = [];
    for (let velocity = 1; velocity <= 20; velocity += 1) {
      const momentum1 = mass1 * velocity;
      const momentum2 = -mass2 * velocity; // Equal and opposite
      data.push({
        velocity,
        momentum1,
        momentum2,
        totalMomentum: momentum1 + momentum2
      });
    }
    return data;
  };

  const generateMotionData = () => {
    const data = [];
    for (let time = 0; time <= 10; time += 0.5) {
      const displacement1 = (actionForce / mass1) * time * time / 2;
      const displacement2 = (actionForce / mass2) * time * time / 2;
      data.push({
        time,
        displacement1,
        displacement2,
        relativeDisplacement: displacement1 + displacement2
      });
    }
    return data;
  };

  const forceComparisonData = useMemo(() => generateForceComparisonData(), []);
  const collisionData = useMemo(() => generateCollisionData(), [mass1, mass2]);
  const motionData = useMemo(() => generateMotionData(), [actionForce, mass1, mass2]);

  const commonForcePairs: ForcePair[] = [
    { actionForce: 10, reactionForce: -10, description: "Person pushing wall" },
    { actionForce: 50, reactionForce: -50, description: "Car pushing ground" },
    { actionForce: 100, reactionForce: -100, description: "Rocket pushing gas" },
    { actionForce: 200, reactionForce: -200, description: "Earth pulling moon" },
    { actionForce: 500, reactionForce: -500, description: "Strong collision" }
  ];

  const handleInputChange = (value: number, type: 'actionForce' | 'mass1' | 'mass2') => {
    if (value < 0) return;
    
    switch (type) {
      case 'actionForce':
        setActionForce(value);
        break;
      case 'mass1':
        setMass1(value);
        break;
      case 'mass2':
        setMass2(value);
        break;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Newton's Third Law Calculator</h1>
          <p className="text-lg text-gray-600">
            Explore action-reaction force pairs and their effects on motion
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-6">
            <div className="card bg-white shadow-xl">
              <div className="card-body">
                <h2 className="card-title text-2xl text-purple-600 mb-4">
                  <span className="text-3xl">⚡</span> Force Parameters
                </h2>

                {/* Calculation Type Selector */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Analysis Type</span>
                  </label>
                  <select 
                    className="select select-bordered w-full"
                    value={calculationType}
                    onChange={(e) => setCalculationType(e.target.value as 'forces' | 'motion' | 'collision')}
                  >
                    <option value="forces">Force Analysis</option>
                    <option value="motion">Motion Analysis</option>
                    <option value="collision">Collision Analysis</option>
                  </select>
                </div>

                {/* Input Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold">Action Force (N)</span>
                    </label>
                    <input
                      type="number"
                      className="input input-bordered"
                      value={actionForce}
                      onChange={(e) => handleInputChange(parseFloat(e.target.value) || 0, 'actionForce')}
                      min="0"
                      step="1"
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold">Mass 1 (kg)</span>
                    </label>
                    <input
                      type="number"
                      className="input input-bordered"
                      value={mass1}
                      onChange={(e) => handleInputChange(parseFloat(e.target.value) || 0, 'mass1')}
                      min="0.1"
                      step="0.1"
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold">Mass 2 (kg)</span>
                    </label>
                    <input
                      type="number"
                      className="input input-bordered"
                      value={mass2}
                      onChange={(e) => handleInputChange(parseFloat(e.target.value) || 0, 'mass2')}
                      min="0.1"
                      step="0.1"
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
                    <div className="stat-title">Action Force</div>
                    <div className="stat-value text-blue-600">{calculateResult.actionForce.toFixed(1)} N</div>
                    <div className="stat-desc">Applied force</div>
                  </div>

                  <div className="stat">
                    <div className="stat-title">Reaction Force</div>
                    <div className="stat-value text-red-600">{calculateResult.reactionForce.toFixed(1)} N</div>
                    <div className="stat-desc">Equal & opposite</div>
                  </div>

                  <div className="stat">
                    <div className="stat-title">Net Force</div>
                    <div className="stat-value text-purple-600">{calculateResult.netForce.toFixed(1)} N</div>
                    <div className="stat-desc">System total</div>
                  </div>
                </div>

                <div className="alert alert-info mt-4">
                  <div>
                    <span className="font-semibold">Third Law:</span> For every action, there is an equal and opposite reaction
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
                  {commonForcePairs.map((pair, index) => (
                    <div 
                      key={index}
                      className="flex justify-between items-center p-3 bg-orange-50 rounded-lg cursor-pointer hover:bg-orange-100"
                      onClick={() => setActionForce(pair.actionForce)}
                    >
                      <div>
                        <p className="font-semibold text-orange-800">{pair.description}</p>
                        <p className="text-sm text-orange-600">
                          Action: {pair.actionForce}N, Reaction: {pair.reactionForce}N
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
            {/* Force Comparison Chart */}
            <div className="card bg-white shadow-xl">
              <div className="card-body">
                <h3 className="card-title text-xl text-blue-600 mb-4">
                  <span className="text-2xl">📈</span> Action-Reaction Forces
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={forceComparisonData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="force" label={{ value: 'Force Magnitude (N)', position: 'insideBottom', offset: -5 }} />
                    <YAxis label={{ value: 'Force (N)', angle: -90, position: 'insideLeft' }} />
                    <Tooltip formatter={(value, name) => [`${value} N`, name === 'actionForce' ? 'Action Force' : 'Reaction Force']} />
                    <Legend />
                    <Line type="monotone" dataKey="actionForce" stroke="#3b82f6" strokeWidth={3} name="Action Force" />
                    <Line type="monotone" dataKey="reactionForce" stroke="#ef4444" strokeWidth={3} name="Reaction Force" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Motion Analysis Chart */}
            {calculationType === 'motion' && (
              <div className="card bg-white shadow-xl">
                <div className="card-body">
                  <h3 className="card-title text-xl text-green-600 mb-4">
                    <span className="text-2xl">📊</span> Motion Analysis
                  </h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={motionData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="time" label={{ value: 'Time (s)', position: 'insideBottom', offset: -5 }} />
                      <YAxis label={{ value: 'Displacement (m)', angle: -90, position: 'insideLeft' }} />
                      <Tooltip formatter={(value, name) => [`${value} m`, name === 'displacement1' ? 'Object 1' : 'Object 2']} />
                      <Legend />
                      <Line type="monotone" dataKey="displacement1" stroke="#10b981" strokeWidth={3} name="Object 1" />
                      <Line type="monotone" dataKey="displacement2" stroke="#f59e0b" strokeWidth={3} name="Object 2" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {/* Collision Analysis Chart */}
            {calculationType === 'collision' && (
              <div className="card bg-white shadow-xl">
                <div className="card-body">
                  <h3 className="card-title text-xl text-purple-600 mb-4">
                    <span className="text-2xl">💥</span> Momentum Analysis
                  </h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={collisionData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="velocity" label={{ value: 'Velocity (m/s)', position: 'insideBottom', offset: -5 }} />
                      <YAxis label={{ value: 'Momentum (kg·m/s)', angle: -90, position: 'insideLeft' }} />
                      <Tooltip formatter={(value, name) => [`${value} kg·m/s`, name === 'momentum1' ? 'Object 1' : 'Object 2']} />
                      <Legend />
                      <Bar dataKey="momentum1" fill="#8b5cf6" name="Object 1" />
                      <Bar dataKey="momentum2" fill="#ec4899" name="Object 2" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Physics Explanation */}
        <div className="card bg-white shadow-xl mt-8">
          <div className="card-body">
            <h2 className="card-title text-2xl text-purple-600 mb-4">
              <span className="text-3xl">🔬</span> Physics Explanation
            </h2>
            
            <div className="prose max-w-none">
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Newton's Third Law of Motion</h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-lg font-semibold text-blue-600 mb-2">The Law</h4>
                  <p className="text-gray-700 mb-4">
                    Newton's Third Law states that for every action, there is an equal and opposite reaction. 
                    When one object exerts a force on a second object, the second object exerts an equal 
                    and opposite force on the first.
                  </p>
                  
                  <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                    <p className="text-lg font-mono text-blue-800">
                      F₁₂ = -F₂₁
                    </p>
                    <p className="text-sm text-blue-600 mt-2">
                      Where: F₁₂ = Force of object 1 on object 2, F₂₁ = Force of object 2 on object 1
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-green-600 mb-2">Key Concepts</h4>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li><strong>Action-Reaction Pairs:</strong> Forces always come in pairs</li>
                    <li><strong>Equal Magnitude:</strong> Both forces have the same strength</li>
                    <li><strong>Opposite Direction:</strong> Forces act in opposite directions</li>
                    <li><strong>Different Objects:</strong> Each force acts on a different object</li>
                    <li><strong>Simultaneous:</strong> Both forces occur at the same time</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6">
                <h4 className="text-lg font-semibold text-purple-600 mb-2">Common Misconceptions</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
                    <h5 className="font-semibold text-red-800">❌ Forces Cancel Out</h5>
                    <p className="text-sm text-red-700">Action and reaction forces act on different objects, so they don't cancel each other out.</p>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
                    <h5 className="font-semibold text-green-800">✅ Net Force on System</h5>
                    <p className="text-sm text-green-700">The net force on the entire system (both objects) is zero, but individual objects can accelerate.</p>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <h4 className="text-lg font-semibold text-purple-600 mb-2">Applications</h4>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h5 className="font-semibold text-purple-800">🚀 Rocket Propulsion</h5>
                    <p className="text-sm text-purple-700">Rocket pushes gas backward, gas pushes rocket forward</p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h5 className="font-semibold text-purple-800">🏃 Walking</h5>
                    <p className="text-sm text-purple-700">Foot pushes ground backward, ground pushes foot forward</p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h5 className="font-semibold text-purple-800">🎾 Ball Bouncing</h5>
                    <p className="text-sm text-purple-700">Ball pushes surface down, surface pushes ball up</p>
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

export default NewtonsThirdLawCalculator; 