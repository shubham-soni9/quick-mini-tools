"use client";

import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface WasteToEnergyResults {
  totalEnergyOutput: number;
  electricityGenerated: number;
  heatRecovered: number;
  annualEnergyOutput: number;
  co2Avoided: number;
  economicValue: number;
  efficiencyRatio: number;
}

const WasteToEnergyCalculator: React.FC = () => {
  const [wasteInput, setWasteInput] = useState<number>(1000);
  const [energyContent, setEnergyContent] = useState<number>(10);
  const [plantEfficiency, setPlantEfficiency] = useState<number>(25);
  const [isCalculated, setIsCalculated] = useState<boolean>(false);
  const [results, setResults] = useState<WasteToEnergyResults | null>(null);
  const [error, setError] = useState<string>('');
  const [isChartLoading, setIsChartLoading] = useState<boolean>(false);
  const [energyOutputData, setEnergyOutputData] = useState<Array<{name: string, value: number, color: string}>>([]);
  const [breakdownData, setBreakdownData] = useState<Array<{name: string, value: number, color: string}>>([]);
  const [efficiencyData, setEfficiencyData] = useState<Array<{parameter: string, value: number, type: string}>>([]);

  const calculateWasteToEnergy = async () => {
    if (wasteInput <= 0 || energyContent <= 0 || plantEfficiency <= 0 || plantEfficiency > 100) {
      setError('All input values must be positive numbers. Plant Efficiency must be between 0 and 100%.');
      setIsCalculated(false);
      setEnergyOutputData([]);
      setBreakdownData([]);
      setEfficiencyData([]);
      setIsChartLoading(false);
      return;
    }

    setError('');

    // Convert waste input to kg/day
    const wasteInput_kg_day = wasteInput * 1000;

    // Total potential energy in waste (MJ/day)
    const potentialEnergy = wasteInput_kg_day * energyContent;

    // Actual energy output (MJ/day)
    const actualEnergyOutput = potentialEnergy * (plantEfficiency / 100);

    // Assuming 30% of actual energy output is electricity and 70% is heat
    const electricityGenerated = actualEnergyOutput * 0.3;
    const heatRecovered = actualEnergyOutput * 0.7;

    // Additional calculations
    const annualEnergyOutput = actualEnergyOutput * 365;
    const co2Avoided = (annualEnergyOutput / 3.6) * 0.5; // kWh to CO2 avoided
    const economicValue = annualEnergyOutput * 0.05; // $0.05/MJ
    const efficiencyRatio = (actualEnergyOutput / potentialEnergy) * 100;

    const calculatedResults: WasteToEnergyResults = {
      totalEnergyOutput: actualEnergyOutput,
      electricityGenerated,
      heatRecovered,
      annualEnergyOutput,
      co2Avoided,
      economicValue,
      efficiencyRatio
    };

    setResults(calculatedResults);
    setIsCalculated(true);
    setIsChartLoading(true);
    setEnergyOutputData([]);
    setBreakdownData([]);
    setEfficiencyData([]);

    // Generate chart data asynchronously
    setTimeout(() => {
      // Energy output data
      const energyData = [
        { name: 'Total Energy Output', value: actualEnergyOutput, color: '#10b981' }
      ];
      setEnergyOutputData(energyData);

      // Energy breakdown data
      const breakdown = [
        { name: 'Electricity Generated', value: electricityGenerated, color: '#3b82f6' },
        { name: 'Heat Recovered', value: heatRecovered, color: '#f59e0b' }
      ];
      setBreakdownData(breakdown);

      // Efficiency comparison data
      const efficiencyComparison = [
        { parameter: 'Potential Energy', value: potentialEnergy, type: 'Potential' },
        { parameter: 'Actual Output', value: actualEnergyOutput, type: 'Actual' },
        { parameter: 'Efficiency Ratio', value: efficiencyRatio, type: 'Efficiency' }
      ];
      setEfficiencyData(efficiencyComparison);

      setIsChartLoading(false);
    }, 0);
  };

  const resetCalculator = () => {
    setWasteInput(1000);
    setEnergyContent(10);
    setPlantEfficiency(25);
    setIsCalculated(false);
    setResults(null);
    setError('');
    setEnergyOutputData([]);
    setBreakdownData([]);
    setEfficiencyData([]);
    setIsChartLoading(false);
  };

  const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Waste-to-Energy Calculator</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Calculate energy output from waste-to-energy plants. Estimate electricity generation, 
            heat recovery, and environmental benefits from waste processing.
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
                    Waste Input (tonnes/day)
                  </label>
                  <input
                    type="number"
                    value={wasteInput}
                    onChange={(e) => setWasteInput(Number(e.target.value))}
                    className="input input-bordered w-full"
                    placeholder="Enter waste input"
                    step="1"
                    min="0"
                  />
                  <label className="label">
                    <span className="label-text-alt">Amount of waste processed per day</span>
                  </label>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Energy Content (MJ/kg)
                  </label>
                  <input
                    type="number"
                    value={energyContent}
                    onChange={(e) => setEnergyContent(Number(e.target.value))}
                    className="input input-bordered w-full"
                    placeholder="Enter energy content"
                    step="0.1"
                    min="0"
                  />
                  <label className="label">
                    <span className="label-text-alt">Energy released per kg of waste</span>
                  </label>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Plant Efficiency (%)
                  </label>
                  <input
                    type="number"
                    value={plantEfficiency}
                    onChange={(e) => setPlantEfficiency(Number(e.target.value))}
                    className="input input-bordered w-full"
                    placeholder="Enter efficiency"
                    step="1"
                    min="0"
                    max="100"
                  />
                  <label className="label">
                    <span className="label-text-alt">Energy conversion efficiency</span>
                  </label>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={calculateWasteToEnergy}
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
                    <div className="stat-title text-gray-600">Total Energy</div>
                    <div className="stat-value text-primary">{results.totalEnergyOutput.toFixed(0)} MJ/day</div>
                    <div className="stat-desc">Daily output</div>
                  </div>
                  
                  <div className="stat bg-white rounded-2xl shadow-lg">
                    <div className="stat-title text-gray-600">Electricity</div>
                    <div className="stat-value text-info">{results.electricityGenerated.toFixed(0)} MJ/day</div>
                    <div className="stat-desc">Power generation</div>
                  </div>
                  
                  <div className="stat bg-white rounded-2xl shadow-lg">
                    <div className="stat-title text-gray-600">Heat Recovery</div>
                    <div className="stat-value text-warning">{results.heatRecovered.toFixed(0)} MJ/day</div>
                    <div className="stat-desc">Thermal energy</div>
                  </div>
                  
                  <div className="stat bg-white rounded-2xl shadow-lg">
                    <div className="stat-title text-gray-600">Annual Output</div>
                    <div className="stat-value text-success">{results.annualEnergyOutput.toFixed(0)} MJ/year</div>
                    <div className="stat-desc">Yearly energy</div>
                  </div>
                  
                  <div className="stat bg-white rounded-2xl shadow-lg">
                    <div className="stat-title text-gray-600">CO₂ Avoided</div>
                    <div className="stat-value text-accent">{results.co2Avoided.toFixed(0)} tonnes/year</div>
                    <div className="stat-desc">Climate benefit</div>
                  </div>
                  
                  <div className="stat bg-white rounded-2xl shadow-lg">
                    <div className="stat-title text-gray-600">Economic Value</div>
                    <div className="stat-value text-secondary">${results.economicValue.toFixed(0)}/year</div>
                    <div className="stat-desc">Energy value</div>
                  </div>
                </div>

                {/* Charts */}
                <div className="grid lg:grid-cols-2 gap-6">
                  {/* Energy Output Chart */}
                  <div className="bg-white rounded-2xl shadow-xl p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Total Energy Output</h3>
                    {isChartLoading ? (
                      <div className="flex justify-center items-center h-64">
                        <span className="loading loading-spinner loading-lg text-primary"></span>
                      </div>
                    ) : energyOutputData.length > 0 ? (
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={energyOutputData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" />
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

                  {/* Energy Breakdown Chart */}
                  <div className="bg-white rounded-2xl shadow-xl p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Energy Breakdown</h3>
                    {isChartLoading ? (
                      <div className="flex justify-center items-center h-64">
                        <span className="loading loading-spinner loading-lg text-primary"></span>
                      </div>
                    ) : breakdownData.length > 0 ? (
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={breakdownData} layout="vertical">
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis type="number" />
                          <YAxis type="category" dataKey="name" width={120} />
                          <Tooltip />
                          <Bar dataKey="value">
                            {breakdownData.map((entry, index) => (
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

                {/* Efficiency Chart */}
                <div className="bg-white rounded-2xl shadow-xl p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Energy Efficiency Analysis</h3>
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
                <div className="text-6xl mb-4">⚡</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Ready to Calculate</h3>
                <p className="text-gray-600 mb-6">
                  Enter your waste-to-energy parameters and click Calculate to see detailed energy output, 
                  efficiency analysis, and environmental benefits.
                </p>
                <div className="grid md:grid-cols-3 gap-4 text-left max-w-2xl mx-auto">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-primary rounded-full"></div>
                    <span className="text-sm text-gray-600">Energy generation</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-info rounded-full"></div>
                    <span className="text-sm text-gray-600">Efficiency analysis</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-success rounded-full"></div>
                    <span className="text-sm text-gray-600">Environmental impact</span>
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

export default WasteToEnergyCalculator;