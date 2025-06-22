"use client";

import { useState, useEffect } from 'react';
import ToolFAQ from './ToolFAQ';
import { getToolById } from '../tools-categories';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  Filler,
} from 'chart.js';
import { Line, Doughnut } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  Filler
);

interface RDDetails {
  monthlyDeposit: number;
  tenure: number;
  tenureType: 'months' | 'years';
  interestRate: number;
  compounding: 'quarterly' | 'monthly' | 'yearly';
  seniorCitizen: boolean;
  tdsRate: number;
  maturityAmount: number;
  totalInterest: number;
  tdsAmount: number;
  netInterest: number;
  netMaturityAmount: number;
  effectiveRate: number;
  annualizedReturn: number;
}

interface MonthBreakdown {
  month: number;
  deposit: number;
  cumulativeDeposit: number;
  interest: number;
  totalValue: number;
  tds: number;
  netInterest: number;
}

export default function RDCalculator() {
  const [details, setDetails] = useState<RDDetails>({
    monthlyDeposit: 5000,
    tenure: 2,
    tenureType: 'years',
    interestRate: 7.2,
    compounding: 'quarterly',
    seniorCitizen: false,
    tdsRate: 10,
    maturityAmount: 0,
    totalInterest: 0,
    tdsAmount: 0,
    netInterest: 0,
    netMaturityAmount: 0,
    effectiveRate: 0,
    annualizedReturn: 0,
  });

  const [breakdown, setBreakdown] = useState<MonthBreakdown[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'breakdown'>(null);
  const [activeChart, setActiveChart] = useState<'growth' | 'breakdown'>('growth');
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Calculate RD maturity and breakdown
  const calculateRD = () => {
    const {
      monthlyDeposit,
      tenure,
      tenureType,
      interestRate,
      compounding,
      seniorCitizen,
      tdsRate
    } = details;

    // Convert tenure to months
    const months = tenureType === 'years' ? tenure * 12 : tenure;
    const n = months;
    const r = (seniorCitizen ? interestRate + 0.5 : interestRate) / 100;
    let compoundingFreq = 4; // default quarterly
    if (compounding === 'monthly') compoundingFreq = 12;
    if (compounding === 'yearly') compoundingFreq = 1;
    const period = 12 / compoundingFreq;
    const ratePerPeriod = r / compoundingFreq;

    // RD maturity formula: M = P * n + P * n(n+1) * r / (2*12*100)
    // But for compounding, use iterative calculation
    let totalDeposit = 0;
    let maturityAmount = 0;
    let totalInterest = 0;
    const monthBreakdown: MonthBreakdown[] = [];
    let values: number[] = [];

    for (let i = 1; i <= n; i++) {
      // Each deposit earns interest for (n-i+1) months
      let periodsLeft = Math.floor((n - i + 1) / period);
      let value = monthlyDeposit * Math.pow(1 + ratePerPeriod, periodsLeft);
      values.push(value);
      totalDeposit += monthlyDeposit;
    }
    maturityAmount = values.reduce((a, b) => a + b, 0);
    totalInterest = maturityAmount - totalDeposit;

    // TDS
    const tdsAmount = totalInterest * (tdsRate / 100);
    const netInterest = totalInterest - tdsAmount;
    const netMaturityAmount = totalDeposit + netInterest;
    const effectiveRate = ((maturityAmount - totalDeposit) / totalDeposit) * 100;
    const annualizedReturn = (Math.pow(maturityAmount / totalDeposit, 12 / n) - 1) * 100;

    // Month-wise breakdown (approximate, for display)
    let runningDeposit = 0;
    for (let i = 1; i <= n; i++) {
      runningDeposit += monthlyDeposit;
      // Interest for this month (approximate)
      let interest = (maturityAmount - totalDeposit) / n;
      let tds = interest * (tdsRate / 100);
      let netInt = interest - tds;
      let totalValue = runningDeposit + netInt;
      monthBreakdown.push({
        month: i,
        deposit: monthlyDeposit,
        cumulativeDeposit: runningDeposit,
        interest,
        totalValue,
        tds,
        netInterest: netInt
      });
    }

    setDetails(prev => ({
      ...prev,
      maturityAmount: Math.round(maturityAmount * 100) / 100,
      totalInterest: Math.round(totalInterest * 100) / 100,
      tdsAmount: Math.round(tdsAmount * 100) / 100,
      netInterest: Math.round(netInterest * 100) / 100,
      netMaturityAmount: Math.round(netMaturityAmount * 100) / 100,
      effectiveRate: Math.round(effectiveRate * 100) / 100,
      annualizedReturn: Math.round(annualizedReturn * 100) / 100,
    }));
    setBreakdown(monthBreakdown);
  };

  useEffect(() => {
    calculateRD();
  }, [details.monthlyDeposit, details.tenure, details.tenureType, details.interestRate, details.compounding, details.seniorCitizen, details.tdsRate]);

  const copyToClipboard = (content: string, type: 'summary' | 'breakdown') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  const growthChartData = {
    labels: breakdown.map(item => `Month ${item.month}`),
    datasets: [
      {
        label: 'Cumulative Deposit',
        data: breakdown.map(item => item.cumulativeDeposit),
        borderColor: 'rgba(54, 162, 235, 1)',
        backgroundColor: 'rgba(54, 162, 235, 0.1)',
        fill: true,
        tension: 0.4
      },
      {
        label: 'Total Value',
        data: breakdown.map(item => item.totalValue),
        borderColor: 'rgba(75, 192, 192, 1)',
        backgroundColor: 'rgba(75, 192, 192, 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
  };

  const breakdownChartData = {
    labels: ['Total Deposit', 'Interest', 'TDS', 'Net Interest'],
    datasets: [{
      data: [
        details.monthlyDeposit * (details.tenureType === 'years' ? details.tenure * 12 : details.tenure),
        details.totalInterest,
        details.tdsAmount,
        details.netInterest
      ],
      backgroundColor: [
        'rgba(54, 162, 235, 0.8)',
        'rgba(75, 192, 192, 0.8)',
        'rgba(255, 99, 132, 0.8)',
        'rgba(255, 205, 86, 0.8)'
      ],
      borderColor: [
        'rgba(54, 162, 235, 1)',
        'rgba(75, 192, 192, 1)',
        'rgba(255, 99, 132, 1)',
        'rgba(255, 205, 86, 1)'
      ],
      borderWidth: 2
    }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
      },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            return `${context.label}: ₹${context.parsed.toLocaleString()}`;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function(value: any) {
            return '₹' + value.toLocaleString();
          }
        }
      }
    }
  };

  const tool = getToolById('rd-calculator-recurring-deposit');

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                RD Calculator
              </h2>
              <button
                onClick={() => copyToClipboard(
                  `RD Calculator Summary\nMonthly Deposit: ₹${details.monthlyDeposit.toLocaleString()}\nTenure: ${details.tenure} ${details.tenureType}\nInterest Rate: ${details.interestRate}%\nMaturity Amount: ₹${details.maturityAmount.toLocaleString()}\nTotal Interest: ₹${details.totalInterest.toLocaleString()}\nNet Interest (After TDS): ₹${details.netInterest.toLocaleString()}\nAnnualized Return: ${details.annualizedReturn}%`,
                  'summary'
                )}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {copied === "summary" ? "Copied!" : "Copy Summary"}
              </button>
            </div>
            <p className="text-sm text-base-content/70">
              Compute returns on monthly recurring deposits with compound interest calculation
            </p>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Monthly Deposit (₹)</span>
              </label>
              <input
                type="number"
                value={details.monthlyDeposit}
                onChange={(e) => setDetails({ ...details, monthlyDeposit: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="100"
                step="100"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Tenure</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={details.tenure}
                  onChange={(e) => setDetails({ ...details, tenure: Number(e.target.value) })}
                  className="input input-bordered flex-1"
                  min="1"
                  max={details.tenureType === 'years' ? '10' : '120'}
                />
                <select
                  value={details.tenureType}
                  onChange={(e) => setDetails({ ...details, tenureType: e.target.value as any })}
                  className="select select-bordered"
                >
                  <option value="months">Months</option>
                  <option value="years">Years</option>
                </select>
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Interest Rate (% per annum)</span>
              </label>
              <input
                type="number"
                value={details.interestRate}
                onChange={(e) => setDetails({ ...details, interestRate: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="1"
                max="15"
                step="0.1"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Compounding Frequency</span>
              </label>
              <select
                value={details.compounding}
                onChange={(e) => setDetails({ ...details, compounding: e.target.value as any })}
                className="select select-bordered w-full"
              >
                <option value="quarterly">Quarterly</option>
                <option value="monthly">Monthly</option>
                <option value="yearly">Yearly</option>
              </select>
            </div>

            <div className="form-control">
              <label className="label cursor-pointer">
                <span className="label-text font-medium text-base-content">Senior Citizen</span>
                <input
                  type="checkbox"
                  checked={details.seniorCitizen}
                  onChange={(e) => setDetails({ ...details, seniorCitizen: e.target.checked })}
                  className="checkbox checkbox-primary"
                />
              </label>
              <div className="mt-1 text-xs text-base-content/60">
                Senior citizens get 0.5% extra interest rate
              </div>
            </div>

            <div className="form-control">
              <button
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="btn btn-ghost btn-sm justify-start"
              >
                Advanced Options
              </button>
            </div>

            {showAdvanced && (
              <div className="space-y-4 p-4 bg-base-200/50 rounded-lg">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">TDS Rate (%)</span>
                  </label>
                  <input
                    type="number"
                    value={details.tdsRate}
                    onChange={(e) => setDetails({ ...details, tdsRate: Number(e.target.value) })}
                    className="input input-bordered w-full"
                    min="0"
                    max="30"
                    step="0.1"
                  />
                  <div className="mt-1 text-xs text-base-content/60">
                    Tax Deducted at Source rate (default: 10%)
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">RD Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Monthly Deposit:</span>
                  <span className="font-bold text-lg text-primary">₹{details.monthlyDeposit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Tenure:</span>
                  <span className="font-semibold">{details.tenure} {details.tenureType}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Interest Rate:</span>
                  <span className="font-semibold text-success">{details.interestRate}%</span>
                </div>
                {details.seniorCitizen && (
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Senior Citizen Rate:</span>
                    <span className="font-semibold text-warning">{details.interestRate + 0.5}%</span>
                  </div>
                )}
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Compounding:</span>
                  <span className="font-semibold">{details.compounding.charAt(0).toUpperCase() + details.compounding.slice(1)}</span>
                </div>
                <div className="divider"></div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Total Interest:</span>
                  <span className="font-semibold text-success">₹{details.totalInterest.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">TDS Amount:</span>
                  <span className="font-semibold text-error">₹{details.tdsAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Net Interest:</span>
                  <span className="font-semibold text-warning">₹{details.netInterest.toLocaleString()}</span>
                </div>
                <div className="divider"></div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Maturity Amount:</span>
                  <span className="font-bold text-lg text-primary">₹{details.maturityAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Net Maturity Amount:</span>
                  <span className="font-semibold text-warning">₹{details.netMaturityAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Effective Rate:</span>
                  <span className="font-semibold">{details.effectiveRate}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Annualized Return:</span>
                  <span className="font-semibold text-success">{details.annualizedReturn}%</span>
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
                    onClick={() => setActiveChart('growth')}
                    className={`btn btn-xs ${activeChart === 'growth' ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    Growth
                  </button>
                  <button
                    onClick={() => setActiveChart('breakdown')}
                    className={`btn btn-xs ${activeChart === 'breakdown' ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    Breakdown
                  </button>
                </div>
              </div>
              
              <div className="h-64">
                {activeChart === 'growth' && (
                  <Line data={growthChartData} options={chartOptions} />
                )}
                {activeChart === 'breakdown' && (
                  <Doughnut data={breakdownChartData} options={chartOptions} />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Month Breakdown Table */}
      {breakdown.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <div className="flex justify-between items-center mb-4">
              <h3 className="card-title text-base">Month-wise Breakdown</h3>
              <button
                onClick={() => copyToClipboard(
                  breakdown.map(item => 
                    `Month ${item.month}: Deposit ₹${item.deposit.toLocaleString()}, Total Value ₹${item.totalValue.toLocaleString()}, Net Interest ₹${item.netInterest.toLocaleString()}`
                  ).join('\n'),
                  'breakdown'
                )}
                className="btn btn-outline btn-sm"
              >
                {copied === "breakdown" ? "Copied!" : "Copy Breakdown"}
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Month</th>
                    <th>Deposit</th>
                    <th>Cumulative Deposit</th>
                    <th>Interest</th>
                    <th>Total Value</th>
                    <th>TDS</th>
                    <th>Net Interest</th>
                  </tr>
                </thead>
                <tbody>
                  {breakdown.map((item) => (
                    <tr key={item.month}>
                      <td className="font-mono">{item.month}</td>
                      <td className="font-mono">₹{item.deposit.toLocaleString()}</td>
                      <td className="font-mono">₹{item.cumulativeDeposit.toLocaleString()}</td>
                      <td className="font-mono text-success">₹{item.interest.toLocaleString()}</td>
                      <td className="font-mono font-bold">₹{item.totalValue.toLocaleString()}</td>
                      <td className="font-mono text-error">₹{item.tds.toLocaleString()}</td>
                      <td className="font-mono text-warning">₹{item.netInterest.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
      
      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About Recurring Deposits (RD)</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Recurring Deposits are a disciplined savings option where you deposit a fixed amount every month for a fixed tenure at a predetermined interest rate. RDs are ideal for building a lump sum for future goals and offer guaranteed returns with low risk.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">RD Features:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Fixed monthly deposits</li>
                  <li>• Flexible tenure options</li>
                  <li>• Compounded interest (quarterly/monthly/yearly)</li>
                  <li>• Higher rates for senior citizens</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Benefits:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Encourages regular savings</li>
                  <li>• Safe and guaranteed returns</li>
                  <li>• Suitable for short- and medium-term goals</li>
                  <li>• Premature withdrawal allowed (with penalty)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* FAQ Section */}
      <ToolFAQ faqs={tool?.faqs || []} />
    </div>
  );
} 