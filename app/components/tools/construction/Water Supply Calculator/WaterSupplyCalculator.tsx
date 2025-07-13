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

export default function WaterSupplyCalculator() {
  const [numFixtures, setNumFixtures] = useState<number>(0); // Total Fixture Units (FU)
  const [pipeLength, setPipeLength] = useState<number>(0); // feet
  const [pipeDiameter, setPipeDiameter] = useState<number>(0); // inches
  const [pressureAtSource, setPressureAtSource] = useState<number>(0); // psi

  const [results, setResults] = useState({
    estimatedGPM: 0,
    pressureLoss: 0,
    pressureAtFixture: 0,
    isAdequate: false,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // Simplified GPM estimation from Fixture Units (Hunter's Curve approximation)
  // This is a very simplified approximation and should not be used for actual design.
  const getEstimatedGPM = (fu: number) => {
    if (fu <= 0) return 0;
    return 2.9 * Math.pow(fu, 0.5); // Simplified for residential range
  };

  // Simplified pressure loss calculation (Hazen-Williams approximation for water)
  // This is a very simplified example and does not replace engineering calculations.
  // hf = (L * 4.52 * Q^1.85) / (C^1.85 * D^4.8655)
  // hf = head loss in feet, L = length in feet, Q = flow in GPM, C = Hazen-Williams coefficient, D = diameter in inches
  // Convert head loss in feet to psi (1 psi = 2.31 feet of water)
  const HAZEN_WILLIAMS_C = 120; // For new, smooth pipes (e.g., copper, PVC)

  const calculateWaterSupply = () => {
    if (numFixtures <= 0 || pipeLength <= 0 || pipeDiameter <= 0 || pressureAtSource <= 0) {
      setError('Please enter valid positive numbers for all fields.');
      setIsCalculated(false);
      return;
    }

    setError('');

    const estimatedGPM = getEstimatedGPM(numFixtures);

    const headLossFeet = (pipeLength * 4.52 * Math.pow(estimatedGPM, 1.85)) / (Math.pow(HAZEN_WILLIAMS_C, 1.85) * Math.pow(pipeDiameter, 4.8655));
    const pressureLoss = headLossFeet / 2.31; // Convert feet of head to psi

    const pressureAtFixture = pressureAtSource - pressureLoss;

    const isAdequate = pressureAtFixture >= 20; // Minimum recommended pressure at fixture

    setResults({
      estimatedGPM: parseFloat(estimatedGPM.toFixed(2)),
      pressureLoss: parseFloat(pressureLoss.toFixed(2)),
      pressureAtFixture: parseFloat(pressureAtFixture.toFixed(2)),
      isAdequate: isAdequate,
    });
    setIsCalculated(true);
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Pressure at Source (psi)', value: pressureAtSource },
      { name: 'Pressure Loss (psi)', value: results.pressureLoss },
      { name: 'Pressure at Fixture (psi)', value: results.pressureAtFixture },
    ];
  }, [isCalculated, pressureAtSource, results.pressureLoss, results.pressureAtFixture]);

  const clearAll = () => {
    setNumFixtures(0);
    setPipeLength(0);
    setPipeDiameter(0);
    setPressureAtSource(0);
    setResults({
      estimatedGPM: 0,
      pressureLoss: 0,
      pressureAtFixture: 0,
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
            <h2 className="card-title">Water Supply Inputs</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Total Fixture Units (FU)</span></label>
              <input type="number" value={numFixtures} onChange={(e) => setNumFixtures(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10 (for a small house)" />
              <label className="label">
                <span className="label-text-alt">Sum of fixture unit values for all plumbing fixtures (refer to plumbing codes)</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Pipe Length (feet)</span></label>
              <input type="number" value={pipeLength} onChange={(e) => setPipeLength(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 100" />
              <label className="label">
                <span className="label-text-alt">Total length of the water supply pipe from source to fixture</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Pipe Diameter (inches)</span></label>
              <input type="number" value={pipeDiameter} onChange={(e) => setPipeDiameter(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.75 (for 3/4 inch)" step="0.01" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Pressure at Source (psi)</span></label>
              <input type="number" value={pressureAtSource} onChange={(e) => setPressureAtSource(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 60" />
              <label className="label">
                <span className="label-text-alt">Water pressure available from the utility or well pump</span>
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
                        <p>This calculator provides a simplified estimation of water supply requirements, including estimated GPM, pressure loss, and pressure at the fixture, based on total fixture units, pipe length, diameter, and source pressure. It is for preliminary estimates only and does not replace professional plumbing design or local code compliance.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateWaterSupply} className="btn btn-primary w-full btn-lg">
                 Calculate Water Supply
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter water supply parameters to calculate requirements</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Estimated GPM:</span>
                    <span className="font-bold text-primary">{results.estimatedGPM} gpm</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Pressure Loss:</span>
                    <span className="font-bold text-accent">{results.pressureLoss} psi</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Pressure at Fixture:</span>
                    <span className="font-bold text-info">{results.pressureAtFixture} psi</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Adequacy Check:</span>
                    <span className={`font-bold ${results.isAdequate ? 'text-success' : 'text-error'}`}>
                      {results.isAdequate ? 'Adequate (>= 20 psi)' : 'Inadequate (< 20 psi)'}
                    </span>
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
                        <Label value="Pressure (psi)" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip formatter={(value: number) => `${value.toFixed(2)} psi`} />
                      <Legend />
                      <Bar dataKey="value" name="Pressure" fill="hsl(var(--p))">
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