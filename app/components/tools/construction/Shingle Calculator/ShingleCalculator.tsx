"use client";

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

export default function ShingleCalculator() {
  const [roofLength, setRoofLength] = useState<number>(0);
  const [roofWidth, setRoofWidth] = useState<number>(0);
  const [pitchRise, setPitchRise] = useState<number>(0);
  const [pitchRun, setPitchRun] = useState<number>(12); // Standard 12 inches run
  const [wastePercentage, setWastePercentage] = useState<number>(0.10); // 10% waste as a default

  const [results, setResults] = useState({
    totalRoofArea: 0,
    numSquares: 0,
    numBundles: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateShingles = () => {
    if (roofLength <= 0 || roofWidth <= 0 || pitchRise < 0 || pitchRun <= 0 || wastePercentage < 0) {
      setError('Please enter valid positive numbers for all fields.');
      setIsCalculated(false);
      return;
    }

    setError('');

    // Calculate roof slope length using Pythagorean theorem
    const slopeLength = Math.sqrt(Math.pow(roofWidth / 2, 2) + Math.pow((roofWidth / 2) * (pitchRise / pitchRun), 2)) * 2;
    const actualRoofArea = roofLength * slopeLength;
    const totalRoofAreaWithWaste = actualRoofArea * (1 + wastePercentage);

    const numSquares = totalRoofAreaWithWaste / 100; // 1 square = 100 sq ft
    const numBundles = Math.ceil(numSquares * 3); // Assuming 3 bundles per square for asphalt shingles

    setResults({
      totalRoofArea: parseFloat(actualRoofArea.toFixed(2)),
      numSquares: parseFloat(numSquares.toFixed(2)),
      numBundles: numBundles,
    });
    setIsCalculated(true);
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Total Roof Area (sq ft)', value: results.totalRoofArea },
      { name: 'Number of Squares', value: results.numSquares },
      { name: 'Number of Bundles', value: results.numBundles },
    ];
  }, [isCalculated, results.totalRoofArea, results.numSquares, results.numBundles]);

  const clearAll = () => {
    setRoofLength(0);
    setRoofWidth(0);
    setPitchRise(0);
    setPitchRun(12);
    setWastePercentage(0.10);
    setResults({ totalRoofArea: 0, numSquares: 0, numBundles: 0 });
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Shingle Inputs</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Roof Length (feet)</span></label>
              <input type="number" value={roofLength} onChange={(e) => setRoofLength(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 50" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Roof Width (feet)</span></label>
              <input type="number" value={roofWidth} onChange={(e) => setRoofWidth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 30" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Roof Pitch (Rise in inches)</span></label>
              <input type="number" value={pitchRise} onChange={(e) => setPitchRise(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 4 (for 4/12 pitch)" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Roof Pitch (Run in inches)</span></label>
              <input type="number" value={pitchRun} onChange={(e) => setPitchRun(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 12 (for 4/12 pitch)" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Waste Percentage (e.g., 0.10 for 10%)</span></label>
              <input type="number" value={wastePercentage} onChange={(e) => setWastePercentage(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.10" step="0.01" />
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
                        <p>This calculator helps you estimate the number of shingles needed for your roof, considering roof dimensions, pitch, and waste. It provides results in total roof area, number of squares, and estimated bundles.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateShingles} className="btn btn-primary w-full btn-lg">
                 Calculate Shingles
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter dimensions to calculate shingles</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Roof Area:</span>
                    <span className="font-bold text-primary">{results.totalRoofArea} sq ft</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Number of Squares:</span>
                    <span className="font-bold text-accent">{results.numSquares}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Estimated Bundles:</span>
                    <span className="font-bold text-secondary">{results.numBundles}</span>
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
                        <Label value="Quantity" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip formatter={(value: number) => value.toFixed(2)} />
                      <Legend />
                      <Bar dataKey="value" name="Quantity" fill="hsl(var(--p))">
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
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

export default function ShingleCalculator() {
  const [result, setResult] = useState(0);
  
  const calculate = () => {
    // TODO: Implement calculation logic
    setResult(Math.random() * 100);
  };
  
  return (
    <div className="space-y-3">
      <div className="card bg-base-100">
        <div className="card-body">
          <h3 className="card-title">Shingle Calculator</h3>
          <p className="text-base-content/70">Calculate the number of shingles needed for your roof.</p>
          <button onClick={calculate} className="btn btn-primary">
            Calculate
          </button>
          {result > 0 && (
            <div className="mt-4">
              <p className="text-lg font-bold">Result: {result.toFixed(2)}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}