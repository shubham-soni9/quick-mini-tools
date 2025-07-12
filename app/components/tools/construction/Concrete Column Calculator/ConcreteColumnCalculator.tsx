"use client";

import { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

const ConcreteColumnCalculator = () => {
  // --- State Management ---
  const [columnShape, setColumnShape] = useState<'circular' | 'rectangular'>('circular');
  const [diameter, setDiameter] = useState<number>(12); // in inches (for circular)
  const [length, setLength] = useState<number>(12); // in inches (for rectangular)
  const [width, setWidth] = useState<number>(12); // in inches (for rectangular)
  const [height, setHeight] = useState<number>(8); // in feet
  const [concreteDensity, setConcreteDensity] = useState<number>(150); // in lbs/cubic foot

  // Outputs
  const [volumeCubicFeet, setVolumeCubicFeet] = useState<string | null>(null);
  const [volumeCubicYards, setVolumeCubicYards] = useState<string | null>(null);
  const [weightLbs, setWeightLbs] = useState<string | null>(null);
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateColumnProperties = () => {
    setError('');
    setIsCalculated(false);

    let calculatedVolumeCubicFeet = 0;

    // Input validation and volume calculation based on column shape
    if (height <= 0 || concreteDensity <= 0) {
      setError('Height and concrete density must be positive numbers.');
      return;
    }

    const heightFt = height; // Height is already in feet

    if (columnShape === 'circular') {
      if (diameter <= 0) {
        setError('Diameter must be a positive number for a circular column.');
        return;
      }
      const radiusFt = (diameter / 2) / 12; // Convert inches to feet
      calculatedVolumeCubicFeet = Math.PI * radiusFt * radiusFt * heightFt;
    } else { // rectangular
      if (length <= 0 || width <= 0) {
        setError('Length and width must be positive numbers for a rectangular column.');
        return;
      }
      const lengthFt = length / 12; // Convert inches to feet
      const widthFt = width / 12; // Convert inches to feet
      calculatedVolumeCubicFeet = lengthFt * widthFt * heightFt;
    }

    const finalVolumeCubicYards = calculatedVolumeCubicFeet / 27; // 1 cubic yard = 27 cubic feet
    const finalWeightLbs = calculatedVolumeCubicFeet * concreteDensity;

    setVolumeCubicFeet(calculatedVolumeCubicFeet.toFixed(2));
    setVolumeCubicYards(finalVolumeCubicYards.toFixed(2));
    setWeightLbs(finalWeightLbs.toFixed(2));
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated || !volumeCubicFeet || !weightLbs) return [];
    return [
      { name: 'Volume (Cubic Feet)', value: Number(volumeCubicFeet), color: 'hsl(var(--p))' },
      { name: 'Weight (lbs)', value: Number(weightLbs), color: 'hsl(var(--s))' },
    ];
  }, [isCalculated, volumeCubicFeet, weightLbs]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setColumnShape('circular');
    setDiameter(12);
    setLength(12);
    setWidth(12);
    setHeight(8);
    setConcreteDensity(150);
    setVolumeCubicFeet(null);
    setVolumeCubicYards(null);
    setWeightLbs(null);
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Column Dimensions & Material</h2>
            
            {/* Column Shape */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Column Shape</span>
              </label>
              <select 
                value={columnShape} 
                onChange={(e) => setColumnShape(e.target.value as 'circular' | 'rectangular')} 
                className="select select-bordered w-full"
              >
                <option value="circular">Circular</option>
                <option value="rectangular">Rectangular</option>
              </select>
            </div>

            {/* Circular Column Inputs */}
            {columnShape === 'circular' && (
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Diameter (inches)</span>
                </label>
                <input 
                  type="number" 
                  value={diameter} 
                  onChange={(e) => setDiameter(Number(e.target.value))} 
                  className="input input-bordered w-full" 
                  placeholder="e.g., 12" 
                  min="0"
                />
              </div>
            )}

            {/* Rectangular Column Inputs */}
            {columnShape === 'rectangular' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium">Length (inches)</span>
                  </label>
                  <input 
                    type="number" 
                    value={length} 
                    onChange={(e) => setLength(Number(e.target.value))} 
                    className="input input-bordered w-full" 
                    placeholder="e.g., 12" 
                    min="0"
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium">Width (inches)</span>
                  </label>
                  <input 
                    type="number" 
                    value={width} 
                    onChange={(e) => setWidth(Number(e.target.value))} 
                    className="input input-bordered w-full" 
                    placeholder="e.g., 12" 
                    min="0"
                  />
                </div>
              </div>
            )}

            {/* Common Height Input */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Height (feet)</span>
              </label>
              <input 
                type="number" 
                value={height} 
                onChange={(e) => setHeight(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 8" 
                min="0"
              />
            </div>

            {/* Concrete Density */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Concrete Density (lbs/cubic foot)</span>
                <span className="label-text-alt text-base-content/60">Typically 145-150 lbs/cu ft</span>
              </label>
              <input 
                type="number" 
                value={concreteDensity} 
                onChange={(e) => setConcreteDensity(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 150" 
                min="0"
              />
            </div>
            
            {/* Action Buttons */}
            <div className="flex justify-end">
              <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                Clear All
              </button>
            </div>

            {/* About Section */}
            <div className="py-2">
              <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start px-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
                About this tool
              </button>
              {showAbout && (
                <div className="text-sm text-base-content/70 p-2 space-y-2">
                  <p>This calculator determines the volume and weight of concrete needed for circular or rectangular columns.</p>
                  <ul className="list-disc list-inside">
                    <li><strong>Volume:</strong> Calculated based on the column's shape and dimensions.</li>
                    <li><strong>Weight:</strong> Calculated using the volume and the specified concrete density.</li>
                    <li><strong>Units:</strong> Inputs in inches and feet, converted internally for consistent calculations.</li>
                  </ul>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Volume (circular) = π × (Diameter/2)² × Height</p>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Volume (rectangular) = Length × Width × Height</p>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Weight = Volume (cubic feet) × Density</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Charts */}
        <div className="flex-1 space-y-4 lg:pl-4">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateColumnProperties} className="btn btn-primary w-full btn-lg">
                Calculate Column Properties
              </button>
              {error && <p className="text-sm text-error text-center mt-2">Error: {error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter column details to calculate its volume and weight</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculated Column Properties</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Volume (Cubic Feet):</span>
                    <span className="font-bold text-primary">{volumeCubicFeet} cu ft</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Volume (Cubic Yards):</span>
                    <span className="font-bold text-accent">{volumeCubicYards} cu yards</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Estimated Weight:</span>
                    <span className="font-bold text-info">{weightLbs} lbs</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Volume & Weight Visualization</h3>
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip formatter={(value: number, name: string) => name === 'Weight (lbs)' ? `${value.toLocaleString()} lbs` : `${value.toLocaleString()} cu ft`} />
                      <Legend />
                      <Bar dataKey="value" name="Value">
                        {
                          chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))
                        }
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ConcreteColumnCalculator;