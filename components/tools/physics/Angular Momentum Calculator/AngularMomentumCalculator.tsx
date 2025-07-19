"use client";

import { useState, useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Cell
} from 'recharts';

// Main Component for the Angular Momentum Calculator
type AngularMomentumCalculatorProps = {
  initialMomentOfInertia?: number;
  initialAngularVelocity?: number;
  initialMass?: number;
  initialLinearVelocity?: number;
};

export default function AngularMomentumCalculator({
  initialMomentOfInertia = 25,
  initialAngularVelocity = 10,
  initialMass = 50,
  initialLinearVelocity = 5,
}: AngularMomentumCalculatorProps) {
  // --- State Management ---
  // Inputs for Angular Momentum
  const [momentOfInertia, setMomentOfInertia] = useState<number>(initialMomentOfInertia); // in kg·m²
  const [angularVelocity, setAngularVelocity] = useState<number>(initialAngularVelocity); // in rad/s

  // Inputs for Linear Momentum (for comparison)
  const [mass, setMass] = useState<number>(initialMass); // in kg
  const [linearVelocity, setLinearVelocity] = useState<number>(initialLinearVelocity); // in m/s

  // Outputs
  const [results, setResults] = useState({
    angularMomentum: 0,
    linearMomentum: 0,
  });

  // Chart data state - stores the values used for calculation
  const [chartCalculationData, setChartCalculationData] = useState({
    momentOfInertia: initialMomentOfInertia,
    angularVelocity: initialAngularVelocity,
  });

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'comparison' | 'relation'>('comparison');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateMomentum = () => {
    // Validate inputs
    if (momentOfInertia < 0 || angularVelocity < 0 || mass < 0 || linearVelocity < 0) {
      setIsCalculated(false);
      return;
    }

    // Angular Momentum formula: L = I * ω
    const angularL = momentOfInertia * angularVelocity;

    // Linear Momentum formula: p = m * v
    const linearP = mass * linearVelocity;

    setResults({
      angularMomentum: angularL,
      linearMomentum: linearP,
    });
    
    // Store the values used for calculation to prevent chart updates on input changes
    setChartCalculationData({
      momentOfInertia: momentOfInertia,
      angularVelocity: angularVelocity,
    });
    
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const comparisonData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Angular Momentum (L)', value: parseFloat(results.angularMomentum.toFixed(2)) },
      { name: 'Linear Momentum (p)', value: parseFloat(results.linearMomentum.toFixed(2)) },
    ];
  }, [isCalculated, results]);

  const relationData = useMemo(() => {
    if(!isCalculated) return [];
    const data = [];
    const points = 10;
    // Vary angular velocity from 0 to the input value * 1.5
    const maxVelocity = chartCalculationData.angularVelocity * 1.5;
    
    for(let i = 0; i <= points; i++) {
        const v = (i / points) * maxVelocity;
        data.push({
            velocity: parseFloat(v.toFixed(2)),
            momentum: parseFloat((chartCalculationData.momentOfInertia * v).toFixed(2)),
        });
    }
    return data;
  }, [isCalculated, chartCalculationData]);

  // Typed tooltips
  const ComparisonTooltip = ({
    active,
    payload,
    label
  }: {
    active?: boolean;
    payload?: Array<{value: number, name: string}>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-3 shadow-md rounded-md border border-gray-200 bg-base-100">
          <p className="font-semibold">{label}</p>
          <p className="text-sm text-info">
            {`${payload[0].value.toFixed(3)} ${payload[0].name.includes('Angular') ? 'kg·m²/s' : 'kg·m/s'}`}
          </p>
        </div>
      );
    }
    return null;
  };

  const RelationTooltip = ({
    active,
    payload,
    label
  }: {
    active?: boolean;
    payload?: Array<{value: number, payload: {velocity: number}}>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-3 shadow-md rounded-md border border-gray-200 bg-base-100">
          <p className="font-semibold">{`ω = ${payload[0].payload.velocity.toFixed(3)} rad/s`}</p>
          <p className="text-sm text-info">
            {`L = ${payload[0].value.toFixed(3)} kg·m²/s`}
          </p>
        </div>
      );
    }
    return null;
  };

  // Consolidated input handler
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const numericValue = Number(value);
    
    if (name === 'momentOfInertia') setMomentOfInertia(numericValue);
    else if (name === 'angularVelocity') setAngularVelocity(numericValue);
    else if (name === 'mass') setMass(numericValue);
    else if (name === 'linearVelocity') setLinearVelocity(numericValue);
  };

  // --- UI Helper Functions ---
  const clearAll = () => {
    setMomentOfInertia(initialMomentOfInertia);
    setAngularVelocity(initialAngularVelocity);
    setMass(initialMass);
    setLinearVelocity(initialLinearVelocity);
    setResults({ angularMomentum: 0, linearMomentum: 0 });
    setChartCalculationData({
      momentOfInertia: initialMomentOfInertia,
      angularVelocity: initialAngularVelocity,
    });
    setIsCalculated(false);
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Input Parameters</h2>
            
            <div className="p-4 rounded-md border border-base-300">
                <h3 className="font-medium mb-2">For Angular Momentum (L)</h3>
                <div className="form-control">
                  <label className="label"><span className="label-text">Moment of Inertia (I)</span></label>
                  <div className="join w-full">
                    <input type="number" value={momentOfInertia} onChange={handleInputChange} name="momentOfInertia" className="input input-bordered join-item w-full"/>
                    <span className="join-item btn btn-ghost mr-2">kg·m²</span>
                  </div>
                </div>
                <div className="form-control mt-2">
                  <label className="label"><span className="label-text">Angular Velocity (ω)</span></label>
                  <div className="join w-full">
                    <input type="number" value={angularVelocity} onChange={handleInputChange} name="angularVelocity" className="input input-bordered join-item w-full"/>
                    <span className="join-item btn btn-ghost mr-2">rad/s</span>
                  </div>
                </div>
            </div>

            <div className="p-4 rounded-md border border-base-300">
                 <h3 className="font-medium mb-2">For Linear Momentum (p)</h3>
                <div className="form-control">
                  <label className="label"><span className="label-text">Mass (m)</span></label>
                  <div className="join w-full">
                    <input type="number" value={mass} onChange={handleInputChange} name="mass" className="input input-bordered join-item w-full"/>
                    <span className="join-item btn btn-ghost mr-2">kg</span>
                  </div>
                </div>
                <div className="form-control mt-2">
                  <label className="label"><span className="label-text">Linear Velocity (v)</span></label>
                  <div className="join w-full">
                    <input type="number" value={linearVelocity} onChange={handleInputChange} name="linearVelocity" className="input input-bordered join-item w-full"/>
                    <span className="join-item btn btn-ghost mr-2">m/s</span>
                  </div>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Clear All
                </button>
            </div>

            {/* About Section */}
            <div className="form-control">
              <div className="mb-2 mt-[-0.5rem]">
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start pl-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    About this tool
                </button>
              </div>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>This calculator computes angular momentum, the rotational equivalent of linear momentum. [1, 2, 4] It is a conserved quantity, meaning it remains constant unless an external torque acts on the system. [2, 3]</p>
                        <ul className="list-disc list-inside">
                            <li><strong>Angular Momentum (L):</strong> The product of an object's moment of inertia and its angular velocity. [1]</li>
                            <li><strong>Linear Momentum (p):</strong> The product of an object's mass and its linear velocity. [1]</li>
                        </ul>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">L = I × ω</p>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">p = m × v</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Charts */}
        <div className="flex-1 flex flex-col gap-4">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateMomentum} className="btn btn-primary w-full btn-lg">
                 Calculate
              </button>
              {!isCalculated && <p className="text-sm text-base-content/60 text-center mt-2">Enter parameters and click Calculate</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Angular Momentum (L):</span>
                    <span className="font-bold text-primary">{results.angularMomentum.toFixed(3)} kg·m²/s</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Linear Momentum (p):</span>
                    <span className="font-semibold">{results.linearMomentum.toFixed(3)} kg·m/s</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                 <div className="tabs tabs-boxed">
                    <a className={`tab ${activeChart === 'comparison' ? 'tab-active' : ''}`} onClick={() => setActiveChart('comparison')}>Momentum Comparison</a> 
                    <a className={`tab ${activeChart === 'relation' ? 'tab-active' : ''}`} onClick={() => setActiveChart('relation')}>L vs. ω Relation</a>
                  </div>
                
                <div className="h-72 mt-4">
                   {activeChart === 'comparison' && (
                     <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={comparisonData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip content={<ComparisonTooltip />} />
                            <Bar dataKey="value" name="Momentum Value">
                                {comparisonData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={index === 0 ? '#8884d8' : '#82ca9d'} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                   )}
                   {activeChart === 'relation' && (
                     <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={relationData} margin={{ top: 5, right: 30, left: 0, bottom: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="velocity" unit=" rad/s" name="Angular Velocity" label={{ value: 'Angular Velocity (rad/s)', position: 'insideBottom', offset: -10 }}/>
                            <YAxis unit=" kg·m²/s" name="Angular Momentum" label={{ value: 'Angular Momentum', angle: -90, position: 'insideLeft' }}/>
                            <Tooltip content={<RelationTooltip />} />
                            <Line type="monotone" dataKey="momentum" name="Angular Momentum (L)" stroke="#ff7300" strokeWidth={2} dot={false} />
                        </LineChart>
                    </ResponsiveContainer>
                   )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}