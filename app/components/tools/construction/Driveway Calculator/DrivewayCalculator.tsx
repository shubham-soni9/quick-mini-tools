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
  Label
} from 'recharts';

export default function DrivewayCalculator() {
  const [length, setLength] = useState<number>(0); // feet
  const [width, setWidth] = useState<number>(0); // feet
  const [thickness, setThickness] = useState<number>(4); // inches
  const [materialType, setMaterialType] = useState<string>('concrete'); // concrete, asphalt, gravel
  const [wasteFactor, setWasteFactor] = useState<number>(0.05); // 5% waste

  const [results, setResults] = useState({
    area: 0,
    volumeCubicYards: 0,
    materialCost: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateDriveway = () => {
    if (length <= 0 || width <= 0 || thickness <= 0 || wasteFactor < 0) {
      setError('Please enter valid positive numbers for Length, Width, Thickness, and non-negative for Waste Factor.');
      setIsCalculated(false);
      return;
    }

    setError('');

    const areaSqFt = length * width;
    const volumeCubicFeet = areaSqFt * (thickness / 12); // Convert inches to feet
    const volumeCubicYards = volumeCubicFeet / 27; // 1 cubic yard = 27 cubic feet

    let costPerCubicYard = 0;
    if (materialType === 'concrete') {
      costPerCubicYard = 120; // Example: $120 per cubic yard
    } else if (materialType === 'asphalt') {
      costPerCubicYard = 80; // Example: $80 per cubic yard
    } else if (materialType === 'gravel') {
      costPerCubicYard = 40; // Example: $40 per cubic yard
    }

    const materialCost = volumeCubicYards * costPerCubicYard * (1 + wasteFactor);

    setResults({
      area: parseFloat(areaSqFt.toFixed(2)),
      volumeCubicYards: parseFloat(volumeCubicYards.toFixed(2)),
      materialCost: parseFloat(materialCost.toFixed(2)),
    });
    setIsCalculated(true);
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Volume (Cubic Yards)', value: results.volumeCubicYards },
      { name: 'Material Cost ($)', value: results.materialCost },
    ];
  }, [isCalculated, results.volumeCubicYards, results.materialCost]);

  const clearAll = () => {
    setLength(0);
    setWidth(0);
    setThickness(4);
    setMaterialType('concrete');
    setWasteFactor(0.05);
    setResults({
      area: 0,
      volumeCubicYards: 0,
      materialCost: 0,
    });
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Driveway Inputs</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Driveway Length (feet)</span></label>
              <input type="number" value={length} onChange={(e) => setLength(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 50" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Driveway Width (feet)</span></label>
              <input type="number" value={width} onChange={(e) => setWidth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Driveway Thickness (inches)</span></label>
              <input type="number" value={thickness} onChange={(e) => setThickness(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 4" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Material Type</span></label>
              <select className="select select-bordered w-full" value={materialType} onChange={(e) => setMaterialType(e.target.value)}>
                <option value="concrete">Concrete</option>
                <option value="asphalt">Asphalt</option>
                <option value="gravel">Gravel</option>
              </select>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Waste Factor (e.g., 0.05 for 5%)</span></label>
              <input type="number" value={wasteFactor} onChange={(e) => setWasteFactor(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.05" step="0.01" />
              <label className="label">
                <span className="label-text-alt">Additional material needed for cuts, uneven subgrade, etc.</span>
              </label>
            </div>

            <div className="flex justify-end">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Clear All
                </button>
            </div>

            <div className="py-2">
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start px-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    About this tool
                </button>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>This calculator helps estimate the material requirements (volume and cost) for a driveway based on its dimensions, thickness, material type, and a waste factor. It is useful for preliminary budgeting and planning.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateDriveway} className="btn btn-primary w-full btn-lg">
                 Calculate Driveway
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter driveway details to calculate material requirements</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Area:</span>
                    <span className="font-bold text-primary">{results.area} sq ft</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Volume:</span>
                    <span className="font-bold text-accent">{results.volumeCubicYards} cu yards</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Estimated Material Cost:</span>
                    <span className="font-bold text-info">${results.materialCost}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && chartData.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis>
                        <Label value="Value" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip formatter={(value: number, name: string) => `${value.toFixed(2)} ${name.includes('Cost') ? '$' : ''}`} />
                      <Legend />
                      <Bar dataKey="value" name="Value" fill="hsl(var(--p))">
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={index === 0 ? 'hsl(var(--wa))' : 'hsl(var(--su))'} />
                        ))}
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
}