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

export default function GardenCalculator() {
  const [gardenLength, setGardenLength] = useState<number>(0); // feet
  const [gardenWidth, setGardenWidth] = useState<number>(0); // feet
  const [plantSpacing, setPlantSpacing] = useState<number>(6); // inches
  const [rowSpacing, setRowSpacing] = useState<number>(12); // inches

  const [results, setResults] = useState({
    gardenArea: 0,
    numPlants: 0,
    numRows: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateGarden = () => {
    if (gardenLength <= 0 || gardenWidth <= 0 || plantSpacing <= 0 || rowSpacing <= 0) {
      setError('Please enter valid positive numbers for all fields.');
      setIsCalculated(false);
      return;
    }

    setError('');

    const gardenArea = gardenLength * gardenWidth;

    // Convert spacing to feet
    const plantSpacingFt = plantSpacing / 12;
    const rowSpacingFt = rowSpacing / 12;

    const numPlantsPerRow = Math.floor(gardenWidth / plantSpacingFt);
    const numRows = Math.floor(gardenLength / rowSpacingFt);
    const numPlants = numPlantsPerRow * numRows;

    setResults({
      gardenArea: parseFloat(gardenArea.toFixed(2)),
      numPlants: Math.floor(numPlants),
      numRows: Math.floor(numRows),
    });
    setIsCalculated(true);
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Garden Area (sq ft)', value: results.gardenArea },
      { name: 'Number of Plants', value: results.numPlants },
      { name: 'Number of Rows', value: results.numRows },
    ];
  }, [isCalculated, results.gardenArea, results.numPlants, results.numRows]);

  const clearAll = () => {
    setGardenLength(0);
    setGardenWidth(0);
    setPlantSpacing(6);
    setRowSpacing(12);
    setResults({
      gardenArea: 0,
      numPlants: 0,
      numRows: 0,
    });
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Garden Inputs</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Garden Length (feet)</span></label>
              <input type="number" value={gardenLength} onChange={(e) => setGardenLength(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 20" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Garden Width (feet)</span></label>
              <input type="number" value={gardenWidth} onChange={(e) => setGardenWidth(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Plant Spacing (inches)</span></label>
              <input type="number" value={plantSpacing} onChange={(e) => setPlantSpacing(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 6" />
              <label className="label">
                <span className="label-text-alt">Distance between individual plants in a row</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Row Spacing (inches)</span></label>
              <input type="number" value={rowSpacing} onChange={(e) => setRowSpacing(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 12" />
              <label className="label">
                <span className="label-text-alt">Distance between rows of plants</span>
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
                        <p>This calculator helps estimate garden area, the number of plants, and rows needed based on garden dimensions and plant/row spacing. It is useful for garden planning and material estimation.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateGarden} className="btn btn-primary w-full btn-lg">
                 Calculate Garden Requirements
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter garden details to calculate planting requirements</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Garden Area:</span>
                    <span className="font-bold text-primary">{results.gardenArea} sq ft</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Number of Plants:</span>
                    <span className="font-bold text-accent">{results.numPlants}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Number of Rows:</span>
                    <span className="font-bold text-info">{results.numRows}</span>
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
                        <Label value="Quantity" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip formatter={(value: number) => value.toFixed(0)} />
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