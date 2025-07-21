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

interface EnergyReturnResults {
  eroi: number;
  netEnergy: number;
  energyInvested: number;
  energyProduced: number;
  paybackPeriod: number;
  sustainabilityIndex: number;
  carbonIntensity: number;
}

interface EroiDataPoint {
  energyInvested: number;
  eroi: number;
}

interface EnergyBreakdownItem {
  component: string;
  value: number;
  color: string;
}

interface ComparisonItem {
  source: string;
  eroi: number;
  color: string;
}

const EnergyReturnCalculator: React.FC = () => {
  const [energyProduced, setEnergyProduced] = useState<number>(1000);
  const [energyInvested, setEnergyInvested] = useState<number>(100);
  const [lifespan, setLifespan] = useState<number>(25);
  const [annualOutput, setAnnualOutput] = useState<number>(40);
  const [isCalculated, setIsCalculated] = useState<boolean>(false);
  const [results, setResults] = useState<EnergyReturnResults | null>(null);
  const [error, setError] = useState<string>('');
  const [isChartLoading, setIsChartLoading] = useState<boolean>(false);
  const [eroiData, setEroiData] = useState<EroiDataPoint[]>([]);
  const [energyBreakdown, setEnergyBreakdown] = useState<EnergyBreakdownItem[]>([]);
  const [comparisonData, setComparisonData] = useState<ComparisonItem[]>([]);
  const [showAdvanced, setShowAdvanced] = useState<boolean>(false);

  const calculateEnergyReturn = async () => {
    if (energyProduced <= 0 || energyInvested <= 0 || lifespan <= 0 || annualOutput <= 0) {
      setError('All values must be positive numbers.');
      setIsCalculated(false);
      setEroiData([]);
      setEnergyBreakdown([]);
      setComparisonData([]);
      setIsChartLoading(false);
      return;
    }
    setError('');

    // Calculate energy return metrics
    const eroi = energyProduced / energyInvested;
    const netEnergy = energyProduced - energyInvested;
    const paybackPeriod = energyInvested / annualOutput;
    const sustainabilityIndex = eroi > 1 ? Math.min(100, eroi * 10) : 0; // Higher EROI = better sustainability
    const carbonIntensity = energyInvested * 0.5; // CO2 equivalent per unit invested

    const calculatedResults: EnergyReturnResults = {
      eroi: parseFloat(eroi.toFixed(2)),
      netEnergy: parseFloat(netEnergy.toFixed(2)),
      energyInvested: parseFloat(energyInvested.toFixed(2)),
      energyProduced: parseFloat(energyProduced.toFixed(2)),
      paybackPeriod: parseFloat(paybackPeriod.toFixed(2)),
      sustainabilityIndex: parseFloat(sustainabilityIndex.toFixed(2)),
      carbonIntensity: parseFloat(carbonIntensity.toFixed(2))
    };

    setResults(calculatedResults);
    setIsCalculated(true);
    setIsChartLoading(true);
    setEroiData([]);
    setEnergyBreakdown([]);
    setComparisonData([]);

    // Generate chart data asynchronously
    setTimeout(() => {
      // EROI vs Energy Invested
      const eroiSimulation: EroiDataPoint[] = [];
      for (let i = 10; i <= 500; i += 50) {
        const simulatedEroi = energyProduced / i;
        eroiSimulation.push({ 
          energyInvested: i, 
          eroi: parseFloat(simulatedEroi.toFixed(2)) 
        });
      }
      setEroiData(eroiSimulation);

      // Energy breakdown
      const breakdown: EnergyBreakdownItem[] = [
        { component: 'Energy Produced', value: energyProduced, color: '#10b981' },
        { component: 'Energy Invested', value: energyInvested, color: '#ef4444' }
      ];
      setEnergyBreakdown(breakdown);

      // Energy source comparison
      const comparison: ComparisonItem[] = [
        { source: 'Current System', eroi: eroi, color: '#3b82f6' },
        { source: 'Solar PV', eroi: 8.5, color: '#f59e0b' },
        { source: 'Wind Power', eroi: 18.0, color: '#10b981' },
        { source: 'Nuclear', eroi: 75.0, color: '#8b5cf6' },
        { source: 'Coal', eroi: 25.0, color: '#6b7280' }
      ];
      setComparisonData(comparison);

      setIsChartLoading(false);
    }, 0);
  };

  const resetCalculator = () => {
    setEnergyProduced(1000);
    setEnergyInvested(100);
    setLifespan(25);
    setAnnualOutput(40);
    setIsCalculated(false);
    setResults(null);
    setError('');
    setEroiData([]);
    setEnergyBreakdown([]);
    setComparisonData([]);
    setIsChartLoading(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Energy Return Calculator</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Energy Produced (kWh)</span></label>
              <input type="number" value={energyProduced} onChange={(e) => setEnergyProduced(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1000" />
              <label className="label">
                <span className="label-text-alt">Total energy output over the system's lifetime</span>
              </label>
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Energy Invested (kWh)</span></label>
              <input type="number" value={energyInvested} onChange={(e) => setEnergyInvested(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 100" />
              <label className="label">
                <span className="label-text-alt">Total energy required to build, operate, and maintain the system</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">System Lifespan (years)</span></label>
              <input type="number" value={lifespan} onChange={(e) => setLifespan(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 25" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Annual Energy Output (kWh/year)</span></label>
              <input type="number" value={annualOutput} onChange={(e) => setAnnualOutput(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 40" />
            </div>
            
            <div className="flex gap-2">
              <button onClick={calculateEnergyReturn} className="btn btn-primary flex-1">
                Calculate EROI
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
                  <h3 className="card-title text-lg">EROI Results</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="stat">
                      <div className="stat-title">Energy Return (EROI)</div>
                      <div className="stat-value text-primary">{results.eroi}</div>
                    </div>
                    <div className="stat">
                      <div className="stat-title">Net Energy</div>
                      <div className="stat-value text-success">{results.netEnergy} kWh</div>
                    </div>
                    <div className="stat">
                      <div className="stat-title">Payback Period</div>
                      <div className="stat-value text-warning">{results.paybackPeriod} years</div>
                    </div>
                    <div className="stat">
                      <div className="stat-title">Sustainability Index</div>
                      <div className="stat-value text-info">{results.sustainabilityIndex}%</div>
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
                    <strong>Energy Return on Investment (EROI)</strong> measures the ratio of energy produced to energy invested in an energy system.
                  </p>
                  <p className="mb-2">
                    <strong>EROI Formula:</strong> Energy Produced ÷ Energy Invested
                  </p>
                  <p className="mb-2">
                    <strong>Net Energy:</strong> Energy Produced - Energy Invested
                  </p>
                  <p>
                    <strong>Applications:</strong> Energy system analysis, renewable energy assessment, sustainability evaluation, energy policy planning.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="card bg-base-100 flex-1">
          <div className="card-body">
            <h3 className="card-title">Energy Return Analysis</h3>
            
            {isChartLoading && (
              <div className="flex items-center justify-center h-64">
                <span className="loading loading-spinner loading-lg"></span>
                <span className="ml-2">Generating charts...</span>
              </div>
            )}

            {!isChartLoading && isCalculated && (
              <div className="space-y-6">
                {/* EROI vs Energy Invested Chart */}
                <div>
                  <h4 className="text-lg font-semibold mb-4">EROI vs Energy Invested</h4>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={eroiData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="energyInvested" label={{ value: 'Energy Invested (kWh)', position: 'insideBottom', offset: -10 }} />
                      <YAxis label={{ value: 'EROI Ratio', angle: -90, position: 'insideLeft' }} />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="eroi" stroke="#3b82f6" strokeWidth={2} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                {/* Energy Breakdown Chart */}
                <div>
                  <h4 className="text-lg font-semibold mb-4">Energy Breakdown</h4>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={energyBreakdown}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="component" />
                      <YAxis label={{ value: 'Energy (kWh)', angle: -90, position: 'insideLeft' }} />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="value" fill="#8884d8">
                        {energyBreakdown.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Energy Source Comparison Chart */}
                <div>
                  <h4 className="text-lg font-semibold mb-4">Energy Source EROI Comparison</h4>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={comparisonData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="source" />
                      <YAxis label={{ value: 'EROI Ratio', angle: -90, position: 'insideLeft' }} />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="eroi" fill="#8884d8">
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
                  <p>Enter energy production and investment values, then click Calculate to see EROI analysis</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default EnergyReturnCalculator;