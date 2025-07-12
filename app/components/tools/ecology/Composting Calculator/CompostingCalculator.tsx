"use client";

import { useState, useMemo } from 'react';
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
  ResponsiveContainer,
  Cell,
  Label
} from 'recharts';

export default function CompostingCalculator() {
  const [greenWasteWeight, setGreenWasteWeight] = useState<number>(50); // kg
  const [brownWasteWeight, setBrownWasteWeight] = useState<number>(150); // kg
  const [greenCNRatio, setGreenCNRatio] = useState<number>(20); // Average C:N for green waste
  const [brownCNRatio, setBrownCNRatio] = useState<number>(60); // Average C:N for brown waste
  const [calculatedCNRatio, setCalculatedCNRatio] = useState<number>(0);
  const [estimatedCompostWeight, setEstimatedCompostWeight] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);

  const calculateCompost = () => {
    if (greenWasteWeight <= 0 || brownWasteWeight <= 0 || greenCNRatio <= 0 || brownCNRatio <= 0) {
      setError('All input values must be positive numbers.');
      setIsCalculated(false);
      return;
    }
    setError('');

    // Calculate total carbon and nitrogen
    const greenCarbon = greenWasteWeight * (greenCNRatio / (greenCNRatio + 1));
    const greenNitrogen = greenWasteWeight * (1 / (greenCNRatio + 1));

    const brownCarbon = brownWasteWeight * (brownCNRatio / (brownCNRatio + 1));
    const brownNitrogen = brownWasteWeight * (1 / (brownCNRatio + 1));

    const totalCarbon = greenCarbon + brownCarbon;
    const totalNitrogen = greenNitrogen + brownNitrogen;

    const cnRatio = totalCarbon / totalNitrogen;
    setCalculatedCNRatio(parseFloat(cnRatio.toFixed(2)));

    // Estimate compost weight (simplified: assume 50% mass reduction)
    const totalWaste = greenWasteWeight + brownWasteWeight;
    setEstimatedCompostWeight(parseFloat((totalWaste * 0.5).toFixed(2)));

    setIsCalculated(true);
  };

  const clearAll = () => {
    setGreenWasteWeight(50);
    setBrownWasteWeight(150);
    setGreenCNRatio(20);
    setBrownCNRatio(60);
    setCalculatedCNRatio(0);
    setEstimatedCompostWeight(0);
    setIsCalculated(false);
    setError('');
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    const data = [];
    // Simulate C:N ratio for varying green waste proportions
    for (let i = 10; i <= 90; i += 10) {
      const simulatedGreenWeight = (greenWasteWeight + brownWasteWeight) * (i / 100);
      const simulatedBrownWeight = (greenWasteWeight + brownWasteWeight) * (1 - (i / 100));

      const greenCarbon = simulatedGreenWeight * (greenCNRatio / (greenCNRatio + 1));
      const greenNitrogen = simulatedGreenWeight * (1 / (greenCNRatio + 1));

      const brownCarbon = simulatedBrownWeight * (brownCNRatio / (brownCNRatio + 1));
      const brownNitrogen = simulatedBrownWeight * (1 / (brownCNRatio + 1));

      const totalCarbon = greenCarbon + brownCarbon;
      const totalNitrogen = greenNitrogen + brownNitrogen;

      const cnRatio = totalCarbon / totalNitrogen;
      data.push({ greenRatio: i, cnRatio: parseFloat(cnRatio.toFixed(2)) });
    }
    return data;
  }, [isCalculated, greenWasteWeight, brownWasteWeight, greenCNRatio, brownCNRatio]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Composting Inputs</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Green Waste Weight (e.g., kg)</span></label>
              <input type="number" value={greenWasteWeight} onChange={(e) => setGreenWasteWeight(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 50" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Brown Waste Weight (e.g., kg)</span></label>
              <input type="number" value={brownWasteWeight} onChange={(e) => setBrownWasteWeight(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 150" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Average C:N Ratio for Green Waste</span></label>
              <input type="number" value={greenCNRatio} onChange={(e) => setGreenCNRatio(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 20" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Average C:N Ratio for Brown Waste</span></label>
              <input type="number" value={brownCNRatio} onChange={(e) => setBrownCNRatio(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 60" />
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
                        <p>The Composting Calculator helps you achieve the ideal Carbon-to-Nitrogen (C:N) ratio for efficient composting, and estimates the amount of finished compost you can expect.</p>
                        <p>Composting is a natural process of recycling organic matter, such as leaves and food scraps, into a valuable fertilizer that enriches soil and reduces waste.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Calculated C:N Ratio = (Total Carbon) / (Total Nitrogen)</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Estimated Compost Weight = (Green Waste Weight + Brown Waste Weight) * 0.5 (assuming 50% mass reduction)</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateCompost} className="btn btn-primary w-full btn-lg">
                 Calculate Compost Metrics
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to calculate composting metrics</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Composting Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Calculated C:N Ratio:</span>
                    <span className="font-bold text-primary">{calculatedCNRatio}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Estimated Compost Weight:</span>
                    <span className="font-bold text-accent">{estimatedCompostWeight} kg</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">C:N Ratio vs. Green Waste Proportion</h3>
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="greenRatio" label={{ value: "Green Waste Proportion (% of total)", position: "insideBottom", offset: 0 }} />
                      <YAxis label={{ value: "C:N Ratio", angle: -90, position: "insideLeft" }} />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="cnRatio" stroke="hsl(var(--p))" activeDot={{ r: 8 }} />
                    </LineChart>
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