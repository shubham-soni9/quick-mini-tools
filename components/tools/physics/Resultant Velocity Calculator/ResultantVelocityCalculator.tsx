"use client";

import { useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';

interface VelocityVector {
  id: number;
  magnitude: number;
  angle: number;
  x: number;
  y: number;
}

interface ResultantData {
  magnitude: number;
  angle: number;
  x: number;
  y: number;
  components: VelocityVector[];
}

type ResultantVelocityCalculatorProps = {
  initialVectors?: VelocityVector[];
};

export default function ResultantVelocityCalculator({ 
  initialVectors = []
}: ResultantVelocityCalculatorProps) {
  const [vectors, setVectors] = useState<VelocityVector[]>(
    initialVectors.length > 0 ? initialVectors : [
      { id: 1, magnitude: 10, angle: 0, x: 10, y: 0 },
      { id: 2, magnitude: 5, angle: 90, x: 0, y: 5 }
    ]
  );
  
  const [resultant, setResultant] = useState<ResultantData>({
    magnitude: 0,
    angle: 0,
    x: 0,
    y: 0,
    components: []
  });
  
  const [isCalculated, setIsCalculated] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeChart, setActiveChart] = useState<'components' | 'resultant' | 'comparison'>('components');

  // Calculate x and y components from magnitude and angle
  const calculateComponents = (magnitude: number, angle: number) => {
    const angleRad = (angle * Math.PI) / 180;
    const x = magnitude * Math.cos(angleRad);
    const y = magnitude * Math.sin(angleRad);
    return { x: Math.round(x * 100) / 100, y: Math.round(y * 100) / 100 };
  };

  // Update vector components when magnitude or angle changes
  const updateVectorComponents = (id: number, magnitude: number, angle: number) => {
    const components = calculateComponents(magnitude, angle);
    setVectors(prev => prev.map(vector => 
      vector.id === id 
        ? { ...vector, magnitude, angle, x: components.x, y: components.y }
        : vector
    ));
  };

  // Add new velocity vector
  const addVector = () => {
    if (vectors.length >= 5) return;
    const newId = Math.max(...vectors.map(v => v.id), 0) + 1;
    const newVector: VelocityVector = {
      id: newId,
      magnitude: 0,
      angle: 0,
      x: 0,
      y: 0
    };
    setVectors(prev => [...prev, newVector]);
  };

  // Remove velocity vector
  const removeVector = (id: number) => {
    if (vectors.length <= 1) return;
    setVectors(prev => prev.filter(vector => vector.id !== id));
  };

  // Calculate resultant velocity
  const calculateResultant = () => {
    // Sum all x and y components
    const totalX = vectors.reduce((sum, vector) => sum + vector.x, 0);
    const totalY = vectors.reduce((sum, vector) => sum + vector.y, 0);
    
    // Calculate resultant magnitude and angle
    const magnitude = Math.sqrt(Math.pow(totalX, 2) + Math.pow(totalY, 2));
    const angle = Math.atan2(totalY, totalX) * (180 / Math.PI);
    
    const result: ResultantData = {
      magnitude: Math.round(magnitude * 100) / 100,
      angle: Math.round(angle * 100) / 100,
      x: Math.round(totalX * 100) / 100,
      y: Math.round(totalY * 100) / 100,
      components: vectors
    };
    
    setResultant(result);
    setIsCalculated(true);
  };

  // Copy results to clipboard
  const copyToClipboard = () => {
    const content = `Resultant Velocity Analysis Results:
Number of Vectors: ${vectors.length}

Individual Vectors:${vectors.map((vector, index) => `
Vector ${index + 1}:
  Magnitude: ${vector.magnitude} m/s
  Angle: ${vector.angle}°
  X Component: ${vector.x} m/s
  Y Component: ${vector.y} m/s`).join('')}

Resultant Velocity:
  Magnitude: ${resultant.magnitude} m/s
  Angle: ${resultant.angle}°
  X Component: ${resultant.x} m/s
  Y Component: ${resultant.y} m/s`;
    
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Clear all
  const clearAll = () => {
    setVectors([
      { id: 1, magnitude: 0, angle: 0, x: 0, y: 0 },
      { id: 2, magnitude: 0, angle: 0, x: 0, y: 0 }
    ]);
    setResultant({
      magnitude: 0,
      angle: 0,
      x: 0,
      y: 0,
      components: []
    });
    setIsCalculated(false);
  };

  // Prepare chart data
  const getChartData = () => {
    if (!isCalculated) return [];
    
    const data = vectors.map((vector, index) => ({
      name: `Vector ${index + 1}`,
      magnitude: vector.magnitude,
      x: Math.abs(vector.x),
      y: Math.abs(vector.y),
      angle: vector.angle
    }));
    
    // Add resultant to chart data
    data.push({
      name: 'Resultant',
      magnitude: resultant.magnitude,
      x: Math.abs(resultant.x),
      y: Math.abs(resultant.y),
      angle: resultant.angle
    });
    
    return data;
  };

  // Custom tooltip for charts
  const ChartTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; name: string }>; label?: string }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm">
              {entry.name}: {entry.value} m/s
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
            <h3 className="card-title text-base">Velocity Vectors</h3>
            <p className="text-base-content/70 text-sm">Add up to five velocity vectors to calculate the resultant</p>
            
            {/* Velocity Vectors */}
            <div className="space-y-4">
              {vectors.map((vector, index) => (
                <div key={vector.id} className="card bg-base-200 p-4">
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="font-semibold">Vector {index + 1}</h4>
                    {vectors.length > 1 && (
                      <button
                        onClick={() => removeVector(vector.id)}
                        className="btn btn-ghost btn-xs text-error"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    )}
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {/* Magnitude */}
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text text-sm">Magnitude (m/s)</span>
                      </label>
                      <input
                        type="number"
                        value={vector.magnitude}
                        onChange={(e) => updateVectorComponents(vector.id, Number(e.target.value), vector.angle)}
                        placeholder="0"
                        className="input input-bordered input-sm w-full"
                        min="0"
                        step="0.1"
                      />
                    </div>
                    
                    {/* Angle */}
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text text-sm">Angle (degrees)</span>
                      </label>
                      <input
                        type="number"
                        value={vector.angle}
                        onChange={(e) => updateVectorComponents(vector.id, vector.magnitude, Number(e.target.value))}
                        placeholder="0"
                        className="input input-bordered input-sm w-full"
                        min="0"
                        max="360"
                        step="0.1"
                      />
                    </div>
                  </div>
                  
                  {/* Components Display */}
                  <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                    <div className="bg-base-300 p-2 rounded">
                      <span className="text-base-content/70">X: {vector.x} m/s</span>
                    </div>
                    <div className="bg-base-300 p-2 rounded">
                      <span className="text-base-content/70">Y: {vector.y} m/s</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Add Vector Button */}
            {vectors.length < 5 && (
              <button
                onClick={addVector}
                className="btn btn-outline btn-sm w-full"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                Add Velocity Vector
              </button>
            )}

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
                onClick={calculateResultant}
                className="btn btn-primary w-full btn-lg"
                disabled={vectors.every(v => v.magnitude === 0)}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Calculate Resultant Velocity
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter velocity vectors and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Results Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Resultant Velocity</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Magnitude:</span>
                    <span className="font-bold text-lg text-primary">{resultant.magnitude} m/s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Direction:</span>
                    <span className="font-semibold">{resultant.angle}°</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">X Component:</span>
                    <span className="font-semibold">{resultant.x} m/s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Y Component:</span>
                    <span className="font-semibold">{resultant.y} m/s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Number of Vectors:</span>
                    <span className="font-semibold">{vectors.length}</span>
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
                    <p className="font-semibold mb-2">Vector Components:</p>
                    <p className="font-mono">v_x = v × cos(θ)</p>
                    <p className="font-mono">v_y = v × sin(θ)</p>
                    <p className="text-base-content/60 mt-1">
                      Where v is magnitude, θ is angle from positive x-axis
                    </p>
                  </div>
                  <div className="bg-base-200 p-3 rounded-lg">
                    <p className="font-semibold mb-2">Resultant Magnitude:</p>
                    <p className="font-mono">R = √(Σv_x² + Σv_y²)</p>
                    <p className="text-base-content/60 mt-1">
                      Square root of sum of squared components
                    </p>
                  </div>
                  <div className="bg-base-200 p-3 rounded-lg">
                    <p className="font-semibold mb-2">Resultant Direction:</p>
                    <p className="font-mono">θ = arctan(Σv_y / Σv_x)</p>
                    <p className="text-base-content/60 mt-1">
                      Angle from positive x-axis to resultant vector
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Charts Section - Only show when calculated */}
      {isCalculated && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <div className="flex justify-between items-center mb-4">
              <h3 className="card-title text-base">Visual Analysis</h3>
              <div className="flex gap-1">
                <button
                  onClick={() => setActiveChart('components')}
                  className={`btn btn-xs ${activeChart === 'components' ? 'btn-primary' : 'btn-ghost'}`}
                >
                  Components
                </button>
                <button
                  onClick={() => setActiveChart('resultant')}
                  className={`btn btn-xs ${activeChart === 'resultant' ? 'btn-primary' : 'btn-ghost'}`}
                >
                  Resultant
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
              {activeChart === 'components' && (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={getChartData()}
                    margin={{
                      top: 10,
                      right: 30,
                      left: 0,
                      bottom: 0,
                    }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis name="Velocity (m/s)" />
                    <Tooltip content={<ChartTooltip />} />
                    <Bar dataKey="x" fill="#0088FE" name="X Component" />
                    <Bar dataKey="y" fill="#FF8042" name="Y Component" />
                    <Legend />
                  </BarChart>
                </ResponsiveContainer>
              )}
              
              {activeChart === 'resultant' && (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={[{
                      name: 'Resultant',
                      magnitude: resultant.magnitude,
                      x: Math.abs(resultant.x),
                      y: Math.abs(resultant.y)
                    }]}
                    margin={{
                      top: 10,
                      right: 30,
                      left: 0,
                      bottom: 0,
                    }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis name="Velocity (m/s)" />
                    <Tooltip content={<ChartTooltip />} />
                    <Bar dataKey="magnitude" fill="#8884d8" name="Magnitude" />
                    <Bar dataKey="x" fill="#0088FE" name="X Component" />
                    <Bar dataKey="y" fill="#FF8042" name="Y Component" />
                    <Legend />
                  </BarChart>
                </ResponsiveContainer>
              )}
              
              {activeChart === 'comparison' && (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={getChartData()}
                    margin={{
                      top: 10,
                      right: 30,
                      left: 0,
                      bottom: 0,
                    }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis name="Velocity (m/s)" />
                    <Tooltip content={<ChartTooltip />} />
                    <Bar dataKey="magnitude" fill="#8884d8" name="Magnitude" />
                    <Legend />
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
                <strong>Resultant Velocity</strong> is the vector sum of multiple velocity vectors. When multiple velocities act on an object simultaneously, the resultant velocity determines the object's actual motion.
              </p>
              <p className="text-base-content/80">
                <strong>Key Concepts:</strong>
              </p>
              <ul className="list-disc list-inside space-y-1 text-base-content/70">
                <li>Velocity is a vector quantity with both magnitude and direction</li>
                <li>Vector addition follows the parallelogram law</li>
                <li>Components are added algebraically (x with x, y with y)</li>
                <li>The resultant magnitude is found using the Pythagorean theorem</li>
                <li>The resultant direction is found using inverse tangent</li>
                <li>This applies to any number of velocity vectors</li>
              </ul>
              <p className="text-base-content/80">
                <strong>Applications:</strong> Navigation, fluid dynamics, relative motion, wind analysis, and understanding complex motion patterns.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}