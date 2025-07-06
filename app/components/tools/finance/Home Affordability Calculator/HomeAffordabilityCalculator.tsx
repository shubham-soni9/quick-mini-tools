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

interface HomeAffordabilityDetails {
  // Income Details
  monthlyIncome: number;
  otherIncome: number;
  
  // Debt Details
  monthlyDebtPayments: number;
  creditCardPayments: number;
  carLoanPayments: number;
  studentLoanPayments: number;
  otherDebtPayments: number;
  
  // Down Payment
  downPaymentAmount: number;
  downPaymentPercentage: number;
  
  // Loan Details
  interestRate: number;
  loanTerm: number;
  
  // Property Details
  propertyTax: number;
  propertyInsurance: number;
  hoaFees: number;
  maintenanceCosts: number;
  
  // Calculated Results
  totalMonthlyIncome: number;
  totalMonthlyDebt: number;
  maxMonthlyPayment: number;
  maxLoanAmount: number;
  maxHomePrice: number;
  downPaymentRequired: number;
  monthlyPrincipalInterest: number;
  monthlyTaxesInsurance: number;
  totalMonthlyPayment: number;
  debtToIncomeRatio: number;
  frontEndRatio: number;
  backEndRatio: number;
}

interface AffordabilityBreakdown {
  category: string;
  amount: number;
  percentage: number;
}

