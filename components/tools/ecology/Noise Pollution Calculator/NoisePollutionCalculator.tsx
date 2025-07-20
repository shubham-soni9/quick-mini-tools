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

export default function NoisePollutionCalculator() {
  const [sourceNoiseLevel, setSourceNoiseLevel] = useState<number>(90); // dB
  const [distance, setDistance] = useState<number>(10); // meters
  const [environmentalSensitivity, setEnvironmentalSensitivity] = useState<number>(5); // 1-10
  const [perceivedNoiseLevel, setPerceivedNoiseLevel] = useState<number>(0);
  const [impactScore, setImpactScore] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);

  const calculateNoiseImpact = async () => {
    if (sourceNoiseLevel < 0 || distance <= 0 || environmentalSensitivity < 1 || environmentalSensitivity > 10) {
      setError('Source noise level must be non-negative. Distance must be positive. Environmental sensitivity between 1 and 10.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    // Simplified noise attenuation model (inverse square law for point source, then adjusted)
    // Assumes spherical spreading and some atmospheric absorption
    const perceived = sourceNoiseLevel - (20 * Math.log10(distance)) - (0.5 * distance / 1000); // Simplified
    setPerceivedNoiseLevel(parseFloat(perceived.toFixed(2)));

    // Simplified Impact Score: Perceived Noise Level * Environmental Sensitivity / 10
    const calculatedImpact = (perceived * environmentalSensitivity) / 10;
    setImpactScore(parseFloat(calculatedImpact.toFixed(2)));

    setIsCalculated(true);
    setIsChartLoading(true);

    // Calculate chart data asynchronously to prevent UI blocking
    setTimeout(() => {
      const data = [];
      for (let i = 1; i <= 500; i += 20) {
        const simulatedPerceived = sourceNoiseLevel - (20 * Math.log10(i)) - (0.5 * i / 1000);
        data.push({ distance: i, noiseLevel: parseFloat(simulatedPerceived.toFixed(2)) });
      }
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setSourceNoiseLevel(90);
    setDistance(10);
    setEnvironmentalSensitivity(5);
    setPerceivedNoiseLevel(0);
    setImpactScore(0);
    setIsCalculated(false);
    setError('');
    setChartData([]);
    setIsChartLoading(false);
  };

  const [chartData, setChartData] = useState<Array<{distance: number, noiseLevel: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Noise Pollution Inputs</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Source Noise Level (dB)</span></label>
              <input type="number" value={sourceNoiseLevel} onChange={(e) => setSourceNoiseLevel(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 90" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Distance From Source (meters)</span></label>
              <input type="number" value={distance} onChange={(e) => setDistance(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Environmental Sensitivity (1=Low, 10=High)</span></label>
              <input type="number" value={environmentalSensitivity} onChange={(e) => setEnvironmentalSensitivity(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5" min="1" max="10" />
              <label className="label">
                <span className="label-text-alt">e.g., 1 for urban, 10 for pristine wilderness.</span>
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
                        <p>The Noise Pollution Calculator estimates the perceived noise level at a given distance from a source and a simplified 'Impact Score' based on the noise level and the sensitivity of the environment.</p>
                        <p>Noise pollution is excessive or unwanted sound that can have adverse effects on human health, wildlife, and environmental quality.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Perceived Noise Level (dB) = Source Noise Level - (20 * log10(Distance)) - (0.5 * Distance / 1000)</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Impact Score = Perceived Noise Level * Environmental Sensitivity / 10</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateNoiseImpact} className="btn btn-primary w-full btn-lg">
                 Calculate Noise Impact
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to estimate noise pollution impact</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Estimated Noise Impact</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Perceived Noise Level:</span>
                    <span className="font-bold text-primary">{perceivedNoiseLevel} dB</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Impact Score:</span>
                    <span className="font-bold text-accent">{impactScore}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Perceived Noise Level vs. Distance</h3>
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
                        <XAxis dataKey="distance" label={{ value: "Distance From Source (meters)", position: "insideBottom", offset: 0 }} />
                        <YAxis label={{ value: "Perceived Noise Level (dB)", angle: -90, position: "insideLeft" }} />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="noiseLevel" stroke="#10b981" activeDot={{ r: 8 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex items-center justify-center h-full text-base-content/60">
                      Click "Calculate Noise Impact" to generate chart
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