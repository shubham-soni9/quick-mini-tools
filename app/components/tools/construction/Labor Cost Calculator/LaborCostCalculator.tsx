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

export default function LaborCostCalculator() {
  const [hourlyRate, setHourlyRate] = useState<number>(25); // per hour
  const [hoursWorked, setHoursWorked] = useState<number>(160); // total hours
  const [numWorkers, setNumWorkers] = useState<number>(1); // number of workers
  const [overheadRate, setOverheadRate] = useState<number>(15); // percentage
  const [profitMargin, setProfitMargin] = useState<number>(20); // percentage

  const [results, setResults] = useState({
    rawLaborCost: 0,
    overheadCost: 0,
    totalLaborCost: 0,
    profit: 0,
    grandTotal: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const calculateLaborCost = () => {
    if (hourlyRate <= 0 || hoursWorked <= 0 || numWorkers <= 0 || overheadRate < 0 || profitMargin < 0) {
      setError('All inputs must be positive numbers. Overhead and Profit can be zero.');
      setIsCalculated(false);
      return;
    }

    setError('');

    const rawLaborCost = hourlyRate * hoursWorked * numWorkers;
    const overheadCost = rawLaborCost * (overheadRate / 100);
    const totalLaborCost = rawLaborCost + overheadCost;
    const profit = totalLaborCost * (profitMargin / 100);
    const grandTotal = totalLaborCost + profit;
    
    setResults({
      rawLaborCost: parseFloat(rawLaborCost.toFixed(2)),
      overheadCost: parseFloat(overheadCost.toFixed(2)),
      totalLaborCost: parseFloat(totalLaborCost.toFixed(2)),
      profit: parseFloat(profit.toFixed(2)),
      grandTotal: parseFloat(grandTotal.toFixed(2)),
    });
    setIsCalculated(true);
  };

  const clearAll = () => {
    setHourlyRate(25);
    setHoursWorked(160);
    setNumWorkers(1);
    setOverheadRate(15);
    setProfitMargin(20);
    setResults({
      rawLaborCost: 0,
      overheadCost: 0,
      totalLaborCost: 0,
      profit: 0,
      grandTotal: 0,
    });
    setIsCalculated(false);
    setError('');
  };

  const costBreakdownData = useMemo(() => {
    if (!isCalculated) return [];
    return [
      { name: 'Raw Labor', value: results.rawLaborCost, fill: 'hsl(var(--wa))' },
      { name: 'Overhead', value: results.overheadCost, fill: 'hsl(var(--su))' },
      { name: 'Profit', value: results.profit, fill: 'hsl(var(--p))' },
    ];
  }, [isCalculated, results.rawLaborCost, results.overheadCost, results.profit]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Labor Input Details</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Hourly Rate ($)</span></label>
              <input type="number" value={hourlyRate} onChange={(e) => setHourlyRate(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 25" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Total Hours Worked</span></label>
              <input type="number" value={hoursWorked} onChange={(e) => setHoursWorked(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 160" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Number of Workers</span></label>
              <input type="number" value={numWorkers} onChange={(e) => setNumWorkers(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1" />
            </div>

            <h2 className="card-title mt-4">Additional Costs & Profit</h2>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Overhead Rate (%)</span></label>
              <input type="number" value={overheadRate} onChange={(e) => setOverheadRate(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 15" />
              <label className="label"><span className="label-text-alt">e.g., 15 for 15%</span></label>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Profit Margin (%)</span></label>
              <input type="number" value={profitMargin} onChange={(e) => setProfitMargin(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 20" />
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
                        <p>This Labor Cost Calculator helps you estimate the total labor expenses for a project, including raw wages, overhead, and desired profit margin. Accurate labor cost estimation is crucial for budgeting and pricing projects effectively.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateLaborCost} className="btn btn-primary w-full btn-lg">
                 Calculate Labor Costs
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter labor details to calculate costs</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Labor Cost Estimates</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Raw Labor Cost:</span>
                    <span className="font-bold text-primary">${results.rawLaborCost.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Overhead Cost:</span>
                    <span className="font-bold text-accent">${results.overheadCost.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Labor Cost (incl. Overhead):</span>
                    <span className="font-bold text-info">${results.totalLaborCost.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Profit:</span>
                    <span className="font-bold text-success">${results.profit.toFixed(2)}</span>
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