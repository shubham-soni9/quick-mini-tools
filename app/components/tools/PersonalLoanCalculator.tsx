"use client";

import { useState, useEffect } from 'react';
import { getToolById } from '../tools-categories';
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
import AmountInWords from '../AmountInWords';
import CurrencySelector from '../CurrencySelector';
import { getCurrencySymbol } from '../utils/currencyUtils';

interface LoanDetails {
  principal: number;
  interestRate: number;
  tenure: number;
  tenureType: 'years' | 'months';
  emi: number;
  totalInterest: number;
  totalAmount: number;
  processingFee: number;
  processingFeeType: 'percentage' | 'fixed';
  processingFeeAmount: number;
  effectiveRate: number;
}

interface AmortizationRow {
  month: number;
  emi: number;
  principal: number;
  interest: number;
  remainingBalance: number;
}

export default function PersonalLoanCalculator() {
  const [loanDetails, setLoanDetails] = useState<LoanDetails>({
    principal: 5000000, // 50 lakh
    interestRate: 9,
    tenure: 20,
    tenureType: 'years',
    emi: 0,
    totalInterest: 0,
    totalAmount: 0,
    processingFee: 0,
    processingFeeType: 'percentage',
    processingFeeAmount: 0,
    effectiveRate: 0
  });

  const [amortizationSchedule, setAmortizationSchedule] = useState<AmortizationRow[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'schedule'>(null);
  const [activeChart, setActiveChart] = useState<'breakdown' | 'payment' | 'balance' | 'yearly'>('breakdown');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [showDownloadOptions, setShowDownloadOptions] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);
  const [displayedMonths, setDisplayedMonths] = useState(10);
  const [selectedCurrency, setSelectedCurrency] = useState('INR');

  // Calculate EMI using the formula: EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)
  const calculateEMI = (principal: number, rate: number, tenure: number): number => {
    const monthlyRate = rate / 12 / 100;
    const totalMonths = tenure;
    
    if (monthlyRate === 0) return principal / totalMonths;
    
    const emi = principal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths) / 
                (Math.pow(1 + monthlyRate, totalMonths) - 1);
    
    return Math.round(emi * 100) / 100;
  };

  // Calculate amortization schedule
  const calculateAmortizationSchedule = (principal: number, rate: number, tenure: number): AmortizationRow[] => {
    const monthlyRate = rate / 12 / 100;
    const emi = calculateEMI(principal, rate, tenure);
    const schedule: AmortizationRow[] = [];
    
    let remainingBalance = principal;
    
    for (let month = 1; month <= tenure; month++) {
      const interest = remainingBalance * monthlyRate;
      const principalPaid = emi - interest;
      remainingBalance = remainingBalance - principalPaid;
      
      schedule.push({
        month,
        emi: Math.round(emi * 100) / 100,
        principal: Math.round(principalPaid * 100) / 100,
        interest: Math.round(interest * 100) / 100,
        remainingBalance: Math.max(0, Math.round(remainingBalance * 100) / 100)
      });
    }
    
    return schedule;
  };

  // Calculate effective interest rate including processing fees
  const calculateEffectiveRate = (principal: number, totalInterest: number, processingFee: number, tenure: number): number => {
    const totalCost = totalInterest + processingFee;
    const effectiveRate = (totalCost / principal) * (12 / tenure) * 100;
    return Math.round(effectiveRate * 100) / 100;
  };

  // Process loan calculation
  const calculateLoan = () => {
    const tenureInMonths = loanDetails.tenureType === 'years' ? loanDetails.tenure * 12 : loanDetails.tenure;
    const emi = calculateEMI(loanDetails.principal, loanDetails.interestRate, tenureInMonths);
    const totalAmount = emi * tenureInMonths;
    const totalInterest = totalAmount - loanDetails.principal;
    
    const processingFeeAmount = loanDetails.processingFeeType === 'percentage' 
      ? (loanDetails.principal * loanDetails.processingFee / 100)
      : loanDetails.processingFee;
    
    const effectiveRate = calculateEffectiveRate(loanDetails.principal, totalInterest, processingFeeAmount, tenureInMonths);
    
    const schedule = calculateAmortizationSchedule(loanDetails.principal, loanDetails.interestRate, tenureInMonths);
    
    setLoanDetails(prev => ({
      ...prev,
      emi,
      totalInterest,
      totalAmount,
      processingFeeAmount,
      effectiveRate
    }));
    
    setAmortizationSchedule(schedule);
    setIsCalculated(true);
    setDisplayedMonths(10); // Reset to show first 10 months
  };

  // Auto-calculate when inputs change - REMOVED for performance
  // useEffect(() => {
  //   calculateLoan();
  // }, [loanDetails.principal, loanDetails.interestRate, loanDetails.tenure, loanDetails.tenureType, loanDetails.processingFee, loanDetails.processingFeeType]);

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'schedule') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Download as CSV
  const downloadCSV = () => {
    const headers = 'Month,EMI (₹),Principal (₹),Interest (₹),Remaining Balance (₹)\n';
    const csvContent = headers + amortizationSchedule.map(row => 
      `${row.month},${row.emi},${row.principal},${row.interest},${row.remainingBalance}`
    ).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `personal-loan-schedule-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Download as Excel (XLSX)
  const downloadExcel = () => {
    // Create Excel-like content using HTML table that Excel can open
    const excelContent = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
        <head>
          <meta charset="UTF-8">
          <title>Personal Loan Amortization Schedule</title>
          <style>
            table { border-collapse: collapse; width: 100%; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background-color: #f2f2f2; font-weight: bold; }
            .summary { margin-bottom: 20px; }
          </style>
        </head>
        <body>
          <div class="summary">
            <h2>Personal Loan Summary</h2>
            <table>
              <tr><td>Loan Amount:</td><td>₹${loanDetails.principal.toLocaleString()}</td></tr>
              <tr><td>Interest Rate:</td><td>${loanDetails.interestRate}%</td></tr>
              <tr><td>Tenure:</td><td>${loanDetails.tenure} ${loanDetails.tenureType}</td></tr>
              <tr><td>Monthly EMI:</td><td>₹${loanDetails.emi.toLocaleString()}</td></tr>
              <tr><td>Total Interest:</td><td>₹${loanDetails.totalInterest.toLocaleString()}</td></tr>
              <tr><td>Total Amount:</td><td>₹${loanDetails.totalAmount.toLocaleString()}</td></tr>
            </table>
          </div>
          <h2>Amortization Schedule</h2>
          <table>
            <thead>
              <tr>
                <th>Month</th>
                <th>EMI (₹)</th>
                <th>Principal (₹)</th>
                <th>Interest (₹)</th>
                <th>Remaining Balance (₹)</th>
              </tr>
            </thead>
            <tbody>
              ${amortizationSchedule.map(row => `
                <tr>
                  <td>${row.month}</td>
                  <td>${row.emi.toLocaleString()}</td>
                  <td>${row.principal.toLocaleString()}</td>
                  <td>${row.interest.toLocaleString()}</td>
                  <td>${row.remainingBalance.toLocaleString()}</td>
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
    a.download = `personal-loan-schedule-${new Date().toISOString().split('T')[0]}.xls`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Clear all
  const clearAll = () => {
    setLoanDetails({
      principal: 0,
      interestRate: 0,
      tenure: 1,
      tenureType: 'years',
      emi: 0,
      totalInterest: 0,
      totalAmount: 0,
      processingFee: 0,
      processingFeeType: 'percentage',
      processingFeeAmount: 0,
      effectiveRate: 0
    });
    setAmortizationSchedule([]);
    setIsCalculated(false);
    setDisplayedMonths(10);
  };

  // Prepare data for charts
  const breakdownData = [
    { name: 'Principal', value: loanDetails.principal },
    { name: 'Interest', value: loanDetails.totalInterest },
    { name: 'Processing Fee', value: loanDetails.processingFeeAmount }
  ];

  const COLORS = ['#0088FE', '#FF8042', '#FFBB28'];

  // Prepare payment composition data for all months
  const paymentCompositionData = amortizationSchedule.map(row => ({
    month: row.month,
    principal: row.principal,
    interest: row.interest
  }));

  // Prepare balance data for all months
  const balanceData = amortizationSchedule.map(row => ({
    month: row.month,
    balance: row.remainingBalance
  }));

  // Prepare yearly breakdown data
  const yearlyBreakdown = [];
  if (amortizationSchedule.length > 0) {
    const totalYears = Math.ceil(amortizationSchedule.length / 12);
    for (let year = 1; year <= totalYears; year++) {
      const startMonth = (year - 1) * 12;
      const endMonth = Math.min(year * 12, amortizationSchedule.length);
      
      let principal = 0;
      let interest = 0;
      
      for (let i = startMonth; i < endMonth; i++) {
        principal += amortizationSchedule[i].principal;
        interest += amortizationSchedule[i].interest;
      }
      
      yearlyBreakdown.push({
        year: `Year ${year}`,
        principal: Math.round(principal),
        interest: Math.round(interest),
        total: Math.round(principal + interest)
      });
    }
  }

  // Custom tooltip for payment composition chart
  const PaymentTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const principal = payload.find((item: any) => item.dataKey === 'principal')?.value;
      const interest = payload.find((item: any) => item.dataKey === 'interest')?.value;
      const total = principal + interest;
      
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Month {label}</p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-blue-500 mr-1"></span>
            Principal: <span className="font-medium">₹{principal?.toLocaleString()}</span>
          </p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-orange-500 mr-1"></span>
            Interest: <span className="font-medium">₹{interest?.toLocaleString()}</span>
          </p>
          <p className="text-sm mt-1">
            Total Payment: <span className="font-medium">₹{total?.toLocaleString()}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  // Custom tooltip for balance chart
  const BalanceTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Month {label}</p>
          <p className="text-sm">
            Remaining Balance: <span className="font-medium">₹{payload[0].value.toLocaleString()}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  // Custom tooltip for yearly breakdown
  const YearlyTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const principal = payload.find((item: any) => item.dataKey === 'principal')?.value;
      const interest = payload.find((item: any) => item.dataKey === 'interest')?.value;
      const total = principal + interest;
      
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-blue-500 mr-1"></span>
            Principal: <span className="font-medium">₹{principal?.toLocaleString()}</span>
          </p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-orange-500 mr-1"></span>
            Interest: <span className="font-medium">₹{interest?.toLocaleString()}</span>
          </p>
          <p className="text-sm mt-1">
            Total Payment: <span className="font-medium">₹{total?.toLocaleString()}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-3 mx-auto">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            {/* Header with title and buttons on same row */}
            <div className="flex justify-between items-start gap-4">
              <div className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
                <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                  Personal Loan Calculator
                </h2>
              </div>
              <div className="flex flex-wrap gap-1 sm:gap-2 min-w-0 flex-shrink-0">
                <button
                  onClick={() => copyToClipboard(
                    `Loan Amount: ₹${loanDetails.principal.toLocaleString()}\nEMI: ₹${loanDetails.emi.toLocaleString()}\nTotal Interest: ₹${loanDetails.totalInterest.toLocaleString()}\nTotal Amount: ₹${loanDetails.totalAmount.toLocaleString()}`,
                    'summary'
                  )}
                  disabled={loanDetails.emi === 0}
                  className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  <span className="hidden sm:inline">Copy Summary</span>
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
            </div>
            
            {/* Description below title and buttons */}
            <p className="text-sm text-base-content/70">
              Calculate EMIs, interest, and repayment schedule for personal loans
            </p>

            {/* Loan Amount and Interest Rate - Side by side on larger screens */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Loan Amount - Takes more space on large screens */}
              <div className="w-full lg:w-3/4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Loan Amount</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={loanDetails.principal}
                    onChange={(e) => setLoanDetails({ ...loanDetails, principal: Number(e.target.value) })}
                    placeholder="Enter loan amount"
                    className="input input-bordered w-full"
                    min="0"
                    step="1000"
                  />
                  <AmountInWords amount={loanDetails.principal} currency={selectedCurrency} />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Enter the principal amount you want to borrow
                    </span>
                  </div>
                </div>
              </div>

              {/* Interest Rate - Takes less space on large screens */}
              <div className="w-full lg:w-1/4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Interest Rate (% per annum)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={loanDetails.interestRate}
                    onChange={(e) => setLoanDetails({ ...loanDetails, interestRate: Number(e.target.value) })}
                    placeholder="Enter interest rate"
                    className="input input-bordered w-full"
                    min="0"
                    max="50"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Annual interest rate charged by the lender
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
                <span className="label-text font-medium text-base-content">Loan Tenure</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={loanDetails.tenure}
                  onChange={(e) => setLoanDetails({ ...loanDetails, tenure: Number(e.target.value) })}
                  placeholder="Enter tenure"
                  className="input input-bordered flex-1"
                  min="1"
                  max={loanDetails.tenureType === 'years' ? '30' : '360'}
                />
                <select
                  value={loanDetails.tenureType}
                  onChange={(e) => setLoanDetails({ ...loanDetails, tenureType: e.target.value as 'years' | 'months' })}
                  className="select select-bordered"
                >
                  <option value="years">Years</option>
                  <option value="months">Months</option>
                </select>
              </div>
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Loan repayment period in years or months
                </span>
              </div>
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
                {/* Processing Fee */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Processing Fee</span>
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={loanDetails.processingFee}
                      onChange={(e) => setLoanDetails({ ...loanDetails, processingFee: Number(e.target.value) })}
                      placeholder="Enter processing fee"
                      className="input input-bordered flex-1"
                      min="0"
                      step="0.01"
                    />
                    <select
                      value={loanDetails.processingFeeType}
                      onChange={(e) => setLoanDetails({ ...loanDetails, processingFeeType: e.target.value as 'percentage' | 'fixed' })}
                      className="select select-bordered"
                    >
                      <option value="percentage">%</option>
                      <option value="fixed">₹</option>
                    </select>
                  </div>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      One-time processing fee charged by the lender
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
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <button
                onClick={calculateLoan}
                className="btn btn-primary w-full btn-lg"
                disabled={loanDetails.principal <= 0 || loanDetails.interestRate <= 0 || loanDetails.tenure <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Loan
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter loan details and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Loan Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Loan Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Monthly EMI:</span>
                    <span className="font-bold text-lg text-primary">{getCurrencySymbol(selectedCurrency)}{loanDetails.emi.toLocaleString()}</span>
                  </div>
                  <AmountInWords amount={loanDetails.emi} currency={selectedCurrency} />
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Interest:</span>
                    <span className="font-semibold">{getCurrencySymbol(selectedCurrency)}{loanDetails.totalInterest.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Amount:</span>
                    <span className="font-semibold">{getCurrencySymbol(selectedCurrency)}{loanDetails.totalAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Processing Fee:</span>
                    <span className="font-semibold">{getCurrencySymbol(selectedCurrency)}{loanDetails.processingFeeAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Effective Rate:</span>
                    <span className="font-semibold text-warning">{loanDetails.effectiveRate}%</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Tenure:</span>
                    <span className="font-semibold">
                      {loanDetails.tenure} {loanDetails.tenureType}
                      {loanDetails.tenureType === 'years' && loanDetails.tenure > 1 ? 's' : ''}
                      {loanDetails.tenureType === 'months' && loanDetails.tenure > 1 ? 's' : ''}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Payments:</span>
                    <span className="font-semibold">
                      {loanDetails.tenureType === 'years' ? loanDetails.tenure * 12 : loanDetails.tenure} months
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
                      onClick={() => setActiveChart('payment')}
                      className={`btn btn-xs ${activeChart === 'payment' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Payments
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
                  
                  {activeChart === 'payment' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={paymentCompositionData}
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
                          tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}k`}
                        />
                        <Tooltip content={<PaymentTooltip />} />
                        <Area type="monotone" dataKey="principal" stackId="1" stroke="#0088FE" fill="#0088FE" />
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
                        <Bar dataKey="principal" stackId="a" fill="#0088FE" name="Principal" />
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
                      disabled={amortizationSchedule.length === 0}
                      className="btn btn-outline btn-sm"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      Download Schedule
                    </button>
                    <button
                      onClick={() => copyToClipboard(
                        amortizationSchedule.map(row => 
                          `Month ${row.month}: EMI ₹${row.emi}, Principal ₹${row.principal}, Interest ₹${row.interest}, Balance ₹${row.remainingBalance}`
                        ).join('\n'),
                        'schedule'
                      )}
                      disabled={amortizationSchedule.length === 0}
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

      {/* Amortization Schedule */}
      {isCalculated && amortizationSchedule.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Amortization Schedule</h3>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Month</th>
                    <th>EMI (₹)</th>
                    <th>Principal (₹)</th>
                    <th>Interest (₹)</th>
                    <th>Remaining Balance (₹)</th>
                  </tr>
                </thead>
                <tbody>
                  {amortizationSchedule.slice(0, displayedMonths).map((row) => (
                    <tr key={row.month}>
                      <td className="font-mono">{row.month}</td>
                      <td className="font-mono">{row.emi.toLocaleString()}</td>
                      <td className="font-mono">{row.principal.toLocaleString()}</td>
                      <td className="font-mono">{row.interest.toLocaleString()}</td>
                      <td className="font-mono">{row.remainingBalance.toLocaleString()}</td>
                    </tr>
                  ))}
                  {amortizationSchedule.length > displayedMonths && (
                    <tr>
                      <td colSpan={5} className="text-center text-base-content/60">
                        ... and {amortizationSchedule.length - displayedMonths} more months
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <div className="mt-4 text-center">
              {amortizationSchedule.length > displayedMonths ? (
                <button
                  onClick={() => setDisplayedMonths(Math.min(displayedMonths + 20, amortizationSchedule.length))}
                  className="btn btn-outline btn-sm"
                >
                  Show {Math.min(20, amortizationSchedule.length - displayedMonths)} More Months
                </button>
              ) : (
                <div className="text-sm text-base-content/60">
                  All {amortizationSchedule.length} months displayed
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* About Personal Loans Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">
            About Personal Loans
          </h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Personal loans are unsecured loans that can be used for various purposes like debt consolidation, 
              home renovation, medical expenses, or any personal need. They typically have higher interest rates 
              than secured loans due to the lack of collateral.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Key Features:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• No collateral required</li>
                  <li>• Quick disbursal (1-7 days)</li>
                  <li>• Flexible end-use</li>
                  <li>• Fixed interest rates</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Considerations:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Higher interest rates</li>
                  <li>• Processing fees apply</li>
                  <li>• Credit score dependent</li>
                  <li>• Prepayment charges may apply</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}