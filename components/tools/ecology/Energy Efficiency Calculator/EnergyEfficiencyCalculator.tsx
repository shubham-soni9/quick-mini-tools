"use client";

import { useState } from 'react';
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

interface EnergyEfficiencyResults {
  energyEfficiency: number;
  energySaved: number;
  efficiencyPercentage: number;
  wastePercentage: number;
  costSavings: number;
  carbonReduction: number;
}

const EnergyEfficiencyCalculator: React.FC = () => {
  const [energyInput, setEnergyInput] = useState<number>(1000);
  const [energyOutput, setEnergyOutput] = useState<number>(800);
  const [isCalculated, setIsCalculated] = useState<boolean>(false);
  const [results, setResults] = useState<EnergyEfficiencyResults | null>(null);
  const [error, setError] = useState<string>('');
  const [isChartLoading, setIsChartLoading] = useState<boolean>(false);
  const [efficiencyData, setEfficiencyData] = useState<Array<{output: number, efficiency: number}>>([]);
  const [comparisonData, setComparisonData] = useState<Array<{scenario: string, efficiency: number, color: string}>>([]);
  const [savingsData, setSavingsData] = useState<Array<{component: string, value: number, color: string}>>([]);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const calculateEfficiency = async () => {
    if (energyInput <= 0 || energyOutput < 0) {
      setError('Energy input must be positive. Energy output must be non-negative.');
      setIsCalculated(false);
      setEfficiencyData([]);
      setComparisonData([]);
      setSavingsData([]);
      setIsChartLoading(false);
      return;
    }
    if (energyOutput > energyInput) {
      setError('Energy output cannot exceed energy input.');
      setIsCalculated(false);
      setEfficiencyData([]);
      setComparisonData([]);
      setSavingsData([]);
      setIsChartLoading(false);
      return;
    }
    setError('');

    // Calculate energy efficiency metrics
    const energyEfficiency = (energyOutput / energyInput) * 100;
    const energySaved = energyInput - energyOutput;
    const efficiencyPercentage = energyEfficiency;
    const wastePercentage = 100 - efficiencyPercentage;
    const costSavings = energySaved * 0.1; // $0.1 per unit saved
    const carbonReduction = energySaved * 0.5; // CO2 equivalent

    const calculatedResults: EnergyEfficiencyResults = {
      energyEfficiency: parseFloat(energyEfficiency.toFixed(2)),
      energySaved: parseFloat(energySaved.toFixed(2)),
      efficiencyPercentage: parseFloat(efficiencyPercentage.toFixed(2)),
      wastePercentage: parseFloat(wastePercentage.toFixed(2)),
      costSavings: parseFloat(costSavings.toFixed(2)),
      carbonReduction: parseFloat(carbonReduction.toFixed(2))
    };

    setResults(calculatedResults);
    setIsCalculated(true);
    setIsChartLoading(true);
    setEfficiencyData([]);
    setComparisonData([]);
    setSavingsData([]);

    // Generate chart data asynchronously
    setTimeout(() => {
      // Efficiency vs output simulation
      const efficiencySimulation = [];
      for (let i = 0; i <= energyInput; i += Math.max(1, Math.floor(energyInput / 10))) {
        const simulatedEfficiency = (i / energyInput) * 100;
        efficiencySimulation.push({ 
          output: i, 
          efficiency: parseFloat(simulatedEfficiency.toFixed(2)) 
        });
      }
      setEfficiencyData(efficiencySimulation);

      // Energy breakdown comparison
      const breakdown = [
        { component: 'Useful Energy', value: energyOutput, color: '#10b981' },
        { component: 'Wasted Energy', value: energySaved, color: '#ef4444' }
      ];
      setSavingsData(breakdown);

      // Efficiency comparison with different scenarios
      const comparison = [
        { scenario: 'Current', efficiency: efficiencyPercentage, color: '#3b82f6' },
        { scenario: 'High Efficiency', efficiency: Math.min(95, efficiencyPercentage * 1.2), color: '#10b981' },
        { scenario: 'Low Efficiency', efficiency: Math.max(20, efficiencyPercentage * 0.8), color: '#f59e0b' }
      ];
      setComparisonData(comparison);

      setIsChartLoading(false);
    }, 0);
  };

  const resetCalculator = () => {
    setEnergyInput(1000);
    setEnergyOutput(800);
    setIsCalculated(false);
    setResults(null);
    setError('');
    setEfficiencyData([]);
    setComparisonData([]);
    setSavingsData([]);
    setIsChartLoading(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Energy Efficiency Inputs (in consistent units)</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Total Energy Input (e.g., Joules, kWh)</span></label>
              <input type="number" value={energyInput} onChange={(e) => setEnergyInput(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1000" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Useful Energy Output (e.g., Joules, kWh)</span></label>
              <input type="number" value={energyOutput} onChange={(e) => setEnergyOutput(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 800" />
            </div>
            
            <div className="flex gap-2">
              <button onClick={calculateEfficiency} className="btn btn-primary flex-1">
                Calculate Efficiency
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
                  <h3 className="card-title text-lg">Efficiency Results</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="stat">
                      <div className="stat-title">Energy Efficiency</div>
                      <div className="stat-value text-primary">{results.efficiencyPercentage}%</div>
                    </div>
                    <div className="stat">
                      <div className="stat-title">Energy Saved</div>
                      <div className="stat-value text-success">{results.energySaved}</div>
                    </div>
                    <div className="stat">
                      <div className="stat-title">Cost Savings</div>
                      <div className="stat-value text-warning">${results.costSavings}</div>
                    </div>
                    <div className="stat">
                      <div className="stat-title">Carbon Reduction</div>
                      <div className="stat-value text-info">{results.carbonReduction} CO₂</div>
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
                    <strong>Energy Efficiency</strong> measures how effectively energy is converted from input to useful output.
                  </p>
                  <p className="mb-2">
                    <strong>Formula:</strong> Efficiency (%) = (Useful Energy Output / Total Energy Input) × 100
                  </p>
                  <p className="mb-2">
                    <strong>Energy Saved</strong> represents the difference between input and useful output (wasted energy).
                  </p>
                  <p>
                    <strong>Applications:</strong> Industrial processes, power generation, heating systems, transportation efficiency analysis.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="card bg-base-100 flex-1">
          <div className="card-body">
            <h3 className="card-title">Energy Efficiency Analysis</h3>
            
            {isChartLoading && (
              <div className="flex items-center justify-center h-64">
                <span className="loading loading-spinner loading-lg"></span>
                <span className="ml-2">Generating charts...</span>
              </div>
            )}

            {!isChartLoading && isCalculated && (
              <div className="space-y-6">
                {/* Efficiency vs Output Chart */}
                <div>
                  <h4 className="text-lg font-semibold mb-4">Efficiency vs Energy Output</h4>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={efficiencyData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="output" label={{ value: 'Energy Output', position: 'insideBottom', offset: -10 }} />
                      <YAxis label={{ value: 'Efficiency (%)', angle: -90, position: 'insideLeft' }} />
                      <Tooltip formatter={(value) => [`${value}%`, 'Efficiency']} />
                      <Legend />
                      <Line type="monotone" dataKey="efficiency" stroke="#3b82f6" strokeWidth={2} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                {/* Energy Breakdown Chart */}
                <div>
                  <h4 className="text-lg font-semibold mb-4">Energy Breakdown</h4>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={savingsData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="component" />
                      <YAxis label={{ value: 'Energy (units)', angle: -90, position: 'insideLeft' }} />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="value" fill="#8884d8">
                        {savingsData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Efficiency Comparison Chart */}
                <div>
                  <h4 className="text-lg font-semibold mb-4">Efficiency Scenarios Comparison</h4>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={comparisonData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="scenario" />
                      <YAxis label={{ value: 'Efficiency (%)', angle: -90, position: 'insideLeft' }} />
                      <Tooltip formatter={(value) => [`${value}%`, 'Efficiency']} />
                      <Legend />
                      <Bar dataKey="efficiency" fill="#8884d8">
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
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  <p>Enter energy input and output values, then click Calculate to see efficiency analysis</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default EnergyEfficiencyCalculator;