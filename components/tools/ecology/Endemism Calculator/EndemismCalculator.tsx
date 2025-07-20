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

export default function EndemismCalculator() {
  const [totalSpecies, setTotalSpecies] = useState<number>(1000);
  const [endemicSpecies, setEndemicSpecies] = useState<number>(200);
  const [endemismPercentage, setEndemismPercentage] = useState<number>(0);
  const [conservationValueScore, setConservationValueScore] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);
  const [chartData, setChartData] = useState<Array<{endemicCount: number, conservationValue: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  const calculateEndemism = async () => {
    if (totalSpecies <= 0 || endemicSpecies < 0) {
      setError('Total species must be positive. Endemic species must be non-negative.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    if (endemicSpecies > totalSpecies) {
      setError('Endemic species cannot exceed total species.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    // Endemism Percentage = (Endemic Species / Total Species) * 100
    const calculatedEndemismPercentage = (endemicSpecies / totalSpecies) * 100;
    setEndemismPercentage(parseFloat(calculatedEndemismPercentage.toFixed(2)));

    // Conservation Value Score: A simplified score based on endemism percentage
    const score = calculatedEndemismPercentage * 0.5; // Example weighting
    setConservationValueScore(parseFloat(score.toFixed(2)));

    setIsCalculated(true);
    setIsChartLoading(true);

    setTimeout(() => {
      const data = [];
      for (let i = 0; i <= totalSpecies; i += Math.max(1, Math.floor(totalSpecies / 10))) {
        const simulatedEndemismPercentage = (i / totalSpecies) * 100;
        const simulatedScore = simulatedEndemismPercentage * 0.5;
        data.push({ endemicCount: i, conservationValue: parseFloat(simulatedScore.toFixed(2)) });
      }
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setTotalSpecies(1000);
    setEndemicSpecies(200);
    setEndemismPercentage(0);
    setConservationValueScore(0);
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
            <h2 className="card-title">Endemism Inputs</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Total Number of Species in Area</span></label>
              <input type="number" value={totalSpecies} onChange={(e) => setTotalSpecies(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1000" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Number of Endemic Species in Area</span></label>
              <input type="number" value={endemicSpecies} onChange={(e) => setEndemicSpecies(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 200" />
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
                        <p>The Endemism Calculator helps quantify the uniqueness of species within a given geographical area. It calculates the percentage of endemic species and a simplified 'Conservation Value Score'.</p>
                        <p>Endemism refers to the ecological state of a species being unique to a defined geographic location, such as an island, nation, country or other defined zone, or habitat type.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Endemism Percentage = (Number of Endemic Species / Total Number of Species) * 100</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Conservation Value Score = Endemism Percentage * 0.5</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateEndemism} className="btn btn-primary w-full btn-lg">
                 Calculate Endemism
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to calculate endemism metrics</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Endemism Metrics</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Endemism Percentage:</span>
                    <span className="font-bold text-primary">{endemismPercentage}%</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Conservation Value Score:</span>
                    <span className="font-bold text-accent">{conservationValueScore}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Conservation Value vs. Endemic Species Count</h3>
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : chartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="endemicCount" label={{ value: "Number of Endemic Species", position: "insideBottom", offset: 0 }} />
                        <YAxis label={{ value: "Conservation Value Score", angle: -90, position: "insideLeft" }} />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="conservationValue" stroke="#10b981" activeDot={{ r: 8 }} />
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