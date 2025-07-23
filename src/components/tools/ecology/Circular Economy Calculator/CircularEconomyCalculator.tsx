'use client';

import React, { useState } from 'react';
import { BarChart, Bar, Cell, ResponsiveContainer, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';

interface CircularEconomyResults {
  circularityScore: number;
  totalMaterialInput: number;
  circularFlows: number;
  wasteReduction: number;
  resourceEfficiency: number;
  economicValue: number;
  environmentalImpact: number;
}

const CircularEconomyCalculator: React.FC = () => {
  const [virginMaterialInput, setVirginMaterialInput] = useState<number>(1000);
  const [recycledContentInput, setRecycledContentInput] = useState<number>(200);
  const [wasteGenerated, setWasteGenerated] = useState<number>(500);
  const [productsReusedRepaired, setProductsReusedRepaired] = useState<number>(100);
  const [isCalculated, setIsCalculated] = useState<boolean>(false);
  const [results, setResults] = useState<CircularEconomyResults | null>(null);
  const [error, setError] = useState<string>('');

  const [isChartLoading, setIsChartLoading] = useState<boolean>(false);
  const [materialFlowData, setMaterialFlowData] = useState<Array<{name: string, value: number, color: string}>>([]);
  const [circularityData, setCircularityData] = useState<Array<{metric: string, value: number, unit: string}>>([]);
  const [efficiencyData, setEfficiencyData] = useState<Array<{name: string, value: number, color: string}>>([]);

  const calculateCircularity = async () => {
    if (virginMaterialInput < 0 || recycledContentInput < 0 || wasteGenerated < 0 || productsReusedRepaired < 0) {
      setError('All input values must be non-negative.');
      setIsCalculated(false);
      setMaterialFlowData([]);
      setCircularityData([]);
      setEfficiencyData([]);
      setIsChartLoading(false);
      return;
    }
    if (virginMaterialInput + recycledContentInput === 0) {
      setError('Total material input cannot be zero.');
      setIsCalculated(false);
      setMaterialFlowData([]);
      setCircularityData([]);
      setEfficiencyData([]);
      setIsChartLoading(false);
      return;
    }

    setError('');

    // Calculate circularity metrics
    const totalInput = virginMaterialInput + recycledContentInput;
    const circularFlows = recycledContentInput + productsReusedRepaired;
    const circularityScore = circularFlows / (totalInput + wasteGenerated);
    
    // Additional calculations
    const wasteReduction = ((totalInput - wasteGenerated) / totalInput) * 100;
    const resourceEfficiency = (circularFlows / totalInput) * 100;
    const economicValue = circularFlows * 100; // $100/unit saved
    const environmentalImpact = wasteGenerated * 0.5; // CO2 equivalent

    const calculatedResults: CircularEconomyResults = {
      circularityScore,
      totalMaterialInput: totalInput,
      circularFlows,
      wasteReduction,
      resourceEfficiency,
      economicValue,
      environmentalImpact
    };

    setResults(calculatedResults);
    setIsCalculated(true);
    setIsChartLoading(true);
    setMaterialFlowData([]);
    setCircularityData([]);
    setEfficiencyData([]);

    // Generate chart data asynchronously
    setTimeout(() => {
      // Material flow breakdown
      const materialFlow = [
        { name: 'Virgin Material', value: virginMaterialInput, color: '#ef4444' },
        { name: 'Recycled Content', value: recycledContentInput, color: '#10b981' },
        { name: 'Waste Generated', value: wasteGenerated, color: '#f59e0b' },
        { name: 'Reused/Repaired', value: productsReusedRepaired, color: '#3b82f6' }
      ];
      setMaterialFlowData(materialFlow);

      // Circularity analysis
      const circularityAnalysis = [
        { metric: 'Circularity Score', value: circularityScore * 100, unit: '%' },
        { metric: 'Resource Efficiency', value: resourceEfficiency, unit: '%' },
        { metric: 'Waste Reduction', value: wasteReduction, unit: '%' },
        { metric: 'Circular Flows', value: circularFlows, unit: 'units' }
      ];
      setCircularityData(circularityAnalysis);

      // Efficiency comparison
      const efficiencyComparison = [
        { name: 'Linear Economy', value: 0, color: '#ef4444' },
        { name: 'Current System', value: circularityScore * 100, color: '#3b82f6' },
        { name: 'Target Circular', value: 80, color: '#10b981' }
      ];
      setEfficiencyData(efficiencyComparison);

      setIsChartLoading(false);
    }, 0);
  };

  const resetCalculator = () => {
    setVirginMaterialInput(1000);
    setRecycledContentInput(200);
    setWasteGenerated(500);
    setProductsReusedRepaired(100);
    setIsCalculated(false);
    setResults(null);
    setError('');
    setMaterialFlowData([]);
    setCircularityData([]);
    setEfficiencyData([]);
    setIsChartLoading(false);
  };

  const COLORS = ['#ef4444', '#10b981', '#f59e0b', '#3b82f6', '#8b5cf6'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-100 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Circular Economy Calculator</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Calculate circularity metrics and assess resource efficiency. Understand material flows, 
            waste reduction, and the transition from linear to circular economy models.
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
                    Virgin Material Input (units)
                  </label>
                  <input
                    type="number"
                    value={virginMaterialInput}
                    onChange={(e) => setVirginMaterialInput(Number(e.target.value))}
                    className="input input-bordered w-full"
                    placeholder="Enter virgin material"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Recycled Content Input (units)
                  </label>
                  <input
                    type="number"
                    value={recycledContentInput}
                    onChange={(e) => setRecycledContentInput(Number(e.target.value))}
                    className="input input-bordered w-full"
                    placeholder="Enter recycled content"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Waste Generated (units)
                  </label>
                  <input
                    type="number"
                    value={wasteGenerated}
                    onChange={(e) => setWasteGenerated(Number(e.target.value))}
                    className="input input-bordered w-full"
                    placeholder="Enter waste generated"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Products Reused/Repaired (units)
                  </label>
                  <input
                    type="number"
                    value={productsReusedRepaired}
                    onChange={(e) => setProductsReusedRepaired(Number(e.target.value))}
                    className="input input-bordered w-full"
                    placeholder="Enter reused products"
                  />
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={calculateCircularity}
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
                    <div className="stat-title text-gray-600">Circularity Score</div>
                    <div className="stat-value text-primary">{(results.circularityScore * 100).toFixed(1)}%</div>
                    <div className="stat-desc">Overall circularity</div>
                  </div>
                  
                  <div className="stat bg-white rounded-2xl shadow-lg">
                    <div className="stat-title text-gray-600">Resource Efficiency</div>
                    <div className="stat-value text-success">{results.resourceEfficiency.toFixed(1)}%</div>
                    <div className="stat-desc">Material efficiency</div>
                  </div>
                  
                  <div className="stat bg-white rounded-2xl shadow-lg">
                    <div className="stat-title text-gray-600">Waste Reduction</div>
                    <div className="stat-value text-info">{results.wasteReduction.toFixed(1)}%</div>
                    <div className="stat-desc">Waste avoided</div>
                  </div>
                  
                  <div className="stat bg-white rounded-2xl shadow-lg">
                    <div className="stat-title text-gray-600">Circular Flows</div>
                    <div className="stat-value text-warning">{results.circularFlows.toFixed(0)} units</div>
                    <div className="stat-desc">Recirculated materials</div>
                  </div>
                  
                  <div className="stat bg-white rounded-2xl shadow-lg">
                    <div className="stat-title text-gray-600">Economic Value</div>
                    <div className="stat-value text-accent">${results.economicValue.toFixed(0)}</div>
                    <div className="stat-desc">Value saved</div>
                  </div>
                  
                  <div className="stat bg-white rounded-2xl shadow-lg">
                    <div className="stat-title text-gray-600">Environmental Impact</div>
                    <div className="stat-value text-secondary">{results.environmentalImpact.toFixed(1)} CO₂</div>
                    <div className="stat-desc">Emissions avoided</div>
                  </div>
                </div>

                {/* Charts */}
                <div className="grid lg:grid-cols-2 gap-6">
                  {/* Material Flow Chart */}
                  <div className="bg-white rounded-2xl shadow-xl p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Material Flow Breakdown</h3>
                    {isChartLoading ? (
                      <div className="flex justify-center items-center h-64">
                        <span className="loading loading-spinner loading-lg text-primary"></span>
                      </div>
                    ) : materialFlowData.length > 0 ? (
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={materialFlowData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" />
                          <YAxis />
                          <Tooltip />
                          <Bar dataKey="value">
                            {materialFlowData.map((entry, index) => (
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

                  {/* Circularity Metrics Chart */}
                  <div className="bg-white rounded-2xl shadow-xl p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Circularity Metrics</h3>
                    {isChartLoading ? (
                      <div className="flex justify-center items-center h-64">
                        <span className="loading loading-spinner loading-lg text-primary"></span>
                      </div>
                    ) : circularityData.length > 0 ? (
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={circularityData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="metric" />
                          <YAxis />
                          <Tooltip />
                          <Bar dataKey="value" fill="#10b981" />
                        </BarChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="flex justify-center items-center h-64 text-gray-500">
                        Click Calculate to generate chart
                      </div>
                    )}
                  </div>
                </div>

                {/* Efficiency Comparison Chart */}
                <div className="bg-white rounded-2xl shadow-xl p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Economy Type Comparison</h3>
                  {isChartLoading ? (
                    <div className="flex justify-center items-center h-64">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : efficiencyData.length > 0 ? (
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={efficiencyData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="parameter" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="value" fill="#8b5cf6" />
                      </BarChart>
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
                <div className="text-6xl mb-4">♻️</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Ready to Calculate</h3>
                <p className="text-gray-600 mb-6">
                  Enter your circular economy parameters and click Calculate to see detailed circularity metrics, 
                  material flow analysis, and efficiency comparisons.
                </p>
                <div className="grid md:grid-cols-3 gap-4 text-left max-w-2xl mx-auto">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-primary rounded-full"></div>
                    <span className="text-sm text-gray-600">Circularity score</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-success rounded-full"></div>
                    <span className="text-sm text-gray-600">Resource efficiency</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-info rounded-full"></div>
                    <span className="text-sm text-gray-600">Waste reduction</span>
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

export default CircularEconomyCalculator;