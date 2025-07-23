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

interface LoanDetails {
  carPrice: number;
  downPayment: number;
  tradeInValue: number;
  loanAmount: number;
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
  totalCost: number;
  downPaymentPercentage: number;
  loanToValueRatio: number;
}

interface AmortizationRow {
  month: number;
  emi: number;
  principal: number;
  interest: number;
  remainingBalance: number;
}

export default function AutoLoanCalculator() {
  const [loanDetails, setLoanDetails] = useState<LoanDetails>({
    carPrice: 1500000, // 15 lakh - typical car price
    downPayment: 300000, // 20% down payment
    tradeInValue: 0,
    loanAmount: 1200000,
    interestRate: 8.5, // Auto loan rates are typically higher than home loans
    tenure: 5,
    tenureType: 'years',
    emi: 0,
    totalInterest: 0,
    totalAmount: 0,
    processingFee: 1,
    processingFeeType: 'percentage',
    processingFeeAmount: 0,
    effectiveRate: 0,
    totalCost: 0,
    downPaymentPercentage: 20,
    loanToValueRatio: 80
  });

  const [amortizationSchedule, setAmortizationSchedule] = useState<AmortizationRow[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'schedule'>(null);
  const [activeChart, setActiveChart] = useState<'breakdown' | 'payment' | 'balance' | 'yearly'>('breakdown');
  const [showDownloadOptions, setShowDownloadOptions] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);
  const [displayedMonths, setDisplayedMonths] = useState(10);
  const [selectedCurrency, setSelectedCurrency] = useState('INR');
  const [isChartLoading, setIsChartLoading] = useState(false);
  const [chartData, setChartData] = useState<{
    breakdown: Array<{ name: string; value: number }>;
    payment: Array<{ month: number; principal: number; interest: number }>;
    balance: Array<{ month: number; balance: number }>;
    yearly: Array<{ year: string; principal: number; interest: number; total: number }>;
  }>({
    breakdown: [],
    payment: [],
    balance: [],
    yearly: []
  });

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

  // Prepare chart data in background
  const prepareChartData = async (schedule: AmortizationRow[], downPayment: number, tradeInValue: number, loanAmount: number, totalInterest: number, processingFee: number) => {
    return new Promise<{
      breakdown: Array<{ name: string; value: number }>;
      payment: Array<{ month: number; principal: number; interest: number }>;
      balance: Array<{ month: number; balance: number }>;
      yearly: Array<{ year: string; principal: number; interest: number; total: number }>;
    }>((resolve) => {
      // Use setTimeout to move to next tick and avoid blocking UI
      setTimeout(() => {
        // Breakdown data
        const breakdownData = [
          { name: 'Down Payment', value: downPayment },
          { name: 'Trade-in Value', value: tradeInValue },
          { name: 'Loan Amount', value: loanAmount },
          { name: 'Interest', value: totalInterest },
          { name: 'Processing Fee', value: processingFee }
        ];

        // Payment composition data
        const paymentCompositionData = schedule.map(row => ({
          month: row.month,
          principal: row.principal,
          interest: row.interest
        }));

        // Balance data
        const balanceData = schedule.map(row => ({
          month: row.month,
          balance: row.remainingBalance
        }));

        // Yearly breakdown data
        const yearlyBreakdown = [];
        if (schedule.length > 0) {
          const totalYears = Math.ceil(schedule.length / 12);
          for (let year = 1; year <= totalYears; year++) {
            const startMonth = (year - 1) * 12;
            const endMonth = Math.min(year * 12, schedule.length);
            
            let principal = 0;
            let interest = 0;
            
            for (let i = startMonth; i < endMonth; i++) {
              principal += schedule[i].principal;
              interest += schedule[i].interest;
            }
            
            yearlyBreakdown.push({
              year: `Year ${year}`,
              principal: Math.round(principal),
              interest: Math.round(interest),
              total: Math.round(principal + interest)
            });
          }
        }

        resolve({
          breakdown: breakdownData,
          payment: paymentCompositionData,
          balance: balanceData,
          yearly: yearlyBreakdown
        });
      }, 0);
    });
  };

  // Process loan calculation
  const calculateLoan = async () => {
    // Calculate loan amount
    const loanAmount = loanDetails.carPrice - loanDetails.downPayment - loanDetails.tradeInValue;
    const downPaymentPercentage = (loanDetails.downPayment / loanDetails.carPrice) * 100;
    const loanToValueRatio = (loanAmount / loanDetails.carPrice) * 100;
    
    const tenureInMonths = loanDetails.tenureType === 'years' ? loanDetails.tenure * 12 : loanDetails.tenure;
    const emi = calculateEMI(loanAmount, loanDetails.interestRate, tenureInMonths);
    const totalAmount = emi * tenureInMonths;
    const totalInterest = totalAmount - loanAmount;
    
    const processingFeeAmount = loanDetails.processingFeeType === 'percentage' 
      ? (loanAmount * loanDetails.processingFee / 100)
      : loanDetails.processingFee;
    
    const effectiveRate = calculateEffectiveRate(loanAmount, totalInterest, processingFeeAmount, tenureInMonths);
    const totalCost = loanDetails.carPrice + totalInterest + processingFeeAmount;
    
    const schedule = calculateAmortizationSchedule(loanAmount, loanDetails.interestRate, tenureInMonths);
    
    setLoanDetails(prev => ({
      ...prev,
      loanAmount,
      emi,
      totalInterest,
      totalAmount,
      processingFeeAmount,
      effectiveRate,
      totalCost,
      downPaymentPercentage,
      loanToValueRatio
    }));
    
    setAmortizationSchedule(schedule);
    setIsCalculated(true);
    setDisplayedMonths(10); // Reset to show first 10 months

    // Prepare chart data in background
    setIsChartLoading(true);
    try {
      const data = await prepareChartData(schedule, loanDetails.downPayment, loanDetails.tradeInValue, loanAmount, totalInterest, processingFeeAmount);
      setChartData(data);
    } catch (error) {
      console.error('Error preparing chart data:', error);
    } finally {
      setIsChartLoading(false);
    }
  };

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
    a.download = `auto-loan-schedule-${new Date().toISOString().split('T')[0]}.csv`;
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
          <title>Auto Loan Amortization Schedule</title>
          <style>
            table { border-collapse: collapse; width: 100%; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background-color: #f2f2f2; font-weight: bold; }
            .summary { margin-bottom: 20px; }
          </style>
        </head>
        <body>
          <div class="summary">
            <h2>Auto Loan Summary</h2>
            <table>
              <tr><td>Car Price:</td><td>₹${loanDetails.carPrice.toLocaleString()}</td></tr>
              <tr><td>Down Payment:</td><td>₹${loanDetails.downPayment.toLocaleString()}</td></tr>
              <tr><td>Trade-in Value:</td><td>₹${loanDetails.tradeInValue.toLocaleString()}</td></tr>
              <tr><td>Loan Amount:</td><td>₹${loanDetails.loanAmount.toLocaleString()}</td></tr>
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
    a.download = `auto-loan-schedule-${new Date().toISOString().split('T')[0]}.xls`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Clear all
  const clearAll = () => {
    setLoanDetails({
      carPrice: 0,
      downPayment: 0,
      tradeInValue: 0,
      loanAmount: 0,
      interestRate: 0,
      tenure: 0,
      tenureType: 'years',
      emi: 0,
      totalInterest: 0,
      totalAmount: 0,
      processingFee: 0,
      processingFeeType: 'percentage',
      processingFeeAmount: 0,
      effectiveRate: 0,
      totalCost: 0,
      downPaymentPercentage: 0,
      loanToValueRatio: 0
    });
    setAmortizationSchedule([]);
    setIsCalculated(false);
    setDisplayedMonths(10);
    setChartData({
      breakdown: [],
      payment: [],
      balance: [],
      yearly: []
    });
    setIsChartLoading(false);
  };

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#FF6B6B'];

  // Custom tooltip for payment composition chart
  const PaymentTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ dataKey: string; value: number }>; label?: string }) => {
    if (active && payload && payload.length) {
      const principal = payload.find((item) => item.dataKey === 'principal')?.value ?? 0;
      const interest = payload.find((item) => item.dataKey === 'interest')?.value ?? 0;
      
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Month {label}</p>
          <p className="text-sm">Principal: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{principal.toLocaleString()}</span></p>
          <p className="text-sm">Interest: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{interest.toLocaleString()}</span></p>
          <p className="text-sm">Total: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{(principal + interest).toLocaleString()}</span></p>
        </div>
      );
    }
    return null;
  };

  // Custom tooltip for balance chart
  const BalanceTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) => {
    if (active && payload && payload.length) {
      const value = payload[0].value ?? 0;
      
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Month {label}</p>
          <p className="text-sm">Remaining Balance: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{value.toLocaleString()}</span></p>
        </div>
      );
    }
    return null;
  };

  // Custom tooltip for yearly breakdown
  const YearlyTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ dataKey: string; value: number }>; label?: string }) => {
    if (active && payload && payload.length) {
      const principal = payload.find((item) => item.dataKey === 'principal')?.value ?? 0;
      const interest = payload.find((item) => item.dataKey === 'interest')?.value ?? 0;
      
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Year {label}</p>
          <p className="text-sm">Principal: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{principal.toLocaleString()}</span></p>
          <p className="text-sm">Interest: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{interest.toLocaleString()}</span></p>
          <p className="text-sm">Total: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{(principal + interest).toLocaleString()}</span></p>
        </div>
      );
    }
    return null;
  };

  // Typed input change handler
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setLoanDetails(prev => ({
      ...prev,
      [name]: ['carPrice', 'downPayment', 'tradeInValue', 'interestRate', 'tenure', 'processingFee'].includes(name) 
        ? Number(value) 
        : value
    }));
  };

  // Typed select change handler
  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setLoanDetails(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle chart switching with background processing
  const handleChartSwitch = async (chartType: 'breakdown' | 'payment' | 'balance' | 'yearly') => {
    if (activeChart === chartType) return;
    
    setIsChartLoading(true);
    setActiveChart(chartType);
    
    // Simulate processing time for chart data preparation
    setTimeout(() => {
      setIsChartLoading(false);
    }, 300);
  };

  return (
    <div className="space-y-3">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            {/* Car Price and Interest Rate - Side by side on larger screens */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Car Price - Takes more space on large screens */}
              <div className="w-full lg:w-3/4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Car Price</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    name="carPrice"
                    value={loanDetails.carPrice}
                    onChange={handleInputChange}
                    className="input input-bordered w-full"
                    min="100000"
                    step="10000"
                    placeholder="Car price"
                  />
                  <AmountInWords amount={loanDetails.carPrice} currency={selectedCurrency} />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Total cost of the vehicle including taxes and fees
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
                    name="interestRate"
                    value={loanDetails.interestRate}
                    onChange={handleInputChange}
                    className="input input-bordered w-full"
                    min="0"
                    step="0.1"
                    placeholder="Interest rate"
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

            {/* Down Payment and Trade-in Value */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Down Payment</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    name="downPayment"
                    value={loanDetails.downPayment}
                    onChange={handleInputChange}
                    className="input input-bordered w-full"
                    min="0"
                    step="10000"
                    placeholder="Down payment"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Initial payment (typically 10-20% of car price)
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Trade-in Value</span>
                    <span className="label-text-alt text-base-content/60">Optional</span>
                  </label>
                  <input
                    type="number"
                    name="tradeInValue"
                    value={loanDetails.tradeInValue}
                    onChange={handleInputChange}
                    className="input input-bordered w-full"
                    min="0"
                    step="10000"
                    placeholder="Trade-in value"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Value of your current vehicle if trading in
                    </span>
                  </div>
                </div>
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
                  name="tenure"
                  value={loanDetails.tenure}
                  onChange={handleInputChange}
                  className="input input-bordered flex-1"
                  min="1"
                  step="1"
                  placeholder="Tenure"
                />
                <select
                  name="tenureType"
                  value={loanDetails.tenureType}
                  onChange={handleSelectChange}
                  className="select select-bordered"
                >
                  <option value="years">Years</option>
                  <option value="months">Months</option>
                </select>
              </div>
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Loan repayment period (typically 3-7 years)
                </span>
              </div>
            </div>

            {/* Processing Fee */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Processing Fee</span>
                <span className="label-text-alt text-base-content/60">Optional</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  name="processingFee"
                  value={loanDetails.processingFee}
                  onChange={handleInputChange}
                  className="input input-bordered flex-1"
                  min="0"
                  step="0.1"
                  placeholder="Processing fee"
                />
                <select
                  name="processingFeeType"
                  value={loanDetails.processingFeeType}
                  onChange={handleSelectChange}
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

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Car Price: ${getCurrencySymbol(selectedCurrency)}${loanDetails.carPrice.toLocaleString()}\nDown Payment: ${getCurrencySymbol(selectedCurrency)}${loanDetails.downPayment.toLocaleString()}\nTrade-in: ${getCurrencySymbol(selectedCurrency)}${loanDetails.tradeInValue.toLocaleString()}\nLoan Amount: ${getCurrencySymbol(selectedCurrency)}${loanDetails.loanAmount.toLocaleString()}\nEMI: ${getCurrencySymbol(selectedCurrency)}${loanDetails.emi.toLocaleString()}\nTotal Interest: ${getCurrencySymbol(selectedCurrency)}${loanDetails.totalInterest.toLocaleString()}\nTotal Cost: ${getCurrencySymbol(selectedCurrency)}${loanDetails.totalCost.toLocaleString()}`,
                  'summary'
                )}
                disabled={loanDetails.emi === 0}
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
                disabled={loanDetails.carPrice <= 0 || loanDetails.interestRate <= 0 || loanDetails.tenure <= 0}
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
                    <span className="text-base-content/70">Loan Amount:</span>
                    <span className="font-semibold">{getCurrencySymbol(selectedCurrency)}{loanDetails.loanAmount.toLocaleString()}</span>
                  </div>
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
                    <span className="text-base-content/70">Total Cost:</span>
                    <span className="font-semibold text-success">{getCurrencySymbol(selectedCurrency)}{loanDetails.totalCost.toLocaleString()}</span>
                  </div>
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
                      onClick={() => handleChartSwitch('breakdown')}
                      className={`btn btn-xs ${activeChart === 'breakdown' ? 'btn-primary' : 'btn-ghost'}`}
                      disabled={isChartLoading}
                    >
                      Breakdown
                    </button>
                    <button
                      onClick={() => handleChartSwitch('payment')}
                      className={`btn btn-xs ${activeChart === 'payment' ? 'btn-primary' : 'btn-ghost'}`}
                      disabled={isChartLoading}
                    >
                      Payments
                    </button>
                    <button
                      onClick={() => handleChartSwitch('balance')}
                      className={`btn btn-xs ${activeChart === 'balance' ? 'btn-primary' : 'btn-ghost'}`}
                      disabled={isChartLoading}
                    >
                      Balance
                    </button>
                    <button
                      onClick={() => handleChartSwitch('yearly')}
                      className={`btn btn-xs ${activeChart === 'yearly' ? 'btn-primary' : 'btn-ghost'}`}
                      disabled={isChartLoading}
                    >
                      Yearly
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <div className="text-center">
                        <div className="loading loading-spinner loading-lg text-primary mb-2"></div>
                        <p className="text-sm text-base-content/60">Preparing chart...</p>
                      </div>
                    </div>
                  ) : (
                    <>
                      {activeChart === 'breakdown' && chartData.breakdown.length > 0 && (
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={chartData.breakdown}
                              cx="50%"
                              cy="50%"
                              labelLine={false}
                              outerRadius={80}
                              fill="#8884d8"
                              dataKey="value"
                              label={({ name, percent }: { name: string; percent: number }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                            >
                              {chartData.breakdown.map((entry, index) => (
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
                      
                      {activeChart === 'payment' && chartData.payment.length > 0 && (
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart
                            data={chartData.payment}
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
                            <Line type="monotone" dataKey="principal" stroke="#0088FE" fill="#0088FE" name="Principal" />
                            <Line type="monotone" dataKey="interest" stroke="#FF8042" fill="#FF8042" name="Interest" />
                            <Legend />
                          </LineChart>
                        </ResponsiveContainer>
                      )}
                      
                      {activeChart === 'balance' && chartData.balance.length > 0 && (
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart
                            data={chartData.balance}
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
                      
                      {activeChart === 'yearly' && chartData.yearly.length > 0 && (
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart
                            data={chartData.yearly}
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
                    </>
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
                      {copied === "schedule" ? "Copied!" : "Copy Schedule"}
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


       {/* Auto Loan Formula */}
       <div className="card bg-base-200/30 border border-base-300/50">
              <div className="card-body p-4">
                <h3 className="card-title text-sm font-medium text-base-content/80 mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                  Auto Loan Calculation Formulas
                </h3>
                <div className="text-sm text-base-content/70 space-y-3">
                  {/* Loan Amount Formula */}
                  <div>
                    <div className="font-semibold text-xs text-base-content/80 mb-1">Loan Amount:</div>
                    <div className="font-mono bg-base-100 p-2 rounded border text-center">
                      <div className="text-sm font-semibold">Loan Amount = Car Price - Down Payment - Trade-in Value</div>
                    </div>
                  </div>
                  
                  {/* EMI Formula */}
                  <div>
                    <div className="font-semibold text-xs text-base-content/80 mb-1">Monthly EMI:</div>
                    <div className="font-mono bg-base-100 p-3 rounded border text-center">
                      <div className="text-base font-semibold mb-1">EMI = P × r × (1 + r)ⁿ / [(1 + r)ⁿ - 1]</div>
                      <div className="text-xs text-base-content/60 mt-1">if r ≠ 0, else EMI = P / n</div>
                    </div>
                  </div>
                  
                  {/* Processing Fee Formula */}
                  <div>
                    <div className="font-semibold text-xs text-base-content/80 mb-1">Processing Fee:</div>
                    <div className="font-mono bg-base-100 p-2 rounded border text-center">
                      <div className="text-sm font-semibold">
                        {loanDetails.processingFeeType === 'percentage' ? 'Fee = Loan Amount × (Fee%) / 100' : 'Fee = Fixed Amount'}
                      </div>
                    </div>
                  </div>
                  
                  {/* Effective Rate Formula */}
                  <div>
                    <div className="font-semibold text-xs text-base-content/80 mb-1">Effective Rate (including processing fee):</div>
                    <div className="font-mono bg-base-100 p-2 rounded border text-center">
                      <div className="text-sm font-semibold">Effective Rate = [(Total Interest + Processing Fee) / Loan Amount] × (12 / n) × 100</div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    <div><strong>P</strong> = Loan amount</div>
                    <div><strong>r</strong> = Monthly interest rate (Annual rate ÷ 12 ÷ 100)</div>
                    <div><strong>n</strong> = Total number of months</div>
                    <div><strong>EMI</strong> = Equated Monthly Installment</div>
                  </div>
                  <div className="text-xs text-base-content/60 mt-2 p-2 bg-base-100 rounded border">
                    <strong>Auto Loan Features:</strong> Includes down payment, trade-in value, and processing fees. Higher interest rates than home loans due to vehicle depreciation.
                  </div>
                </div>
              </div>
            </div>

    </div>
  );
}
