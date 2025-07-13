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

export default function SepticTankCalculator() {
  const [numBedrooms, setNumBedrooms] = useState<number>(0);
  const [dailyWastewaterFlow, setDailyWastewaterFlow] = useState<number>(0); // gallons per day (gpd)
  const [soilPercolationRate, setSoilPercolationRate] = useState<number>(0); // minutes per inch

  const [results, setResults] = useState({
    minTankCapacity: 0,
    drainfieldArea: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateSepticTank = () => {
    if (numBedrooms <= 0 || dailyWastewaterFlow <= 0 || soilPercolationRate <= 0) {
      setError('Please enter valid positive numbers for all fields.');
      setIsCalculated(false);
      return;
    }

    setError('');

    // Simplified Septic Tank Sizing (based on bedrooms and flow)
    // This is a highly simplified example and does not replace local code requirements.
    let minTankCapacity = 0;
    if (numBedrooms <= 2) {
      minTankCapacity = 750;
    } else if (numBedrooms === 3) {
      minTankCapacity = 1000;
    } else if (numBedrooms === 4) {
      minTankCapacity = 1200;
    } else {
      minTankCapacity = 250 * numBedrooms; // General rule for >4 bedrooms
    }
    minTankCapacity = Math.max(minTankCapacity, dailyWastewaterFlow * 1.5); // Ensure capacity covers flow

    // Simplified Drainfield Area Calculation (based on flow and percolation rate)
    // This is a very simplified approach and does not replace actual soil absorption tests.
    const absorptionRate = 120 / soilPercolationRate; // gallons per day per sq ft (gpd/sq ft)
    const drainfieldArea = dailyWastewaterFlow / absorptionRate; // sq ft

    setResults({
      minTankCapacity: parseFloat(minTankCapacity.toFixed(0)),
      drainfieldArea: parseFloat(drainfieldArea.toFixed(2)),
    });
    setIsCalculated(true);
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Minimum Tank Capacity (gallons)', value: results.minTankCapacity },
      { name: 'Drainfield Area (sq ft)', value: results.drainfieldArea },
    ];
  }, [isCalculated, results.minTankCapacity, results.drainfieldArea]);

  const clearAll = () => {
    setNumBedrooms(0);
    setDailyWastewaterFlow(0);
    setSoilPercolationRate(0);
    setResults({
      minTankCapacity: 0,
      drainfieldArea: 0,
    });
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Septic Tank Inputs</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Number of Bedrooms</span></label>
              <input type="number" value={numBedrooms} onChange={(e) => setNumBedrooms(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 3" />
              <label className="label">
                <span className="label-text-alt">Used to estimate daily wastewater flow</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Daily Wastewater Flow (gallons per day)</span></label>
              <input type="number" value={dailyWastewaterFlow} onChange={(e) => setDailyWastewaterFlow(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 360 (for 3 bedrooms)" />
              <label className="label">
                <span className="label-text-alt">Estimated water usage per day (e.g., 120 gpd per bedroom)</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Soil Percolation Rate (minutes per inch)</span></label>
              <input type="number" value={soilPercolationRate} onChange={(e) => setSoilPercolationRate(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 30" />
              <label className="label">
                <span className="label-text-alt">Time it takes for water to drop one inch in a test hole (lower is better)</span>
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
                        <p>This calculator provides a simplified estimation of septic tank capacity and drainfield area based on the number of bedrooms, daily wastewater flow, and soil percolation rate. It is for preliminary estimates only and does not replace professional site evaluation and local code compliance.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateSepticTank} className="btn btn-primary w-full btn-lg">
                 Calculate Septic Tank
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter details to calculate septic system requirements</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Minimum Tank Capacity:</span>
                    <span className="font-bold text-primary">{results.minTankCapacity} gallons</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Drainfield Area:</span>
                    <span className="font-bold text-accent">{results.drainfieldArea} sq ft</span>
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
                      <Tooltip formatter={(value: number, name: string) => `${value.toFixed(2)} ${name.includes('Capacity') ? 'gallons' : 'sq ft'}`} />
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