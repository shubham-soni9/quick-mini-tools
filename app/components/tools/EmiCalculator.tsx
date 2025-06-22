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
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  Filler,
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  Filler
);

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

export default function EmiCalculator() {
  const [loanDetails, setLoanDetails] = useState<LoanDetails>({
    principal: 1000000, // 10 lakh - more typical EMI calculation amount
    interestRate: 10,
    tenure: 5,
    tenureType: 'years',
    emi: 0,
    totalInterest: 0,
    totalAmount: 0,
    processingFee: 1,
    processingFeeType: 'percentage',
    processingFeeAmount: 0,
    effectiveRate: 0
  });

  const [amortizationSchedule, setAmortizationSchedule] = useState<AmortizationRow[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'schedule'>(null);
  const [activeChart, setActiveChart] = useState<'pie' | 'line' | 'bar'>('pie');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [showDownloadOptions, setShowDownloadOptions] = useState(false);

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
  };

  // Auto-calculate when inputs change
  useEffect(() => {
    calculateLoan();
  }, [loanDetails.principal, loanDetails.interestRate, loanDetails.tenure, loanDetails.tenureType, loanDetails.processingFee, loanDetails.processingFeeType]);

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
  };

  // Chart data
  const pieChartData = {
    labels: ['Principal', 'Interest', 'Processing Fee'],
    datasets: [{
      data: [loanDetails.principal, loanDetails.totalInterest, loanDetails.processingFeeAmount],
      backgroundColor: [
        'rgba(54, 162, 235, 0.8)',
        'rgba(255, 99, 132, 0.8)',
        'rgba(255, 205, 86, 0.8)'
      ],
      borderColor: [
        'rgba(54, 162, 235, 1)',
        'rgba(255, 99, 132, 1)',
        'rgba(255, 205, 86, 1)'
      ],
      borderWidth: 2
    }]
  };

  const lineChartData = {
    labels: amortizationSchedule.slice(0, 24).map(row => `Month ${row.month}`),
    datasets: [
      {
        label: 'Principal Paid',
        data: amortizationSchedule.slice(0, 24).map(row => row.principal),
        borderColor: 'rgba(54, 162, 235, 1)',
        backgroundColor: 'rgba(54, 162, 235, 0.1)',
        fill: true,
        tension: 0.4
      },
      {
        label: 'Interest Paid',
        data: amortizationSchedule.slice(0, 24).map(row => row.interest),
        borderColor: 'rgba(255, 99, 132, 1)',
        backgroundColor: 'rgba(255, 99, 132, 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
  };

  const barChartData = {
    labels: ['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
    datasets: [
      {
        label: 'Principal Paid',
        data: [0, 0, 0, 0, 0], // Will be calculated
        backgroundColor: 'rgba(54, 162, 235, 0.8)'
      },
      {
        label: 'Interest Paid',
        data: [0, 0, 0, 0, 0], // Will be calculated
        backgroundColor: 'rgba(255, 99, 132, 0.8)'
      }
    ]
  };

  // Calculate yearly breakdown for bar chart
  useEffect(() => {
    if (amortizationSchedule.length > 0) {
      const yearlyData = { principal: [0, 0, 0, 0, 0], interest: [0, 0, 0, 0, 0] };
      
      amortizationSchedule.forEach((row, index) => {
        const year = Math.floor(index / 12);
        if (year < 5) {
          yearlyData.principal[year] += row.principal;
          yearlyData.interest[year] += row.interest;
        }
      });
      
      barChartData.datasets[0].data = yearlyData.principal;
      barChartData.datasets[1].data = yearlyData.interest;
    }
  }, [amortizationSchedule]);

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
    }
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
                  EMI Calculator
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
              Calculate Equated Monthly Installments for any type of loan
            </p>

            {/* Loan Amount */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Loan Amount (₹)</span>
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
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Enter the principal amount for EMI calculation
                </span>
              </div>
            </div>

            {/* Interest Rate */}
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
                  Loan repayment period for EMI calculation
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
          {/* Loan Summary */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Loan Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Monthly EMI:</span>
                  <span className="font-bold text-lg text-primary">₹{loanDetails.emi.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Total Interest:</span>
                  <span className="font-semibold">₹{loanDetails.totalInterest.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Total Amount:</span>
                  <span className="font-semibold">₹{loanDetails.totalAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Processing Fee:</span>
                  <span className="font-semibold">₹{loanDetails.processingFeeAmount.toLocaleString()}</span>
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
                {activeChart === 'pie' && (
                  <Doughnut data={pieChartData} options={chartOptions} />
                )}
                {activeChart === 'line' && (
                  <Line data={lineChartData} options={chartOptions} />
                )}
                {activeChart === 'bar' && (
                  <Bar data={barChartData} options={chartOptions} />
                )}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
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
        </div>
      </div>

      {/* Amortization Schedule */}
      {amortizationSchedule.length > 0 && (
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
                  {amortizationSchedule.slice(0, 12).map((row) => (
                    <tr key={row.month}>
                      <td className="font-mono">{row.month}</td>
                      <td className="font-mono">{row.emi.toLocaleString()}</td>
                      <td className="font-mono">{row.principal.toLocaleString()}</td>
                      <td className="font-mono">{row.interest.toLocaleString()}</td>
                      <td className="font-mono">{row.remainingBalance.toLocaleString()}</td>
                    </tr>
                  ))}
                  {amortizationSchedule.length > 12 && (
                    <tr>
                      <td colSpan={5} className="text-center text-base-content/60">
                        ... and {amortizationSchedule.length - 12} more months
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* About EMI Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">
            About EMI
          </h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              EMI (Equated Monthly Installment) is a fixed payment amount made by a borrower to a lender at a specified date each calendar month. 
              It includes both principal and interest components, ensuring the loan is fully repaid over the agreed tenure.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">EMI Formula:</h4>
                <p className="text-xs">
                  EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)
                  <br />
                  Where: P = Principal, r = Monthly interest rate, n = Total months
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-2">Key Points:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Early payments have higher interest component</li>
                  <li>• Later payments have higher principal component</li>
                  <li>• Total interest depends on loan amount and tenure</li>
                  <li>• Processing fees increase effective interest rate</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <ToolFAQ faqs={getToolById('emi-calculator-equated-monthly-installment')?.faqs || []} />
    </div>
  );
}
