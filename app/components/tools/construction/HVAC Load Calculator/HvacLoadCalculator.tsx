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

export default function HvacLoadCalculator() {
  const [area, setArea] = useState<number>(0); // square feet
  const [ceilingHeight, setCeilingHeight] = useState<number>(8); // feet
  const [insulationRValue, setInsulationRValue] = useState<number>(19); // R-value
  const [outdoorDesignTempCooling, setOutdoorDesignTempCooling] = useState<number>(95); // Fahrenheit
  const [indoorDesignTempCooling, setIndoorDesignTempCooling] = useState<number>(75); // Fahrenheit
  const [outdoorDesignTempHeating, setOutdoorDesignTempHeating] = useState<number>(0); // Fahrenheit
  const [indoorDesignTempHeating, setIndoorDesignTempHeating] = useState<number>(70); // Fahrenheit
  const [infiltrationRate, setInfiltrationRate] = useState<number>(0.5); // Air changes per hour (ACH)
  const [numOccupants, setNumOccupants] = useState<number>(0);
  const [applianceLoad, setApplianceLoad] = useState<number>(0); // BTUH
  const [lightingLoad, setLightingLoad] = useState<number>(0); // BTUH

  const [results, setResults] = useState({
    coolingLoadBTUH: 0,
    heatingLoadBTUH: 0,
    recommendedCoolingTons: 0,
    recommendedHeatingBTUH: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateHvacLoad = () => {
    if (area <= 0 || ceilingHeight <= 0 || insulationRValue <= 0 || outdoorDesignTempCooling <= indoorDesignTempCooling || outdoorDesignTempHeating >= indoorDesignTempHeating || infiltrationRate < 0 || numOccupants < 0 || applianceLoad < 0 || lightingLoad < 0) {
      setError('Please enter valid positive numbers for Area, Ceiling Height, and Insulation R-Value. Outdoor Design Temps must be appropriate. All other inputs must be non-negative.');
      setIsCalculated(false);
      return;
    }

    setError('');

    // Simplified Cooling Load Calculation (BTUH)
    const coolingTempDifference = outdoorDesignTempCooling - indoorDesignTempCooling;
    const coolingConductionGain = (area * coolingTempDifference) / insulationRValue;
    const coolingInfiltrationGain = (area * ceilingHeight * infiltrationRate * coolingTempDifference * 1.08); // 1.08 is a constant for air heat capacity
    const occupantGain = numOccupants * 250; // Approx 250 BTUH per person
    const totalCoolingLoadBTUH = coolingConductionGain + coolingInfiltrationGain + applianceLoad + lightingLoad + occupantGain;
    const recommendedCoolingTons = totalCoolingLoadBTUH / 12000; // 1 ton = 12000 BTUH

    // Simplified Heating Load Calculation (BTUH)
    const heatingTempDifference = indoorDesignTempHeating - outdoorDesignTempHeating;
    const heatingConductionLoss = (area * heatingTempDifference) / insulationRValue;
    const heatingInfiltrationLoss = (area * ceilingHeight * infiltrationRate * heatingTempDifference * 1.08);
    const totalHeatingLoadBTUH = heatingConductionLoss + heatingInfiltrationLoss;
    const recommendedHeatingBTUH = totalHeatingLoadBTUH * 1.25; // Add safety factor

    setResults({
      coolingLoadBTUH: parseFloat(totalCoolingLoadBTUH.toFixed(2)),
      heatingLoadBTUH: parseFloat(totalHeatingLoadBTUH.toFixed(2)),
      recommendedCoolingTons: parseFloat(recommendedCoolingTons.toFixed(2)),
      recommendedHeatingBTUH: parseFloat(recommendedHeatingBTUH.toFixed(2)),
    });
    setIsCalculated(true);
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Cooling Load (BTUH)', value: results.coolingLoadBTUH },
      { name: 'Heating Load (BTUH)', value: results.heatingLoadBTUH },
    ];
  }, [isCalculated, results.coolingLoadBTUH, results.heatingLoadBTUH]);

  const clearAll = () => {
    setArea(0);
    setCeilingHeight(8);
    setInsulationRValue(19);
    setOutdoorDesignTempCooling(95);
    setIndoorDesignTempCooling(75);
    setOutdoorDesignTempHeating(0);
    setIndoorDesignTempHeating(70);
    setInfiltrationRate(0.5);
    setNumOccupants(0);
    setApplianceLoad(0);
    setLightingLoad(0);
    setResults({
      coolingLoadBTUH: 0,
      heatingLoadBTUH: 0,
      recommendedCoolingTons: 0,
      recommendedHeatingBTUH: 0,
    });
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">HVAC Load Inputs</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Area (square feet)</span></label>
              <input type="number" value={area} onChange={(e) => setArea(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1500" />
              <label className="label">
                <span className="label-text-alt">Total conditioned floor area</span>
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

            <div className="divider">Cooling Design Conditions</div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Outdoor Design Temperature - Cooling (°F)</span></label>
              <input type="number" value={outdoorDesignTempCooling} onChange={(e) => setOutdoorDesignTempCooling(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 95" />
              <label className="label">
                <span className="label-text-alt">Highest expected outdoor temperature for your region</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Indoor Design Temperature - Cooling (°F)</span></label>
              <input type="number" value={indoorDesignTempCooling} onChange={(e) => setIndoorDesignTempCooling(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 75" />
              <label className="label">
                <span className="label-text-alt">Desired indoor temperature for cooling</span>
              </label>
            </div>

            <div className="divider">Heating Design Conditions</div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Outdoor Design Temperature - Heating (°F)</span></label>
              <input type="number" value={outdoorDesignTempHeating} onChange={(e) => setOutdoorDesignTempHeating(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0" />
              <label className="label">
                <span className="label-text-alt">Lowest expected outdoor temperature for your region</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Indoor Design Temperature - Heating (°F)</span></label>
              <input type="number" value={indoorDesignTempHeating} onChange={(e) => setIndoorDesignTempHeating(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 70" />
              <label className="label">
                <span className="label-text-alt">Desired indoor temperature for heating</span>
              </label>
            </div>

            <div className="divider">Internal Gains</div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Infiltration Rate (ACH)</span></label>
              <input type="number" value={infiltrationRate} onChange={(e) => setInfiltrationRate(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.5 (tight), 1.0 (average)" step="0.1" />
              <label className="label">
                <span className="label-text-alt">Air changes per hour due to leaks and cracks (0.5 for tight, 1.0 for average, 1.5 for loose)</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Number of Occupants</span></label>
              <input type="number" value={numOccupants} onChange={(e) => setNumOccupants(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 4" />
              <label className="label">
                <span className="label-text-alt">Each person adds heat to the space</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Appliance Load (BTUH)</span></label>
              <input type="number" value={applianceLoad} onChange={(e) => setApplianceLoad(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1000" />
              <label className="label">
                <span className="label-text-alt">Heat generated by appliances (e.g., refrigerator, oven)</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Lighting Load (BTUH)</span></label>
              <input type="number" value={lightingLoad} onChange={(e) => setLightingLoad(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 500" />
              <label className="label">
                <span className="label-text-alt">Heat generated by lighting fixtures</span>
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
                        <p>This calculator provides a simplified estimation of heating and cooling loads for a building based on its dimensions, insulation, design temperatures, and internal gains. It is for preliminary estimates only and does not replace professional HVAC design.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateHvacLoad} className="btn btn-primary w-full btn-lg">
                 Calculate HVAC Loads
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter building details to calculate HVAC loads</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Cooling Load:</span>
                    <span className="font-bold text-primary">{results.coolingLoadBTUH} BTUH ({results.recommendedCoolingTons} Tons)</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Heating Load:</span>
                    <span className="font-bold text-accent">{results.heatingLoadBTUH} BTUH</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Recommended Cooling Size:</span>
                    <span className="font-bold text-info">{results.recommendedCoolingTons} Tons</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Recommended Heating Size:</span>
                    <span className="font-bold text-warning">{results.recommendedHeatingBTUH} BTUH</span>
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