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
  PieChart,
  Pie,
  Cell
} from 'recharts';

interface WasteData {
  prevention: number;
  reuse: number;
  recycling: number;
  recovery: number;
  disposal: number;
}

interface CalculationResult {
  totalWaste: number;
  wasteReduction: number;
  costSavings: number;
  environmentalImpact: number;
  hierarchyScore: number;
  wasteDistribution: Array<{name: string, value: number, color: string}>;
  costTrend: Array<{month: string, cost: number}>;
  impactData: Array<{category: string, impact: number}>;
}

export default function WasteHierarchyCalculator() {
  // --- State Management ---
  // Inputs
  const [wasteData, setWasteData] = useState<WasteData>({
    prevention: 15.5,
    reuse: 8.2,
    recycling: 25.8,
    recovery: 12.3,
    disposal: 18.7
  });
  
  // Outputs
  const [results, setResults] = useState<CalculationResult | null>(null);
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'distribution' | 'cost' | 'impact'>('distribution');
  const [showAbout, setShowAbout] = useState(true);
  const [chartData, setChartData] = useState<Array<{name: string, value: number, color: string}>>([]);
  const [costTrendData, setCostTrendData] = useState<Array<{month: string, cost: number}>>([]);
  const [impactData, setImpactData] = useState<Array<{category: string, impact: number}>>([]);

  const handleInputChange = (field: keyof WasteData, value: string) => {
    const numValue = parseFloat(value) || 0;
    setWasteData(prev => ({
      ...prev,
      [field]: numValue
    }));
  };

  const calculateWasteHierarchy = async () => {
    setError('');
    setIsCalculated(false);
    setResults(null);
    setChartData([]);
    setCostTrendData([]);
    setImpactData([]);

    const totalWaste = Object.values(wasteData).reduce((sum, val) => sum + val, 0);
    
    if (totalWaste === 0) {
      setError('Please enter waste amounts for at least one hierarchy level.');
      return;
    }

    // Calculate waste reduction (prevention + reuse + recycling)
    const wasteReduction = wasteData.prevention + wasteData.reuse + wasteData.recycling;
    
    // Calculate cost savings (prevention saves most, disposal costs most)
    const costSavings = (wasteData.prevention * 100) + (wasteData.reuse * 50) + (wasteData.recycling * 30) - (wasteData.disposal * 20);
    
    // Calculate environmental impact score
    const environmentalImpact = (wasteData.prevention * 100) + (wasteData.reuse * 80) + (wasteData.recycling * 60) + (wasteData.recovery * 40) - (wasteData.disposal * 100);
    
    // Calculate hierarchy score (0-100)
    const hierarchyScore = Math.min(100, Math.max(0, 
      ((wasteData.prevention * 5 + wasteData.reuse * 4 + wasteData.recycling * 3 + wasteData.recovery * 2 - wasteData.disposal * 1) / totalWaste) * 20
    ));

    // Prepare chart data
    const wasteDistribution = [
      { name: 'Prevention', value: wasteData.prevention, color: '#10B981' },
      { name: 'Reuse', value: wasteData.reuse, color: '#3B82F6' },
      { name: 'Recycling', value: wasteData.recycling, color: '#F59E0B' },
      { name: 'Recovery', value: wasteData.recovery, color: '#EF4444' },
      { name: 'Disposal', value: wasteData.disposal, color: '#6B7280' }
    ].filter(item => item.value > 0);

    const costTrend = [
      { month: 'Jan', cost: costSavings * 0.8 },
      { month: 'Feb', cost: costSavings * 0.85 },
      { month: 'Mar', cost: costSavings * 0.9 },
      { month: 'Apr', cost: costSavings * 0.95 },
      { month: 'May', cost: costSavings },
      { month: 'Jun', cost: costSavings * 1.05 }
    ];

    const impactChartData = [
      { category: 'Prevention', impact: wasteData.prevention * 100 },
      { category: 'Reuse', impact: wasteData.reuse * 80 },
      { category: 'Recycling', impact: wasteData.recycling * 60 },
      { category: 'Recovery', impact: wasteData.recovery * 40 },
      { category: 'Disposal', impact: -wasteData.disposal * 100 }
    ];

    const calculationResult = {
      totalWaste,
      wasteReduction,
      costSavings,
      environmentalImpact,
      hierarchyScore,
      wasteDistribution,
      costTrend,
      impactData: impactChartData
    };

    setResults(calculationResult);
    setIsCalculated(true);
    setChartData(wasteDistribution);
    setCostTrendData(costTrend);
    setImpactData(impactChartData);
  };

  const clearAll = () => {
    setWasteData({
      prevention: 15.5,
      reuse: 8.2,
      recycling: 25.8,
      recovery: 12.3,
      disposal: 18.7
    });
    setResults(null);
    setIsCalculated(false);
    setError('');
    setChartData([]);
    setCostTrendData([]);
    setImpactData([]);
  };

  const getStatusColor = (score: number) => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-primary';
    if (score >= 40) return 'text-warning';
    return 'text-error';
  };

  const getStatusText = (score: number) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Fair';
    return 'Poor';
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Waste Hierarchy Parameters</h2>
            
            {/* Prevention */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Prevention (tons)</span>
                <span className="label-text-alt text-success">Most Preferred</span>
              </label>
              <input
                type="number"
                placeholder="0"
                className="input input-bordered input-success w-full"
                value={wasteData.prevention}
                onChange={(e) => handleInputChange('prevention', e.target.value)}
                min="0"
                step="0.1"
              />
              <label className="label">
                <span className="label-text-alt">Waste avoided through design and planning</span>
              </label>
            </div>

            {/* Reuse */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Reuse (tons)</span>
                <span className="label-text-alt text-info">Second Best</span>
              </label>
              <input
                type="number"
                placeholder="0"
                className="input input-bordered input-info w-full"
                value={wasteData.reuse}
                onChange={(e) => handleInputChange('reuse', e.target.value)}
                min="0"
                step="0.1"
              />
              <label className="label">
                <span className="label-text-alt">Materials reused without processing</span>
              </label>
            </div>

            {/* Recycling */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Recycling (tons)</span>
                <span className="label-text-alt text-warning">Third Option</span>
              </label>
              <input
                type="number"
                placeholder="0"
                className="input input-bordered input-warning w-full"
                value={wasteData.recycling}
                onChange={(e) => handleInputChange('recycling', e.target.value)}
                min="0"
                step="0.1"
              />
              <label className="label">
                <span className="label-text-alt">Materials processed into new products</span>
              </label>
            </div>

            {/* Recovery */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Recovery (tons)</span>
                <span className="label-text-alt text-error">Fourth Option</span>
              </label>
              <input
                type="number"
                placeholder="0"
                className="input input-bordered input-error w-full"
                value={wasteData.recovery}
                onChange={(e) => handleInputChange('recovery', e.target.value)}
                min="0"
                step="0.1"
              />
              <label className="label">
                <span className="label-text-alt">Energy recovery from waste</span>
              </label>
            </div>

            {/* Disposal */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Disposal (tons)</span>
                <span className="label-text-alt text-neutral">Least Preferred</span>
              </label>
              <input
                type="number"
                placeholder="0"
                className="input input-bordered input-neutral w-full"
                value={wasteData.disposal}
                onChange={(e) => handleInputChange('disposal', e.target.value)}
                min="0"
                step="0.1"
              />
              <label className="label">
                <span className="label-text-alt">Landfill or incineration without recovery</span>
              </label>
            </div>
            
            {/* Action Buttons */}
            <div className="flex justify-end">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Clear All
                </button>
            </div>

            {/* About Section */}
            <div className="py-2">
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start px-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    About this tool
                </button>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>The Waste Hierarchy is a framework that prioritizes waste management strategies from most to least environmentally preferred. It helps organizations optimize their waste management practices for maximum environmental and economic benefits.</p>
                        <p>This calculator evaluates your waste management performance across all hierarchy levels and provides insights into cost savings, environmental impact, and improvement opportunities.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Hierarchy Score = Σ (Level Weight × Amount) / Total Waste × 20</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Charts */}
        <div className="flex-1 space-y-4 lg:pl-4">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateWasteHierarchy} className="btn btn-primary w-full btn-lg">
                 Calculate Waste Hierarchy
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter waste amounts to calculate hierarchy performance</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && results && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Waste Hierarchy Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Waste:</span>
                    <span className="font-bold text-primary">{results.totalWaste.toFixed(1)} tons</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Waste Reduction:</span>
                    <span className="font-bold text-success">{results.wasteReduction.toFixed(1)} tons</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Cost Savings:</span>
                    <span className="font-bold text-info">${results.costSavings.toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Hierarchy Score:</span>
                    <span className={`font-bold ${getStatusColor(results.hierarchyScore)}`}>
                      {results.hierarchyScore.toFixed(1)} ({getStatusText(results.hierarchyScore)})
                    </span>
                  </div>
                  <div className="divider my-0"></div>
                  <h4 className="text-base font-semibold mt-4">Waste Distribution:</h4>
                  <div className="overflow-x-auto">
                    <table className="table w-full table-zebra">
                      <thead>
                        <tr>
                          <th>Level</th>
                          <th>Amount (tons)</th>
                          <th>Percentage</th>
                        </tr>
                      </thead>
                      <tbody>
                        {results.wasteDistribution.map((item, index) => (
                          <tr key={index}>
                            <td>{item.name}</td>
                            <td>{item.value.toFixed(1)}</td>
                            <td>{((item.value / results.totalWaste) * 100).toFixed(1)}%</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {isCalculated && results && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                 <div className="tabs tabs-boxed">
                    <a className={`tab ${activeChart === 'distribution' ? 'tab-active' : ''}`} onClick={() => setActiveChart('distribution')}>Waste Distribution</a>
                    <a className={`tab ${activeChart === 'cost' ? 'tab-active' : ''}`} onClick={() => setActiveChart('cost')}>Cost Trend</a>
                    <a className={`tab ${activeChart === 'impact' ? 'tab-active' : ''}`} onClick={() => setActiveChart('impact')}>Environmental Impact</a>
                  </div>
                
                <div className="h-72 mt-4">
                  {activeChart === 'distribution' && chartData.length > 0 && (
                     <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={chartData}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                          >
                            {chartData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip formatter={(value) => [`${value} tons`, 'Amount']} />
                        </PieChart>
                     </ResponsiveContainer>
                  )}

                  {activeChart === 'cost' && costTrendData.length > 0 && (
                     <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={costTrendData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="month" />
                          <YAxis />
                          <Tooltip formatter={(value) => [`$${value}`, 'Cost Savings']} />
                          <Legend />
                          <Line 
                            type="monotone" 
                            dataKey="cost" 
                            stroke="#3B82F6" 
                            strokeWidth={2}
                            name="Cost Savings"
                          />
                        </LineChart>
                     </ResponsiveContainer>
                  )}

                  {activeChart === 'impact' && impactData.length > 0 && (
                     <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={impactData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="category" />
                          <YAxis />
                          <Tooltip formatter={(value) => [value, 'Impact Score']} />
                          <Legend />
                          <Bar 
                            dataKey="impact" 
                            fill="#10B981"
                            name="Environmental Impact"
                          />
                        </BarChart>
                     </ResponsiveContainer>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Recommendations */}
          {isCalculated && results && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Recommendations</h3>
                <div className="space-y-3">
                  {results.hierarchyScore < 50 && (
                    <div className="alert alert-warning">
                      <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                      </svg>
                      <span>Focus on waste prevention and reuse strategies to improve your hierarchy score.</span>
                    </div>
                  )}
                  
                  {results.costSavings < 0 && (
                    <div className="alert alert-error">
                      <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>Current waste management is costing money. Implement prevention and recycling programs.</span>
                    </div>
                  )}
                  
                  {results.hierarchyScore >= 80 && (
                    <div className="alert alert-success">
                      <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>Excellent waste hierarchy implementation! Consider sharing best practices with others.</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}