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
  Cell,
  Label
} from 'recharts';

interface EnergyStorageResults {
  totalStoredEnergy: number;
  roundTripEfficiency: number;
  energyLoss: number;
  costEfficiency: number;
  environmentalImpact: number;
  storageCapacity: number;
}

export default function EnergyStorageCalculator() {
  const [capacity, setCapacity] = useState<number>(100); // kWh
  const [chargeEfficiency, setChargeEfficiency] = useState<number>(0.9); // 0-1
  const [dischargeEfficiency, setDischargeEfficiency] = useState<number>(0.9); // 0-1
  const [isCalculated, setIsCalculated] = useState<boolean>(false);
  const [results, setResults] = useState<EnergyStorageResults | null>(null);
  const [error, setError] = useState<string>('');
  const [showAdvanced, setShowAdvanced] = useState<boolean>(false);
  const [isChartLoading, setIsChartLoading] = useState<boolean>(false);
  const [storageData, setStorageData] = useState<any[]>([]);
  const [efficiencyData, setEfficiencyData] = useState<any[]>([]);
  const [comparisonData, setComparisonData] = useState<any[]>([]);

  const calculateEnergyStorage = async () => {
    if (capacity <= 0 || chargeEfficiency <= 0 || chargeEfficiency > 1 || dischargeEfficiency <= 0 || dischargeEfficiency > 1) {
      setError('Capacity must be positive. Efficiencies must be between 0 and 1.');
      setIsCalculated(false);
      setStorageData([]);
      setEfficiencyData([]);
      setComparisonData([]);
      setIsChartLoading(false);
      return;
    }
    setError('');

    // Calculate energy storage metrics
    const totalStoredEnergy = capacity * chargeEfficiency;
    const roundTripEfficiency = chargeEfficiency * dischargeEfficiency;
    const energyLoss = capacity - totalStoredEnergy;
    const costEfficiency = roundTripEfficiency * 100; // Cost efficiency percentage
    const environmentalImpact = energyLoss * 0.5; // CO2 equivalent
    const storageCapacity = capacity;

    const calculatedResults: EnergyStorageResults = {
      totalStoredEnergy: parseFloat(totalStoredEnergy.toFixed(2)),
      roundTripEfficiency: parseFloat(roundTripEfficiency.toFixed(2)),
      energyLoss: parseFloat(energyLoss.toFixed(2)),
      costEfficiency: parseFloat(costEfficiency.toFixed(2)),
      environmentalImpact: parseFloat(environmentalImpact.toFixed(2)),
      storageCapacity: parseFloat(storageCapacity.toFixed(2))
    };

    setResults(calculatedResults);
    setIsCalculated(true);
    setIsChartLoading(true);
    setStorageData([]);
    setEfficiencyData([]);
    setComparisonData([]);

    // Generate chart data asynchronously
    setTimeout(() => {
      // Storage capacity vs stored energy
      const storageSimulation = [];
      for (let i = 10; i <= 500; i += 50) {
        const simulatedStoredEnergy = i * chargeEfficiency;
        storageSimulation.push({ 
          capacity: i, 
          storedEnergy: parseFloat(simulatedStoredEnergy.toFixed(2)) 
        });
      }
      setStorageData(storageSimulation);

      // Efficiency comparison
      const efficiency = [
        { metric: 'Charge Efficiency', value: chargeEfficiency * 100, color: '#3b82f6' },
        { metric: 'Discharge Efficiency', value: dischargeEfficiency * 100, color: '#10b981' },
        { metric: 'Round-Trip Efficiency', value: roundTripEfficiency * 100, color: '#f59e0b' }
      ];
      setEfficiencyData(efficiency);

      // Storage system comparison
      const comparison = [
        { system: 'Current System', efficiency: roundTripEfficiency * 100, color: '#ef4444' },
        { system: 'High Efficiency', efficiency: Math.min(95, roundTripEfficiency * 120), color: '#10b981' },
        { system: 'Standard System', efficiency: 70, color: '#6b7280' }
      ];
      setComparisonData(comparison);

      setIsChartLoading(false);
    }, 0);
  };

  const resetCalculator = () => {
    setCapacity(100);
    setChargeEfficiency(0.9);
    setDischargeEfficiency(0.9);
    setIsCalculated(false);
    setResults(null);
    setError('');
    setStorageData([]);
    setEfficiencyData([]);
    setComparisonData([]);
    setIsChartLoading(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Energy Storage Inputs</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Rated Storage Capacity (kWh)</span></label>
              <input type="number" value={capacity} onChange={(e) => setCapacity(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 100" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Charge Efficiency (0-1)</span></label>
              <input type="number" value={chargeEfficiency} onChange={(e) => setChargeEfficiency(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.9" step="0.01" min="0" max="1" />
              <label className="label">
                <span className="label-text-alt">e.g., 0.9 for 90% efficiency.</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Discharge Efficiency (0-1)</span></label>
              <input type="number" value={dischargeEfficiency} onChange={(e) => setDischargeEfficiency(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 0.9" step="0.01" min="0" max="1" />
              <label className="label">
                <span className="label-text-alt">e.g., 0.9 for 90% efficiency.</span>
              </label>
            </div>
            
            <div className="flex gap-2">
              <button onClick={calculateEnergyStorage} className="btn btn-primary flex-1">
                Calculate Storage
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
                  <h3 className="card-title text-lg">Storage Results</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="stat">
                      <div className="stat-title">Stored Energy</div>
                      <div className="stat-value text-success">{results.totalStoredEnergy} kWh</div>
                    </div>
                    <div className="stat">
                      <div className="stat-title">Round-Trip Efficiency</div>
                      <div className="stat-value text-primary">{results.roundTripEfficiency * 100}%</div>
                    </div>
                    <div className="stat">
                      <div className="stat-title">Energy Loss</div>
                      <div className="stat-value text-error">{results.energyLoss} kWh</div>
                    </div>
                    <div className="stat">
                      <div className="stat-title">Cost Efficiency</div>
                      <div className="stat-value text-warning">{results.costEfficiency}%</div>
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
                    <strong>Energy Storage</strong> calculates the actual energy that can be stored and retrieved from a storage system.
                  </p>
                  <p className="mb-2">
                    <strong>Total Stored Energy:</strong> Capacity × Charge Efficiency
                  </p>
                  <p className="mb-2">
                    <strong>Round-Trip Efficiency:</strong> Charge Efficiency × Discharge Efficiency
                  </p>
                  <p>
                    <strong>Applications:</strong> Battery systems, pumped hydro storage, thermal storage, grid energy storage analysis.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="card bg-base-100 flex-1">
          <div className="card-body">
            <h3 className="card-title">Energy Storage Analysis</h3>
            
            {isChartLoading && (
              <div className="flex items-center justify-center h-64">
                <span className="loading loading-spinner loading-lg"></span>
                <span className="ml-2">Generating charts...</span>
              </div>
            )}

            {!isChartLoading && isCalculated && (
              <div className="space-y-6">
                {/* Storage Capacity vs Stored Energy Chart */}
                <div>
                  <h4 className="text-lg font-semibold mb-4">Storage Capacity vs Stored Energy</h4>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={storageData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="capacity" label={{ value: 'Storage Capacity (kWh)', position: 'insideBottom', offset: -10 }} />
                      <YAxis label={{ value: 'Stored Energy (kWh)', angle: -90, position: 'insideLeft' }} />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="storedEnergy" stroke="#3b82f6" strokeWidth={2} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                {/* Efficiency Comparison Chart */}
                <div>
                  <h4 className="text-lg font-semibold mb-4">Efficiency Comparison</h4>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={efficiencyData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="metric" />
                      <YAxis label={{ value: 'Efficiency (%)', angle: -90, position: 'insideLeft' }} />
                      <Tooltip formatter={(value) => [`${value}%`, 'Efficiency']} />
                      <Legend />
                      <Bar dataKey="value" fill="#8884d8">
                        {efficiencyData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* System Comparison Chart */}
                <div>
                  <h4 className="text-lg font-semibold mb-4">Storage System Comparison</h4>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={comparisonData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="system" />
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
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <p>Enter storage capacity and efficiency values, then click Calculate to see storage analysis</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}