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

export default function PlumbingFixtureCalculator() {
  const [numWaterClosets, setNumWaterClosets] = useState<number>(0);
  const [numLavatories, setNumLavatories] = useState<number>(0);
  const [numBathtubs, setNumBathtubs] = useState<number>(0);
  const [numShowers, setNumShowers] = useState<number>(0);
  const [numKitchenSinks, setNumKitchenSinks] = useState<number>(0);
  const [numDishwashers, setNumDishwashers] = useState<number>(0);
  const [numWashingMachines, setNumWashingMachines] = useState<number>(0);

  const [results, setResults] = useState({
    totalFixtureUnits: 0,
    estimatedGPM: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  // Simplified Fixture Unit (FU) values based on common plumbing codes (e.g., IPC/UPC)
  // These are approximate and can vary by local code and fixture type.
  const fixtureUnitValues = {
    waterCloset: 4, // Flush tank
    lavatory: 1,
    bathtub: 2,
    shower: 2,
    kitchenSink: 2,
    dishwasher: 2,
    washingMachine: 3,
  };

  const calculatePlumbingFixtures = () => {
    if (numWaterClosets < 0 || numLavatories < 0 || numBathtubs < 0 || numShowers < 0 || numKitchenSinks < 0 || numDishwashers < 0 || numWashingMachines < 0) {
      setError('Please enter non-negative numbers for all fixture counts.');
      setIsCalculated(false);
      return;
    }

    setError('');

    const totalFixtureUnits = 
      (numWaterClosets * fixtureUnitValues.waterCloset) +
      (numLavatories * fixtureUnitValues.lavatory) +
      (numBathtubs * fixtureUnitValues.bathtub) +
      (numShowers * fixtureUnitValues.shower) +
      (numKitchenSinks * fixtureUnitValues.kitchenSink) +
      (numDishwashers * fixtureUnitValues.dishwasher) +
      (numWashingMachines * fixtureUnitValues.washingMachine);

    // Empirical formula for estimating GPM from Fixture Units (Hunter's Curve approximation)
    // This is a very simplified approximation and should not be used for actual design.
    let estimatedGPM = 0;
    if (totalFixtureUnits > 0) {
      estimatedGPM = 2.9 * Math.pow(totalFixtureUnits, 0.5); // Simplified for residential range
    }

    setResults({
      totalFixtureUnits: parseFloat(totalFixtureUnits.toFixed(2)),
      estimatedGPM: parseFloat(estimatedGPM.toFixed(2)),
    });
    setIsCalculated(true);
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Total Fixture Units', value: results.totalFixtureUnits },
      { name: 'Estimated GPM', value: results.estimatedGPM },
    ];
  }, [isCalculated, results.totalFixtureUnits, results.estimatedGPM]);

  const clearAll = () => {
    setNumWaterClosets(0);
    setNumLavatories(0);
    setNumBathtubs(0);
    setNumShowers(0);
    setNumKitchenSinks(0);
    setNumDishwashers(0);
    setNumWashingMachines(0);
    setResults({
      totalFixtureUnits: 0,
      estimatedGPM: 0,
    });
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Plumbing Fixture Inputs</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Number of Water Closets (Toilets)</span></label>
              <input type="number" value={numWaterClosets} onChange={(e) => setNumWaterClosets(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 2" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Number of Lavatories (Sinks)</span></label>
              <input type="number" value={numLavatories} onChange={(e) => setNumLavatories(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 3" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Number of Bathtubs</span></label>
              <input type="number" value={numBathtubs} onChange={(e) => setNumBathtubs(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Number of Showers</span></label>
              <input type="number" value={numShowers} onChange={(e) => setNumShowers(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 2" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Number of Kitchen Sinks</span></label>
              <input type="number" value={numKitchenSinks} onChange={(e) => setNumKitchenSinks(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Number of Dishwashers</span></label>
              <input type="number" value={numDishwashers} onChange={(e) => setNumDishwashers(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Number of Washing Machines</span></label>
              <input type="number" value={numWashingMachines} onChange={(e) => setNumWashingMachines(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1" />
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
                        <p>This calculator helps estimate the total fixture units and approximate water demand (GPM) for a plumbing system based on the number of common plumbing fixtures. It is useful for preliminary plumbing design and sizing water supply lines.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculatePlumbingFixtures} className="btn btn-primary w-full btn-lg">
                 Calculate Plumbing Fixtures
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter fixture counts to calculate plumbing requirements</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Fixture Units:</span>
                    <span className="font-bold text-primary">{results.totalFixtureUnits} FU</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Estimated GPM:</span>
                    <span className="font-bold text-accent">{results.estimatedGPM} gpm</span>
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
                        <Label value="Value" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip formatter={(value: number, name: string) => `${value.toFixed(2)} ${name.includes('GPM') ? 'gpm' : 'FU'}`} />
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