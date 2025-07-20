"use client";

import React, { useState } from 'react';
import { LineChart, Line, BarChart, Bar, ResponsiveContainer, CartesianGrid, XAxis, YAxis, Tooltip, Legend, Label } from 'recharts';

interface LandfillResults {
  totalMethaneEmissions: number;
  remainingWaste: number;
  averageAnnualEmissions: number;
  co2Equivalent: number;
  energyPotential: number;
  economicValue: number;
}

const LandfillImpactCalculator: React.FC = () => {
  const [organicWasteMass, setOrganicWasteMass] = useState<number>(1000);
  const [decompositionRate, setDecompositionRate] = useState<number>(0.05);
  const [methaneGenerationPotential, setMethaneGenerationPotential] = useState<number>(0.5);
  const [years, setYears] = useState<number>(20);
  const [isCalculated, setIsCalculated] = useState<boolean>(false);
  const [results, setResults] = useState<LandfillResults | null>(null);
  const [error, setError] = useState<string>('');
  const [showAdvanced, setShowAdvanced] = useState<boolean>(false);
  const [isChartLoading, setIsChartLoading] = useState<boolean>(false);
  const [emissionsData, setEmissionsData] = useState<any[]>([]);
  const [wasteRemainingData, setWasteRemainingData] = useState<any[]>([]);

  const calculateLandfillImpact = async () => {
    if (organicWasteMass <= 0 || decompositionRate <= 0 || decompositionRate > 1 || methaneGenerationPotential < 0 || years <= 0) {
      setError('Organic waste mass and years must be positive. Decomposition rate between 0 and 1. Methane potential non-negative.');
      setIsCalculated(false);
      setEmissionsData([]);
      setWasteRemainingData([]);
      setIsChartLoading(false);
      return;
    }

    setError('');
    
    let cumulativeMethane = 0;
    let remainingWaste = organicWasteMass;
    let totalEnergyPotential = 0;

    for (let i = 0; i < years; i++) {
      const decomposedWaste = remainingWaste * decompositionRate;
      const methaneEmittedThisYear = decomposedWaste * methaneGenerationPotential;
      cumulativeMethane += methaneEmittedThisYear;
      totalEnergyPotential += methaneEmittedThisYear * 55.65; // MJ/kg CH4
      remainingWaste -= decomposedWaste;
    }

    const averageAnnualEmissions = cumulativeMethane / years;
    const co2Equivalent = cumulativeMethane * 25; // CH4 is 25x more potent than CO2
    const economicValue = cumulativeMethane * 1000; // $1000/ton CH4

    const calculatedResults: LandfillResults = {
      totalMethaneEmissions: cumulativeMethane,
      remainingWaste,
      averageAnnualEmissions,
      co2Equivalent,
      energyPotential: totalEnergyPotential,
      economicValue
    };

    setResults(calculatedResults);
    setIsCalculated(true);
    setIsChartLoading(true);
    setEmissionsData([]);
    setWasteRemainingData([]);

    // Generate chart data asynchronously
    setTimeout(() => {
      // Cumulative methane emissions data
      const emissionsOverTime = [];
      let currentRemainingWaste = organicWasteMass;
      let currentCumulativeMethane = 0;

      for (let i = 0; i <= years; i++) {
        const decomposedWaste = currentRemainingWaste * decompositionRate;
        const methaneEmittedThisYear = decomposedWaste * methaneGenerationPotential;
        currentCumulativeMethane += methaneEmittedThisYear;
        currentRemainingWaste -= decomposedWaste;
        
        emissionsOverTime.push({
          year: i,
          cumulativeMethane: parseFloat(currentCumulativeMethane.toFixed(2)),
          annualEmissions: parseFloat(methaneEmittedThisYear.toFixed(2))
        });
      }
      setEmissionsData(emissionsOverTime);

      // Waste remaining over time
      const wasteRemainingOverTime = [];
      let wasteRemaining = organicWasteMass;
      
      for (let i = 0; i <= years; i++) {
        wasteRemainingOverTime.push({
          year: i,
          remainingWaste: parseFloat(wasteRemaining.toFixed(2)),
          decomposedWaste: parseFloat((organicWasteMass - wasteRemaining).toFixed(2))
        });
        wasteRemaining -= wasteRemaining * decompositionRate;
      }
      setWasteRemainingData(wasteRemainingOverTime);

      setIsChartLoading(false);
    }, 0);
  };

  const resetCalculator = () => {
    setOrganicWasteMass(1000);
    setDecompositionRate(0.05);
    setMethaneGenerationPotential(0.5);
    setYears(20);
    setIsCalculated(false);
    setResults(null);
    setError('');
    setEmissionsData([]);
    setWasteRemainingData([]);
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
                    Organic Waste Mass (tonnes)
                  </label>
                  <input
                    type="number"
                    value={organicWasteMass}
                    onChange={(e) => setOrganicWasteMass(Number(e.target.value))}
                    className="input input-bordered w-full"
                    placeholder="Enter waste mass"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Decomposition Rate (decimal)
                  </label>
                  <input
                    type="number"
                    value={decompositionRate}
                    onChange={(e) => setDecompositionRate(Number(e.target.value))}
                    className="input input-bordered w-full"
                    placeholder="e.g., 0.05 for 5%"
                    step="0.01"
                    min="0"
                    max="1"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Methane Generation Potential (tonnes CH₄/tonne waste)
                  </label>
                  <input
                    type="number"
                    value={methaneGenerationPotential}
                    onChange={(e) => setMethaneGenerationPotential(Number(e.target.value))}
                    className="input input-bordered w-full"
                    placeholder="Enter methane potential"
                    step="0.01"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Simulation Duration (years)
                  </label>
                  <input
                    type="number"
                    value={years}
                    onChange={(e) => setYears(Number(e.target.value))}
                    className="input input-bordered w-full"
                    placeholder="Enter years"
                  />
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
                    <div className="stat-title text-gray-600">Total Methane</div>
                    <div className="stat-value text-error">{results.totalMethaneEmissions.toFixed(1)} tonnes</div>
                    <div className="stat-desc">CH₄ emissions</div>
                  </div>
                  
                  <div className="stat bg-white rounded-2xl shadow-lg">
                    <div className="stat-title text-gray-600">CO₂ Equivalent</div>
                    <div className="stat-value text-warning">{results.co2Equivalent.toFixed(0)} tonnes</div>
                    <div className="stat-desc">Climate impact</div>
                  </div>
                  
                  <div className="stat bg-white rounded-2xl shadow-lg">
                    <div className="stat-title text-gray-600">Energy Potential</div>
                    <div className="stat-value text-info">{results.energyPotential.toFixed(0)} MJ</div>
                    <div className="stat-desc">Lost energy</div>
                  </div>
                  
                  <div className="stat bg-white rounded-2xl shadow-lg">
                    <div className="stat-title text-gray-600">Annual Average</div>
                    <div className="stat-value text-secondary">{results.averageAnnualEmissions.toFixed(2)} tonnes/year</div>
                    <div className="stat-desc">Methane per year</div>
                  </div>
                  
                  <div className="stat bg-white rounded-2xl shadow-lg">
                    <div className="stat-title text-gray-600">Remaining Waste</div>
                    <div className="stat-value text-accent">{results.remainingWaste.toFixed(1)} tonnes</div>
                    <div className="stat-desc">After {years} years</div>
                  </div>
                  
                  <div className="stat bg-white rounded-2xl shadow-lg">
                    <div className="stat-title text-gray-600">Economic Value</div>
                    <div className="stat-value text-success">${results.economicValue.toFixed(0)}</div>
                    <div className="stat-desc">Lost methane value</div>
                  </div>
                </div>

                {/* Charts */}
                <div className="grid lg:grid-cols-2 gap-6">
                  {/* Methane Emissions Chart */}
                  <div className="bg-white rounded-2xl shadow-xl p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Methane Emissions Over Time</h3>
                    {isChartLoading ? (
                      <div className="flex justify-center items-center h-64">
                        <span className="loading loading-spinner loading-lg text-primary"></span>
                      </div>
                    ) : emissionsData.length > 0 ? (
                      <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={emissionsData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="year" />
                          <YAxis />
                          <Tooltip />
                          <Legend />
                          <Line type="monotone" dataKey="cumulativeMethane" stroke="#ef4444" name="Cumulative CH₄ (tonnes)" />
                          <Line type="monotone" dataKey="annualEmissions" stroke="#f59e0b" name="Annual CH₄ (tonnes)" />
                        </LineChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="flex justify-center items-center h-64 text-gray-500">
                        Click Calculate to generate chart
                      </div>
                    )}
                  </div>

                  {/* Waste Remaining Chart */}
                  <div className="bg-white rounded-2xl shadow-xl p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Waste Decomposition Over Time</h3>
                    {isChartLoading ? (
                      <div className="flex justify-center items-center h-64">
                        <span className="loading loading-spinner loading-lg text-primary"></span>
                      </div>
                    ) : wasteRemainingData.length > 0 ? (
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={wasteRemainingData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="year" />
                          <YAxis />
                          <Tooltip />
                          <Legend />
                          <Bar dataKey="remainingWaste" fill="#6b7280" name="Remaining Waste (tonnes)" />
                          <Bar dataKey="decomposedWaste" fill="#10b981" name="Decomposed Waste (tonnes)" />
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