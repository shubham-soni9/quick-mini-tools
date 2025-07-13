"use client";

import { useState, useMemo } from 'react';
import {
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

interface CostItem {
  id: number;
  name: string;
  cost: number;
  type: 'Material' | 'Labor' | 'Overhead' | 'Other';
}

export default function ProjectCostCalculator() {
  const [costItems, setCostItems] = useState<CostItem[]>([
    { id: 1, name: 'Materials', cost: 1000, type: 'Material' },
    { id: 2, name: 'Labor Hours', cost: 500, type: 'Labor' },
  ]);
  const [overheadPercentage, setOverheadPercentage] = useState<number>(15); // percentage
  const [profitPercentage, setProfitPercentage] = useState<number>(20); // percentage

  const [results, setResults] = useState({
    subtotalCost: 0,
    overheadAmount: 0,
    profitAmount: 0,
    grandTotal: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const addCostItem = () => {
    setCostItems([
      ...costItems,
      { id: costItems.length + 1, name: `Item ${costItems.length + 1}`, cost: 0, type: 'Other' },
    ]);
  };

  const removeCostItem = (id: number) => {
    setCostItems(costItems.filter((item) => item.id !== id));
  };

  const handleItemChange = (id: number, field: keyof CostItem, value: any) => {
    setCostItems(
      costItems.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const calculateProjectCost = () => {
    if (costItems.some(item => item.cost < 0) || overheadPercentage < 0 || profitPercentage < 0) {
      setError('All costs and percentages must be non-negative.');
      setIsCalculated(false);
      return;
    }

    setError('');

    let subtotalCost = costItems.reduce((sum, item) => sum + item.cost, 0);
    const overheadAmount = subtotalCost * (overheadPercentage / 100);
    const costBeforeProfit = subtotalCost + overheadAmount;
    const profitAmount = costBeforeProfit * (profitPercentage / 100);
    const grandTotal = costBeforeProfit + profitAmount;
    
    setResults({
      subtotalCost: parseFloat(subtotalCost.toFixed(2)),
      overheadAmount: parseFloat(overheadAmount.toFixed(2)),
      profitAmount: parseFloat(profitAmount.toFixed(2)),
      grandTotal: parseFloat(grandTotal.toFixed(2)),
    });
    setIsCalculated(true);
  };

  const clearAll = () => {
    setCostItems([
      { id: 1, name: 'Materials', cost: 1000, type: 'Material' },
      { id: 2, name: 'Labor Hours', cost: 500, type: 'Labor' },
    ]);
    setOverheadPercentage(15);
    setProfitPercentage(20);
    setResults({
      subtotalCost: 0,
      overheadAmount: 0,
      profitAmount: 0,
      grandTotal: 0,
    });
    setIsCalculated(false);
    setError('');
  };

  const costBreakdownData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Subtotal Cost', value: results.subtotalCost, fill: 'hsl(var(--wa))' },
      { name: 'Overhead', value: results.overheadAmount, fill: 'hsl(var(--su))' },
      { name: 'Profit', value: results.profitAmount, fill: 'hsl(var(--in))' },
    ];
  }, [isCalculated, results.subtotalCost, results.overheadAmount, results.profitAmount]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Project Cost Items</h2>
            
            {costItems.map((item) => (
              <div key={item.id} className="border p-4 rounded-lg space-y-2">
                <div className="form-control">
                  <label className="label"><span className="label-text">Item Name</span></label>
                  <input type="text" value={item.name} onChange={(e) => handleItemChange(item.id, 'name', e.target.value)} className="input input-bordered w-full" />
                </div>
                <div className="form-control">
                  <label className="label"><span className="label-text">Cost ($)</span></label>
                  <input type="number" value={item.cost} onChange={(e) => handleItemChange(item.id, 'cost', Number(e.target.value))} className="input input-bordered w-full" />
                </div>
                <div className="form-control">
                  <label className="label"><span className="label-text">Type</span></label>
                  <select value={item.type} onChange={(e) => handleItemChange(item.id, 'type', e.target.value as CostItem['type'])} className="select select-bordered w-full">
                    <option>Material</option>
                    <option>Labor</option>
                    <option>Overhead</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="flex justify-end">
                  <button onClick={() => removeCostItem(item.id)} className="btn btn-error btn-sm">
                    Remove
                  </button>
                </div>
              </div>
            ))}

            <button onClick={addCostItem} className="btn btn-secondary w-full mt-4">
              Add Cost Item
            </button>

            <h2 className="card-title mt-4">Overheads & Profit</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Overhead Percentage (%)</span></label>
              <input type="number" value={overheadPercentage} onChange={(e) => setOverheadPercentage(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 15" />
              <label className="label"><span className="label-text-alt">e.g., 15 for 15%</span></label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Profit Percentage (%)</span></label>
              <input type="number" value={profitPercentage} onChange={(e) => setProfitPercentage(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 20" />
              <label className="label"><span className="label-text-alt">e.g., 20 for 20%</span></label>
            </div>
            
            <div className="flex justify-end">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Clear All
                </button>
            </div>

            <div className="py-2">
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start px-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    About this tool
                </button>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>This Project Cost Calculator helps you estimate the total cost of a project, including direct costs, overheads, and desired profit margin. Accurate project cost estimation is vital for successful project management and business profitability.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateProjectCost} className="btn btn-primary w-full btn-lg">
                 Calculate Project Cost
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter project details to calculate costs</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Project Cost Estimates</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Subtotal Direct Costs:</span>
                    <span className="font-bold text-primary">${results.subtotalCost.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Overhead Amount ({overheadPercentage}%):</span>
                    <span className="font-bold text-accent">${results.overheadAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Profit Amount ({profitPercentage}%):</span>
                    <span className="font-bold text-info">${results.profitAmount.toFixed(2)}</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center text-xl">
                    <span className="text-base-content/70">Grand Total Project Cost:</span>
                    <span className="font-bold text-error">${results.grandTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title">Cost Breakdown</h3>
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={costBreakdownData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis>
                        <Label value="Cost ($)" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip formatter={(value: number) => `${value.toFixed(2)}`} />
                      <Legend />
                      <Bar dataKey="value" name="Cost">
                        {
                          costBreakdownData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                          ))
                        }
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}