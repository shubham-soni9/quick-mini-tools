"use client";

import { useState } from 'react';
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

interface PaydayLoanDetails {
  loanAmount: number;
  fee: number;
  feeType: 'percentage' | 'fixed';
  term: number;
  termType: 'days' | 'weeks';
  totalRepayment: number;
  totalFees: number;
  apr: number;
  rolloverCount: number;
  rolloverFee: number;
  rolloverFeeType: 'percentage' | 'fixed';
}

interface RepaymentSchedule {
  period: number;
  dueDate: string;
  principal: number;
  fees: number;
  totalDue: number;
  remainingBalance: number;
}

export default function PaydayLoanCalculator() {
  const [loanDetails, setLoanDetails] = useState<PaydayLoanDetails>({
    loanAmount: 500,
    fee: 15,
    feeType: 'percentage',
    term: 14,
    termType: 'days',
    totalRepayment: 0,
    totalFees: 0,
    apr: 0,
    rolloverCount: 0,
    rolloverFee: 15,
    rolloverFeeType: 'percentage'
  });

  const [repaymentSchedule, setRepaymentSchedule] = useState<RepaymentSchedule[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'schedule'>(null);
  const [activeChart, setActiveChart] = useState<'breakdown' | 'fees' | 'timeline' | 'rollover'>('breakdown');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [showDownloadOptions, setShowDownloadOptions] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState('USD');

  // Calculate APR for payday loans
  const calculateAPR = (fee: number, feeType: string, term: number, termType: string): number => {
    const termInDays = termType === 'weeks' ? term * 7 : term;
    const feeAmount = feeType === 'percentage' ? (loanDetails.loanAmount * fee / 100) : fee;
    const apr = (feeAmount / loanDetails.loanAmount) * (365 / termInDays) * 100;
    return Math.round(apr * 100) / 100;
  };

  // Calculate total fees including rollovers
  const calculateTotalFees = (): number => {
    const baseFee = loanDetails.feeType === 'percentage' 
      ? (loanDetails.loanAmount * loanDetails.fee / 100)
      : loanDetails.fee;
    
    const rolloverFees = loanDetails.rolloverCount * (
      loanDetails.rolloverFeeType === 'percentage'
        ? (loanDetails.loanAmount * loanDetails.rolloverFee / 100)
        : loanDetails.rolloverFee
    );
    
    return baseFee + rolloverFees;
  };

  // Generate repayment schedule
  const generateRepaymentSchedule = (): RepaymentSchedule[] => {
    const schedule: RepaymentSchedule[] = [];
    const termInDays = loanDetails.termType === 'weeks' ? loanDetails.term * 7 : loanDetails.term;
    const baseFee = loanDetails.feeType === 'percentage' 
      ? (loanDetails.loanAmount * loanDetails.fee / 100)
      : loanDetails.fee;
    
    let currentDate = new Date();
    const remainingBalance = loanDetails.loanAmount;
    
    // Initial payment
    schedule.push({
      period: 1,
      dueDate: new Date(currentDate.getTime() + termInDays * 24 * 60 * 60 * 1000).toLocaleDateString(),
      principal: loanDetails.loanAmount,
      fees: baseFee,
      totalDue: loanDetails.loanAmount + baseFee,
      remainingBalance: 0
    });
    
    // Rollover payments if any
    for (let i = 1; i <= loanDetails.rolloverCount; i++) {
      const rolloverFee = loanDetails.rolloverFeeType === 'percentage'
        ? (loanDetails.loanAmount * loanDetails.rolloverFee / 100)
        : loanDetails.rolloverFee;
      
      currentDate = new Date(currentDate.getTime() + termInDays * 24 * 60 * 60 * 1000);
      
      schedule.push({
        period: i + 1,
        dueDate: currentDate.toLocaleDateString(),
        principal: 0,
        fees: rolloverFee,
        totalDue: rolloverFee,
        remainingBalance: loanDetails.loanAmount
      });
    }
    
    return schedule;
  };

  // Calculate loan
  const calculateLoan = () => {
    const totalFees = calculateTotalFees();
    const totalRepayment = loanDetails.loanAmount + totalFees;
    const apr = calculateAPR(loanDetails.fee, loanDetails.feeType, loanDetails.term, loanDetails.termType);
    const schedule = generateRepaymentSchedule();
    
    setLoanDetails(prev => ({
      ...prev,
      totalRepayment,
      totalFees,
      apr
    }));
    
    setRepaymentSchedule(schedule);
    setIsCalculated(true);
  };

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'schedule') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Download as CSV
  const downloadCSV = () => {
    const headers = 'Period,Due Date,Principal,Fees,Total Due,Remaining Balance\n';
    const csvContent = headers + repaymentSchedule.map(row => 
      `${row.period},${row.dueDate},${row.principal},${row.fees},${row.totalDue},${row.remainingBalance}`
    ).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `payday-loan-schedule-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Download as Excel
  const downloadExcel = () => {
    const excelContent = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
        <head>
          <meta charset="UTF-8">
          <title>Payday Loan Repayment Schedule</title>
          <style>
            table { border-collapse: collapse; width: 100%; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background-color: #f2f2f2; font-weight: bold; }
            .summary { margin-bottom: 20px; }
          </style>
        </head>
        <body>
          <div class="summary">
            <h2>Payday Loan Summary</h2>
            <table>
              <tr><td>Loan Amount:</td><td>${getCurrencySymbol(selectedCurrency)}${loanDetails.loanAmount.toLocaleString()}</td></tr>
              <tr><td>Fee:</td><td>${loanDetails.fee}${loanDetails.feeType === 'percentage' ? '%' : getCurrencySymbol(selectedCurrency)}</td></tr>
              <tr><td>Term:</td><td>${loanDetails.term} ${loanDetails.termType}</td></tr>
              <tr><td>Total Fees:</td><td>${getCurrencySymbol(selectedCurrency)}${loanDetails.totalFees.toLocaleString()}</td></tr>
              <tr><td>Total Repayment:</td><td>${getCurrencySymbol(selectedCurrency)}${loanDetails.totalRepayment.toLocaleString()}</td></tr>
              <tr><td>APR:</td><td>${loanDetails.apr}%</td></tr>
            </table>
          </div>
          <h2>Repayment Schedule</h2>
          <table>
            <thead>
              <tr>
                <th>Period</th>
                <th>Due Date</th>
                <th>Principal</th>
                <th>Fees</th>
                <th>Total Due</th>
                <th>Remaining Balance</th>
              </tr>
            </thead>
            <tbody>
              ${repaymentSchedule.map(row => `
                <tr>
                  <td>${row.period}</td>
                  <td>${row.dueDate}</td>
                  <td>${getCurrencySymbol(selectedCurrency)}${row.principal.toLocaleString()}</td>
                  <td>${getCurrencySymbol(selectedCurrency)}${row.fees.toLocaleString()}</td>
                  <td>${getCurrencySymbol(selectedCurrency)}${row.totalDue.toLocaleString()}</td>
                  <td>${getCurrencySymbol(selectedCurrency)}${row.remainingBalance.toLocaleString()}</td>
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
    a.download = `payday-loan-schedule-${new Date().toISOString().split('T')[0]}.xls`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Clear all
  const clearAll = () => {
    setLoanDetails({
      loanAmount: 0,
      fee: 0,
      feeType: 'percentage',
      term: 14,
      termType: 'days',
      totalRepayment: 0,
      totalFees: 0,
      apr: 0,
      rolloverCount: 0,
      rolloverFee: 15,
      rolloverFeeType: 'percentage'
    });
    setRepaymentSchedule([]);
    setIsCalculated(false);
  };

  // Prepare data for charts
  const breakdownData = [
    { name: 'Principal', value: loanDetails.loanAmount },
    { name: 'Fees', value: loanDetails.totalFees }
  ];

  const COLORS = ['#0088FE', '#FF8042'];

  // Prepare fees breakdown data
  const feesBreakdownData = [
    { name: 'Base Fee', value: loanDetails.feeType === 'percentage' ? (loanDetails.loanAmount * loanDetails.fee / 100) : loanDetails.fee },
    { name: 'Rollover Fees', value: loanDetails.rolloverCount * (loanDetails.rolloverFeeType === 'percentage' ? (loanDetails.loanAmount * loanDetails.rolloverFee / 100) : loanDetails.rolloverFee) }
  ];

  // Prepare timeline data
  const timelineData = repaymentSchedule.map((row) => ({
    period: `Period ${row.period}`,
    fees: row.fees,
    principal: row.principal
  }));

  // Prepare rollover impact data
  const rolloverImpactData = [];
  for (let i = 0; i <= 5; i++) {
    const baseFee = loanDetails.feeType === 'percentage' ? (loanDetails.loanAmount * loanDetails.fee / 100) : loanDetails.fee;
    const rolloverFees = i * (loanDetails.rolloverFeeType === 'percentage' ? (loanDetails.loanAmount * loanDetails.rolloverFee / 100) : loanDetails.rolloverFee);
    rolloverImpactData.push({
      rollovers: i,
      totalFees: baseFee + rolloverFees,
      totalCost: loanDetails.loanAmount + baseFee + rolloverFees
    });
  }

  // Custom tooltips
  const FeesTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-blue-500 mr-1"></span>
            Base Fee: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{payload[0]?.value?.toLocaleString()}</span>
          </p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-orange-500 mr-1"></span>
            Rollover Fees: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{payload[1]?.value?.toLocaleString()}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const TimelineTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ dataKey: string; value: number }>; label?: string }) => {
    if (active && payload && payload.length) {
      const fees = payload.find((item) => item.dataKey === 'fees')?.value;
      const principal = payload.find((item) => item.dataKey === 'principal')?.value;
      const total = fees + principal;
      
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-blue-500 mr-1"></span>
            Principal: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{principal?.toLocaleString()}</span>
          </p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-orange-500 mr-1"></span>
            Fees: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{fees?.toLocaleString()}</span>
          </p>
          <p className="text-sm mt-1">
            Total: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{total?.toLocaleString()}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const RolloverTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label} Rollovers</p>
          <p className="text-sm">
            Total Fees: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{payload[0]?.value?.toLocaleString()}</span>
          </p>
          <p className="text-sm">
            Total Cost: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{payload[1]?.value?.toLocaleString()}</span>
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
            {/* Loan Amount and Fee - Side by side on larger screens */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Loan Amount */}
              <div className="w-full lg:w-2/3">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Loan Amount</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={loanDetails.loanAmount}
                    onChange={(e) => setLoanDetails({ ...loanDetails, loanAmount: Number(e.target.value) })}
                    placeholder="Enter loan amount"
                    className="input input-bordered w-full"
                    min="0"
                    step="10"
                  />
                  <AmountInWords amount={loanDetails.loanAmount} currency={selectedCurrency} />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Amount you want to borrow
                    </span>
                  </div>
                </div>
              </div>

              {/* Fee */}
              <div className="w-full lg:w-1/3">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Fee</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={loanDetails.fee}
                      onChange={(e) => setLoanDetails({ ...loanDetails, fee: Number(e.target.value) })}
                      placeholder="Enter fee"
                      className="input input-bordered flex-1"
                      min="0"
                      step="0.1"
                    />
                    <select
                      value={loanDetails.feeType}
                      onChange={(e) => setLoanDetails({ ...loanDetails, feeType: e.target.value as 'percentage' | 'fixed' })}
                      className="select select-bordered"
                    >
                      <option value="percentage">%</option>
                      <option value="fixed">{getCurrencySymbol(selectedCurrency)}</option>
                    </select>
                  </div>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Fee charged by the lender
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

            {/* Term */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Loan Term</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={loanDetails.term}
                  onChange={(e) => setLoanDetails({ ...loanDetails, term: Number(e.target.value) })}
                  placeholder="Enter term"
                  className="input input-bordered flex-1"
                  min="1"
                  max={loanDetails.termType === 'days' ? '31' : '4'}
                />
                <select
                  value={loanDetails.termType}
                  onChange={(e) => setLoanDetails({ ...loanDetails, termType: e.target.value as 'days' | 'weeks' })}
                  className="select select-bordered"
                >
                  <option value="days">Days</option>
                  <option value="weeks">Weeks</option>
                </select>
              </div>
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Repayment period
                </span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Loan Amount: ${getCurrencySymbol(selectedCurrency)}${loanDetails.loanAmount.toLocaleString()}\nTotal Fees: ${getCurrencySymbol(selectedCurrency)}${loanDetails.totalFees.toLocaleString()}\nTotal Repayment: ${getCurrencySymbol(selectedCurrency)}${loanDetails.totalRepayment.toLocaleString()}\nAPR: ${loanDetails.apr}%`,
                  'summary'
                )}
                disabled={loanDetails.totalRepayment === 0}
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
                {/* Rollover Count */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Number of Rollovers</span>
                  </label>
                  <input
                    type="number"
                    value={loanDetails.rolloverCount}
                    onChange={(e) => setLoanDetails({ ...loanDetails, rolloverCount: Number(e.target.value) })}
                    placeholder="Enter rollover count"
                    className="input input-bordered w-full"
                    min="0"
                    max="10"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Number of times you extend the loan
                    </span>
                  </div>
                </div>

                {/* Rollover Fee */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Rollover Fee</span>
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={loanDetails.rolloverFee}
                      onChange={(e) => setLoanDetails({ ...loanDetails, rolloverFee: Number(e.target.value) })}
                      placeholder="Enter rollover fee"
                      className="input input-bordered flex-1"
                      min="0"
                      step="0.1"
                    />
                    <select
                      value={loanDetails.rolloverFeeType}
                      onChange={(e) => setLoanDetails({ ...loanDetails, rolloverFeeType: e.target.value as 'percentage' | 'fixed' })}
                      className="select select-bordered"
                    >
                      <option value="percentage">%</option>
                      <option value="fixed">{getCurrencySymbol(selectedCurrency)}</option>
                    </select>
                  </div>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Fee charged for each rollover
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
                onClick={calculateLoan}
                className="btn btn-primary w-full btn-lg"
                disabled={loanDetails.loanAmount <= 0 || loanDetails.fee <= 0 || loanDetails.term <= 0}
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
                    <span className="text-base-content/70">Total Repayment:</span>
                    <span className="font-bold text-lg text-primary">{getCurrencySymbol(selectedCurrency)}{loanDetails.totalRepayment.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Fees:</span>
                    <span className="font-semibold text-warning">{getCurrencySymbol(selectedCurrency)}{loanDetails.totalFees.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">APR:</span>
                    <span className="font-semibold text-error">{loanDetails.apr}%</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Term:</span>
                    <span className="font-semibold">
                      {loanDetails.term} {loanDetails.termType}
                      {loanDetails.term > 1 ? 's' : ''}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Rollovers:</span>
                    <span className="font-semibold">{loanDetails.rolloverCount}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Fee Rate:</span>
                    <span className="font-semibold">
                      {loanDetails.fee}{loanDetails.feeType === 'percentage' ? '%' : getCurrencySymbol(selectedCurrency)}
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
                      onClick={() => setActiveChart('fees')}
                      className={`btn btn-xs ${activeChart === 'fees' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Fees
                    </button>
                    <button
                      onClick={() => setActiveChart('timeline')}
                      className={`btn btn-xs ${activeChart === 'timeline' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Timeline
                    </button>
                    <button
                      onClick={() => setActiveChart('rollover')}
                      className={`btn btn-xs ${activeChart === 'rollover' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Rollover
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
                          formatter={(value) => [`${getCurrencySymbol(selectedCurrency)}${Number(value).toLocaleString()}`, '']}
                        />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'fees' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={feesBreakdownData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis 
                          tickFormatter={(value) => `${getCurrencySymbol(selectedCurrency)}${(value / 10).toFixed(0)}0`}
                        />
                        <Tooltip content={<FeesTooltip />} />
                        <Bar dataKey="value" fill="#8884d8" />
                        <Legend />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'timeline' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={timelineData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="period" />
                        <YAxis 
                          tickFormatter={(value) => `${getCurrencySymbol(selectedCurrency)}${(value / 100).toFixed(0)}00`}
                        />
                        <Tooltip content={<TimelineTooltip />} />
                        <Area type="monotone" dataKey="principal" stackId="1" stroke="#0088FE" fill="#0088FE" />
                        <Area type="monotone" dataKey="fees" stackId="1" stroke="#FF8042" fill="#FF8042" />
                        <Legend />
                      </AreaChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'rollover' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={rolloverImpactData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="rollovers" />
                        <YAxis 
                          tickFormatter={(value) => `${getCurrencySymbol(selectedCurrency)}${(value / 100).toFixed(0)}00`}
                        />
                        <Tooltip content={<RolloverTooltip />} />
                        <Line type="monotone" dataKey="totalFees" stroke="#FF8042" strokeWidth={2} dot={true} name="Total Fees" />
                        <Line type="monotone" dataKey="totalCost" stroke="#0088FE" strokeWidth={2} dot={true} name="Total Cost" />
                        <Legend />
                      </LineChart>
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
                      disabled={repaymentSchedule.length === 0}
                      className="btn btn-outline btn-sm"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      Download Schedule
                    </button>
                    <button
                      onClick={() => copyToClipboard(
                        repaymentSchedule.map(row => 
                          `Period ${row.period} (${row.dueDate}): Principal ${getCurrencySymbol(selectedCurrency)}${row.principal}, Fees ${getCurrencySymbol(selectedCurrency)}${row.fees}, Total ${getCurrencySymbol(selectedCurrency)}${row.totalDue}`
                        ).join('\n'),
                        'schedule'
                      )}
                      disabled={repaymentSchedule.length === 0}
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

      {/* Repayment Schedule */}
      {isCalculated && repaymentSchedule.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Repayment Schedule</h3>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Period</th>
                    <th>Due Date</th>
                    <th>Principal</th>
                    <th>Fees</th>
                    <th>Total Due</th>
                    <th>Remaining Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {repaymentSchedule.map((row) => (
                    <tr key={row.period}>
                      <td className="font-mono">{row.period}</td>
                      <td className="font-mono">{row.dueDate}</td>
                      <td className="font-mono">{getCurrencySymbol(selectedCurrency)}{row.principal.toLocaleString()}</td>
                      <td className="font-mono">{getCurrencySymbol(selectedCurrency)}{row.fees.toLocaleString()}</td>
                      <td className="font-mono">{getCurrencySymbol(selectedCurrency)}{row.totalDue.toLocaleString()}</td>
                      <td className="font-mono">{getCurrencySymbol(selectedCurrency)}{row.remainingBalance.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
