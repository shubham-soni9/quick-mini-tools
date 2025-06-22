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

interface InvestmentDetails {
  initialInvestment: number;
  monthlyContribution: number;
  annualReturn: number;
  years: number;
  compoundFrequency: 'annually' | 'semi-annually' | 'quarterly' | 'monthly' | 'daily';
  inflationRate: number;
  taxRate: number;
  totalContributed: number;
  totalInterest: number;
  totalTax: number;
  finalValue: number;
  inflationAdjustedValue: number;
  realReturn: number;
  monthlyPayment: number;
}

interface YearlyBreakdown {
  year: number;
  beginningBalance: number;
  contributions: number;
  interest: number;
  taxes: number;
  endingBalance: number;
  inflationAdjustedBalance: number;
}

export default function InvestmentCalculator() {
  const [details, setDetails] = useState<InvestmentDetails>({
    initialInvestment: 100000,
    monthlyContribution: 5000,
    annualReturn: 8,
    years: 20,
    compoundFrequency: 'monthly',
    inflationRate: 2.5,
    taxRate: 15,
    totalContributed: 0,
    totalInterest: 0,
    totalTax: 0,
    finalValue: 0,
    inflationAdjustedValue: 0,
    realReturn: 0,
    monthlyPayment: 0,
  });

  const [yearlyBreakdown, setYearlyBreakdown] = useState<YearlyBreakdown[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'breakdown'>(null);
  const [activeChart, setActiveChart] = useState<'growth' | 'breakdown' | 'inflation'>('growth');
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Calculate compound interest
  const calculateCompoundInterest = (principal: number, rate: number, time: number, frequency: string): number => {
    const r = rate / 100;
    let n = 1;
    
    switch (frequency) {
      case 'annually': n = 1; break;
      case 'semi-annually': n = 2; break;
      case 'quarterly': n = 4; break;
      case 'monthly': n = 12; break;
      case 'daily': n = 365; break;
    }
    
    return principal * Math.pow(1 + r / n, n * time);
  };

  // Calculate future value with regular contributions
  const calculateFutureValue = (principal: number, monthlyContribution: number, rate: number, years: number, frequency: string): number => {
    const r = rate / 100;
    let n = 1;
    
    switch (frequency) {
      case 'annually': n = 1; break;
      case 'semi-annually': n = 2; break;
      case 'quarterly': n = 4; break;
      case 'monthly': n = 12; break;
      case 'daily': n = 365; break;
    }
    
    const monthlyRate = r / 12;
    const totalMonths = years * 12;
    
    // Future value of initial investment
    const futureValuePrincipal = principal * Math.pow(1 + r, years);
    
    // Future value of monthly contributions
    const futureValueContributions = monthlyContribution * 
      (Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate;
    
    return futureValuePrincipal + futureValueContributions;
  };

  // Calculate investment details
  const calculateInvestment = () => {
    const {
      initialInvestment,
      monthlyContribution,
      annualReturn,
      years,
      compoundFrequency,
      inflationRate,
      taxRate
    } = details;

    // Calculate total contributions
    const totalContributed = initialInvestment + (monthlyContribution * 12 * years);
    
    // Calculate final value
    const finalValue = calculateFutureValue(initialInvestment, monthlyContribution, annualReturn, years, compoundFrequency);
    
    // Calculate total interest earned
    const totalInterest = finalValue - totalContributed;
    
    // Calculate taxes (simplified - assuming taxes are paid annually)
    const totalTax = totalInterest * (taxRate / 100);
    
    // Calculate after-tax final value
    const afterTaxValue = finalValue - totalTax;
    
    // Calculate inflation-adjusted value
    const inflationAdjustedValue = afterTaxValue / Math.pow(1 + inflationRate / 100, years);
    
    // Calculate real return
    const realReturn = ((inflationAdjustedValue / totalContributed) - 1) * 100;
    
    // Calculate monthly payment needed for same final value (reverse calculation)
    const monthlyPayment = monthlyContribution; // For simplicity, keeping same as input

    setDetails(prev => ({
      ...prev,
      totalContributed: Math.round(totalContributed * 100) / 100,
      totalInterest: Math.round(totalInterest * 100) / 100,
      totalTax: Math.round(totalTax * 100) / 100,
      finalValue: Math.round(finalValue * 100) / 100,
      inflationAdjustedValue: Math.round(inflationAdjustedValue * 100) / 100,
      realReturn: Math.round(realReturn * 100) / 100,
      monthlyPayment: Math.round(monthlyPayment * 100) / 100,
    }));

    // Calculate yearly breakdown
    const breakdown: YearlyBreakdown[] = [];
    let currentBalance = initialInvestment;
    
    for (let year = 1; year <= years; year++) {
      const beginningBalance = currentBalance;
      const contributions = monthlyContribution * 12;
      const yearEndBalance = calculateFutureValue(beginningBalance, monthlyContribution, annualReturn, 1, compoundFrequency);
      const interest = yearEndBalance - beginningBalance - contributions;
      const taxes = interest * (taxRate / 100);
      const endingBalance = yearEndBalance - taxes;
      const inflationAdjustedBalance = endingBalance / Math.pow(1 + inflationRate / 100, year);
      
      breakdown.push({
        year,
        beginningBalance: Math.round(beginningBalance * 100) / 100,
        contributions: Math.round(contributions * 100) / 100,
        interest: Math.round(interest * 100) / 100,
        taxes: Math.round(taxes * 100) / 100,
        endingBalance: Math.round(endingBalance * 100) / 100,
        inflationAdjustedBalance: Math.round(inflationAdjustedBalance * 100) / 100,
      });
      
      currentBalance = endingBalance;
    }
    
    setYearlyBreakdown(breakdown);
  };

  // Auto-calculate when inputs change
  useEffect(() => {
    calculateInvestment();
  }, [details.initialInvestment, details.monthlyContribution, details.annualReturn, details.years, details.compoundFrequency, details.inflationRate, details.taxRate]);

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'breakdown') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Chart data
  const growthChartData = {
    labels: yearlyBreakdown.map(item => `Year ${item.year}`),
    datasets: [
      {
        label: 'Portfolio Value',
        data: yearlyBreakdown.map(item => item.endingBalance),
        borderColor: 'rgba(54, 162, 235, 1)',
        backgroundColor: 'rgba(54, 162, 235, 0.1)',
        fill: true,
        tension: 0.4
      },
      {
        label: 'Inflation Adjusted',
        data: yearlyBreakdown.map(item => item.inflationAdjustedBalance),
        borderColor: 'rgba(255, 99, 132, 1)',
        backgroundColor: 'rgba(255, 99, 132, 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
  };

  const breakdownChartData = {
    labels: ['Initial Investment', 'Contributions', 'Interest Earned', 'Taxes Paid'],
    datasets: [{
      data: [
        details.initialInvestment,
        details.totalContributed - details.initialInvestment,
        details.totalInterest,
        details.totalTax
      ],
      backgroundColor: [
        'rgba(54, 162, 235, 0.8)',
        'rgba(75, 192, 192, 0.8)',
        'rgba(255, 205, 86, 0.8)',
        'rgba(255, 99, 132, 0.8)'
      ],
      borderColor: [
        'rgba(54, 162, 235, 1)',
        'rgba(75, 192, 192, 1)',
        'rgba(255, 205, 86, 1)',
        'rgba(255, 99, 132, 1)'
      ],
      borderWidth: 2
    }]
  };

  const inflationChartData = {
    labels: yearlyBreakdown.map(item => `Year ${item.year}`),
    datasets: [
      {
        label: 'Nominal Value',
        data: yearlyBreakdown.map(item => item.endingBalance),
        borderColor: 'rgba(54, 162, 235, 1)',
        backgroundColor: 'rgba(54, 162, 235, 0.1)',
        fill: false,
        tension: 0.4
      },
      {
        label: 'Real Value (Inflation Adjusted)',
        data: yearlyBreakdown.map(item => item.inflationAdjustedBalance),
        borderColor: 'rgba(255, 99, 132, 1)',
        backgroundColor: 'rgba(255, 99, 132, 0.1)',
        fill: false,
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

  const tool = getToolById('investment-calculator-online');

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Investment Calculator
              </h2>
              <button
                onClick={() => copyToClipboard(
                  `Investment Summary\nInitial Investment: ₹${details.initialInvestment.toLocaleString()}\nMonthly Contribution: ₹${details.monthlyContribution.toLocaleString()}\nAnnual Return: ${details.annualReturn}%\nYears: ${details.years}\nFinal Value: ₹${details.finalValue.toLocaleString()}\nTotal Interest: ₹${details.totalInterest.toLocaleString()}\nReal Return: ${details.realReturn}%`,
                  'summary'
                )}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {copied === "summary" ? "Copied!" : "Copy Summary"}
              </button>
            </div>
            <p className="text-sm text-base-content/70">
              Project future investment value based on returns, time period, and compound interest
            </p>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Initial Investment (₹)</span>
              </label>
              <input
                type="number"
                value={details.initialInvestment}
                onChange={(e) => setDetails({ ...details, initialInvestment: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                step="1000"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Monthly Contribution (₹)</span>
              </label>
              <input
                type="number"
                value={details.monthlyContribution}
                onChange={(e) => setDetails({ ...details, monthlyContribution: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                step="100"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Annual Return (%)</span>
              </label>
              <input
                type="number"
                value={details.annualReturn}
                onChange={(e) => setDetails({ ...details, annualReturn: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                max="50"
                step="0.1"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Investment Period (Years)</span>
              </label>
              <input
                type="number"
                value={details.years}
                onChange={(e) => setDetails({ ...details, years: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="1"
                max="50"
                step="1"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Compound Frequency</span>
              </label>
              <select
                value={details.compoundFrequency}
                onChange={(e) => setDetails({ ...details, compoundFrequency: e.target.value as any })}
                className="select select-bordered w-full"
              >
                <option value="annually">Annually</option>
                <option value="semi-annually">Semi-Annually</option>
                <option value="quarterly">Quarterly</option>
                <option value="monthly">Monthly</option>
                <option value="daily">Daily</option>
              </select>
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
                    <span className="label-text font-medium text-base-content">Inflation Rate (%)</span>
                  </label>
                  <input
                    type="number"
                    value={details.inflationRate}
                    onChange={(e) => setDetails({ ...details, inflationRate: Number(e.target.value) })}
                    className="input input-bordered w-full"
                    min="0"
                    max="20"
                    step="0.1"
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Tax Rate (%)</span>
                  </label>
                  <input
                    type="number"
                    value={details.taxRate}
                    onChange={(e) => setDetails({ ...details, taxRate: Number(e.target.value) })}
                    className="input input-bordered w-full"
                    min="0"
                    max="50"
                    step="1"
                  />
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
                  <span className="text-base-content/70">Initial Investment:</span>
                  <span className="font-bold text-lg text-primary">₹{details.initialInvestment.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Total Contributions:</span>
                  <span className="font-semibold text-info">₹{details.totalContributed.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Total Interest Earned:</span>
                  <span className="font-semibold text-success">₹{details.totalInterest.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Total Taxes Paid:</span>
                  <span className="font-semibold text-error">₹{details.totalTax.toLocaleString()}</span>
                </div>
                <div className="divider"></div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Final Portfolio Value:</span>
                  <span className="font-bold text-lg text-primary">₹{details.finalValue.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Inflation Adjusted Value:</span>
                  <span className="font-semibold text-warning">₹{details.inflationAdjustedValue.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Real Return:</span>
                  <span className="font-semibold text-success">{details.realReturn}%</span>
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
                    onClick={() => setActiveChart('inflation')}
                    className={`btn btn-xs ${activeChart === 'inflation' ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    Inflation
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
                {activeChart === 'inflation' && (
                  <Line data={inflationChartData} options={chartOptions} />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Yearly Breakdown Table */}
      {yearlyBreakdown.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <div className="flex justify-between items-center mb-4">
              <h3 className="card-title text-base">Yearly Breakdown</h3>
              <button
                onClick={() => copyToClipboard(
                  yearlyBreakdown.map(item => 
                    `Year ${item.year}: Balance ₹${item.endingBalance.toLocaleString()}, Interest ₹${item.interest.toLocaleString()}, Taxes ₹${item.taxes.toLocaleString()}`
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
                    <th>Beginning Balance</th>
                    <th>Contributions</th>
                    <th>Interest</th>
                    <th>Taxes</th>
                    <th>Ending Balance</th>
                    <th>Real Value</th>
                  </tr>
                </thead>
                <tbody>
                  {yearlyBreakdown.slice(0, 10).map((item) => (
                    <tr key={item.year}>
                      <td className="font-mono">{item.year}</td>
                      <td className="font-mono">₹{item.beginningBalance.toLocaleString()}</td>
                      <td className="font-mono">₹{item.contributions.toLocaleString()}</td>
                      <td className="font-mono text-success">₹{item.interest.toLocaleString()}</td>
                      <td className="font-mono text-error">₹{item.taxes.toLocaleString()}</td>
                      <td className="font-mono font-bold">₹{item.endingBalance.toLocaleString()}</td>
                      <td className="font-mono text-warning">₹{item.inflationAdjustedBalance.toLocaleString()}</td>
                    </tr>
                  ))}
                  {yearlyBreakdown.length > 10 && (
                    <tr>
                      <td colSpan={7} className="text-center text-base-content/60">
                        ... and {yearlyBreakdown.length - 10} more years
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
          <h3 className="card-title text-base">About Investment Planning</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Investment planning involves projecting how your money will grow over time through compound interest. The key factors are your initial investment, regular contributions, expected returns, time horizon, and the impact of inflation and taxes on your real returns.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Key Concepts:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Compound Interest: Interest earned on interest</li>
                  <li>• Dollar-Cost Averaging: Regular investments over time</li>
                  <li>• Real Return: Return after inflation</li>
                  <li>• Tax Efficiency: Minimizing tax impact</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Investment Tips:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Start early to maximize compound growth</li>
                  <li>• Diversify across different asset classes</li>
                  <li>• Consider tax-advantaged accounts</li>
                  <li>• Regularly review and rebalance</li>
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