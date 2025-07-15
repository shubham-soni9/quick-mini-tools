"use client";

import { useState, useEffect } from 'react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import AmountInWords from '@/app/components/AmountInWords';
import CurrencySelector from '@/app/components/CurrencySelector';
import { getCurrencySymbol } from '@/app/components/utils/currencyUtils';

interface RDDetails {
  monthlyDeposit: number;
  interestRate: number;
  tenure: number;
  tenureType: 'years' | 'months';
  maturityAmount: number;
  totalDeposits: number;
  totalInterest: number;
  effectiveRate: number;
  compoundingFrequency: 'monthly' | 'quarterly' | 'half-yearly' | 'yearly';
}

interface RDProgressRow {
  month: number;
  deposit: number;
  interest: number;
  balance: number;
  cumulativeInterest: number;
}

export default function RDCalculator() {
  const [rdDetails, setRdDetails] = useState<RDDetails>({
    monthlyDeposit: 10000,
    interestRate: 7.5,
    tenure: 5,
    tenureType: 'years',
    maturityAmount: 0,
    totalDeposits: 0,
    totalInterest: 0,
    effectiveRate: 0,
    compoundingFrequency: 'quarterly'
  });

  const [rdProgress, setRdProgress] = useState<RDProgressRow[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'schedule'>(null);
  const [activeChart, setActiveChart] = useState<'breakdown' | 'growth' | 'balance' | 'yearly'>('breakdown');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [showDownloadOptions, setShowDownloadOptions] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);
  const [displayedMonths, setDisplayedMonths] = useState(12);
  const [selectedCurrency, setSelectedCurrency] = useState('INR');

  // Calculate RD maturity amount
  const calculateRD = (monthlyDeposit: number, rate: number, tenure: number, compounding: string): number => {
    const totalMonths = tenure;
    const monthlyRate = rate / 12 / 100;
    const compoundingMonths = getCompoundingMonths(compounding);
    
    let maturityAmount = 0;
    
    for (let month = 1; month <= totalMonths; month++) {
      const monthsToMaturity = totalMonths - month + 1;
      const effectiveMonths = Math.floor(monthsToMaturity / compoundingMonths) * compoundingMonths;
      const interest = monthlyDeposit * Math.pow(1 + monthlyRate * compoundingMonths, effectiveMonths / compoundingMonths) - monthlyDeposit;
      maturityAmount += monthlyDeposit + interest;
    }
    
    return Math.round(maturityAmount * 100) / 100;
  };

  // Get compounding frequency in months
  const getCompoundingMonths = (frequency: string): number => {
    switch (frequency) {
      case 'monthly': return 1;
      case 'quarterly': return 3;
      case 'half-yearly': return 6;
      case 'yearly': return 12;
      default: return 3;
    }
  };

  // Calculate RD progress schedule
  const calculateRDProgress = (monthlyDeposit: number, rate: number, tenure: number, compounding: string): RDProgressRow[] => {
    const totalMonths = tenure;
    const monthlyRate = rate / 12 / 100;
    const compoundingMonths = getCompoundingMonths(compounding);
    const schedule: RDProgressRow[] = [];
    
    let runningBalance = 0;
    let cumulativeInterest = 0;
    
    for (let month = 1; month <= totalMonths; month++) {
      runningBalance += monthlyDeposit;
      
      // Calculate interest for this month
      let monthlyInterest = 0;
      if (month % compoundingMonths === 0) {
        monthlyInterest = runningBalance * monthlyRate * compoundingMonths;
        runningBalance += monthlyInterest;
        cumulativeInterest += monthlyInterest;
      }
      
      schedule.push({
        month,
        deposit: monthlyDeposit,
        interest: Math.round(monthlyInterest * 100) / 100,
        balance: Math.round(runningBalance * 100) / 100,
        cumulativeInterest: Math.round(cumulativeInterest * 100) / 100
      });
    }
    
    return schedule;
  };

  // Calculate effective annual rate
  const calculateEffectiveRate = (nominalRate: number, compounding: string): number => {
    const compoundingMonths = getCompoundingMonths(compounding);
    const effectiveRate = Math.pow(1 + nominalRate / 100 / compoundingMonths, compoundingMonths) - 1;
    return Math.round(effectiveRate * 100 * 100) / 100;
  };

  // Process RD calculation
  const calculateRDValue = () => {
    const tenureInMonths = rdDetails.tenureType === 'years' ? rdDetails.tenure * 12 : rdDetails.tenure;
    const maturityAmount = calculateRD(rdDetails.monthlyDeposit, rdDetails.interestRate, tenureInMonths, rdDetails.compoundingFrequency);
    const totalDeposits = rdDetails.monthlyDeposit * tenureInMonths;
    const totalInterest = maturityAmount - totalDeposits;
    const effectiveRate = calculateEffectiveRate(rdDetails.interestRate, rdDetails.compoundingFrequency);
    
    const progress = calculateRDProgress(rdDetails.monthlyDeposit, rdDetails.interestRate, tenureInMonths, rdDetails.compoundingFrequency);
    
    setRdDetails(prev => ({
      ...prev,
      maturityAmount,
      totalDeposits,
      totalInterest,
      effectiveRate
    }));
    
    setRdProgress(progress);
    setIsCalculated(true);
    setDisplayedMonths(12);
  };

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'schedule') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Download as CSV
  const downloadCSV = () => {
    const headers = 'Month,Monthly Deposit (₹),Interest (₹),Balance (₹),Cumulative Interest (₹)\n';
    const csvContent = headers + rdProgress.map(row => 
      `${row.month},${row.deposit},${row.interest},${row.balance},${row.cumulativeInterest}`
    ).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rd-schedule-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Download as Excel (XLSX)
  const downloadExcel = () => {
    const excelContent = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
        <head>
          <meta charset="UTF-8">
          <title>RD Calculator Schedule</title>
          <style>
            table { border-collapse: collapse; width: 100%; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background-color: #f2f2f2; font-weight: bold; }
            .summary { margin-bottom: 20px; }
          </style>
        </head>
        <body>
          <div class="summary">
            <h2>RD Calculator Summary</h2>
            <table>
              <tr><td>Monthly Deposit:</td><td>₹${rdDetails.monthlyDeposit.toLocaleString()}</td></tr>
              <tr><td>Interest Rate:</td><td>${rdDetails.interestRate}%</td></tr>
              <tr><td>Tenure:</td><td>${rdDetails.tenure} ${rdDetails.tenureType}</td></tr>
              <tr><td>Maturity Amount:</td><td>₹${rdDetails.maturityAmount.toLocaleString()}</td></tr>
              <tr><td>Total Deposits:</td><td>₹${rdDetails.totalDeposits.toLocaleString()}</td></tr>
              <tr><td>Total Interest:</td><td>₹${rdDetails.totalInterest.toLocaleString()}</td></tr>
            </table>
          </div>
          <h2>RD Progress Schedule</h2>
          <table>
            <thead>
              <tr>
                <th>Month</th>
                <th>Monthly Deposit (₹)</th>
                <th>Interest (₹)</th>
                <th>Balance (₹)</th>
                <th>Cumulative Interest (₹)</th>
              </tr>
            </thead>
            <tbody>
              ${rdProgress.map(row => `
                <tr>
                  <td>${row.month}</td>
                  <td>${row.deposit.toLocaleString()}</td>
                  <td>${row.interest.toLocaleString()}</td>
                  <td>${row.balance.toLocaleString()}</td>
                  <td>${row.cumulativeInterest.toLocaleString()}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </body>
      </html>
    `;
    
    const blob = new Blob([excelContent], { type: 'application/vnd.ms-excel' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rd-schedule-${new Date().toISOString().split('T')[0]}.xls`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Clear all
  const clearAll = () => {
    setRdDetails({
      monthlyDeposit: 0,
      interestRate: 0,
      tenure: 1,
      tenureType: 'years',
      maturityAmount: 0,
      totalDeposits: 0,
      totalInterest: 0,
      effectiveRate: 0,
      compoundingFrequency: 'quarterly'
    });
    setRdProgress([]);
    setIsCalculated(false);
    setDisplayedMonths(12);
  };

  // Prepare data for charts
  const breakdownData = [
    { name: 'Total Deposits', value: rdDetails.totalDeposits },
    { name: 'Interest Earned', value: rdDetails.totalInterest }
  ];

  const COLORS = ['#0088FE', '#00C49F'];

  // Prepare growth data
  const growthData = rdProgress.map(row => ({
    month: row.month,
    balance: row.balance,
    deposits: row.deposit * row.month,
    interest: row.cumulativeInterest
  }));

  // Prepare balance data
  const balanceData = rdProgress.map(row => ({
    month: row.month,
    balance: row.balance
  }));

  // Prepare yearly breakdown data
  const yearlyBreakdown = [];
  if (rdProgress.length > 0) {
    const totalYears = Math.ceil(rdProgress.length / 12);
    for (let year = 1; year <= totalYears; year++) {
      const startMonth = (year - 1) * 12;
      const endMonth = Math.min(year * 12, rdProgress.length);
      
      let deposits = 0;
      let interest = 0;
      
      for (let i = startMonth; i < endMonth; i++) {
        deposits += rdProgress[i].deposit;
        interest += rdProgress[i].interest;
      }
      
      yearlyBreakdown.push({
        year: `Year ${year}`,
        deposits: Math.round(deposits),
        interest: Math.round(interest),
        total: Math.round(deposits + interest)
      });
    }
  }

  // Custom tooltips
  const GrowthTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ dataKey: string; value: number }>; label?: string }) => {
    if (active && payload && payload.length) {
      const balance = payload.find((item: { dataKey: string; }) => item.dataKey === 'balance')?.value;
      const deposits = payload.find((item: { dataKey: string; }) => item.dataKey === 'deposits')?.value;
      const interest = payload.find((item: { dataKey: string; }) => item.dataKey === 'interest')?.value;
      
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Month {label}</p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-blue-500 mr-1"></span>
            Balance: <span className="font-medium">₹{balance?.toLocaleString()}</span>
          </p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-green-500 mr-1"></span>
            Deposits: <span className="font-medium">₹{deposits?.toLocaleString()}</span>
          </p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-orange-500 mr-1"></span>
            Interest: <span className="font-medium">₹{interest?.toLocaleString()}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const BalanceTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Month {label}</p>
          <p className="text-sm">
            Balance: <span className="font-medium">₹{payload[0].value.toLocaleString()}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const YearlyTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ dataKey: string; value: number }>; label?: string }) => {
    if (active && payload && payload.length) {
      const deposits = payload.find((item: { dataKey: string; }) => item.dataKey === 'deposits')?.value;
      const interest = payload.find((item: { dataKey: string; }) => item.dataKey === 'interest')?.value;
      const total = deposits + interest;
      
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-blue-500 mr-1"></span>
            Deposits: <span className="font-medium">₹{deposits?.toLocaleString()}</span>
          </p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-orange-500 mr-1"></span>
            Interest: <span className="font-medium">₹{interest?.toLocaleString()}</span>
          </p>
          <p className="text-sm mt-1">
            Total: <span className="font-medium">₹{total?.toLocaleString()}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-3">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            {/* Monthly Deposit and Interest Rate */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="w-full lg:w-3/4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Monthly Deposit</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={rdDetails.monthlyDeposit}
                    onChange={(e) => setRdDetails({ ...rdDetails, monthlyDeposit: Number(e.target.value) })}
                    placeholder="Enter monthly deposit amount"
                    className="input input-bordered w-full"
                    min="0"
                    step="100"
                  />
                  <AmountInWords amount={rdDetails.monthlyDeposit} currency={selectedCurrency} />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Amount you will deposit every month
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Interest Rate (% per annum)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={rdDetails.interestRate}
                    onChange={(e) => setRdDetails({ ...rdDetails, interestRate: Number(e.target.value) })}
                    placeholder="Enter interest rate"
                    className="input input-bordered w-full"
                    min="0"
                    max="20"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Annual interest rate offered by the bank
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Currency Selector */}
            <CurrencySelector
              selectedCurrency={selectedCurrency}
              onCurrencyChange={setSelectedCurrency}
            />

            {/* Tenure */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">RD Tenure</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={rdDetails.tenure}
                  onChange={(e) => setRdDetails({ ...rdDetails, tenure: Number(e.target.value) })}
                  placeholder="Enter tenure"
                  className="input input-bordered flex-1"
                  min="1"
                  max={rdDetails.tenureType === 'years' ? '10' : '120'}
                />
                <select
                  value={rdDetails.tenureType}
                  onChange={(e) => setRdDetails({ ...rdDetails, tenureType: e.target.value as 'years' | 'months' })}
                  className="select select-bordered"
                >
                  <option value="years">Years</option>
                  <option value="months">Months</option>
                </select>
              </div>
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Duration of your RD account
                </span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Monthly Deposit: ₹${rdDetails.monthlyDeposit.toLocaleString()}\nMaturity Amount: ₹${rdDetails.maturityAmount.toLocaleString()}\nTotal Deposits: ₹${rdDetails.totalDeposits.toLocaleString()}\nTotal Interest: ₹${rdDetails.totalInterest.toLocaleString()}`,
                  'summary'
                )}
                disabled={rdDetails.maturityAmount === 0}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>Copy Summary</span>
              </button>
              <button
                onClick={clearAll}
                className="btn btn-outline btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                <span className="hidden sm:inline">Clear</span>
              </button>
            </div>

            {/* Advanced Options */}
            <div className="form-control">
              <button
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="btn btn-ghost btn-sm justify-start"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
                Advanced Options
              </button>
            </div>

            {showAdvanced && (
              <div className="space-y-4 p-4 bg-base-200/50 rounded-lg">
                {/* Compounding Frequency */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Compounding Frequency</span>
                  </label>
                  <select
                    value={rdDetails.compoundingFrequency}
                    onChange={(e) => setRdDetails({ ...rdDetails, compoundingFrequency: e.target.value as 'monthly' | 'quarterly' | 'half-yearly' | 'yearly' })}
                    className="select select-bordered w-full"
                    className="select select-bordered w-full"
                  >
                    <option value="monthly">Monthly</option>
                    <option value="quarterly">Quarterly</option>
                    <option value="half-yearly">Half-Yearly</option>
                    <option value="yearly">Yearly</option>
                  </select>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      How often interest is calculated and added to your RD
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Results Section - Right Side */}
        <div className="space-y-3">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button
                onClick={calculateRDValue}
                className="btn btn-primary w-full btn-lg"
                disabled={rdDetails.monthlyDeposit <= 0 || rdDetails.interestRate <= 0 || rdDetails.tenure <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate RD
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter RD details and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* RD Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">RD Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Maturity Amount:</span>
                    <span className="font-bold text-lg text-primary">{getCurrencySymbol(selectedCurrency)}{rdDetails.maturityAmount.toLocaleString()}</span>
                  </div>
                  <AmountInWords amount={rdDetails.maturityAmount} currency={selectedCurrency} />
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Deposits:</span>
                    <span className="font-semibold">{getCurrencySymbol(selectedCurrency)}{rdDetails.totalDeposits.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Interest:</span>
                    <span className="font-semibold text-success">{getCurrencySymbol(selectedCurrency)}{rdDetails.totalInterest.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Effective Rate:</span>
                    <span className="font-semibold text-warning">{rdDetails.effectiveRate}%</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Tenure:</span>
                    <span className="font-semibold">
                      {rdDetails.tenure} {rdDetails.tenureType}
                      {rdDetails.tenureType === 'years' && rdDetails.tenure > 1 ? 's' : ''}
                      {rdDetails.tenureType === 'months' && rdDetails.tenure > 1 ? 's' : ''}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Deposits:</span>
                    <span className="font-semibold">
                      {rdDetails.tenureType === 'years' ? rdDetails.tenure * 12 : rdDetails.tenure} months
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="card-title text-base">Visual Analysis</h3>
                  <div className="flex gap-1">
                    <button
                      onClick={() => setActiveChart('breakdown')}
                      className={`btn btn-xs ${activeChart === 'breakdown' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Breakdown
                    </button>
                    <button
                      onClick={() => setActiveChart('growth')}
                      className={`btn btn-xs ${activeChart === 'growth' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Growth
                    </button>
                    <button
                      onClick={() => setActiveChart('balance')}
                      className={`btn btn-xs ${activeChart === 'balance' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Balance
                    </button>
                    <button
                      onClick={() => setActiveChart('yearly')}
                      className={`btn btn-xs ${activeChart === 'yearly' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Yearly
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {activeChart === 'breakdown' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={breakdownData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                        >
                          {breakdownData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip 
                          formatter={(value) => [`₹${Number(value).toLocaleString()}`, '']}
                        />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'growth' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={growthData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis 
                          tickFormatter={(value) => `₹${(value / 100000).toFixed(1)}L`}
                        />
                        <Tooltip content={<GrowthTooltip />} />
                        <Area type="monotone" dataKey="balance" stackId="1" stroke="#0088FE" fill="#0088FE" />
                        <Area type="monotone" dataKey="deposits" stackId="1" stroke="#00C49F" fill="#00C49F" />
                        <Area type="monotone" dataKey="interest" stackId="1" stroke="#FF8042" fill="#FF8042" />
                        <Legend />
                      </AreaChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'balance' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={balanceData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis 
                          tickFormatter={(value) => `₹${(value / 100000).toFixed(1)}L`}
                        />
                        <Tooltip content={<BalanceTooltip />} />
                        <Line type="monotone" dataKey="balance" stroke="#8884d8" strokeWidth={2} dot={false} />
                        <Legend />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'yearly' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={yearlyBreakdown}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="year" />
                        <YAxis 
                          tickFormatter={(value) => `₹${(value / 100000).toFixed(1)}L`}
                        />
                        <Tooltip content={<YearlyTooltip />} />
                        <Legend />
                        <Bar dataKey="deposits" stackId="a" fill="#0088FE" name="Deposits" />
                        <Bar dataKey="interest" stackId="a" fill="#FF8042" name="Interest" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Quick Actions - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Quick Actions</h3>
                <div className="space-y-2">
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setShowDownloadOptions(!showDownloadOptions)}
                      disabled={rdProgress.length === 0}
                      className="btn btn-outline btn-sm"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      Download Schedule
                    </button>
                    <button
                      onClick={() => copyToClipboard(
                        rdProgress.map(row => 
                          `Month ${row.month}: Deposit ₹${row.deposit}, Interest ₹${row.interest}, Balance ₹${row.balance}`
                        ).join('\n'),
                        'schedule'
                      )}
                      disabled={rdProgress.length === 0}
                      className="btn btn-outline btn-sm"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      Copy Schedule
                    </button>
                  </div>
                  
                  {/* Download Options */}
                  {showDownloadOptions && (
                    <div className="p-3 bg-base-200/50 rounded-lg space-y-2">
                      <p className="text-sm font-medium text-base-content/80">Choose format:</p>
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={downloadCSV}
                          className="btn btn-sm btn-ghost text-success hover:text-success-focus"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          CSV
                        </button>
                        <button
                          onClick={downloadExcel}
                          className="btn btn-sm btn-ghost text-info hover:text-info-focus"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          Excel
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* RD Progress Schedule */}
      {isCalculated && rdProgress.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">RD Progress Schedule</h3>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Month</th>
                    <th>Monthly Deposit (₹)</th>
                    <th>Interest (₹)</th>
                    <th>Balance (₹)</th>
                    <th>Cumulative Interest (₹)</th>
                  </tr>
                </thead>
                <tbody>
                  {rdProgress.slice(0, displayedMonths).map((row) => (
                    <tr key={row.month}>
                      <td className="font-mono">{row.month}</td>
                      <td className="font-mono">{row.deposit.toLocaleString()}</td>
                      <td className="font-mono">{row.interest.toLocaleString()}</td>
                      <td className="font-mono">{row.balance.toLocaleString()}</td>
                      <td className="font-mono">{row.cumulativeInterest.toLocaleString()}</td>
                    </tr>
                  ))}
                  {rdProgress.length > displayedMonths && (
                    <tr>
                      <td colSpan={5} className="text-center text-base-content/60">
                        ... and {rdProgress.length - displayedMonths} more months
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <div className="mt-4 text-center">
              {rdProgress.length > displayedMonths ? (
                <button
                  onClick={() => setDisplayedMonths(Math.min(displayedMonths + 20, rdProgress.length))}
                  className="btn btn-outline btn-sm"
                >
                  Show {Math.min(20, rdProgress.length - displayedMonths)} More Months
                </button>
              ) : (
                <div className="text-sm text-base-content/60">
                  All {rdProgress.length} months displayed
                </div>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
