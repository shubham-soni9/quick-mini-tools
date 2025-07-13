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

export default function HeatingCalculator() {
  const [area, setArea] = useState<number>(0); // square feet
  const [ceilingHeight, setCeilingHeight] = useState<number>(8); // feet
  const [insulationRValue, setInsulationRValue] = useState<number>(19); // R-value
  const [outdoorDesignTemp, setOutdoorDesignTemp] = useState<number>(0); // Fahrenheit
  const [indoorDesignTemp, setIndoorDesignTemp] = useState<number>(70); // Fahrenheit
  const [infiltrationRate, setInfiltrationRate] = useState<number>(0.5); // Air changes per hour (ACH)

  const [results, setResults] = useState({
    heatLossBTUH: 0,
    recommendedFurnaceBTUH: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateHeating = () => {
    if (area <= 0 || ceilingHeight <= 0 || insulationRValue <= 0 || outdoorDesignTemp >= indoorDesignTemp || infiltrationRate < 0) {
      setError('Please enter valid positive numbers for Area, Ceiling Height, and Insulation R-Value. Outdoor Design Temp must be less than Indoor Design Temp. Infiltration Rate must be non-negative.');
      setIsCalculated(false);
      return;
    }

    setError('');

    const tempDifference = indoorDesignTemp - outdoorDesignTemp;

    // Simplified Heat Loss Calculation (BTUH)
    // Conduction Heat Loss = (Area * Temp Difference) / R-Value
    const conductionLoss = (area * tempDifference) / insulationRValue;

    // Infiltration Heat Loss = (Volume * ACH * Temp Difference * 0.018)
    const volume = area * ceilingHeight;
    const infiltrationLoss = volume * infiltrationRate * tempDifference * 0.018; // 0.018 is a constant for air heat capacity

    const totalHeatLossBTUH = conductionLoss + infiltrationLoss;

    // Add a safety factor for furnace sizing (e.g., 25%)
    const recommendedFurnaceBTUH = totalHeatLossBTUH * 1.25;

    setResults({
      heatLossBTUH: parseFloat(totalHeatLossBTUH.toFixed(2)),
      recommendedFurnaceBTUH: parseFloat(recommendedFurnaceBTUH.toFixed(2)),
    });
    setIsCalculated(true);
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Total Heat Loss (BTUH)', value: results.heatLossBTUH },
      { name: 'Recommended Furnace Size (BTUH)', value: results.recommendedFurnaceBTUH },
    ];
  }, [isCalculated, results.heatLossBTUH, results.recommendedFurnaceBTUH]);

  const clearAll = () => {
    setArea(0);
    setCeilingHeight(8);
    setInsulationRValue(19);
    setOutdoorDesignTemp(0);
    setIndoorDesignTemp(70);
    setInfiltrationRate(0.5);
    setResults({
      heatLossBTUH: 0,
      recommendedFurnaceBTUH: 0,
    });
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Heating Inputs</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Area (square feet)</span></label>
              <input type="number" value={area} onChange={(e) => setArea(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1500" />
              <label className="label">
                <span className="label-text-alt">Total heated floor area</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Ceiling Height (feet)</span></label>
              <input type="number" value={ceilingHeight} onChange={(e) => setCeilingHeight(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 8" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Average Insulation R-Value</span></label>
              <input type="number" value={insulationRValue} onChange={(e) => setInsulationRValue(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 19 (walls), 38 (attic)" />
              <label className="label">
                <span className="label-text-alt">Combined R-value of walls, ceiling, and floor (simplified)</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Outdoor Design Temperature (°F)</span></label>
              <input type="number" value={outdoorDesignTemp} onChange={(e) => setOutdoorDesignTemp(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0" />
              <label className="label">
                <span className="label-text-alt">Lowest expected outdoor temperature for your region</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Indoor Design Temperature (°F)</span></label>
              <input type="number" value={indoorDesignTemp} onChange={(e) => setIndoorDesignTemp(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 70" />
              <label className="label">
                <span className="label-text-alt">Desired indoor temperature</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Infiltration Rate (ACH)</span></label>
              <input type="number" value={infiltrationRate} onChange={(e) => setInfiltrationRate(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.5 (tight), 1.0 (average)" step="0.1" />
              <label className="label">
                <span className="label-text-alt">Air changes per hour due to leaks and cracks (0.5 for tight, 1.0 for average, 1.5 for loose)</span>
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
                        <p>This calculator provides a simplified estimation of heat loss and recommended furnace size based on building area, ceiling height, insulation R-value, and indoor/outdoor design temperatures. It is for preliminary estimates only and does not replace professional HVAC design.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateHeating} className="btn btn-primary w-full btn-lg">
                 Calculate Heating Requirements
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter building details to calculate heating requirements</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Heat Loss:</span>
                    <span className="font-bold text-primary">{results.heatLossBTUH} BTUH</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Recommended Furnace Size:</span>
                    <span className="font-bold text-accent">{results.recommendedFurnaceBTUH} BTUH</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && chartData.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis>
                        <Label value="BTUH" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip formatter={(value: number) => `${value.toFixed(2)} BTUH`} />
                      <Legend />
                      <Bar dataKey="value" name="BTUH" fill="hsl(var(--p))">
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