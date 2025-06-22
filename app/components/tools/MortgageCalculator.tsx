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

interface MortgageDetails {
  homePrice: number;
  downPayment: number;
  downPaymentType: 'percentage' | 'fixed';
  loanAmount: number;
  interestRate: number;
  loanTerm: number;
  propertyTax: number;
  propertyTaxType: 'percentage' | 'fixed';
  homeInsurance: number;
  pmi: number;
  pmiType: 'percentage' | 'fixed';
  hoaFees: number;
  monthlyPrincipalInterest: number;
  monthlyTax: number;
  monthlyInsurance: number;
  monthlyPMI: number;
  monthlyHOA: number;
  totalMonthlyPayment: number;
  totalInterest: number;
  totalAmount: number;
  effectiveRate: number;
}

interface AmortizationRow {
  month: number;
  payment: number;
  principal: number;
  interest: number;
  remainingBalance: number;
  cumulativeInterest: number;
  cumulativePrincipal: number;
}

export default function MortgageCalculator() {
  const [mortgageDetails, setMortgageDetails] = useState<MortgageDetails>({
    homePrice: 5000000, // 50 lakh
    downPayment: 20,
    downPaymentType: 'percentage',
    loanAmount: 0,
    interestRate: 7.5,
    loanTerm: 30,
    propertyTax: 1.2,
    propertyTaxType: 'percentage',
    homeInsurance: 24000,
    pmi: 0.5,
    pmiType: 'percentage',
    hoaFees: 0,
    monthlyPrincipalInterest: 0,
    monthlyTax: 0,
    monthlyInsurance: 0,
    monthlyPMI: 0,
    monthlyHOA: 0,
    totalMonthlyPayment: 0,
    totalInterest: 0,
    totalAmount: 0,
    effectiveRate: 0
  });

  const [amortizationSchedule, setAmortizationSchedule] = useState<AmortizationRow[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'schedule'>('summary');
  const [activeChart, setActiveChart] = useState<'piti' | 'amortization' | 'cost'>('piti');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [showAffordability, setShowAffordability] = useState(false);

  // Calculate EMI using the formula: EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)
  const calculateEMI = (principal: number, rate: number, tenure: number): number => {
    const monthlyRate = rate / 12 / 100;
    const totalMonths = tenure * 12;
    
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
    let cumulativeInterest = 0;
    let cumulativePrincipal = 0;
    
    for (let month = 1; month <= tenure * 12; month++) {
      const interest = remainingBalance * monthlyRate;
      const principalPaid = emi - interest;
      remainingBalance = remainingBalance - principalPaid;
      cumulativeInterest += interest;
      cumulativePrincipal += principalPaid;
      
      schedule.push({
        month,
        payment: Math.round(emi * 100) / 100,
        principal: Math.round(principalPaid * 100) / 100,
        interest: Math.round(interest * 100) / 100,
        remainingBalance: Math.max(0, Math.round(remainingBalance * 100) / 100),
        cumulativeInterest: Math.round(cumulativeInterest * 100) / 100,
        cumulativePrincipal: Math.round(cumulativePrincipal * 100) / 100
      });
    }
    
    return schedule;
  };

  // Calculate effective interest rate including all costs
  const calculateEffectiveRate = (principal: number, totalInterest: number, totalCosts: number, tenure: number): number => {
    const totalCost = totalInterest + totalCosts;
    const effectiveRate = (totalCost / principal) * (12 / (tenure * 12)) * 100;
    return Math.round(effectiveRate * 100) / 100;
  };

  // Calculate mortgage details
  const calculateMortgage = () => {
    const downPaymentAmount = mortgageDetails.downPaymentType === 'percentage' 
      ? (mortgageDetails.homePrice * mortgageDetails.downPayment / 100)
      : mortgageDetails.downPayment;
    
    const loanAmount = mortgageDetails.homePrice - downPaymentAmount;
    
    const monthlyPrincipalInterest = calculateEMI(loanAmount, mortgageDetails.interestRate, mortgageDetails.loanTerm);
    
    const monthlyTax = mortgageDetails.propertyTaxType === 'percentage' 
      ? (mortgageDetails.homePrice * mortgageDetails.propertyTax / 100 / 12)
      : mortgageDetails.propertyTax / 12;
    
    const monthlyInsurance = mortgageDetails.homeInsurance / 12;
    
    const monthlyPMI = downPaymentAmount < mortgageDetails.homePrice * 0.2 
      ? (mortgageDetails.pmiType === 'percentage' 
          ? (loanAmount * mortgageDetails.pmi / 100 / 12)
          : mortgageDetails.pmi / 12)
      : 0;
    
    const monthlyHOA = mortgageDetails.hoaFees / 12;
    
    const totalMonthlyPayment = monthlyPrincipalInterest + monthlyTax + monthlyInsurance + monthlyPMI + monthlyHOA;
    
    const schedule = calculateAmortizationSchedule(loanAmount, mortgageDetails.interestRate, mortgageDetails.loanTerm);
    const totalInterest = schedule[schedule.length - 1].cumulativeInterest;
    const totalAmount = totalInterest + loanAmount;
    
    const totalCosts = (monthlyTax + monthlyInsurance + monthlyPMI + monthlyHOA) * mortgageDetails.loanTerm * 12;
    const effectiveRate = calculateEffectiveRate(loanAmount, totalInterest, totalCosts, mortgageDetails.loanTerm);
    
    setMortgageDetails(prev => ({
      ...prev,
      loanAmount,
      monthlyPrincipalInterest,
      monthlyTax,
      monthlyInsurance,
      monthlyPMI,
      monthlyHOA,
      totalMonthlyPayment,
      totalInterest,
      totalAmount,
      effectiveRate
    }));
    
    setAmortizationSchedule(schedule);
  };

  // Auto-calculate when inputs change
  useEffect(() => {
    calculateMortgage();
  }, [
    mortgageDetails.homePrice, 
    mortgageDetails.downPayment, 
    mortgageDetails.downPaymentType,
    mortgageDetails.interestRate, 
    mortgageDetails.loanTerm,
    mortgageDetails.propertyTax,
    mortgageDetails.propertyTaxType,
    mortgageDetails.homeInsurance,
    mortgageDetails.pmi,
    mortgageDetails.pmiType,
    mortgageDetails.hoaFees
  ]);

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'schedule') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Download as CSV
  const downloadCSV = () => {
    const headers = 'Month,Payment (₹),Principal (₹),Interest (₹),Remaining Balance (₹),Cumulative Interest (₹),Cumulative Principal (₹)\n';
    const csvContent = headers + amortizationSchedule.map(row => 
      `${row.month},${row.payment},${row.principal},${row.interest},${row.remainingBalance},${row.cumulativeInterest},${row.cumulativePrincipal}`
    ).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mortgage-schedule-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Generate summary text
  const generateSummary = () => {
    const downPaymentAmount = mortgageDetails.downPaymentType === 'percentage' 
      ? (mortgageDetails.homePrice * mortgageDetails.downPayment / 100)
      : mortgageDetails.downPayment;
    
    return `Mortgage Calculator Summary

HOME DETAILS:
- Home Price: ₹${mortgageDetails.homePrice.toLocaleString()}
- Down Payment: ₹${downPaymentAmount.toLocaleString()} (${mortgageDetails.downPaymentType === 'percentage' ? mortgageDetails.downPayment + '%' : 'Fixed'})
- Loan Amount: ₹${mortgageDetails.loanAmount.toLocaleString()}

LOAN TERMS:
- Interest Rate: ${mortgageDetails.interestRate}%
- Loan Term: ${mortgageDetails.loanTerm} years

MONTHLY PAYMENTS (PITI):
- Principal & Interest: ₹${mortgageDetails.monthlyPrincipalInterest.toLocaleString()}
- Property Tax: ₹${mortgageDetails.monthlyTax.toLocaleString()}
- Home Insurance: ₹${mortgageDetails.monthlyInsurance.toLocaleString()}
- PMI: ₹${mortgageDetails.monthlyPMI.toLocaleString()}
- HOA Fees: ₹${mortgageDetails.monthlyHOA.toLocaleString()}
- Total Monthly Payment: ₹${mortgageDetails.totalMonthlyPayment.toLocaleString()}

TOTAL COSTS:
- Total Interest: ₹${mortgageDetails.totalInterest.toLocaleString()}
- Total Amount: ₹${mortgageDetails.totalAmount.toLocaleString()}
- Effective Rate: ${mortgageDetails.effectiveRate.toFixed(2)}%

AFFORDABILITY: ${mortgageDetails.totalMonthlyPayment < 30000 ? 'Very affordable' : mortgageDetails.totalMonthlyPayment < 50000 ? 'Moderate' : 'Consider your budget carefully'}`;
  };

  // Chart data
  const pitiChartData = {
    labels: ['Principal & Interest', 'Property Tax', 'Home Insurance', 'PMI', 'HOA Fees'],
    datasets: [
      {
        data: [
          mortgageDetails.monthlyPrincipalInterest,
          mortgageDetails.monthlyTax,
          mortgageDetails.monthlyInsurance,
          mortgageDetails.monthlyPMI,
          mortgageDetails.monthlyHOA
        ],
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(239, 68, 68, 0.8)',
          'rgba(34, 197, 94, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(168, 85, 247, 0.8)'
        ],
        borderColor: [
          'rgba(59, 130, 246, 1)',
          'rgba(239, 68, 68, 1)',
          'rgba(34, 197, 94, 1)',
          'rgba(245, 158, 11, 1)',
          'rgba(168, 85, 247, 1)'
        ],
        borderWidth: 1
      }
    ]
  };

  const amortizationChartData = {
    labels: amortizationSchedule.slice(0, 120).map(row => `Year ${Math.ceil(row.month / 12)}`),
    datasets: [
      {
        label: 'Remaining Balance (₹)',
        data: amortizationSchedule.slice(0, 120).map(row => row.remainingBalance),
        borderColor: 'rgba(59, 130, 246, 1)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true
      },
      {
        label: 'Cumulative Interest (₹)',
        data: amortizationSchedule.slice(0, 120).map(row => row.cumulativeInterest),
        borderColor: 'rgba(239, 68, 68, 1)',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        fill: true
      }
    ]
  };

  const costChartData = {
    labels: ['Down Payment', 'Principal', 'Interest', 'Property Tax', 'Insurance', 'PMI', 'HOA'],
    datasets: [
      {
        label: 'Amount (₹)',
        data: [
          mortgageDetails.downPaymentType === 'percentage' ? (mortgageDetails.homePrice * mortgageDetails.downPayment / 100) : mortgageDetails.downPayment,
          mortgageDetails.loanAmount,
          mortgageDetails.totalInterest,
          mortgageDetails.monthlyTax * mortgageDetails.loanTerm * 12,
          mortgageDetails.monthlyInsurance * mortgageDetails.loanTerm * 12,
          mortgageDetails.monthlyPMI * mortgageDetails.loanTerm * 12,
          mortgageDetails.monthlyHOA * mortgageDetails.loanTerm * 12
        ],
        backgroundColor: [
          'rgba(34, 197, 94, 0.8)',
          'rgba(59, 130, 246, 0.8)',
          'rgba(239, 68, 68, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(168, 85, 247, 0.8)',
          'rgba(236, 72, 153, 0.8)',
          'rgba(107, 114, 128, 0.8)'
        ],
        borderColor: [
          'rgba(34, 197, 94, 1)',
          'rgba(59, 130, 246, 1)',
          'rgba(239, 68, 68, 1)',
          'rgba(245, 158, 11, 1)',
          'rgba(168, 85, 247, 1)',
          'rgba(236, 72, 153, 1)',
          'rgba(107, 114, 128, 1)'
        ],
        borderWidth: 1
      }
    ]
  };

  const tool = getToolById('mortgage-calculator-online');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Mortgage Calculator
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Calculate monthly mortgage payments with principal, interest, taxes, and insurance (PITI)
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Mortgage Details</h2>
              
              {/* Home Price */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Home Price (₹)
                </label>
                <input
                  type="number"
                  value={mortgageDetails.homePrice}
                  onChange={(e) => setMortgageDetails(prev => ({ ...prev, homePrice: Number(e.target.value) }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="5000000"
                />
              </div>

              {/* Down Payment */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Down Payment
                </label>
                <div className="flex space-x-2">
                  <input
                    type="number"
                    value={mortgageDetails.downPayment}
                    onChange={(e) => setMortgageDetails(prev => ({ ...prev, downPayment: Number(e.target.value) }))}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="20"
                  />
                  <select
                    value={mortgageDetails.downPaymentType}
                    onChange={(e) => setMortgageDetails(prev => ({ ...prev, downPaymentType: e.target.value as 'percentage' | 'fixed' }))}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="percentage">%</option>
                    <option value="fixed">₹</option>
                  </select>
                </div>
              </div>

              {/* Interest Rate */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Interest Rate (%)
                </label>
                <input
                  type="number"
                  value={mortgageDetails.interestRate}
                  onChange={(e) => setMortgageDetails(prev => ({ ...prev, interestRate: Number(e.target.value) }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="7.5"
                  step="0.01"
                />
              </div>

              {/* Loan Term */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Loan Term (years)
                </label>
                <select
                  value={mortgageDetails.loanTerm}
                  onChange={(e) => setMortgageDetails(prev => ({ ...prev, loanTerm: Number(e.target.value) }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="15">15 years</option>
                  <option value="20">20 years</option>
                  <option value="25">25 years</option>
                  <option value="30">30 years</option>
                </select>
              </div>

              {/* Property Tax */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Annual Property Tax
                </label>
                <div className="flex space-x-2">
                  <input
                    type="number"
                    value={mortgageDetails.propertyTax}
                    onChange={(e) => setMortgageDetails(prev => ({ ...prev, propertyTax: Number(e.target.value) }))}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="1.2"
                    step="0.01"
                  />
                  <select
                    value={mortgageDetails.propertyTaxType}
                    onChange={(e) => setMortgageDetails(prev => ({ ...prev, propertyTaxType: e.target.value as 'percentage' | 'fixed' }))}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="percentage">% of home value</option>
                    <option value="fixed">₹ per year</option>
                  </select>
                </div>
              </div>

              {/* Home Insurance */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Annual Home Insurance (₹)
                </label>
                <input
                  type="number"
                  value={mortgageDetails.homeInsurance}
                  onChange={(e) => setMortgageDetails(prev => ({ ...prev, homeInsurance: Number(e.target.value) }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="24000"
                />
              </div>

              {/* PMI */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  PMI (Private Mortgage Insurance)
                </label>
                <div className="flex space-x-2">
                  <input
                    type="number"
                    value={mortgageDetails.pmi}
                    onChange={(e) => setMortgageDetails(prev => ({ ...prev, pmi: Number(e.target.value) }))}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="0.5"
                    step="0.01"
                  />
                  <select
                    value={mortgageDetails.pmiType}
                    onChange={(e) => setMortgageDetails(prev => ({ ...prev, pmiType: e.target.value as 'percentage' | 'fixed' }))}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="percentage">% of loan</option>
                    <option value="fixed">₹ per year</option>
                  </select>
                </div>
                <p className="text-sm text-gray-500 mt-1">
                  Required if down payment is less than 20%
                </p>
              </div>

              {/* HOA Fees */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Annual HOA Fees (₹)
                </label>
                <input
                  type="number"
                  value={mortgageDetails.hoaFees}
                  onChange={(e) => setMortgageDetails(prev => ({ ...prev, hoaFees: Number(e.target.value) }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="0"
                />
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-2">
            {/* Payment Summary */}
            <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Monthly Payment Breakdown</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
                    <span className="text-gray-700">Principal & Interest:</span>
                    <span className="font-semibold text-lg text-blue-600">₹{mortgageDetails.monthlyPrincipalInterest.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 bg-red-50 rounded-lg">
                    <span className="text-gray-700">Property Tax:</span>
                    <span className="font-semibold text-lg text-red-600">₹{mortgageDetails.monthlyTax.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg">
                    <span className="text-gray-700">Home Insurance:</span>
                    <span className="font-semibold text-lg text-green-600">₹{mortgageDetails.monthlyInsurance.toLocaleString()}</span>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-yellow-50 rounded-lg">
                    <span className="text-gray-700">PMI:</span>
                    <span className="font-semibold text-lg text-yellow-600">₹{mortgageDetails.monthlyPMI.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 bg-purple-50 rounded-lg">
                    <span className="text-gray-700">HOA Fees:</span>
                    <span className="font-semibold text-lg text-purple-600">₹{mortgageDetails.monthlyHOA.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 bg-indigo-50 rounded-lg border-2 border-indigo-200">
                    <span className="text-gray-700 font-semibold">Total Monthly Payment:</span>
                    <span className="font-bold text-xl text-indigo-600">₹{mortgageDetails.totalMonthlyPayment.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Loan Summary */}
            <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Loan Summary</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">₹{mortgageDetails.loanAmount.toLocaleString()}</div>
                  <div className="text-sm text-gray-600">Loan Amount</div>
                </div>
                
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">₹{mortgageDetails.totalInterest.toLocaleString()}</div>
                  <div className="text-sm text-gray-600">Total Interest</div>
                </div>
                
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">{mortgageDetails.effectiveRate.toFixed(2)}%</div>
                  <div className="text-sm text-gray-600">Effective Rate</div>
                </div>
              </div>
            </div>

            {/* Charts */}
            <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
              <div className="flex space-x-4 mb-6">
                <button
                  onClick={() => setActiveChart('piti')}
                  className={`px-4 py-2 rounded-lg ${
                    activeChart === 'piti' 
                      ? 'bg-blue-500 text-white' 
                      : 'bg-gray-200 text-gray-700'
                  }`}
                >
                  PITI Breakdown
                </button>
                <button
                  onClick={() => setActiveChart('amortization')}
                  className={`px-4 py-2 rounded-lg ${
                    activeChart === 'amortization' 
                      ? 'bg-blue-500 text-white' 
                      : 'bg-gray-200 text-gray-700'
                  }`}
                >
                  Amortization
                </button>
                <button
                  onClick={() => setActiveChart('cost')}
                  className={`px-4 py-2 rounded-lg ${
                    activeChart === 'cost' 
                      ? 'bg-blue-500 text-white' 
                      : 'bg-gray-200 text-gray-700'
                  }`}
                >
                  Total Cost
                </button>
              </div>

              <div className="h-80">
                {activeChart === 'piti' && (
                  <Doughnut 
                    data={pitiChartData}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: {
                        legend: { position: 'top' },
                        title: { display: true, text: 'Monthly Payment Breakdown (PITI)' }
                      }
                    }}
                  />
                )}
                {activeChart === 'amortization' && (
                  <Line 
                    data={amortizationChartData}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: {
                        legend: { position: 'top' },
                        title: { display: true, text: 'Loan Amortization Schedule' }
                      }
                    }}
                  />
                )}
                {activeChart === 'cost' && (
                  <Bar 
                    data={costChartData}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: {
                        legend: { position: 'top' },
                        title: { display: true, text: 'Total Cost Breakdown' }
                      }
                    }}
                  />
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => copyToClipboard(generateSummary(), 'summary')}
                  className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                  {copied === 'summary' ? 'Copied!' : 'Copy Summary'}
                </button>
                <button
                  onClick={downloadCSV}
                  className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                >
                  Download Schedule
                </button>
                <button
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                >
                  {showAdvanced ? 'Hide' : 'Show'} Amortization Schedule
                </button>
              </div>
            </div>

            {/* Amortization Schedule */}
            {showAdvanced && (
              <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Amortization Schedule</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-2 text-left">Year</th>
                        <th className="px-4 py-2 text-left">Payment (₹)</th>
                        <th className="px-4 py-2 text-left">Principal (₹)</th>
                        <th className="px-4 py-2 text-left">Interest (₹)</th>
                        <th className="px-4 py-2 text-left">Remaining Balance (₹)</th>
                        <th className="px-4 py-2 text-left">Cumulative Interest (₹)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {amortizationSchedule.filter((row, index) => index % 12 === 0).slice(0, 10).map((row) => (
                        <tr key={row.month} className="border-b">
                          <td className="px-4 py-2">{Math.ceil(row.month / 12)}</td>
                          <td className="px-4 py-2">₹{row.payment.toLocaleString()}</td>
                          <td className="px-4 py-2">₹{row.cumulativePrincipal.toLocaleString()}</td>
                          <td className="px-4 py-2">₹{row.cumulativeInterest.toLocaleString()}</td>
                          <td className="px-4 py-2">₹{row.remainingBalance.toLocaleString()}</td>
                          <td className="px-4 py-2">₹{row.cumulativeInterest.toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* FAQ Section */}
        <ToolFAQ faqs={tool?.faqs || []} />
      </div>
    </div>
  );
} 