"use client";

import React, { useState, useEffect } from 'react';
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
  Area,
  ComposedChart
} from 'recharts';
import AmountInWords from '@/app/components/AmountInWords';
import CurrencySelector from '@/app/components/CurrencySelector';
import { getCurrencySymbol } from '@/app/components/utils/currencyUtils';

interface LoanOption {
  id: string;
  name: string;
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
  color: string;
}

interface AmortizationRow {
  month: number;
  [key: string]: number | string;
}

interface TooltipProps {
  active?: boolean;
  payload?: Array<{
    name: string;
    value: number;
    dataKey: string;
    color: string;
  }>;
  label?: string;
}

export default function LoanComparisonCalculator() {
  const [loanOptions, setLoanOptions] = useState<LoanOption[]>([
    {
      id: 'loan1',
      name: 'Bank A',
      principal: 5000000,
      interestRate: 9,
      tenure: 20,
      tenureType: 'years',
      emi: 0,
      totalInterest: 0,
      totalAmount: 0,
      processingFee: 1,
      processingFeeType: 'percentage',
      processingFeeAmount: 0,
      effectiveRate: 0,
      color: '#0088FE'
    },
    {
      id: 'loan2',
      name: 'Bank B',
      principal: 5000000,
      interestRate: 8.5,
      tenure: 20,
      tenureType: 'years',
      emi: 0,
      totalInterest: 0,
      totalAmount: 0,
      processingFee: 0.5,
      processingFeeType: 'percentage',
      processingFeeAmount: 0,
      effectiveRate: 0,
      color: '#FF8042'
    }
  ]);

  const [amortizationSchedules, setAmortizationSchedules] = useState<AmortizationRow[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'schedule'>(null);
  const [activeChart, setActiveChart] = useState<'comparison' | 'cost' | 'balance' | 'yearly'>('comparison');
  const [showDownloadOptions, setShowDownloadOptions] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);
  const [displayedMonths, setDisplayedMonths] = useState(10);
  const [selectedCurrency, setSelectedCurrency] = useState('INR');
  const [bestOption, setBestOption] = useState<string>('');

  // Calculate EMI using the formula: EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)
  const calculateEMI = (principal: number, rate: number, tenure: number): number => {
    const monthlyRate = rate / 12 / 100;
    const totalMonths = tenure;
    
    if (monthlyRate === 0) return principal / totalMonths;
    
    const emi = principal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths) / 
                (Math.pow(1 + monthlyRate, totalMonths) - 1);
    
    return Math.round(emi * 100) / 100;
  };

  // Calculate amortization schedule for a single loan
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

  // Process loan calculations for all options
  const calculateAllLoans = () => {
    const updatedOptions = loanOptions.map(option => {
      const tenureInMonths = option.tenureType === 'years' ? option.tenure * 12 : option.tenure;
      const emi = calculateEMI(option.principal, option.interestRate, tenureInMonths);
      const totalAmount = emi * tenureInMonths;
      const totalInterest = totalAmount - option.principal;
      
      const processingFeeAmount = option.processingFeeType === 'percentage' 
        ? (option.principal * option.processingFee / 100)
        : option.processingFee;
      
      const effectiveRate = calculateEffectiveRate(option.principal, totalInterest, processingFeeAmount, tenureInMonths);
      
      return {
        ...option,
        emi,
        totalInterest,
        totalAmount,
        processingFeeAmount,
        effectiveRate
      };
    });

    setLoanOptions(updatedOptions);

    // Calculate combined amortization schedule
    const maxTenure = Math.max(...updatedOptions.map(opt => 
      opt.tenureType === 'years' ? opt.tenure * 12 : opt.tenure
    ));

    const combinedSchedule: AmortizationRow[] = [];
    for (let month = 1; month <= maxTenure; month++) {
      const row: AmortizationRow = { month };
      
      updatedOptions.forEach(option => {
        const tenureInMonths = option.tenureType === 'years' ? option.tenure * 12 : option.tenure;
        if (month <= tenureInMonths) {
          const schedule = calculateAmortizationSchedule(option.principal, option.interestRate, tenureInMonths);
          const monthData = schedule[month - 1];
          row[`${option.id}_emi`] = monthData.emi;
          row[`${option.id}_principal`] = monthData.principal;
          row[`${option.id}_interest`] = monthData.interest;
          row[`${option.id}_balance`] = monthData.remainingBalance;
        }
      });
      
      combinedSchedule.push(row);
    }

    setAmortizationSchedules(combinedSchedule);
    setIsCalculated(true);
    setDisplayedMonths(10);

    // Find best option (lowest total cost)
    const bestOptionId = updatedOptions.reduce((best, current) => 
      (current.totalAmount + current.processingFeeAmount) < (best.totalAmount + best.processingFeeAmount) ? current : best
    ).id;
    setBestOption(bestOptionId);
  };

  // Add new loan option
  const addLoanOption = () => {
    const newId = `loan${loanOptions.length + 1}`;
    const colors = ['#0088FE', '#FF8042', '#FFBB28', '#00C49F', '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4'];
    const newOption: LoanOption = {
      id: newId,
      name: `Bank ${String.fromCharCode(65 + loanOptions.length)}`,
      principal: 5000000,
      interestRate: 9,
      tenure: 20,
      tenureType: 'years',
      emi: 0,
      totalInterest: 0,
      totalAmount: 0,
      processingFee: 1,
      processingFeeType: 'percentage',
      processingFeeAmount: 0,
      effectiveRate: 0,
      color: colors[loanOptions.length % colors.length]
    };
    setLoanOptions([...loanOptions, newOption]);
  };

  // Remove loan option
  const removeLoanOption = (id: string) => {
    if (loanOptions.length > 2) {
      setLoanOptions(loanOptions.filter(option => option.id !== id));
    }
  };

  // Update loan option
  const updateLoanOption = (id: string, field: keyof LoanOption, value: string | number) => {
    setLoanOptions(loanOptions.map(option => 
      option.id === id ? { ...option, [field]: value } : option
    ));
  };

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'schedule') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Download as CSV
  const downloadCSV = () => {
    const headers = ['Month', ...loanOptions.flatMap(opt => [`${opt.name} EMI`, `${opt.name} Principal`, `${opt.name} Interest`, `${opt.name} Balance`])].join(',') + '\n';
    const csvContent = headers + amortizationSchedules.map(row => {
      const values = [String(row.month)];
      loanOptions.forEach(option => {
        values.push(
          String((row[`${option.id}_emi`] as number) || ''),
          String((row[`${option.id}_principal`] as number) || ''),
          String((row[`${option.id}_interest`] as number) || ''),
          String((row[`${option.id}_balance`] as number) || '')
        );
      });
      return values.join(',');
    }).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `loan-comparison-schedule-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Clear all
  const clearAll = () => {
    setLoanOptions([
      {
        id: 'loan1',
        name: 'Bank A',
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
        effectiveRate: 0,
        color: '#0088FE'
      },
      {
        id: 'loan2',
        name: 'Bank B',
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
        effectiveRate: 0,
        color: '#FF8042'
      }
    ]);
    setAmortizationSchedules([]);
    setIsCalculated(false);
    setDisplayedMonths(10);
    setBestOption('');
  };

  // Prepare data for charts
  const comparisonData = loanOptions.map(option => ({
    name: option.name,
    emi: option.emi,
    totalInterest: option.totalInterest,
    totalAmount: option.totalAmount,
    effectiveRate: option.effectiveRate,
    processingFee: option.processingFeeAmount,
    color: option.color
  }));

  const costBreakdownData = loanOptions.map(option => ({
    name: option.name,
    principal: option.principal,
    interest: option.totalInterest,
    processingFee: option.processingFeeAmount,
    color: option.color
  }));

  const balanceData = amortizationSchedules.slice(0, 60).map(row => {
    const data: Record<string, number | string> = { month: row.month };
    loanOptions.forEach(option => {
      data[option.name] = row[`${option.id}_balance`] || 0;
    });
    return data;
  });

  const yearlyBreakdown = [];
  if (amortizationSchedules.length > 0) {
    const totalYears = Math.min(5, Math.ceil(amortizationSchedules.length / 12));
    for (let year = 1; year <= totalYears; year++) {
      const startMonth = (year - 1) * 12;
      const endMonth = Math.min(year * 12, amortizationSchedules.length);
      
      const yearData: Record<string, number | string> = { year: `Year ${year}` };
      
      loanOptions.forEach(option => {
        let totalInterest = 0;
        for (let i = startMonth; i < endMonth; i++) {
          totalInterest += (amortizationSchedules[i][`${option.id}_interest`] as number) || 0;
        }
        yearData[option.name] = Math.round(totalInterest);
      });
      
      yearlyBreakdown.push(yearData);
    }
  }

  // Custom tooltips
  const ComparisonTooltip = ({ active, payload, label }: TooltipProps) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.dataKey === 'effectiveRate' ? `${entry.value}%` : `₹${entry.value?.toLocaleString()}`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const BalanceTooltip = ({ active, payload, label }: TooltipProps) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Month {label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: ₹{entry.value?.toLocaleString()}
            </p>
          ))}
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
            <h3 className="card-title text-base">Loan Options</h3>
            
            {/* Loan Options */}
            <div className="space-y-4">
              {loanOptions.map((option) => (
                <div key={option.id} className="p-4 border border-base-300 rounded-lg">
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="font-medium text-base-content">{option.name}</h4>
                    <div className="flex gap-2">
                      <div 
                        className="w-4 h-4 rounded-full" 
                        style={{ backgroundColor: option.color }}
                      ></div>
                      {loanOptions.length > 2 && (
                        <button
                          onClick={() => removeLoanOption(option.id)}
                          className="btn btn-ghost btn-xs text-error"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {/* Bank Name */}
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-medium text-base-content">Bank/Lender Name</span>
                      </label>
                      <input
                        type="text"
                        value={option.name}
                        onChange={(e) => updateLoanOption(option.id, 'name', e.target.value)}
                        placeholder="Enter bank name"
                        className="input input-bordered w-full"
                      />
                    </div>

                    {/* Loan Amount */}
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-medium text-base-content">Loan Amount</span>
                      </label>
                      <input
                        type="number"
                        value={option.principal}
                        onChange={(e) => updateLoanOption(option.id, 'principal', Number(e.target.value))}
                        placeholder="Enter loan amount"
                        className="input input-bordered w-full"
                        min="0"
                        step="1000"
                      />
                    </div>

                    {/* Interest Rate */}
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-medium text-base-content">Interest Rate (% p.a.)</span>
                      </label>
                      <input
                        type="number"
                        value={option.interestRate}
                        onChange={(e) => updateLoanOption(option.id, 'interestRate', Number(e.target.value))}
                        placeholder="Enter interest rate"
                        className="input input-bordered w-full"
                        min="0"
                        max="50"
                        step="0.1"
                      />
                    </div>

                    {/* Tenure */}
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-medium text-base-content">Tenure</span>
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="number"
                          value={option.tenure}
                          onChange={(e) => updateLoanOption(option.id, 'tenure', Number(e.target.value))}
                          placeholder="Enter tenure"
                          className="input input-bordered flex-1"
                          min="1"
                          max={option.tenureType === 'years' ? '30' : '360'}
                        />
                        <select
                          value={option.tenureType}
                          onChange={(e) => updateLoanOption(option.id, 'tenureType', e.target.value as 'years' | 'months')}
                          className="select select-bordered"
                        >
                          <option value="years">Years</option>
                          <option value="months">Months</option>
                        </select>
                      </div>
                    </div>

                    {/* Processing Fee */}
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-medium text-base-content">Processing Fee</span>
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="number"
                          value={option.processingFee}
                          onChange={(e) => updateLoanOption(option.id, 'processingFee', Number(e.target.value))}
                          placeholder="Enter processing fee"
                          className="input input-bordered flex-1"
                          min="0"
                          step="0.01"
                        />
                        <select
                          value={option.processingFeeType}
                          onChange={(e) => updateLoanOption(option.id, 'processingFeeType', e.target.value as 'percentage' | 'fixed')}
                          className="select select-bordered"
                        >
                          <option value="percentage">%</option>
                          <option value="fixed">₹</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Add Loan Option Button */}
            <button
              onClick={addLoanOption}
              className="btn btn-outline btn-sm w-full"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Add Another Loan Option
            </button>

            {/* Currency Selector */}
            <CurrencySelector
              selectedCurrency={selectedCurrency}
              onCurrencyChange={setSelectedCurrency}
            />

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  loanOptions.map(opt => 
                    `${opt.name}: EMI ₹${opt.emi.toLocaleString()}, Total Interest ₹${opt.totalInterest.toLocaleString()}, Total Amount ₹${opt.totalAmount.toLocaleString()}`
                  ).join('\n'),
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
          </div>
        </div>

        {/* Results Section - Right Side */}
        <div className="space-y-3">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button
                onClick={calculateAllLoans}
                className="btn btn-primary w-full btn-lg"
                disabled={loanOptions.some(opt => opt.principal <= 0 || opt.interestRate <= 0 || opt.tenure <= 0)}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Compare Loans
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter loan details and click Compare to see results
                </p>
              )}
            </div>
          </div>

          {/* Comparison Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Comparison Summary</h3>
                <div className="space-y-3">
                  {loanOptions.map((option) => (
                    <div key={option.id} className={`p-3 rounded-lg border ${option.id === bestOption ? 'border-success bg-success/10' : 'border-base-300'}`}>
                      <div className="flex items-center gap-2 mb-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: option.color }}
                        ></div>
                        <span className="font-medium">{option.name}</span>
                        {option.id === bestOption && (
                          <span className="badge badge-success badge-sm">Best Option</span>
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div>
                          <span className="text-base-content/70">EMI:</span>
                          <span className="font-semibold ml-1">{getCurrencySymbol(selectedCurrency)}{option.emi.toLocaleString()}</span>
                        </div>
                        <div>
                          <span className="text-base-content/70">Total Interest:</span>
                          <span className="font-semibold ml-1">{getCurrencySymbol(selectedCurrency)}{option.totalInterest.toLocaleString()}</span>
                        </div>
                        <div>
                          <span className="text-base-content/70">Total Amount:</span>
                          <span className="font-semibold ml-1">{getCurrencySymbol(selectedCurrency)}{option.totalAmount.toLocaleString()}</span>
                        </div>
                        <div>
                          <span className="text-base-content/70">Effective Rate:</span>
                          <span className="font-semibold ml-1 text-warning">{option.effectiveRate}%</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Charts Section - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="card-title text-base">Visual Comparison</h3>
                  <div className="flex gap-1">
                    <button
                      onClick={() => setActiveChart('comparison')}
                      className={`btn btn-xs ${activeChart === 'comparison' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      EMI
                    </button>
                    <button
                      onClick={() => setActiveChart('cost')}
                      className={`btn btn-xs ${activeChart === 'cost' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Cost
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
                  {activeChart === 'comparison' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={comparisonData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}k`} />
                        <Tooltip content={<ComparisonTooltip />} />
                        <Legend />
                        <Bar dataKey="emi" fill="#8884d8" name="Monthly EMI" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'cost' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={costBreakdownData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis tickFormatter={(value) => `₹${(value / 100000).toFixed(1)}L`} />
                        <Tooltip content={<ComparisonTooltip />} />
                        <Legend />
                        <Bar dataKey="principal" stackId="a" fill="#82ca9d" name="Principal" />
                        <Bar dataKey="interest" stackId="a" fill="#ffc658" name="Interest" />
                        <Bar dataKey="processingFee" stackId="a" fill="#ff7300" name="Processing Fee" />
                      </ComposedChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'balance' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={balanceData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis tickFormatter={(value) => `₹${(value / 100000).toFixed(1)}L`} />
                        <Tooltip content={<BalanceTooltip />} />
                        <Legend />
                        {loanOptions.map((option) => (
                          <Line 
                            key={option.id}
                            type="monotone" 
                            dataKey={option.name} 
                            stroke={option.color} 
                            strokeWidth={2} 
                            dot={false} 
                          />
                        ))}
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'yearly' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={yearlyBreakdown}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="year" />
                        <YAxis tickFormatter={(value) => `₹${(value / 100000).toFixed(1)}L`} />
                        <Tooltip content={<ComparisonTooltip />} />
                        <Legend />
                        {loanOptions.map((option) => (
                          <Bar 
                            key={option.id}
                            dataKey={option.name} 
                            fill={option.color} 
                            name={`${option.name} Interest`}
                          />
                        ))}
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
                      disabled={amortizationSchedules.length === 0}
                      className="btn btn-outline btn-sm"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      Download Schedule
                    </button>
                    <button
                      onClick={() => copyToClipboard(
                        amortizationSchedules.slice(0, 20).map(row => {
                          const values = [`Month ${row.month}`];
                          loanOptions.forEach(option => {
                            values.push(`${option.name}: EMI ₹${row[`${option.id}_emi`] || 0}, Balance ₹${row[`${option.id}_balance`] || 0}`);
                          });
                          return values.join(' | ');
                        }).join('\n'),
                        'schedule'
                      )}
                      disabled={amortizationSchedules.length === 0}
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
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Comparison Table */}
      {isCalculated && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Detailed Comparison</h3>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Parameter</th>
                    {loanOptions.map((option) => (
                      <th key={option.id} className="text-center">
                        <div className="flex items-center justify-center gap-2">
                          <div 
                            className="w-3 h-3 rounded-full" 
                            style={{ backgroundColor: option.color }}
                          ></div>
                          {option.name}
                          {option.id === bestOption && (
                            <span className="badge badge-success badge-xs">Best</span>
                          )}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="font-medium">Loan Amount</td>
                    {loanOptions.map((option) => (
                      <td key={option.id} className="text-center font-mono">
                        {getCurrencySymbol(selectedCurrency)}{option.principal.toLocaleString()}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="font-medium">Interest Rate</td>
                    {loanOptions.map((option) => (
                      <td key={option.id} className="text-center font-mono">
                        {option.interestRate}%
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="font-medium">Tenure</td>
                    {loanOptions.map((option) => (
                      <td key={option.id} className="text-center font-mono">
                        {option.tenure} {option.tenureType}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="font-medium">Monthly EMI</td>
                    {loanOptions.map((option) => (
                      <td key={option.id} className="text-center font-mono">
                        {getCurrencySymbol(selectedCurrency)}{option.emi.toLocaleString()}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="font-medium">Total Interest</td>
                    {loanOptions.map((option) => (
                      <td key={option.id} className="text-center font-mono">
                        {getCurrencySymbol(selectedCurrency)}{option.totalInterest.toLocaleString()}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="font-medium">Processing Fee</td>
                    {loanOptions.map((option) => (
                      <td key={option.id} className="text-center font-mono">
                        {getCurrencySymbol(selectedCurrency)}{option.processingFeeAmount.toLocaleString()}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="font-medium">Total Amount</td>
                    {loanOptions.map((option) => (
                      <td key={option.id} className="text-center font-mono">
                        {getCurrencySymbol(selectedCurrency)}{option.totalAmount.toLocaleString()}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="font-medium">Effective Rate</td>
                    {loanOptions.map((option) => (
                      <td key={option.id} className="text-center font-mono text-warning">
                        {option.effectiveRate}%
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Amortization Schedule */}
      {isCalculated && amortizationSchedules.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Amortization Schedule Comparison</h3>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Month</th>
                    {loanOptions.map((option) => (
                      <th key={option.id} colSpan={2} className="text-center">
                        <div className="flex items-center justify-center gap-2">
                          <div 
                            className="w-3 h-3 rounded-full" 
                            style={{ backgroundColor: option.color }}
                          ></div>
                          {option.name}
                        </div>
                      </th>
                    ))}
                  </tr>
                  <tr>
                    <th></th>
                    {loanOptions.map((option) => (
                      <React.Fragment key={option.id}>
                        <th className="text-center text-xs">EMI</th>
                        <th className="text-center text-xs">Balance</th>
                      </React.Fragment>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {amortizationSchedules.slice(0, displayedMonths).map((row) => (
                    <tr key={row.month}>
                      <td className="font-mono">{row.month}</td>
                      {loanOptions.map((option) => (
                        <React.Fragment key={option.id}>
                          <td className="font-mono text-center">
                            {row[`${option.id}_emi`] ? `${getCurrencySymbol(selectedCurrency)}${(row[`${option.id}_emi`] as number).toLocaleString()}` : '-'}
                          </td>
                          <td className="font-mono text-center">
                            {row[`${option.id}_balance`] ? `${getCurrencySymbol(selectedCurrency)}${(row[`${option.id}_balance`] as number).toLocaleString()}` : '-'}
                          </td>
                        </React.Fragment>
                      ))}
                    </tr>
                  ))}
                  {amortizationSchedules.length > displayedMonths && (
                    <tr>
                      <td colSpan={loanOptions.length * 2 + 1} className="text-center text-base-content/60">
                        ... and {amortizationSchedules.length - displayedMonths} more months
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <div className="mt-4 text-center">
              {amortizationSchedules.length > displayedMonths ? (
                <button
                  onClick={() => setDisplayedMonths(Math.min(displayedMonths + 20, amortizationSchedules.length))}
                  className="btn btn-outline btn-sm"
                >
                  Show {Math.min(20, amortizationSchedules.length - displayedMonths)} More Months
                </button>
              ) : (
                <div className="text-sm text-base-content/60">
                  All {amortizationSchedules.length} months displayed
                </div>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
