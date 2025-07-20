"use client";

import { useState, useMemo } from 'react';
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
  Cell,
  Label
} from 'recharts';

export default function LifeTableCalculator() {
  const [initialPopulation, setInitialPopulation] = useState<number>(1000);
  const [survivalData, setSurvivalData] = useState<string>("1000,900,800,600,300,100,10"); // comma-separated counts at each age interval
  const [lifeTableResults, setLifeTableResults] = useState<any[]>([]);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');
  const [showAbout, setShowAbout] = useState(true);

  const calculateLifeTable = async () => {
    const counts = survivalData.split(',').map(Number).filter(n => !isNaN(n) && n >= 0);

    if (counts.length === 0 || counts[0] !== initialPopulation) {
      setError('Please enter valid survival counts starting with the initial population.');
      setIsCalculated(false);
      setChartData([]);
      return;
    }
    setError('');

    const results = [];
    for (let i = 0; i < counts.length; i++) {
      const nx = counts[i]; // Number alive at start of age interval
      const dx = i < counts.length - 1 ? nx - counts[i + 1] : nx; // Number dying during age interval
      const lx = nx / initialPopulation; // Proportion surviving at start of age interval
      const qx = dx / nx; // Age-specific mortality rate
      const Lx = i < counts.length - 1 ? (nx + counts[i + 1]) / 2 : nx / 2; // Average number alive during age interval
      const Tx: number = results.slice(i).reduce((sum: number, row: any) => sum + row.Lx, 0) + Lx; // Sum of Lx from current age to end
      const ex = Tx / nx; // Life expectancy at start of age interval

      results.push({
        age: i,
        nx: nx,
        dx: parseFloat(dx.toFixed(2)),
        lx: parseFloat(lx.toFixed(2)),
        qx: parseFloat(qx.toFixed(2)),
        Lx: parseFloat(Lx.toFixed(2)),
        Tx: parseFloat(Tx.toFixed(2)),
        ex: parseFloat(ex.toFixed(2)),
      });
    }
    setLifeTableResults(results);
    setIsCalculated(true);
    setIsChartLoading(true);

    // Calculate chart data asynchronously to prevent UI blocking
    setTimeout(() => {
      const data = results.map(row => ({
        age: row.age,
        survivalProportion: row.lx,
      }));
      setChartData(data);
      setIsChartLoading(false);
    }, 0);
  };

  const clearAll = () => {
    setInitialPopulation(1000);
    setSurvivalData("1000,900,800,600,300,100,10");
    setLifeTableResults([]);
    setIsCalculated(false);
    setError('');
    setChartData([]);
    setIsChartLoading(false);
  };

  const [chartData, setChartData] = useState<Array<{age: number, survivalProportion: number}>>([]);
  const [isChartLoading, setIsChartLoading] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row">
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">Life Table Inputs</h2>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Initial Population Size (n₀)</span></label>
              <input type="number" value={initialPopulation} onChange={(e) => setInitialPopulation(Number(e.target.value))} className="input input-bordered w-full" placeholder="e.g., 1000" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-medium">Survival Counts at Each Age Interval (comma-separated)</span></label>
              <input type="text" value={survivalData} onChange={(e) => setSurvivalData(e.target.value)} className="input input-bordered w-full" placeholder="e.g., 1000,900,800,600,300,100,10" />
              <label className="label">
                <span className="label-text-alt">Start with initial population. e.g., 1000,900,800...</span>
              </label>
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
                        <p>The Life Table Calculator analyzes age-specific survival and mortality patterns within a population. It computes key demographic parameters such as survival rate (lx), age-specific mortality rate (qx), and life expectancy (ex).</p>
                        <p>Life tables are fundamental tools in demography and ecology for understanding population dynamics, particularly in conservation biology and human population studies.</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">lx = nx / n₀ (Proportion surviving at start of age interval)</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">qx = dx / nx (Age-specific mortality rate)</p>
                        <p className="font-mono text-xs bg-base-200 p-2 rounded-md">ex = Tx / nx (Life expectancy at start of age interval)</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 space-y-4 lg:pl-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculateLifeTable} className="btn btn-primary w-full btn-lg">
                 Calculate Life Table
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Enter survival data to calculate life table metrics</p>}
            </div>
          </div>

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Life Table Results</h3>
                <div className="overflow-x-auto">
                  <table className="table table-compact w-full">
                    <thead>
                      <tr>
                        <th>Age (x)</th>
                        <th>nx</th>
                        <th>dx</th>
                        <th>lx</th>
                        <th>qx</th>
                        <th>Lx</th>
                        <th>Tx</th>
                        <th>ex</th>
                      </tr>
                    </thead>
                    <tbody>
                      {lifeTableResults.map((row, index) => (
                        <tr key={index}>
                          <td>{row.age}</td>
                          <td>{row.nx}</td>
                          <td>{row.dx}</td>
                          <td>{row.lx}</td>
                          <td>{row.qx}</td>
                          <td>{row.Lx}</td>
                          <td>{row.Tx}</td>
                          <td>{row.ex}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Survival Curve</h3>
                <div className="h-72 mt-4">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                      <span className="ml-2 text-base-content/70">Generating chart...</span>
                    </div>
                  ) : chartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="age" label={{ value: "Age (x)", position: "insideBottom", offset: 0 }} />
                        <YAxis label={{ value: "Proportion Surviving (lx)", angle: -90, position: "insideLeft" }} />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="survivalProportion" stroke="#10b981" activeDot={{ r: 8 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex items-center justify-center h-full text-base-content/60">
                      Click "Calculate Life Table" to generate chart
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