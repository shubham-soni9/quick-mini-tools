"use client";

import { useState, useEffect } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Doughnut, Line, Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface Inputs {
  assetCost: number;
  salvageValue: number;
  usefulLife: number;
  depreciationMethod: 'straight-line' | 'declining-balance';
  decliningBalanceRate: number;
  startDate: string;
  firstYearConvention: 'full-year' | 'half-year' | 'mid-month';
}

interface DepreciationYear {
  year: number;
  beginningValue: number;
  depreciation: number;
  accumulatedDepreciation: number;
  endingValue: number;
  bookValue: number;
}

interface Results {
  totalDepreciation: number;
  averageAnnualDepreciation: number;
  depreciationRate: number;
  straightLineSchedule: DepreciationYear[];
  decliningBalanceSchedule: DepreciationYear[];
  comparison: Array<{
    year: number;
    straightLine: number;
    decliningBalance: number;
    difference: number;
  }>;
}

interface DepreciationData {
  year: number;
  value: number;
  accumulated: number;
}

export default function DepreciationCalculator() {
  const [inputs, setInputs] = useState<Inputs>({
    assetCost: 50000,
    salvageValue: 5000,
    usefulLife: 5,
    depreciationMethod: 'straight-line',
    decliningBalanceRate: 200, // 200% = double declining balance
    startDate: new Date().toISOString().split('T')[0],
    firstYearConvention: 'full-year',
  });

  const [results, setResults] = useState<Results>({
    totalDepreciation: 0,
    averageAnnualDepreciation: 0,
    depreciationRate: 0,
    straightLineSchedule: [],
    decliningBalanceSchedule: [],
    comparison: [],
  });

  const [copied, setCopied] = useState<null | "summary">(null);
  const [activeChart, setActiveChart] = useState<'pie' | 'line' | 'bar'>('pie');

  const calculateDepreciation = () => {
    const depreciableAmount = inputs.assetCost - inputs.salvageValue;
    const totalDepreciation = depreciableAmount;
    const averageAnnualDepreciation = totalDepreciation / inputs.usefulLife;
    const depreciationRate = (1 / inputs.usefulLife) * 100;

    // Calculate Straight-Line Depreciation
    const straightLineSchedule: DepreciationYear[] = [];
    let straightLineAccumulated = 0;
    let straightLineBookValue = inputs.assetCost;

    for (let year = 1; year <= inputs.usefulLife; year++) {
      const depreciation = averageAnnualDepreciation;
      straightLineAccumulated += depreciation;
      straightLineBookValue = inputs.assetCost - straightLineAccumulated;

      straightLineSchedule.push({
        year,
        beginningValue: inputs.assetCost - (depreciation * (year - 1)),
        depreciation: Math.round(depreciation),
        accumulatedDepreciation: Math.round(straightLineAccumulated),
        endingValue: straightLineBookValue,
        bookValue: Math.round(straightLineBookValue),
      });
    }

    // Calculate Declining Balance Depreciation
    const decliningBalanceSchedule: DepreciationYear[] = [];
    let decliningBalanceAccumulated = 0;
    let decliningBalanceBookValue = inputs.assetCost;
    const rate = (inputs.decliningBalanceRate / 100) / inputs.usefulLife;

    for (let year = 1; year <= inputs.usefulLife; year++) {
      let depreciation = decliningBalanceBookValue * rate;
      
      // Ensure we don't depreciate below salvage value
      if (decliningBalanceBookValue - depreciation < inputs.salvageValue) {
        depreciation = decliningBalanceBookValue - inputs.salvageValue;
      }
      
      decliningBalanceAccumulated += depreciation;
      decliningBalanceBookValue = inputs.assetCost - decliningBalanceAccumulated;

      decliningBalanceSchedule.push({
        year,
        beginningValue: inputs.assetCost - (decliningBalanceAccumulated - depreciation),
        depreciation: Math.round(depreciation),
        accumulatedDepreciation: Math.round(decliningBalanceAccumulated),
        endingValue: decliningBalanceBookValue,
        bookValue: Math.round(decliningBalanceBookValue),
      });
    }

    // Create comparison
    const comparison = straightLineSchedule.map((sl, index) => ({
      year: sl.year,
      straightLine: sl.depreciation,
      decliningBalance: decliningBalanceSchedule[index]?.depreciation || 0,
      difference: (decliningBalanceSchedule[index]?.depreciation || 0) - sl.depreciation,
    }));

    setResults({
      totalDepreciation: Math.round(totalDepreciation),
      averageAnnualDepreciation: Math.round(averageAnnualDepreciation),
      depreciationRate: Math.round(depreciationRate * 100) / 100,
      straightLineSchedule,
      decliningBalanceSchedule,
      comparison,
    });
  };

  useEffect(() => {
    calculateDepreciation();
  }, [inputs]);

  const copySummary = () => {
    const text = `Depreciation Calculator Summary

Asset Cost: $${inputs.assetCost.toLocaleString()}
Salvage Value: $${inputs.salvageValue.toLocaleString()}
Useful Life: ${inputs.usefulLife} years
Depreciation Method: ${inputs.depreciationMethod}
Declining Balance Rate: ${inputs.decliningBalanceRate}%

Results:
- Total Depreciation: $${results.totalDepreciation.toLocaleString()}
- Average Annual Depreciation: $${results.averageAnnualDepreciation.toLocaleString()}
- Depreciation Rate: ${results.depreciationRate}%

Start Date: ${inputs.startDate}
First Year Convention: ${inputs.firstYearConvention}`;
    
    navigator.clipboard.writeText(text);
    setCopied("summary");
    setTimeout(() => setCopied(null), 1000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setInputs(prev => ({...prev, [name]: value}));
  };

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setInputs(prev => ({...prev, [name]: value}));
  };

  const pieChartData = {
    labels: ['Asset Cost', 'Total Depreciation', 'Salvage Value'],
    datasets: [{
      data: [
        inputs.assetCost,
        results.totalDepreciation,
        inputs.salvageValue
      ],
      backgroundColor: [
        'rgba(54, 162, 235, 0.8)',
        'rgba(255, 99, 132, 0.8)',
        'rgba(75, 192, 192, 0.8)'
      ],
      borderColor: [
        'rgba(54, 162, 235, 1)',
        'rgba(255, 99, 132, 1)',
        'rgba(75, 192, 192, 1)'
      ],
      borderWidth: 2
    }]
  };

  const lineChartData = {
    labels: results.straightLineSchedule.map(row => `Year ${row.year}`),
    datasets: [
      {
        label: 'Straight-Line Book Value',
        data: results.straightLineSchedule.map(row => row.bookValue),
        borderColor: 'rgba(54, 162, 235, 1)',
        backgroundColor: 'rgba(54, 162, 235, 0.1)',
        fill: true,
        tension: 0.4
      },
      {
        label: 'Declining Balance Book Value',
        data: results.decliningBalanceSchedule.map(row => row.bookValue),
        borderColor: 'rgba(255, 99, 132, 1)',
        backgroundColor: 'rgba(255, 99, 132, 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
  };

  const barChartData = {
    labels: results.comparison.map(row => `Year ${row.year}`),
    datasets: [
      {
        label: 'Straight-Line',
        data: results.comparison.map(row => row.straightLine),
        backgroundColor: 'rgba(54, 162, 235, 0.8)'
      },
      {
        label: 'Declining Balance',
        data: results.comparison.map(row => row.decliningBalance),
        backgroundColor: 'rgba(255, 99, 132, 0.8)'
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: "bottom" as const },
      tooltip: {
        callbacks: {
          label: function (context: { label: string; parsed: number; }) {
            return `${context.label}: $${context.parsed.toLocaleString()}`;
          },
        },
      },
    },
  };

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Depreciation Calculator
              </h2>
              <button
                onClick={copySummary}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {copied === "summary" ? "Copied!" : "Copy Summary"}
              </button>
            </div>
            <p className="text-sm text-base-content/70">
              Calculate depreciation using straight-line and declining balance methods
            </p>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Asset Cost ($)</span>
              </label>
              <input
                type="number"
                value={inputs.assetCost}
                onChange={handleInputChange}
                name="assetCost"
                className="input input-bordered w-full"
                min="0"
                step="100"
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Salvage Value ($)</span>
              </label>
              <input
                type="number"
                value={inputs.salvageValue}
                onChange={handleInputChange}
                name="salvageValue"
                className="input input-bordered w-full"
                min="0"
                step="100"
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Useful Life (Years)</span>
              </label>
              <input
                type="number"
                value={inputs.usefulLife}
                onChange={handleInputChange}
                name="usefulLife"
                className="input input-bordered w-full"
                min="1"
                max="50"
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Depreciation Method</span>
              </label>
              <select
                value={inputs.depreciationMethod}
                onChange={handleSelectChange}
                name="depreciationMethod"
                className="select select-bordered w-full"
              >
                <option value="straight-line">Straight-Line</option>
                <option value="declining-balance">Declining Balance</option>
              </select>
            </div>
            
            {inputs.depreciationMethod === 'declining-balance' && (
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Declining Balance Rate (%)</span>
                </label>
                <select
                  value={inputs.decliningBalanceRate}
                  onChange={handleSelectChange}
                  name="decliningBalanceRate"
                  className="select select-bordered w-full"
                >
                  <option value={150}>150% (1.5x)</option>
                  <option value={200}>200% (2x - Double Declining)</option>
                  <option value={250}>250% (2.5x)</option>
                  <option value={300}>300% (3x)</option>
                </select>
              </div>
            )}
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Start Date</span>
              </label>
              <input
                type="date"
                value={inputs.startDate}
                onChange={handleInputChange}
                name="startDate"
                className="input input-bordered w-full"
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">First Year Convention</span>
              </label>
              <select
                value={inputs.firstYearConvention}
                onChange={handleSelectChange}
                name="firstYearConvention"
                className="select select-bordered w-full"
              >
                <option value="full-year">Full Year</option>
                <option value="half-year">Half Year</option>
                <option value="mid-month">Mid Month</option>
              </select>
            </div>
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Depreciation Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Total Depreciation:</span>
                  <span className="font-bold text-lg text-primary">${results.totalDepreciation.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Average Annual Depreciation:</span>
                  <span className="font-semibold">${results.averageAnnualDepreciation.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Depreciation Rate:</span>
                  <span className="font-semibold">{results.depreciationRate}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Depreciable Amount:</span>
                  <span className="font-semibold">${(inputs.assetCost - inputs.salvageValue).toLocaleString()}</span>
                </div>
                <div className="divider"></div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Asset Cost:</span>
                  <span className="font-semibold">${inputs.assetCost.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Salvage Value:</span>
                  <span className="font-semibold">${inputs.salvageValue.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Useful Life:</span>
                  <span className="font-semibold">{inputs.usefulLife} years</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Charts Section */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <div className="flex justify-between items-center mb-4">
                <h3 className="card-title text-base">Visual Analysis</h3>
                <div className="flex gap-1">
                  <button
                    onClick={() => setActiveChart('pie')}
                    className={`btn btn-xs ${activeChart === 'pie' ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    Pie
                  </button>
                  <button
                    onClick={() => setActiveChart('line')}
                    className={`btn btn-xs ${activeChart === 'line' ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    Line
                  </button>
                  <button
                    onClick={() => setActiveChart('bar')}
                    className={`btn btn-xs ${activeChart === 'bar' ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    Bar
                  </button>
                </div>
              </div>
              <div className="h-64">
                {activeChart === 'pie' && <Doughnut data={pieChartData} options={chartOptions} />}
                {activeChart === 'line' && <Line data={lineChartData} options={chartOptions} />}
                {activeChart === 'bar' && <Bar data={barChartData} options={chartOptions} />}
              </div>
            </div>
          </div>
          
          {/* Depreciation Schedule */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Depreciation Schedule</h3>
              <div className="overflow-x-auto">
                <table className="table table-zebra w-full">
                  <thead>
                    <tr>
                      <th>Year</th>
                      <th>Beginning Value</th>
                      <th>Depreciation</th>
                      <th>Accumulated</th>
                      <th>Book Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.straightLineSchedule.map((row) => (
                      <tr key={row.year}>
                        <td className="font-mono">{row.year}</td>
                        <td className="font-mono">${row.beginningValue.toLocaleString()}</td>
                        <td className="font-mono">${row.depreciation.toLocaleString()}</td>
                        <td className="font-mono">${row.accumulatedDepreciation.toLocaleString()}</td>
                        <td className="font-mono">${row.bookValue.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          
          {/* Method Comparison */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Method Comparison</h3>
              <div className="overflow-x-auto">
                <table className="table table-zebra w-full">
                  <thead>
                    <tr>
                      <th>Year</th>
                      <th>Straight-Line</th>
                      <th>Declining Balance</th>
                      <th>Difference</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.comparison.map((row) => (
                      <tr key={row.year}>
                        <td className="font-mono">{row.year}</td>
                        <td className="font-mono">${row.straightLine.toLocaleString()}</td>
                        <td className="font-mono">${row.decliningBalance.toLocaleString()}</td>
                        <td className={`font-mono ${row.difference > 0 ? 'text-success' : row.difference < 0 ? 'text-error' : ''}`}>
                          {row.difference > 0 ? '+' : ''}${row.difference.toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About Depreciation</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Depreciation is the systematic allocation of an asset's cost over its useful life. It reflects the wear and tear, obsolescence, or decline in value of business assets over time.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Straight-Line Method:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Equal depreciation each year</li>
                  <li>• Simple and predictable</li>
                  <li>• Most commonly used</li>
                  <li>• Formula: (Cost - Salvage) ÷ Useful Life</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Declining Balance Method:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Higher depreciation in early years</li>
                  <li>• Reflects faster asset deterioration</li>
                  <li>• Tax advantages in early years</li>
                  <li>• Formula: Book Value × Rate</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
