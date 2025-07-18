"use client";

import { useState } from 'react';
import {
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
  BarChart,
  Bar
} from 'recharts';
import AmountInWords from '@/components/AmountInWords';
import CurrencySelector from '@/components/CurrencySelector';
import { getCurrencySymbol } from '@/components/utils/currencyUtils';

interface AFRDetails {
  loanAmount: number;
  afrRate: number;
  actualRate: number;
  loanTerm: number;
  termType: 'years' | 'months';
  paymentFrequency: 'monthly' | 'quarterly' | 'annually';
  imputedInterest: number;
  totalPayments: number;
  totalInterest: number;
  taxImplications: number;
  isBelowAFR: boolean;
  rateDifference: number;
}

interface PaymentSchedule {
  period: number;
  payment: number;
  principal: number;
  interest: number;
  imputedInterest: number;
  remainingBalance: number;
}

export default function AFRCalculator() {
  const [afrDetails, setAfrDetails] = useState<AFRDetails>({
    loanAmount: 100000,
    afrRate: 4.5,
    actualRate: 2.0,
    loanTerm: 5,
    termType: 'years',
    paymentFrequency: 'monthly',
    imputedInterest: 0,
    totalPayments: 0,
    totalInterest: 0,
    taxImplications: 0,
    isBelowAFR: false,
    rateDifference: 0
  });

  const [paymentSchedule, setPaymentSchedule] = useState<PaymentSchedule[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'schedule'>(null);
  const [activeChart, setActiveChart] = useState<'breakdown' | 'comparison' | 'balance' | 'tax'>('breakdown');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [showDownloadOptions, setShowDownloadOptions] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);
  const [displayedPeriods, setDisplayedPeriods] = useState(12);
  const [selectedCurrency, setSelectedCurrency] = useState('USD');

  // Calculate payment using the formula: P = L[c(1 + c)^n]/[(1 + c)^n - 1]
  const calculatePayment = (principal: number, rate: number, periods: number): number => {
    const periodicRate = rate / 100;
    
    if (periodicRate === 0) return principal / periods;
    
    const payment = principal * periodicRate * Math.pow(1 + periodicRate, periods) / 
                   (Math.pow(1 + periodicRate, periods) - 1);
    
    return Math.round(payment * 100) / 100;
  };

  // Calculate payment schedule
  const calculatePaymentSchedule = (principal: number, rate: number, periods: number): PaymentSchedule[] => {
    const periodicRate = rate / 100;
    const payment = calculatePayment(principal, rate, periods);
    const schedule: PaymentSchedule[] = [];
    
    let remainingBalance = principal;
    
    for (let period = 1; period <= periods; period++) {
      const interest = remainingBalance * periodicRate;
      const principalPaid = payment - interest;
      remainingBalance = remainingBalance - principalPaid;
      
      schedule.push({
        period,
        payment: Math.round(payment * 100) / 100,
        principal: Math.round(principalPaid * 100) / 100,
        interest: Math.round(interest * 100) / 100,
        imputedInterest: 0, // Will be calculated separately
        remainingBalance: Math.max(0, Math.round(remainingBalance * 100) / 100)
      });
    }
    
    return schedule;
  };

  // Calculate imputed interest (difference between AFR and actual rate)
  const calculateImputedInterest = (principal: number, afrRate: number, actualRate: number, periods: number): number => {
    const afrPayment = calculatePayment(principal, afrRate, periods);
    const actualPayment = calculatePayment(principal, actualRate, periods);
    const afrTotal = afrPayment * periods;
    const actualTotal = actualPayment * periods;
    
    return Math.round((afrTotal - actualTotal) * 100) / 100;
  };

  // Process AFR calculation
  const calculateAFR = () => {
    const periods = afrDetails.termType === 'years' ? afrDetails.loanTerm * 12 : afrDetails.loanTerm;
    const adjustedPeriods = afrDetails.paymentFrequency === 'monthly' ? periods : 
                           afrDetails.paymentFrequency === 'quarterly' ? periods / 3 : periods / 12;
    
    const afrPayment = calculatePayment(afrDetails.loanAmount, afrDetails.afrRate, adjustedPeriods);
    const actualPayment = calculatePayment(afrDetails.loanAmount, afrDetails.actualRate, adjustedPeriods);
    
    const afrTotal = afrPayment * adjustedPeriods;
    const actualTotal = actualPayment * adjustedPeriods;
    const afrInterest = afrTotal - afrDetails.loanAmount;
    const actualInterest = actualTotal - afrDetails.loanAmount;
    
    const imputedInterest = afrInterest - actualInterest;
    const rateDifference = afrDetails.afrRate - afrDetails.actualRate;
    const isBelowAFR = afrDetails.actualRate < afrDetails.afrRate;
    const taxImplications = imputedInterest * 0.37; // Assuming 37% tax bracket
    
    const schedule = calculatePaymentSchedule(afrDetails.loanAmount, afrDetails.actualRate, adjustedPeriods);
    
    // Add imputed interest to schedule
    const updatedSchedule = schedule.map(row => ({
      ...row,
      imputedInterest: isBelowAFR ? (imputedInterest / adjustedPeriods) : 0
    }));
    
    setAfrDetails(prev => ({
      ...prev,
      imputedInterest,
      totalPayments: actualTotal,
      totalInterest: actualInterest,
      taxImplications,
      isBelowAFR,
      rateDifference
    }));
    
    setPaymentSchedule(updatedSchedule);
    setIsCalculated(true);
    setDisplayedPeriods(12);
  };

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'schedule') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Download as CSV
  const downloadCSV = () => {
    const headers = 'Period,Payment,Principal,Interest,Imputed Interest,Remaining Balance\n';
    const csvContent = headers + paymentSchedule.map(row => 
      `${row.period},${row.payment},${row.principal},${row.interest},${row.imputedInterest},${row.remainingBalance}`
    ).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `afr-schedule-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Download as Excel
  const downloadExcel = () => {
    const excelContent = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
        <head>
          <meta charset="UTF-8">
          <title>AFR Loan Schedule</title>
          <style>
            table { border-collapse: collapse; width: 100%; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background-color: #f2f2f2; font-weight: bold; }
            .summary { margin-bottom: 20px; }
          </style>
        </head>
        <body>
          <div class="summary">
            <h2>AFR Loan Summary</h2>
            <table>
              <tr><td>Loan Amount:</td><td>${getCurrencySymbol(selectedCurrency)}${afrDetails.loanAmount.toLocaleString()}</td></tr>
              <tr><td>AFR Rate:</td><td>${afrDetails.afrRate}%</td></tr>
              <tr><td>Actual Rate:</td><td>${afrDetails.actualRate}%</td></tr>
              <tr><td>Rate Difference:</td><td>${afrDetails.rateDifference}%</td></tr>
              <tr><td>Imputed Interest:</td><td>${getCurrencySymbol(selectedCurrency)}${afrDetails.imputedInterest.toLocaleString()}</td></tr>
              <tr><td>Tax Implications:</td><td>${getCurrencySymbol(selectedCurrency)}${afrDetails.taxImplications.toLocaleString()}</td></tr>
            </table>
          </div>
          <h2>Payment Schedule</h2>
          <table>
            <thead>
              <tr>
                <th>Period</th>
                <th>Payment</th>
                <th>Principal</th>
                <th>Interest</th>
                <th>Imputed Interest</th>
                <th>Remaining Balance</th>
              </tr>
            </thead>
            <tbody>
              ${paymentSchedule.map(row => `
                <tr>
                  <td>${row.period}</td>
                  <td>${getCurrencySymbol(selectedCurrency)}${row.payment.toLocaleString()}</td>
                  <td>${getCurrencySymbol(selectedCurrency)}${row.principal.toLocaleString()}</td>
                  <td>${getCurrencySymbol(selectedCurrency)}${row.interest.toLocaleString()}</td>
                  <td>${getCurrencySymbol(selectedCurrency)}${row.imputedInterest.toLocaleString()}</td>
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
    a.download = `afr-schedule-${new Date().toISOString().split('T')[0]}.xls`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Clear all
  const clearAll = () => {
    setAfrDetails({
      loanAmount: 0,
      afrRate: 0,
      actualRate: 0,
      loanTerm: 1,
      termType: 'years',
      paymentFrequency: 'monthly',
      imputedInterest: 0,
      totalPayments: 0,
      totalInterest: 0,
      taxImplications: 0,
      isBelowAFR: false,
      rateDifference: 0
    });
    setPaymentSchedule([]);
    setIsCalculated(false);
    setDisplayedPeriods(12);
  };

  // Prepare data for charts
  const breakdownData = [
    { name: 'Principal', value: afrDetails.loanAmount },
    { name: 'Actual Interest', value: afrDetails.totalInterest },
    { name: 'Imputed Interest', value: afrDetails.imputedInterest }
  ];

  const COLORS = ['#0088FE', '#FF8042', '#FFBB28'];

  // Prepare comparison data
  const comparisonData = [
    { rate: 'AFR Rate', value: afrDetails.afrRate, color: '#FF8042' },
    { rate: 'Actual Rate', value: afrDetails.actualRate, color: '#0088FE' }
  ];

  // Prepare balance data
  const balanceData = paymentSchedule.map(row => ({
    period: row.period,
    balance: row.remainingBalance
  }));

  // Prepare tax implications data
  const taxData = [
    { name: 'Imputed Interest', value: afrDetails.imputedInterest },
    { name: 'Tax Liability', value: afrDetails.taxImplications }
  ];

  // Custom tooltips
  const ComparisonTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ dataKey: string; value: number }>; label?: string }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">Rate: <span className="font-medium">{payload[0].value}%</span></p>
        </div>
      );
    }
    return null;
  };

  const BalanceTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) => {
    if (active && payload && payload.length) {
      const value = payload[0].value ?? 0;
      
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Period {label}</p>
          <p className="text-sm">Remaining Balance: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{value.toLocaleString()}</span></p>
        </div>
      );
    }
    return null;
  };

  const TaxTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ dataKey: string; value: number }>; label?: string }) => {
    if (active && payload && payload.length) {
      const value = payload[0].value ?? 0;
      
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">Amount: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{value.toLocaleString()}</span></p>
        </div>
      );
    }
    return null;
  };

  // Input change handlers
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setAfrDetails(prev => ({
      ...prev,
      [name]: ['loanAmount', 'afrRate', 'actualRate', 'loanTerm'].includes(name) 
        ? Number(value) 
        : value
    }));
  };

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setAfrDetails(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="space-y-3">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            {/* Loan Amount and AFR Rate - Side by side on larger screens */}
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
                    name="loanAmount"
                    value={afrDetails.loanAmount}
                    onChange={handleInputChange}
                    className="input input-bordered w-full"
                    min="1000"
                    step="1000"
                    placeholder="Loan amount"
                  />
                  <AmountInWords amount={afrDetails.loanAmount} currency={selectedCurrency} />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Enter the principal amount of the loan
                    </span>
                  </div>
                </div>
              </div>

              {/* AFR Rate - Takes less space on large screens */}
              <div className="w-full lg:w-1/4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">AFR Rate (%)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    name="afrRate"
                    value={afrDetails.afrRate}
                    onChange={handleInputChange}
                    className="input input-bordered w-full"
                    min="0"
                    step="0.1"
                    placeholder="AFR rate"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Applicable Federal Rate for the loan term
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

            {/* Actual Rate and Loan Term */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Actual Interest Rate (%)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    name="actualRate"
                    value={afrDetails.actualRate}
                    onChange={handleInputChange}
                    className="input input-bordered w-full"
                    min="0"
                    step="0.1"
                    placeholder="Actual rate"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      The actual interest rate charged on the loan
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Loan Term</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      name="loanTerm"
                      value={afrDetails.loanTerm}
                      onChange={handleInputChange}
                      className="input input-bordered flex-1"
                      min="1"
                      step="1"
                      placeholder="Term"
                    />
                    <select
                      name="termType"
                      value={afrDetails.termType}
                      onChange={handleSelectChange}
                      className="select select-bordered"
                    >
                      <option value="years">Years</option>
                      <option value="months">Months</option>
                    </select>
                  </div>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Duration of the loan
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Frequency */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Payment Frequency</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <select
                name="paymentFrequency"
                value={afrDetails.paymentFrequency}
                onChange={handleSelectChange}
                className="select select-bordered w-full"
              >
                <option value="monthly">Monthly</option>
                <option value="quarterly">Quarterly</option>
                <option value="annually">Annually</option>
              </select>
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  How often payments are made
                </span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Loan Amount: ${getCurrencySymbol(selectedCurrency)}${afrDetails.loanAmount.toLocaleString()}\nAFR Rate: ${afrDetails.afrRate}%\nActual Rate: ${afrDetails.actualRate}%\nImputed Interest: ${getCurrencySymbol(selectedCurrency)}${afrDetails.imputedInterest.toLocaleString()}\nTax Implications: ${getCurrencySymbol(selectedCurrency)}${afrDetails.taxImplications.toLocaleString()}`,
                  'summary'
                )}
                disabled={afrDetails.imputedInterest === 0}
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

            {/* AFR Information */}
            <div className="card bg-base-200/30 border border-base-300/50">
              <div className="card-body p-4">
                <h3 className="card-title text-sm font-medium text-base-content/80 mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  About AFR (Applicable Federal Rate)
                </h3>
                <div className="text-sm text-base-content/70 space-y-3">
                  <p>
                    The AFR is the minimum interest rate that the IRS allows for private loans. 
                    If you charge less than the AFR, the IRS may impute interest income.
                  </p>
                  
                  {/* Payment Formula */}
                  <div>
                    <div className="font-semibold text-xs text-base-content/80 mb-1">Payment Calculation:</div>
                    <div className="font-mono bg-base-100 p-2 rounded border text-center">
                      <div className="text-sm font-semibold">P = L[c(1 + c)^n]/[(1 + c)^n - 1]</div>
                      <div className="text-xs text-base-content/60 mt-1">if c ≠ 0, else P = L / n</div>
                    </div>
                  </div>
                  
                  {/* Imputed Interest Formula */}
                  <div>
                    <div className="font-semibold text-xs text-base-content/80 mb-1">Imputed Interest:</div>
                    <div className="font-mono bg-base-100 p-2 rounded border text-center">
                      <div className="text-sm font-semibold">Imputed Interest = (AFR Total - Actual Total)</div>
                    </div>
                  </div>
                  
                  {/* Tax Implications Formula */}
                  <div>
                    <div className="font-semibold text-xs text-base-content/80 mb-1">Tax Implications:</div>
                    <div className="font-mono bg-base-100 p-2 rounded border text-center">
                      <div className="text-sm font-semibold">Tax = Imputed Interest × 0.37 (37% tax bracket)</div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    <div><strong>Below AFR:</strong> May trigger imputed interest</div>
                    <div><strong>Above AFR:</strong> Generally acceptable</div>
                    <div><strong>Imputed Interest:</strong> Taxable income to lender</div>
                    <div><strong>Tax Implications:</strong> Based on marginal tax rate</div>
                  </div>
                  
                  <div className="text-xs text-base-content/60 mt-2 p-2 bg-base-100 rounded border">
                    <strong>Variables:</strong> L = Loan amount, c = Periodic rate (rate/100), n = Total periods
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Results Section - Right Side */}
        <div className="space-y-3">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button
                onClick={calculateAFR}
                className="btn btn-primary w-full btn-lg"
                disabled={afrDetails.loanAmount <= 0 || afrDetails.afrRate <= 0 || afrDetails.actualRate < 0 || afrDetails.loanTerm <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate AFR Analysis
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter loan details and click Calculate to see AFR analysis
                </p>
              )}
            </div>
          </div>

          {/* AFR Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">AFR Analysis Summary</h3>
                <div className="space-y-3">
                  <div className={`alert ${afrDetails.isBelowAFR ? 'alert-warning' : 'alert-success'}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>
                      {afrDetails.isBelowAFR 
                        ? `Rate is ${afrDetails.rateDifference.toFixed(2)}% below AFR - Imputed interest applies`
                        : `Rate is ${Math.abs(afrDetails.rateDifference).toFixed(2)}% above AFR - No imputed interest`
                      }
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Rate Difference:</span>
                    <span className={`font-semibold ${afrDetails.isBelowAFR ? 'text-warning' : 'text-success'}`}>
                      {afrDetails.rateDifference.toFixed(2)}%
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Imputed Interest:</span>
                    <span className="font-semibold text-warning">
                      {getCurrencySymbol(selectedCurrency)}{afrDetails.imputedInterest.toLocaleString()}
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Tax Implications:</span>
                    <span className="font-semibold text-error">
                      {getCurrencySymbol(selectedCurrency)}{afrDetails.taxImplications.toLocaleString()}
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Payments:</span>
                    <span className="font-semibold">
                      {getCurrencySymbol(selectedCurrency)}{afrDetails.totalPayments.toLocaleString()}
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Interest:</span>
                    <span className="font-semibold">
                      {getCurrencySymbol(selectedCurrency)}{afrDetails.totalInterest.toLocaleString()}
                    </span>
                  </div>
                  
                  <div className="divider"></div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Loan Term:</span>
                    <span className="font-semibold">
                      {afrDetails.loanTerm} {afrDetails.termType}
                      {afrDetails.termType === 'years' && afrDetails.loanTerm > 1 ? 's' : ''}
                      {afrDetails.termType === 'months' && afrDetails.loanTerm > 1 ? 's' : ''}
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Payment Frequency:</span>
                    <span className="font-semibold capitalize">
                      {afrDetails.paymentFrequency}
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
                      onClick={() => setActiveChart('comparison')}
                      className={`btn btn-xs ${activeChart === 'comparison' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Rates
                    </button>
                    <button
                      onClick={() => setActiveChart('balance')}
                      className={`btn btn-xs ${activeChart === 'balance' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Balance
                    </button>
                    <button
                      onClick={() => setActiveChart('tax')}
                      className={`btn btn-xs ${activeChart === 'tax' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Tax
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
                  
                  {activeChart === 'comparison' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={comparisonData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="rate" />
                        <YAxis 
                          tickFormatter={(value) => `${value}%`}
                        />
                        <Tooltip content={<ComparisonTooltip />} />
                        <Bar dataKey="value" fill="#8884d8" />
                      </BarChart>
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
                        <XAxis dataKey="period" />
                        <YAxis 
                          tickFormatter={(value) => `${getCurrencySymbol(selectedCurrency)}${(value / 1000).toFixed(0)}k`}
                        />
                        <Tooltip content={<BalanceTooltip />} />
                        <Line type="monotone" dataKey="balance" stroke="#8884d8" strokeWidth={2} dot={false} />
                        <Legend />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'tax' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={taxData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                        >
                          {taxData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={index === 0 ? '#FF8042' : '#FF0000'} />
                          ))}
                        </Pie>
                        <Tooltip 
                          formatter={(value) => [`${getCurrencySymbol(selectedCurrency)}${Number(value).toLocaleString()}`, '']}
                        />
                        <Legend />
                      </PieChart>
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
                      disabled={paymentSchedule.length === 0}
                      className="btn btn-outline btn-sm"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      Download Schedule
                    </button>
                    <button
                      onClick={() => copyToClipboard(
                        paymentSchedule.map(row => 
                          `Period ${row.period}: Payment ${getCurrencySymbol(selectedCurrency)}${row.payment}, Principal ${getCurrencySymbol(selectedCurrency)}${row.principal}, Interest ${getCurrencySymbol(selectedCurrency)}${row.interest}, Imputed Interest ${getCurrencySymbol(selectedCurrency)}${row.imputedInterest}, Balance ${getCurrencySymbol(selectedCurrency)}${row.remainingBalance}`
                        ).join('\n'),
                        'schedule'
                      )}
                      disabled={paymentSchedule.length === 0}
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

      {/* Payment Schedule */}
      {isCalculated && paymentSchedule.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Payment Schedule</h3>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Period</th>
                    <th>Payment</th>
                    <th>Principal</th>
                    <th>Interest</th>
                    <th>Imputed Interest</th>
                    <th>Remaining Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {paymentSchedule.slice(0, displayedPeriods).map((row) => (
                    <tr key={row.period}>
                      <td className="font-mono">{row.period}</td>
                      <td className="font-mono">{getCurrencySymbol(selectedCurrency)}{row.payment.toLocaleString()}</td>
                      <td className="font-mono">{getCurrencySymbol(selectedCurrency)}{row.principal.toLocaleString()}</td>
                      <td className="font-mono">{getCurrencySymbol(selectedCurrency)}{row.interest.toLocaleString()}</td>
                      <td className="font-mono">{getCurrencySymbol(selectedCurrency)}{row.imputedInterest.toLocaleString()}</td>
                      <td className="font-mono">{getCurrencySymbol(selectedCurrency)}{row.remainingBalance.toLocaleString()}</td>
                    </tr>
                  ))}
                  {paymentSchedule.length > displayedPeriods && (
                    <tr>
                      <td colSpan={6} className="text-center text-base-content/60">
                        ... and {paymentSchedule.length - displayedPeriods} more periods
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <div className="mt-4 text-center">
              {paymentSchedule.length > displayedPeriods ? (
                <button
                  onClick={() => setDisplayedPeriods(Math.min(displayedPeriods + 20, paymentSchedule.length))}
                  className="btn btn-outline btn-sm"
                >
                  Show {Math.min(20, paymentSchedule.length - displayedPeriods)} More Periods
                </button>
              ) : (
                <div className="text-sm text-base-content/60">
                  All {paymentSchedule.length} periods displayed
                </div>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
