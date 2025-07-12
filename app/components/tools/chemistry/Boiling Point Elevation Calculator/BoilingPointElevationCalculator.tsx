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

export default function BoilingPointElevationCalculator() {
  // --- State Management ---
  const [inputs, setInputs] =useState({
    vanTHoffFactor: 1, // for non-electrolytes
    ebullioscopicConstant: 0.512, // for water
    molality: 1.5, // mol/kg
    pureSolventBoilingPoint: 100, // °C for water
  });
  const [results, setResults] = useState({
    boilingPointElevation: 0,
    newBoilingPoint: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setInputs(prev => ({ ...prev, [name]: Number(value) }));
  };

  // --- Calculation Logic ---
  const calculate = () => {
    setError('');
    setIsCalculated(false);
    const { vanTHoffFactor, ebullioscopicConstant, molality, pureSolventBoilingPoint } = inputs;

    if (molality < 0 || vanTHoffFactor < 0 || ebullioscopicConstant < 0) {
      setError('Input values must be non-negative.');
      return;
    }

    const elevation = vanTHoffFactor * ebullioscopicConstant * molality;
    const newBoilingPoint = pureSolventBoilingPoint + elevation;

    setResults({
      boilingPointElevation: parseFloat(elevation.toFixed(4)),
      newBoilingPoint: parseFloat(newBoilingPoint.toFixed(4)),
    });
    setIsCalculated(true);
  };

  // --- Data for Chart ---
  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    const { vanTHoffFactor, ebullioscopicConstant } = inputs;
    const data = [];
    for (let i = 0; i <= 10; i++) {
        const m = (inputs.molality / 5) * i;
        data.push({
            molality: m,
            elevation: vanTHoffFactor * ebullioscopicConstant * m,
        });
    }
    return data;
  }, [isCalculated, inputs]);

  const clearAll = () => {
    setInputs({ vanTHoffFactor: 1, ebullioscopicConstant: 0.512, molality: 1.5, pureSolventBoilingPoint: 100 });
    setResults({ boilingPointElevation: 0, newBoilingPoint: 0 });
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        {/* Left Side: Input */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Colligative Properties</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Van't Hoff Factor (i)</span></label>
              <input type="number" name="vanTHoffFactor" value={inputs.vanTHoffFactor} onChange={handleInputChange} className="input input-bordered w-full" />
              <label className="label"><span className="label-text-alt">e.g., 1 for sugar, 2 for NaCl</span></label>
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Ebullioscopic Constant (Kb)</span></label>
              <input type="number" name="ebullioscopicConstant" value={inputs.ebullioscopicConstant} onChange={handleInputChange} className="input input-bordered w-full" />
              <label className="label"><span className="label-text-alt">Unit: °C/m (e.g., 0.512 for water)</span></label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Molality (m)</span></label>
              <input type="number" name="molality" value={inputs.molality} onChange={handleInputChange} className="input input-bordered w-full" />
              <label className="label"><span className="label-text-alt">Unit: mol/kg</span></label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Pure Solvent Boiling Point</span></label>
              <input type="number" name="pureSolventBoilingPoint" value={inputs.pureSolventBoilingPoint} onChange={handleInputChange} className="input input-bordered w-full" />
              <label className="label"><span className="label-text-alt">Unit: °C (e.g., 100 for water)</span></label>
            </div>
            
            <div className="flex justify-end">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Reset
                </button>
            </div>
          </div>
        </div>

        {/* Right Side: Results & Chart */}
        <div className="flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculate} className="btn btn-primary w-full btn-lg">
                 Calculate Boiling Point Elevation
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
            </div>
          </div>

          {isCalculated && (
            <>
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Calculation Results</h3>
                  <div className="stats stats-vertical shadow">
                    <div className="stat">
                      <div className="stat-title">Boiling Point Elevation (ΔTb)</div>
                      <div className="stat-value text-primary">{results.boilingPointElevation} °C</div>
                    </div>
                    <div className="stat">
                      <div className="stat-title">New Boiling Point of Solution</div>
                      <div className="stat-value text-accent">{results.newBoilingPoint} °C</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base mb-4">Elevation vs. Molality</h3>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="molality" type="number" domain={['dataMin', 'dataMax']}>
                          <Label value="Molality (mol/kg)" position="insideBottom" offset={-15} />
                        </XAxis>
                        <YAxis>
                          <Label value="Elevation (°C)" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                        </YAxis>
                        <Tooltip formatter={(value: number) => `${value.toFixed(3)} °C`} />
                        <Legend />
                        <Line type="monotone" dataKey="elevation" name="ΔTb" stroke="hsl(var(--p))" dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
