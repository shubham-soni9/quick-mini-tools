"use client";

import { useState } from 'react';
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
  LineChart,
  Line
} from 'recharts';

interface EnergyFootprintResults {
  totalEnergyFootprint: number;
  electricityFootprint: number;
  transportationFootprint: number;
  foodFootprint: number;
  carbonEquivalent: number;
  costEquivalent: number;
  sustainabilityScore: number;
}

const EnergyFootprintCalculator: React.FC = () => {
  const [electricityConsumption, setElectricityConsumption] = useState<number>(3000);
  const [transportationFuel, setTransportationFuel] = useState<number>(500);
  const [foodEnergy, setFoodEnergy] = useState<number>(2000);
  const [isCalculated, setIsCalculated] = useState<boolean>(false);
  const [results, setResults] = useState<EnergyFootprintResults | null>(null);
  const [error, setError] = useState<string>('');
  const [isChartLoading, setIsChartLoading] = useState<boolean>(false);
  const [showAdvanced, setShowAdvanced] = useState<boolean>(false);
  const [footprintData, setFootprintData] = useState<Array<{category: string, value: number, color: string}>>([]);
  const [comparisonData, setComparisonData] = useState<Array<{category: string, value: number, color: string}>>([]);
  const [trendData, setTrendData] = useState<Array<{year: number, footprint: number, target: number}>>([]);

  const calculateEnergyFootprint = async () => {
    if (electricityConsumption < 0 || transportationFuel < 0 || foodEnergy < 0) {
      setError('All input values must be non-negative.');
      setIsCalculated(false);
      setFootprintData([]);
      setComparisonData([]);
      setTrendData([]);
      setIsChartLoading(false);
      return;
    }
    setError('');

    // Simplified conversion factors to a common energy unit (e.g., MJ or kWh equivalent)
    // 1 kWh = 3.6 MJ
    // 1 liter gasoline ~ 32 MJ
    // 1 kcal = 0.004184 MJ

    const electricityMJ = electricityConsumption * 3.6;
    const transportationMJ = transportationFuel * 32;
    const foodMJ = foodEnergy * 365 * 0.004184; // kcal/day to MJ/year

    const calculatedTotalFootprint = electricityMJ + transportationMJ + foodMJ;
    const carbonEquivalent = calculatedTotalFootprint * 0.5; // CO2 equivalent
    const costEquivalent = calculatedTotalFootprint * 0.1; // $0.1 per MJ
    const sustainabilityScore = Math.max(0, 100 - (calculatedTotalFootprint / 100)); // Lower footprint = higher score

    const calculatedResults: EnergyFootprintResults = {
      totalEnergyFootprint: parseFloat(calculatedTotalFootprint.toFixed(2)),
      electricityFootprint: parseFloat(electricityMJ.toFixed(2)),
      transportationFootprint: parseFloat(transportationMJ.toFixed(2)),
      foodFootprint: parseFloat(foodMJ.toFixed(2)),
      carbonEquivalent: parseFloat(carbonEquivalent.toFixed(2)),
      costEquivalent: parseFloat(costEquivalent.toFixed(2)),
      sustainabilityScore: parseFloat(sustainabilityScore.toFixed(2))
    };

    setResults(calculatedResults);
    setIsCalculated(true);
    setIsChartLoading(true);
    setFootprintData([]);
    setComparisonData([]);
    setTrendData([]);

    // Generate chart data asynchronously
    setTimeout(() => {
      // Energy footprint breakdown
      const footprint = [
        { category: 'Electricity', value: parseFloat(electricityMJ.toFixed(2)), color: '#3b82f6' },
        { category: 'Transportation', value: parseFloat(transportationMJ.toFixed(2)), color: '#10b981' },
        { category: 'Food', value: parseFloat(foodMJ.toFixed(2)), color: '#f59e0b' }
      ];
      setFootprintData(footprint);

      // Comparison with average footprints
      const comparison = [
        { category: 'Your Footprint', value: calculatedTotalFootprint, color: '#ef4444' },
        { category: 'Average Household', value: 15000, color: '#6b7280' },
        { category: 'Sustainable Target', value: 8000, color: '#10b981' }
      ];
      setComparisonData(comparison);

      // Trend analysis over time
      const trend = [];
      for (let i = 0; i <= 10; i++) {
        const year = 2020 + i;
        const reductionFactor = 1 - (i * 0.05); // 5% reduction per year
        trend.push({
          year,
          footprint: parseFloat((calculatedTotalFootprint * reductionFactor).toFixed(2)),
          target: 8000
        });
      }
      setTrendData(trend);

      setIsChartLoading(false);
    }, 0);
  };

  const resetCalculator = () => {
    setElectricityConsumption(1000);
    setTransportationFuel(500);
    setFoodEnergy(2500);
    setIsCalculated(false);
    setResults(null);
    setError('');
    setFootprintData([]);
    setComparisonData([]);
    setTrendData([]);
    setIsChartLoading(false);
  };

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
              <input type="number" value={foodEnergy} onChange={(e) => setFoodEnergy(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 2500" />
            </div>
            
            <div className="flex gap-2">
              <button onClick={calculateEnergyFootprint} className="btn btn-primary flex-1">
                Calculate Footprint
              </button>
              <button onClick={resetCalculator} className="btn btn-outline">
                Reset
              </button>
            </div>

            {error && (
              <div className="alert alert-error">
                <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <span>{error}</span>
              </div>
            )}

            {results && (
              <div className="card bg-base-200">
                <div className="card-body">
                  <h3 className="card-title text-lg">Footprint Results</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="stat">
                      <div className="stat-title">Total Footprint</div>
                      <div className="stat-value text-base-content">{results.totalEnergyFootprint} MJ</div>
                    </div>
                    <div className="stat">
                      <div className="stat-title">Carbon Equivalent</div>
                      <div className="stat-value text-base-content">{results.carbonEquivalent} CO₂</div>
                    </div>
                    <div className="stat">
                      <div className="stat-title">Cost Equivalent</div>
                      <div className="stat-value text-base-content">${results.costEquivalent}</div>
                    </div>
                    <div className="stat">
                      <div className="stat-title">Sustainability Score</div>
                      <div className="stat-value text-base-content">{results.sustainabilityScore}%</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="py-2">
              <button onClick={() => setShowAdvanced(!showAdvanced)} className="btn btn-ghost btn-sm justify-start px-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAdvanced ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
                About this tool
              </button>
              {showAdvanced && (
                <div className="mt-2 p-4 bg-base-200 rounded-lg text-sm">
                  <p className="mb-2">
                    <strong>Energy Footprint</strong> measures the total energy consumption across different life areas.
                  </p>
                  <p className="mb-2">
                    <strong>Conversion Factors:</strong> 1 kWh = 3.6 MJ, 1 liter fuel = 32 MJ, 1 kcal = 0.004184 MJ
                  </p>
                  <p className="mb-2">
                    <strong>Sustainability Score:</strong> Higher scores indicate lower environmental impact.
                  </p>
                  <p>
                    <strong>Applications:</strong> Personal environmental impact assessment, lifestyle sustainability analysis, carbon footprint calculations.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="card bg-base-100 flex-1">
          <div className="card-body">
            <h3 className="card-title">Energy Footprint Analysis</h3>
            
            {isChartLoading && (
              <div className="flex items-center justify-center h-64">
                <span className="loading loading-spinner loading-lg"></span>
                <span className="ml-2">Generating charts...</span>
              </div>
            )}

            {!isChartLoading && isCalculated && (
              <div className="space-y-6">
                {/* Footprint Breakdown Chart */}
                <div>
                  <h4 className="text-lg font-semibold mb-4">Energy Footprint Breakdown</h4>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={footprintData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="category" />
                      <YAxis label={{ value: 'Energy (MJ)', angle: -90, position: 'insideLeft' }} />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="value" fill="#8884d8">
                        {footprintData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Comparison Chart */}
                <div>
                  <h4 className="text-lg font-semibold mb-4">Footprint Comparison</h4>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={comparisonData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="category" />
                      <YAxis label={{ value: 'Energy (MJ)', angle: -90, position: 'insideLeft' }} />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="value" fill="#8884d8">
                        {comparisonData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Trend Analysis Chart */}
                <div>
                  <h4 className="text-lg font-semibold mb-4">Projected Footprint Trend</h4>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={trendData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="year" />
                      <YAxis label={{ value: 'Energy (MJ)', angle: -90, position: 'insideLeft' }} />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="footprint" stroke="#ef4444" strokeWidth={2} name="Your Footprint" />
                      <Line type="monotone" dataKey="target" stroke="#10b981" strokeWidth={2} strokeDasharray="5 5" name="Sustainable Target" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {!isCalculated && !isChartLoading && (
              <div className="flex items-center justify-center h-64 text-base-content/50">
                <div className="text-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto mb-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <p>Enter your energy consumption data, then click Calculate to see your energy footprint analysis</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default EnergyFootprintCalculator;