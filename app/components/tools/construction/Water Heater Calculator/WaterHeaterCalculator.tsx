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

export default function WaterHeaterCalculator() {
  const [numBedrooms, setNumBedrooms] = useState<number>(0);
  const [numBathrooms, setNumBathrooms] = useState<number>(0);
  const [numPeople, setNumPeople] = useState<number>(0);
  const [peakHourDemand, setPeakHourDemand] = useState<number>(0); // gallons

  const [results, setResults] = useState({
    recommendedTankSize: 0,
    firstHourRating: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateWaterHeater = () => {
    if (numBedrooms < 0 || numBathrooms < 0 || numPeople < 0 || peakHourDemand < 0) {
      setError('Please enter non-negative numbers for all fields.');
      setIsCalculated(false);
      return;
    }

    setError('');

    // Simplified Water Heater Sizing (based on common guidelines)
    // This is a highly simplified example and does not replace local code requirements or detailed calculations.
    let recommendedTankSize = 0;
    let estimatedPeakDemand = 0;

    // Estimate peak hour demand based on number of bathrooms and bedrooms
    if (numBathrooms === 1) {
      if (numBedrooms <= 2) estimatedPeakDemand = 30; // gallons
      else if (numBedrooms === 3) estimatedPeakDemand = 40;
      else if (numBedrooms === 4) estimatedPeakDemand = 40;
      else estimatedPeakDemand = 50;
    } else if (numBathrooms === 2) {
      if (numBedrooms <= 2) estimatedPeakDemand = 40;
      else if (numBedrooms === 3) estimatedPeakDemand = 50;
      else if (numBedrooms === 4) estimatedPeakDemand = 50;
      else estimatedPeakDemand = 60;
    } else if (numBathrooms >= 3) {
      if (numBedrooms <= 2) estimatedPeakDemand = 50;
      else if (numBedrooms === 3) estimatedPeakDemand = 60;
      else if (numBedrooms === 4) estimatedPeakDemand = 70;
      else estimatedPeakDemand = 80;
    }

    // Use user-provided peak hour demand if available, otherwise use estimated
    const actualPeakDemand = peakHourDemand > 0 ? peakHourDemand : estimatedPeakDemand;

    // Simple mapping for recommended tank size based on peak demand
    if (actualPeakDemand <= 30) recommendedTankSize = 30;
    else if (actualPeakDemand <= 40) recommendedTankSize = 40;
    else if (actualPeakDemand <= 50) recommendedTankSize = 50;
    else if (actualPeakDemand <= 60) recommendedTankSize = 60;
    else if (actualPeakDemand <= 80) recommendedTankSize = 80;
    else recommendedTankSize = 100; // Larger sizes

    // First Hour Rating (FHR) is typically tank size + recovery rate
    // For simplicity, we'll assume a basic recovery rate for estimation
    const recoveryRate = recommendedTankSize * 0.5; // Example: 50% of tank size per hour
    const firstHourRating = recommendedTankSize + recoveryRate;

    setResults({
      recommendedTankSize: parseFloat(recommendedTankSize.toFixed(0)),
      firstHourRating: parseFloat(firstHourRating.toFixed(0)),
    });
    setIsCalculated(true);
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Recommended Tank Size (gallons)', value: results.recommendedTankSize },
      { name: 'Estimated First Hour Rating (gallons)', value: results.firstHourRating },
    ];
  }, [isCalculated, results.recommendedTankSize, results.firstHourRating]);

  const clearAll = () => {
    setNumBedrooms(0);
    setNumBathrooms(0);
    setNumPeople(0);
    setPeakHourDemand(0);
    setResults({
      recommendedTankSize: 0,
      firstHourRating: 0,
    });
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Water Heater Inputs</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Number of Bedrooms</span></label>
              <input type="number" value={numBedrooms} onChange={(e) => setNumBedrooms(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 3" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Number of Bathrooms</span></label>
              <input type="number" value={numBathrooms} onChange={(e) => setNumBathrooms(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 2" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Number of People in Household</span></label>
              <input type="number" value={numPeople} onChange={(e) => setNumPeople(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 4" />
              <label className="label">
                <span className="label-text-alt">Used for general estimation if peak hour demand is unknown</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Peak Hour Hot Water Demand (gallons)</span></label>
              <input type="number" value={peakHourDemand} onChange={(e) => setPeakHourDemand(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 50" />
              <label className="label">
                <span className="label-text-alt">Estimated maximum hot water usage during a single hour (optional)</span>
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
                        <p>This calculator provides a simplified estimation of recommended water heater tank size and first hour rating based on household size and hot water demand. It is for preliminary estimates only and does not replace professional plumbing design or local code compliance.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateWaterHeater} className="btn btn-primary w-full btn-lg">
                 Calculate Water Heater
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter household details to calculate water heater requirements</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Recommended Tank Size:</span>
                    <span className="font-bold text-primary">{results.recommendedTankSize} gallons</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Estimated First Hour Rating (FHR):</span>
                    <span className="font-bold text-accent">{results.firstHourRating} gallons</span>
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
                        <Label value="Gallons" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip formatter={(value: number) => `${value.toFixed(0)} gallons`} />
                      <Legend />
                      <Bar dataKey="value" name="Gallons" fill="hsl(var(--p))">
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