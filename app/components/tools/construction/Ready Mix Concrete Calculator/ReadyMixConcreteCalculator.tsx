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
  Label
} from 'recharts';

export default function ReadyMixConcreteCalculator() {
  const [length, setLength] = useState<number>(10); // in feet
  const [width, setWidth] = useState<number>(10);  // in feet
  const [thickness, setThickness] = useState<number>(4); // in inches
  const [truckCapacity, setTruckCapacity] = useState<number>(9); // in cubic yards
  const [results, setResults] = useState({
    volumeCubicFeet: 0,
    volumeCubicYards: 0,
    numTrucks: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateConcrete = () => {
    if (length <= 0 || width <= 0 || thickness <= 0 || truckCapacity <= 0) {
      setError('All dimensions and truck capacity must be positive numbers.');
      setIsCalculated(false);
      return;
    }
    setError('');

    // Convert thickness from inches to feet
    const thicknessFeet = thickness / 12;

    // Calculate volume in cubic feet
    const volumeCubicFeet = length * width * thicknessFeet;

    // Convert cubic feet to cubic yards (1 cubic yard = 27 cubic feet)
    const volumeCubicYards = volumeCubicFeet / 27;

    // Calculate number of trucks needed (round up to nearest whole number)
    const numTrucks = Math.ceil(volumeCubicYards / truckCapacity);

    setResults({
      volumeCubicFeet: parseFloat(volumeCubicFeet.toFixed(2)),
      volumeCubicYards: parseFloat(volumeCubicYards.toFixed(2)),
      numTrucks: numTrucks,
    });
    setIsCalculated(true);
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Volume (cu ft)', value: results.volumeCubicFeet },
      { name: 'Volume (cu yd)', value: results.volumeCubicYards },
    ];
  }, [isCalculated, results.volumeCubicFeet, results.volumeCubicYards]);

  const clearAll = () => {
    setLength(10);
    setWidth(10);
    setThickness(4);
    setTruckCapacity(9);
    setResults({ volumeCubicFeet: 0, volumeCubicYards: 0, numTrucks: 0 });
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Concrete Project Dimensions</h2>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Length (feet)</span></label>
              <input type="number" value={length} onChange={(e) => setLength(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" />
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Width (feet)</span></label>
              <input type="number" value={width} onChange={(e) => setWidth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" />
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Thickness (inches)</span></label>
              <input type="number" value={thickness} onChange={(e) => setThickness(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 4" />
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Ready Mix Truck Capacity (cubic yards)</span></label>
              <input type="number" value={truckCapacity} onChange={(e) => setTruckCapacity(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 9" />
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
                        <p>This calculator helps you estimate the amount of ready-mix concrete needed for your project and the number of concrete trucks required. Concrete is typically ordered in cubic yards.</p>
                        <p>The calculation involves converting all dimensions to a consistent unit (e.g., feet) to find the volume in cubic feet, then converting to cubic yards, and finally dividing by the truck capacity.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateConcrete} className="btn btn-primary w-full btn-lg">
                 Calculate Concrete Needs
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter project dimensions to estimate concrete volume and trucks</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Volume (Cubic Feet):</span>
                    <span className="font-bold text-primary">{results.volumeCubicFeet} cu ft</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Volume (Cubic Yards):</span>
                    <span className="font-bold text-accent">{results.volumeCubicYards} cu yd</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Number of Trucks Needed:</span>
                    <span className="font-bold text-success">{results.numTrucks}</span>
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
                    <BarChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis>
                        <Label value="Volume" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="value" fill="hsl(var(--p))" />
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