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

export default function PavingCalculator() {
  const [length, setLength] = useState<number>(10); // meters
  const [width, setWidth] = useState<number>(5); // meters
  const [pavingThickness, setPavingThickness] = useState<number>(0.1); // meters (10 cm)
  const [subBaseThickness, setSubBaseThickness] = useState<number>(0.15); // meters (15 cm)

  const [results, setResults] = useState({
    pavingArea: 0,
    pavingVolume: 0,
    subBaseVolume: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculatePaving = () => {
    if (length <= 0 || width <= 0 || pavingThickness <= 0 || subBaseThickness <= 0) {
      setError('All dimensions must be positive numbers.');
      setIsCalculated(false);
      return;
    }

    setError('');

    const pavingArea = length * width;
    const pavingVolume = pavingArea * pavingThickness;
    const subBaseVolume = pavingArea * subBaseThickness;
    
    setResults({
      pavingArea: parseFloat(pavingArea.toFixed(2)),
      pavingVolume: parseFloat(pavingVolume.toFixed(2)),
      subBaseVolume: parseFloat(subBaseVolume.toFixed(2)),
    });
    setIsCalculated(true);
  };

  const clearAll = () => {
    setLength(10);
    setWidth(5);
    setPavingThickness(0.1);
    setSubBaseThickness(0.15);
    setResults({
      pavingArea: 0,
      pavingVolume: 0,
      subBaseVolume: 0,
    });
    setIsCalculated(false);
    setError('');
  };

  const materialData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Paving Material', value: results.pavingVolume, unit: 'm³' },
      { name: 'Sub-Base Material', value: results.subBaseVolume, unit: 'm³' },
    ];
  }, [isCalculated, results.pavingVolume, results.subBaseVolume]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Paving Dimensions</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Paving Length (meters)</span></label>
              <input type="number" value={length} onChange={(e) => setLength(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Paving Width (meters)</span></label>
              <input type="number" value={width} onChange={(e) => setWidth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5" />
            </div>

            <h2 className="card-title mt-4">Material Thickness</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Paving Thickness (meters)</span></label>
              <input type="number" value={pavingThickness} onChange={(e) => setPavingThickness(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.1" />
              <label className="label"><span className="label-text-alt">Typically 0.05 - 0.20 meters (2-8 inches)</span></label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Sub-Base Thickness (meters)</span></label>
              <input type="number" value={subBaseThickness} onChange={(e) => setSubBaseThickness(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.15" />
              <label className="label"><span className="label-text-alt">Typically 0.10 - 0.30 meters (4-12 inches)</span></label>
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
                        <p>This Paving Calculator helps you estimate the materials needed for your paving project, including the area, volume of paving material (asphalt, concrete), and the volume of sub-base material. Accurate measurements are crucial for a successful and cost-effective build.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculatePaving} className="btn btn-primary w-full btn-lg">
                 Calculate Paving Materials
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter dimensions to calculate paving materials</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Paving Material Estimates</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Paving Area:</span>
                    <span className="font-bold text-primary">{results.pavingArea} m²</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Paving Volume:</span>
                    <span className="font-bold text-accent">{results.pavingVolume} m³</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Sub-Base Volume:</span>
                    <span className="font-bold text-info">{results.subBaseVolume} m³</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title">Material Volumes</h3>
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={materialData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis>
                        <Label value="Volume (m³)" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip formatter={(value: number, name: string, props: any) => [`${value.toFixed(2)} ${props.payload.unit}`, name]} />
                      <Legend />
                      <Bar dataKey="value" name="Volume">
                        {
                          materialData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={index === 0 ? 'hsl(var(--wa))' : 'hsl(var(--su))'} />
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
}