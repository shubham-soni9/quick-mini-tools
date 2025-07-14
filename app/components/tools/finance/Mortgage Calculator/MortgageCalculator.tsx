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

interface MortgageDetails {
  homeValue: number;
  downPayment: number;
  loanAmount: number;
  interestRate: number;
  tenure: number;
  tenureType: 'years' | 'months';
  emi: number;
  totalInterest: number;
  totalAmount: number;
  propertyTax: number;
  homeInsurance: number;
  pmi: number;
  monthlyPayment: number;
  effectiveRate: number;
}

interface AmortizationRow {
  month: number;
  payment: number;
  principal: number;
  interest: number;
  remainingBalance: number;
  tax: number;
  insurance: number;
  pmi: number;
}

// Tooltip interfaces
interface TooltipProps {
  active?: boolean;
  payload?: Array<{
    dataKey: string;
    value: number;
  }>;
  label?: string | number;
}

export default function MortgageCalculator() {
  const [mortgageDetails, setMortgageDetails] = useState<MortgageDetails>({
    homeValue: 5000000, // 50 lakh
    downPayment: 1000000, // 10 lakh (20%)
    loanAmount: 4000000, // 40 lakh
    interestRate: 7.5,
    tenure: 30,
    tenureType: 'years',
    emi: 0,
    totalInterest: 0,
    totalAmount: 0,
    propertyTax: 0,
    homeInsurance: 0,
    pmi: 0,
    monthlyPayment: 0,
    effectiveRate: 0
  });

  const [amortizationSchedule, setAmortizationSchedule] = useState<AmortizationRow[]>([]);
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
  const calculateAmortizationSchedule = (
    principal: number, 
    rate: number, 
    tenure: number,
    propertyTax: number,
    homeInsurance: number,
    pmi: number
  ): AmortizationRow[] => {
    const monthlyRate = rate / 12 / 100;
    const emi = calculateEMI(principal, rate, tenure);
    const schedule: AmortizationRow[] = [];
    
    let remainingBalance = principal;
    const monthlyTax = propertyTax / 12;
    const monthlyInsurance = homeInsurance / 12;
    
    for (let month = 1; month <= tenure; month++) {
      const interest = remainingBalance * monthlyRate;
      const principalPaid = emi - interest;
      remainingBalance = remainingBalance - principalPaid;
      
      // PMI typically drops when LTV reaches 78%
      const currentPMI = (remainingBalance / mortgageDetails.homeValue) > 0.78 ? pmi : 0;
      
      schedule.push({
        month,
        payment: Math.round((emi + monthlyTax + monthlyInsurance + currentPMI) * 100) / 100,
        principal: Math.round(principalPaid * 100) / 100,
        interest: Math.round(interest * 100) / 100,
        remainingBalance: Math.max(0, Math.round(remainingBalance * 100) / 100),
        tax: Math.round(monthlyTax * 100) / 100,
        insurance: Math.round(monthlyInsurance * 100) / 100,
        pmi: currentPMI
      });
    }
    
    return schedule;
  };

  // Calculate effective interest rate including all costs
  const calculateEffectiveRate = (
    principal: number, 
    totalInterest: number, 
    propertyTax: number,
    homeInsurance: number,
    pmi: number,
    tenure: number
  ): number => {
    const totalCost = totalInterest + propertyTax + homeInsurance + pmi;
    const effectiveRate = (totalCost / principal) * (12 / tenure) * 100;
    return Math.round(effectiveRate * 100) / 100;
  };

  // Process mortgage calculation
  const calculateMortgage = () => {
    const tenureInMonths = mortgageDetails.tenureType === 'years' ? 
      mortgageDetails.tenure * 12 : mortgageDetails.tenure;
    
    // Calculate loan amount based on home value and down payment
    const loanAmount = mortgageDetails.homeValue - mortgageDetails.downPayment;
    
    const emi = calculateEMI(loanAmount, mortgageDetails.interestRate, tenureInMonths);
    const totalAmount = emi * tenureInMonths;
    const totalInterest = totalAmount - loanAmount;
    
    const effectiveRate = calculateEffectiveRate(
      loanAmount, 
      totalInterest, 
      mortgageDetails.propertyTax,
      mortgageDetails.homeInsurance,
      mortgageDetails.pmi * tenureInMonths,
      tenureInMonths
    );
    
    const schedule = calculateAmortizationSchedule(
      loanAmount,
      mortgageDetails.interestRate,
      tenureInMonths,
      mortgageDetails.propertyTax,
      mortgageDetails.homeInsurance,
      mortgageDetails.pmi
    );
    
    setMortgageDetails(prev => ({
      ...prev,
      loanAmount,
      emi,
      totalInterest,
      totalAmount,
      monthlyPayment: emi + (mortgageDetails.propertyTax / 12) + 
                     (mortgageDetails.homeInsurance / 12) + mortgageDetails.pmi,
      effectiveRate
    }));
    
    setAmortizationSchedule(schedule);
    setIsCalculated(true);
    setDisplayedMonths(10); // Reset to show first 10 months
  };

  // Update loan amount when home value or down payment changes
  const updateLoanAmount = () => {
    const loanAmount = mortgageDetails.homeValue - mortgageDetails.downPayment;
    setMortgageDetails(prev => ({
      ...prev,
      loanAmount
    }));
  };

  // Copy to clipboard
  const copyToClipboard = (content: string) => {
    navigator.clipboard.writeText(content);
    setTimeout(() => {}, 1000);
  };

  // Download as CSV
  const downloadCSV = () => {
    const headers = 'Month,Payment (₹),Principal (₹),Interest (₹),Tax (₹),Insurance (₹),PMI (₹),Remaining Balance (₹)\n';
    const csvContent = headers + amortizationSchedule.map(row => 
      `${row.month},${row.payment},${row.principal},${row.interest},${row.tax},${row.insurance},${row.pmi},${row.remainingBalance}`
    ).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mortgage-schedule-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Download as Excel (XLSX)
  const downloadExcel = () => {
    const excelContent = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
        <head>
          <meta charset="UTF-8">
          <title>Mortgage Amortization Schedule</title>
          <style>
            table { border-collapse: collapse; width: 100%; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background-color: #f2f2f2; font-weight: bold; }
            .summary { margin-bottom: 20px; }
          </style>
        </head>
        <body>
          <div class="summary">
            <h2>Mortgage Summary</h2>
            <table>
              <tr><td>Home Value:</td><td>${getCurrencySymbol(selectedCurrency)}${mortgageDetails.homeValue.toLocaleString()}</td></tr>
              <tr><td>Down Payment:</td><td>${getCurrencySymbol(selectedCurrency)}${mortgageDetails.downPayment.toLocaleString()}</td></tr>
              <tr><td>Loan Amount:</td><td>${getCurrencySymbol(selectedCurrency)}${mortgageDetails.loanAmount.toLocaleString()}</td></tr>
              <tr><td>Interest Rate:</td><td>${mortgageDetails.interestRate}%</td></tr>
              <tr><td>Term:</td><td>${mortgageDetails.tenure} ${mortgageDetails.tenureType}</td></tr>
              <tr><td>Monthly Payment:</td><td>${getCurrencySymbol(selectedCurrency)}${mortgageDetails.monthlyPayment.toLocaleString()}</td></tr>
              <tr><td>Principal & Interest:</td><td>${getCurrencySymbol(selectedCurrency)}${mortgageDetails.emi.toLocaleString()}</td></tr>
              <tr><td>Total Interest:</td><td>${getCurrencySymbol(selectedCurrency)}${mortgageDetails.totalInterest.toLocaleString()}</td></tr>
              <tr><td>Total Cost:</td><td>${getCurrencySymbol(selectedCurrency)}${mortgageDetails.totalAmount.toLocaleString()}</td></tr>
            </table>
          </div>
          <h2>Amortization Schedule</h2>
          <table>
            <thead>
              <tr>
                <th>Month</th>
                <th>Payment (${getCurrencySymbol(selectedCurrency)})</th>
                <th>Principal (${getCurrencySymbol(selectedCurrency)})</th>
                <th>Interest (${getCurrencySymbol(selectedCurrency)})</th>
                <th>Tax (${getCurrencySymbol(selectedCurrency)})</th>
                <th>Insurance (${getCurrencySymbol(selectedCurrency)})</th>
                <th>PMI (${getCurrencySymbol(selectedCurrency)})</th>
                <th>Remaining Balance (${getCurrencySymbol(selectedCurrency)})</th>
              </tr>
            </thead>
            <tbody>
              ${amortizationSchedule.map(row => `
                <tr>
                  <td>${row.month}</td>
                  <td>${row.payment.toLocaleString()}</td>
                  <td>${row.principal.toLocaleString()}</td>
                  <td>${row.interest.toLocaleString()}</td>
                  <td>${row.tax.toLocaleString()}</td>
                  <td>${row.insurance.toLocaleString()}</td>
                  <td>${row.pmi.toLocaleString()}</td>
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
    a.download = `mortgage-schedule-${new Date().toISOString().split('T')[0]}.xls`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Clear all
  const clearAll = () => {
    setMortgageDetails({
      homeValue: 0,
      downPayment: 0,
      loanAmount: 0,
      interestRate: 7.5,
      tenure: 30,
      tenureType: 'years',
      emi: 0,
      totalInterest: 0,
      totalAmount: 0,
      propertyTax: 0,
      homeInsurance: 0,
      pmi: 0,
      monthlyPayment: 0,
      effectiveRate: 0
    });
    setAmortizationSchedule([]);
    setIsCalculated(false);
    setDisplayedMonths(10);
  };

  // Prepare data for charts
  const breakdownData = [
    { name: 'Principal', value: mortgageDetails.loanAmount },
    { name: 'Interest', value: mortgageDetails.totalInterest },
    { name: 'Taxes', value: mortgageDetails.propertyTax },
    { name: 'Insurance', value: mortgageDetails.homeInsurance },
    { name: 'PMI', value: mortgageDetails.pmi * (mortgageDetails.tenureType === 'years' ? mortgageDetails.tenure * 12 : mortgageDetails.tenure) }
  ];

  const COLORS = ['#0088FE', '#FF8042', '#FFBB28', '#00C49F', '#8884d8'];

  // Prepare payment composition data for all months
  const paymentCompositionData = amortizationSchedule.map(row => ({
    month: row.month,
    principal: row.principal,
    interest: row.interest,
    tax: row.tax,
    insurance: row.insurance,
    pmi: row.pmi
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
      let tax = 0;
      let insurance = 0;
      let pmi = 0;
      
      for (let i = startMonth; i < endMonth; i++) {
        principal += amortizationSchedule[i].principal;
        interest += amortizationSchedule[i].interest;
        tax += amortizationSchedule[i].tax;
        insurance += amortizationSchedule[i].insurance;
        pmi += amortizationSchedule[i].pmi;
      }
      
      yearlyBreakdown.push({
        year: `Year ${year}`,
        principal: Math.round(principal),
        interest: Math.round(interest),
        tax: Math.round(tax),
        insurance: Math.round(insurance),
        pmi: Math.round(pmi),
        total: Math.round(principal + interest + tax + insurance + pmi)
      });
    }
  }

  // Custom tooltip for payment composition chart
  const PaymentTooltip = ({ active, payload, label }: TooltipProps) => {
    if (active && payload && payload.length) {
      const principal = payload.find((item) => item.dataKey === 'principal')?.value;
      const interest = payload.find((item) => item.dataKey === 'interest')?.value;
      const tax = payload.find((item) => item.dataKey === 'tax')?.value;
      const insurance = payload.find((item) => item.dataKey === 'insurance')?.value;
      const pmi = payload.find((item) => item.dataKey === 'pmi')?.value;
      const total = (principal || 0) + (interest || 0) + (tax || 0) + (insurance || 0) + (pmi || 0);
      
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Month {label}</p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-blue-500 mr-1"></span>
            Principal: <span className="font-medium">${getCurrencySymbol(selectedCurrency)}${principal?.toLocaleString()}</span>
          </p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-orange-500 mr-1"></span>
            Interest: <span className="font-medium">${getCurrencySymbol(selectedCurrency)}${interest?.toLocaleString()}</span>
          </p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-green-500 mr-1"></span>
            Tax: <span className="font-medium">${getCurrencySymbol(selectedCurrency)}${tax?.toLocaleString()}</span>
          </p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-purple-500 mr-1"></span>
            Insurance: <span className="font-medium">${getCurrencySymbol(selectedCurrency)}${insurance?.toLocaleString()}</span>
          </p>
          {pmi && pmi > 0 && (
            <p className="text-sm">
              <span className="inline-block w-3 h-3 bg-yellow-500 mr-1"></span>
              PMI: <span className="font-medium">${getCurrencySymbol(selectedCurrency)}${pmi?.toLocaleString()}</span>
            </p>
          )}
          <p className="text-sm mt-1">
            Total Payment: <span className="font-medium">${getCurrencySymbol(selectedCurrency)}${total?.toLocaleString()}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  // Custom tooltip for balance chart
  const BalanceTooltip = ({ active, payload, label }: TooltipProps) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Month {label}</p>
          <p className="text-sm">
            Remaining Balance: <span className="font-medium">${getCurrencySymbol(selectedCurrency)}${payload[0].value.toLocaleString()}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  // Custom tooltip for yearly breakdown
  const YearlyTooltip = ({ active, payload, label }: TooltipProps) => {
    if (active && payload && payload.length) {
      const principal = payload.find((item) => item.dataKey === 'principal')?.value;
      const interest = payload.find((item) => item.dataKey === 'interest')?.value;
      const tax = payload.find((item) => item.dataKey === 'tax')?.value;
      const insurance = payload.find((item) => item.dataKey === 'insurance')?.value;
      const pmi = payload.find((item) => item.dataKey === 'pmi')?.value;
      const total = (principal || 0) + (interest || 0) + (tax || 0) + (insurance || 0) + (pmi || 0);
      
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-blue-500 mr-1"></span>
            Principal: <span className="font-medium">${getCurrencySymbol(selectedCurrency)}${principal?.toLocaleString()}</span>
          </p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-orange-500 mr-1"></span>
            Interest: <span className="font-medium">${getCurrencySymbol(selectedCurrency)}${interest?.toLocaleString()}</span>
          </p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-green-500 mr-1"></span>
            Tax: <span className="font-medium">${getCurrencySymbol(selectedCurrency)}${tax?.toLocaleString()}</span>
          </p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-purple-500 mr-1"></span>
            Insurance: <span className="font-medium">${getCurrencySymbol(selectedCurrency)}${insurance?.toLocaleString()}</span>
          </p>
          {pmi && pmi > 0 && (
            <p className="text-sm">
              <span className="inline-block w-3 h-3 bg-yellow-500 mr-1"></span>
              PMI: <span className="font-medium">${getCurrencySymbol(selectedCurrency)}${pmi?.toLocaleString()}</span>
            </p>
          )}
          <p className="text-sm mt-1">
            Total Payment: <span className="font-medium">${getCurrencySymbol(selectedCurrency)}${total?.toLocaleString()}</span>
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
            {/* Home Value and Down Payment - Side by side on larger screens */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Home Value */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Home Value</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={mortgageDetails.homeValue}
                    onChange={(e) => {
                      setMortgageDetails({ ...mortgageDetails, homeValue: Number(e.target.value) });
                      updateLoanAmount();
                    }}
                    placeholder="Enter home value"
                    className="input input-bordered w-full"
                    min="0"
                    step="1000"
                  />
                  <AmountInWords amount={mortgageDetails.homeValue} currency={selectedCurrency} />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Current market value of the property
                    </span>
                  </div>
                </div>
              </div>

              {/* Down Payment */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Down Payment</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={mortgageDetails.downPayment}
                      onChange={(e) => {
                        setMortgageDetails({ ...mortgageDetails, downPayment: Number(e.target.value) });
                        updateLoanAmount();
                      }}
                      placeholder="Enter down payment"
                      className="input input-bordered flex-1"
                      min="0"
                      step="1000"
                    />
                    <div className="flex items-center justify-center px-2 bg-base-200 rounded-md">
                      {mortgageDetails.homeValue > 0 ? 
                        `${Math.round((mortgageDetails.downPayment / mortgageDetails.homeValue) * 100)}%` : 
                        '0%'}
                    </div>
                  </div>
                  <AmountInWords amount={mortgageDetails.downPayment} currency={selectedCurrency} />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Initial payment (typically 20% to avoid PMI)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Loan Amount (read-only) */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Loan Amount</span>
              </label>
              <input
                type="text"
                value={mortgageDetails.loanAmount}
                readOnly
                className="input input-bordered w-full bg-base-200"
              />
              <AmountInWords amount={mortgageDetails.loanAmount} currency={selectedCurrency} />
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Home value minus down payment
                </span>
              </div>
            </div>

            {/* Currency Selector */}
            <CurrencySelector
              selectedCurrency={selectedCurrency}
              onCurrencyChange={setSelectedCurrency}
            />

            {/* Interest Rate and Term */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Interest Rate */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Interest Rate (% p.a.)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={mortgageDetails.interestRate}
                    onChange={(e) => setMortgageDetails({ ...mortgageDetails, interestRate: Number(e.target.value) })}
                    placeholder="Enter interest rate"
                    className="input input-bordered w-full"
                    min="0"
                    max="50"
                    step="0.01"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Annual mortgage interest rate
                    </span>
                  </div>
                </div>
              </div>

              {/* Term */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Loan Term</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={mortgageDetails.tenure}
                      onChange={(e) => setMortgageDetails({ ...mortgageDetails, tenure: Number(e.target.value) })}
                      placeholder="Enter term"
                      className="input input-bordered flex-1"
                      min="1"
                      max={mortgageDetails.tenureType === 'years' ? '40' : '480'}
                    />
                    <select
                      value={mortgageDetails.tenureType}
                      onChange={(e) => setMortgageDetails({ ...mortgageDetails, tenureType: e.target.value as 'years' | 'months' })}
                      className="select select-bordered"
                    >
                      <option value="years">Years</option>
                      <option value="months">Months</option>
                    </select>
                  </div>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Duration of the mortgage
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action buttons - positioned above Advanced Options */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Home Value: ${getCurrencySymbol(selectedCurrency)}${mortgageDetails.homeValue.toLocaleString()}\n` +
                  `Down Payment: ${getCurrencySymbol(selectedCurrency)}${mortgageDetails.downPayment.toLocaleString()}\n` +
                  `Loan Amount: ${getCurrencySymbol(selectedCurrency)}${mortgageDetails.loanAmount.toLocaleString()}\n` +
                  `Monthly Payment: ${getCurrencySymbol(selectedCurrency)}${mortgageDetails.monthlyPayment.toLocaleString()}\n` +
                  `Total Interest: ${getCurrencySymbol(selectedCurrency)}${mortgageDetails.totalInterest.toLocaleString()}\n` +
                  `Total Cost: ${getCurrencySymbol(selectedCurrency)}${mortgageDetails.totalAmount.toLocaleString()}`
                )}
                disabled={mortgageDetails.emi === 0}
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
                {/* Property Tax */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Annual Property Tax</span>
                  </label>
                  <input
                    type="number"
                    value={mortgageDetails.propertyTax}
                    onChange={(e) => setMortgageDetails({ ...mortgageDetails, propertyTax: Number(e.target.value) })}
                    placeholder="Enter annual property tax"
                    className="input input-bordered w-full"
                    min="0"
                    step="100"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Estimated yearly property tax for this home
                    </span>
                  </div>
                </div>

                {/* Home Insurance */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Annual Home Insurance</span>
                  </label>
                  <input
                    type="number"
                    value={mortgageDetails.homeInsurance}
                    onChange={(e) => setMortgageDetails({ ...mortgageDetails, homeInsurance: Number(e.target.value) })}
                    placeholder="Enter annual home insurance"
                    className="input input-bordered w-full"
                    min="0"
                    step="100"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Estimated yearly home insurance premium
                    </span>
                  </div>
                </div>

                {/* PMI */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">PMI (Private Mortgage Insurance)</span>
                  </label>
                  <input
                    type="number"
                    value={mortgageDetails.pmi}
                    onChange={(e) => setMortgageDetails({ ...mortgageDetails, pmi: Number(e.target.value) })}
                    placeholder="Enter PMI amount"
                    className="input input-bordered w-full"
                    min="0"
                    step="10"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Monthly PMI (required if down payment is less than 20%)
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
                onClick={calculateMortgage}
                className="btn btn-primary w-full btn-lg"
                disabled={mortgageDetails.homeValue <= 0 || mortgageDetails.interestRate <= 0 || mortgageDetails.tenure <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Mortgage
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter mortgage details and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Mortgage Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Mortgage Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Monthly Payment:</span>
                    <span className="font-bold text-lg text-primary">{getCurrencySymbol(selectedCurrency)}{mortgageDetails.monthlyPayment.toLocaleString()}</span>
                  </div>
                  <AmountInWords amount={mortgageDetails.monthlyPayment} currency={selectedCurrency} />
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Principal & Interest:</span>
                    <span className="font-semibold">{getCurrencySymbol(selectedCurrency)}{mortgageDetails.emi.toLocaleString()}</span>
                  </div>
                  {mortgageDetails.propertyTax > 0 && (
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Property Tax:</span>
                      <span className="font-semibold">{getCurrencySymbol(selectedCurrency)}{(mortgageDetails.propertyTax / 12).toLocaleString()}/mo</span>
                    </div>
                  )}
                  {mortgageDetails.homeInsurance > 0 && (
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Home Insurance:</span>
                      <span className="font-semibold">{getCurrencySymbol(selectedCurrency)}{(mortgageDetails.homeInsurance / 12).toLocaleString()}/mo</span>
                    </div>
                  )}
                  {mortgageDetails.pmi > 0 && (
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">PMI:</span>
                      <span className="font-semibold">{getCurrencySymbol(selectedCurrency)}{mortgageDetails.pmi.toLocaleString()}/mo</span>
                    </div>
                  )}
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Interest:</span>
                    <span className="font-semibold">{getCurrencySymbol(selectedCurrency)}{mortgageDetails.totalInterest.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Cost:</span>
                    <span className="font-semibold">{getCurrencySymbol(selectedCurrency)}{mortgageDetails.totalAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Effective Rate:</span>
                    <span className="font-semibold text-warning">{mortgageDetails.effectiveRate}%</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Term:</span>
                    <span className="font-semibold">
                      {mortgageDetails.tenure} {mortgageDetails.tenureType}
                      {mortgageDetails.tenureType === 'years' && mortgageDetails.tenure > 1 ? 's' : ''}
                      {mortgageDetails.tenureType === 'months' && mortgageDetails.tenure > 1 ? 's' : ''}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Payments:</span>
                    <span className="font-semibold">
                      {mortgageDetails.tenureType === 'years' ? mortgageDetails.tenure * 12 : mortgageDetails.tenure} months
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
                          formatter={(value) => [`${getCurrencySymbol(selectedCurrency)}${Number(value).toLocaleString()}`, '']}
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
                          tickFormatter={(value) => `${getCurrencySymbol(selectedCurrency)}${(value / 1000).toFixed(0)}k`}
                        />
                        <Tooltip content={<PaymentTooltip />} />
                        <Area type="monotone" dataKey="principal" stackId="1" stroke="#0088FE" fill="#0088FE" />
                        <Area type="monotone" dataKey="interest" stackId="1" stroke="#FF8042" fill="#FF8042" />
                        {mortgageDetails.propertyTax > 0 && (
                          <Area type="monotone" dataKey="tax" stackId="1" stroke="#00C49F" fill="#00C49F" />
                        )}
                        {mortgageDetails.homeInsurance > 0 && (
                          <Area type="monotone" dataKey="insurance" stackId="1" stroke="#8884d8" fill="#8884d8" />
                        )}
                        {mortgageDetails.pmi > 0 && (
                          <Area type="monotone" dataKey="pmi" stackId="1" stroke="#FFBB28" fill="#FFBB28" />
                        )}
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
                          tickFormatter={(value) => `${getCurrencySymbol(selectedCurrency)}${(value / 100000).toFixed(1)}L`}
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
                          tickFormatter={(value) => `${getCurrencySymbol(selectedCurrency)}${(value / 100000).toFixed(1)}L`}
                        />
                        <Tooltip content={<YearlyTooltip />} />
                        <Legend />
                        <Bar dataKey="principal" stackId="a" fill="#0088FE" name="Principal" />
                        <Bar dataKey="interest" stackId="a" fill="#FF8042" name="Interest" />
                        {mortgageDetails.propertyTax > 0 && (
                          <Bar dataKey="tax" stackId="a" fill="#00C49F" name="Tax" />
                        )}
                        {mortgageDetails.homeInsurance > 0 && (
                          <Bar dataKey="insurance" stackId="a" fill="#8884d8" name="Insurance" />
                        )}
                        {mortgageDetails.pmi > 0 && (
                          <Bar dataKey="pmi" stackId="a" fill="#FFBB28" name="PMI" />
                        )}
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
                          `Month ${row.month}: Payment ${getCurrencySymbol(selectedCurrency)}${row.payment}, ` +
                          `Principal ${getCurrencySymbol(selectedCurrency)}${row.principal}, ` +
                          `Interest ${getCurrencySymbol(selectedCurrency)}${row.interest}, ` +
                          `Tax ${getCurrencySymbol(selectedCurrency)}${row.tax}, ` +
                          `Insurance ${getCurrencySymbol(selectedCurrency)}${row.insurance}, ` +
                          `PMI ${getCurrencySymbol(selectedCurrency)}${row.pmi}, ` +
                          `Balance ${getCurrencySymbol(selectedCurrency)}${row.remainingBalance}`
                        ).join('\n')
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
                    <th>Payment ({getCurrencySymbol(selectedCurrency)})</th>
                    <th>Principal ({getCurrencySymbol(selectedCurrency)})</th>
                    <th>Interest ({getCurrencySymbol(selectedCurrency)})</th>
                    {mortgageDetails.propertyTax > 0 && <th>Tax ({getCurrencySymbol(selectedCurrency)})</th>}
                    {mortgageDetails.homeInsurance > 0 && <th>Insurance ({getCurrencySymbol(selectedCurrency)})</th>}
                    {mortgageDetails.pmi > 0 && <th>PMI ({getCurrencySymbol(selectedCurrency)})</th>}
                    <th>Remaining Balance ({getCurrencySymbol(selectedCurrency)})</th>
                  </tr>
                </thead>
                <tbody>
                  {amortizationSchedule.slice(0, displayedMonths).map((row) => (
                    <tr key={row.month}>
                      <td className="font-mono">{row.month}</td>
                      <td className="font-mono">{row.payment.toLocaleString()}</td>
                      <td className="font-mono">{row.principal.toLocaleString()}</td>
                      <td className="font-mono">{row.interest.toLocaleString()}</td>
                      {mortgageDetails.propertyTax > 0 && (
                        <td className="font-mono">{row.tax.toLocaleString()}</td>
                      )}
                      {mortgageDetails.homeInsurance > 0 && (
                        <td className="font-mono">{row.insurance.toLocaleString()}</td>
                      )}
                      {mortgageDetails.pmi > 0 && (
                        <td className="font-mono">{row.pmi.toLocaleString()}</td>
                      )}
                      <td className="font-mono">{row.remainingBalance.toLocaleString()}</td>
                    </tr>
                  ))}
                  {amortizationSchedule.length > displayedMonths && (
                    <tr>
                      <td colSpan={7 + (mortgageDetails.propertyTax > 0 ? 1 : 0) + 
                              (mortgageDetails.homeInsurance > 0 ? 1 : 0) + 
                              (mortgageDetails.pmi > 0 ? 1 : 0)} 
                          className="text-center text-base-content/60">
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
    </div>
  );
}