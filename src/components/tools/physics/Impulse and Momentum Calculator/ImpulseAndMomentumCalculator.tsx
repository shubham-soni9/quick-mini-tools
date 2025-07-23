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
  AreaChart,
  Area
} from 'recharts';

interface ImpulseMomentumData {
  mass: number;
  initialVelocity: number;
  finalVelocity: number;
  timeInterval: number;
  force: number;
  impulse: number;
  momentumChange: number;
  initialMomentum: number;
  finalMomentum: number;
}

interface ChartData {
  time: number;
  velocity: number;
  momentum: number;
  force: number;
}

type ImpulseAndMomentumCalculatorProps = {
  initialMass?: number;
  initialVelocity?: number;
  initialForce?: number;
  initialTime?: number;
};

export default function ImpulseAndMomentumCalculator({ 
  initialMass = 1,
  initialVelocity = 10,

  initialTime = 2
}: ImpulseAndMomentumCalculatorProps) {
  const [data, setData] = useState<ImpulseMomentumData>({
    mass: initialMass,
    initialVelocity: 0,
    finalVelocity: initialVelocity,
    timeInterval: initialTime,
    force: 0,
    impulse: 0,
    momentumChange: 0,
    initialMomentum: 0,
    finalMomentum: 0
  });

  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'velocity' | 'momentum' | 'force'>('velocity');


  // Calculate impulse and momentum
  const calculateImpulseMomentum = () => {
    const initialMomentum = data.mass * data.initialVelocity;
    const finalMomentum = data.mass * data.finalVelocity;
    const momentumChange = finalMomentum - initialMomentum;
    const impulse = momentumChange;
    const force = impulse / data.timeInterval;

    setData(prev => ({
      ...prev,
      impulse,
      momentumChange,
      initialMomentum,
      finalMomentum,
      force
    }));

    // Generate chart data
    const timeSteps = 20;
    const chartDataPoints: ChartData[] = [];
    
    for (let i = 0; i <= timeSteps; i++) {
      const time = (i / timeSteps) * data.timeInterval;
      const velocity = data.initialVelocity + (data.finalVelocity - data.initialVelocity) * (i / timeSteps);
      const momentum = data.mass * velocity;
      const currentForce = force; // Constant force assumption
      
      chartDataPoints.push({
        time: Math.round(time * 100) / 100,
        velocity: Math.round(velocity * 100) / 100,
        momentum: Math.round(momentum * 100) / 100,
        force: Math.round(currentForce * 100) / 100
      });
    }
    
    setChartData(chartDataPoints);
    setIsCalculated(true);
  };

  // Copy to clipboard
  const copyToClipboard = (content: string) => {
    navigator.clipboard.writeText(content);
  };

  // Clear all
  const clearAll = () => {
    setData({
      mass: initialMass,
      initialVelocity: 0,
      finalVelocity: initialVelocity,
      timeInterval: initialTime,
      force: 0,
      impulse: 0,
      momentumChange: 0,
      initialMomentum: 0,
      finalMomentum: 0
    });
    setChartData([]);
    setIsCalculated(false);
  };

  // Custom tooltips
  const VelocityTooltip = ({ active, payload, label }: {
    active?: boolean;
    payload?: Array<{ value: number }>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Time: {label} s</p>
          <p className="text-sm">
            Velocity: <span className="font-medium">{payload[0].value} m/s</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const MomentumTooltip = ({ active, payload, label }: {
    active?: boolean;
    payload?: Array<{ value: number }>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Time: {label} s</p>
          <p className="text-sm">
            Momentum: <span className="font-medium">{payload[0].value} kg⋅m/s</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const ForceTooltip = ({ active, payload, label }: {
    active?: boolean;
    payload?: Array<{ value: number }>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Time: {label} s</p>
          <p className="text-sm">
            Force: <span className="font-medium">{payload[0].value} N</span>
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
            <h3 className="card-title">Impulse and Momentum Calculator</h3>
            <p className="text-base-content/70">Calculate impulse, momentum change, and force using mass and velocity data</p>
            
            {/* Mass */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Mass (kg)</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={data.mass}
                onChange={(e) => setData({ ...data, mass: Number(e.target.value) })}
                placeholder="Enter mass"
                className="input input-bordered w-full"
                min="0.001"
                step="0.001"
              />
              <div className="mt-2 text-sm text-base-content/50">
                Mass of the object in kilograms
              </div>
            </div>

            {/* Initial Velocity */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Initial Velocity (m/s)</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={data.initialVelocity}
                onChange={(e) => setData({ ...data, initialVelocity: Number(e.target.value) })}
                placeholder="Enter initial velocity"
                className="input input-bordered w-full"
                step="0.1"
              />
              <div className="mt-2 text-sm text-base-content/50">
                Initial velocity of the object
              </div>
            </div>

            {/* Final Velocity */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Final Velocity (m/s)</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={data.finalVelocity}
                onChange={(e) => setData({ ...data, finalVelocity: Number(e.target.value) })}
                placeholder="Enter final velocity"
                className="input input-bordered w-full"
                step="0.1"
              />
              <div className="mt-2 text-sm text-base-content/50">
                Final velocity of the object
              </div>
            </div>

            {/* Time Interval */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Time Interval (s)</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={data.timeInterval}
                onChange={(e) => setData({ ...data, timeInterval: Number(e.target.value) })}
                placeholder="Enter time interval"
                className="input input-bordered w-full"
                min="0.001"
                step="0.001"
              />
              <div className="mt-2 text-sm text-base-content/50">
                Time over which the velocity change occurs
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Mass: ${data.mass} kg\nInitial Velocity: ${data.initialVelocity} m/s\nFinal Velocity: ${data.finalVelocity} m/s\nTime Interval: ${data.timeInterval} s\nImpulse: ${data.impulse.toFixed(3)} N⋅s\nMomentum Change: ${data.momentumChange.toFixed(3)} kg⋅m/s\nForce: ${data.force.toFixed(3)} N`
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
                onClick={calculateImpulseMomentum}
                className="btn btn-primary w-full btn-lg"
                disabled={data.mass <= 0 || data.timeInterval <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Impulse & Momentum
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter object details and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Results Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Initial Momentum:</span>
                    <span className="font-bold text-lg text-primary">{data.initialMomentum.toFixed(3)} kg⋅m/s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Final Momentum:</span>
                    <span className="font-semibold">{data.finalMomentum.toFixed(3)} kg⋅m/s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Momentum Change:</span>
                    <span className="font-semibold text-warning">{data.momentumChange.toFixed(3)} kg⋅m/s</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Impulse:</span>
                    <span className="font-semibold text-success">{data.impulse.toFixed(3)} N⋅s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Force:</span>
                    <span className="font-semibold text-info">{data.force.toFixed(3)} N</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Time Interval:</span>
                    <span className="font-semibold">{data.timeInterval} s</span>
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
                      onClick={() => setActiveChart('velocity')}
                      className={`btn btn-xs ${activeChart === 'velocity' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Velocity
                    </button>
                    <button
                      onClick={() => setActiveChart('momentum')}
                      className={`btn btn-xs ${activeChart === 'momentum' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Momentum
                    </button>
                    <button
                      onClick={() => setActiveChart('force')}
                      className={`btn btn-xs ${activeChart === 'force' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Force
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {activeChart === 'velocity' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={chartData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="time" />
                        <YAxis />
                        <Tooltip content={<VelocityTooltip />} />
                        <Line type="monotone" dataKey="velocity" stroke="#8884d8" strokeWidth={2} dot={false} />
                        <Legend />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'momentum' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={chartData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="time" />
                        <YAxis />
                        <Tooltip content={<MomentumTooltip />} />
                        <Line type="monotone" dataKey="momentum" stroke="#82ca9d" strokeWidth={2} dot={false} />
                        <Legend />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'force' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={chartData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="time" />
                        <YAxis />
                        <Tooltip content={<ForceTooltip />} />
                        <Area type="monotone" dataKey="force" stroke="#ffc658" fill="#ffc658" />
                        <Legend />
                      </AreaChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Physics Explanation */}
      {isCalculated && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Physics Explanation</h3>
            <div className="space-y-3 text-sm">
              <div className="bg-base-200/50 p-3 rounded-lg">
                <h4 className="font-semibold mb-2">Impulse-Momentum Theorem</h4>
                <p className="text-base-content/80">
                  The impulse-momentum theorem states that the impulse applied to an object equals the change in momentum of that object:
                </p>
                <p className="font-mono text-primary mt-2">J = Δp = m(v_f - v_i)</p>
                <p className="text-base-content/70 mt-2">
                  Where J is impulse, Δp is momentum change, m is mass, v_f is final velocity, and v_i is initial velocity.
                </p>
              </div>
              
              <div className="bg-base-200/50 p-3 rounded-lg">
                <h4 className="font-semibold mb-2">Force and Impulse</h4>
                <p className="text-base-content/80">
                  Impulse can also be calculated using force and time:
                </p>
                <p className="font-mono text-primary mt-2">J = F × Δt</p>
                <p className="text-base-content/70 mt-2">
                  Where F is the average force and Δt is the time interval.
                </p>
              </div>
              
              <div className="bg-base-200/50 p-3 rounded-lg">
                <h4 className="font-semibold mb-2">Key Relationships</h4>
                <ul className="list-disc list-inside text-base-content/80 space-y-1">
                  <li>Momentum (p) = mass × velocity</li>
                  <li>Impulse (J) = force × time = change in momentum</li>
                  <li>Force (F) = impulse ÷ time interval</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}