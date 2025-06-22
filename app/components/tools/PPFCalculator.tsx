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

interface PPFDetails {
  yearlyContribution: number;
  interestRate: number;
  startYear: number;
  maturityAmount: number;
  totalContribution: number;
  totalInterest: number;
  effectiveRate: number;
  annualizedReturn: number;
  extensionYears: number;
  extendedMaturityAmount: number;
  extendedInterest: number;
}

interface YearBreakdown {
  year: number;
  contribution: number;
  cumulativeContribution: number;
  interest: number;
  balance: number;
  withdrawal: number;
  netBalance: number;
}

export default function PPFCalculator() {
  const [details, setDetails] = useState<PPFDetails>({
    yearlyContribution: 150000,
    interestRate: 7.1,
    startYear: new Date().getFullYear(),
    maturityAmount: 0,
    totalContribution: 0,
    totalInterest: 0,
    effectiveRate: 0,
    annualizedReturn: 0,
    extensionYears: 0,
    extendedMaturityAmount: 0,
    extendedInterest: 0,
  });

  const [breakdown, setBreakdown] = useState<YearBreakdown[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'breakdown'>(null);
  const [activeChart, setActiveChart] = useState<'growth' | 'breakdown'>('growth');
  const [showExtension, setShowExtension] = useState(false);
  const [showWithdrawals, setShowWithdrawals] = useState(false);

  // Calculate PPF maturity and breakdown
  const calculatePPF = () => {
    const {
      yearlyContribution,
      interestRate,
      startYear,
      extensionYears
    } = details;

    const totalYears = 15 + extensionYears;
    const r = interestRate / 100;
    const yearlyBreakdown: YearBreakdown[] = [];
    let balance = 0;
    let totalContribution = 0;
    let totalInterest = 0;

    for (let year = 1; year <= totalYears; year++) {
      const contribution = yearlyContribution;
      totalContribution += contribution;
      
      // Interest is calculated on the balance at the end of previous year
      const interest = balance * r;
      totalInterest += interest;
      
      balance = balance + contribution + interest;
      
      // Allow partial withdrawals from 7th year onwards (50% of balance at end of 4th year)
      let withdrawal = 0;
      if (year >= 7 && year <= 15) {
        const balanceAt4thYear = yearlyContribution * 4 * (1 + r) * (Math.pow(1 + r, 4) - 1) / r;
        withdrawal = Math.min(balanceAt4thYear * 0.5, balance * 0.5);
        balance -= withdrawal;
      }
      
      yearlyBreakdown.push({
        year: startYear + year - 1,
        contribution,
        cumulativeContribution: totalContribution,
        interest,
        balance: balance + withdrawal,
        withdrawal,
        netBalance: balance
      });
    }

    const maturityAmount = balance;
    const effectiveRate = ((maturityAmount - totalContribution) / totalContribution) * 100;
    const annualizedReturn = (Math.pow(maturityAmount / totalContribution, 1 / totalYears) - 1) * 100;

    // Calculate extended maturity if applicable
    let extendedMaturityAmount = maturityAmount;
    let extendedInterest = 0;
    if (extensionYears > 0) {
      for (let year = 16; year <= 15 + extensionYears; year++) {
        const interest = extendedMaturityAmount * r;
        extendedInterest += interest;
        extendedMaturityAmount += interest;
      }
    }

    setDetails(prev => ({
      ...prev,
      maturityAmount: Math.round(maturityAmount * 100) / 100,
      totalContribution: Math.round(totalContribution * 100) / 100,
      totalInterest: Math.round(totalInterest * 100) / 100,
      effectiveRate: Math.round(effectiveRate * 100) / 100,
      annualizedReturn: Math.round(annualizedReturn * 100) / 100,
      extendedMaturityAmount: Math.round(extendedMaturityAmount * 100) / 100,
      extendedInterest: Math.round(extendedInterest * 100) / 100,
    }));
    setBreakdown(yearlyBreakdown);
  };

  useEffect(() => {
    calculatePPF();
  }, [details.yearlyContribution, details.interestRate, details.startYear, details.extensionYears]);

  const copyToClipboard = (content: string, type: 'summary' | 'breakdown') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  const growthChartData = {
    labels: breakdown.map(item => `Year ${item.year}`),
    datasets: [
      {
        label: 'Cumulative Contribution',
        data: breakdown.map(item => item.cumulativeContribution),
        borderColor: 'rgba(54, 162, 235, 1)',
        backgroundColor: 'rgba(54, 162, 235, 0.1)',
        fill: true,
        tension: 0.4
      },
      {
        label: 'Balance',
        data: breakdown.map(item => item.netBalance),
        borderColor: 'rgba(75, 192, 192, 1)',
        backgroundColor: 'rgba(75, 192, 192, 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
  };

  const breakdownChartData = {
    labels: ['Total Contribution', 'Interest', 'Maturity Amount'],
    datasets: [{
      data: [
        details.totalContribution,
        details.totalInterest,
        details.maturityAmount
      ],
      backgroundColor: [
        'rgba(54, 162, 235, 0.8)',
        'rgba(75, 192, 192, 0.8)',
        'rgba(255, 205, 86, 0.8)'
      ],
      borderColor: [
        'rgba(54, 162, 235, 1)',
        'rgba(75, 192, 192, 1)',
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

  const tool = getToolById('ppf-calculator-public-provident-fund');

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                PPF Calculator
              </h2>
              <button
                onClick={() => copyToClipboard(
                  `PPF Calculator Summary\nYearly Contribution: ₹${details.yearlyContribution.toLocaleString()}\nInterest Rate: ${details.interestRate}%\nMaturity Amount: ₹${details.maturityAmount.toLocaleString()}\nTotal Contribution: ₹${details.totalContribution.toLocaleString()}\nTotal Interest: ₹${details.totalInterest.toLocaleString()}\nAnnualized Return: ${details.annualizedReturn}%`,
                  'summary'
                )}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {copied === "summary" ? "Copied!" : "Copy Summary"}
              </button>
            </div>
            <p className="text-sm text-base-content/70">
              Estimate maturity amount and tax-free returns of PPF investment over 15 years
            </p>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Yearly Contribution (₹)</span>
              </label>
              <input
                type="number"
                value={details.yearlyContribution}
                onChange={(e) => setDetails({ ...details, yearlyContribution: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="500"
                max="150000"
                step="500"
              />
              <div className="mt-1 text-xs text-base-content/60">
                Minimum ₹500, Maximum ₹1.5 lakh per year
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
              <div className="mt-1 text-xs text-base-content/60">
                Current PPF rate is 7.1% (compounded yearly)
              </div>
            </div>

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

            <div className="form-control">
              <button
                onClick={() => setShowExtension(!showExtension)}
                className="btn btn-ghost btn-sm justify-start"
              >
                Extension Options
              </button>
            </div>

            {showExtension && (
              <div className="space-y-4 p-4 bg-base-200/50 rounded-lg">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Extension Years</span>
                  </label>
                  <input
                    type="number"
                    value={details.extensionYears}
                    onChange={(e) => setDetails({ ...details, extensionYears: Number(e.target.value) })}
                    className="input input-bordered w-full"
                    min="0"
                    max="5"
                    step="1"
                  />
                  <div className="mt-1 text-xs text-base-content/60">
                    Extend PPF beyond 15 years (0-5 years)
                  </div>
                </div>
              </div>
            )}

            <div className="form-control">
              <button
                onClick={() => setShowWithdrawals(!showWithdrawals)}
                className="btn btn-ghost btn-sm justify-start"
              >
                Withdrawal Rules
              </button>
            </div>

            {showWithdrawals && (
              <div className="p-4 bg-base-200/50 rounded-lg">
                <h4 className="font-medium mb-2">PPF Withdrawal Rules:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Partial withdrawals allowed from 7th year onwards</li>
                  <li>• Maximum withdrawal: 50% of balance at end of 4th year</li>
                  <li>• One withdrawal per financial year</li>
                  <li>• Complete withdrawal only at maturity (15 years)</li>
                </ul>
              </div>
            )}
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">PPF Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Yearly Contribution:</span>
                  <span className="font-bold text-lg text-primary">₹{details.yearlyContribution.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Interest Rate:</span>
                  <span className="font-semibold text-success">{details.interestRate}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Lock-in Period:</span>
                  <span className="font-semibold">15 years</span>
                </div>
                <div className="divider"></div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Total Contribution:</span>
                  <span className="font-semibold text-info">₹{details.totalContribution.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Total Interest:</span>
                  <span className="font-semibold text-success">₹{details.totalInterest.toLocaleString()}</span>
                </div>
                <div className="divider"></div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Maturity Amount:</span>
                  <span className="font-bold text-lg text-primary">₹{details.maturityAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Effective Rate:</span>
                  <span className="font-semibold">{details.effectiveRate}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Annualized Return:</span>
                  <span className="font-semibold text-success">{details.annualizedReturn}%</span>
                </div>
                {details.extensionYears > 0 && (
                  <>
                    <div className="divider"></div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Extended Maturity:</span>
                      <span className="font-semibold text-warning">₹{details.extendedMaturityAmount.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Additional Interest:</span>
                      <span className="font-semibold text-success">₹{details.extendedInterest.toLocaleString()}</span>
                    </div>
                  </>
                )}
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
                    `Year ${item.year}: Contribution ₹${item.contribution.toLocaleString()}, Balance ₹${item.netBalance.toLocaleString()}, Interest ₹${item.interest.toLocaleString()}`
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
                    <th>Contribution</th>
                    <th>Cumulative Contribution</th>
                    <th>Interest</th>
                    <th>Balance</th>
                    <th>Withdrawal</th>
                    <th>Net Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {breakdown.map((item) => (
                    <tr key={item.year}>
                      <td className="font-mono">{item.year}</td>
                      <td className="font-mono">₹{item.contribution.toLocaleString()}</td>
                      <td className="font-mono">₹{item.cumulativeContribution.toLocaleString()}</td>
                      <td className="font-mono text-success">₹{item.interest.toLocaleString()}</td>
                      <td className="font-mono">₹{item.balance.toLocaleString()}</td>
                      <td className="font-mono text-warning">₹{item.withdrawal.toLocaleString()}</td>
                      <td className="font-mono font-bold">₹{item.netBalance.toLocaleString()}</td>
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
          <h3 className="card-title text-base">About Public Provident Fund (PPF)</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              PPF is a government-backed long-term savings scheme with a 15-year lock-in period. It offers tax-free returns and is considered one of the safest investment options. PPF accounts can be extended in blocks of 5 years after the initial 15-year period.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">PPF Features:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• 15-year lock-in period</li>
                  <li>• Tax-free returns (EET)</li>
                  <li>• Minimum ₹500, Maximum ₹1.5L/year</li>
                  <li>• Compounded yearly</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Benefits:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Tax deduction under Section 80C</li>
                  <li>• Tax-free interest and maturity</li>
                  <li>• Government guarantee</li>
                  <li>• Partial withdrawals from 7th year</li>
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