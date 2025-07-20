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

export default function EnergyFootprintCalculator() {
  const [electricityConsumption, setElectricityConsumption] = useState<number>(1000); // kWh/year
  const [transportationFuel, setTransportationFuel] = useState<number>(500); // liters/year
  const [foodEnergyConsumption, setFoodEnergyConsumption] = useState<number>(2500); // kcal/day
  const [totalEnergyFootprint, setTotalEnergyFootprint] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);

  const calculateEnergyFootprint = () => {
    if (electricityConsumption < 0 || transportationFuel < 0 || foodEnergyConsumption < 0) {
      setError('All input values must be non-negative.');
      setIsCalculated(false);
      return;
    }
    setError('');

    // Simplified conversion factors to a common energy unit (e.g., MJ or kWh equivalent)
    // 1 kWh = 3.6 MJ
    // 1 liter gasoline ~ 32 MJ
    // 1 kcal = 0.004184 MJ

    const electricityMJ = electricityConsumption * 3.6;
    const transportationMJ = transportationFuel * 32;
    const foodMJ = foodEnergyConsumption * 365 * 0.004184; // kcal/day to MJ/year

    const calculatedTotalFootprint = electricityMJ + transportationMJ + foodMJ;
    setTotalEnergyFootprint(parseFloat(calculatedTotalFootprint.toFixed(2)));
    setIsCalculated(true);
  };

  const clearAll = () => {
    setElectricityConsumption(1000);
    setTransportationFuel(500);
    setFoodEnergyConsumption(2500);
    setTotalEnergyFootprint(0);
    setIsCalculated(false);
    setError('');
  };

  const chartData = useMemo(() => {
    if (!isCalculated) return [];
    const electricityF = electricityConsumption * 3.6;
    const transportationF = transportationFuel * 32;
    const foodF = foodEnergyConsumption * 365 * 0.004184;

    return [
      { name: 'Electricity', value: parseFloat(electricityF.toFixed(2)), fill: 'hsl(var(--p))' },
      { name: 'Transportation', value: parseFloat(transportationF.toFixed(2)), fill: 'hsl(var(--a))' },
      { name: 'Food', value: parseFloat(foodF.toFixed(2)), fill: 'hsl(var(--su))' },
    ];
  }, [isCalculated, electricityConsumption, transportationFuel, foodEnergyConsumption]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Energy Footprint Inputs</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Annual Electricity Consumption (kWh)</span></label>
              <input type="number" value={electricityConsumption} onChange={(e) => setElectricityConsumption(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1000" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Annual Transportation Fuel (liters)</span></label>
              <input type="number" value={transportationFuel} onChange={(e) => setTransportationFuel(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 500" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Daily Food Energy Consumption (kcal)</span></label>
              <input type="number" value={foodEnergyConsumption} onChange={(e) => setFoodEnergyConsumption(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 2500" />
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
                        <p>The Energy Footprint Calculator estimates the total energy consumed by an individual or entity across various activities, including electricity, transportation, and food consumption.</p>
                        <p>An energy footprint is a measure of the total energy consumed directly and indirectly to support the activities and lifestyle of an individual, organization, or country.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Total Energy Footprint (MJ/year) = (Electricity kWh * 3.6) + (Transportation Liters * 32) + (Food kcal/day * 365 * 0.004184)</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateEnergyFootprint} className="btn btn-primary w-full btn-lg">
                 Calculate Energy Footprint
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to estimate your energy footprint</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Estimated Total Energy Footprint</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Energy Footprint:</span>
                    <span className="font-bold text-primary">{totalEnergyFootprint} MJ/year</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Energy Footprint Breakdown</h3>
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" label={{ value: "Energy (MJ/year)", position: "insideBottom", offset: 0 }} />
                      <YAxis type="category" dataKey="name" width={100} />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="value">
                        {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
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