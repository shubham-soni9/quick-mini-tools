"use client";

import { useState, useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie
} from 'recharts';

// Define types for different shapes and their parameters
type ShapeType = 'solid_sphere' | 'hollow_sphere' | 'solid_cylinder' | 'hollow_cylinder' | 'thin_rod_center' | 'thin_rod_end';

interface ShapeParams {
  mass: number;
  radius?: number;
  innerRadius?: number;
  length?: number;
}

type MomentOfInertiaCalculatorProps = {
  initialMass?: number;
  initialRadius?: number;
};

export default function MomentOfInertiaCalculator({ 
  initialMass = 10,
  initialRadius = 0.5
}: MomentOfInertiaCalculatorProps) {
  // --- State Management ---
  // Inputs
  const [shape, setShape] = useState<ShapeType>('solid_sphere');
  const [params, setParams] = useState<ShapeParams>({ mass: initialMass, radius: initialRadius });

  // Outputs
  const [momentOfInertia, setMomentOfInertia] = useState<number | null>(null);

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'comparison' | 'distribution'>('comparison');
  const [showAbout, setShowAbout] = useState(true);

  // --- Calculation Logic ---
  const calculateMomentOfInertia = () => {
    const { mass, radius, innerRadius, length } = params;

    if (mass <= 0) {
      setIsCalculated(false);
      return;
    }

    let I = 0;
    switch (shape) {
      case 'solid_sphere':
        if (radius && radius > 0) I = (2 / 5) * mass * radius * radius;
        break;
      case 'hollow_sphere':
        if (radius && radius > 0) I = (2 / 3) * mass * radius * radius;
        break;
      case 'solid_cylinder':
        if (radius && radius > 0) I = (1 / 2) * mass * radius * radius;
        break;
      case 'hollow_cylinder':
        if (radius && innerRadius && radius > innerRadius) {
          I = (1 / 2) * mass * (radius * radius + innerRadius * innerRadius);
        }
        break;
      case 'thin_rod_center':
        if (length && length > 0) I = (1 / 12) * mass * length * length;
        break;
      case 'thin_rod_end':
        if (length && length > 0) I = (1 / 3) * mass * length * length;
        break;
      default:
        I = 0;
    }

    setMomentOfInertia(I);
    setIsCalculated(I > 0);
  };

  // --- Data for Charts (Memoized) ---
  const comparisonData = useMemo(() => {
    if (!isCalculated || momentOfInertia === null) return [];
    
    // Compare with other common shapes using the same mass
    const mass = params.mass;
    const radius = params.radius || 0.5;
    const length = params.length || 1;

    return [
      { name: 'Solid Sphere', I: (2/5) * mass * radius * radius },
      { name: 'Solid Cylinder', I: (1/2) * mass * radius * radius },
      { name: 'Hollow Sphere', I: (2/3) * mass * radius * radius },
      { name: 'Rod (Center)', I: (1/12) * mass * length * length },
      { name: 'Rod (End)', I: (1/3) * mass * length * length },
    ].sort((a,b) => a.I - b.I);

  }, [isCalculated, momentOfInertia, params]);
  
  const distributionData = useMemo(() => {
    if (!isCalculated || momentOfInertia === null) return [];
     const formulaCoefficient = momentOfInertia / (params.mass * (params.radius || params.length || 1)**2);
    return [
        { name: 'Mass Component', value: params.mass },
        { name: 'Distribution Component (Shape & Radius²)', value: (params.radius || params.length || 1)**2 },
        { name: 'Formula Constant', value: formulaCoefficient }
    ];
  }, [isCalculated, momentOfInertia, params]);


  // --- UI Helper Functions ---
  const handleParamChange = (field: keyof ShapeParams, value: number) => {
    setParams(prev => ({ ...prev, [field]: value }));
  };
  
  const clearAll = () => {
    setShape('solid_sphere');
    setParams({ mass: initialMass, radius: initialRadius });
    setMomentOfInertia(null);
    setIsCalculated(false);
  };
  
  const getShapeName = (key: ShapeType) => {
      const names = {
          solid_sphere: 'Solid Sphere (about center)',
          hollow_sphere: 'Thin-walled Hollow Sphere (about center)',
          solid_cylinder: 'Solid Cylinder (about central axis)',
          hollow_cylinder: 'Hollow Cylinder (about central axis)',
          thin_rod_center: 'Thin Rod (about center)',
          thin_rod_end: 'Thin Rod (about end)',
      };
      return names[key];
  }
  
  const renderInputs = () => {
    switch (shape) {
      case 'solid_sphere':
      case 'hollow_sphere':
      case 'solid_cylinder':
        return (
          <div className="form-control">
            <label className="label"><span className="label-text font-medium">Radius (m)</span></label>
            <input type="number" value={params.radius || ''} onChange={(e) => handleParamChange('radius', Number(e.target.value))} className="input input-bordered w-full" />
          </div>
        );
      case 'hollow_cylinder':
        return (
          <>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Outer Radius (m)</span></label>
              <input type="number" value={params.radius || ''} onChange={(e) => handleParamChange('radius', Number(e.target.value))} className="input input-bordered w-full" />
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Inner Radius (m)</span></label>
              <input type="number" value={params.innerRadius || ''} onChange={(e) => handleParamChange('innerRadius', Number(e.target.value))} className="input input-bordered w-full" />
            </div>
          </>
        );
      case 'thin_rod_center':
      case 'thin_rod_end':
        return (
          <div className="form-control">
            <label className="label"><span className="label-text font-medium">Length (m)</span></label>
            <input type="number" value={params.length || ''} onChange={(e) => handleParamChange('length', Number(e.target.value))} className="input input-bordered w-full" />
          </div>
        );
      default:
        return null;
    }
  };

  const formulaMap: Record<ShapeType, string> = {
    solid_sphere: "I = (2/5)MR²",
    hollow_sphere: "I = (2/3)MR²",
    solid_cylinder: "I = (1/2)MR²",
    hollow_cylinder: "I = (1/2)M(R₁² + R₂²)",
    thin_rod_center: "I = (1/12)ML²",
    thin_rod_end: "I = (1/3)ML²",
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Object Properties</h2>
            
            {/* Shape Selection */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Shape</span></label>
              <select value={shape} onChange={(e) => { setShape(e.target.value as ShapeType); setIsCalculated(false); }} className="select select-bordered w-full">
                <option value="solid_sphere">Solid Sphere</option>
                <option value="hollow_sphere">Hollow Sphere</option>
                <option value="solid_cylinder">Solid Cylinder</option>
                <option value="hollow_cylinder">Hollow Cylinder</option>
                <option value="thin_rod_center">Thin Rod (about center)</option>
                <option value="thin_rod_end">Thin Rod (about end)</option>
              </select>
            </div>
            
            {/* Mass */}
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Total Mass (kg)</span></label>
              <input type="number" value={params.mass} onChange={(e) => handleParamChange('mass', Number(e.target.value))} className="input input-bordered w-full" />
            </div>

            {/* Dynamic Inputs based on shape */}
            {renderInputs()}

            {/* Action Buttons */}
            <div className="flex justify-end">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Clear All
                </button>
            </div>
            {/* About Section */}
            <div className="form-control">
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                     About this tool
                </button>
                <div className="my-1"></div>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>Moment of Inertia (I) is the rotational equivalent of mass. It quantifies an object's resistance to rotational motion around an axis.</p>
                        <ul className="list-disc list-inside">
                            <li>It depends on the object's <strong>mass</strong>.</li>
                            <li>It depends on the <strong>distribution of that mass</strong> relative to the axis of rotation. The further the mass is from the axis, the higher the moment of inertia.</li>
                        </ul>
                         <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Current Formula: {formulaMap[shape]}</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Charts */}
        <div className="flex-1 space-y-4 lg:ml-4">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateMomentOfInertia} className="btn btn-primary w-full btn-lg">
                 Calculate Moment of Inertia
              </button>
              {!isCalculated && <p className="text-sm text-base-content/60 text-center mt-2">Enter properties and click Calculate</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && momentOfInertia !== null && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Result</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Moment of Inertia (I):</span>
                    <span className="font-bold text-primary">{momentOfInertia.toFixed(4)} kg·m²</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Object Shape:</span>
                    <span className="font-semibold">{getShapeName(shape)}</span>
                  </div>
                   <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Mass:</span>
                    <span className="font-semibold">{params.mass} kg</span>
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
                    <a className={`tab ${activeChart === 'comparison' ? 'tab-active' : ''}`} onClick={() => setActiveChart('comparison')}>Shape Comparison</a> 
                    <a className={`tab ${activeChart === 'distribution' ? 'tab-active' : ''}`} onClick={() => setActiveChart('distribution')}>Factor Distribution</a>
                  </div>
                
                <div className="h-72 mt-4">
                  {activeChart === 'comparison' && (
                     <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={comparisonData} layout="vertical" margin={{ top: 5, right: 20, left: 30, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" />
                        <YAxis dataKey="name" type="category" width={100} />
                        <Tooltip formatter={(value: number) => `${value.toFixed(4)} kg·m²`} />
                        <Legend />
                        <Bar dataKey="I" name={`Moment of Inertia (for mass=${params.mass}kg)`} >
                             {comparisonData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.name === getShapeName(shape).split(" (")[0] ? '#1a9e77' : '#d95f02'} />
                            ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  )}

                   {activeChart === 'distribution' && (
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                             <Pie data={distributionData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                                {distributionData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={['#8884d8', '#82ca9d', '#ffc658'][index % 3]} />
                                ))}
                             </Pie>
                             <Tooltip formatter={(value: number) => value.toFixed(2)} />
                             <Legend />
                        </PieChart>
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