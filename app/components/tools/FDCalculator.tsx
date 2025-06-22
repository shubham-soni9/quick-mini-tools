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

interface FDDetails {
  principal: number;
  interestRate: number;
  tenure: number;
  tenureType: 'days' | 'months' | 'years';
  interestPayout: 'monthly' | 'quarterly' | 'half-yearly' | 'yearly' | 'maturity';
  seniorCitizen: boolean;
  tdsRate: number;
  maturityAmount: number;
  totalInterest: number;
  effectiveRate: number;
  tdsAmount: number;
  netInterest: number;
  netMaturityAmount: number;
  annualizedReturn: number;
}

interface InterestBreakdown {
  period: number;
  principal: number;
  interest: number;
  cumulativeInterest: number;
  totalValue: number;
  tds: number;
  netInterest: number;
}

export default function FDCalculator() {
  const [details, setDetails] = useState<FDDetails>({
    principal: 100000,
    interestRate: 7.5,
    tenure: 1,
    tenureType: 'years',
    interestPayout: 'maturity',
    seniorCitizen: false,
    tdsRate: 10,
    maturityAmount: 0,
    totalInterest: 0,
    effectiveRate: 0,
    tdsAmount: 0,
    netInterest: 0,
    netMaturityAmount: 0,
    annualizedReturn: 0,
  });

  const [interestBreakdown, setInterestBreakdown] = useState<InterestBreakdown[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'breakdown'>(null);
  const [activeChart, setActiveChart] = useState<'growth' | 'breakdown' | 'comparison'>('growth');
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Calculate FD returns
  const calculateFD = () => {
    const {
      principal,
      interestRate,
      tenure,
      tenureType,
      interestPayout,
      seniorCitizen,
      tdsRate
    } = details;

    // Convert tenure to days
    let tenureInDays = 0;
    if (tenureType === 'days') {
      tenureInDays = tenure;
    } else if (tenureType === 'months') {
      tenureInDays = tenure * 30;
    } else {
      tenureInDays = tenure * 365;
    }

    // Calculate effective interest rate for senior citizens
    const effectiveInterestRate = seniorCitizen ? interestRate + 0.5 : interestRate;
    
    // Calculate interest based on payout frequency
    let totalInterest = 0;
    let maturityAmount = 0;
    const breakdown: InterestBreakdown[] = [];
    
    if (interestPayout === 'maturity') {
      // Simple interest for maturity payout
      totalInterest = (principal * effectiveInterestRate * tenureInDays) / (365 * 100);
      maturityAmount = principal + totalInterest;
      
      // Add single breakdown entry
      breakdown.push({
        period: 1,
        principal,
        interest: totalInterest,
        cumulativeInterest: totalInterest,
        totalValue: maturityAmount,
        tds: 0,
        netInterest: totalInterest
      });
    } else {
      // Compound interest for periodic payouts
      let currentPrincipal = principal;
      let cumulativeInterest = 0;
      
      // Determine payout frequency in days
      let payoutDays = 0;
      if (interestPayout === 'monthly') {
        payoutDays = 30;
      } else if (interestPayout === 'quarterly') {
        payoutDays = 90;
      } else if (interestPayout === 'half-yearly') {
        payoutDays = 180;
      } else if (interestPayout === 'yearly') {
        payoutDays = 365;
      }
      
      // Calculate compound interest
      const periods = Math.ceil(tenureInDays / payoutDays);
      const ratePerPeriod = (effectiveInterestRate * payoutDays) / (365 * 100);
      
      for (let i = 1; i <= periods; i++) {
        const periodInterest = currentPrincipal * ratePerPeriod;
        cumulativeInterest += periodInterest;
        
        // For periodic payouts, principal grows with interest
        currentPrincipal = principal + cumulativeInterest;
        
        const totalValue = principal + cumulativeInterest;
        const tds = periodInterest * (tdsRate / 100);
        const netInterest = periodInterest - tds;
        
        breakdown.push({
          period: i,
          principal: currentPrincipal,
          interest: periodInterest,
          cumulativeInterest,
          totalValue,
          tds,
          netInterest
        });
      }
      
      totalInterest = cumulativeInterest;
      maturityAmount = principal + totalInterest;
    }
    
    // Calculate TDS
    const tdsAmount = totalInterest * (tdsRate / 100);
    const netInterest = totalInterest - tdsAmount;
    const netMaturityAmount = principal + netInterest;
    
    // Calculate effective rate and annualized return
    const effectiveRate = ((maturityAmount - principal) / principal) * 100;
    const annualizedReturn = (Math.pow(maturityAmount / principal, 365 / tenureInDays) - 1) * 100;
    
    setDetails(prev => ({
      ...prev,
      maturityAmount: Math.round(maturityAmount * 100) / 100,
      totalInterest: Math.round(totalInterest * 100) / 100,
      effectiveRate: Math.round(effectiveRate * 100) / 100,
      tdsAmount: Math.round(tdsAmount * 100) / 100,
      netInterest: Math.round(netInterest * 100) / 100,
      netMaturityAmount: Math.round(netMaturityAmount * 100) / 100,
      annualizedReturn: Math.round(annualizedReturn * 100) / 100,
    }));
    
    setInterestBreakdown(breakdown);
  };

  // Auto-calculate when inputs change
  useEffect(() => {
    calculateFD();
  }, [details.principal, details.interestRate, details.tenure, details.tenureType, details.interestPayout, details.seniorCitizen, details.tdsRate]);

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'breakdown') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Chart data
  const growthChartData = {
    labels: interestBreakdown.map(item => `Period ${item.period}`),
    datasets: [
      {
        label: 'Principal',
        data: interestBreakdown.map(item => details.principal),
        borderColor: 'rgba(54, 162, 235, 1)',
        backgroundColor: 'rgba(54, 162, 235, 0.1)',
        fill: true,
        tension: 0.4
      },
      {
        label: 'Total Value',
        data: interestBreakdown.map(item => item.totalValue),
        borderColor: 'rgba(75, 192, 192, 1)',
        backgroundColor: 'rgba(75, 192, 192, 0.1)',
        fill: true,
        tension: 0.4
      },
      {
        label: 'Net Value (After TDS)',
        data: interestBreakdown.map(item => details.principal + item.netInterest),
        borderColor: 'rgba(255, 99, 132, 1)',
        backgroundColor: 'rgba(255, 99, 132, 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
  };

  const breakdownChartData = {
    labels: ['Principal', 'Interest', 'TDS', 'Net Interest'],
    datasets: [{
      data: [
        details.principal,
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

  const comparisonChartData = {
    labels: ['Regular FD', 'Senior Citizen FD'],
    datasets: [{
      label: 'Interest Rate',
      data: [details.interestRate, details.seniorCitizen ? details.interestRate + 0.5 : details.interestRate],
      backgroundColor: [
        'rgba(54, 162, 235, 0.8)',
        'rgba(255, 99, 132, 0.8)'
      ],
      borderColor: [
        'rgba(54, 162, 235, 1)',
        'rgba(255, 99, 132, 1)'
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

  const tool = getToolById('fd-calculator-fixed-deposit-online');

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                FD Calculator
              </h2>
              <button
                onClick={() => copyToClipboard(
                  `FD Calculator Summary\nPrincipal: ₹${details.principal.toLocaleString()}\nInterest Rate: ${details.interestRate}%\nTenure: ${details.tenure} ${details.tenureType}\nMaturity Amount: ₹${details.maturityAmount.toLocaleString()}\nTotal Interest: ₹${details.totalInterest.toLocaleString()}\nNet Interest (After TDS): ₹${details.netInterest.toLocaleString()}\nAnnualized Return: ${details.annualizedReturn}%`,
                  'summary'
                )}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {copied === "summary" ? "Copied!" : "Copy Summary"}
              </button>
            </div>
            <p className="text-sm text-base-content/70">
              Determine maturity amount and interest earned on fixed deposits with different tenures
            </p>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Principal Amount (₹)</span>
              </label>
              <input
                type="number"
                value={details.principal}
                onChange={(e) => setDetails({ ...details, principal: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="1000"
                step="1000"
              />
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
                max="20"
                step="0.1"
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
                  max={details.tenureType === 'days' ? '3650' : details.tenureType === 'months' ? '120' : '10'}
                />
                <select
                  value={details.tenureType}
                  onChange={(e) => setDetails({ ...details, tenureType: e.target.value as any })}
                  className="select select-bordered"
                >
                  <option value="days">Days</option>
                  <option value="months">Months</option>
                  <option value="years">Years</option>
                </select>
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Interest Payout Frequency</span>
              </label>
              <select
                value={details.interestPayout}
                onChange={(e) => setDetails({ ...details, interestPayout: e.target.value as any })}
                className="select select-bordered w-full"
              >
                <option value="maturity">At Maturity</option>
                <option value="monthly">Monthly</option>
                <option value="quarterly">Quarterly</option>
                <option value="half-yearly">Half-Yearly</option>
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
              <h3 className="card-title text-base">FD Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Principal Amount:</span>
                  <span className="font-bold text-lg text-primary">₹{details.principal.toLocaleString()}</span>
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
                  <span className="text-base-content/70">Tenure:</span>
                  <span className="font-semibold">{details.tenure} {details.tenureType}</span>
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
                  <button
                    onClick={() => setActiveChart('comparison')}
                    className={`btn btn-xs ${activeChart === 'comparison' ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    Comparison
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
                {activeChart === 'comparison' && (
                  <Doughnut data={comparisonChartData} options={chartOptions} />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interest Breakdown Table */}
      {interestBreakdown.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <div className="flex justify-between items-center mb-4">
              <h3 className="card-title text-base">Interest Breakdown</h3>
              <button
                onClick={() => copyToClipboard(
                  interestBreakdown.map(item => 
                    `Period ${item.period}: Interest ₹${item.interest.toLocaleString()}, Total Value ₹${item.totalValue.toLocaleString()}, Net Interest ₹${item.netInterest.toLocaleString()}`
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
                    <th>Period</th>
                    <th>Principal</th>
                    <th>Interest</th>
                    <th>Cumulative Interest</th>
                    <th>Total Value</th>
                    <th>TDS</th>
                    <th>Net Interest</th>
                  </tr>
                </thead>
                <tbody>
                  {interestBreakdown.map((item) => (
                    <tr key={item.period}>
                      <td className="font-mono">{item.period}</td>
                      <td className="font-mono">₹{item.principal.toLocaleString()}</td>
                      <td className="font-mono text-success">₹{item.interest.toLocaleString()}</td>
                      <td className="font-mono">₹{item.cumulativeInterest.toLocaleString()}</td>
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
          <h3 className="card-title text-base">About Fixed Deposits (FD)</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Fixed Deposits are a popular investment option where you deposit a lump sum amount for a fixed period at a predetermined interest rate. FDs offer guaranteed returns and are considered one of the safest investment options. They are ideal for conservative investors who want stable returns with minimal risk.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">FD Features:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Guaranteed returns at fixed rates</li>
                  <li>• Flexible tenure options</li>
                  <li>• Multiple interest payout frequencies</li>
                  <li>• Higher rates for senior citizens</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Interest Payout Options:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• At Maturity: Interest paid at the end</li>
                  <li>• Monthly: Interest paid every month</li>
                  <li>• Quarterly: Interest paid every 3 months</li>
                  <li>• Half-Yearly: Interest paid every 6 months</li>
                  <li>• Yearly: Interest paid annually</li>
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