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

interface AreaInput {
  id: number;
  length: number;
  width: number;
  costPerSqFt: number;
}

export default function SquareFootageCalculator() {
  const [areas, setAreas] = useState<AreaInput[]>([
    { id: 1, length: 10, width: 10, costPerSqFt: 5 },
  ]);

  const [results, setResults] = useState({
    totalSquareFootage: 0,
    totalCost: 0,
  });
  const [error, setError] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);

  const addArea = () => {
    setAreas([
      ...areas,
      { id: areas.length + 1, length: 0, width: 0, costPerSqFt: 0 },
    ]);
  };

  const removeArea = (id: number) => {
    setAreas(areas.filter((item) => item.id !== id));
  };

  const handleItemChange = (id: number, field: keyof AreaInput, value: any) => {
    setAreas(
      areas.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const calculateSquareFootage = () => {
    if (areas.some(item => item.length <= 0 || item.width <= 0 || item.costPerSqFt < 0)) {
      setError('Length and Width must be positive. Cost per SqFt can be zero or positive.');
      setIsCalculated(false);
      return;
    }

    setError('');

    let totalSqFt = 0;
    let totalCost = 0;

    areas.forEach((item) => {
      const sqFt = item.length * item.width;
      const cost = sqFt * item.costPerSqFt;
      totalSqFt += sqFt;
      totalCost += cost;
    });

    setResults({
      totalSquareFootage: parseFloat(totalSqFt.toFixed(2)),
      totalCost: parseFloat(totalCost.toFixed(2)),
    });
    setIsCalculated(true);
  };

  const clearAll = () => {
    setAreas([
      { id: 1, length: 10, width: 10, costPerSqFt: 5 },
    ]);
    setResults({
      totalSquareFootage: 0,
      totalCost: 0,
    });
    setIsCalculated(false);
    setError('');
  };

  const areaCostData = useMemo(() => {
    if (!isCalculated) return [];
    return areas.map(item => ({
      name: `Area ${item.id}`,
      squareFootage: item.length * item.width,
      cost: (item.length * item.width * item.costPerSqFt),
      fill: `hsl(var(--${(item.id % 4 === 0) ? 'wa' : (item.id % 3 === 0) ? 'su' : (item.id % 2 === 0) ? 'in' : 'p'}))`
    }));
  }, [isCalculated, areas]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Area Details</h2>
            
            {areas.map((item) => (
              <div key={item.id} className="border p-4 rounded-lg space-y-2">
                <div className="form-control">
                  <label className="label"><span className="label-text">Area {item.id} Length</span></label>
                  <input type="number" value={item.length} onChange={(e) => handleItemChange(item.id, 'length', Number(e.target.value))} className="input input-bordered w-full" />
                </div>
                <div className="form-control">
                  <label className="label"><span className="label-text">Area {item.id} Width</span></label>
                  <input type="number" value={item.width} onChange={(e) => handleItemChange(item.id, 'width', Number(e.target.value))} className="input input-bordered w-full" />
                </div>
                <div className="form-control">
                  <label className="label"><span className="label-text">Cost Per Square Foot ($)</span></label>
                  <input type="number" value={item.costPerSqFt} onChange={(e) => handleItemChange(item.id, 'costPerSqFt', Number(e.target.value))} className="input input-bordered w-full" />
                </div>
                <div className="flex justify-end">
                  <button onClick={() => removeArea(item.id)} className="btn btn-error btn-sm">
                    Remove
                  </button>
                </div>
              </div>
            ))}

            <button onClick={addArea} className="btn btn-secondary w-full mt-4">
              Add Area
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
                        <p>This Square Footage Calculator helps you determine the total area of multiple spaces and estimate the associated costs. It's useful for flooring, painting, roofing, and other projects where area calculations are crucial.</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateSquareFootage} className="btn btn-primary w-full btn-lg">
                 Calculate Square Footage
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter dimensions to calculate square footage and costs</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3 mt-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Square Footage:</span>
                    <span className="font-bold text-primary">{results.totalSquareFootage.toFixed(2)} sq ft</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-base-content/70">Total Estimated Cost:</span>
                    <span className="font-bold text-accent">${results.totalCost.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title">Area & Cost Breakdown</h3>
                <div className="h-72 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={areaCostData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis yAxisId="left" orientation="left" stroke="hsl(var(--p))">
                        <Label value="Square Footage" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--su))">
                        <Label value="Cost ($)" angle={90} position="insideRight" style={{ textAnchor: 'middle' }} />
                      </YAxis>
                      <Tooltip formatter={(value: number, name: string) => name === 'squareFootage' ? `${value.toFixed(2)} sq ft` : `${value.toFixed(2)}`} />
                      <Legend />
                      <Bar yAxisId="left" dataKey="squareFootage" name="Square Footage" fill="hsl(var(--p))" />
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