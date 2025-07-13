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

export default function SlateRoofingCalculator() {
  const [roofLength, setRoofLength] = useState<number>(0);
  const [roofWidth, setRoofWidth] = useState<number>(0);
  const [pitchRise, setPitchRise] = useState<number>(0);
  const [pitchRun, setPitchRun] = useState<number>(12); // Standard 12 inches run
  const [slateLength, setSlateLength] = useState<number>(24); // Default slate length in inches
  const [slateWidth, setSlateWidth] = useState<number>(12); // Default slate width in inches
  const [headlap, setHeadlap] = useState<number>(3); // Default headlap in inches
  const [wastePercentage, setWastePercentage] = useState<number>(0.10); // 10% waste as a default
  const [slateWeightPerSqFt, setSlateWeightPerSqFt] = useState<number>(8); // Default slate weight per sq ft in lbs

  const [results, setResults] = useState({
    totalRoofArea: 0,
    numSlates: 0,
    totalWeight: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateSlateRoofing = () => {
    if (roofLength <= 0 || roofWidth <= 0 || pitchRise < 0 || pitchRun <= 0 || slateLength <= 0 || slateWidth <= 0 || headlap < 0 || wastePercentage < 0 || slateWeightPerSqFt <= 0) {
      setError('Please enter valid positive numbers for all fields.');
      setIsCalculated(false);
      return;
    }

    setError('');

    // Calculate roof slope length using Pythagorean theorem
    const slopeLength = Math.sqrt(Math.pow(roofWidth / 2, 2) + Math.pow((roofWidth / 2) * (pitchRise / pitchRun), 2)) * 2;
    const actualRoofArea = roofLength * slopeLength;

    // Calculate exposed area of one slate in sq ft
    const exposedLength = (slateLength - headlap) / 12; // Convert to feet
    const exposedWidth = slateWidth / 12; // Convert to feet
    const exposedAreaPerSlate = exposedLength * exposedWidth;

    const numSlatesNeeded = (actualRoofArea / exposedAreaPerSlate) * (1 + wastePercentage);
    const totalWeight = actualRoofArea * slateWeightPerSqFt * (1 + wastePercentage);

    setResults({
      totalRoofArea: parseFloat(actualRoofArea.toFixed(2)),
      numSlates: Math.ceil(numSlatesNeeded),
      totalWeight: parseFloat(totalWeight.toFixed(2)),
    });
    setIsCalculated(true);
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Total Roof Area (sq ft)', value: results.totalRoofArea },
      { name: 'Number of Slates', value: results.numSlates },
      { name: 'Total Weight (lbs)', value: results.totalWeight },
    ];
  }, [isCalculated, results.totalRoofArea, results.numSlates, results.totalWeight]);

  const clearAll = () => {
    setRoofLength(0);
    setRoofWidth(0);
    setPitchRise(0);
    setPitchRun(12);
    setSlateLength(24);
    setSlateWidth(12);
    setHeadlap(3);
    setWastePercentage(0.10);
    setSlateWeightPerSqFt(8);
    setResults({ totalRoofArea: 0, numSlates: 0, totalWeight: 0 });
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Slate Roofing Inputs</h2>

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

            <div className="divider">Slate Dimensions</div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Slate Length (inches)</span></label>
              <input type="number" value={slateLength} onChange={(e) => setSlateLength(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 24" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Slate Width (inches)</span></label>
              <input type="number" value={slateWidth} onChange={(e) => setSlateWidth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 12" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Headlap (inches)</span></label>
              <input type="number" value={headlap} onChange={(e) => setHeadlap(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 3" />
              <label className="label">
                <span className="label-text-alt">The amount one slate overlaps the next</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Waste Percentage (e.g., 0.10 for 10%)</span></label>
              <input type="number" value={wastePercentage} onChange={(e) => setWastePercentage(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.10" step="0.01" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Slate Weight per Sq Ft (lbs)</span></label>
              <input type="number" value={slateWeightPerSqFt} onChange={(e) => setSlateWeightPerSqFt(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 8" />
              <label className="label">
                <span className="label-text-alt">Average weight of slate per square foot</span>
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
                        <p>This calculator helps you estimate the amount of slate roofing material needed for your project, considering roof dimensions, pitch, slate size, headlap, and waste. It also estimates the total weight of the slate roof.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateSlateRoofing} className="btn btn-primary w-full btn-lg">
                 Calculate Slate Roofing
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter dimensions to calculate slate roofing materials</p>}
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
                    <span className="text-base-content/70">Number of Slates:</span>
                    <span className="font-bold text-accent">{results.numSlates}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Weight:</span>
                    <span className="font-bold text-secondary">{results.totalWeight} lbs</span>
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