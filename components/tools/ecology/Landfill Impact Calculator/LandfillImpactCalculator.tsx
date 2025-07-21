"use client";

import React, { useState } from 'react';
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
  Cell
} from 'recharts';

interface LandfillImpactResults {
  totalWasteVolume: number;
  methaneEmissions: number;
  leachateProduction: number;
  carbonFootprint: number;
  environmentalRisk: number;
  decompositionTime: number;
}

const LandfillImpactCalculator: React.FC = () => {
  const [wasteAmount, setWasteAmount] = useState<number>(1000);
  const [wasteType, setWasteType] = useState<string>('municipal');
  const [isCalculated, setIsCalculated] = useState<boolean>(false);
  const [results, setResults] = useState<LandfillImpactResults | null>(null);
  const [error, setError] = useState<string>('');
  const [isChartLoading, setIsChartLoading] = useState<boolean>(false);
  const [impactData, setImpactData] = useState<Array<{metric: string, value: number, unit: string}>>([]);
  const [comparisonData, setComparisonData] = useState<Array<{type: string, impact: number, color: string}>>([]);

  const calculateLandfillImpact = async () => {
    if (wasteAmount <= 0) {
      setError('Waste amount must be positive.');
      setIsCalculated(false);
      setImpactData([]);
      setIsChartLoading(false);
      return;
    }

    setError('');
    
    let methaneEmissions = 0;
    let leachateProduction = 0;
    let carbonFootprint = 0;
    let environmentalRisk = 0;
    let decompositionTime = 0;

    // Placeholder calculations for demonstration
    methaneEmissions = wasteAmount * 0.05; // Example: 5% methane from waste
    leachateProduction = wasteAmount * 0.1; // Example: 10% leachate
    carbonFootprint = methaneEmissions * 25; // CH4 is 25x more potent than CO2
    environmentalRisk = methaneEmissions * 10; // Example: 10x risk factor
    decompositionTime = wasteAmount * 0.01; // Example: 1% decomposition per year

    const calculatedResults: LandfillImpactResults = {
      totalWasteVolume: wasteAmount,
      methaneEmissions,
      leachateProduction,
      carbonFootprint,
      environmentalRisk,
      decompositionTime
    };

    setResults(calculatedResults);
    setIsCalculated(true);
    setIsChartLoading(true);
    setImpactData([]);
    setComparisonData([]);

    // Generate chart data asynchronously
    setTimeout(() => {
      // Impact data
      setImpactData([
        { metric: 'Methane Emissions', value: methaneEmissions, unit: 'tonnes' },
        { metric: 'Leachate Production', value: leachateProduction, unit: 'litres' },
        { metric: 'Carbon Footprint', value: carbonFootprint, unit: 'tonnes CO2e' },
        { metric: 'Environmental Risk', value: environmentalRisk, unit: 'Risk Factor' },
        { metric: 'Decomposition Time', value: decompositionTime, unit: 'years' }
      ]);

      // Comparison data (example)
      setComparisonData([
        { type: 'Municipal Waste', impact: methaneEmissions * 1000, color: '#ef4444' }, // Example: $1000 per tonne CH4
        { type: 'Industrial Waste', impact: methaneEmissions * 500, color: '#f59e0b' }, // Example: $500 per tonne CH4
        { type: 'Agricultural Waste', impact: methaneEmissions * 200, color: '#10b981' }, // Example: $200 per tonne CH4
      ]);

      setIsChartLoading(false);
    }, 0);
  };

  const resetCalculator = () => {
    setWasteAmount(1000);
    setWasteType('municipal');
    setIsCalculated(false);
    setResults(null);
    setError('');
    setImpactData([]);
    setComparisonData([]);
    setIsChartLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-100 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Landfill Impact Calculator</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Calculate methane emissions and environmental impact from organic waste in landfills. 
            Understand the long-term consequences of waste disposal.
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
                    Waste Amount (tonnes)
                  </label>
                  <input
                    type="number"
                    value={wasteAmount}
                    onChange={(e) => setWasteAmount(Number(e.target.value))}
                    className="input input-bordered w-full"
                    placeholder="Enter waste amount"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Waste Type
                  </label>
                  <select
                    value={wasteType}
                    onChange={(e) => setWasteType(e.target.value)}
                    className="input input-bordered w-full"
                  >
                    <option value="municipal">Municipal Waste</option>
                    <option value="industrial">Industrial Waste</option>
                    <option value="agricultural">Agricultural Waste</option>
                  </select>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={calculateLandfillImpact}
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
                    <div className="stat-title text-gray-600">Total Waste Volume</div>
                    <div className="stat-value text-error">{results.totalWasteVolume.toFixed(1)} tonnes</div>
                    <div className="stat-desc">Current landfill volume</div>
                  </div>
                  
                  <div className="stat bg-white rounded-2xl shadow-lg">
                    <div className="stat-title text-gray-600">Methane Emissions</div>
                    <div className="stat-value text-warning">{results.methaneEmissions.toFixed(1)} tonnes</div>
                    <div className="stat-desc">CH₄ emissions</div>
                  </div>
                  
                  <div className="stat bg-white rounded-2xl shadow-lg">
                    <div className="stat-title text-gray-600">Carbon Footprint</div>
                    <div className="stat-value text-info">{results.carbonFootprint.toFixed(0)} tonnes CO2e</div>
                    <div className="stat-desc">Climate impact</div>
                  </div>
                  
                  <div className="stat bg-white rounded-2xl shadow-lg">
                    <div className="stat-title text-gray-600">Environmental Risk</div>
                    <div className="stat-value text-secondary">{results.environmentalRisk.toFixed(1)} Risk Factor</div>
                    <div className="stat-desc">Risk assessment</div>
                  </div>
                  
                  <div className="stat bg-white rounded-2xl shadow-lg">
                    <div className="stat-title text-gray-600">Decomposition Time</div>
                    <div className="stat-value text-accent">{results.decompositionTime.toFixed(1)} years</div>
                    <div className="stat-desc">Average decomposition</div>
                  </div>
                  
                  <div className="stat bg-white rounded-2xl shadow-lg">
                    <div className="stat-title text-gray-600">Leachate Production</div>
                    <div className="stat-value text-success">{results.leachateProduction.toFixed(0)} litres</div>
                    <div className="stat-desc">Waste liquid</div>
                  </div>
                </div>

                {/* Charts */}
                <div className="grid lg:grid-cols-2 gap-6">
                  {/* Impact Data Chart */}
                  <div className="bg-white rounded-2xl shadow-xl p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Landfill Impact Over Time</h3>
                    {isChartLoading ? (
                      <div className="flex justify-center items-center h-64">
                        <span className="loading loading-spinner loading-lg text-primary"></span>
                      </div>
                    ) : impactData.length > 0 ? (
                      <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={impactData.map(item => ({ year: 0, ...item }))}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="year" />
                          <YAxis />
                          <Tooltip />
                          <Legend />
                          {impactData.map((item, index) => (
                            <Line
                              key={item.metric}
                              type="monotone"
                              dataKey={item.metric.replace(/\s/g, '')}
                              stroke={`hsl(${index * 50}, 70%, 50%)`}
                              name={item.metric}
                            >
                              {impactData.map((_, i) => (
                                <Cell key={i} fill={`hsl(${i * 50}, 70%, 50%)`} />
                              ))}
                            </Line>
                          ))}
                        </LineChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="flex justify-center items-center h-64 text-gray-500">
                        Click Calculate to generate chart
                      </div>
                    )}
                  </div>

                  {/* Comparison Chart */}
                  <div className="bg-white rounded-2xl shadow-xl p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Comparison to Other Waste Types</h3>
                    {isChartLoading ? (
                      <div className="flex justify-center items-center h-64">
                        <span className="loading loading-spinner loading-lg text-primary"></span>
                      </div>
                    ) : comparisonData.length > 0 ? (
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={comparisonData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="type" />
                          <YAxis />
                          <Tooltip />
                          <Legend />
                          {comparisonData.map((item) => (
                            <Bar
                              key={item.type}
                              dataKey="impact"
                              stackId="a"
                              fill={item.color}
                              name={item.type}
                            >
                              {comparisonData.map((_, i) => (
                                <Cell key={i} fill={`hsl(${i * 50}, 70%, 50%)`} />
                              ))}
                            </Bar>
                          ))}
                        </BarChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="flex justify-center items-center h-64 text-gray-500">
                        Click Calculate to generate chart
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}

            {!isCalculated && (
              <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
                <div className="text-6xl mb-4">🗑️</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Ready to Calculate</h3>
                <p className="text-gray-600 mb-6">
                  Enter your landfill parameters and click Calculate to see detailed methane emissions, 
                  environmental impact, and waste decomposition over time.
                </p>
                <div className="grid md:grid-cols-3 gap-4 text-left max-w-2xl mx-auto">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-error rounded-full"></div>
                    <span className="text-sm text-gray-600">Methane emissions</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-warning rounded-full"></div>
                    <span className="text-sm text-gray-600">Climate impact</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-info rounded-full"></div>
                    <span className="text-sm text-gray-600">Waste decomposition</span>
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

export default LandfillImpactCalculator;