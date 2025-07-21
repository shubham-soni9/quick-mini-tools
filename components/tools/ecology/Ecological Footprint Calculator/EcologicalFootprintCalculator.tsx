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

export default function EcologicalFootprintCalculator() {
  const [electricityConsumption, setElectricityConsumption] = useState<number>(1000); // kWh/year
  const [meatConsumption, setMeatConsumption] = useState<number>(50); // kg/year
  const [carMileage, setCarMileage] = useState<number>(10000); // km/year
  const [wasteGenerated, setWasteGenerated] = useState<number>(200); // kg/year
  const [totalFootprint, setTotalFootprint] = useState<number>(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);

  const calculateFootprint = async () => {
    if (electricityConsumption < 0 || meatConsumption < 0 || carMileage < 0 || wasteGenerated < 0) {
      setError('All input values must be non-negative.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    // Simplified conversion factors to global hectares (gha)
    // These are illustrative and not based on precise scientific models
    const electricityFootprint = electricityConsumption * 0.0005; // gha/kWh
    const meatFootprint = meatConsumption * 0.05; // gha/kg
    const carFootprint = carMileage * 0.00005; // gha/km
    const wasteFootprint = wasteGenerated * 0.001; // gha/kg

    const calculatedTotalFootprint = electricityFootprint + meatFootprint + carFootprint + wasteFootprint;
    setTotalFootprint(parseFloat(calculatedTotalFootprint.toFixed(2)));
    setIsCalculated(true);
    setIsChartLoading(true);

    // Calculate chart data asynchronously to prevent UI blocking
    setTimeout(() => {
      const data = [
        { name: 'Electricity', value: parseFloat(electricityFootprint.toFixed(2)), fill: '#3B82F6' }, // Blue
        { name: 'Meat Consumption', value: parseFloat(meatFootprint.toFixed(2)), fill: '#EF4444' }, // Red
        { name: 'Car Mileage', value: parseFloat(carFootprint.toFixed(2)), fill: '#10B981' }, // Green
        { name: 'Waste Generated', value: parseFloat(wasteFootprint.toFixed(2)), fill: '#F59E0B' }, // Amber
      ];
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setElectricityConsumption(1000);
    setMeatConsumption(50);
    setCarMileage(10000);
    setWasteGenerated(200);
    setTotalFootprint(0);
    setIsCalculated(false);
    setError('');
    setChartData([]);
    setIsChartLoading(false);
  };

  const [chartData, setChartData] = useState<Array<{name: string, value: number, fill: string}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Your Consumption Data</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Annual Electricity Consumption (kWh)</span></label>
              <input type="number" value={electricityConsumption} onChange={(e) => setElectricityConsumption(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1000" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Annual Meat Consumption (kg)</span></label>
              <input type="number" value={meatConsumption} onChange={(e) => setMeatConsumption(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 50" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Annual Car Mileage (km)</span></label>
              <input type="number" value={carMileage} onChange={(e) => setCarMileage(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 10000" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Annual Waste Generated (kg)</span></label>
              <input type="number" value={wasteGenerated} onChange={(e) => setWasteGenerated(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 200" />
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
                        <p>The Ecological Footprint Calculator estimates your demand on the Earth's natural resources and ecological services. It converts your consumption habits into a single measure: global hectares (gha).</p>
                        <p>The ecological footprint is a measure of human impact on the environment, representing the amount of biologically productive land and sea area required to produce the resources consumed and absorb the waste generated by a given population or activity.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Total Footprint (gha) = Sum of (Consumption * Conversion Factor)</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateFootprint} className="btn btn-primary w-full btn-lg">
                 Calculate Ecological Footprint
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter values to estimate your ecological footprint</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Your Estimated Ecological Footprint</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Footprint:</span>
                    <span className="font-bold text-primary">{totalFootprint} gha</span>
                  </div>
                  <p className="text-sm text-base-content/60">The average global biocapacity per person is approximately 1.6 global hectares. If your footprint is higher, you are consuming more than the Earth can regenerate.</p>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Footprint Breakdown by Category</h3>
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                      <span className="ml-2 text-base-content/70">Generating chart...</span>
                    </div>
                  ) : chartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" label={{ value: "Ecological Footprint (gha)", position: "insideBottom", offset: 0 }} />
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
                  ) : (
                    <div className="flex items-center justify-center h-full text-base-content/60">
                      Click "Calculate Ecological Footprint" to generate chart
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