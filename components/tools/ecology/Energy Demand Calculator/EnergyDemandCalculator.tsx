"use client";

import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LineChart, Line, Legend } from 'recharts';

interface EnergyDemandResults {
  totalEnergyDemand: number;
  perCapitaDemand: number;
  sectorBreakdown: {
    residential: number;
    commercial: number;
    industrial: number;
    transportation: number;
  };
  annualGrowth: number;
  peakDemand: number;
  carbonFootprint: number;
}

const EnergyDemandCalculator: React.FC = () => {
  const [population, setPopulation] = useState<number>(1000000);
  const [perCapitaConsumption, setPerCapitaConsumption] = useState<number>(50);
  const [economicActivityFactor, setEconomicActivityFactor] = useState<number>(1);
  const [isCalculated, setIsCalculated] = useState<boolean>(false);
  const [results, setResults] = useState<EnergyDemandResults | null>(null);
  const [error, setError] = useState<string>('');
  const [isChartLoading, setIsChartLoading] = useState<boolean>(false);
  const [demandData, setDemandData] = useState<Array<{population: number, demand: number}>>([]);
  const [sectorData, setSectorData] = useState<Array<{sector: string, demand: number, color: string}>>([]);
  const [growthData, setGrowthData] = useState<Array<{year: number, demand: number, growth: number}>>([]);

  const calculateEnergyDemand = async () => {
    if (population <= 0 || perCapitaConsumption < 0 || economicActivityFactor < 0) {
      setError('Population must be positive. Per capita consumption and economic activity factor must be non-negative.');
      setIsCalculated(false);
      setDemandData([]);
      setSectorData([]);
      setGrowthData([]);
      setIsChartLoading(false);
      return;
    }

    setError('');

    // Calculate energy demand metrics
    const totalEnergyDemand = population * perCapitaConsumption * economicActivityFactor;
    const perCapitaDemand = perCapitaConsumption * economicActivityFactor;
    
    // Sector breakdown (typical distribution)
    const sectorBreakdown = {
      residential: totalEnergyDemand * 0.25,
      commercial: totalEnergyDemand * 0.20,
      industrial: totalEnergyDemand * 0.35,
      transportation: totalEnergyDemand * 0.20
    };
    
    const annualGrowth = perCapitaConsumption * 0.02; // 2% annual growth
    const peakDemand = totalEnergyDemand * 1.3; // 30% peak factor
    const carbonFootprint = totalEnergyDemand * 0.5; // CO2 equivalent

    const calculatedResults: EnergyDemandResults = {
      totalEnergyDemand,
      perCapitaDemand,
      sectorBreakdown,
      annualGrowth,
      peakDemand,
      carbonFootprint
    };

    setResults(calculatedResults);
    setIsCalculated(true);
    setIsChartLoading(true);
    setDemandData([]);
    setSectorData([]);
    setGrowthData([]);

    // Generate chart data asynchronously
    setTimeout(() => {
      // Energy demand vs population
      const demandVsPopulation = [];
      for (let i = 100000; i <= 2000000; i += 100000) {
        const simulatedDemand = i * perCapitaConsumption * economicActivityFactor;
        demandVsPopulation.push({ 
          population: i, 
          demand: parseFloat(simulatedDemand.toFixed(2))
        });
      }
      setDemandData(demandVsPopulation);

      // Sector breakdown
      const sectors = [
        { sector: 'Residential', demand: sectorBreakdown.residential, color: '#3b82f6' },
        { sector: 'Commercial', demand: sectorBreakdown.commercial, color: '#10b981' },
        { sector: 'Industrial', demand: sectorBreakdown.industrial, color: '#f59e0b' },
        { sector: 'Transportation', demand: sectorBreakdown.transportation, color: '#ef4444' }
      ];
      setSectorData(sectors);

      // Growth projection
      const growthProjection = [];
      for (let year = 0; year <= 20; year++) {
        const projectedDemand = totalEnergyDemand * Math.pow(1.02, year);
        growthProjection.push({
          year,
          demand: parseFloat(projectedDemand.toFixed(0)),
          growth: (Math.pow(1.02, year) - 1) * 100
        });
      }
      setGrowthData(growthProjection);

      setIsChartLoading(false);
    }, 0);
  };

  const resetCalculator = () => {
    setPopulation(1000000);
    setPerCapitaConsumption(50);
    setEconomicActivityFactor(1);
    setIsCalculated(false);
    setResults(null);
    setError('');
    setDemandData([]);
    setSectorData([]);
    setGrowthData([]);
    setIsChartLoading(false);
  };

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Energy Demand Calculator</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Calculate total energy demand for populations and analyze sector breakdowns. 
            Understand energy consumption patterns and growth projections.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Input Panel */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl p-6 sticky top-4">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Input Parameters</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Population Size
                  </label>
                  <input
                    type="number"
                    value={population}
                    onChange={(e) => setPopulation(Number(e.target.value))}
                    className="input input-bordered w-full"
                    placeholder="Enter population"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Per Capita Consumption (MWh/person/year)
                  </label>
                  <input
                    type="number"
                    value={perCapitaConsumption}
                    onChange={(e) => setPerCapitaConsumption(Number(e.target.value))}
                    className="input input-bordered w-full"
                    placeholder="Enter consumption"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Economic Activity Factor
                  </label>
                  <input
                    type="number"
                    value={economicActivityFactor}
                    onChange={(e) => setEconomicActivityFactor(Number(e.target.value))}
                    className="input input-bordered w-full"
                    placeholder="Enter factor"
                    step="0.1"
                  />
                  <label className="label">
                    <span className="label-text-alt">Higher value for energy-intensive economies</span>
                  </label>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={calculateEnergyDemand}
                    className="btn btn-primary flex-1"
                  >
                    Calculate
                  </button>
                  <button
                    onClick={resetCalculator}
                    className="btn btn-outline flex-1"
                  >
                    Reset
                  </button>
                </div>

                {error && (
                  <div className="alert alert-error">
                    <span>{error}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Results Panel */}
          <div className="lg:col-span-2 space-y-6">
            {isCalculated && results && (
              <>
                {/* Key Results */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="stat bg-white rounded-2xl shadow-lg">
                    <div className="stat-title text-gray-600">Total Demand</div>
                    <div className="stat-value text-primary">{results.totalEnergyDemand.toLocaleString()} MWh</div>
                    <div className="stat-desc">Annual energy demand</div>
                  </div>
                  
                  <div className="stat bg-white rounded-2xl shadow-lg">
                    <div className="stat-title text-gray-600">Per Capita</div>
                    <div className="stat-value text-info">{results.perCapitaDemand.toFixed(1)} MWh</div>
                    <div className="stat-desc">Per person per year</div>
                  </div>
                  
                  <div className="stat bg-white rounded-2xl shadow-lg">
                    <div className="stat-title text-gray-600">Peak Demand</div>
                    <div className="stat-value text-warning">{results.peakDemand.toLocaleString()} MWh</div>
                    <div className="stat-desc">Maximum demand</div>
                  </div>
                  
                  <div className="stat bg-white rounded-2xl shadow-lg">
                    <div className="stat-title text-gray-600">Annual Growth</div>
                    <div className="stat-value text-success">{results.annualGrowth.toFixed(1)} MWh</div>
                    <div className="stat-desc">Yearly increase</div>
                  </div>
                  
                  <div className="stat bg-white rounded-2xl shadow-lg">
                    <div className="stat-title text-gray-600">Carbon Footprint</div>
                    <div className="stat-value text-accent">{results.carbonFootprint.toLocaleString()} CO₂</div>
                    <div className="stat-desc">Emissions equivalent</div>
                  </div>
                  
                  <div className="stat bg-white rounded-2xl shadow-lg">
                    <div className="stat-title text-gray-600">Population</div>
                    <div className="stat-value text-secondary">{population.toLocaleString()}</div>
                    <div className="stat-desc">Total population</div>
                  </div>
                </div>

                {/* Charts */}
                <div className="grid lg:grid-cols-2 gap-6">
                  {/* Energy Demand vs Population */}
                  <div className="bg-white rounded-2xl shadow-xl p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Energy Demand vs Population</h3>
                    {isChartLoading ? (
                      <div className="flex justify-center items-center h-64">
                        <span className="loading loading-spinner loading-lg text-primary"></span>
                      </div>
                    ) : demandData.length > 0 ? (
                      <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={demandData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="population" />
                          <YAxis />
                          <Tooltip />
                          <Line type="monotone" dataKey="demand" stroke="#3b82f6" />
                        </LineChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="flex justify-center items-center h-64 text-gray-500">
                        Click Calculate to generate chart
                      </div>
                    )}
                  </div>

                  {/* Sector Breakdown */}
                  <div className="bg-white rounded-2xl shadow-xl p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Sector Breakdown</h3>
                    {isChartLoading ? (
                      <div className="flex justify-center items-center h-64">
                        <span className="loading loading-spinner loading-lg text-primary"></span>
                      </div>
                    ) : sectorData.length > 0 ? (
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={sectorData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="sector" />
                          <YAxis />
                          <Tooltip />
                          <Bar dataKey="demand">
                            {sectorData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="flex justify-center items-center h-64 text-gray-500">
                        Click Calculate to generate chart
                      </div>
                    )}
                  </div>
                </div>

                {/* Growth Projection */}
                <div className="bg-white rounded-2xl shadow-xl p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Energy Demand Growth Projection</h3>
                  {isChartLoading ? (
                    <div className="flex justify-center items-center h-64">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : growthData.length > 0 ? (
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={growthData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="year" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="demand" stroke="#10b981" name="Energy Demand (MWh)" />
                        <Line type="monotone" dataKey="growth" stroke="#f59e0b" name="Growth Rate (%)" />
                      </LineChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex justify-center items-center h-64 text-gray-500">
                      Click Calculate to generate chart
                    </div>
                  )}
                </div>
              </>
            )}

            {!isCalculated && (
              <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
                <div className="text-6xl mb-4">🏭</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Ready to Calculate</h3>
                <p className="text-gray-600 mb-6">
                  Enter your population and energy consumption parameters and click Calculate to see detailed 
                  energy demand analysis, sector breakdowns, and growth projections.
                </p>
                <div className="grid md:grid-cols-3 gap-4 text-left max-w-2xl mx-auto">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-primary rounded-full"></div>
                    <span className="text-sm text-gray-600">Total energy demand</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-info rounded-full"></div>
                    <span className="text-sm text-gray-600">Sector breakdown</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-success rounded-full"></div>
                    <span className="text-sm text-gray-600">Growth projections</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnergyDemandCalculator;