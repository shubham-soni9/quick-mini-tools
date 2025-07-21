"use client";

import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface WasteFootprintResults {
  totalWasteFootprint: number;
  landfillWaste: number;
  divertedWaste: number;
  wasteFootprintCategory: string;
  landfillCO2e: number;
  dietCO2e: number;
  consumptionCO2e: number;
  annualWasteGenerated: number;
  diversionRate: number;
}

const WasteFootprintCalculator: React.FC = () => {
  const [weeklyWasteGenerated, setWeeklyWasteGenerated] = useState<number>(10);
  const [recyclingRate, setRecyclingRate] = useState<number>(30);
  const [compostingRate, setCompostingRate] = useState<number>(10);
  const [dietType, setDietType] = useState<string>('average');
  const [consumptionLevel, setConsumptionLevel] = useState<string>('medium');
  const [isCalculated, setIsCalculated] = useState<boolean>(false);
  const [results, setResults] = useState<WasteFootprintResults | null>(null);
  const [error, setError] = useState<string>('');
  const [isChartLoading, setIsChartLoading] = useState<boolean>(false);
  const [wasteBreakdownData, setWasteBreakdownData] = useState<Array<{name: string, value: number, color: string}>>([]);
  const [footprintImpactData, setFootprintImpactData] = useState<Array<{name: string, value: number, color: string}>>([]);
  const [categoryComparisonData, setCategoryComparisonData] = useState<Array<{category: string, value: number, color: string}>>([]);

  // Constants for calculation
  const CO2E_PER_KG_LANDFILL_WASTE = 2;
  const DIET_CO2E_ANNUAL: { [key: string]: number } = {
    meat_heavy: 1500,
    average: 1000,
    vegetarian: 700,
    vegan: 500,
  };
  const CONSUMPTION_CO2E_ANNUAL: { [key: string]: number } = {
    high: 1200,
    medium: 800,
    low: 400,
  };

  const calculateWasteFootprint = async () => {
    if (weeklyWasteGenerated < 0 || recyclingRate < 0 || recyclingRate > 100 ||
        compostingRate < 0 || compostingRate > 100) {
      setError('Please enter valid non-negative numbers. Percentages should be between 0 and 100.');
      setIsCalculated(false);
      setWasteBreakdownData([]);
      setFootprintImpactData([]);
      setCategoryComparisonData([]);
      setIsChartLoading(false);
      return;
    }
    if (recyclingRate + compostingRate > 100) {
      setError('Recycling Rate and Composting Rate cannot sum to more than 100%.');
      setIsCalculated(false);
      setWasteBreakdownData([]);
      setFootprintImpactData([]);
      setCategoryComparisonData([]);
      setIsChartLoading(false);
      return;
    }

    setError('');

    // Calculate landfill and diverted waste
    const nonDivertedPercentage = 100 - recyclingRate - compostingRate;
    const landfillWaste = weeklyWasteGenerated * (nonDivertedPercentage / 100);
    const divertedWaste = weeklyWasteGenerated - landfillWaste;

    // Calculate CO2e from landfill waste (annualized)
    const landfillCO2e = landfillWaste * 52 * CO2E_PER_KG_LANDFILL_WASTE;

    // Add CO2e from diet and consumption
    const dietCO2e = DIET_CO2E_ANNUAL[dietType] || 0;
    const consumptionCO2e = CONSUMPTION_CO2E_ANNUAL[consumptionLevel] || 0;

    const totalWasteFootprint = landfillCO2e + dietCO2e + consumptionCO2e;

    let wasteFootprintCategory = 'Low';
    if (totalWasteFootprint >= 2000) {
      wasteFootprintCategory = 'High';
    } else if (totalWasteFootprint >= 1000) {
      wasteFootprintCategory = 'Medium';
    }

    const annualWasteGenerated = weeklyWasteGenerated * 52;
    const diversionRate = recyclingRate + compostingRate;

    const calculatedResults: WasteFootprintResults = {
      totalWasteFootprint,
      landfillWaste,
      divertedWaste,
      wasteFootprintCategory,
      landfillCO2e,
      dietCO2e,
      consumptionCO2e,
      annualWasteGenerated,
      diversionRate
    };

    setResults(calculatedResults);
    setIsCalculated(true);
    setIsChartLoading(true);
    setWasteBreakdownData([]);
    setFootprintImpactData([]);
    setCategoryComparisonData([]);

    // Generate chart data asynchronously
    setTimeout(() => {
      // Waste breakdown data
      const breakdown = [
        { name: 'Landfill Waste', value: landfillWaste, color: '#ef4444' },
        { name: 'Diverted Waste', value: divertedWaste, color: '#10b981' }
      ];
      setWasteBreakdownData(breakdown);

      // Footprint impact data
      const impact = [
        { name: 'Total Waste Footprint', value: totalWasteFootprint, color: '#8b5cf6' }
      ];
      setFootprintImpactData(impact);

      // Category comparison data
      const comparison = [
        { category: 'Landfill CO₂e', value: landfillCO2e, color: '#ef4444' },
        { category: 'Diet CO₂e', value: dietCO2e, color: '#f59e0b' },
        { category: 'Consumption CO₂e', value: consumptionCO2e, color: '#3b82f6' }
      ];
      setCategoryComparisonData(comparison);

      setIsChartLoading(false);
    }, 0);
  };

  const resetCalculator = () => {
    setWeeklyWasteGenerated(10);
    setRecyclingRate(30);
    setCompostingRate(10);
    setDietType('average');
    setConsumptionLevel('medium');
    setIsCalculated(false);
    setResults(null);
    setError('');
    setWasteBreakdownData([]);
    setFootprintImpactData([]);
    setCategoryComparisonData([]);
    setIsChartLoading(false);
  };

  const getFootprintColor = (category: string) => {
    switch (category) {
      case 'High': return 'text-error';
      case 'Medium': return 'text-warning';
      case 'Low': return 'text-success';
      default: return 'text-base-content';
    }
  };

  const COLORS = ['#ef4444', '#10b981', '#f59e0b', '#3b82f6', '#8b5cf6'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Waste Footprint Calculator</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Calculate your personal waste footprint and understand the environmental impact of your 
            waste generation, recycling efforts, and lifestyle choices.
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
                    Weekly Waste Generated (kg)
                  </label>
                  <input
                    type="number"
                    value={weeklyWasteGenerated}
                    onChange={(e) => setWeeklyWasteGenerated(Number(e.target.value))}
                    className="input input-bordered w-full"
                    placeholder="Enter weekly waste"
                    step="0.1"
                    min="0"
                  />
                  <label className="label">
                    <span className="label-text-alt">Total waste before recycling/composting</span>
                  </label>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Recycling Rate (%)
                  </label>
                  <input
                    type="number"
                    value={recyclingRate}
                    onChange={(e) => setRecyclingRate(Number(e.target.value))}
                    className="input input-bordered w-full"
                    placeholder="Enter recycling rate"
                    step="1"
                    min="0"
                    max="100"
                  />
                  <label className="label">
                    <span className="label-text-alt">Percentage diverted to recycling</span>
                  </label>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Composting Rate (%)
                  </label>
                  <input
                    type="number"
                    value={compostingRate}
                    onChange={(e) => setCompostingRate(Number(e.target.value))}
                    className="input input-bordered w-full"
                    placeholder="Enter composting rate"
                    step="1"
                    min="0"
                    max="100"
                  />
                  <label className="label">
                    <span className="label-text-alt">Percentage diverted to composting</span>
                  </label>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Diet Type
                  </label>
                  <select
                    value={dietType}
                    onChange={(e) => setDietType(e.target.value)}
                    className="select select-bordered w-full"
                  >
                    <option value="meat_heavy">Meat Heavy</option>
                    <option value="average">Average</option>
                    <option value="vegetarian">Vegetarian</option>
                    <option value="vegan">Vegan</option>
                  </select>
                  <label className="label">
                    <span className="label-text-alt">Your dietary habits</span>
                  </label>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Consumption Level
                  </label>
                  <select
                    value={consumptionLevel}
                    onChange={(e) => setConsumptionLevel(e.target.value)}
                    className="select select-bordered w-full"
                  >
                    <option value="high">High (frequent purchases)</option>
                    <option value="medium">Medium (balanced)</option>
                    <option value="low">Low (minimal purchases)</option>
                  </select>
                  <label className="label">
                    <span className="label-text-alt">Your consumption habits</span>
                  </label>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={calculateWasteFootprint}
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
                    <div className="stat-title text-gray-600">Total Footprint</div>
                    <div className="stat-value text-primary">{results.totalWasteFootprint.toFixed(0)} kg CO₂e</div>
                    <div className="stat-desc">Annual impact</div>
                  </div>
                  
                  <div className="stat bg-white rounded-2xl shadow-lg">
                    <div className="stat-title text-gray-600">Footprint Category</div>
                    <div className={`stat-value ${getFootprintColor(results.wasteFootprintCategory)}`}>
                      {results.wasteFootprintCategory}
                    </div>
                    <div className="stat-desc">Impact level</div>
                  </div>
                  
                  <div className="stat bg-white rounded-2xl shadow-lg">
                    <div className="stat-title text-gray-600">Diversion Rate</div>
                    <div className="stat-value text-success">{results.diversionRate.toFixed(0)}%</div>
                    <div className="stat-desc">Waste diverted</div>
                  </div>
                  
                  <div className="stat bg-white rounded-2xl shadow-lg">
                    <div className="stat-title text-gray-600">Landfill Waste</div>
                    <div className="stat-value text-error">{results.landfillWaste.toFixed(1)} kg/week</div>
                    <div className="stat-desc">To landfill</div>
                  </div>
                  
                  <div className="stat bg-white rounded-2xl shadow-lg">
                    <div className="stat-title text-gray-600">Annual Waste</div>
                    <div className="stat-value text-warning">{results.annualWasteGenerated.toFixed(0)} kg/year</div>
                    <div className="stat-desc">Total generated</div>
                  </div>
                  
                  <div className="stat bg-white rounded-2xl shadow-lg">
                    <div className="stat-title text-gray-600">Landfill CO₂e</div>
                    <div className="stat-value text-accent">{results.landfillCO2e.toFixed(0)} kg/year</div>
                    <div className="stat-desc">Methane impact</div>
                  </div>
                </div>

                {/* Charts */}
                <div className="grid lg:grid-cols-2 gap-6">
                  {/* Waste Breakdown Chart */}
                  <div className="bg-white rounded-2xl shadow-xl p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Waste Breakdown</h3>
                    {isChartLoading ? (
                      <div className="flex justify-center items-center h-64">
                        <span className="loading loading-spinner loading-lg text-primary"></span>
                      </div>
                    ) : wasteBreakdownData.length > 0 ? (
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={wasteBreakdownData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" />
                          <YAxis />
                          <Tooltip formatter={(value: number) => `${value.toFixed(2)} kg`} />
                          <Bar dataKey="value">
                            {wasteBreakdownData.map((entry, index) => (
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

                  {/* Footprint Impact Chart */}
                  <div className="bg-white rounded-2xl shadow-xl p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Total Footprint Impact</h3>
                    {isChartLoading ? (
                      <div className="flex justify-center items-center h-64">
                        <span className="loading loading-spinner loading-lg text-primary"></span>
                      </div>
                    ) : footprintImpactData.length > 0 ? (
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={footprintImpactData} layout="vertical">
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis type="number" />
                          <YAxis type="category" dataKey="name" width={120} />
                          <Tooltip formatter={(value: number) => `${value.toFixed(2)} kg CO₂e`} />
                          <Bar dataKey="value" fill="#8b5cf6" />
                        </BarChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="flex justify-center items-center h-64 text-gray-500">
                        Click Calculate to generate chart
                      </div>
                    )}
                  </div>
                </div>

                {/* Category Comparison Chart */}
                <div className="bg-white rounded-2xl shadow-xl p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Footprint Components</h3>
                  {isChartLoading ? (
                    <div className="flex justify-center items-center h-64">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : categoryComparisonData.length > 0 ? (
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={categoryComparisonData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="category" />
                        <YAxis />
                        <Tooltip formatter={(value: number) => `${value.toFixed(0)} kg CO₂e`} />
                        <Bar dataKey="value">
                          {categoryComparisonData.map((entry, index) => (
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
              </>
            )}

            {!isCalculated && (
              <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
                <div className="text-6xl mb-4">🌍</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Ready to Calculate</h3>
                <p className="text-gray-600 mb-6">
                  Enter your waste and lifestyle parameters and click Calculate to see your personal 
                  waste footprint and environmental impact analysis.
                </p>
                <div className="grid md:grid-cols-3 gap-4 text-left max-w-2xl mx-auto">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-primary rounded-full"></div>
                    <span className="text-sm text-gray-600">Waste footprint</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-success rounded-full"></div>
                    <span className="text-sm text-gray-600">Diversion analysis</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-info rounded-full"></div>
                    <span className="text-sm text-gray-600">Lifestyle impact</span>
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

export default WasteFootprintCalculator;