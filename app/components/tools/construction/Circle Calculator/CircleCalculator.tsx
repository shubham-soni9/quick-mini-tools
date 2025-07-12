"use client";

import { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

const CircleCalculator = () => {
  // --- State Management ---
  const [inputValue, setInputValue] = useState<number>(5);
  const [inputUnit, setInputUnit] = useState<'radius' | 'diameter' | 'area' | 'circumference'>('radius');

  // Outputs
  const [radius, setRadius] = useState<string | null>(null);
  const [diameter, setDiameter] = useState<string | null>(null);
  const [area, setArea] = useState<string | null>(null);
  const [circumference, setCircumference] = useState<string | null>(null);
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateCircleProperties = () => {
    setError('');
    setIsCalculated(false);

    if (inputValue <= 0) {
      setError('Input value must be a positive number.');
      return;
    }

    let r: number;
    switch (inputUnit) {
      case 'radius':
        r = inputValue;
        break;
      case 'diameter':
        r = inputValue / 2;
        break;
      case 'area':
        r = Math.sqrt(inputValue / Math.PI);
        break;
      case 'circumference':
        r = inputValue / (2 * Math.PI);
        break;
      default:
        setError('Invalid input unit.');
        return;
    }

    if (isNaN(r) || r <= 0) {
      setError('Invalid input. Please ensure the value can form a real circle.');
      return;
    }

    setRadius(r.toFixed(2));
    setDiameter((r * 2).toFixed(2));
    setArea((Math.PI * r * r).toFixed(2));
    setCircumference((2 * Math.PI * r).toFixed(2));
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated || !radius || !diameter || !area || !circumference) return [];
    return [
      { name: 'Radius', value: Number(radius), color: 'hsl(var(--p))' },
      { name: 'Diameter', value: Number(diameter), color: 'hsl(var(--s))' },
      { name: 'Area', value: Number(area), color: 'hsl(var(--a))' },
      { name: 'Circumference', value: Number(circumference), color: 'hsl(var(--nf))' },
    ];
  }, [isCalculated, radius, diameter, area, circumference]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setInputValue(5);
    setInputUnit('radius');
    setRadius(null);
    setDiameter(null);
    setArea(null);
    setCircumference(null);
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
            <h2 className="card-title">Circle Input</h2>
            
            {/* Input Value */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Enter Value</span>
              </label>
              <input 
                type="number" 
                value={inputValue} 
                onChange={(e) => setInputValue(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 5" 
                min="0"
              />
            </div>

            {/* Input Unit */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Select Input Type</span>
              </label>
              <select 
                value={inputUnit} 
                onChange={(e) => setInputUnit(e.target.value as 'radius' | 'diameter' | 'area' | 'circumference')} 
                className="select select-bordered w-full"
              >
                <option value="radius">Radius</option>
                <option value="diameter">Diameter</option>
                <option value="area">Area</option>
                <option value="circumference">Circumference</option>
              </select>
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
                  <p>This calculator determines the radius, diameter, area, and circumference of a circle based on a single known value.</p>
                  <ul className="list-disc list-inside">
                    <li><strong>Radius (r):</strong> Distance from the center to any point on the circle.</li>
                    <li><strong>Diameter (d):</strong> Distance across the circle through its center (d = 2r).</li>
                    <li><strong>Area (A):</strong> The space enclosed by the circle (A = πr²).</li>
                    <li><strong>Circumference (C):</strong> The distance around the circle (C = 2πr or C = πd).</li>
                    <li><strong>π (Pi):</strong> A mathematical constant approximately equal to 3.14159.</li>
                  </ul>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Formulas are used to derive all properties from the given input.</p>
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
              <button onClick={calculateCircleProperties} className="btn btn-primary w-full btn-lg">
                Calculate Circle Properties
              </button>
              {error && <p className="text-sm text-error text-center mt-2">Error: {error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter a value and select its type to calculate circle properties</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculated Circle Properties</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Radius:</span>
                    <span className="font-bold text-primary">{radius} units</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Diameter:</span>
                    <span className="font-bold text-accent">{diameter} units</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Area:</span>
                    <span className="font-bold text-info">{area} sq units</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Circumference:</span>
                    <span className="font-bold text-warning">{circumference} units</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Circle Properties Visualization</h3>
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip formatter={(value: number) => `${value.toLocaleString()}`} />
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

export default CircleCalculator;