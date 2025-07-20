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

export default function HabitatFragmentationCalculator() {
  const [initialHabitatArea, setInitialHabitatArea] = useState<number>(1000); // hectares
  const [fragmentationEvents, setFragmentationEvents] = useState<number>(5); // number of events
  const [edgeEffectFactor, setEdgeEffectFactor] = useState<number>(0.1); // 0-1
  const [numberOfPatches, setNumberOfPatches] = useState<number>(0);
  const [averagePatchSize, setAveragePatchSize] = useState<number>(0);
  const [edgeEffectPercentage, setEdgeEffectPercentage] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);

  const calculateFragmentation = async () => {
    if (initialHabitatArea <= 0 || fragmentationEvents < 0 || edgeEffectFactor < 0 || edgeEffectFactor > 1) {
      setError('Initial habitat area must be positive. Fragmentation events non-negative. Edge effect factor between 0 and 1.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    // Simplified model:
    // Number of patches increases with fragmentation events
    const calculatedNumberOfPatches = fragmentationEvents === 0 ? 1 : fragmentationEvents * 2; // Example
    setNumberOfPatches(calculatedNumberOfPatches);

    // Average patch size decreases
    const calculatedAveragePatchSize = initialHabitatArea / calculatedNumberOfPatches;
    setAveragePatchSize(parseFloat(calculatedAveragePatchSize.toFixed(2)));

    // Edge effect percentage increases with fragmentation
    const calculatedEdgeEffectPercentage = (fragmentationEvents * edgeEffectFactor * 100) / initialHabitatArea; // Simplified
    setEdgeEffectPercentage(parseFloat(calculatedEdgeEffectPercentage.toFixed(2)));

    setIsCalculated(true);
    setIsChartLoading(true);

    // Calculate chart data asynchronously to prevent UI blocking
    setTimeout(() => {
      const data = [];
      for (let i = 0; i <= 10; i++) {
        const simulatedNumPatches = i === 0 ? 1 : i * 2;
        const simulatedAvgPatchSize = initialHabitatArea / simulatedNumPatches;
        data.push({ fragmentationEvents: i, averagePatchSize: parseFloat(simulatedAvgPatchSize.toFixed(2)) });
      }
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setInitialHabitatArea(1000);
    setFragmentationEvents(5);
    setEdgeEffectFactor(0.1);
    setNumberOfPatches(0);
    setAveragePatchSize(0);
    setEdgeEffectPercentage(0);
    setIsCalculated(false);
    setError('');
    setChartData([]);
    setIsChartLoading(false);
  };

  const [chartData, setChartData] = useState<Array<{fragmentationEvents: number, averagePatchSize: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Habitat Fragmentation Inputs</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Initial Habitat Area (hectares)</span></label>
              <input type="number" value={initialHabitatArea} onChange={(e) => setInitialHabitatArea(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1000" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Number of Fragmentation Events</span></label>
              <input type="number" value={fragmentationEvents} onChange={(e) => setFragmentationEvents(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Edge Effect Factor (0-1)</span></label>
              <input type="number" value={edgeEffectFactor} onChange={(e) => setEdgeEffectFactor(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.1" step="0.01" min="0" max="1" />
              <label className="label">
                <span className="label-text-alt">Higher value means greater impact of edges.</span>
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
                        <p>The Habitat Fragmentation Calculator estimates the number of habitat patches, average patch size, and the percentage of edge effect based on initial habitat area and fragmentation events.</p>
                        <p>Habitat fragmentation is the process by which large, continuous habitats are broken into smaller, isolated patches, often due to human activities. It is a major threat to biodiversity.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Average Patch Size = Initial Habitat Area / Number of Patches</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Edge Effect Percentage = (Fragmentation Events * Edge Effect Factor * 100) / Initial Habitat Area</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateFragmentation} className="btn btn-primary w-full btn-lg">
                 Calculate Fragmentation Metrics
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to estimate habitat fragmentation</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Fragmentation Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Number of Patches:</span>
                    <span className="font-bold text-primary">{numberOfPatches}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Average Patch Size:</span>
                    <span className="font-bold text-accent">{averagePatchSize} hectares</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Edge Effect Percentage:</span>
                    <span className="font-bold text-info">{edgeEffectPercentage}%</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Average Patch Size vs. Fragmentation Events</h3>
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                      <span className="ml-2 text-base-content/70">Generating chart...</span>
                    </div>
                  ) : chartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="fragmentationEvents" label={{ value: "Number of Fragmentation Events", position: "insideBottom", offset: 0 }} />
                        <YAxis label={{ value: "Average Patch Size (hectares)", angle: -90, position: "insideLeft" }} />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="averagePatchSize" stroke="#10b981" activeDot={{ r: 8 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex items-center justify-center h-full text-base-content/60">
                      Click "Calculate Fragmentation Metrics" to generate chart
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