'use client';

import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LineChart, Line, Legend } from 'recharts';

interface EnergyBalanceResults {
  netEnergyGain: number;
  eroi: number;
  efficiency: number;
  sustainabilityIndex: number;
  economicValue: number;
  environmentalImpact: number;
}

const EnergyBalanceCalculator: React.FC = () => {
  const [energyInput, setEnergyInput] = useState<number>(100);
  const [energyOutput, setEnergyOutput] = useState<number>(120);
  const [isCalculated, setIsCalculated] = useState<boolean>(false);
  const [results, setResults] = useState<EnergyBalanceResults | null>(null);
  const [error, setError] = useState<string>('');

  const [isChartLoading, setIsChartLoading] = useState<boolean>(false);
  const [balanceData, setBalanceData] = useState<Array<{component: string, value: number, color: string}>>([]);
  const [efficiencyData, setEfficiencyData] = useState<Array<{metric: string, value: number, unit: string}>>([]);
  const [comparisonData, setComparisonData] = useState<Array<{output: number, neg: number, eroi: number}>>([]);

  const calculateEnergyBalance = async () => {
    if (energyInput <= 0 || energyOutput < 0) {
      setError('Energy input must be positive. Energy output must be non-negative.');
      setIsCalculated(false);
      setBalanceData([]);
      setEfficiencyData([]);
      setComparisonData([]);
      setIsChartLoading(false);
      return;
    }

    setError('');

    // Calculate energy balance metrics
    const netEnergyGain = energyOutput - energyInput;
    const eroi = energyOutput / energyInput;
    const efficiency = (energyOutput / energyInput) * 100;
    const sustainabilityIndex = eroi > 1 ? Math.min(100, eroi * 20) : 0;
    const economicValue = netEnergyGain * 0.1; // $0.1 per unit
    const environmentalImpact = energyInput * 0.5; // CO2 equivalent

    const calculatedResults: EnergyBalanceResults = {
      netEnergyGain,
      eroi,
      efficiency,
      sustainabilityIndex,
      economicValue,
      environmentalImpact
    };

    setResults(calculatedResults);
    setIsCalculated(true);
    setIsChartLoading(true);
    setBalanceData([]);
    setEfficiencyData([]);
    setComparisonData([]);

    // Generate chart data asynchronously
    setTimeout(() => {
      // Energy balance analysis
      const balance = [
        { component: 'Energy Input', value: energyInput, color: '#ef4444' },
        { component: 'Energy Output', value: energyOutput, color: '#10b981' },
        { component: 'Net Gain', value: netEnergyGain, color: '#3b82f6' }
      ];
      setBalanceData(balance);

      // Efficiency comparison
      const efficiencyComparison = [
        { metric: 'EROI Ratio', value: eroi, unit: '' },
        { metric: 'Efficiency', value: efficiency, unit: '%' },
        { metric: 'Sustainability', value: sustainabilityIndex, unit: '%' }
      ];
      setEfficiencyData(efficiencyComparison);

      // Net Energy Gain vs Output simulation
      const comparison = [];
      for (let i = 50; i <= 200; i += 10) {
        const simulatedNEG = i - energyInput;
        comparison.push({ 
          output: i, 
          neg: parseFloat(simulatedNEG.toFixed(2)),
          eroi: parseFloat((i / energyInput).toFixed(2))
        });
      }
      setComparisonData(comparison);

      setIsChartLoading(false);
    }, 0);
  };

  const resetCalculator = () => {
    setEnergyInput(100);
    setEnergyOutput(120);
    setIsCalculated(false);
    setResults(null);
    setError('');
    setBalanceData([]);
    setEfficiencyData([]);
    setComparisonData([]);
    setIsChartLoading(false);
  };

  const COLORS = ['#ef4444', '#10b981', '#3b82f6', '#f59e0b', '#8b5cf6'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-100 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Energy Balance Calculator</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Calculate energy balance metrics and assess the efficiency and sustainability of energy systems. 
            Understand Net Energy Gain (NEG) and Energy Return on Investment (EROI).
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
                    Energy Input (units)
                  </label>
                  <input
                    type="number"
                    value={energyInput}
                    onChange={(e) => setEnergyInput(Number(e.target.value))}
                    className="input input-bordered w-full"
                    placeholder="Enter energy input"
                  />
                  <label className="label">
                    <span className="label-text-alt">Energy consumed by the system</span>
                  </label>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Energy Output (units)
                  </label>
                  <input
                    type="number"
                    value={energyOutput}
                    onChange={(e) => setEnergyOutput(Number(e.target.value))}
                    className="input input-bordered w-full"
                    placeholder="Enter energy output"
                  />
                  <label className="label">
                    <span className="label-text-alt">Energy produced by the system</span>
                  </label>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={calculateEnergyBalance}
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
                    <div className="stat-title text-gray-600">Net Energy Gain</div>
                    <div className={`stat-value ${results.netEnergyGain >= 0 ? 'text-success' : 'text-error'}`}>
                      {results.netEnergyGain.toFixed(1)}
                    </div>
                    <div className="stat-desc">Energy surplus/deficit</div>
                  </div>
                  
                  <div className="stat bg-white rounded-2xl shadow-lg">
                    <div className="stat-title text-gray-600">EROI Ratio</div>
                    <div className={`stat-value ${results.eroi >= 1 ? 'text-success' : 'text-error'}`}>
                      {results.eroi.toFixed(2)}
                    </div>
                    <div className="stat-desc">Energy return on investment</div>
                  </div>
                  
                  <div className="stat bg-white rounded-2xl shadow-lg">
                    <div className="stat-title text-gray-600">Efficiency</div>
                    <div className="stat-value text-primary">{results.efficiency.toFixed(1)}%</div>
                    <div className="stat-desc">System efficiency</div>
                  </div>
                  
                  <div className="stat bg-white rounded-2xl shadow-lg">
                    <div className="stat-title text-gray-600">Sustainability</div>
                    <div className="stat-value text-info">{results.sustainabilityIndex.toFixed(0)}%</div>
                    <div className="stat-desc">Sustainability index</div>
                  </div>
                  
                  <div className="stat bg-white rounded-2xl shadow-lg">
                    <div className="stat-title text-gray-600">Economic Value</div>
                    <div className="stat-value text-accent">${results.economicValue.toFixed(1)}</div>
                    <div className="stat-desc">Value of energy gain</div>
                  </div>
                  
                  <div className="stat bg-white rounded-2xl shadow-lg">
                    <div className="stat-title text-gray-600">Environmental Impact</div>
                    <div className="stat-value text-warning">{results.environmentalImpact.toFixed(1)} CO₂</div>
                    <div className="stat-desc">Input energy impact</div>
                  </div>
                </div>

                {/* Charts */}
                <div className="grid lg:grid-cols-2 gap-6">
                  {/* Energy Balance Chart */}
                  <div className="bg-white rounded-2xl shadow-xl p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Energy Balance Components</h3>
                    {isChartLoading ? (
                      <div className="flex justify-center items-center h-64">
                        <span className="loading loading-spinner loading-lg text-primary"></span>
                      </div>
                    ) : balanceData.length > 0 ? (
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={balanceData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="component" />
                          <YAxis />
                          <Tooltip />
                          <Bar dataKey="value">
                            {balanceData.map((entry, index) => (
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

                  {/* Efficiency Metrics Chart */}
                  <div className="bg-white rounded-2xl shadow-xl p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Efficiency Metrics</h3>
                    {isChartLoading ? (
                      <div className="flex justify-center items-center h-64">
                        <span className="loading loading-spinner loading-lg text-primary"></span>
                      </div>
                    ) : efficiencyData.length > 0 ? (
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={efficiencyData}>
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

                {/* Net Energy Gain Analysis */}
                <div className="bg-white rounded-2xl shadow-xl p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Net Energy Gain vs. Energy Output</h3>
                  {isChartLoading ? (
                    <div className="flex justify-center items-center h-64">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                  ) : comparisonData.length > 0 ? (
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={comparisonData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="output" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="neg" stroke="#3b82f6" name="Net Energy Gain" />
                        <Line type="monotone" dataKey="eroi" stroke="#f59e0b" name="EROI Ratio" />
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
                <div className="text-6xl mb-4">⚡</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Ready to Calculate</h3>
                <p className="text-gray-600 mb-6">
                  Enter your energy input and output values and click Calculate to see detailed energy balance 
                  metrics, efficiency analysis, and sustainability assessment.
                </p>
                <div className="grid md:grid-cols-3 gap-4 text-left max-w-2xl mx-auto">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-primary rounded-full"></div>
                    <span className="text-sm text-gray-600">Energy balance</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-success rounded-full"></div>
                    <span className="text-sm text-gray-600">Efficiency metrics</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-info rounded-full"></div>
                    <span className="text-sm text-gray-600">Sustainability analysis</span>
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

export default EnergyBalanceCalculator;