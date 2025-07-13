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

export default function LoadCalculator() {
  const [area, setArea] = useState<number>(0);
  const [deadLoadPerSqFt, setDeadLoadPerSqFt] = useState<number>(10); // psf
  const [liveLoadPerSqFt, setLiveLoadPerSqFt] = useState<number>(40); // psf
  const [snowLoadPerSqFt, setSnowLoadPerSqFt] = useState<number>(0); // psf
  const [windPressurePerSqFt, setWindPressurePerSqFt] = useState<number>(0); // psf

  const [results, setResults] = useState({
    totalDeadLoad: 0,
    totalLiveLoad: 0,
    totalSnowLoad: 0,
    totalWindLoad: 0,
    totalGravityLoad: 0,
    totalLateralLoad: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateLoads = () => {
    if (area <= 0 || deadLoadPerSqFt < 0 || liveLoadPerSqFt < 0 || snowLoadPerSqFt < 0 || windPressurePerSqFt < 0) {
      setError('Please enter valid positive numbers for Area and non-negative numbers for loads.');
      setIsCalculated(false);
      return;
    }

    setError('');

    const totalDeadLoad = area * deadLoadPerSqFt;
    const totalLiveLoad = area * liveLoadPerSqFt;
    const totalSnowLoad = area * snowLoadPerSqFt;
    const totalWindLoad = area * windPressurePerSqFt;

    const totalGravityLoad = totalDeadLoad + totalLiveLoad + totalSnowLoad;
    const totalLateralLoad = totalWindLoad; // Simplified, seismic load would also be lateral

    setResults({
      totalDeadLoad: parseFloat(totalDeadLoad.toFixed(2)),
      totalLiveLoad: parseFloat(totalLiveLoad.toFixed(2)),
      totalSnowLoad: parseFloat(totalSnowLoad.toFixed(2)),
      totalWindLoad: parseFloat(totalWindLoad.toFixed(2)),
      totalGravityLoad: parseFloat(totalGravityLoad.toFixed(2)),
      totalLateralLoad: parseFloat(totalLateralLoad.toFixed(2)),
    });
    setIsCalculated(true);
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Dead Load', value: results.totalDeadLoad },
      { name: 'Live Load', value: results.totalLiveLoad },
      { name: 'Snow Load', value: results.totalSnowLoad },
      { name: 'Wind Load', value: results.totalWindLoad },
    ];
  }, [isCalculated, results.totalDeadLoad, results.totalLiveLoad, results.totalSnowLoad, results.totalWindLoad]);

  const clearAll = () => {
    setArea(0);
    setDeadLoadPerSqFt(10);
    setLiveLoadPerSqFt(40);
    setSnowLoadPerSqFt(0);
    setWindPressurePerSqFt(0);
    setResults({ totalDeadLoad: 0, totalLiveLoad: 0, totalSnowLoad: 0, totalWindLoad: 0, totalGravityLoad: 0, totalLateralLoad: 0 });
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Load Inputs</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Area (sq ft)</span></label>
              <input type="number" value={area} onChange={(e) => setArea(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1000" />
              <label className="label">
                <span className="label-text-alt">The area over which the load is distributed (e.g., floor area, roof area)</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Dead Load (psf)</span></label>
              <input type="number" value={deadLoadPerSqFt} onChange={(e) => setDeadLoadPerSqFt(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" />
              <label className="label">
                <span className="label-text-alt">Weight of permanent structural elements and fixtures per square foot</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Live Load (psf)</span></label>
              <input type="number" value={liveLoadPerSqFt} onChange={(e) => setLiveLoadPerSqFt(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 40" />
              <label className="label">
                <span className="label-text-alt">Weight of occupants, furniture, and movable objects per square foot</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Snow Load (psf)</span></label>
              <input type="number" value={snowLoadPerSqFt} onChange={(e) => setSnowLoadPerSqFt(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 20" />
              <label className="label">
                <span className="label-text-alt">Weight of snow accumulation per square foot (0 if not applicable)</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Wind Pressure (psf)</span></label>
              <input type="number" value={windPressurePerSqFt} onChange={(e) => setWindPressurePerSqFt(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 15" />
              <label className="label">
                <span className="label-text-alt">Pressure exerted by wind per square foot (0 if not applicable)</span>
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
                        <p>This calculator helps estimate various structural loads (dead, live, snow, wind) acting on a given area. It provides total gravity and lateral loads, which are crucial for structural design and safety.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateLoads} className="btn btn-primary w-full btn-lg">
                 Calculate Loads
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter area and load values to calculate total forces</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Dead Load:</span>
                    <span className="font-bold text-primary">{results.totalDeadLoad} lbs</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Live Load:</span>
                    <span className="font-bold text-accent">{results.totalLiveLoad} lbs</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Snow Load:</span>
                    <span className="font-bold text-info">{results.totalSnowLoad} lbs</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Wind Load:</span>
                    <span className="font-bold text-warning">{results.totalWindLoad} lbs</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Gravity Load:</span>
                    <span className="font-bold text-success">{results.totalGravityLoad} lbs</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Lateral Load:</span>
                    <span className="font-bold text-error">{results.totalLateralLoad} lbs</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis>
                        <Label value="Load (lbs)" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip formatter={(value: number) => `${value.toFixed(2)} lbs`} />
                      <Legend />
                      <Bar dataKey="value" name="Load" fill="hsl(var(--p))">
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={index === 0 ? 'hsl(var(--wa))' : index === 1 ? 'hsl(var(--su))' : index === 2 ? 'hsl(var(--in))' : 'hsl(var(--wr))'} />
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