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

export default function PoolCalculator() {
  const [length, setLength] = useState<number>(8); // meters
  const [width, setWidth] = useState<number>(4); // meters
  const [depth, setDepth] = useState<number>(1.5); // meters (average depth)
  const [poolShape, setPoolShape] = useState<'rectangular' | 'circular' | 'oval'>('rectangular');

  const [results, setResults] = useState({
    volumeCubicMeters: 0,
    volumeLiters: 0,
    volumeGallons: 0,
    surfaceArea: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculatePool = () => {
    if (length <= 0 || width <= 0 || depth <= 0) {
      setError('All dimensions must be positive numbers.');
      setIsCalculated(false);
      return;
    }

    setError('');

    let volumeCubicMeters = 0;
    let surfaceArea = 0;

    switch (poolShape) {
      case 'rectangular':
        volumeCubicMeters = length * width * depth;
        surfaceArea = length * width;
        break;
      case 'circular':
        // For circular, assume width is diameter
        const radius = width / 2;
        volumeCubicMeters = Math.PI * radius * radius * depth;
        surfaceArea = Math.PI * radius * radius;
        break;
      case 'oval':
        // Approximation for oval: (Length * Width * Depth * 0.89) for volume
        // Approximation for oval surface area: (Length * Width * 0.89)
        volumeCubicMeters = length * width * depth * 0.89; 
        surfaceArea = length * width * 0.89;
        break;
      default:
        break;
    }

    const volumeLiters = volumeCubicMeters * 1000;
    const volumeGallons = volumeLiters * 0.264172; // 1 liter = 0.264172 gallons
    
    setResults({
      volumeCubicMeters: parseFloat(volumeCubicMeters.toFixed(2)),
      volumeLiters: parseFloat(volumeLiters.toFixed(2)),
      volumeGallons: parseFloat(volumeGallons.toFixed(2)),
      surfaceArea: parseFloat(surfaceArea.toFixed(2)),
    });
    setIsCalculated(true);
  };

  const clearAll = () => {
    setLength(8);
    setWidth(4);
    setDepth(1.5);
    setPoolShape('rectangular');
    setResults({
      volumeCubicMeters: 0,
      volumeLiters: 0,
      volumeGallons: 0,
      surfaceArea: 0,
    });
    setIsCalculated(false);
    setError('');
  };

  const volumeData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Cubic Meters', value: results.volumeCubicMeters, unit: 'm³' },
      { name: 'Liters', value: results.volumeLiters, unit: 'L' },
      { name: 'Gallons', value: results.volumeGallons, unit: 'gal' },
    ];
  }, [isCalculated, results.volumeCubicMeters, results.volumeLiters, results.volumeGallons]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Pool Dimensions</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Pool Shape</span></label>
              <select className="select select-bordered w-full" value={poolShape} onChange={(e) => setPoolShape(e.target.value as 'rectangular' | 'circular' | 'oval')}>
                <option value="rectangular">Rectangular</option>
                <option value="circular">Circular</option>
                <option value="oval">Oval (Approximate)</option>
              </select>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Length (meters)</span></label>
              <input type="number" value={length} onChange={(e) => setLength(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 8" />
            </div>
            
            {poolShape !== 'circular' && (
              <div className="form-control">
                <label className="label"><span className="label-text font-medium">Width (meters)</span></label>
                <input type="number" value={width} onChange={(e) => setWidth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 4" />
              </div>
            )}
            {poolShape === 'circular' && (
              <div className="form-control">
                <label className="label"><span className="label-text font-medium">Diameter (meters)</span></label>
                <input type="number" value={width} onChange={(e) => setWidth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 4" />
              </div>
            )}

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Average Depth (meters)</span></label>
              <input type="number" value={depth} onChange={(e) => setDepth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1.5" />
              <label className="label"><span className="label-text-alt">For varying depths, use the average of shallow and deep ends.</span></label>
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
                        <p>This Pool Calculator helps you estimate the volume of water your pool can hold and its surface area. Accurate volume calculation is essential for proper chemical dosing, heating, and pump sizing.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculatePool} className="btn btn-primary w-full btn-lg">
                 Calculate Pool Metrics
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter pool dimensions to calculate volume and surface area</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Pool Metrics Estimates</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Volume (Cubic Meters):</span>
                    <span className="font-bold text-primary">{results.volumeCubicMeters} m³</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Volume (Liters):</span>
                    <span className="font-bold text-accent">{results.volumeLiters} L</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Volume (Gallons):</span>
                    <span className="font-bold text-info">{results.volumeGallons} gal</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Surface Area:</span>
                    <span className="font-bold text-success">{results.surfaceArea} m²</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title">Pool Volume Breakdown</h3>
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={volumeData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis>
                        <Label value="Volume" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip formatter={(value: number, name: string, props: any) => [`${value.toFixed(2)} ${props.payload.unit}`, name]} />
                      <Legend />
                      <Bar dataKey="value" name="Volume">
                        {
                          volumeData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={index === 0 ? 'hsl(var(--wa))' : index === 1 ? 'hsl(var(--su))' : 'hsl(var(--p))'} />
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