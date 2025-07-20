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

export default function BiodiversityHotspotCalculator() {
  const [endemicSpecies, setEndemicSpecies] = useState<number>(1500);
  const [threatenedSpecies, setThreatenedSpecies] = useState<number>(500);
  const [originalHabitatExtent, setOriginalHabitatExtent] = useState<number>(100000);
  const [remainingHabitatExtent, setRemainingHabitatExtent] = useState<number>(20000);
  const [hotspotScore, setHotspotScore] = useState<number>(0);
  const [habitatLossPercentage, setHabitatLossPercentage] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);
  const [chartData, setChartData] = useState<Array<{habitatLoss: number, hotspotScore: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  const calculateHotspot = async () => {
    if (endemicSpecies <= 0 || threatenedSpecies < 0 || originalHabitatExtent <= 0 || remainingHabitatExtent < 0) {
      setError('Please enter valid positive numbers for endemic species, original habitat extent, and non-negative for threatened species and remaining habitat.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    if (remainingHabitatExtent > originalHabitatExtent) {
      setError('Remaining habitat cannot be greater than original habitat extent.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    // Hotspot Score: A simplified score based on endemic and threatened species, inversely proportional to remaining habitat
    const score = (endemicSpecies * 0.6) + (threatenedSpecies * 0.4) / (remainingHabitatExtent / originalHabitatExtent);
    setHotspotScore(parseFloat(score.toFixed(2)));

    const lossPercentage = ((originalHabitatExtent - remainingHabitatExtent) / originalHabitatExtent) * 100;
    setHabitatLossPercentage(parseFloat(lossPercentage.toFixed(2)));

    setIsCalculated(true);
    setIsChartLoading(true);

    setTimeout(() => {
      const data = [];
      // Simulate hotspot score across different habitat loss percentages
      for (let i = 0; i <= 90; i += 10) {
        const currentRemainingHabitat = originalHabitatExtent * (1 - (i / 100));
        const simulatedScore = (endemicSpecies * 0.6) + (threatenedSpecies * 0.4) / (currentRemainingHabitat / originalHabitatExtent);
        data.push({ habitatLoss: i, hotspotScore: parseFloat(simulatedScore.toFixed(2)) });
      }
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setEndemicSpecies(1500);
    setThreatenedSpecies(500);
    setOriginalHabitatExtent(100000);
    setRemainingHabitatExtent(20000);
    setHotspotScore(0);
    setHabitatLossPercentage(0);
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
            <h2 className="card-title">Biodiversity Hotspot Inputs</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Number of Endemic Species</span></label>
              <input type="number" value={endemicSpecies} onChange={(e) => setEndemicSpecies(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1500" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Number of Threatened Species</span></label>
              <input type="number" value={threatenedSpecies} onChange={(e) => setThreatenedSpecies(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 500" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Original Habitat Extent (sq km)</span></label>
              <input type="number" value={originalHabitatExtent} onChange={(e) => setOriginalHabitatExtent(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 100000" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Remaining Habitat Extent (sq km)</span></label>
              <input type="number" value={remainingHabitatExtent} onChange={(e) => setRemainingHabitatExtent(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 20000" />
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
                        <p>The Biodiversity Hotspot Calculator helps identify and analyze areas of high biodiversity that are under significant threat. It considers the number of endemic species, threatened species, and the extent of habitat loss to derive a Hotspot Score.</p>
                        <p>Biodiversity hotspots are regions with a high level of endemic species that have experienced significant habitat loss, making them critical areas for conservation efforts.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Hotspot Score = (Endemic Species * 0.6) + (Threatened Species * 0.4) / (Remaining Habitat / Original Habitat)</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Habitat Loss Percentage = ((Original Habitat - Remaining Habitat) / Original Habitat) * 100</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateHotspot} className="btn btn-primary w-full btn-lg">
                 Calculate Hotspot Score
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to calculate biodiversity hotspot metrics</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Hotspot Metrics</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Hotspot Score:</span>
                    <span className="font-bold text-primary">{hotspotScore}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Habitat Loss:</span>
                    <span className="font-bold text-accent">{habitatLossPercentage}%</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Hotspot Score vs. Habitat Loss</h3>
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : chartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="habitatLoss" label={{ value: "Habitat Loss (%)", position: "insideBottom", offset: 0 }} />
                        <YAxis label={{ value: "Hotspot Score", angle: -90, position: "insideLeft" }} />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="hotspotScore" stroke="#10b981" activeDot={{ r: 8 }} />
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