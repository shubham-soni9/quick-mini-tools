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

interface MutualFundDetails {
  investmentType: 'lumpsum' | 'sip';
  fundType: 'equity' | 'debt' | 'hybrid' | 'index' | 'sectoral';
  lumpsumAmount: number;
  sipAmount: number;
  sipFrequency: 'monthly' | 'quarterly' | 'yearly';
  expectedReturn: number;
  expenseRatio: number;
  investmentPeriod: number;
  startYear: number;
  totalInvestment: number;
  totalValue: number;
  totalGains: number;
  expensePaid: number;
  netGains: number;
  annualizedReturn: number;
  inflationRate: number;
  realReturn: number;
}

interface YearBreakdown {
  year: number;
  investment: number;
  cumulativeInvestment: number;
  gains: number;
  expense: number;
  netValue: number;
  inflationAdjustedValue: number;
}

export default function MutualFundCalculator() {
  const [details, setDetails] = useState<MutualFundDetails>({
    investmentType: 'lumpsum',
    fundType: 'equity',
    lumpsumAmount: 100000,
    sipAmount: 10000,
    sipFrequency: 'monthly',
    expectedReturn: 12,
    expenseRatio: 1.5,
    investmentPeriod: 10,
    startYear: new Date().getFullYear(),
    totalInvestment: 0,
    totalValue: 0,
    totalGains: 0,
    expensePaid: 0,
    netGains: 0,
    annualizedReturn: 0,
    inflationRate: 6,
    realReturn: 0,
  });

  const [breakdown, setBreakdown] = useState<YearBreakdown[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'breakdown'>(null);
  const [activeChart, setActiveChart] = useState<'growth' | 'breakdown'>('growth');
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Calculate mutual fund returns
  const calculateMutualFund = () => {
    const {
      investmentType,
      lumpsumAmount,
      sipAmount,
      sipFrequency,
      expectedReturn,
      expenseRatio,
      investmentPeriod,
      startYear,
      inflationRate
    } = details;

    const r = (expectedReturn - expenseRatio) / 100; // Net return after expenses
    const inflationRateDecimal = inflationRate / 100;
    const yearlyBreakdown: YearBreakdown[] = [];
    
    let totalInvestment = 0;
    let totalValue = 0;
    let totalGains = 0;
    let totalExpense = 0;

    if (investmentType === 'lumpsum') {
      // Lump sum investment calculation
      totalInvestment = lumpsumAmount;
      totalValue = lumpsumAmount * Math.pow(1 + r, investmentPeriod);
      totalGains = totalValue - totalInvestment;
      totalExpense = lumpsumAmount * (expenseRatio / 100) * investmentPeriod;
      
      // Yearly breakdown for lump sum
      for (let year = 1; year <= investmentPeriod; year++) {
        const yearValue = lumpsumAmount * Math.pow(1 + r, year);
        const yearGains = yearValue - lumpsumAmount;
        const yearExpense = lumpsumAmount * (expenseRatio / 100) * year;
        const netValue = yearValue - yearExpense;
        const inflationAdjustedValue = netValue / Math.pow(1 + inflationRateDecimal, year);
        
        yearlyBreakdown.push({
          year: startYear + year - 1,
          investment: year === 1 ? lumpsumAmount : 0,
          cumulativeInvestment: lumpsumAmount,
          gains: yearGains,
          expense: yearExpense,
          netValue,
          inflationAdjustedValue
        });
      }
    } else {
      // SIP investment calculation
      const sipFrequencyMultiplier = sipFrequency === 'monthly' ? 12 : sipFrequency === 'quarterly' ? 4 : 1;
      const periodicAmount = sipAmount * sipFrequencyMultiplier;
      const periodicRate = r / sipFrequencyMultiplier;
      const totalPeriods = investmentPeriod * sipFrequencyMultiplier;
      
      totalInvestment = periodicAmount * investmentPeriod;
      
      // SIP formula: FV = P × (((1 + r)^n - 1) / r) × (1 + r)
      if (periodicRate > 0) {
        totalValue = periodicAmount * (Math.pow(1 + periodicRate, totalPeriods) - 1) / periodicRate * (1 + periodicRate);
      } else {
        totalValue = totalInvestment;
      }
      
      totalGains = totalValue - totalInvestment;
      totalExpense = totalInvestment * (expenseRatio / 100) * investmentPeriod / 2; // Average expense over time
      
      // Yearly breakdown for SIP
      for (let year = 1; year <= investmentPeriod; year++) {
        const yearInvestment = periodicAmount;
        const yearPeriods = sipFrequencyMultiplier;
        const yearValue = periodicAmount * (Math.pow(1 + periodicRate, yearPeriods) - 1) / periodicRate * (1 + periodicRate);
        const yearGains = yearValue - yearInvestment;
        const yearExpense = yearInvestment * (expenseRatio / 100) / 2;
        const netValue = yearValue - yearExpense;
        const inflationAdjustedValue = netValue / Math.pow(1 + inflationRateDecimal, year);
        
        yearlyBreakdown.push({
          year: startYear + year - 1,
          investment: yearInvestment,
          cumulativeInvestment: yearInvestment * year,
          gains: yearGains,
          expense: yearExpense,
          netValue,
          inflationAdjustedValue
        });
      }
    }

    const netGains = totalGains - totalExpense;
    const annualizedReturn = (Math.pow(totalValue / totalInvestment, 1 / investmentPeriod) - 1) * 100;
    const realReturn = annualizedReturn - inflationRate;

    setDetails(prev => ({
      ...prev,
      totalInvestment: Math.round(totalInvestment * 100) / 100,
      totalValue: Math.round(totalValue * 100) / 100,
      totalGains: Math.round(totalGains * 100) / 100,
      expensePaid: Math.round(totalExpense * 100) / 100,
      netGains: Math.round(netGains * 100) / 100,
      annualizedReturn: Math.round(annualizedReturn * 100) / 100,
      realReturn: Math.round(realReturn * 100) / 100,
    }));
    setBreakdown(yearlyBreakdown);
  };

  useEffect(() => {
    calculateMutualFund();
  }, [
    details.investmentType,
    details.lumpsumAmount,
    details.sipAmount,
    details.sipFrequency,
    details.expectedReturn,
    details.expenseRatio,
    details.investmentPeriod,
    details.startYear,
    details.inflationRate
  ]);

  const copyToClipboard = (content: string, type: 'summary' | 'breakdown') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  const getFundTypeInfo = () => {
    switch (details.fundType) {
      case 'equity':
        return { name: 'Equity Funds', description: 'Invest in stocks, higher risk and return potential' };
      case 'debt':
        return { name: 'Debt Funds', description: 'Invest in bonds, lower risk and stable returns' };
      case 'hybrid':
        return { name: 'Hybrid Funds', description: 'Mix of equity and debt, balanced risk-return' };
      case 'index':
        return { name: 'Index Funds', description: 'Track market indices, low expense ratios' };
      case 'sectoral':
        return { name: 'Sectoral Funds', description: 'Focus on specific sectors, higher volatility' };
      default:
        return { name: 'Mutual Fund', description: 'Diversified investment vehicle' };
    }
  };

  const growthChartData = {
    labels: breakdown.map(item => `Year ${item.year}`),
    datasets: [
      {
        label: 'Cumulative Investment',
        data: breakdown.map(item => item.cumulativeInvestment),
        borderColor: 'rgba(54, 162, 235, 1)',
        backgroundColor: 'rgba(54, 162, 235, 0.1)',
        fill: true,
        tension: 0.4
      },
      {
        label: 'Net Value',
        data: breakdown.map(item => item.netValue),
        borderColor: 'rgba(75, 192, 192, 1)',
        backgroundColor: 'rgba(75, 192, 192, 0.1)',
        fill: true,
        tension: 0.4
      },
      {
        label: 'Inflation Adjusted',
        data: breakdown.map(item => item.inflationAdjustedValue),
        borderColor: 'rgba(255, 99, 132, 1)',
        backgroundColor: 'rgba(255, 99, 132, 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
  };

  const breakdownChartData = {
    labels: ['Total Investment', 'Gains', 'Expenses', 'Net Value'],
    datasets: [{
      data: [
        details.totalInvestment,
        details.totalGains,
        details.expensePaid,
        details.totalValue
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

  const tool = getToolById('mutual-fund-calculator-online');
  const fundTypeInfo = getFundTypeInfo();

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Mutual Fund Calculator
              </h2>
              <button
                onClick={() => copyToClipboard(
                  `Mutual Fund Calculator Summary\nInvestment Type: ${details.investmentType === 'lumpsum' ? 'Lump Sum' : 'SIP'}\nFund Type: ${fundTypeInfo.name}\nTotal Investment: ₹${details.totalInvestment.toLocaleString()}\nTotal Value: ₹${details.totalValue.toLocaleString()}\nNet Gains: ₹${details.netGains.toLocaleString()}\nAnnualized Return: ${details.annualizedReturn}%`,
                  'summary'
                )}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {copied === "summary" ? "Copied!" : "Copy Summary"}
              </button>
            </div>
            <p className="text-sm text-base-content/70">
              Calculate fund value growth via lump sum or SIP investments with expense ratio
            </p>
            
            {/* Investment Type */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Investment Type</span>
              </label>
              <select
                value={details.investmentType}
                onChange={(e) => setDetails({ ...details, investmentType: e.target.value as 'lumpsum' | 'sip' })}
                className="select select-bordered w-full"
              >
                <option value="lumpsum">Lump Sum Investment</option>
                <option value="sip">Systematic Investment Plan (SIP)</option>
              </select>
            </div>

            {/* Fund Type */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Fund Type</span>
              </label>
              <select
                value={details.fundType}
                onChange={(e) => setDetails({ ...details, fundType: e.target.value as any })}
                className="select select-bordered w-full"
              >
                <option value="equity">Equity Funds</option>
                <option value="debt">Debt Funds</option>
                <option value="hybrid">Hybrid Funds</option>
                <option value="index">Index Funds</option>
                <option value="sectoral">Sectoral Funds</option>
              </select>
              <div className="mt-1 text-xs text-base-content/60">
                {fundTypeInfo.description}
              </div>
            </div>

            {/* Investment Amount */}
            {details.investmentType === 'lumpsum' ? (
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Lump Sum Amount (₹)</span>
                </label>
                <input
                  type="number"
                  value={details.lumpsumAmount}
                  onChange={(e) => setDetails({ ...details, lumpsumAmount: Number(e.target.value) })}
                  className="input input-bordered w-full"
                  min="1000"
                  step="1000"
                />
              </div>
            ) : (
              <div className="space-y-3">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">SIP Amount (₹)</span>
                  </label>
                  <input
                    type="number"
                    value={details.sipAmount}
                    onChange={(e) => setDetails({ ...details, sipAmount: Number(e.target.value) })}
                    className="input input-bordered w-full"
                    min="500"
                    step="500"
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">SIP Frequency</span>
                  </label>
                  <select
                    value={details.sipFrequency}
                    onChange={(e) => setDetails({ ...details, sipFrequency: e.target.value as 'monthly' | 'quarterly' | 'yearly' })}
                    className="select select-bordered w-full"
                  >
                    <option value="monthly">Monthly</option>
                    <option value="quarterly">Quarterly</option>
                    <option value="yearly">Yearly</option>
                  </select>
                </div>
              </div>
            )}

            {/* Expected Return */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Expected Return (% per annum)</span>
              </label>
              <input
                type="number"
                value={details.expectedReturn}
                onChange={(e) => setDetails({ ...details, expectedReturn: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="1"
                max="30"
                step="0.5"
              />
              <div className="mt-1 text-xs text-base-content/60">
                Historical returns: Equity 10-15%, Debt 6-8%, Hybrid 8-12%
              </div>
            </div>

            {/* Expense Ratio */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Expense Ratio (% per annum)</span>
              </label>
              <input
                type="number"
                value={details.expenseRatio}
                onChange={(e) => setDetails({ ...details, expenseRatio: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0.1"
                max="5"
                step="0.1"
              />
              <div className="mt-1 text-xs text-base-content/60">
                Typical: Equity 1.5-2%, Debt 0.5-1%, Index 0.1-0.5%
              </div>
            </div>

            {/* Investment Period */}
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

            {/* Start Year */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Start Year</span>
              </label>
              <input
                type="number"
                value={details.startYear}
                onChange={(e) => setDetails({ ...details, startYear: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="2000"
                max="2050"
                step="1"
              />
            </div>

            {/* Advanced Options */}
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
                    <span className="label-text font-medium text-base-content">Inflation Rate (% per annum)</span>
                  </label>
                  <input
                    type="number"
                    value={details.inflationRate}
                    onChange={(e) => setDetails({ ...details, inflationRate: Number(e.target.value) })}
                    className="input input-bordered w-full"
                    min="0"
                    max="15"
                    step="0.5"
                  />
                  <div className="mt-1 text-xs text-base-content/60">
                    Used to calculate real returns (inflation-adjusted)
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
              <h3 className="card-title text-base">Investment Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Investment Type:</span>
                  <span className="font-semibold capitalize">{details.investmentType}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Fund Type:</span>
                  <span className="font-semibold">{fundTypeInfo.name}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Expected Return:</span>
                  <span className="font-semibold text-success">{details.expectedReturn}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Expense Ratio:</span>
                  <span className="font-semibold text-warning">{details.expenseRatio}%</span>
                </div>
                <div className="divider"></div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Total Investment:</span>
                  <span className="font-semibold text-info">₹{details.totalInvestment.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Total Value:</span>
                  <span className="font-bold text-lg text-primary">₹{details.totalValue.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Total Gains:</span>
                  <span className="font-semibold text-success">₹{details.totalGains.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Expenses Paid:</span>
                  <span className="font-semibold text-error">₹{details.expensePaid.toLocaleString()}</span>
                </div>
                <div className="divider"></div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Net Gains:</span>
                  <span className="font-semibold text-success">₹{details.netGains.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Annualized Return:</span>
                  <span className="font-semibold text-success">{details.annualizedReturn}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Real Return:</span>
                  <span className="font-semibold text-warning">{details.realReturn}%</span>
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

      {/* Year Breakdown Table */}
      {breakdown.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <div className="flex justify-between items-center mb-4">
              <h3 className="card-title text-base">Year-wise Breakdown</h3>
              <button
                onClick={() => copyToClipboard(
                  breakdown.map(item => 
                    `Year ${item.year}: Investment ₹${item.investment.toLocaleString()}, Net Value ₹${item.netValue.toLocaleString()}, Gains ₹${item.gains.toLocaleString()}`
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
                    <th>Year</th>
                    <th>Investment</th>
                    <th>Cumulative Investment</th>
                    <th>Gains</th>
                    <th>Expenses</th>
                    <th>Net Value</th>
                    <th>Inflation Adjusted</th>
                  </tr>
                </thead>
                <tbody>
                  {breakdown.map((item) => (
                    <tr key={item.year}>
                      <td className="font-mono">{item.year}</td>
                      <td className="font-mono">₹{item.investment.toLocaleString()}</td>
                      <td className="font-mono">₹{item.cumulativeInvestment.toLocaleString()}</td>
                      <td className="font-mono text-success">₹{item.gains.toLocaleString()}</td>
                      <td className="font-mono text-error">₹{item.expense.toLocaleString()}</td>
                      <td className="font-mono font-bold">₹{item.netValue.toLocaleString()}</td>
                      <td className="font-mono text-warning">₹{item.inflationAdjustedValue.toLocaleString()}</td>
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
          <h3 className="card-title text-base">About Mutual Funds</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Mutual funds pool money from multiple investors to invest in a diversified portfolio of stocks, bonds, or other securities. They offer professional management, diversification, and accessibility to various asset classes.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Investment Types:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Lump Sum: One-time investment</li>
                  <li>• SIP: Regular periodic investments</li>
                  <li>• STP: Systematic Transfer Plan</li>
                  <li>• SWP: Systematic Withdrawal Plan</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Key Considerations:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Expense ratio affects net returns</li>
                  <li>• Past performance ≠ future returns</li>
                  <li>• Diversification reduces risk</li>
                  <li>• Long-term investing recommended</li>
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