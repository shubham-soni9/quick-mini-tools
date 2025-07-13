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

interface MaterialItem {
  id: number;
  name: string;
  quantity: number;
  unitCost: number;
  wastePercentage: number;
}

export default function MaterialCostCalculator() {
  const [materialItems, setMaterialItems] = useState<MaterialItem[]>([
    { id: 1, name: 'Material 1', quantity: 10, unitCost: 5, wastePercentage: 5 },
  ]);
  const [shippingCost, setShippingCost] = useState<number>(50);
  const [taxRate, setTaxRate] = useState<number>(8); // percentage

  const [results, setResults] = useState({
    subtotalMaterialCost: 0,
    totalWasteCost: 0,
    taxAmount: 0,
    grandTotal: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const addMaterialItem = () => {
    setMaterialItems([
      ...materialItems,
      { id: materialItems.length + 1, name: `Material ${materialItems.length + 1}`, quantity: 1, unitCost: 1, wastePercentage: 0 },
    ]);
  };

  const removeMaterialItem = (id: number) => {
    setMaterialItems(materialItems.filter((item) => item.id !== id));
  };

  const handleItemChange = (id: number, field: keyof MaterialItem, value: any) => {
    setMaterialItems(
      materialItems.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const calculateMaterialCost = () => {
    if (materialItems.some(item => item.quantity <= 0 || item.unitCost <= 0 || item.wastePercentage < 0) || shippingCost < 0 || taxRate < 0) {
      setError('All quantities and unit costs must be positive. Waste, shipping, and tax can be zero or positive.');
      setIsCalculated(false);
      return;
    }

    setError('');

    let subtotalMaterialCost = 0;
    let totalWasteCost = 0;

    materialItems.forEach((item) => {
      const itemCost = item.quantity * item.unitCost;
      const wasteCost = itemCost * (item.wastePercentage / 100);
      subtotalMaterialCost += itemCost;
      totalWasteCost += wasteCost;
    });

    const totalMaterialPlusWaste = subtotalMaterialCost + totalWasteCost;
    const taxAmount = (totalMaterialPlusWaste + shippingCost) * (taxRate / 100);
    const grandTotal = totalMaterialPlusWaste + shippingCost + taxAmount;
    
    setResults({
      subtotalMaterialCost: parseFloat(subtotalMaterialCost.toFixed(2)),
      totalWasteCost: parseFloat(totalWasteCost.toFixed(2)),
      taxAmount: parseFloat(taxAmount.toFixed(2)),
      grandTotal: parseFloat(grandTotal.toFixed(2)),
    });
    setIsCalculated(true);
  };

  const clearAll = () => {
    setMaterialItems([
      { id: 1, name: 'Material 1', quantity: 10, unitCost: 5, wastePercentage: 5 },
    ]);
    setShippingCost(50);
    setTaxRate(8);
    setResults({
      subtotalMaterialCost: 0,
      totalWasteCost: 0,
      taxAmount: 0,
      grandTotal: 0,
    });
    setIsCalculated(false);
    setError('');
  };

  const costBreakdownData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Materials Subtotal', value: results.subtotalMaterialCost, fill: 'hsl(var(--wa))' },
      { name: 'Waste Cost', value: results.totalWasteCost, fill: 'hsl(var(--su))' },
      { name: 'Shipping Cost', value: shippingCost, fill: 'hsl(var(--in))' },
      { name: 'Tax Amount', value: results.taxAmount, fill: 'hsl(var(--p))' },
    ];
  }, [isCalculated, results.subtotalMaterialCost, results.totalWasteCost, shippingCost, results.taxAmount]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Material Items</h2>
            
            {materialItems.map((item) => (
              <div key={item.id} className="border p-4 rounded-lg space-y-2">
                <div className="form-control">
                  <label className="label"><span className="label-text">Material Name</span></label>
                  <input type="text" value={item.name} onChange={(e) => handleItemChange(item.id, 'name', e.target.value)} className="input input-bordered w-full" />
                </div>
                <div className="form-control">
                  <label className="label"><span className="label-text">Quantity</span></label>
                  <input type="number" value={item.quantity} onChange={(e) => handleItemChange(item.id, 'quantity', Number(e.target.value))} className="input input-bordered w-full" />
                </div>
                <div className="form-control">
                  <label className="label"><span className="label-text">Unit Cost ($)</span></label>
                  <input type="number" value={item.unitCost} onChange={(e) => handleItemChange(item.id, 'unitCost', Number(e.target.value))} className="input input-bordered w-full" />
                </div>
                <div className="form-control">
                  <label className="label"><span className="label-text">Waste Percentage (%)</span></label>
                  <input type="number" value={item.wastePercentage} onChange={(e) => handleItemChange(item.id, 'wastePercentage', Number(e.target.value))} className="input input-bordered w-full" />
                </div>
                <div className="flex justify-end">
                  <button onClick={() => removeMaterialItem(item.id)} className="btn btn-error btn-sm">
                    Remove
                  </button>
                </div>
              </div>
            ))}

            <button onClick={addMaterialItem} className="btn btn-secondary w-full mt-4">
              Add Material Item
            </button>

            <h2 className="card-title mt-4">Additional Costs</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Shipping Cost ($)</span></label>
              <input type="number" value={shippingCost} onChange={(e) => setShippingCost(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 50" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Tax Rate (%)</span></label>
              <input type="number" value={taxRate} onChange={(e) => setTaxRate(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 8" />
              <label className="label"><span className="label-text-alt">e.g., 8 for 8%</span></label>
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
                        <p>This Material Cost Calculator helps you estimate the total cost of materials for a project, including individual item costs, waste, shipping, and taxes. Accurate material cost estimation is crucial for budgeting and pricing projects effectively.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateMaterialCost} className="btn btn-primary w-full btn-lg">
                 Calculate Material Costs
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter material details to calculate costs</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Material Cost Estimates</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Subtotal Material Cost:</span>
                    <span className="font-bold text-primary">${results.subtotalMaterialCost.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Estimated Waste Cost:</span>
                    <span className="font-bold text-accent">${results.totalWasteCost.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Shipping Cost:</span>
                    <span className="font-bold text-info">${shippingCost.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Tax Amount:</span>
                    <span className="font-bold text-success">${results.taxAmount.toFixed(2)}</span>
                  </div>
                  <div className="divider my-0"></div>
                  <div className="flex justify-between items-center text-xl">
                    <span className="text-base-content/70">Grand Total Material Cost:</span>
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
                      <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} />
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