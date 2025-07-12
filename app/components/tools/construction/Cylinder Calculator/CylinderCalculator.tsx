"use client";

import { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

const CylinderCalculator = () => {
  // --- State Management ---
  const [radius, setRadius] = useState<number>(5); // in units
  const [height, setHeight] = useState<number>(10); // in units

  // Outputs
  const [baseArea, setBaseArea] = useState<string | null>(null);
  const [lateralSurfaceArea, setLateralSurfaceArea] = useState<string | null>(null);
  const [totalSurfaceArea, setTotalSurfaceArea] = useState<string | null>(null);
  const [volume, setVolume] = useState<string | null>(null);
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateCylinderProperties = () => {
    setError('');
    setIsCalculated(false);

    // Input validation
    if (radius <= 0 || height <= 0) {
      setError('Radius and height must be positive numbers.');
      return;
    }

    const r = radius;
    const h = height;

    const calculatedBaseArea = Math.PI * r * r;
    const calculatedLateralSurfaceArea = 2 * Math.PI * r * h;
    const calculatedTotalSurfaceArea = (2 * calculatedBaseArea) + calculatedLateralSurfaceArea;
    const calculatedVolume = calculatedBaseArea * h;

    setBaseArea(calculatedBaseArea.toFixed(2));
    setLateralSurfaceArea(calculatedLateralSurfaceArea.toFixed(2));
    setTotalSurfaceArea(calculatedTotalSurfaceArea.toFixed(2));
    setVolume(calculatedVolume.toFixed(2));
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated || !baseArea || !lateralSurfaceArea || !totalSurfaceArea || !volume) return [];
    return [
      { name: 'Base Area', value: Number(baseArea), color: 'hsl(var(--p))' },
      { name: 'Lateral Surface Area', value: Number(lateralSurfaceArea), color: 'hsl(var(--s))' },
      { name: 'Total Surface Area', value: Number(totalSurfaceArea), color: 'hsl(var(--a))' },
      { name: 'Volume', value: Number(volume), color: 'hsl(var(--nf))' },
    ];
  }, [isCalculated, baseArea, lateralSurfaceArea, totalSurfaceArea, volume]);

  // --- UI Helper Functions ---
  const clearAll = () => {
    setRadius(5);
    setHeight(10);
    setBaseArea(null);
    setLateralSurfaceArea(null);
    setTotalSurfaceArea(null);
    setVolume(null);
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
            <h2 className="card-title">Cylinder Dimensions</h2>
            
            {/* Radius */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Radius (units)</span>
              </label>
              <input 
                type="number" 
                value={radius} 
                onChange={(e) => setRadius(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 5" 
                min="0"
              />
            </div>

            {/* Height */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Height (units)</span>
              </label>
              <input 
                type="number" 
                value={height} 
                onChange={(e) => setHeight(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 10" 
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
                  <p>This calculator determines the base area, lateral surface area, total surface area, and volume of a right circular cylinder.</p>
                  <ul className="list-disc list-inside">
                    <li><strong>Radius (r):</strong> The radius of the circular base.</li>
                    <li><strong>Height (h):</strong> The perpendicular distance between the two circular bases.</li>
                    <li><strong>Base Area:</strong> Area of one circular base (πr²).</li>
                    <li><strong>Lateral Surface Area:</strong> Area of the curved side (2πrh).</li>
                    <li><strong>Total Surface Area:</strong> Sum of the areas of the two bases and the lateral surface (2πr² + 2πrh).</li>
                    <li><strong>Volume:</strong> The space occupied by the cylinder (πr²h).</li>
                  </ul>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Formulas are used to derive all properties from the given radius and height.</p>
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
              <button onClick={calculateCylinderProperties} className="btn btn-primary w-full btn-lg">
                Calculate Cylinder Properties
              </button>
              {error && <p className="text-sm text-error text-center mt-2">Error: {error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter radius and height to calculate cylinder properties</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculated Cylinder Properties</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Base Area:</span>
                    <span className="font-bold text-primary">{baseArea} sq units</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Lateral Surface Area:</span>
                    <span className="font-bold text-accent">{lateralSurfaceArea} sq units</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Surface Area:</span>
                    <span className="font-bold text-info">{totalSurfaceArea} sq units</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Volume:</span>
                    <span className="font-bold text-warning">{volume} cubic units</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Cylinder Properties Visualization</h3>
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

export default CylinderCalculator;