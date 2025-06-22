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

interface SIPDetails {
  monthlyInvestment: number;
  investmentPeriod: number;
  expectedReturn: number;
  stepUpAmount: number;
  stepUpFrequency: 'monthly' | 'quarterly' | 'yearly';
  expenseRatio: number;
  totalInvestment: number;
  totalReturns: number;
  maturityAmount: number;
  absoluteReturn: number;
  annualizedReturn: number;
  expensePaid: number;
  netReturns: number;
  netMaturityAmount: number;
}

interface MonthlyBreakdown {
  month: number;
  investment: number;
  cumulativeInvestment: number;
  returns: number;
  totalValue: number;
  expense: number;
  netValue: number;
}

export default function SIPCalculator() {
  const [details, setDetails] = useState<SIPDetails>({
    monthlyInvestment: 5000,
    investmentPeriod: 10,
    expectedReturn: 12,
    stepUpAmount: 0,
    stepUpFrequency: 'yearly',
    expenseRatio: 1.5,
    totalInvestment: 0,
    totalReturns: 0,
    maturityAmount: 0,
    absoluteReturn: 0,
    annualizedReturn: 0,
    expensePaid: 0,
    netReturns: 0,
    netMaturityAmount: 0,
  });

  const [monthlyBreakdown, setMonthlyBreakdown] = useState<MonthlyBreakdown[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'breakdown'>(null);
  const [activeChart, setActiveChart] = useState<'growth' | 'breakdown' | 'returns'>('growth');
  const [showStepUp, setShowStepUp] = useState(false);

  // Calculate SIP returns
  const calculateSIP = () => {
    const {
      monthlyInvestment,
      investmentPeriod,
      expectedReturn,
      stepUpAmount,
      stepUpFrequency,
      expenseRatio
    } = details;

    const months = investmentPeriod * 12;
    const monthlyRate = expectedReturn / 12 / 100;
    const breakdown: MonthlyBreakdown[] = [];
    
    let currentInvestment = monthlyInvestment;
    let totalInvestment = 0;
    let totalValue = 0;
    let totalExpense = 0;
    let stepUpCounter = 0;
    
    for (let month = 1; month <= months; month++) {
      // Apply step-up if applicable
      if (stepUpAmount > 0) {
        const stepUpMonths = stepUpFrequency === 'monthly' ? 1 : 
                           stepUpFrequency === 'quarterly' ? 3 : 12;
        
        if (month > 1 && (month - 1) % stepUpMonths === 0) {
          currentInvestment += stepUpAmount;
        }
      }
      
      totalInvestment += currentInvestment;
      
      // Calculate returns using SIP formula
      // FV = P × (((1 + r)^n - 1) / r) × (1 + r)
      const futureValue = currentInvestment * 
        ((Math.pow(1 + monthlyRate, month) - 1) / monthlyRate) * 
        (1 + monthlyRate);
      
      // Add to previous total value
      totalValue = totalValue * (1 + monthlyRate) + currentInvestment;
      
      // Calculate expense
      const expense = totalValue * (expenseRatio / 100 / 12);
      totalExpense += expense;
      
      const netValue = totalValue - totalExpense;
      
      breakdown.push({
        month,
        investment: currentInvestment,
        cumulativeInvestment: totalInvestment,
        returns: totalValue - totalInvestment,
        totalValue,
        expense: totalExpense,
        netValue
      });
    }
    
    const maturityAmount = totalValue;
    const absoluteReturn = ((maturityAmount - totalInvestment) / totalInvestment) * 100;
    const annualizedReturn = (Math.pow(maturityAmount / totalInvestment, 1 / investmentPeriod) - 1) * 100;
    const netMaturityAmount = maturityAmount - totalExpense;
    const netReturns = netMaturityAmount - totalInvestment;
    
    setDetails(prev => ({
      ...prev,
      totalInvestment: Math.round(totalInvestment * 100) / 100,
      totalReturns: Math.round(maturityAmount - totalInvestment * 100) / 100,
      maturityAmount: Math.round(maturityAmount * 100) / 100,
      absoluteReturn: Math.round(absoluteReturn * 100) / 100,
      annualizedReturn: Math.round(annualizedReturn * 100) / 100,
      expensePaid: Math.round(totalExpense * 100) / 100,
      netReturns: Math.round(netReturns * 100) / 100,
      netMaturityAmount: Math.round(netMaturityAmount * 100) / 100,
    }));
    
    setMonthlyBreakdown(breakdown);
  };

  // Auto-calculate when inputs change
  useEffect(() => {
    calculateSIP();
  }, [details.monthlyInvestment, details.investmentPeriod, details.expectedReturn, details.stepUpAmount, details.stepUpFrequency, details.expenseRatio]);

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'breakdown') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Chart data
  const growthChartData = {
    labels: monthlyBreakdown.slice(0, 60).map(item => `Month ${item.month}`),
    datasets: [
      {
        label: 'Total Investment',
        data: monthlyBreakdown.slice(0, 60).map(item => item.cumulativeInvestment),
        borderColor: 'rgba(54, 162, 235, 1)',
        backgroundColor: 'rgba(54, 162, 235, 0.1)',
        fill: true,
        tension: 0.4
      },
      {
        label: 'Portfolio Value',
        data: monthlyBreakdown.slice(0, 60).map(item => item.totalValue),
        borderColor: 'rgba(75, 192, 192, 1)',
        backgroundColor: 'rgba(75, 192, 192, 0.1)',
        fill: true,
        tension: 0.4
      },
      {
        label: 'Net Value (After Expenses)',
        data: monthlyBreakdown.slice(0, 60).map(item => item.netValue),
        borderColor: 'rgba(255, 99, 132, 1)',
        backgroundColor: 'rgba(255, 99, 132, 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
  };

  const breakdownChartData = {
    labels: ['Total Investment', 'Returns', 'Expenses'],
    datasets: [{
      data: [
        details.totalInvestment,
        details.totalReturns,
        details.expensePaid
      ],
      backgroundColor: [
        'rgba(54, 162, 235, 0.8)',
        'rgba(75, 192, 192, 0.8)',
        'rgba(255, 99, 132, 0.8)'
      ],
      borderColor: [
        'rgba(54, 162, 235, 1)',
        'rgba(75, 192, 192, 1)',
        'rgba(255, 99, 132, 1)'
      ],
      borderWidth: 2
    }]
  };

  const returnsChartData = {
    labels: monthlyBreakdown.slice(0, 60).map(item => `Month ${item.month}`),
    datasets: [
      {
        label: 'Returns',
        data: monthlyBreakdown.slice(0, 60).map(item => item.returns),
        borderColor: 'rgba(255, 205, 86, 1)',
        backgroundColor: 'rgba(255, 205, 86, 0.1)',
        fill: true,
        tension: 0.4
      },
      {
        label: 'Net Returns (After Expenses)',
        data: monthlyBreakdown.slice(0, 60).map(item => item.returns - item.expense),
        borderColor: 'rgba(153, 102, 255, 1)',
        backgroundColor: 'rgba(153, 102, 255, 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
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

  const tool = getToolById('sip-calculator-systematic-investment-plan');

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                SIP Calculator
              </h2>
              <button
                onClick={() => copyToClipboard(
                  `SIP Calculator Summary\nMonthly Investment: ₹${details.monthlyInvestment.toLocaleString()}\nInvestment Period: ${details.investmentPeriod} years\nExpected Return: ${details.expectedReturn}%\nTotal Investment: ₹${details.totalInvestment.toLocaleString()}\nMaturity Amount: ₹${details.maturityAmount.toLocaleString()}\nNet Returns: ₹${details.netReturns.toLocaleString()}\nAnnualized Return: ${details.annualizedReturn}%`,
                  'summary'
                )}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {copied === "summary" ? "Copied!" : "Copy Summary"}
              </button>
            </div>
            <p className="text-sm text-base-content/70">
              Calculate returns from periodic mutual fund investments with compound growth
            </p>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Monthly Investment (₹)</span>
              </label>
              <input
                type="number"
                value={details.monthlyInvestment}
                onChange={(e) => setDetails({ ...details, monthlyInvestment: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="100"
                step="100"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Investment Period (Years)</span>
              </label>
              <input
                type="number"
                value={details.investmentPeriod}
                onChange={(e) => setDetails({ ...details, investmentPeriod: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="1"
                max="30"
                step="1"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Expected Return (%)</span>
              </label>
              <input
                type="number"
                value={details.expectedReturn}
                onChange={(e) => setDetails({ ...details, expectedReturn: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="1"
                max="30"
                step="0.1"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Expense Ratio (%)</span>
              </label>
              <input
                type="number"
                value={details.expenseRatio}
                onChange={(e) => setDetails({ ...details, expenseRatio: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                max="5"
                step="0.1"
              />
              <div className="mt-1 text-xs text-base-content/60">
                Annual expense ratio charged by the mutual fund
              </div>
            </div>

            <div className="form-control">
              <button
                onClick={() => setShowStepUp(!showStepUp)}
                className="btn btn-ghost btn-sm justify-start"
              >
                Step-Up SIP Options
              </button>
            </div>

            {showStepUp && (
              <div className="space-y-4 p-4 bg-base-200/50 rounded-lg">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Step-Up Amount (₹)</span>
                  </label>
                  <input
                    type="number"
                    value={details.stepUpAmount}
                    onChange={(e) => setDetails({ ...details, stepUpAmount: Number(e.target.value) })}
                    className="input input-bordered w-full"
                    min="0"
                    step="100"
                  />
                  <div className="mt-1 text-xs text-base-content/60">
                    Amount to increase investment by (0 for regular SIP)
                  </div>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Step-Up Frequency</span>
                  </label>
                  <select
                    value={details.stepUpFrequency}
                    onChange={(e) => setDetails({ ...details, stepUpFrequency: e.target.value as any })}
                    className="select select-bordered w-full"
                  >
                    <option value="monthly">Monthly</option>
                    <option value="quarterly">Quarterly</option>
                    <option value="yearly">Yearly</option>
                  </select>
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">SIP Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Monthly Investment:</span>
                  <span className="font-bold text-lg text-primary">₹{details.monthlyInvestment.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Investment Period:</span>
                  <span className="font-semibold">{details.investmentPeriod} years</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Expected Return:</span>
                  <span className="font-semibold text-success">{details.expectedReturn}%</span>
                </div>
                <div className="divider"></div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Total Investment:</span>
                  <span className="font-semibold text-info">₹{details.totalInvestment.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Total Returns:</span>
                  <span className="font-semibold text-success">₹{details.totalReturns.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Expenses Paid:</span>
                  <span className="font-semibold text-error">₹{details.expensePaid.toLocaleString()}</span>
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
                  <span className="text-base-content/70">Net Returns:</span>
                  <span className="font-semibold text-success">₹{details.netReturns.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Absolute Return:</span>
                  <span className="font-semibold">{details.absoluteReturn}%</span>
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
                  <button
                    onClick={() => setActiveChart('returns')}
                    className={`btn btn-xs ${activeChart === 'returns' ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    Returns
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
                {activeChart === 'returns' && (
                  <Line data={returnsChartData} options={chartOptions} />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Monthly Breakdown Table */}
      {monthlyBreakdown.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <div className="flex justify-between items-center mb-4">
              <h3 className="card-title text-base">Monthly Breakdown</h3>
              <button
                onClick={() => copyToClipboard(
                  monthlyBreakdown.slice(0, 12).map(item => 
                    `Month ${item.month}: Investment ₹${item.investment.toLocaleString()}, Total Value ₹${item.totalValue.toLocaleString()}, Returns ₹${item.returns.toLocaleString()}`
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
                    <th>Investment</th>
                    <th>Total Investment</th>
                    <th>Returns</th>
                    <th>Total Value</th>
                    <th>Expenses</th>
                    <th>Net Value</th>
                  </tr>
                </thead>
                <tbody>
                  {monthlyBreakdown.slice(0, 12).map((item) => (
                    <tr key={item.month}>
                      <td className="font-mono">{item.month}</td>
                      <td className="font-mono">₹{item.investment.toLocaleString()}</td>
                      <td className="font-mono">₹{item.cumulativeInvestment.toLocaleString()}</td>
                      <td className="font-mono text-success">₹{item.returns.toLocaleString()}</td>
                      <td className="font-mono font-bold">₹{item.totalValue.toLocaleString()}</td>
                      <td className="font-mono text-error">₹{item.expense.toLocaleString()}</td>
                      <td className="font-mono text-warning">₹{item.netValue.toLocaleString()}</td>
                    </tr>
                  ))}
                  {monthlyBreakdown.length > 12 && (
                    <tr>
                      <td colSpan={7} className="text-center text-base-content/60">
                        ... and {monthlyBreakdown.length - 12} more months
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
      
      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About SIP (Systematic Investment Plan)</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              SIP is an investment strategy where you invest a fixed amount regularly (usually monthly) in mutual funds. It leverages the power of compound interest and rupee-cost averaging to build wealth over time. SIPs are ideal for long-term goals like retirement, children's education, or buying a home.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">SIP Benefits:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Rupee-cost averaging reduces market timing risk</li>
                  <li>• Compound interest accelerates wealth creation</li>
                  <li>• Disciplined approach to investing</li>
                  <li>• Small amounts can grow into significant wealth</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Step-Up SIP:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Increase investment amount periodically</li>
                  <li>• Align with salary increases</li>
                  <li>• Accelerate wealth creation</li>
                  <li>• Maintain purchasing power</li>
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