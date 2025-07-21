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

interface EnergyTransitionResults {
  finalFossilFuelShare: number;
  finalRenewableShare: number;
  transitionDuration: number;
  carbonReduction: number;
  costSavings: number;
  energySecurity: number;
}

export default function EnergyTransitionCalculator() {
  const [initialFossilFuelShare, setInitialFossilFuelShare] = useState<number>(80); // %
  const [renewableEnergyGrowthRate, setRenewableEnergyGrowthRate] = useState<number>(5); // % per year
  const [yearsToSimulate, setYearsToSimulate] = useState<number>(30);
  const [isCalculated, setIsCalculated] = useState<boolean>(false);
  const [results, setResults] = useState<EnergyTransitionResults | null>(null);
  const [error, setError] = useState<string>('');
  const [showAdvanced, setShowAdvanced] = useState<boolean>(false);
  const [isChartLoading, setIsChartLoading] = useState<boolean>(false);
  const [transitionData, setTransitionData] = useState<any[]>([]);
  const [comparisonData, setComparisonData] = useState<any[]>([]);
  const [impactData, setImpactData] = useState<any[]>([]);

  const calculateTransition = async () => {
    if (initialFossilFuelShare < 0 || initialFossilFuelShare > 100 || renewableEnergyGrowthRate < 0 || yearsToSimulate <= 0) {
      setError('Initial fossil fuel share must be between 0 and 100. Growth rate non-negative. Years positive.');
      setIsCalculated(false);
      setTransitionData([]);
      setComparisonData([]);
      setImpactData([]);
      setIsChartLoading(false);
      return;
    }
    setError('');

    let currentFossilFuelShare = initialFossilFuelShare;
    let currentRenewableShare = 100 - initialFossilFuelShare;

    const annualGrowthFactor = 1 + (renewableEnergyGrowthRate / 100);

    for (let i = 0; i < yearsToSimulate; i++) {
      // Simple model: renewable share grows, fossil fuel share shrinks proportionally
      currentRenewableShare = currentRenewableShare * annualGrowthFactor;
      if (currentRenewableShare > 100) currentRenewableShare = 100; // Cap at 100%
      currentFossilFuelShare = 100 - currentRenewableShare;
      if (currentFossilFuelShare < 0) currentFossilFuelShare = 0; // Cap at 0%
    }

    const finalFossilFuelShare = parseFloat(currentFossilFuelShare.toFixed(2));
    const finalRenewableShare = parseFloat(currentRenewableShare.toFixed(2));
    const transitionDuration = yearsToSimulate;
    const carbonReduction = (initialFossilFuelShare - finalFossilFuelShare) * 0.5; // CO2 reduction
    const costSavings = carbonReduction * 0.1; // $0.1 per CO2 unit
    const energySecurity = Math.min(100, finalRenewableShare * 1.2); // Higher renewable = higher security

    const calculatedResults: EnergyTransitionResults = {
      finalFossilFuelShare,
      finalRenewableShare,
      transitionDuration,
      carbonReduction: parseFloat(carbonReduction.toFixed(2)),
      costSavings: parseFloat(costSavings.toFixed(2)),
      energySecurity: parseFloat(energySecurity.toFixed(2))
    };

    setResults(calculatedResults);
    setIsCalculated(true);
    setIsChartLoading(true);
    setTransitionData([]);
    setComparisonData([]);
    setImpactData([]);

    // Generate chart data asynchronously
    setTimeout(() => {
      // Energy transition timeline
      const transition = [];
      let currentFossil = initialFossilFuelShare;
      let currentRenewable = 100 - initialFossilFuelShare;
      const annualGrowthFactor = 1 + (renewableEnergyGrowthRate / 100);

      for (let i = 0; i <= yearsToSimulate; i++) {
        transition.push({
          year: i,
          fossilFuel: parseFloat(currentFossil.toFixed(2)),
          renewable: parseFloat(currentRenewable.toFixed(2)),
        });
        currentRenewable = currentRenewable * annualGrowthFactor;
        if (currentRenewable > 100) currentRenewable = 100;
        currentFossil = 100 - currentRenewable;
        if (currentFossil < 0) currentFossil = 0;
      }
      setTransitionData(transition);

      // Final energy mix comparison
      const comparison = [
        { source: 'Fossil Fuels', share: finalFossilFuelShare, color: '#ef4444' },
        { source: 'Renewables', share: finalRenewableShare, color: '#10b981' }
      ];
      setComparisonData(comparison);

      // Environmental and economic impact
      const impact = [
        { metric: 'Carbon Reduction', value: carbonReduction, color: '#3b82f6' },
        { metric: 'Cost Savings', value: costSavings, color: '#f59e0b' },
        { metric: 'Energy Security', value: energySecurity, color: '#10b981' }
      ];
      setImpactData(impact);

      setIsChartLoading(false);
    }, 0);
  };

  const resetCalculator = () => {
    setInitialFossilFuelShare(80);
    setRenewableEnergyGrowthRate(5);
    setYearsToSimulate(30);
    setIsCalculated(false);
    setResults(null);
    setError('');
    setTransitionData([]);
    setComparisonData([]);
    setImpactData([]);
    setIsChartLoading(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Energy Transition Inputs</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Initial Fossil Fuel Share (%)</span></label>
              <input type="number" value={initialFossilFuelShare} onChange={(e) => setInitialFossilFuelShare(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 80" min="0" max="100" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Renewable Energy Growth Rate (% per year)</span></label>
              <input type="number" value={renewableEnergyGrowthRate} onChange={(e) => setRenewableEnergyGrowthRate(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 5" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Years to Simulate</span></label>
              <input type="number" value={yearsToSimulate} onChange={(e) => setYearsToSimulate(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 30" />
            </div>
            
            <div className="flex gap-2">
              <button onClick={calculateTransition} className="btn btn-primary flex-1">
                Calculate Transition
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
                  <h3 className="card-title text-lg">Transition Results</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="stat">
                      <div className="stat-title">Final Fossil Share</div>
                      <div className="stat-value text-error">{results.finalFossilFuelShare}%</div>
                    </div>
                    <div className="stat">
                      <div className="stat-title">Final Renewable Share</div>
                      <div className="stat-value text-success">{results.finalRenewableShare}%</div>
                    </div>
                    <div className="stat">
                      <div className="stat-title">Carbon Reduction</div>
                      <div className="stat-value text-primary">{results.carbonReduction} CO₂</div>
                    </div>
                    <div className="stat">
                      <div className="stat-title">Energy Security</div>
                      <div className="stat-value text-warning">{results.energySecurity}%</div>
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
                    <strong>Energy Transition</strong> models the shift from fossil fuels to renewable energy sources over time.
                  </p>
                  <p className="mb-2">
                    <strong>Growth Model:</strong> Renewable share increases annually by the specified growth rate.
                  </p>
                  <p className="mb-2">
                    <strong>Energy Security:</strong> Higher renewable energy share typically increases energy independence.
                  </p>
                  <p>
                    <strong>Applications:</strong> Energy policy planning, climate action strategies, renewable energy deployment analysis.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="card bg-base-100 flex-1">
          <div className="card-body">
            <h3 className="card-title">Energy Transition Analysis</h3>
            
            {isChartLoading && (
              <div className="flex items-center justify-center h-64">
                <span className="loading loading-spinner loading-lg"></span>
                <span className="ml-2">Generating charts...</span>
              </div>
            )}

            {!isChartLoading && isCalculated && (
              <div className="space-y-6">
                {/* Transition Timeline Chart */}
                <div>
                  <h4 className="text-lg font-semibold mb-4">Energy Transition Timeline</h4>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={transitionData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="year" label={{ value: 'Years', position: 'insideBottom', offset: -10 }} />
                      <YAxis label={{ value: 'Energy Share (%)', angle: -90, position: 'insideLeft' }} />
                      <Tooltip formatter={(value) => [`${value}%`, 'Share']} />
                      <Legend />
                      <Line type="monotone" dataKey="fossilFuel" stroke="#ef4444" strokeWidth={2} name="Fossil Fuels" />
                      <Line type="monotone" dataKey="renewable" stroke="#10b981" strokeWidth={2} name="Renewables" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                {/* Final Energy Mix Chart */}
                <div>
                  <h4 className="text-lg font-semibold mb-4">Final Energy Mix</h4>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={comparisonData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="source" />
                      <YAxis label={{ value: 'Energy Share (%)', angle: -90, position: 'insideLeft' }} />
                      <Tooltip formatter={(value) => [`${value}%`, 'Share']} />
                      <Legend />
                      <Bar dataKey="share" fill="#8884d8">
                        {comparisonData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Impact Analysis Chart */}
                <div>
                  <h4 className="text-lg font-semibold mb-4">Environmental and Economic Impact</h4>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={impactData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="metric" />
                      <YAxis label={{ value: 'Impact Score', angle: -90, position: 'insideLeft' }} />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="value" fill="#8884d8">
                        {impactData.map((entry, index) => (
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
                  <p>Enter transition parameters, then click Calculate to see energy transition analysis</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}