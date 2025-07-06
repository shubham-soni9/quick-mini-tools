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

interface FDDetails {
  principal: number;
  interestRate: number;
  tenure: number;
  tenureType: 'years' | 'months' | 'days';
  frequency: 'monthly' | 'quarterly' | 'half-yearly' | 'yearly';
  maturityAmount: number;
  totalInterest: number;
  effectiveRate: number;
  taxRate: number;
  postTaxAmount: number;
  postTaxInterest: number;
}

interface InterestBreakdown {
  period: number;
  principal: number;
  interest: number;
  balance: number;
  cumulativeInterest: number;
}

export default function FDCalculator() {
  const [fdDetails, setFdDetails] = useState<FDDetails>({
    principal: 100000,
    interestRate: 7.5,
    tenure: 5,
    tenureType: 'years',
    frequency: 'quarterly',
    maturityAmount: 0,
    totalInterest: 0,
    effectiveRate: 0,
    taxRate: 10,
    postTaxAmount: 0,
    postTaxInterest: 0
  });

  const [interestBreakdown, setInterestBreakdown] = useState<InterestBreakdown[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'breakdown'>(null);
  const [activeChart, setActiveChart] = useState<'growth' | 'composition' | 'tax' | 'comparison'>('growth');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState('INR');

  // Calculate compound interest
  const calculateCompoundInterest = (principal: number, rate: number, time: number, frequency: string): number => {
    const n = getFrequencyMultiplier(frequency);
    const r = rate / 100;
    const t = time;
    
    const amount = principal * Math.pow(1 + r/n, n * t);
    return Math.round(amount * 100) / 100;
  };

  // Get frequency multiplier
  const getFrequencyMultiplier = (frequency: string): number => {
    switch (frequency) {
      case 'monthly': return 12;
      case 'quarterly': return 4;
      case 'half-yearly': return 2;
      case 'yearly': return 1;
      default: return 4;
    }
  };

  // Calculate effective annual rate
  const calculateEffectiveRate = (nominalRate: number, frequency: string): number => {
    const n = getFrequencyMultiplier(frequency);
    const r = nominalRate / 100;
    const effectiveRate = Math.pow(1 + r/n, n) - 1;
    return Math.round(effectiveRate * 10000) / 100;
  };

  // Calculate interest breakdown
  const calculateInterestBreakdown = (principal: number, rate: number, time: number, frequency: string): InterestBreakdown[] => {
    const breakdown: InterestBreakdown[] = [];
    const n = getFrequencyMultiplier(frequency);
    const r = rate / 100;
    const periodsPerYear = n;
    const totalPeriods = Math.ceil(time * periodsPerYear);
    
    let currentPrincipal = principal;
    let cumulativeInterest = 0;
    
    for (let period = 1; period <= totalPeriods; period++) {
      const periodInterest = currentPrincipal * (r / n);
      cumulativeInterest += periodInterest;
      currentPrincipal += periodInterest;
      
      breakdown.push({
        period,
        principal: Math.round(principal * 100) / 100,
        interest: Math.round(periodInterest * 100) / 100,
        balance: Math.round(currentPrincipal * 100) / 100,
        cumulativeInterest: Math.round(cumulativeInterest * 100) / 100
      });
    }
    
    return breakdown;
  };

  // Calculate FD
  const calculateFD = () => {
    const timeInYears = fdDetails.tenureType === 'years' ? fdDetails.tenure : 
                       fdDetails.tenureType === 'months' ? fdDetails.tenure / 12 : 
                       fdDetails.tenure / 365;
    
    const maturityAmount = calculateCompoundInterest(
      fdDetails.principal, 
      fdDetails.interestRate, 
      timeInYears, 
      fdDetails.frequency
    );
    
    const totalInterest = maturityAmount - fdDetails.principal;
    const effectiveRate = calculateEffectiveRate(fdDetails.interestRate, fdDetails.frequency);
    
    // Calculate tax implications
    const taxableInterest = totalInterest;
    const taxAmount = (taxableInterest * fdDetails.taxRate) / 100;
    const postTaxInterest = totalInterest - taxAmount;
    const postTaxAmount = fdDetails.principal + postTaxInterest;
    
    const breakdown = calculateInterestBreakdown(
      fdDetails.principal,
      fdDetails.interestRate,
      timeInYears,
      fdDetails.frequency
    );
    
    setFdDetails(prev => ({
      ...prev,
      maturityAmount,
      totalInterest,
      effectiveRate,
      postTaxAmount,
      postTaxInterest
    }));
    
    setInterestBreakdown(breakdown);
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
    setFdDetails({
      principal: 0,
      interestRate: 0,
      tenure: 1,
      tenureType: 'years',
      frequency: 'quarterly',
      maturityAmount: 0,
      totalInterest: 0,
      effectiveRate: 0,
      taxRate: 10,
      postTaxAmount: 0,
      postTaxInterest: 0
    });
    setInterestBreakdown([]);
    setIsCalculated(false);
  };

  // Prepare data for charts
  const growthData = interestBreakdown.map(item => ({
    period: item.period,
    balance: item.balance,
    interest: item.cumulativeInterest
  }));

  const compositionData = [
    { name: 'Principal', value: fdDetails.principal },
    { name: 'Interest', value: fdDetails.totalInterest }
  ];

  const taxData = [
    { name: 'Principal', value: fdDetails.principal },
    { name: 'Interest (Pre-tax)', value: fdDetails.totalInterest },
    { name: 'Tax', value: (fdDetails.totalInterest * fdDetails.taxRate) / 100 },
    { name: 'Interest (Post-tax)', value: fdDetails.postTaxInterest }
  ];

  const comparisonData = [
    { name: 'Simple Interest', value: fdDetails.principal * (1 + (fdDetails.interestRate / 100) * (fdDetails.tenureType === 'years' ? fdDetails.tenure : fdDetails.tenureType === 'months' ? fdDetails.tenure / 12 : fdDetails.tenure / 365)) },
    { name: 'Compound Interest', value: fdDetails.maturityAmount }
  ];

  const COLORS = ['#0088FE', '#FF8042', '#FFBB28', '#00C49F'];

  // Custom tooltips
  const GrowthTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Period {label}</p>
          <p className="text-sm">
            Balance: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{payload[0].value.toLocaleString()}</span>
          </p>
          <p className="text-sm">
            Cumulative Interest: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{payload[1].value.toLocaleString()}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const TaxTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">
            Amount: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{payload[0].value.toLocaleString()}</span>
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
            {/* Principal Amount and Interest Rate */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="w-full lg:w-3/4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Principal Amount</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={fdDetails.principal}
                    onChange={(e) => setFdDetails({ ...fdDetails, principal: Number(e.target.value) })}
                    placeholder="Enter principal amount"
                    className="input input-bordered w-full"
                    min="0"
                    step="1000"
                  />
                  <AmountInWords amount={fdDetails.principal} currency={selectedCurrency} />
                  <div className="mt-2 text-sm text-base-content/50">
                    Initial investment amount
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Interest Rate (% p.a.)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={fdDetails.interestRate}
                    onChange={(e) => setFdDetails({ ...fdDetails, interestRate: Number(e.target.value) })}
                    placeholder="Enter interest rate"
                    className="input input-bordered w-full"
                    min="0"
                    max="20"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    Annual interest rate
                  </div>
                </div>
              </div>
            </div>

            {/* Currency Selector */}
            <CurrencySelector
              selectedCurrency={selectedCurrency}
              onCurrencyChange={setSelectedCurrency}
            />

            {/* Tenure and Frequency */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Tenure</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={fdDetails.tenure}
                    onChange={(e) => setFdDetails({ ...fdDetails, tenure: Number(e.target.value) })}
                    placeholder="Enter tenure"
                    className="input input-bordered flex-1"
                    min="1"
                    max={fdDetails.tenureType === 'years' ? '50' : fdDetails.tenureType === 'months' ? '600' : '18250'}
                  />
                  <select
                    value={fdDetails.tenureType}
                    onChange={(e) => setFdDetails({ ...fdDetails, tenureType: e.target.value as 'years' | 'months' | 'days' })}
                    className="select select-bordered"
                  >
                    <option value="years">Years</option>
                    <option value="months">Months</option>
                    <option value="days">Days</option>
                  </select>
                </div>
                <div className="mt-2 text-sm text-base-content/50">
                  Investment duration
                </div>
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Interest Payout Frequency</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <select
                  value={fdDetails.frequency}
                  onChange={(e) => setFdDetails({ ...fdDetails, frequency: e.target.value as 'monthly' | 'quarterly' | 'half-yearly' | 'yearly' })}
                  className="select select-bordered w-full"
                >
                  <option value="monthly">Monthly</option>
                  <option value="quarterly">Quarterly</option>
                  <option value="half-yearly">Half-Yearly</option>
                  <option value="yearly">Yearly</option>
                </select>
                <div className="mt-2 text-sm text-base-content/50">
                  How often interest is compounded
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Principal: ${getCurrencySymbol(selectedCurrency)}${fdDetails.principal.toLocaleString()}\nMaturity Amount: ${getCurrencySymbol(selectedCurrency)}${fdDetails.maturityAmount.toLocaleString()}\nTotal Interest: ${getCurrencySymbol(selectedCurrency)}${fdDetails.totalInterest.toLocaleString()}\nEffective Rate: ${fdDetails.effectiveRate}%`,
                  'summary'
                )}
                disabled={fdDetails.maturityAmount === 0}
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
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Tax Rate (%)</span>
                  </label>
                  <input
                    type="number"
                    value={fdDetails.taxRate}
                    onChange={(e) => setFdDetails({ ...fdDetails, taxRate: Number(e.target.value) })}
                    placeholder="Enter tax rate"
                    className="input input-bordered w-full"
                    min="0"
                    max="50"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    Tax rate applicable on interest income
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
                onClick={calculateFD}
                className="btn btn-primary w-full btn-lg"
                disabled={fdDetails.principal <= 0 || fdDetails.interestRate <= 0 || fdDetails.tenure <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate FD Returns
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter FD details and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* FD Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">FD Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Maturity Amount:</span>
                    <span className="font-bold text-lg text-primary">{getCurrencySymbol(selectedCurrency)}{fdDetails.maturityAmount.toLocaleString()}</span>
                  </div>
                  <AmountInWords amount={fdDetails.maturityAmount} currency={selectedCurrency} />
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Interest:</span>
                    <span className="font-semibold">{getCurrencySymbol(selectedCurrency)}{fdDetails.totalInterest.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Effective Rate:</span>
                    <span className="font-semibold text-success">{fdDetails.effectiveRate}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Tax Amount:</span>
                    <span className="font-semibold text-warning">{getCurrencySymbol(selectedCurrency)}{((fdDetails.totalInterest * fdDetails.taxRate) / 100).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Post-Tax Amount:</span>
                    <span className="font-semibold">{getCurrencySymbol(selectedCurrency)}{fdDetails.postTaxAmount.toLocaleString()}</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Tenure:</span>
                    <span className="font-semibold">
                      {fdDetails.tenure} {fdDetails.tenureType}
                      {fdDetails.tenureType === 'years' && fdDetails.tenure > 1 ? 's' : ''}
                      {fdDetails.tenureType === 'months' && fdDetails.tenure > 1 ? 's' : ''}
                      {fdDetails.tenureType === 'days' && fdDetails.tenure > 1 ? 's' : ''}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Frequency:</span>
                    <span className="font-semibold capitalize">{fdDetails.frequency}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="card-title text-base">Visual Analysis</h3>
                  <div className="flex gap-1">
                    <button
                      onClick={() => setActiveChart('growth')}
                      className={`btn btn-xs ${activeChart === 'growth' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Growth
                    </button>
                    <button
                      onClick={() => setActiveChart('composition')}
                      className={`btn btn-xs ${activeChart === 'composition' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Composition
                    </button>
                    <button
                      onClick={() => setActiveChart('tax')}
                      className={`btn btn-xs ${activeChart === 'tax' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Tax Impact
                    </button>
                    <button
                      onClick={() => setActiveChart('comparison')}
                      className={`btn btn-xs ${activeChart === 'comparison' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Comparison
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {activeChart === 'growth' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={growthData}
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
                          tickFormatter={(value) => `${getCurrencySymbol(selectedCurrency)}${(value / 100000).toFixed(1)}L`}
                        />
                        <Tooltip content={<GrowthTooltip />} />
                        <Line type="monotone" dataKey="balance" stroke="#0088FE" strokeWidth={2} name="Balance" />
                        <Line type="monotone" dataKey="interest" stroke="#FF8042" strokeWidth={2} name="Cumulative Interest" />
                        <Legend />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'composition' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={compositionData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                        >
                          {compositionData.map((entry, index) => (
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
                  
                  {activeChart === 'tax' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={taxData}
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
                        <Tooltip content={<TaxTooltip />} />
                        <Bar dataKey="value" fill="#8884d8" />
                      </BarChart>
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
                        <XAxis dataKey="name" />
                        <YAxis 
                          tickFormatter={(value) => `${getCurrencySymbol(selectedCurrency)}${(value / 100000).toFixed(1)}L`}
                        />
                        <Tooltip content={<TaxTooltip />} />
                        <Bar dataKey="value" fill="#00C49F" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Interest Breakdown Table */}
      {isCalculated && interestBreakdown.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Interest Breakdown</h3>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Period</th>
                    <th>Principal ({getCurrencySymbol(selectedCurrency)})</th>
                    <th>Interest ({getCurrencySymbol(selectedCurrency)})</th>
                    <th>Balance ({getCurrencySymbol(selectedCurrency)})</th>
                    <th>Cumulative Interest ({getCurrencySymbol(selectedCurrency)})</th>
                  </tr>
                </thead>
                <tbody>
                  {interestBreakdown.slice(0, 20).map((row) => (
                    <tr key={row.period}>
                      <td className="font-mono">{row.period}</td>
                      <td className="font-mono">{row.principal.toLocaleString()}</td>
                      <td className="font-mono">{row.interest.toLocaleString()}</td>
                      <td className="font-mono">{row.balance.toLocaleString()}</td>
                      <td className="font-mono">{row.cumulativeInterest.toLocaleString()}</td>
                    </tr>
                  ))}
                  {interestBreakdown.length > 20 && (
                    <tr>
                      <td colSpan={5} className="text-center text-base-content/60">
                        ... and {interestBreakdown.length - 20} more periods
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <div className="mt-4 text-center">
              <button
                onClick={() => copyToClipboard(
                  interestBreakdown.map(row => 
                    `Period ${row.period}: Principal ${getCurrencySymbol(selectedCurrency)}${row.principal}, Interest ${getCurrencySymbol(selectedCurrency)}${row.interest}, Balance ${getCurrencySymbol(selectedCurrency)}${row.balance}`
                  ).join('\n'),
                  'breakdown'
                )}
                className="btn btn-outline btn-sm"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Copy Breakdown
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
