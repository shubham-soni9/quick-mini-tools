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

interface EnergyTransportResults {
  transportEfficiency: number;
  energyLoss: number;
  costPerUnit: number;
  carbonFootprint: number;
  deliveryTime: number;
  reliability: number;
}

const EnergyTransportCalculator: React.FC = () => {
  const [distance, setDistance] = useState<number>(100);
  const [energyAmount, setEnergyAmount] = useState<number>(1000);
  const [isCalculated, setIsCalculated] = useState<boolean>(false);
  const [results, setResults] = useState<EnergyTransportResults | null>(null);
  const [error, setError] = useState<string>('');
  const [isChartLoading, setIsChartLoading] = useState<boolean>(false);
  const [efficiencyData, setEfficiencyData] = useState<Array<{method: string, value: number, color: string}>>([]);
  const [comparisonData, setComparisonData] = useState<Array<{method: string, efficiency: number, color: string}>>([]);
  const [methodData, setMethodData] = useState<Array<{distance: number, energyLost: number}>>([]);

  const calculateEnergyTransport = async () => {
    if (energyAmount <= 0 || distance < 0) {
      setError('Initial energy must be positive. Distance must be non-negative.');
      setIsCalculated(false);
      setMethodData([]);
      setComparisonData([]);
      setIsChartLoading(false);
      return;
    }
    setError('');

    // Calculate energy transport metrics
    const energyLost = energyAmount * 0.01 * distance; // Simplified loss calculation
    const deliveredEnergy = energyAmount - energyLost;
    const transportEfficiency = (deliveredEnergy / energyAmount) * 100;
    const costPerUnit = energyLost * 0.1; // $0.1 per unit lost
    const carbonFootprint = energyLost * 0.5; // CO2 equivalent
    const deliveryTime = distance / 100; // Simplified delivery time
    const reliability = 99.9; // Simplified reliability

    const calculatedResults: EnergyTransportResults = {
      transportEfficiency: parseFloat(transportEfficiency.toFixed(2)),
      energyLoss: parseFloat(energyLost.toFixed(2)),
      costPerUnit: parseFloat(costPerUnit.toFixed(2)),
      carbonFootprint: parseFloat(carbonFootprint.toFixed(2)),
      deliveryTime: parseFloat(deliveryTime.toFixed(2)),
      reliability: parseFloat(reliability.toFixed(2))
    };

    setResults(calculatedResults);
    setIsCalculated(true);
    setIsChartLoading(true);
    setMethodData([]);
    setComparisonData([]);

    // Generate chart data asynchronously
    setTimeout(() => {
      // Energy loss vs distance
      const transportSimulation = [];
      for (let i = 0; i <= 500; i += 50) {
        const simulatedEnergyLost = energyAmount * 0.01 * i;
        transportSimulation.push({ 
          distance: i, 
          energyLost: parseFloat(simulatedEnergyLost.toFixed(2)) 
        });
      }
      setMethodData(transportSimulation);

      // Energy breakdown
      const energyBreakdown = [
        { method: 'Delivered Energy', value: deliveredEnergy, color: '#10b981' },
        { method: 'Energy Lost', value: energyLost, color: '#ef4444' }
      ];
      setEfficiencyData(energyBreakdown);

      // Transport method comparison
      const comparison = [
        { method: 'Current Method', efficiency: transportEfficiency, color: '#3b82f6' },
        { method: 'High Efficiency', efficiency: Math.min(95, transportEfficiency * 1.2), color: '#10b981' },
        { method: 'Standard Grid', efficiency: 85, color: '#6b7280' }
      ];
      setComparisonData(comparison);

      setIsChartLoading(false);
    }, 0);
  };

  const resetCalculator = () => {
    setEnergyAmount(1000);
    setDistance(100);
    setIsCalculated(false);
    setResults(null);
    setError('');
    setMethodData([]);
    setEfficiencyData([]);
    setComparisonData([]);
    setIsChartLoading(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Energy Transport Inputs (in consistent units)</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Initial Energy (e.g., kWh, Joules)</span></label>
              <input type="number" value={energyAmount} onChange={(e) => setEnergyAmount(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1000" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Transport Distance (km)</span></label>
              <input type="number" value={distance} onChange={(e) => setDistance(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 100" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Energy Loss Rate Per Km (% as decimal)</span></label>
                             <input type="number" value={0.01} onChange={() => {}} className="input input-bordered w-full" placeholder="e.g., 0.01 (for 1% loss per km)" step="0.001" min="0" max="0.99" />
              <label className="label">
                <span className="label-text-alt">e.g., 0.01 for 1% loss per km.</span>
              </label>
            </div>
            
            <div className="flex gap-2">
              <button onClick={calculateEnergyTransport} className="btn btn-primary flex-1">
                Calculate Transport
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
                  <h3 className="card-title text-lg">Transport Results</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="stat">
                      <div className="stat-title">Delivered Energy</div>
                      <div className="stat-value text-success">{results.energyLoss}</div>
                    </div>
                    <div className="stat">
                      <div className="stat-title">Transport Efficiency</div>
                      <div className="stat-value text-primary">{results.transportEfficiency}%</div>
                    </div>
                    <div className="stat">
                      <div className="stat-title">Energy Lost</div>
                      <div className="stat-value text-error">{results.energyLoss}</div>
                    </div>
                    <div className="stat">
                      <div className="stat-title">Carbon Footprint</div>
                      <div className="stat-value text-warning">{results.carbonFootprint} CO₂</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="py-2">
              <button onClick={() => {}} className="btn btn-ghost btn-sm justify-start px-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
                About this tool
              </button>
              {/* Removed showAdvanced state and its associated div */}
            </div>
          </div>
        </div>

        <div className="card bg-base-100 flex-1">
          <div className="card-body">
            <h3 className="card-title">Energy Transport Analysis</h3>
            
            {isChartLoading && (
              <div className="flex items-center justify-center h-64">
                <span className="loading loading-spinner loading-lg"></span>
                <span className="ml-2">Generating charts...</span>
              </div>
            )}

            {!isChartLoading && isCalculated && (
              <div className="space-y-6">
                {/* Energy Loss vs Distance Chart */}
                <div>
                  <h4 className="text-lg font-semibold mb-4">Energy Loss vs Transport Distance</h4>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={methodData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="distance" label={{ value: 'Distance (km)', position: 'insideBottom', offset: -10 }} />
                      <YAxis label={{ value: 'Energy Lost', angle: -90, position: 'insideLeft' }} />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="energyLost" stroke="#ef4444" strokeWidth={2} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                {/* Energy Breakdown Chart */}
                <div>
                  <h4 className="text-lg font-semibold mb-4">Energy Breakdown</h4>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={efficiencyData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="method" />
                      <YAxis label={{ value: 'Energy (units)', angle: -90, position: 'insideLeft' }} />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="value" fill="#8884d8">
                        {efficiencyData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Transport Method Comparison Chart */}
                <div>
                  <h4 className="text-lg font-semibold mb-4">Transport Method Comparison</h4>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={comparisonData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="method" />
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
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                  </svg>
                  <p>Enter energy transport parameters, then click Calculate to see transport analysis</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default EnergyTransportCalculator;