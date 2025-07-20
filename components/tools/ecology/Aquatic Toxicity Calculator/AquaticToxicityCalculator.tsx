"use client";

import { useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

export default function AquaticToxicityCalculator() {
  const [concentration, setConcentration] = useState<number>(10);
  const [lc50, setLc50] = useState<number>(100);
  const [toxicityUnit, setToxicityUnit] = useState<number>(0);
  const [hazardQuotient, setHazardQuotient] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);
  const [chartData, setChartData] = useState<Array<{concentration: number, toxicityUnit: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  const calculateAquaticToxicity = async () => {
    if (concentration <= 0 || lc50 <= 0) {
      setError('Concentration and LC50 must be positive numbers.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    const tu = concentration / lc50;
    const hq = concentration / lc50; // For simplicity, HQ is often calculated similarly to TU for single substances

    setToxicityUnit(parseFloat(tu.toFixed(2)));
    setHazardQuotient(parseFloat(hq.toFixed(2)));
    setIsCalculated(true);
    setIsChartLoading(true);

    setTimeout(() => {
      const data = [];
      for (let i = 1; i <= 200; i += 10) {
        const currentConcentration = i;
        const tu = currentConcentration / lc50;
        data.push({ concentration: currentConcentration, toxicityUnit: parseFloat(tu.toFixed(2)) });
      }
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setConcentration(10);
    setLc50(100);
    setToxicityUnit(0);
    setHazardQuotient(0);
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
            <h2 className="card-title">Aquatic Toxicity Inputs</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Substance Concentration (e.g., mg/L)</span></label>
              <input type="number" value={concentration} onChange={(e) => setConcentration(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">LC50 (Lethal Concentration 50%) (e.g., mg/L)</span></label>
              <input type="number" value={lc50} onChange={(e) => setLc50(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 100" />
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
                        <p>The Aquatic Toxicity Calculator helps assess the potential harm of a substance to aquatic organisms. It calculates the Toxicity Unit (TU) and Hazard Quotient (HQ) based on the substance's concentration and its LC50 (Lethal Concentration 50%).</p>
                        <p>LC50 is the concentration of a substance in water that is expected to cause death in 50% of a test population of aquatic organisms within a specified period of time.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Toxicity Unit (TU) = Concentration / LC50</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Hazard Quotient (HQ) = Concentration / LC50</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateAquaticToxicity} className="btn btn-primary w-full btn-lg">
                 Calculate Aquatic Toxicity
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to calculate aquatic toxicity</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Toxicity Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Toxicity Unit (TU):</span>
                    <span className="font-bold text-primary">{toxicityUnit}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Hazard Quotient (HQ):</span>
                    <span className="font-bold text-accent">{hazardQuotient}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {chartData.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Toxicity Unit vs. Concentration</h3>
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : chartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="concentration" label={{ value: "Concentration (e.g., mg/L)", position: "insideBottom", offset: 0 }} />
                        <YAxis label={{ value: "Toxicity Unit (TU)", angle: -90, position: "insideLeft" }} />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="toxicityUnit" stroke="#3b82f6" activeDot={{ r: 8 }} strokeWidth={3} />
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