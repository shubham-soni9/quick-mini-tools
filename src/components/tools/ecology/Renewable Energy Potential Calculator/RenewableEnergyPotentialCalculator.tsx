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
  PieChart,
  Pie
} from 'recharts';

interface RenewableEnergyResults {
  totalPotential: number;
  solarPotential: number;
  windPotential: number;
  hydroPotential: number;
  biomassPotential: number;
  capacityFactor: number;
  annualGeneration: number;
  carbonOffset: number;
  costSavings: number;
  paybackPeriod: number;
}

interface ChartDataItem {
  source?: string;
  efficiency?: string;
  month?: string;
  value: number;
  color: string;
}

interface MonthlyDataItem {
  month: string;
  generation: number;
  color: string;
}

export default function RenewableEnergyPotentialCalculator() {
  const [energyType, setEnergyType] = useState<string>('solar');
  const [areaSize, setAreaSize] = useState<number>(1000); // m²
  const [solarIrradiance, setSolarIrradiance] = useState<number>(5.5); // kWh/m²/day
  const [windSpeed, setWindSpeed] = useState<number>(6.5); // m/s
  const [waterFlow, setWaterFlow] = useState<number>(100); // L/s
  const [biomassYield, setBiomassYield] = useState<number>(15); // tons/ha/year
  const [efficiency, setEfficiency] = useState<number>(20); // %
  const [isCalculated, setIsCalculated] = useState<boolean>(false);
  const [results, setResults] = useState<RenewableEnergyResults | null>(null);
  const [error, setError] = useState<string>('');
  const [showAdvanced, setShowAdvanced] = useState<boolean>(false);
  const [isChartLoading, setIsChartLoading] = useState<boolean>(false);
  const [potentialData, setPotentialData] = useState<ChartDataItem[]>([]);
  const [comparisonData, setComparisonData] = useState<ChartDataItem[]>([]);
  const [monthlyData, setMonthlyData] = useState<MonthlyDataItem[]>([]);

  const calculatePotential = async () => {
    if (areaSize <= 0 || efficiency <= 0 || efficiency > 100) {
      setError('Area size must be positive and efficiency must be between 0-100%.');
      setIsCalculated(false);
      setPotentialData([]);
      setComparisonData([]);
      setMonthlyData([]);
      setIsChartLoading(false);
      return;
    }
    setError('');

    let totalPotential = 0;
    let solarPotential = 0;
    let windPotential = 0;
    let hydroPotential = 0;
    let biomassPotential = 0;

    // Calculate potential based on energy type
    switch (energyType) {
      case 'solar':
        solarPotential = areaSize * solarIrradiance * 365 * (efficiency / 100) * 0.75; // kWh/year
        totalPotential = solarPotential;
        break;
      case 'wind':
        windPotential = areaSize * 0.5 * Math.pow(windSpeed, 3) * 8760 * (efficiency / 100) * 0.3; // kWh/year
        totalPotential = windPotential;
        break;
      case 'hydro':
        hydroPotential = waterFlow * 9.81 * 10 * 8760 * (efficiency / 100) * 0.001; // kWh/year
        totalPotential = hydroPotential;
        break;
      case 'biomass':
        biomassPotential = (areaSize / 10000) * biomassYield * 4000 * (efficiency / 100); // kWh/year
        totalPotential = biomassPotential;
        break;
      case 'mixed':
        solarPotential = areaSize * 0.4 * solarIrradiance * 365 * (efficiency / 100) * 0.75;
        windPotential = areaSize * 0.3 * 0.5 * Math.pow(windSpeed, 3) * 8760 * (efficiency / 100) * 0.3;
        hydroPotential = waterFlow * 0.2 * 9.81 * 10 * 8760 * (efficiency / 100) * 0.001;
        biomassPotential = (areaSize * 0.1 / 10000) * biomassYield * 4000 * (efficiency / 100);
        totalPotential = solarPotential + windPotential + hydroPotential + biomassPotential;
        break;
    }

    const capacityFactor = (totalPotential / (areaSize * 8760)) * 100; // %
    const annualGeneration = totalPotential; // kWh/year
    const carbonOffset = totalPotential * 0.5; // kg CO2/year
    const costSavings = totalPotential * 0.12; // $/year (assuming $0.12/kWh)
    const paybackPeriod = (areaSize * 1000) / costSavings; // years (assuming $1000/m² installation cost)

    const calculatedResults: RenewableEnergyResults = {
      totalPotential: parseFloat(totalPotential.toFixed(2)),
      solarPotential: parseFloat(solarPotential.toFixed(2)),
      windPotential: parseFloat(windPotential.toFixed(2)),
      hydroPotential: parseFloat(hydroPotential.toFixed(2)),
      biomassPotential: parseFloat(biomassPotential.toFixed(2)),
      capacityFactor: parseFloat(capacityFactor.toFixed(2)),
      annualGeneration: parseFloat(annualGeneration.toFixed(2)),
      carbonOffset: parseFloat(carbonOffset.toFixed(2)),
      costSavings: parseFloat(costSavings.toFixed(2)),
      paybackPeriod: parseFloat(paybackPeriod.toFixed(1))
    };

    setResults(calculatedResults);
    setIsCalculated(true);
    setIsChartLoading(true);
    setPotentialData([]);
    setComparisonData([]);
    setMonthlyData([]);

    // Generate chart data asynchronously
    setTimeout(() => {
      // Energy potential breakdown
      const breakdown = [
        { source: 'Solar', value: solarPotential, color: '#f59e0b' },
        { source: 'Wind', value: windPotential, color: '#3b82f6' },
        { source: 'Hydro', value: hydroPotential, color: '#06b6d4' },
        { source: 'Biomass', value: biomassPotential, color: '#10b981' }
      ].filter(item => item.value > 0);
      setPotentialData(breakdown);

      // Comparison with different efficiency levels
      const comparison = [
        { efficiency: 'Current', value: totalPotential, color: '#3b82f6' },
        { efficiency: 'High Efficiency', value: totalPotential * 1.3, color: '#10b981' },
        { efficiency: 'Low Efficiency', value: totalPotential * 0.7, color: '#ef4444' }
      ];
      setComparisonData(comparison);

      // Monthly generation simulation
      const monthly = [];
      const monthlyFactors = [0.8, 0.9, 1.1, 1.2, 1.3, 1.4, 1.4, 1.3, 1.2, 1.0, 0.9, 0.8];
      for (let i = 0; i < 12; i++) {
        monthly.push({
          month: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i],
          generation: parseFloat((totalPotential / 12 * monthlyFactors[i]).toFixed(2)),
          color: '#10b981'
        });
      }
      setMonthlyData(monthly);

      setIsChartLoading(false);
    }, 0);
  };

  const resetCalculator = () => {
    setEnergyType('solar');
    setAreaSize(1000);
    setSolarIrradiance(5.5);
    setWindSpeed(6.5);
    setWaterFlow(100);
    setBiomassYield(15);
    setEfficiency(20);
    setIsCalculated(false);
    setResults(null);
    setError('');
    setPotentialData([]);
    setComparisonData([]);
    setMonthlyData([]);
    setIsChartLoading(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Renewable Energy Potential Calculator</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Energy Type</span></label>
              <select 
                value={energyType} 
                onChange={(e) => setEnergyType(e.target.value)} 
                className="select select-bordered w-full"
              >
                <option value="solar">Solar Energy</option>
                <option value="wind">Wind Energy</option>
                <option value="hydro">Hydroelectric</option>
                <option value="biomass">Biomass</option>
                <option value="mixed">Mixed Renewable</option>
              </select>
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Area Size (m²)</span></label>
              <input 
                type="number" 
                value={areaSize} 
                onChange={(e) => setAreaSize(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 1000" 
              />
            </div>
            
            {energyType === 'solar' && (
              <div className="form-control">
                <label className="label"><span className="label-text font-medium">Solar Irradiance (kWh/m²/day)</span></label>
                <input 
                  type="number" 
                  value={solarIrradiance} 
                  onChange={(e) => setSolarIrradiance(Number(e.target.value))} 
                  className="input input-bordered w-full" 
                  placeholder="e.g., 5.5" 
                />
              </div>
            )}
            
            {energyType === 'wind' && (
              <div className="form-control">
                <label className="label"><span className="label-text font-medium">Average Wind Speed (m/s)</span></label>
                <input 
                  type="number" 
                  value={windSpeed} 
                  onChange={(e) => setWindSpeed(Number(e.target.value))} 
                  className="input input-bordered w-full" 
                  placeholder="e.g., 6.5" 
                />
              </div>
            )}
            
            {energyType === 'hydro' && (
              <div className="form-control">
                <label className="label"><span className="label-text font-medium">Water Flow Rate (L/s)</span></label>
                <input 
                  type="number" 
                  value={waterFlow} 
                  onChange={(e) => setWaterFlow(Number(e.target.value))} 
                  className="input input-bordered w-full" 
                  placeholder="e.g., 100" 
                />
              </div>
            )}
            
            {energyType === 'biomass' && (
              <div className="form-control">
                <label className="label"><span className="label-text font-medium">Biomass Yield (tons/ha/year)</span></label>
                <input 
                  type="number" 
                  value={biomassYield} 
                  onChange={(e) => setBiomassYield(Number(e.target.value))} 
                  className="input input-bordered w-full" 
                  placeholder="e.g., 15" 
                />
              </div>
            )}
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">System Efficiency (%)</span></label>
              <input 
                type="number" 
                value={efficiency} 
                onChange={(e) => setEfficiency(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 20" 
              />
            </div>
            
            <div className="flex gap-2">
              <button onClick={calculatePotential} className="btn btn-primary flex-1">
                Calculate Potential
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
                  <h3 className="card-title text-lg">Energy Potential Results</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="stat">
                      <div className="stat-title">Total Potential</div>
                      <div className="stat-value text-primary">{results.totalPotential.toLocaleString()} kWh</div>
                    </div>
                    <div className="stat">
                      <div className="stat-title">Capacity Factor</div>
                      <div className="stat-value text-warning">{results.capacityFactor}%</div>
                    </div>
                    <div className="stat">
                      <div className="stat-title">Annual Generation</div>
                      <div className="stat-value text-success">{results.annualGeneration.toLocaleString()} kWh</div>
                    </div>
                    <div className="stat">
                      <div className="stat-title">Carbon Offset</div>
                      <div className="stat-value text-info">{results.carbonOffset.toLocaleString()} kg CO₂</div>
                    </div>
                    <div className="stat">
                      <div className="stat-title">Cost Savings</div>
                      <div className="stat-value text-success">${results.costSavings.toLocaleString()}</div>
                    </div>
                    <div className="stat">
                      <div className="stat-title">Payback Period</div>
                      <div className="stat-value text-error">{results.paybackPeriod} years</div>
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
                    <strong>Renewable Energy Potential</strong> calculates the theoretical energy generation capacity of renewable energy systems.
                  </p>
                  <p className="mb-2">
                    <strong>Capacity Factor:</strong> Ratio of actual energy output to maximum possible output over time.
                  </p>
                  <p className="mb-2">
                    <strong>Carbon Offset:</strong> Estimated CO₂ emissions avoided by using renewable energy instead of fossil fuels.
                  </p>
                  <p>
                    <strong>Applications:</strong> Site assessment, renewable energy planning, feasibility studies, environmental impact analysis.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="card bg-base-100 flex-1">
          <div className="card-body">
            <h3 className="card-title">Renewable Energy Analysis</h3>
            
            {isChartLoading && (
              <div className="flex items-center justify-center h-64">
                <span className="loading loading-spinner loading-lg"></span>
                <span className="ml-2">Generating charts...</span>
              </div>
            )}

            {!isChartLoading && isCalculated && (
              <div className="space-y-6">
                {/* Energy Source Breakdown */}
                {energyType === 'mixed' && (
                  <div>
                    <h4 className="text-lg font-semibold mb-4">Energy Source Breakdown</h4>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={potentialData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ source, percent }) => `${source} ${(percent * 100).toFixed(0)}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {potentialData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value) => [`${value.toLocaleString()} kWh`, 'Generation']} />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                )}

                {/* Monthly Generation Chart */}
                <div>
                  <h4 className="text-lg font-semibold mb-4">Monthly Energy Generation</h4>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={monthlyData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis label={{ value: 'Generation (kWh)', angle: -90, position: 'insideLeft' }} />
                      <Tooltip formatter={(value) => [`${value.toLocaleString()} kWh`, 'Generation']} />
                      <Legend />
                      <Bar dataKey="generation" fill="#10b981" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Efficiency Comparison Chart */}
                <div>
                  <h4 className="text-lg font-semibold mb-4">Efficiency Scenarios Comparison</h4>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={comparisonData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="efficiency" />
                      <YAxis label={{ value: 'Energy Potential (kWh)', angle: -90, position: 'insideLeft' }} />
                      <Tooltip formatter={(value) => [`${value.toLocaleString()} kWh`, 'Potential']} />
                      <Legend />
                      <Bar dataKey="value" fill="#8884d8">
                        {comparisonData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {!isCalculated && !isChartLoading && (
              <div className="flex items-center justify-center h-64 text-base-content/50">
                <div className="text-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto mb-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <p>Enter renewable energy parameters and click Calculate to see potential analysis</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}