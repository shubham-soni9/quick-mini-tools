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

export default function DuctCalculator() {
  const [airflow, setAirflow] = useState<number>(0); // CFM (cubic feet per minute)
  const [ductLength, setDuctLength] = useState<number>(0); // feet
  const [ductShape, setDuctShape] = useState<string>('rectangular'); // rectangular or round
  const [ductWidth, setDuctWidth] = useState<number>(0); // inches (for rectangular)
  const [ductHeight, setDuctHeight] = useState<number>(0); // inches (for rectangular)
  const [ductDiameter, setDuctDiameter] = useState<number>(0); // inches (for round)
  const [frictionLoss, setFrictionLoss] = useState<number>(0.1); // inches of water per 100 ft

  const [results, setResults] = useState({
    equivalentDiameter: 0,
    airVelocity: 0,
    pressureDrop: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateDuct = () => {
    if (airflow <= 0 || ductLength <= 0 || frictionLoss <= 0) {
      setError('Please enter valid positive numbers for Airflow, Duct Length, and Friction Loss.');
      setIsCalculated(false);
      return;
    }

    let equivalentDiameter = 0;
    let ductArea = 0; // sq ft

    if (ductShape === 'rectangular') {
      if (ductWidth <= 0 || ductHeight <= 0) {
        setError('Please enter valid positive numbers for Duct Width and Duct Height for rectangular ducts.');
        setIsCalculated(false);
        return;
      }
      // Equivalent diameter for rectangular duct (ASHRAE formula)
      equivalentDiameter = (1.30 * Math.pow((ductWidth * ductHeight), 0.625)) / Math.pow((ductWidth + ductHeight), 0.25);
      ductArea = (ductWidth * ductHeight) / 144; // Convert sq inches to sq feet
    } else { // round
      if (ductDiameter <= 0) {
        setError('Please enter a valid positive number for Duct Diameter for round ducts.');
        setIsCalculated(false);
        return;
      }
      equivalentDiameter = ductDiameter;
      ductArea = (Math.PI * Math.pow(ductDiameter / 2, 2)) / 144; // Convert sq inches to sq feet
    }

    if (ductArea === 0) {
        setError('Duct area cannot be zero. Check your dimensions.');
        setIsCalculated(false);
        return;
    }

    const airVelocity = airflow / ductArea; // feet per minute

    // Pressure drop calculation (simplified, based on friction loss per 100 ft)
    const pressureDrop = (frictionLoss / 100) * ductLength; // inches of water

    setError('');
    setResults({
      equivalentDiameter: parseFloat(equivalentDiameter.toFixed(2)),
      airVelocity: parseFloat(airVelocity.toFixed(2)),
      pressureDrop: parseFloat(pressureDrop.toFixed(2)),
    });
    setIsCalculated(true);
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Air Velocity (fpm)', value: results.airVelocity },
      { name: 'Pressure Drop (in. w.g.)', value: results.pressureDrop },
    ];
  }, [isCalculated, results.airVelocity, results.pressureDrop]);

  const clearAll = () => {
    setAirflow(0);
    setDuctLength(0);
    setDuctShape('rectangular');
    setDuctWidth(0);
    setDuctHeight(0);
    setDuctDiameter(0);
    setFrictionLoss(0.1);
    setResults({
      equivalentDiameter: 0,
      airVelocity: 0,
      pressureDrop: 0,
    });
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Duct Inputs</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Airflow (CFM)</span></label>
              <input type="number" value={airflow} onChange={(e) => setAirflow(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 800" />
              <label className="label">
                <span className="label-text-alt">Cubic feet per minute of air to be moved</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Duct Length (feet)</span></label>
              <input type="number" value={ductLength} onChange={(e) => setDuctLength(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 50" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Duct Shape</span></label>
              <select className="select select-bordered w-full" value={ductShape} onChange={(e) => setDuctShape(e.target.value)}>
                <option value="rectangular">Rectangular</option>
                <option value="round">Round</option>
              </select>
            </div>

            {ductShape === 'rectangular' && (
              <>
                <div className="form-control">
                  <label className="label"><span className="label-text font-medium">Duct Width (inches)</span></label>
                  <input type="number" value={ductWidth} onChange={(e) => setDuctWidth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 12" />
                </div>
                <div className="form-control">
                  <label className="label"><span className="label-text font-medium">Duct Height (inches)</span></label>
                  <input type="number" value={ductHeight} onChange={(e) => setDuctHeight(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 8" />
                </div>
              </>
            )}

            {ductShape === 'round' && (
              <div className="form-control">
                <label className="label"><span className="label-text font-medium">Duct Diameter (inches)</span></label>
                <input type="number" value={ductDiameter} onChange={(e) => setDuctDiameter(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" />
              </div>
            )}

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Friction Loss (in. w.g. per 100 ft)</span></label>
              <input type="number" value={frictionLoss} onChange={(e) => setFrictionLoss(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.1" step="0.01" />
              <label className="label">
                <span className="label-text-alt">Typical design friction loss for ductwork</span>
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
                        <p>This calculator helps determine key properties of HVAC ducts, including equivalent diameter, air velocity, and pressure drop, based on airflow, duct dimensions, and friction loss. It is useful for preliminary duct design and system balancing.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateDuct} className="btn btn-primary w-full btn-lg">
                 Calculate Duct Properties
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter duct parameters to calculate properties</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Equivalent Diameter:</span>
                    <span className="font-bold text-primary">{results.equivalentDiameter} inches</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Air Velocity:</span>
                    <span className="font-bold text-accent">{results.airVelocity} fpm</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Pressure Drop:</span>
                    <span className="font-bold text-info">{results.pressureDrop} in. w.g.</span>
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
                      <Tooltip formatter={(value: number, name: string) => `${value.toFixed(2)} ${name.includes('Velocity') ? 'fpm' : 'in. w.g.'}`} />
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