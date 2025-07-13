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

export default function RetainingWallCalculator() {
  const [wallHeight, setWallHeight] = useState<number>(0);
  const [soilDensity, setSoilDensity] = useState<number>(100); // pcf (pounds per cubic foot)
  const [angleOfInternalFriction, setAngleOfInternalFriction] = useState<number>(30); // degrees
  const [surchargeLoad, setSurchargeLoad] = useState<number>(0); // psf

  const [results, setResults] = useState({
    activeEarthPressureCoefficient: 0,
    passiveEarthPressureCoefficient: 0,
    lateralEarthPressure: 0,
    overturningMoment: 0,
    slidingForce: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateRetainingWall = () => {
    if (wallHeight <= 0 || soilDensity <= 0 || angleOfInternalFriction < 0 || surchargeLoad < 0) {
      setError('Please enter valid positive numbers for Wall Height and Soil Density, and non-negative for others.');
      setIsCalculated(false);
      return;
    }

    setError('');

    const angleRad = angleOfInternalFriction * (Math.PI / 180);

    // Rankine's Active Earth Pressure Coefficient (Ka)
    const activeEarthPressureCoefficient = Math.pow(Math.tan(Math.PI / 4 - angleRad / 2), 2);

    // Rankine's Passive Earth Pressure Coefficient (Kp)
    const passiveEarthPressureCoefficient = Math.pow(Math.tan(Math.PI / 4 + angleRad / 2), 2);

    // Lateral Earth Pressure (P_a) - simplified for granular soil, no cohesion
    // P_a = 0.5 * Ka * gamma * H^2 + Ka * q * H
    const lateralEarthPressure = 0.5 * activeEarthPressureCoefficient * soilDensity * Math.pow(wallHeight, 2) + activeEarthPressureCoefficient * surchargeLoad * wallHeight;

    // Overturning Moment (M_o) - simplified, assuming triangular pressure distribution for soil
    // M_o = (0.5 * Ka * gamma * H^2) * (H/3) + (Ka * q * H) * (H/2)
    const overturningMoment = (0.5 * activeEarthPressureCoefficient * soilDensity * Math.pow(wallHeight, 2)) * (wallHeight / 3) + (activeEarthPressureCoefficient * surchargeLoad * wallHeight) * (wallHeight / 2);

    // Sliding Force (F_s) - simplified, assuming active pressure is the driving force
    const slidingForce = lateralEarthPressure;

    setResults({
      activeEarthPressureCoefficient: parseFloat(activeEarthPressureCoefficient.toFixed(3)),
      passiveEarthPressureCoefficient: parseFloat(passiveEarthPressureCoefficient.toFixed(3)),
      lateralEarthPressure: parseFloat(lateralEarthPressure.toFixed(2)),
      overturningMoment: parseFloat(overturningMoment.toFixed(2)),
      slidingForce: parseFloat(slidingForce.toFixed(2)),
    });
    setIsCalculated(true);
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Lateral Earth Pressure (lbs/ft)', value: results.lateralEarthPressure },
      { name: 'Overturning Moment (ft-lbs/ft)', value: results.overturningMoment },
      { name: 'Sliding Force (lbs/ft)', value: results.slidingForce },
    ];
  }, [isCalculated, results.lateralEarthPressure, results.overturningMoment, results.slidingForce]);

  const clearAll = () => {
    setWallHeight(0);
    setSoilDensity(100);
    setAngleOfInternalFriction(30);
    setSurchargeLoad(0);
    setResults({
      activeEarthPressureCoefficient: 0,
      passiveEarthPressureCoefficient: 0,
      lateralEarthPressure: 0,
      overturningMoment: 0,
      slidingForce: 0,
    });
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Retaining Wall Inputs</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Wall Height (feet)</span></label>
              <input type="number" value={wallHeight} onChange={(e) => setWallHeight(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Soil Density (pcf)</span></label>
              <input type="number" value={soilDensity} onChange={(e) => setSoilDensity(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 100" />
              <label className="label">
                <span className="label-text-alt">Unit weight of retained soil in pounds per cubic foot</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Angle of Internal Friction (degrees)</span></label>
              <input type="number" value={angleOfInternalFriction} onChange={(e) => setAngleOfInternalFriction(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 30" />
              <label className="label">
                <span className="label-text-alt">Angle representing the shear strength of the soil</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Surcharge Load (psf)</span></label>
              <input type="number" value={surchargeLoad} onChange={(e) => setSurchargeLoad(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0" />
              <label className="label">
                <span className="label-text-alt">Additional uniform load on the backfill surface (e.g., from a driveway)</span>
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
                        <p>This calculator provides a simplified estimation of lateral earth pressures, overturning moments, and sliding forces acting on a retaining wall. It is for preliminary estimates only and does not replace professional engineering design.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateRetainingWall} className="btn btn-primary w-full btn-lg">
                 Calculate Retaining Wall Forces
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter wall and soil properties to calculate forces</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Active Earth Pressure Coeff. (Ka):</span>
                    <span className="font-bold text-primary">{results.activeEarthPressureCoefficient}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Passive Earth Pressure Coeff. (Kp):</span>
                    <span className="font-bold text-accent">{results.passiveEarthPressureCoefficient}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Lateral Earth Pressure (per linear ft):</span>
                    <span className="font-bold text-info">{results.lateralEarthPressure} lbs/ft</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Overturning Moment (per linear ft):</span>
                    <span className="font-bold text-warning">{results.overturningMoment} ft-lbs/ft</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Sliding Force (per linear ft):</span>
                    <span className="font-bold text-error">{results.slidingForce} lbs/ft</span>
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
                        <Label value="Force/Moment" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip formatter={(value: number, name: string) => `${value.toFixed(2)} ${name.includes('Moment') ? 'ft-lbs/ft' : 'lbs/ft'}`} />
                      <Legend />
                      <Bar dataKey="value" name="Value" fill="hsl(var(--p))">
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={index === 0 ? 'hsl(var(--wa))' : index === 1 ? 'hsl(var(--su))' : 'hsl(var(--sf))'} />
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