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

export default function BioaccumulationCalculator() {
  const [concentrationInWater, setConcentrationInWater] = useState<number>(1);
  const [concentrationInOrganism, setConcentrationInOrganism] = useState<number>(10);
  const [concentrationInFood, setConcentrationInFood] = useState<number>(5);
  const [bcf, setBcf] = useState<number>(0);
  const [baf, setBaf] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);

  const calculateBioaccumulation = async () => {
    if (concentrationInWater <= 0 || concentrationInOrganism <= 0) {
      setError('Concentrations must be positive numbers.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    // Bioconcentration Factor (BCF) = Concentration in Organism / Concentration in Water
    const calculatedBcf = concentrationInOrganism / concentrationInWater;
    setBcf(parseFloat(calculatedBcf.toFixed(2)));

    // Bioaccumulation Factor (BAF) = Concentration in Organism / (Concentration in Water + Concentration in Food)
    // Assuming food is another source of exposure
    const calculatedBaf = concentrationInOrganism / (concentrationInWater + concentrationInFood);
    setBaf(parseFloat(calculatedBaf.toFixed(2)));

    setIsCalculated(true);
    setIsChartLoading(true);

    // Calculate chart data asynchronously to prevent UI blocking
    setTimeout(() => {
      const data = [];
      // Simulate how organism concentration might increase with water concentration
      for (let i = 1; i <= 10; i += 1) {
        const simulatedWaterConc = i;
        const simulatedOrganismConc = simulatedWaterConc * calculatedBcf; // Simple linear relationship for chart
        data.push({ waterConcentration: simulatedWaterConc, organismConcentration: parseFloat(simulatedOrganismConc.toFixed(2)) });
      }
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setConcentrationInWater(1);
    setConcentrationInOrganism(10);
    setConcentrationInFood(5);
    setBcf(0);
    setBaf(0);
    setIsCalculated(false);
    setError('');
    setChartData([]);
    setIsChartLoading(false);
  };

  const [chartData, setChartData] = useState<Array<{waterConcentration: number, organismConcentration: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Bioaccumulation Inputs</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Concentration in Water (e.g., µg/L)</span></label>
              <input type="number" value={concentrationInWater} onChange={(e) => setConcentrationInWater(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Concentration in Organism (e.g., µg/kg)</span></label>
              <input type="number" value={concentrationInOrganism} onChange={(e) => setConcentrationInOrganism(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Concentration in Food (e.g., µg/kg)</span></label>
              <input type="number" value={concentrationInFood} onChange={(e) => setConcentrationInFood(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5" />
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
                        <p>The Bioaccumulation Calculator helps assess how chemicals accumulate in organisms from water and food sources. It calculates the Bioconcentration Factor (BCF) and Bioaccumulation Factor (BAF).</p>
                        <p><strong>Bioconcentration (BCF)</strong> is the uptake of a chemical by an aquatic organism from water only, through its gills or skin. <strong>Bioaccumulation (BAF)</strong> includes uptake from water and from food sources.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Bioconcentration Factor (BCF) = Concentration in Organism / Concentration in Water</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Bioaccumulation Factor (BAF) = Concentration in Organism / (Concentration in Water + Concentration in Food)</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateBioaccumulation} className="btn btn-primary w-full btn-lg">
                 Calculate Bioaccumulation
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter concentrations to calculate bioaccumulation factors</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Bioaccumulation Factors</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Bioconcentration Factor (BCF):</span>
                    <span className="font-bold text-primary">{bcf}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Bioaccumulation Factor (BAF):</span>
                    <span className="font-bold text-accent">{baf}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Organism Concentration vs. Water Concentration</h3>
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
                        <XAxis dataKey="waterConcentration" label={{ value: "Water Concentration (µg/L)", position: "insideBottom", offset: 0 }} />
                        <YAxis label={{ value: "Organism Concentration (µg/kg)", angle: -90, position: "insideLeft" }} />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="organismConcentration" stroke="#10b981" activeDot={{ r: 8 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex items-center justify-center h-full text-base-content/60">
                      Click "Calculate Bioaccumulation" to generate chart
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