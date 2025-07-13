"use client";

import { useState, useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Label
} from 'recharts';

type ShapeType = 'cube' | 'rectangular_prism' | 'cylinder' | 'sphere' | 'cone';

export default function VolumeCalculator() {
  const [shape, setShape] = useState<ShapeType>('cube');
  const [side, setSide] = useState<number>(5); // For cube
  const [length, setLength] = useState<number>(10); // For rectangular prism
  const [width, setWidth] = useState<number>(5); // For rectangular prism
  const [height, setHeight] = useState<number>(8); // For rectangular prism, cylinder, cone
  const [radius, setRadius] = useState<number>(5); // For cylinder, sphere, cone
  const [results, setResults] = useState({
    volume: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateVolume = () => {
    setError('');
    setIsCalculated(false);
    let calculatedVolume = 0;

    switch (shape) {
      case 'cube':
        if (side <= 0) { setError('Side must be a positive number.'); return; }
        calculatedVolume = Math.pow(side, 3);
        break;
      case 'rectangular_prism':
        if (length <= 0 || width <= 0 || height <= 0) { setError('Length, width, and height must be positive numbers.'); return; }
        calculatedVolume = length * width * height;
        break;
      case 'cylinder':
        if (radius <= 0 || height <= 0) { setError('Radius and height must be positive numbers.'); return; }
        calculatedVolume = Math.PI * Math.pow(radius, 2) * height;
        break;
      case 'sphere':
        if (radius <= 0) { setError('Radius must be a positive number.'); return; }
        calculatedVolume = (4 / 3) * Math.PI * Math.pow(radius, 3);
        break;
      case 'cone':
        if (radius <= 0 || height <= 0) { setError('Radius and height must be positive numbers.'); return; }
        calculatedVolume = (1 / 3) * Math.PI * Math.pow(radius, 2) * height;
        break;
      default:
        setError('Please select a valid shape.');
        return;
    }

    setResults({
      volume: parseFloat(calculatedVolume.toFixed(2)),
    });
    setIsCalculated(true);
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Volume', value: results.volume },
    ];
  }, [isCalculated, results.volume]);

  const clearAll = () => {
    setSide(5);
    setLength(10);
    setWidth(5);
    setHeight(8);
    setRadius(5);
    setResults({ volume: 0 });
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Select Shape and Enter Dimensions</h2>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Select Shape</span></label>
              <select className="select select-bordered w-full" value={shape} onChange={(e) => setShape(e.target.value as ShapeType)}>
                <option value="cube">Cube</option>
                <option value="rectangular_prism">Rectangular Prism</option>
                <option value="cylinder">Cylinder</option>
                <option value="sphere">Sphere</option>
                <option value="cone">Cone</option>
              </select>
            </div>

            {shape === 'cube' && (
              <div className="form-control">
                <label className="label"><span className="label-text font-medium">Side Length</span></label>
                <input type="number" value={side} onChange={(e) => setSide(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5" />
              </div>
            )}

            {shape === 'rectangular_prism' && (
              <>
                <div className="form-control">
                  <label className="label"><span className="label-text font-medium">Length</span></label>
                  <input type="number" value={length} onChange={(e) => setLength(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" />
                </div>
                <div className="form-control">
                  <label className="label"><span className="label-text font-medium">Width</span></label>
                  <input type="number" value={width} onChange={(e) => setWidth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5" />
                </div>
                <div className="form-control">
                  <label className="label"><span className="label-text font-medium">Height</span></label>
                  <input type="number" value={height} onChange={(e) => setHeight(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 8" />
                </div>
              </>
            )}

            {(shape === 'cylinder' || shape === 'cone') && (
              <>
                <div className="form-control">
                  <label className="label"><span className="label-text font-medium">Radius</span></label>
                  <input type="number" value={radius} onChange={(e) => setRadius(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5" />
                </div>
                <div className="form-control">
                  <label className="label"><span className="label-text font-medium">Height</span></label>
                  <input type="number" value={height} onChange={(e) => setHeight(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 8" />
                </div>
              </>
            )}

            {shape === 'sphere' && (
              <div className="form-control">
                <label className="label"><span className="label-text font-medium">Radius</span></label>
                <input type="number" value={radius} onChange={(e) => setRadius(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5" />
              </div>
            )}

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
                        <p>This calculator determines the volume of various common three-dimensional geometric shapes: cubes, rectangular prisms, cylinders, spheres, and cones. Volume is the amount of three-dimensional space occupied by an object.</p>
                        <p>Formulas used:</p>
                        <ul className="list-disc list-inside">
                            <li>Cube: V = side³</li>
                            <li>Rectangular Prism: V = length × width × height</li>
                            <li>Cylinder: V = π × radius² × height</li>
                            <li>Sphere: V = (4/3) × π × radius³</li>
                            <li>Cone: V = (1/3) × π × radius² × height</li>
                        </ul>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateVolume} className="btn btn-primary w-full btn-lg">
                 Calculate Volume
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Select a shape and enter dimensions to calculate its volume</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Volume:</span>
                    <span className="font-bold text-primary">{results.volume}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Visual Representation</h3>
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis>
                        <Label value="Value" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="value" stroke="hsl(var(--p))" activeDot={{ r: 8 }} />
                    </LineChart>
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