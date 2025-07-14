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

interface WindowInput {
  id: number;
  width: number;
  height: number;
  uFactor: number;
  shgc: number;
  cost: number;
}

export default function WindowCalculator() {
  const [windows, setWindows] = useState<WindowInput[]>([
    { id: 1, width: 36, height: 48, uFactor: 0.27, shgc: 0.30, cost: 300 },
  ]);

  const [results, setResults] = useState({
    totalArea: 0,
    averageUFactor: 0,
    averageSHGC: 0,
    totalCost: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const addWindow = () => {
    setWindows([
      ...windows,
      { id: windows.length + 1, width: 0, height: 0, uFactor: 0, shgc: 0, cost: 0 },
    ]);
  };

  const removeWindow = (id: number) => {
    setWindows(windows.filter((item) => item.id !== id));
  };

  const handleItemChange = (id: number, field: keyof WindowInput, value: number) => {
    setWindows(
      windows.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const calculateWindows = () => {
    if (windows.some(item => item.width <= 0 || item.height <= 0 || item.uFactor <= 0 || item.shgc < 0 || item.cost < 0)) {
      setError('Width, Height, and U-Factor must be positive. SHGC and Cost can be zero or positive.');
      setIsCalculated(false);
      return;
    }

    setError('');

    let totalArea = 0;
    let weightedUFactorSum = 0;
    let weightedSHGCSum = 0;
    let totalCost = 0;

    windows.forEach((item) => {
      const area = (item.width / 12) * (item.height / 12); // Convert inches to feet for area
      totalArea += area;
      weightedUFactorSum += area * item.uFactor;
      weightedSHGCSum += area * item.shgc;
      totalCost += item.cost;
    });

    const averageUFactor = totalArea > 0 ? weightedUFactorSum / totalArea : 0;
    const averageSHGC = totalArea > 0 ? weightedSHGCSum / totalArea : 0;

    setResults({
      totalArea: parseFloat(totalArea.toFixed(2)),
      averageUFactor: parseFloat(averageUFactor.toFixed(2)),
      averageSHGC: parseFloat(averageSHGC.toFixed(2)),
      totalCost: parseFloat(totalCost.toFixed(2)),
    });
    setIsCalculated(true);
  };

  const clearAll = () => {
    setWindows([
      { id: 1, width: 36, height: 48, uFactor: 0.27, shgc: 0.30, cost: 300 },
    ]);
    setResults({
      totalArea: 0,
      averageUFactor: 0,
      averageSHGC: 0,
      totalCost: 0,
    });
    setIsCalculated(false);
    setError('');
  };

  const windowData = useMemo(() => {
    if (!isCalculated) return [];
    return windows.map(item => ({
      name: `Window ${item.id}`,
      area: (item.width / 12) * (item.height / 12),
      uFactor: item.uFactor,
      shgc: item.shgc,
      cost: item.cost,
      fill: `hsl(var(--${(item.id % 4 === 0) ? 'wa' : (item.id % 3 === 0) ? 'su' : (item.id % 2 === 0) ? 'in' : 'p'}))`
    }));
  }, [isCalculated, windows]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Window Details</h2>
            
            {windows.map((item) => (
              <div key={item.id} className="border p-4 rounded-lg space-y-2">
                <div className="form-control">
                  <label className="label"><span className="label-text">Window {item.id} Width (inches)</span></label>
                  <input type="number" value={item.width} onChange={(e) => handleItemChange(item.id, 'width', Number(e.target.value))} className="input input-bordered w-full" />
                </div>
                <div className="form-control">
                  <label className="label"><span className="label-text">Window {item.id} Height (inches)</span></label>
                  <input type="number" value={item.height} onChange={(e) => handleItemChange(item.id, 'height', Number(e.target.value))} className="input input-bordered w-full" />
                </div>
                <div className="form-control">
                  <label className="label"><span className="label-text">U-Factor</span></label>
                  <input type="number" value={item.uFactor} onChange={(e) => handleItemChange(item.id, 'uFactor', Number(e.target.value))} className="input input-bordered w-full" />
                  <label className="label"><span className="label-text-alt">Lower is better for insulation</span></label>
                </div>
                <div className="form-control">
                  <label className="label"><span className="label-text">SHGC (Solar Heat Gain Coefficient)</span></label>
                  <input type="number" value={item.shgc} onChange={(e) => handleItemChange(item.id, 'shgc', Number(e.target.value))} className="input input-bordered w-full" />
                  <label className="label"><span className="label-text-alt">Lower is better for heat rejection</span></label>
                </div>
                <div className="form-control">
                  <label className="label"><span className="label-text">Cost ($)</span></label>
                  <input type="number" value={item.cost} onChange={(e) => handleItemChange(item.id, 'cost', Number(e.target.value))} className="input input-bordered w-full" />
                </div>
                <div className="flex justify-end">
                  <button onClick={() => removeWindow(item.id)} className="btn btn-error btn-sm">
                    Remove
                  </button>
                </div>
              </div>
            ))}

            <button onClick={addWindow} className="btn btn-secondary w-full mt-4">
              Add Window
            </button>
            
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
                        <p>This Window Calculator helps you compare different windows based on their size, U-factor, SHGC, and cost. It calculates total area, average energy performance metrics, and total cost, aiding in energy-efficient window selection.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateWindows} className="btn btn-primary w-full btn-lg">
                 Calculate Window Performance
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter window details to calculate performance and cost</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Window Performance Estimates</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Window Area:</span>
                    <span className="font-bold text-primary">{results.totalArea.toFixed(2)} sq ft</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Average U-Factor:</span>
                    <span className="font-bold text-accent">{results.averageUFactor.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Average SHGC:</span>
                    <span className="font-bold text-info">{results.averageSHGC.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Estimated Cost:</span>
                    <span className="font-bold text-success">${results.totalCost.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title">Window Performance Breakdown</h3>
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={windowData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis yAxisId="left" orientation="left" stroke="hsl(var(--p))">
                        <Label value="U-Factor / SHGC" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--su))">
                        <Label value="Area (sq ft) / Cost ($)" angle={90} position="insideRight" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip formatter={(value: number, name: string) => name === 'area' ? `${value.toFixed(2)} sq ft` : name === 'cost' ? `${value.toFixed(2)}` : value.toFixed(2)} />
                      <Legend />
                      <Bar yAxisId="left" dataKey="uFactor" name="U-Factor" fill="hsl(var(--p))" />
                      <Bar yAxisId="left" dataKey="shgc" name="SHGC" fill="hsl(var(--in))" />
                      <Bar yAxisId="right" dataKey="area" name="Area" fill="hsl(var(--wa))" />
                      <Bar yAxisId="right" dataKey="cost" name="Cost" fill="hsl(var(--su))" />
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