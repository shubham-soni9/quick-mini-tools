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
  gracePeriod: number;
  gracePeriodType: 'months' | 'years';
  repaymentPlan: 'standard' | 'graduated' | 'income-based';
  originationFee: number;
  originationFeeType: 'percentage' | 'fixed';
  originationFeeAmount: number;
  effectiveRate: number;
  totalWithGraceInterest: number;
}

interface AmortizationRow {
  month: number;
  emi: number;
  principal: number;
  interest: number;
  remainingBalance: number;
  isGracePeriod: boolean;
}

export default function StudentLoanCalculator() {
  const [loanDetails, setLoanDetails] = useState<LoanDetails>({
    principal: 2000000, // 20 lakh - typical student loan amount
    interestRate: 7.5, // Lower than personal loans
    tenure: 15, // Longer tenure for student loans
    tenureType: 'years',
    emi: 0,
    totalInterest: 0,
    totalAmount: 0,
    gracePeriod: 6, // 6 months grace period
    gracePeriodType: 'months',
    repaymentPlan: 'standard',
    originationFee: 1.5, // 1.5% origination fee
    originationFeeType: 'percentage',
    originationFeeAmount: 0,
    effectiveRate: 0,
    totalWithGraceInterest: 0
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

  // Calculate graduated payment EMI (starts lower, increases over time)
  const calculateGraduatedEMI = (principal: number, rate: number, tenure: number, month: number): number => {
    const monthlyRate = rate / 12 / 100;
    const baseEMI = calculateEMI(principal, rate, tenure);
    
    // Graduated payments increase by 7% every 2 years
    const year = Math.floor(month / 12);
    const increaseFactor = Math.pow(1.07, Math.floor(year / 2));
    
    return Math.round(baseEMI * increaseFactor * 100) / 100;
  };

  // Calculate amortization schedule with grace period
  const calculateAmortizationSchedule = (principal: number, rate: number, tenure: number, gracePeriod: number): AmortizationRow[] => {
    const monthlyRate = rate / 12 / 100;
    const schedule: AmortizationRow[] = [];
    
    let remainingBalance = principal;
    let graceInterestAccrued = 0;
    
    // Grace period - no payments, interest accrues
    for (let month = 1; month <= gracePeriod; month++) {
      const interest = remainingBalance * monthlyRate;
      graceInterestAccrued += interest;
      
      schedule.push({
        month,
        emi: 0,
        principal: 0,
        interest: Math.round(interest * 100) / 100,
        remainingBalance: Math.round(remainingBalance * 100) / 100,
        isGracePeriod: true
      });
    }
    
    // Add grace period interest to principal
    const totalPrincipal = principal + graceInterestAccrued;
    remainingBalance = totalPrincipal;
    
    // Calculate EMI based on repayment plan
    let baseEMI = 0;
    if (loanDetails.repaymentPlan === 'standard') {
      baseEMI = calculateEMI(totalPrincipal, rate, tenure - gracePeriod);
    } else if (loanDetails.repaymentPlan === 'graduated') {
      baseEMI = calculateEMI(totalPrincipal, rate, tenure - gracePeriod);
    }
    
    // Repayment period
    for (let month = gracePeriod + 1; month <= tenure; month++) {
      let emi = baseEMI;
      
      if (loanDetails.repaymentPlan === 'graduated') {
        emi = calculateGraduatedEMI(totalPrincipal, rate, tenure - gracePeriod, month - gracePeriod);
      }
      
      const interest = remainingBalance * monthlyRate;
      const principalPaid = emi - interest;
      remainingBalance = remainingBalance - principalPaid;
      
      schedule.push({
        month,
        emi: Math.round(emi * 100) / 100,
        principal: Math.round(principalPaid * 100) / 100,
        interest: Math.round(interest * 100) / 100,
        remainingBalance: Math.max(0, Math.round(remainingBalance * 100) / 100),
        isGracePeriod: false
      });
    }
    
    return schedule;
  };

  // Calculate effective interest rate including origination fees
  const calculateEffectiveRate = (principal: number, totalInterest: number, originationFee: number, tenure: number): number => {
    const totalCost = totalInterest + originationFee;
    const effectiveRate = (totalCost / principal) * (12 / tenure) * 100;
    return Math.round(effectiveRate * 100) / 100;
  };

  // Process loan calculation
  const calculateLoan = () => {
    const tenureInMonths = loanDetails.tenureType === 'years' ? loanDetails.tenure * 12 : loanDetails.tenure;
    const gracePeriodInMonths = loanDetails.gracePeriodType === 'years' ? loanDetails.gracePeriod * 12 : loanDetails.gracePeriod;
    
    const schedule = calculateAmortizationSchedule(loanDetails.principal, loanDetails.interestRate, tenureInMonths, gracePeriodInMonths);
    
    // Calculate totals
    const totalInterest = schedule.reduce((sum, row) => sum + row.interest, 0);
    const totalAmount = schedule.reduce((sum, row) => sum + row.emi, 0) + loanDetails.principal;
    const graceInterest = schedule.filter(row => row.isGracePeriod).reduce((sum, row) => sum + row.interest, 0);
    
    const originationFeeAmount = loanDetails.originationFeeType === 'percentage' 
      ? (loanDetails.principal * loanDetails.originationFee / 100)
      : loanDetails.originationFee;
    
    const effectiveRate = calculateEffectiveRate(loanDetails.principal, totalInterest, originationFeeAmount, tenureInMonths);
    
    // Calculate average EMI (excluding grace period)
    const repaymentMonths = schedule.filter(row => !row.isGracePeriod);
    const averageEMI = repaymentMonths.length > 0 ? repaymentMonths.reduce((sum, row) => sum + row.emi, 0) / repaymentMonths.length : 0;
    
    setLoanDetails(prev => ({
      ...prev,
      emi: Math.round(averageEMI * 100) / 100,
      totalInterest,
      totalAmount,
      originationFeeAmount,
      effectiveRate,
      totalWithGraceInterest: loanDetails.principal + graceInterest
    }));
    
    setAmortizationSchedule(schedule);
  };

  // Auto-calculate when inputs change
  useEffect(() => {
    calculateLoan();
  }, [loanDetails.principal, loanDetails.interestRate, loanDetails.tenure, loanDetails.tenureType, loanDetails.gracePeriod, loanDetails.gracePeriodType, loanDetails.repaymentPlan, loanDetails.originationFee, loanDetails.originationFeeType]);

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'schedule') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Download as CSV
  const downloadCSV = () => {
    const headers = 'Month,EMI (₹),Principal (₹),Interest (₹),Remaining Balance (₹),Grace Period\n';
    const csvContent = headers + amortizationSchedule.map(row => 
      `${row.month},${row.emi},${row.principal},${row.interest},${row.remainingBalance},${row.isGracePeriod ? 'Yes' : 'No'}`
    ).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `student-loan-schedule-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Download as Excel (XLSX)
  const downloadExcel = () => {
    const excelContent = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
        <head>
          <meta charset="UTF-8">
          <title>Student Loan Amortization Schedule</title>
          <style>
            table { border-collapse: collapse; width: 100%; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background-color: #f2f2f2; font-weight: bold; }
            .summary { margin-bottom: 20px; }
            .grace { background-color: #fff3cd; }
          </style>
        </head>
        <body>
          <div class="summary">
            <h2>Student Loan Summary</h2>
            <table>
              <tr><td>Loan Amount:</td><td>₹${loanDetails.principal.toLocaleString()}</td></tr>
              <tr><td>Interest Rate:</td><td>${loanDetails.interestRate}%</td></tr>
              <tr><td>Tenure:</td><td>${loanDetails.tenure} ${loanDetails.tenureType}</td></tr>
              <tr><td>Grace Period:</td><td>${loanDetails.gracePeriod} ${loanDetails.gracePeriodType}</td></tr>
              <tr><td>Repayment Plan:</td><td>${loanDetails.repaymentPlan.charAt(0).toUpperCase() + loanDetails.repaymentPlan.slice(1)}</td></tr>
              <tr><td>Average Monthly Payment:</td><td>₹${loanDetails.emi.toLocaleString()}</td></tr>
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
                <th>Grace Period</th>
              </tr>
            </thead>
            <tbody>
              ${amortizationSchedule.map(row => `
                <tr class="${row.isGracePeriod ? 'grace' : ''}">
                  <td>${row.month}</td>
                  <td>${row.emi.toLocaleString()}</td>
                  <td>${row.principal.toLocaleString()}</td>
                  <td>${row.interest.toLocaleString()}</td>
                  <td>${row.remainingBalance.toLocaleString()}</td>
                  <td>${row.isGracePeriod ? 'Yes' : 'No'}</td>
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
    a.download = `student-loan-schedule-${new Date().toISOString().split('T')[0]}.xls`;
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
      gracePeriod: 0,
      gracePeriodType: 'months',
      repaymentPlan: 'standard',
      originationFee: 0,
      originationFeeType: 'percentage',
      originationFeeAmount: 0,
      effectiveRate: 0,
      totalWithGraceInterest: 0
    });
  };

  // Chart data
  const pieChartData = {
    labels: ['Principal', 'Interest', 'Origination Fee'],
    datasets: [{
      data: [loanDetails.principal, loanDetails.totalInterest, loanDetails.originationFeeAmount],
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
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                </svg>
                <h2 className="card-title text-sm md:text-xl font-bold text-base-content">
                  Student Loan Calculator
                </h2>
              </div>
              <div className="flex flex-wrap gap-1 sm:gap-2 min-w-0 flex-shrink-0">
                <button
                  onClick={() => copyToClipboard(
                    `Loan Amount: ₹${loanDetails.principal.toLocaleString()}\nGrace Period: ${loanDetails.gracePeriod} ${loanDetails.gracePeriodType}\nAverage EMI: ₹${loanDetails.emi.toLocaleString()}\nTotal Interest: ₹${loanDetails.totalInterest.toLocaleString()}\nTotal Amount: ₹${loanDetails.totalAmount.toLocaleString()}`,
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
              Calculate EMIs, interest, and repayment schedule for education loans with grace periods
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
                  Enter the principal amount you want to borrow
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
                  Total loan repayment period
                </span>
              </div>
            </div>

            {/* Grace Period */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Grace Period</span>
                <span className="label-text-alt text-base-content/60">Optional</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={loanDetails.gracePeriod}
                  onChange={(e) => setLoanDetails({ ...loanDetails, gracePeriod: Number(e.target.value) })}
                  placeholder="Enter grace period"
                  className="input input-bordered flex-1"
                  min="0"
                  max={loanDetails.gracePeriodType === 'years' ? '10' : '120'}
                />
                <select
                  value={loanDetails.gracePeriodType}
                  onChange={(e) => setLoanDetails({ ...loanDetails, gracePeriodType: e.target.value as 'months' | 'years' })}
                  className="select select-bordered"
                >
                  <option value="months">Months</option>
                  <option value="years">Years</option>
                </select>
              </div>
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Period after graduation with no payments (interest may accrue)
                </span>
              </div>
            </div>

            {/* Repayment Plan */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Repayment Plan</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <select
                value={loanDetails.repaymentPlan}
                onChange={(e) => setLoanDetails({ ...loanDetails, repaymentPlan: e.target.value as 'standard' | 'graduated' | 'income-based' })}
                className="select select-bordered w-full"
              >
                <option value="standard">Standard (Fixed Payments)</option>
                <option value="graduated">Graduated (Increasing Payments)</option>
                <option value="income-based">Income-Based (Variable)</option>
              </select>
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Choose your preferred repayment structure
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
                {/* Origination Fee */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Origination Fee</span>
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={loanDetails.originationFee}
                      onChange={(e) => setLoanDetails({ ...loanDetails, originationFee: Number(e.target.value) })}
                      placeholder="Enter origination fee"
                      className="input input-bordered flex-1"
                      min="0"
                      step="0.01"
                    />
                    <select
                      value={loanDetails.originationFeeType}
                      onChange={(e) => setLoanDetails({ ...loanDetails, originationFeeType: e.target.value as 'percentage' | 'fixed' })}
                      className="select select-bordered"
                    >
                      <option value="percentage">%</option>
                      <option value="fixed">₹</option>
                    </select>
                  </div>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      One-time origination fee charged by the lender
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
                  <span className="text-base-content/70">Average Monthly Payment:</span>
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
                  <span className="text-base-content/70">Origination Fee:</span>
                  <span className="font-semibold">₹{loanDetails.originationFeeAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Effective Rate:</span>
                  <span className="font-semibold text-warning">{loanDetails.effectiveRate}%</span>
                </div>
                <div className="divider"></div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Grace Period:</span>
                  <span className="font-semibold">
                    {loanDetails.gracePeriod} {loanDetails.gracePeriodType}
                    {loanDetails.gracePeriodType === 'years' && loanDetails.gracePeriod > 1 ? 's' : ''}
                    {loanDetails.gracePeriodType === 'months' && loanDetails.gracePeriod > 1 ? 's' : ''}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Repayment Plan:</span>
                  <span className="font-semibold capitalize">{loanDetails.repaymentPlan}</span>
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
                        `Month ${row.month}: EMI ₹${row.emi}, Principal ₹${row.principal}, Interest ₹${row.interest}, Balance ₹${row.remainingBalance}${row.isGracePeriod ? ' (Grace Period)' : ''}`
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
                    <th>Grace Period</th>
                  </tr>
                </thead>
                <tbody>
                  {amortizationSchedule.slice(0, 12).map((row) => (
                    <tr key={row.month} className={row.isGracePeriod ? 'bg-warning/10' : ''}>
                      <td className="font-mono">{row.month}</td>
                      <td className="font-mono">{row.emi.toLocaleString()}</td>
                      <td className="font-mono">{row.principal.toLocaleString()}</td>
                      <td className="font-mono">{row.interest.toLocaleString()}</td>
                      <td className="font-mono">{row.remainingBalance.toLocaleString()}</td>
                      <td className="font-mono">{row.isGracePeriod ? 'Yes' : 'No'}</td>
                    </tr>
                  ))}
                  {amortizationSchedule.length > 12 && (
                    <tr>
                      <td colSpan={6} className="text-center text-base-content/60">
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

      {/* About Student Loans Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">
            About Student Loans
          </h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Student loans are designed specifically for educational expenses and typically offer more favorable terms 
              than other types of loans. They often include grace periods, flexible repayment options, and may qualify 
              for forgiveness programs.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Key Features:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Grace periods after graduation</li>
                  <li>• Lower interest rates than personal loans</li>
                  <li>• Flexible repayment plans</li>
                  <li>• Potential for loan forgiveness</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Repayment Plans:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Standard: Fixed monthly payments</li>
                  <li>• Graduated: Payments increase over time</li>
                  <li>• Income-Based: Payments based on income</li>
                  <li>• Extended: Longer term, lower payments</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <ToolFAQ faqs={getToolById('student-loan-calculator-online')?.faqs || []} />
    </div>
  );
}
