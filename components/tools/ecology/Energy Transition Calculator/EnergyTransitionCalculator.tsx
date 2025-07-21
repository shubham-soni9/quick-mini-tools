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

interface EnergyTransitionResults {
  renewableShare: number;
  fossilFuelShare: number;
  transitionProgress: number;
  carbonReduction: number;
  costSavings: number;
  energySecurity: number;
}

const EnergyTransitionCalculator: React.FC = () => {
  const [renewableCapacity, setRenewableCapacity] = useState<number>(40);
  const [fossilFuelCapacity, setFossilFuelCapacity] = useState<number>(60);
  const [isCalculated, setIsCalculated] = useState<boolean>(false);
  const [results, setResults] = useState<EnergyTransitionResults | null>(null);
  const [error, setError] = useState<string>('');
  const [isChartLoading, setIsChartLoading] = useState<boolean>(false);
  const [showAdvanced, setShowAdvanced] = useState<boolean>(true);
  const [transitionData, setTransitionData] = useState<Array<{year: number, renewable: number, fossil: number}>>([]);
  const [comparisonData, setComparisonData] = useState<Array<{source: string, share: number, color: string}>>([]);
  const [impactData, setImpactData] = useState<Array<{metric: string, value: number, unit: string, color: string}>>([]);

  const calculateTransition = async () => {
    if (renewableCapacity < 0 || renewableCapacity > 100 || fossilFuelCapacity < 0 || fossilFuelCapacity > 100) {
      setError('Renewable and fossil fuel capacities must be between 0 and 100.');
      setIsCalculated(false);
      setTransitionData([]);
      setComparisonData([]);
      setImpactData([]);
      setIsChartLoading(false);
      return;
    }

    // Validate that capacities sum to 100%
    const totalCapacity = renewableCapacity + fossilFuelCapacity;
    if (Math.abs(totalCapacity - 100) > 0.1) {
      setError('Renewable and fossil fuel capacities must sum to 100%.');
      setIsCalculated(false);
      setTransitionData([]);
      setComparisonData([]);
      setImpactData([]);
      setIsChartLoading(false);
      return;
    }

    setError('');

    // Calculate transition metrics
    const transitionProgress = renewableCapacity; // Progress is current renewable share
    const carbonReduction = (renewableCapacity / 100) * 85; // Assume 85% max reduction possible
    const costSavings = (renewableCapacity / 100) * 60; // Assume 60% max cost savings
    const energySecurity = Math.min(100, renewableCapacity * 1.2); // Higher renewable = higher security

    const calculatedResults: EnergyTransitionResults = {
      renewableShare: renewableCapacity,
      fossilFuelShare: fossilFuelCapacity,
      transitionProgress: parseFloat(transitionProgress.toFixed(1)),
      carbonReduction: parseFloat(carbonReduction.toFixed(1)),
      costSavings: parseFloat(costSavings.toFixed(1)),
      energySecurity: parseFloat(energySecurity.toFixed(1)),
    };

    setResults(calculatedResults);
    setIsCalculated(true);
    setIsChartLoading(true);
    setTransitionData([]);
    setComparisonData([]);
    setImpactData([]);

    // Generate chart data asynchronously
    setTimeout(() => {
      // Energy transition timeline (20 years projection)
      const transition = [];
      let currentRenewable = renewableCapacity;
      let currentFossil = fossilFuelCapacity;
      const annualGrowthRate = 0.03; // 3% annual growth in renewables

      for (let year = 0; year <= 20; year++) {
        if (year === 0) {
          transition.push({
            year: year,
            renewable: parseFloat(currentRenewable.toFixed(1)),
            fossil: parseFloat(currentFossil.toFixed(1)),
          });
        } else {
          // Calculate growth with diminishing returns as we approach 100%
          const growthPotential = Math.max(0, 100 - currentRenewable);
          const actualGrowth = Math.min(growthPotential, currentRenewable * annualGrowthRate);
          currentRenewable = Math.min(100, currentRenewable + actualGrowth);
          currentFossil = Math.max(0, 100 - currentRenewable);
          
          transition.push({
            year: year,
            renewable: parseFloat(currentRenewable.toFixed(1)),
            fossil: parseFloat(currentFossil.toFixed(1)),
          });
        }
      }
      setTransitionData(transition);

      // Final energy mix comparison
      const comparison = [
        { source: 'Renewables', share: renewableCapacity, color: '#10b981' },
        { source: 'Fossil Fuels', share: fossilFuelCapacity, color: '#ef4444' }
      ];
      setComparisonData(comparison);

      // Environmental and economic impact
      const impact = [
        { metric: 'Carbon Reduction', value: carbonReduction, unit: '%', color: '#059669' },
        { metric: 'Cost Savings', value: costSavings, unit: '%', color: '#3b82f6' },
        { metric: 'Energy Security', value: energySecurity, unit: '%', color: '#f59e0b' }
      ];
      setImpactData(impact);

      setIsChartLoading(false);
    }, 0);
  };

  const resetCalculator = () => {
    setRenewableCapacity(40);
    setFossilFuelCapacity(60);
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
              <label className="label"><span className="label-text font-medium">Renewable Energy Capacity (%)</span></label>
              <input type="number" value={renewableCapacity} onChange={(e) => setRenewableCapacity(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 40" min="0" max="100" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Fossil Fuel Capacity (%)</span></label>
              <input type="number" value={fossilFuelCapacity} onChange={(e) => setFossilFuelCapacity(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 60" min="0" max="100" />
              <label className="label">
                <span className="label-text-alt">Total must equal 100%</span>
              </label>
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
                      <div className="stat-title">Renewable Share</div>
                      <div className="stat-value text-success">{results.renewableShare}%</div>
                    </div>
                    <div className="stat">
                      <div className="stat-title">Fossil Fuel Share</div>
                      <div className="stat-value text-error">{results.fossilFuelShare}%</div>
                    </div>
                    <div className="stat">
                      <div className="stat-title">Transition Progress</div>
                      <div className="stat-value text-primary">{results.transitionProgress}%</div>
                    </div>
                    <div className="stat">
                      <div className="stat-title">Energy Security</div>
                      <div className="stat-value text-warning">{results.energySecurity}%</div>
                    </div>
                    <div className="stat">
                      <div className="stat-title">Carbon Reduction</div>
                      <div className="stat-value text-success">{results.carbonReduction}%</div>
                    </div>
                    <div className="stat">
                      <div className="stat-title">Cost Savings</div>
                      <div className="stat-value text-info">{results.costSavings}%</div>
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
                    <strong>Growth Model:</strong> Renewable share increases annually by 3% with diminishing returns as we approach 100%.
                  </p>
                  <p className="mb-2">
                    <strong>Energy Security:</strong> Higher renewable energy share typically increases energy independence.
                  </p>
                  <p className="mb-2">
                    <strong>Carbon Reduction:</strong> Based on renewable energy's lower carbon footprint compared to fossil fuels.
                  </p>
                  <p className="mb-2">
                    <strong>Cost Savings:</strong> Long-term savings from reduced fuel costs and maintenance.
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
                  <h4 className="text-lg font-semibold mb-4">Energy Transition Timeline (20 Years)</h4>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={transitionData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="year" label={{ value: 'Years', position: 'insideBottom', offset: -10 }} />
                      <YAxis label={{ value: 'Energy Share (%)', angle: -90, position: 'insideLeft' }} />
                      <Tooltip formatter={(value) => [`${value}%`, 'Share']} />
                      <Legend />
                      <Line type="monotone" dataKey="renewable" stroke="#10b981" strokeWidth={2} name="Renewables" />
                      <Line type="monotone" dataKey="fossil" stroke="#ef4444" strokeWidth={2} name="Fossil Fuels" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                {/* Final Energy Mix Chart */}
                <div>
                  <h4 className="text-lg font-semibold mb-4">Current Energy Mix</h4>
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
                      <YAxis label={{ value: 'Impact Score (%)', angle: -90, position: 'insideLeft' }} />
                      <Tooltip formatter={(value) => [`${value}%`, 'Impact']} />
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

export default EnergyTransitionCalculator;