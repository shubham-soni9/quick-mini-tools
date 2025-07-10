'use client';

import React, { useState, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, ScatterChart, Scatter } from 'recharts';

interface CircuitComponent {
  voltage: number;
  current: number;
  resistance: number;
  power: number;
  description: string;
}

interface CalculationResult {
  voltage: number;
  current: number;
  resistance: number;
  power: number;
  method: string;
}

const OhmsLawCalculator: React.FC = () => {
  const [voltage, setVoltage] = useState<number>(12);
  const [current, setCurrent] = useState<number>(2);
  const [resistance, setResistance] = useState<number>(6);
  const [calculationType, setCalculationType] = useState<'voltage' | 'current' | 'resistance' | 'power'>('voltage');

  const calculateResult = useMemo((): CalculationResult => {
    let result: CalculationResult;

    switch (calculationType) {
      case 'voltage':
        result = {
          voltage: current * resistance,
          current,
          resistance,
          power: current * current * resistance,
          method: 'V = I × R'
        };
        break;
      case 'current':
        result = {
          voltage,
          current: voltage / resistance,
          resistance,
          power: voltage * voltage / resistance,
          method: 'I = V ÷ R'
        };
        break;
      case 'resistance':
        result = {
          voltage,
          current,
          resistance: voltage / current,
          power: voltage * current,
          method: 'R = V ÷ I'
        };
        break;
      case 'power':
        result = {
          voltage,
          current,
          resistance,
          power: voltage * current,
          method: 'P = V × I'
        };
        break;
      default:
        result = {
          voltage: current * resistance,
          current,
          resistance,
          power: current * current * resistance,
          method: 'V = I × R'
        };
    }

    return result;
  }, [voltage, current, resistance, calculationType]);

  const generateVoltageData = () => {
    const data = [];
    for (let v = 1; v <= 24; v += 1) {
      data.push({
        voltage: v,
        current: v / resistance,
        power: v * v / resistance,
        resistance: resistance
      });
    }
    return data;
  };

  const generateResistanceData = () => {
    const data = [];
    for (let r = 1; r <= 20; r += 0.5) {
      data.push({
        resistance: r,
        current: voltage / r,
        power: voltage * voltage / r,
        voltage: voltage
      });
    }
    return data;
  };

  const generatePowerData = () => {
    const data = [];
    for (let p = 1; p <= 100; p += 2) {
      const current = Math.sqrt(p / resistance);
      const voltage = Math.sqrt(p * resistance);
      data.push({
        power: p,
        current: current,
        voltage: voltage,
        resistance: resistance
      });
    }
    return data;
  };

  const voltageData = useMemo(() => generateVoltageData(), [resistance]);
  const resistanceData = useMemo(() => generateResistanceData(), [voltage]);
  const powerData = useMemo(() => generatePowerData(), [resistance]);

  const commonComponents: CircuitComponent[] = [
    { voltage: 5, current: 0.5, resistance: 10, power: 2.5, description: "LED Circuit (5V, 500mA)" },
    { voltage: 12, current: 2, resistance: 6, power: 24, description: "Car Battery Circuit" },
    { voltage: 120, current: 10, resistance: 12, power: 1200, description: "Household Appliance" },
    { voltage: 3.3, current: 0.1, resistance: 33, power: 0.33, description: "Microcontroller I/O" },
    { voltage: 220, current: 5, resistance: 44, power: 1100, description: "European Household" }
  ];

  const handleInputChange = (value: number, type: 'voltage' | 'current' | 'resistance') => {
    if (value < 0) return;
    
    switch (type) {
      case 'voltage':
        setVoltage(value);
        break;
      case 'current':
        setCurrent(value);
        break;
      case 'resistance':
        setResistance(value);
        break;
    }
  };

  const getPowerRating = () => {
    const power = calculateResult.power;
    if (power < 1) return 'Low Power';
    if (power < 10) return 'Medium Power';
    if (power < 100) return 'High Power';
    return 'Very High Power';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-100 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Ohm's Law Calculator</h1>
          <p className="text-lg text-gray-600">
            Calculate voltage, current, resistance, and power in electrical circuits
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-6">
            <div className="card bg-white shadow-xl">
              <div className="card-body">
                <h2 className="card-title text-2xl text-red-600 mb-4">
                  <span className="text-3xl">⚡</span> Circuit Parameters
                </h2>

                {/* Calculation Type Selector */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Calculation Method</span>
                  </label>
                  <select 
                    className="select select-bordered w-full"
                    value={calculationType}
                    onChange={(e) => setCalculationType(e.target.value as 'voltage' | 'current' | 'resistance' | 'power')}
                  >
                    <option value="voltage">Calculate Voltage (V = IR)</option>
                    <option value="current">Calculate Current (I = V/R)</option>
                    <option value="resistance">Calculate Resistance (R = V/I)</option>
                    <option value="power">Calculate Power (P = VI)</option>
                  </select>
                </div>

                {/* Input Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold">Voltage (V)</span>
                    </label>
                    <input
                      type="number"
                      className="input input-bordered"
                      value={voltage}
                      onChange={(e) => handleInputChange(parseFloat(e.target.value) || 0, 'voltage')}
                      disabled={calculationType === 'voltage'}
                      min="0"
                      step="0.1"
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold">Current (A)</span>
                    </label>
                    <input
                      type="number"
                      className="input input-bordered"
                      value={current}
                      onChange={(e) => handleInputChange(parseFloat(e.target.value) || 0, 'current')}
                      disabled={calculationType === 'current'}
                      min="0"
                      step="0.01"
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold">Resistance (Ω)</span>
                    </label>
                    <input
                      type="number"
                      className="input input-bordered"
                      value={resistance}
                      onChange={(e) => handleInputChange(parseFloat(e.target.value) || 0, 'resistance')}
                      disabled={calculationType === 'resistance'}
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
                    <div className="stat-title">Voltage</div>
                    <div className="stat-value text-blue-600">{calculateResult.voltage.toFixed(2)} V</div>
                    <div className="stat-desc">Electrical potential</div>
                  </div>

                  <div className="stat">
                    <div className="stat-title">Current</div>
                    <div className="stat-value text-green-600">{calculateResult.current.toFixed(3)} A</div>
                    <div className="stat-desc">Charge flow rate</div>
                  </div>

                  <div className="stat">
                    <div className="stat-title">Resistance</div>
                    <div className="stat-value text-purple-600">{calculateResult.resistance.toFixed(2)} Ω</div>
                    <div className="stat-desc">Opposition to flow</div>
                  </div>
                </div>

                <div className="stats stats-vertical lg:stats-horizontal shadow mt-4">
                  <div className="stat">
                    <div className="stat-title">Power</div>
                    <div className="stat-value text-red-600">{calculateResult.power.toFixed(2)} W</div>
                    <div className="stat-desc">{getPowerRating()}</div>
                  </div>
                </div>

                <div className="alert alert-info mt-4">
                  <div>
                    <span className="font-semibold">Formula Used:</span> {calculateResult.method}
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
                  {commonComponents.map((component, index) => (
                    <div 
                      key={index}
                      className="flex justify-between items-center p-3 bg-orange-50 rounded-lg cursor-pointer hover:bg-orange-100"
                      onClick={() => {
                        setVoltage(component.voltage);
                        setCurrent(component.current);
                        setResistance(component.resistance);
                      }}
                    >
                      <div>
                        <p className="font-semibold text-orange-800">{component.description}</p>
                        <p className="text-sm text-orange-600">
                          {component.voltage}V, {component.current}A, {component.resistance}Ω, {component.power}W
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
            {/* Current vs Voltage Chart */}
            <div className="card bg-white shadow-xl">
              <div className="card-body">
                <h3 className="card-title text-xl text-blue-600 mb-4">
                  <span className="text-2xl">📈</span> Current vs Voltage
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={voltageData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="voltage" label={{ value: 'Voltage (V)', position: 'insideBottom', offset: -5 }} />
                    <YAxis label={{ value: 'Current (A)', angle: -90, position: 'insideLeft' }} />
                    <Tooltip formatter={(value, name) => [`${value} ${name === 'current' ? 'A' : 'V'}`, name === 'current' ? 'Current' : 'Voltage']} />
                    <Legend />
                    <Line type="monotone" dataKey="current" stroke="#3b82f6" strokeWidth={3} name="Current" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Current vs Resistance Chart */}
            <div className="card bg-white shadow-xl">
              <div className="card-body">
                <h3 className="card-title text-xl text-green-600 mb-4">
                  <span className="text-2xl">📊</span> Current vs Resistance
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={resistanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="resistance" label={{ value: 'Resistance (Ω)', position: 'insideBottom', offset: -5 }} />
                    <YAxis label={{ value: 'Current (A)', angle: -90, position: 'insideLeft' }} />
                    <Tooltip formatter={(value, name) => [`${value} ${name === 'current' ? 'A' : 'Ω'}`, name === 'current' ? 'Current' : 'Resistance']} />
                    <Legend />
                    <Line type="monotone" dataKey="current" stroke="#10b981" strokeWidth={3} name="Current" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Power vs Current Chart */}
            {calculationType === 'power' && (
              <div className="card bg-white shadow-xl">
                <div className="card-body">
                  <h3 className="card-title text-xl text-red-600 mb-4">
                    <span className="text-2xl">⚡</span> Power vs Current
                  </h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={powerData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="current" label={{ value: 'Current (A)', position: 'insideBottom', offset: -5 }} />
                      <YAxis label={{ value: 'Power (W)', angle: -90, position: 'insideLeft' }} />
                      <Tooltip formatter={(value, name) => [`${value} ${name === 'power' ? 'W' : 'A'}`, name === 'power' ? 'Power' : 'Current']} />
                      <Legend />
                      <Bar dataKey="power" fill="#ef4444" name="Power" />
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
            <h2 className="card-title text-2xl text-red-600 mb-4">
              <span className="text-3xl">🔬</span> Physics Explanation
            </h2>
            
            <div className="prose max-w-none">
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Ohm's Law</h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-lg font-semibold text-blue-600 mb-2">The Law</h4>
                  <p className="text-gray-700 mb-4">
                    Ohm's Law states that the current through a conductor between two points is directly 
                    proportional to the voltage across the two points, and inversely proportional to the resistance.
                  </p>
                  
                  <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                    <p className="text-lg font-mono text-blue-800">
                      V = IR
                    </p>
                    <p className="text-sm text-blue-600 mt-2">
                      Where: V = Voltage (V), I = Current (A), R = Resistance (Ω)
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-green-600 mb-2">Key Concepts</h4>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li><strong>Voltage:</strong> Electrical potential difference (pressure)</li>
                    <li><strong>Current:</strong> Flow of electrical charge (flow rate)</li>
                    <li><strong>Resistance:</strong> Opposition to current flow (friction)</li>
                    <li><strong>Power:</strong> Rate of energy transfer (P = VI)</li>
                    <li><strong>Linear Relationship:</strong> V vs I is a straight line for ohmic materials</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6">
                <h4 className="text-lg font-semibold text-purple-600 mb-2">Power Relationships</h4>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h5 className="font-semibold text-purple-800">P = VI</h5>
                    <p className="text-sm text-purple-700">Power equals voltage times current</p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h5 className="font-semibold text-purple-800">P = I²R</h5>
                    <p className="text-sm text-purple-700">Power equals current squared times resistance</p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h5 className="font-semibold text-purple-800">P = V²/R</h5>
                    <p className="text-sm text-purple-700">Power equals voltage squared divided by resistance</p>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <h4 className="text-lg font-semibold text-purple-600 mb-2">Applications</h4>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h5 className="font-semibold text-purple-800">⚡ Electronics</h5>
                    <p className="text-sm text-purple-700">Circuit design and analysis</p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h5 className="font-semibold text-purple-800">🔌 Electrical Engineering</h5>
                    <p className="text-sm text-purple-700">Power systems and distribution</p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h5 className="font-semibold text-purple-800">📱 Consumer Electronics</h5>
                    <p className="text-sm text-purple-700">Device power requirements</p>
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

export default OhmsLawCalculator; 