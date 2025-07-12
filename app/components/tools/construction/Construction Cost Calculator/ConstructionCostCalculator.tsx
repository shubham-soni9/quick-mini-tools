"use client";

import { useState, useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const ConstructionCostCalculator = () => {
  // --- State Management ---
  const [projectArea, setProjectArea] = useState<number>(2000); // in square feet
  const [costPerSqFt, setCostPerSqFt] = useState<number>(150); // in $/sq ft
  const [permitCost, setPermitCost] = useState<number>(5000);
  const [designCost, setDesignCost] = useState<number>(7500);
  const [landscapingCost, setLandscapingCost] = useState<number>(3000);
  const [contingencyPercentage, setContingencyPercentage] = useState<number>(10); // Default 10% contingency

  // Outputs
  const [baseConstructionCost, setBaseConstructionCost] = useState<string | null>(null);
  const [totalAdditionalCosts, setTotalAdditionalCosts] = useState<string | null>(null);
  const [totalContingency, setTotalContingency] = useState<string | null>(null);
  const [grandTotalCost, setGrandTotalCost] = useState<string | null>(null);
  const [error, setError] = useState('');

  // UI State
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateCosts = () => {
    setError('');
    setIsCalculated(false);

    // Input validation
    if (projectArea <= 0 || costPerSqFt <= 0 || permitCost < 0 || designCost < 0 || landscapingCost < 0 || contingencyPercentage < 0 || contingencyPercentage > 100) {
      setError('Please enter positive values for area and cost per sq ft, and non-negative values for other costs and a contingency percentage between 0 and 100.');
      return;
    }

    const baseCost = projectArea * costPerSqFt;
    const additionalCosts = permitCost + designCost + landscapingCost;
    const subtotal = baseCost + additionalCosts;
    const contingency = subtotal * (contingencyPercentage / 100);
    const totalCost = subtotal + contingency;

    setBaseConstructionCost(baseCost.toFixed(2));
    setTotalAdditionalCosts(additionalCosts.toFixed(2));
    setTotalContingency(contingency.toFixed(2));
    setGrandTotalCost(totalCost.toFixed(2));
    setIsCalculated(true);
  };

  // --- Data for Charts (Memoized) ---
  const chartData = useMemo(() => {
    if (!isCalculated || !baseConstructionCost || !totalAdditionalCosts || !totalContingency) return [];
    return [
      { name: 'Base Construction', value: Number(baseConstructionCost), color: 'hsl(var(--p))' },
      { name: 'Additional Costs', value: Number(totalAdditionalCosts), color: 'hsl(var(--s))' },
      { name: 'Contingency', value: Number(totalContingency), color: 'hsl(var(--a))' },
    ];
  }, [isCalculated, baseConstructionCost, totalAdditionalCosts, totalContingency]);

  const COLORS = [
    'hsl(var(--p))', // Primary
    'hsl(var(--s))', // Secondary
    'hsl(var(--a))', // Accent
    '#FFBB28', // Custom color 1
    '#FF8042', // Custom color 2
  ];

  // --- UI Helper Functions ---
  const clearAll = () => {
    setProjectArea(2000);
    setCostPerSqFt(150);
    setPermitCost(5000);
    setDesignCost(7500);
    setLandscapingCost(3000);
    setContingencyPercentage(10);
    setBaseConstructionCost(null);
    setTotalAdditionalCosts(null);
    setTotalContingency(null);
    setGrandTotalCost(null);
    setIsCalculated(false);
    setError('');
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row">

        {/* Left Side: Input & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Project Details</h2>
            
            {/* Project Area */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Project Area (Square Feet)</span>
              </label>
              <input 
                type="number" 
                value={projectArea} 
                onChange={(e) => setProjectArea(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 2000" 
                min="0"
              />
            </div>

            {/* Cost Per Square Foot */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Base Construction Cost per Sq Ft ($)</span>
                <span className="label-text-alt text-base-content/60">Excludes permits, design, etc.</span>
              </label>
              <input 
                type="number" 
                value={costPerSqFt} 
                onChange={(e) => setCostPerSqFt(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 150" 
                min="0"
                step="0.01"
              />
            </div>

            <h3 className="card-title mt-6">Additional Costs</h3>
            {/* Permit Cost */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Permit & Fees Cost ($)</span>
              </label>
              <input 
                type="number" 
                value={permitCost} 
                onChange={(e) => setPermitCost(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 5000" 
                min="0"
                step="0.01"
              />
            </div>

            {/* Design Cost */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Architectural & Design Cost ($)</span>
              </label>
              <input 
                type="number" 
                value={designCost} 
                onChange={(e) => setDesignCost(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 7500" 
                min="0"
                step="0.01"
              />
            </div>

            {/* Landscaping Cost */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Landscaping & Site Work Cost ($)</span>
              </label>
              <input 
                type="number" 
                value={landscapingCost} 
                onChange={(e) => setLandscapingCost(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 3000" 
                min="0"
                step="0.01"
              />
            </div>

            {/* Contingency Percentage */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Contingency Percentage (%)</span>
                <span className="label-text-alt text-base-content/60">Recommended 10-20%</span>
              </label>
              <input 
                type="number" 
                value={contingencyPercentage} 
                onChange={(e) => setContingencyPercentage(Number(e.target.value))} 
                className="input input-bordered w-full" 
                placeholder="e.g., 10" 
                min="0"
                max="100"
              />
            </div>
            
            {/* Action Buttons */}
            <div className="flex justify-end">
              <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                Clear All
              </button>
            </div>

            {/* About Section */}
            <div className="py-2">
              <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start px-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
                About this tool
              </button>
              {showAbout && (
                <div className="text-sm text-base-content/70 p-2 space-y-2">
                  <p>This calculator estimates the total construction cost for a project based on area, base cost per square foot, additional fixed costs, and a contingency percentage.</p>
                  <ul className="list-disc list-inside">
                    <li><strong>Base Construction Cost:</strong> Project Area × Cost per Sq Ft.</li>
                    <li><strong>Total Additional Costs:</strong> Sum of Permit, Design, and Landscaping costs.</li>
                    <li><strong>Contingency:</strong> A percentage of the subtotal (Base + Additional) to cover unforeseen expenses.</li>
                    <li><strong>Grand Total Cost:</strong> Base Construction Cost + Total Additional Costs + Total Contingency.</li>
                  </ul>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Subtotal = (Project Area × Cost per Sq Ft) + Permit Cost + Design Cost + Landscaping Cost</p>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Contingency = Subtotal × (Contingency Percentage / 100)</p>
                  <p className="font-mono text-xs bg-base-200 p-2 rounded-md">Grand Total Cost = Subtotal + Contingency</p>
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
              <button onClick={calculateCosts} className="btn btn-primary w-full btn-lg">
                Calculate Total Construction Cost
              </button>
              {error && <p className="text-sm text-error text-center mt-2">Error: {error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter project details to estimate total construction cost</p>}
            </div>
          </div>

          {/* Results Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Estimated Project Costs</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Base Construction Cost:</span>
                    <span className="font-bold text-primary">${baseConstructionCost}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Additional Costs:</span>
                    <span className="font-bold text-accent">${totalAdditionalCosts}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Contingency:</span>
                    <span className="font-bold text-info">${totalContingency}</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Grand Total Estimated Cost:</span>
                    <span className="font-bold text-warning text-xl">${grandTotalCost}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Cost Breakdown Visualization</h3>
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value: number) => `$${value.toLocaleString()}`} />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ConstructionCostCalculator;