export default function HomeAffordabilityCalculator() {
  const [affordabilityDetails, setAffordabilityDetails] = useState<HomeAffordabilityDetails>({
    // Income Details
    monthlyIncome: 80000,
    otherIncome: 10000,
    
    // Debt Details
    monthlyDebtPayments: 5000,
    creditCardPayments: 2000,
    carLoanPayments: 3000,
    studentLoanPayments: 1000,
    otherDebtPayments: 500,
    
    // Down Payment
    downPaymentAmount: 2000000,
    downPaymentPercentage: 20,
    
    // Loan Details
    interestRate: 7.5,
    loanTerm: 30,
    
    // Property Details
    propertyTax: 12000,
    propertyInsurance: 2400,
    hoaFees: 3000,
    maintenanceCosts: 6000,
    
    // Calculated Results
    totalMonthlyIncome: 0,
    totalMonthlyDebt: 0,
    maxMonthlyPayment: 0,
    maxLoanAmount: 0,
    maxHomePrice: 0,
    downPaymentRequired: 0,
    monthlyPrincipalInterest: 0,
    monthlyTaxesInsurance: 0,
    totalMonthlyPayment: 0,
    debtToIncomeRatio: 0,
    frontEndRatio: 0,
    backEndRatio: 0
  });

  const [affordabilityBreakdown, setAffordabilityBreakdown] = useState<AffordabilityBreakdown[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'breakdown'>(null);
  const [activeChart, setActiveChart] = useState<'affordability' | 'income' | 'expenses' | 'ratios'>('affordability');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState('INR');

  // Calculate EMI using the formula: EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)
  const calculateEMI = (principal: number, rate: number, tenure: number): number => {
    const monthlyRate = rate / 12 / 100;
    const totalMonths = tenure * 12;
    
    if (monthlyRate === 0) return principal / totalMonths;
    
    const emi = principal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths) / 
                (Math.pow(1 + monthlyRate, totalMonths) - 1);
    
    return Math.round(emi * 100) / 100;
  };

  // Calculate maximum loan amount based on monthly payment
  const calculateMaxLoanAmount = (monthlyPayment: number, rate: number, tenure: number): number => {
    const monthlyRate = rate / 12 / 100;
    const totalMonths = tenure * 12;
    
    if (monthlyRate === 0) return monthlyPayment * totalMonths;
    
    const maxLoan = monthlyPayment * (Math.pow(1 + monthlyRate, totalMonths) - 1) / 
                   (monthlyRate * Math.pow(1 + monthlyRate, totalMonths));
    
    return Math.round(maxLoan);
  };

  // Calculate home affordability
  const calculateAffordability = () => {
    // Calculate total monthly income
    const totalMonthlyIncome = affordabilityDetails.monthlyIncome + affordabilityDetails.otherIncome;
    
    // Calculate total monthly debt
    const totalMonthlyDebt = affordabilityDetails.monthlyDebtPayments + 
                            affordabilityDetails.creditCardPayments + 
                            affordabilityDetails.carLoanPayments + 
                            affordabilityDetails.studentLoanPayments + 
                            affordabilityDetails.otherDebtPayments;
    
    // Calculate maximum monthly payment (28% front-end ratio)
    const maxMonthlyPayment = totalMonthlyIncome * 0.28;
    
    // Calculate monthly property costs
    const monthlyPropertyTax = affordabilityDetails.propertyTax / 12;
    const monthlyPropertyInsurance = affordabilityDetails.propertyInsurance / 12;
    const monthlyHoaFees = affordabilityDetails.hoaFees / 12;
    const monthlyMaintenance = affordabilityDetails.maintenanceCosts / 12;
    const monthlyTaxesInsurance = monthlyPropertyTax + monthlyPropertyInsurance + monthlyHoaFees + monthlyMaintenance;
    
    // Calculate maximum principal and interest payment
    const maxPrincipalInterest = maxMonthlyPayment - monthlyTaxesInsurance;
    
    // Calculate maximum loan amount
    const maxLoanAmount = calculateMaxLoanAmount(maxPrincipalInterest, affordabilityDetails.interestRate, affordabilityDetails.loanTerm);
    
    // Calculate maximum home price
    const maxHomePrice = maxLoanAmount / (1 - affordabilityDetails.downPaymentPercentage / 100);
    
    // Calculate down payment required
    const downPaymentRequired = maxHomePrice * (affordabilityDetails.downPaymentPercentage / 100);
    
    // Calculate actual monthly payments
    const monthlyPrincipalInterest = calculateEMI(maxLoanAmount, affordabilityDetails.interestRate, affordabilityDetails.loanTerm);
    const totalMonthlyPayment = monthlyPrincipalInterest + monthlyTaxesInsurance;
    
    // Calculate ratios
    const debtToIncomeRatio = (totalMonthlyDebt / totalMonthlyIncome) * 100;
    const frontEndRatio = (totalMonthlyPayment / totalMonthlyIncome) * 100;
    const backEndRatio = ((totalMonthlyPayment + totalMonthlyDebt) / totalMonthlyIncome) * 100;
    
    // Update state
    setAffordabilityDetails(prev => ({
      ...prev,
      totalMonthlyIncome,
      totalMonthlyDebt,
      maxMonthlyPayment,
      maxLoanAmount,
      maxHomePrice,
      downPaymentRequired,
      monthlyPrincipalInterest,
      monthlyTaxesInsurance,
      totalMonthlyPayment,
      debtToIncomeRatio,
      frontEndRatio,
      backEndRatio
    }));
    
    // Create breakdown data
    const breakdown: AffordabilityBreakdown[] = [
      { category: 'Principal & Interest', amount: monthlyPrincipalInterest, percentage: (monthlyPrincipalInterest / totalMonthlyPayment) * 100 },
      { category: 'Property Tax', amount: monthlyPropertyTax, percentage: (monthlyPropertyTax / totalMonthlyPayment) * 100 },
      { category: 'Insurance', amount: monthlyPropertyInsurance, percentage: (monthlyPropertyInsurance / totalMonthlyPayment) * 100 },
      { category: 'HOA Fees', amount: monthlyHoaFees, percentage: (monthlyHoaFees / totalMonthlyPayment) * 100 },
      { category: 'Maintenance', amount: monthlyMaintenance, percentage: (monthlyMaintenance / totalMonthlyPayment) * 100 }
    ];
    
    setAffordabilityBreakdown(breakdown);
    setIsCalculated(true);
  };

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'breakdown') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Clear all
  const clearAll = () => {
    setAffordabilityDetails({
      monthlyIncome: 0,
      otherIncome: 0,
      monthlyDebtPayments: 0,
      creditCardPayments: 0,
      carLoanPayments: 0,
      studentLoanPayments: 0,
      otherDebtPayments: 0,
      downPaymentAmount: 0,
      downPaymentPercentage: 20,
      interestRate: 7.5,
      loanTerm: 30,
      propertyTax: 0,
      propertyInsurance: 0,
      hoaFees: 0,
      maintenanceCosts: 0,
      totalMonthlyIncome: 0,
      totalMonthlyDebt: 0,
      maxMonthlyPayment: 0,
      maxLoanAmount: 0,
      maxHomePrice: 0,
      downPaymentRequired: 0,
      monthlyPrincipalInterest: 0,
      monthlyTaxesInsurance: 0,
      totalMonthlyPayment: 0,
      debtToIncomeRatio: 0,
      frontEndRatio: 0,
      backEndRatio: 0
    });
    setAffordabilityBreakdown([]);
    setIsCalculated(false);
  };

  // Prepare data for charts
  const COLORS = ['#0088FE', '#FF8042', '#FFBB28', '#00C49F', '#FF6B6B'];

  // Income breakdown data
  const incomeData = [
    { name: 'Primary Income', value: affordabilityDetails.monthlyIncome },
    { name: 'Other Income', value: affordabilityDetails.otherIncome }
  ];

  // Debt breakdown data
  const debtData = [
    { name: 'Monthly Debt', value: affordabilityDetails.monthlyDebtPayments },
    { name: 'Credit Cards', value: affordabilityDetails.creditCardPayments },
    { name: 'Car Loan', value: affordabilityDetails.carLoanPayments },
    { name: 'Student Loan', value: affordabilityDetails.studentLoanPayments },
    { name: 'Other Debt', value: affordabilityDetails.otherDebtPayments }
  ];

  // Ratios data
  const ratiosData = [
    { name: 'Front-End Ratio', value: affordabilityDetails.frontEndRatio, limit: 28 },
    { name: 'Back-End Ratio', value: affordabilityDetails.backEndRatio, limit: 36 },
    { name: 'Debt-to-Income', value: affordabilityDetails.debtToIncomeRatio, limit: 43 }
  ];

  // Custom tooltip for affordability breakdown
  const AffordabilityTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{payload[0].name}</p>
          <p className="text-sm">
            Amount: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{payload[0].value.toLocaleString()}</span>
          </p>
          <p className="text-sm">
            Percentage: <span className="font-medium">{payload[0].payload.percentage.toFixed(1)}%</span>
          </p>
        </div>
      );
    }
    return null;
  };

  // Custom tooltip for ratios
  const RatiosTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const ratio = payload[0].value;
      const limit = payload[0].payload.limit;
      const status = ratio <= limit ? 'Good' : 'High';
      const color = ratio <= limit ? 'text-success' : 'text-warning';
      
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{payload[0].name}</p>
          <p className="text-sm">
            Current: <span className="font-medium">{ratio.toFixed(1)}%</span>
          </p>
          <p className="text-sm">
            Recommended: <span className="font-medium">{limit}%</span>
          </p>
          <p className={`text-sm font-medium ${color}`}>
            Status: {status}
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
            {/* Income Section */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-base-content">Income Details</h3>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Monthly Income</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={affordabilityDetails.monthlyIncome}
                    onChange={(e) => setAffordabilityDetails({ ...affordabilityDetails, monthlyIncome: Number(e.target.value) })}
                    placeholder="Enter monthly income"
                    className="input input-bordered w-full"
                    min="0"
                    step="1000"
                  />
                  <AmountInWords amount={affordabilityDetails.monthlyIncome} currency={selectedCurrency} />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Other Monthly Income</span>
                  </label>
                  <input
                    type="number"
                    value={affordabilityDetails.otherIncome}
                    onChange={(e) => setAffordabilityDetails({ ...affordabilityDetails, otherIncome: Number(e.target.value) })}
                    placeholder="Enter other income"
                    className="input input-bordered w-full"
                    min="0"
                    step="1000"
                  />
                  <AmountInWords amount={affordabilityDetails.otherIncome} currency={selectedCurrency} />
                </div>
              </div>
            </div>

            {/* Currency Selector */}
            <CurrencySelector
              selectedCurrency={selectedCurrency}
              onCurrencyChange={setSelectedCurrency}
            />

            {/* Debt Section */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-base-content">Monthly Debt Payments</h3>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Credit Card Payments</span>
                  </label>
                  <input
                    type="number"
                    value={affordabilityDetails.creditCardPayments}
                    onChange={(e) => setAffordabilityDetails({ ...affordabilityDetails, creditCardPayments: Number(e.target.value) })}
                    placeholder="Enter credit card payments"
                    className="input input-bordered w-full"
                    min="0"
                    step="100"
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Car Loan Payments</span>
                  </label>
                  <input
                    type="number"
                    value={affordabilityDetails.carLoanPayments}
                    onChange={(e) => setAffordabilityDetails({ ...affordabilityDetails, carLoanPayments: Number(e.target.value) })}
                    placeholder="Enter car loan payments"
                    className="input input-bordered w-full"
                    min="0"
                    step="100"
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Student Loan Payments</span>
                  </label>
                  <input
                    type="number"
                    value={affordabilityDetails.studentLoanPayments}
                    onChange={(e) => setAffordabilityDetails({ ...affordabilityDetails, studentLoanPayments: Number(e.target.value) })}
                    placeholder="Enter student loan payments"
                    className="input input-bordered w-full"
                    min="0"
                    step="100"
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Other Debt Payments</span>
                  </label>
                  <input
                    type="number"
                    value={affordabilityDetails.otherDebtPayments}
                    onChange={(e) => setAffordabilityDetails({ ...affordabilityDetails, otherDebtPayments: Number(e.target.value) })}
                    placeholder="Enter other debt payments"
                    className="input input-bordered w-full"
                    min="0"
                    step="100"
                  />
                </div>
              </div>
            </div>

            {/* Loan Details */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-base-content">Loan Details</h3>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Interest Rate (%)</span>
                  </label>
                  <input
                    type="number"
                    value={affordabilityDetails.interestRate}
                    onChange={(e) => setAffordabilityDetails({ ...affordabilityDetails, interestRate: Number(e.target.value) })}
                    placeholder="Enter interest rate"
                    className="input input-bordered w-full"
                    min="0"
                    max="20"
                    step="0.1"
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Loan Term (Years)</span>
                  </label>
                  <select
                    value={affordabilityDetails.loanTerm}
                    onChange={(e) => setAffordabilityDetails({ ...affordabilityDetails, loanTerm: Number(e.target.value) })}
                    className="select select-bordered w-full"
                  >
                    <option value={15}>15 Years</option>
                    <option value={20}>20 Years</option>
                    <option value={25}>25 Years</option>
                    <option value={30}>30 Years</option>
                  </select>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Down Payment (%)</span>
                  </label>
                  <input
                    type="number"
                    value={affordabilityDetails.downPaymentPercentage}
                    onChange={(e) => setAffordabilityDetails({ ...affordabilityDetails, downPaymentPercentage: Number(e.target.value) })}
                    placeholder="Enter down payment %"
                    className="input input-bordered w-full"
                    min="3"
                    max="50"
                    step="1"
                  />
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Max Home Price: ${getCurrencySymbol(selectedCurrency)}${affordabilityDetails.maxHomePrice.toLocaleString()}\nMax Loan Amount: ${getCurrencySymbol(selectedCurrency)}${affordabilityDetails.maxLoanAmount.toLocaleString()}\nMonthly Payment: ${getCurrencySymbol(selectedCurrency)}${affordabilityDetails.totalMonthlyPayment.toLocaleString()}\nDown Payment Required: ${getCurrencySymbol(selectedCurrency)}${affordabilityDetails.downPaymentRequired.toLocaleString()}`,
                  'summary'
                )}
                disabled={!isCalculated}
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
                <h4 className="font-medium text-base-content">Property Costs (Annual)</h4>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Property Tax</span>
                    </label>
                    <input
                      type="number"
                      value={affordabilityDetails.propertyTax}
                      onChange={(e) => setAffordabilityDetails({ ...affordabilityDetails, propertyTax: Number(e.target.value) })}
                      placeholder="Enter annual property tax"
                      className="input input-bordered w-full"
                      min="0"
                      step="1000"
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Property Insurance</span>
                    </label>
                    <input
                      type="number"
                      value={affordabilityDetails.propertyInsurance}
                      onChange={(e) => setAffordabilityDetails({ ...affordabilityDetails, propertyInsurance: Number(e.target.value) })}
                      placeholder="Enter annual insurance"
                      className="input input-bordered w-full"
                      min="0"
                      step="100"
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">HOA Fees</span>
                    </label>
                    <input
                      type="number"
                      value={affordabilityDetails.hoaFees}
                      onChange={(e) => setAffordabilityDetails({ ...affordabilityDetails, hoaFees: Number(e.target.value) })}
                      placeholder="Enter annual HOA fees"
                      className="input input-bordered w-full"
                      min="0"
                      step="100"
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Maintenance Costs</span>
                    </label>
                    <input
                      type="number"
                      value={affordabilityDetails.maintenanceCosts}
                      onChange={(e) => setAffordabilityDetails({ ...affordabilityDetails, maintenanceCosts: Number(e.target.value) })}
                      placeholder="Enter annual maintenance"
                      className="input input-bordered w-full"
                      min="0"
                      step="1000"
                    />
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
                onClick={calculateAffordability}
                className="btn btn-primary w-full btn-lg"
                disabled={affordabilityDetails.monthlyIncome <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                Calculate Affordability
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter your income and debt details to see what you can afford
                </p>
              )}
            </div>
          </div>

          {/* Affordability Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Home Affordability Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Max Home Price:</span>
                    <span className="font-bold text-lg text-primary">{getCurrencySymbol(selectedCurrency)}{affordabilityDetails.maxHomePrice.toLocaleString()}</span>
                  </div>
                  <AmountInWords amount={affordabilityDetails.maxHomePrice} currency={selectedCurrency} />
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Max Loan Amount:</span>
                    <span className="font-semibold">{getCurrencySymbol(selectedCurrency)}{affordabilityDetails.maxLoanAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Down Payment Required:</span>
                    <span className="font-semibold">{getCurrencySymbol(selectedCurrency)}{affordabilityDetails.downPaymentRequired.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Monthly Payment:</span>
                    <span className="font-semibold">{getCurrencySymbol(selectedCurrency)}{affordabilityDetails.totalMonthlyPayment.toLocaleString()}</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Front-End Ratio:</span>
                    <span className={`font-semibold ${affordabilityDetails.frontEndRatio <= 28 ? 'text-success' : 'text-warning'}`}>
                      {affordabilityDetails.frontEndRatio.toFixed(1)}%
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Back-End Ratio:</span>
                    <span className={`font-semibold ${affordabilityDetails.backEndRatio <= 36 ? 'text-success' : 'text-warning'}`}>
                      {affordabilityDetails.backEndRatio.toFixed(1)}%
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Debt-to-Income Ratio:</span>
                    <span className={`font-semibold ${affordabilityDetails.debtToIncomeRatio <= 43 ? 'text-success' : 'text-warning'}`}>
                      {affordabilityDetails.debtToIncomeRatio.toFixed(1)}%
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
                      onClick={() => setActiveChart('affordability')}
                      className={`btn btn-xs ${activeChart === 'affordability' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Breakdown
                    </button>
                    <button
                      onClick={() => setActiveChart('income')}
                      className={`btn btn-xs ${activeChart === 'income' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Income
                    </button>
                    <button
                      onClick={() => setActiveChart('expenses')}
                      className={`btn btn-xs ${activeChart === 'expenses' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Expenses
                    </button>
                    <button
                      onClick={() => setActiveChart('ratios')}
                      className={`btn btn-xs ${activeChart === 'ratios' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Ratios
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {activeChart === 'affordability' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={affordabilityBreakdown}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="amount"
                          label={({ name, percentage }) => `${name}: ${percentage.toFixed(1)}%`}
                        >
                          {affordabilityBreakdown.map((entry, index) => (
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
                  
                  {activeChart === 'income' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={incomeData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                        >
                          {incomeData.map((entry, index) => (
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
                  
                  {activeChart === 'expenses' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={debtData}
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
                          tickFormatter={(value) => `${getCurrencySymbol(selectedCurrency)}${(value / 1000).toFixed(0)}k`}
                        />
                        <Tooltip 
                          formatter={(value) => [`${getCurrencySymbol(selectedCurrency)}${Number(value).toLocaleString()}`, '']}
                        />
                        <Bar dataKey="value" fill="#8884d8" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'ratios' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={ratiosData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip content={<RatiosTooltip />} />
                        <Bar dataKey="value" fill="#8884d8" />
                        <Bar dataKey="limit" fill="#82ca9d" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Monthly Payment Breakdown - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Monthly Payment Breakdown</h3>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Principal & Interest:</span>
                    <span className="font-semibold">{getCurrencySymbol(selectedCurrency)}{affordabilityDetails.monthlyPrincipalInterest.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Property Tax:</span>
                    <span className="font-semibold">{getCurrencySymbol(selectedCurrency)}{(affordabilityDetails.propertyTax / 12).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Insurance:</span>
                    <span className="font-semibold">{getCurrencySymbol(selectedCurrency)}{(affordabilityDetails.propertyInsurance / 12).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">HOA Fees:</span>
                    <span className="font-semibold">{getCurrencySymbol(selectedCurrency)}{(affordabilityDetails.hoaFees / 12).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Maintenance:</span>
                    <span className="font-semibold">{getCurrencySymbol(selectedCurrency)}{(affordabilityDetails.maintenanceCosts / 12).toLocaleString()}</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70 font-semibold">Total Monthly Payment:</span>
                    <span className="font-bold text-lg text-primary">{getCurrencySymbol(selectedCurrency)}{affordabilityDetails.totalMonthlyPayment.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
