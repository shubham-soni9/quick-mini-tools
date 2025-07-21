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

interface PreventionData {
  packagingReduction: number;
  processOptimization: number;
  inventoryManagement: number;
  supplierCollaboration: number;
  employeeTraining: number;
  designImprovement: number;
}

interface CalculationResult {
  totalPrevention: number;
  costSavings: number;
  environmentalImpact: number;
  preventionScore: number;
  roiPercentage: number;
  preventionBreakdown: Array<{name: string, value: number, color: string}>;
  costTrend: Array<{month: string, savings: number}>;
  impactData: Array<{category: string, impact: number}>;
}

export default function WastePreventionCalculator() {
  // --- State Management ---
  // Inputs
  const [preventionData, setPreventionData] = useState<PreventionData>({
    packagingReduction: 12.5,
    processOptimization: 8.3,
    inventoryManagement: 6.7,
    supplierCollaboration: 4.2,
    employeeTraining: 3.8,
    designImprovement: 7.1
  });
  
  // Outputs
  const [results, setResults] = useState<CalculationResult | null>(null);
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'breakdown' | 'cost' | 'impact'>('breakdown');
  const [showAbout, setShowAbout] = useState(true);
  const [breakdownData, setBreakdownData] = useState<Array<{name: string, value: number, color: string}>>([]);
  const [costTrendData, setCostTrendData] = useState<Array<{month: string, savings: number}>>([]);
  const [impactData, setImpactData] = useState<Array<{category: string, impact: number}>>([]);

  const handleInputChange = (field: keyof PreventionData, value: string) => {
    const numValue = parseFloat(value) || 0;
    setPreventionData(prev => ({
      ...prev,
      [field]: numValue
    }));
  };

  const calculateWastePrevention = async () => {
    setError('');
    setIsCalculated(false);
    setResults(null);
    setBreakdownData([]);
    setCostTrendData([]);
    setImpactData([]);

    const totalPrevention = Object.values(preventionData).reduce((sum, val) => sum + val, 0);
    
    if (totalPrevention === 0) {
      setError('Please enter prevention amounts for at least one category.');
      return;
    }

    // Calculate cost savings (different savings rates for different prevention methods)
    const costSavings = (
      preventionData.packagingReduction * 150 + // High savings potential
      preventionData.processOptimization * 120 + // Good savings
      preventionData.inventoryManagement * 100 + // Moderate savings
      preventionData.supplierCollaboration * 80 + // Lower savings
      preventionData.employeeTraining * 60 + // Training costs but long-term savings
      preventionData.designImprovement * 110 // Good savings
    );
    
    // Calculate environmental impact score (tons of CO2 equivalent avoided)
    const environmentalImpact = (
      preventionData.packagingReduction * 2.5 + // High environmental benefit
      preventionData.processOptimization * 2.0 + // Good environmental benefit
      preventionData.inventoryManagement * 1.5 + // Moderate benefit
      preventionData.supplierCollaboration * 1.8 + // Good benefit
      preventionData.employeeTraining * 1.2 + // Lower but important
      preventionData.designImprovement * 2.2 // Good benefit
    );
    
    // Calculate prevention score (0-100)
    const preventionScore = Math.min(100, Math.max(0, 
      (totalPrevention / 50) * 100 // Assuming 50 tons is excellent prevention
    ));

    // Calculate ROI percentage
    const totalInvestment = totalPrevention * 50; // Estimated investment cost
    const roiPercentage = totalInvestment > 0 ? ((costSavings - totalInvestment) / totalInvestment) * 100 : 0;

    // Prepare chart data
    const preventionBreakdown = [
      { name: 'Packaging Reduction', value: preventionData.packagingReduction, color: '#10B981' },
      { name: 'Process Optimization', value: preventionData.processOptimization, color: '#3B82F6' },
      { name: 'Inventory Management', value: preventionData.inventoryManagement, color: '#F59E0B' },
      { name: 'Supplier Collaboration', value: preventionData.supplierCollaboration, color: '#EF4444' },
      { name: 'Employee Training', value: preventionData.employeeTraining, color: '#8B5CF6' },
      { name: 'Design Improvement', value: preventionData.designImprovement, color: '#06B6D4' }
    ].filter(item => item.value > 0);

    const costTrend = [
      { month: 'Jan', savings: costSavings * 0.7 },
      { month: 'Feb', savings: costSavings * 0.8 },
      { month: 'Mar', savings: costSavings * 0.85 },
      { month: 'Apr', savings: costSavings * 0.9 },
      { month: 'May', savings: costSavings * 0.95 },
      { month: 'Jun', savings: costSavings }
    ];

    const impactChartData = [
      { category: 'Packaging Reduction', impact: preventionData.packagingReduction * 2.5 },
      { category: 'Process Optimization', impact: preventionData.processOptimization * 2.0 },
      { category: 'Inventory Management', impact: preventionData.inventoryManagement * 1.5 },
      { category: 'Supplier Collaboration', impact: preventionData.supplierCollaboration * 1.8 },
      { category: 'Employee Training', impact: preventionData.employeeTraining * 1.2 },
      { category: 'Design Improvement', impact: preventionData.designImprovement * 2.2 }
    ];

    const calculationResult = {
      totalPrevention,
      costSavings,
      environmentalImpact,
      preventionScore,
      roiPercentage,
      preventionBreakdown,
      costTrend,
      impactData: impactChartData
    };

    setResults(calculationResult);
    setIsCalculated(true);
    setBreakdownData(preventionBreakdown);
    setCostTrendData(costTrend);
    setImpactData(impactChartData);
  };

  const clearAll = () => {
    setPreventionData({
      packagingReduction: 12.5,
      processOptimization: 8.3,
      inventoryManagement: 6.7,
      supplierCollaboration: 4.2,
      employeeTraining: 3.8,
      designImprovement: 7.1
    });
    setResults(null);
    setIsCalculated(false);
    setError('');
    setBreakdownData([]);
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
            <h2 className="card-title">Waste Prevention Parameters</h2>
            
            {/* Packaging Reduction */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Packaging Reduction (tons)</span>
                <span className="label-text-alt text-success">High Impact</span>
              </label>
              <input
                type="number"
                placeholder="0"
                className="input input-bordered input-success w-full"
                value={preventionData.packagingReduction}
                onChange={(e) => handleInputChange('packagingReduction', e.target.value)}
                min="0"
                step="0.1"
              />
              <label className="label">
                <span className="label-text-alt">Waste avoided through packaging optimization</span>
              </label>
            </div>

            {/* Process Optimization */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Process Optimization (tons)</span>
                <span className="label-text-alt text-info">High Impact</span>
              </label>
              <input
                type="number"
                placeholder="0"
                className="input input-bordered input-info w-full"
                value={preventionData.processOptimization}
                onChange={(e) => handleInputChange('processOptimization', e.target.value)}
                min="0"
                step="0.1"
              />
              <label className="label">
                <span className="label-text-alt">Waste reduced through process improvements</span>
              </label>
            </div>

            {/* Inventory Management */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Inventory Management (tons)</span>
                <span className="label-text-alt text-warning">Moderate Impact</span>
              </label>
              <input
                type="number"
                placeholder="0"
                className="input input-bordered input-warning w-full"
                value={preventionData.inventoryManagement}
                onChange={(e) => handleInputChange('inventoryManagement', e.target.value)}
                min="0"
                step="0.1"
              />
              <label className="label">
                <span className="label-text-alt">Waste avoided through better inventory control</span>
              </label>
            </div>

            {/* Supplier Collaboration */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Supplier Collaboration (tons)</span>
                <span className="label-text-alt text-error">Good Impact</span>
              </label>
              <input
                type="number"
                placeholder="0"
                className="input input-bordered input-error w-full"
                value={preventionData.supplierCollaboration}
                onChange={(e) => handleInputChange('supplierCollaboration', e.target.value)}
                min="0"
                step="0.1"
              />
              <label className="label">
                <span className="label-text-alt">Waste reduced through supplier partnerships</span>
              </label>
            </div>

            {/* Employee Training */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Employee Training (tons)</span>
                <span className="label-text-alt text-secondary">Long-term Impact</span>
              </label>
              <input
                type="number"
                placeholder="0"
                className="input input-bordered input-secondary w-full"
                value={preventionData.employeeTraining}
                onChange={(e) => handleInputChange('employeeTraining', e.target.value)}
                min="0"
                step="0.1"
              />
              <label className="label">
                <span className="label-text-alt">Waste prevented through staff education</span>
              </label>
            </div>

            {/* Design Improvement */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Design Improvement (tons)</span>
                <span className="label-text-alt text-accent">Good Impact</span>
              </label>
              <input
                type="number"
                placeholder="0"
                className="input input-bordered input-accent w-full"
                value={preventionData.designImprovement}
                onChange={(e) => handleInputChange('designImprovement', e.target.value)}
                min="0"
                step="0.1"
              />
              <label className="label">
                <span className="label-text-alt">Waste avoided through product design changes</span>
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
                        <p>Waste Prevention focuses on avoiding waste generation at the source, which is the most effective and cost-efficient approach to waste management. This calculator evaluates various prevention strategies and their potential impact.</p>
                        <p>Prevention strategies include packaging optimization, process improvements, inventory management, supplier collaboration, employee training, and design enhancements. Each strategy has different cost savings and environmental benefits.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Prevention Score = (Total Prevention / 50) × 100</p>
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
              <button onClick={calculateWastePrevention} className="btn btn-primary w-full btn-lg">
                 Calculate Waste Prevention
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter prevention amounts to calculate potential benefits</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && results && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Waste Prevention Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Prevention:</span>
                    <span className="font-bold text-primary">{results.totalPrevention.toFixed(1)} tons</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Cost Savings:</span>
                    <span className="font-bold text-success">${results.costSavings.toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Environmental Impact:</span>
                    <span className="font-bold text-info">{results.environmentalImpact.toFixed(1)} tons CO₂e</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Prevention Score:</span>
                    <span className={`font-bold ${getStatusColor(results.preventionScore)}`}>
                      {results.preventionScore.toFixed(1)} ({getStatusText(results.preventionScore)})
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">ROI:</span>
                    <span className={`font-bold ${results.roiPercentage >= 0 ? 'text-success' : 'text-error'}`}>
                      {results.roiPercentage.toFixed(1)}%
                    </span>
                  </div>
                  <div className="divider my-0"></div>
                  <h4 className="text-base font-semibold mt-4">Prevention Breakdown:</h4>
                  <div className="overflow-x-auto">
                    <table className="table w-full table-zebra">
                      <thead>
                        <tr>
                          <th>Strategy</th>
                          <th>Amount (tons)</th>
                          <th>Percentage</th>
                        </tr>
                      </thead>
                      <tbody>
                        {results.preventionBreakdown.map((item, index) => (
                          <tr key={index}>
                            <td>{item.name}</td>
                            <td>{item.value.toFixed(1)}</td>
                            <td>{((item.value / results.totalPrevention) * 100).toFixed(1)}%</td>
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
                    <a className={`tab ${activeChart === 'breakdown' ? 'tab-active' : ''}`} onClick={() => setActiveChart('breakdown')}>Prevention Breakdown</a>
                    <a className={`tab ${activeChart === 'cost' ? 'tab-active' : ''}`} onClick={() => setActiveChart('cost')}>Cost Savings Trend</a>
                    <a className={`tab ${activeChart === 'impact' ? 'tab-active' : ''}`} onClick={() => setActiveChart('impact')}>Environmental Impact</a>
                  </div>
                
                <div className="h-72 mt-4">
                  {activeChart === 'breakdown' && breakdownData.length > 0 && (
                     <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={breakdownData}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                          >
                            {breakdownData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip formatter={(value) => [`${value} tons`, 'Prevention Amount']} />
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
                            dataKey="savings" 
                            stroke="#10B981" 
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
                          <Tooltip formatter={(value) => [value, 'CO₂e Avoided']} />
                          <Legend />
                          <Bar 
                            dataKey="impact" 
                            fill="#06B6D4"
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
                  {results.preventionScore < 50 && (
                    <div className="alert alert-warning">
                      <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                      </svg>
                      <span>Focus on packaging reduction and process optimization for maximum prevention impact.</span>
                    </div>
                  )}
                  
                  {results.roiPercentage < 0 && (
                    <div className="alert alert-error">
                      <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>Current prevention investments may not be cost-effective. Review strategy priorities.</span>
                    </div>
                  )}
                  
                  {results.preventionScore >= 80 && (
                    <div className="alert alert-success">
                      <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>Excellent waste prevention program! Consider expanding successful strategies to other areas.</span>
                    </div>
                  )}

                  {results.roiPercentage > 50 && (
                    <div className="alert alert-info">
                      <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>Strong ROI achieved! Consider increasing investment in high-performing prevention strategies.</span>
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