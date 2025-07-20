"use client";

import { useState } from 'react';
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

export default function EutrophicationCalculator() {
  const [nitrogenLoad, setNitrogenLoad] = useState<number>(100); // kg/year
  const [phosphorusLoad, setPhosphorusLoad] = useState<number>(10); // kg/year
  const [waterBodyVolume, setWaterBodyVolume] = useState<number>(1000000); // m³
  const [eutrophicationIndex, setEutrophicationIndex] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);
  const [chartData, setChartData] = useState<Array<{nitrogenLoad: number, eutrophicationIndex: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  const calculateEutrophication = async () => {
    if (nitrogenLoad < 0 || phosphorusLoad < 0 || waterBodyVolume <= 0) {
      setError('Nutrient loads must be non-negative. Water body volume must be positive.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    // Simplified Eutrophication Index: (Nitrogen Load + Phosphorus Load * 10) / Water Body Volume * 1000
    // The factor of 10 for phosphorus is illustrative, reflecting its often limiting role.
    // The 1000 factor is to scale the index to a more readable range.
    const index = (nitrogenLoad + (phosphorusLoad * 10)) / waterBodyVolume * 1000;
    setEutrophicationIndex(parseFloat(index.toFixed(2)));
    setIsCalculated(true);
    setIsChartLoading(true);

    setTimeout(() => {
      const data = [];
      for (let i = 0; i <= 500; i += 50) {
        const simulatedIndex = (i + (phosphorusLoad * 10)) / waterBodyVolume * 1000;
        data.push({ nitrogenLoad: i, eutrophicationIndex: parseFloat(simulatedIndex.toFixed(2)) });
      }
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setNitrogenLoad(100);
    setPhosphorusLoad(10);
    setWaterBodyVolume(1000000);
    setEutrophicationIndex(0);
    setIsCalculated(false);
    setError('');
    setChartData([]);
    setIsChartLoading(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Eutrophication Inputs</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Annual Nitrogen Load (kg/year)</span></label>
              <input type="number" value={nitrogenLoad} onChange={(e) => setNitrogenLoad(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 100" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Annual Phosphorus Load (kg/year)</span></label>
              <input type="number" value={phosphorusLoad} onChange={(e) => setPhosphorusLoad(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Water Body Volume (m³)</span></label>
              <input type="number" value={waterBodyVolume} onChange={(e) => setWaterBodyVolume(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1000000" />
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
                        <p>The Eutrophication Calculator estimates a simplified 'Eutrophication Index' based on annual nitrogen and phosphorus loads and the volume of the water body. It helps illustrate the potential for nutrient pollution.</p>
                        <p>Eutrophication is the process by which a body of water becomes overly enriched with nutrients, leading to excessive growth of algae and aquatic plants, and often resulting in oxygen depletion and harm to aquatic life.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Eutrophication Index = (Nitrogen Load + Phosphorus Load * 10) / Water Body Volume * 1000</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateEutrophication} className="btn btn-primary w-full btn-lg">
                 Calculate Eutrophication Index
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to estimate eutrophication potential</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Estimated Eutrophication Index</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Eutrophication Index:</span>
                    <span className="font-bold text-primary">{eutrophicationIndex}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Eutrophication Index vs. Nitrogen Load</h3>
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : chartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="nitrogenLoad" label={{ value: "Annual Nitrogen Load (kg/year)", position: "insideBottom", offset: 0 }} />
                        <YAxis label={{ value: "Eutrophication Index", angle: -90, position: "insideLeft" }} />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="eutrophicationIndex" stroke="#10b981" activeDot={{ r: 8 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex items-center justify-center h-full text-base-content/60">
                      Click calculate to generate chart
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}