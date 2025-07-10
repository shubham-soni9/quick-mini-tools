'use client';

import React, { useState, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface CalculationResult {
  force: number;
  mass: number;
  acceleration: number;
  method: string;
}

const NewtonsSecondLawCalculator: React.FC = () => {
  const [mass, setMass] = useState<number>(10);
  const [acceleration, setAcceleration] = useState<number>(2);
  const [force, setForce] = useState<number>(20);
  const [calculationMethod, setCalculationMethod] = useState<'force' | 'mass' | 'acceleration'>('force');

  const calculateResult = useMemo((): CalculationResult => {
    let result: CalculationResult;

    switch (calculationMethod) {
      case 'force':
        result = {
          force: mass * acceleration,
          mass,
          acceleration,
          method: 'Force = Mass × Acceleration'
        };
        break;
      case 'mass':
        result = {
          force,
          mass: force / acceleration,
          acceleration,
          method: 'Mass = Force ÷ Acceleration'
        };
        break;
      case 'acceleration':
        result = {
          force,
          mass,
          acceleration: force / mass,
          method: 'Acceleration = Force ÷ Mass'
        };
        break;
      default:
        result = {
          force: mass * acceleration,
          mass,
          acceleration,
          method: 'Force = Mass × Acceleration'
        };
    }

    return result;
  }, [mass, acceleration, force, calculationMethod]);

  const generateComparisonData = () => {
    const data = [];
    for (let m = 1; m <= 20; m += 1) {
      data.push({
        mass: m,
        force: m * acceleration,
        acceleration: acceleration
      });
    }
    return data;
  };

  const generateAccelerationData = () => {
    const data = [];
    for (let a = 0.5; a <= 10; a += 0.5) {
      data.push({
        acceleration: a,
        force: mass * a,
        mass: mass
      });
    }
    return data;
  };

  const comparisonData = useMemo(() => generateComparisonData(), [acceleration]);
  const accelerationData = useMemo(() => generateAccelerationData(), [mass]);

  const handleInputChange = (value: number, type: 'mass' | 'acceleration' | 'force') => {
    if (value < 0) return;
    
    switch (type) {
      case 'mass':
        setMass(value);
        break;
      case 'acceleration':
        setAcceleration(value);
        break;
      case 'force':
        setForce(value);
        break;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Newton's Second Law Calculator</h1>
          <p className="text-lg text-gray-600">
            Calculate force, mass, or acceleration using F = ma
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-6">
            <div className="card bg-white shadow-xl">
              <div className="card-body">
                <h2 className="card-title text-2xl text-blue-600 mb-4">
                  <span className="text-3xl">⚖️</span> Input Parameters
                </h2>

                {/* Calculation Method Selector */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Calculation Method</span>
                  </label>
                  <select 
                    className="select select-bordered w-full"
                    value={calculationMethod}
                    onChange={(e) => setCalculationMethod(e.target.value as 'force' | 'mass' | 'acceleration')}
                  >
                    <option value="force">Calculate Force (F = ma)</option>
                    <option value="mass">Calculate Mass (m = F/a)</option>
                    <option value="acceleration">Calculate Acceleration (a = F/m)</option>
                  </select>
                </div>

                {/* Input Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold">Mass (kg)</span>
                    </label>
                    <input
                      type="number"
                      className="input input-bordered"
                      value={mass}
                      onChange={(e) => handleInputChange(parseFloat(e.target.value) || 0, 'mass')}
                      disabled={calculationMethod === 'mass'}
                      min="0"
                      step="0.1"
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold">Acceleration (m/s²)</span>
                    </label>
                    <input
                      type="number"
                      className="input input-bordered"
                      value={acceleration}
                      onChange={(e) => handleInputChange(parseFloat(e.target.value) || 0, 'acceleration')}
                      disabled={calculationMethod === 'acceleration'}
                      min="0"
                      step="0.1"
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold">Force (N)</span>
                    </label>
                    <input
                      type="number"
                      className="input input-bordered"
                      value={force}
                      onChange={(e) => handleInputChange(parseFloat(e.target.value) || 0, 'force')}
                      disabled={calculationMethod === 'force'}
                      min="0"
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
                    <div className="stat-title">Force</div>
                    <div className="stat-value text-blue-600">{calculateResult.force.toFixed(2)} N</div>
                    <div className="stat-desc">Net force applied</div>
                  </div>

                  <div className="stat">
                    <div className="stat-title">Mass</div>
                    <div className="stat-value text-green-600">{calculateResult.mass.toFixed(2)} kg</div>
                    <div className="stat-desc">Object mass</div>
                  </div>

                  <div className="stat">
                    <div className="stat-title">Acceleration</div>
                    <div className="stat-value text-purple-600">{calculateResult.acceleration.toFixed(2)} m/s²</div>
                    <div className="stat-desc">Resulting acceleration</div>
                  </div>
                </div>

                <div className="alert alert-info mt-4">
                  <div>
                    <span className="font-semibold">Formula Used:</span> {calculateResult.method}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Charts Section */}
          <div className="space-y-6">
            {/* Force vs Mass Chart */}
            <div className="card bg-white shadow-xl">
              <div className="card-body">
                <h3 className="card-title text-xl text-blue-600 mb-4">
                  <span className="text-2xl">📈</span> Force vs Mass
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={comparisonData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="mass" label={{ value: 'Mass (kg)', position: 'insideBottom', offset: -5 }} />
                    <YAxis label={{ value: 'Force (N)', angle: -90, position: 'insideLeft' }} />
                    <Tooltip formatter={(value, name) => [`${value} ${name === 'force' ? 'N' : 'kg'}`, name === 'force' ? 'Force' : 'Mass']} />
                    <Legend />
                    <Line type="monotone" dataKey="force" stroke="#3b82f6" strokeWidth={3} name="Force" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Force vs Acceleration Chart */}
            <div className="card bg-white shadow-xl">
              <div className="card-body">
                <h3 className="card-title text-xl text-green-600 mb-4">
                  <span className="text-2xl">📊</span> Force vs Acceleration
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={accelerationData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="acceleration" label={{ value: 'Acceleration (m/s²)', position: 'insideBottom', offset: -5 }} />
                    <YAxis label={{ value: 'Force (N)', angle: -90, position: 'insideLeft' }} />
                    <Tooltip formatter={(value, name) => [`${value} ${name === 'force' ? 'N' : 'm/s²'}`, name === 'force' ? 'Force' : 'Acceleration']} />
                    <Legend />
                    <Bar dataKey="force" fill="#10b981" name="Force" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        {/* Physics Explanation */}
        <div className="card bg-white shadow-xl mt-8">
          <div className="card-body">
            <h2 className="card-title text-2xl text-purple-600 mb-4">
              <span className="text-3xl">🔬</span> Physics Explanation
            </h2>
            
            <div className="prose max-w-none">
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Newton's Second Law of Motion</h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-lg font-semibold text-blue-600 mb-2">The Law</h4>
                  <p className="text-gray-700 mb-4">
                    Newton's Second Law states that the acceleration of an object is directly proportional to the net force acting on it and inversely proportional to its mass.
                  </p>
                  
                  <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                    <p className="text-lg font-mono text-blue-800">
                      F = ma
                    </p>
                    <p className="text-sm text-blue-600 mt-2">
                      Where: F = Force (N), m = Mass (kg), a = Acceleration (m/s²)
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-green-600 mb-2">Key Concepts</h4>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li><strong>Net Force:</strong> The vector sum of all forces acting on an object</li>
                    <li><strong>Mass:</strong> A measure of an object's resistance to acceleration</li>
                    <li><strong>Acceleration:</strong> The rate of change of velocity</li>
                    <li><strong>Direction:</strong> Acceleration is in the same direction as the net force</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6">
                <h4 className="text-lg font-semibold text-purple-600 mb-2">Applications</h4>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h5 className="font-semibold text-purple-800">Vehicle Dynamics</h5>
                    <p className="text-sm text-purple-700">Calculating braking distance and acceleration</p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h5 className="font-semibold text-purple-800">Rocket Propulsion</h5>
                    <p className="text-sm text-purple-700">Determining thrust and fuel requirements</p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h5 className="font-semibold text-purple-800">Sports Physics</h5>
                    <p className="text-sm text-purple-700">Analyzing ball motion and player movement</p>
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

export default NewtonsSecondLawCalculator; 