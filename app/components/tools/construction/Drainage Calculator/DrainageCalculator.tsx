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

export default function DrainageCalculator() {
  const [area, setArea] = useState<number>(0); // square feet
  const [rainfallIntensity, setRainfallIntensity] = useState<number>(0); // inches per hour
  const [runoffCoefficient, setRunoffCoefficient] = useState<number>(0.9); // dimensionless (e.g., 0.9 for roofs)
  const [pipeDiameter, setPipeDiameter] = useState<number>(4); // inches
  const [pipeSlope, setPipeSlope] = useState<number>(0.01); // feet per foot (e.g., 1/8 inch per foot = 0.0104)
  const [manningRoughness, setManningRoughness] = useState<number>(0.013); // dimensionless (e.g., 0.013 for PVC)

  const [results, setResults] = useState({
    runoffVolume: 0,
    requiredFlowRate: 0,
    pipeCapacity: 0,
    isAdequate: false,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateDrainage = () => {
    if (area <= 0 || rainfallIntensity <= 0 || runoffCoefficient < 0 || runoffCoefficient > 1 || pipeDiameter <= 0 || pipeSlope <= 0 || manningRoughness <= 0) {
      setError('Please enter valid positive numbers for Area, Rainfall Intensity, Pipe Diameter, Pipe Slope, and Manning Roughness. Runoff Coefficient must be between 0 and 1.');
      setIsCalculated(false);
      return;
    }

    setError('');

    // Calculate runoff volume (Q = C * I * A) - Rational Method
    // Q in cubic feet per second (cfs)
    // C = runoff coefficient
    // I = rainfall intensity (in/hr)
    // A = area (acres) - convert sq ft to acres (1 acre = 43560 sq ft)
    const areaAcres = area / 43560;
    const requiredFlowRate = runoffCoefficient * rainfallIntensity * areaAcres; // cfs

    // Calculate pipe capacity using Manning's Equation (for circular pipe, full flow)
    // Q = (1.49 / n) * A * R^(2/3) * S^(1/2)
    // Q in cfs
    // n = Manning's roughness coefficient
    // A = cross-sectional area of pipe (sq ft) = pi * (D/2)^2
    // R = hydraulic radius (ft) = A / P = (pi * D^2 / 4) / (pi * D) = D / 4
    // S = slope (ft/ft)

    const pipeDiameterFt = pipeDiameter / 12; // Convert inches to feet
    const pipeArea = Math.PI * Math.pow(pipeDiameterFt / 2, 2); // sq ft
    const hydraulicRadius = pipeDiameterFt / 4; // ft

    const pipeCapacity = (1.49 / manningRoughness) * pipeArea * Math.pow(hydraulicRadius, 2/3) * Math.pow(pipeSlope, 0.5);

    const isAdequate = pipeCapacity >= requiredFlowRate;

    setResults({
      runoffVolume: parseFloat(requiredFlowRate.toFixed(2)),
      requiredFlowRate: parseFloat(requiredFlowRate.toFixed(2)),
      pipeCapacity: parseFloat(pipeCapacity.toFixed(2)),
      isAdequate: isAdequate,
    });
    setIsCalculated(true);
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Required Flow Rate (cfs)', value: results.requiredFlowRate },
      { name: 'Pipe Capacity (cfs)', value: results.pipeCapacity },
    ];
  }, [isCalculated, results.requiredFlowRate, results.pipeCapacity]);

  const clearAll = () => {
    setArea(0);
    setRainfallIntensity(0);
    setRunoffCoefficient(0.9);
    setPipeDiameter(4);
    setPipeSlope(0.01);
    setManningRoughness(0.013);
    setResults({
      runoffVolume: 0,
      requiredFlowRate: 0,
      pipeCapacity: 0,
      isAdequate: false,
    });
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Drainage Inputs</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Area (square feet)</span></label>
              <input type="number" value={area} onChange={(e) => setArea(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5000" />
              <label className="label">
                <span className="label-text-alt">Area contributing to runoff (e.g., roof area, paved area)</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Rainfall Intensity (inches per hour)</span></label>
              <input type="number" value={rainfallIntensity} onChange={(e) => setRainfallIntensity(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 4" />
              <label className="label">
                <span className="label-text-alt">Design rainfall intensity for your location</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Runoff Coefficient (0 to 1)</span></label>
              <input type="number" value={runoffCoefficient} onChange={(e) => setRunoffCoefficient(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.9 (roof), 0.5 (lawn)" step="0.01" />
              <label className="label">
                <span className="label-text-alt">Factor representing how much rainfall becomes runoff</span>
              </label>
            </div>

            <div className="divider">Pipe Properties</div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Pipe Diameter (inches)</span></label>
              <input type="number" value={pipeDiameter} onChange={(e) => setPipeDiameter(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 4" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Pipe Slope (feet per foot)</span></label>
              <input type="number" value={pipeSlope} onChange={(e) => setPipeSlope(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.01 (1/8 inch per foot)" step="0.0001" />
              <label className="label">
                <span className="label-text-alt">Vertical drop per unit of horizontal length</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Manning's Roughness Coefficient (n)</span></label>
              <input type="number" value={manningRoughness} onChange={(e) => setManningRoughness(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.013 (PVC), 0.015 (concrete)" step="0.001" />
              <label className="label">
                <span className="label-text-alt">Roughness of the pipe material (refer to tables for specific values)</span>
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
                        <p>This calculator helps estimate runoff volume and determine if a given pipe size and slope are adequate to handle the required flow rate using the Rational Method and Manning's Equation. Essential for stormwater management and plumbing design.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateDrainage} className="btn btn-primary w-full btn-lg">
                 Calculate Drainage
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter drainage parameters to calculate requirements</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Runoff Volume (Q):</span>
                    <span className="font-bold text-primary">{results.runoffVolume} cfs</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Required Flow Rate:</span>
                    <span className="font-bold text-accent">{results.requiredFlowRate} cfs</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Pipe Capacity:</span>
                    <span className="font-bold text-info">{results.pipeCapacity} cfs</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Pipe Adequacy:</span>
                    <span className={`font-bold ${results.isAdequate ? 'text-success' : 'text-error'}`}>
                      {results.isAdequate ? 'Adequate' : 'Inadequate (Capacity < Required)'}
                    </span>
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
                        <Label value="Flow Rate (cfs)" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip formatter={(value: number) => `${value.toFixed(2)} cfs`} />
                      <Legend />
                      <Bar dataKey="value" name="Flow Rate" fill="hsl(var(--p))">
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