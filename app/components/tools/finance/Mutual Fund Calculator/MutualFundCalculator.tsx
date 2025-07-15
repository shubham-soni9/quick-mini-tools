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

interface MutualFundDetails {
  investmentType: 'lumpsum' | 'sip';
  fundType: 'equity' | 'debt' | 'hybrid' | 'index' | 'sectoral';
  lumpsumAmount: number;
  sipAmount: number;
  sipFrequency: 'monthly' | 'quarterly' | 'yearly';
  expectedReturn: number;
  expenseRatio: number;
  investmentPeriod: number;
  startYear: number;
  totalInvestment: number;
  totalValue: number;
  totalGains: number;
  expensePaid: number;
  netGains: number;
  annualizedReturn: number;
  inflationRate: number;
  realReturn: number;
}

interface YearBreakdown {
  year: number;
  investment: number;
  cumulativeInvestment: number;
  gains: number;
  expense: number;
  netValue: number;
  inflationAdjustedValue: number;
}

export default function MutualFundCalculator() {
  const [details, setDetails] = useState<MutualFundDetails>({
    investmentType: 'lumpsum',
    fundType: 'equity',
    lumpsumAmount: 100000,
    sipAmount: 10000,
    sipFrequency: 'monthly',
    expectedReturn: 12,
    expenseRatio: 1.5,
    investmentPeriod: 10,
    startYear: new Date().getFullYear(),
    totalInvestment: 0,
    totalValue: 0,
    totalGains: 0,
    expensePaid: 0,
    netGains: 0,
    annualizedReturn: 0,
    inflationRate: 6,
    realReturn: 0,
  });

  const [breakdown, setBreakdown] = useState<YearBreakdown[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'breakdown'>(null);
  const [activeChart, setActiveChart] = useState<'growth' | 'breakdown' | 'composition' | 'yearly'>('growth');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);
  const [displayedYears, setDisplayedYears] = useState(5);
  const [selectedCurrency, setSelectedCurrency] = useState('INR');

  // Calculate mutual fund returns
  const calculateMutualFund = () => {
    const {
      investmentType,
      lumpsumAmount,
      sipAmount,
      sipFrequency,
      expectedReturn,
      expenseRatio,
      investmentPeriod,
      startYear,
      inflationRate
    } = details;

    const r = (expectedReturn - expenseRatio) / 100; // Net return after expenses
    const inflationRateDecimal = inflationRate / 100;
    const yearlyBreakdown: YearBreakdown[] = [];
    
    let totalInvestment = 0;
    let totalValue = 0;
    let totalGains = 0;
    let totalExpense = 0;

    if (investmentType === 'lumpsum') {
      // Lump sum investment calculation
      totalInvestment = lumpsumAmount;
      totalValue = lumpsumAmount * Math.pow(1 + r, investmentPeriod);
      totalGains = totalValue - totalInvestment;
      totalExpense = lumpsumAmount * (expenseRatio / 100) * investmentPeriod;
      
      // Yearly breakdown for lump sum
      for (let year = 1; year <= investmentPeriod; year++) {
        const yearValue = lumpsumAmount * Math.pow(1 + r, year);
        const yearGains = yearValue - lumpsumAmount;
        const yearExpense = lumpsumAmount * (expenseRatio / 100) * year;
        const netValue = yearValue - yearExpense;
        const inflationAdjustedValue = netValue / Math.pow(1 + inflationRateDecimal, year);
        
        yearlyBreakdown.push({
          year: startYear + year - 1,
          investment: year === 1 ? lumpsumAmount : 0,
          cumulativeInvestment: lumpsumAmount,
          gains: yearGains,
          expense: yearExpense,
          netValue,
          inflationAdjustedValue
        });
      }
    } else {
      // SIP investment calculation
      const sipFrequencyMultiplier = sipFrequency === 'monthly' ? 12 : sipFrequency === 'quarterly' ? 4 : 1;
      const periodicAmount = sipAmount * sipFrequencyMultiplier;
      const periodicRate = r / sipFrequencyMultiplier;
      const totalPeriods = investmentPeriod * sipFrequencyMultiplier;
      
      totalInvestment = periodicAmount * investmentPeriod;
      
      // SIP formula: FV = P × (((1 + r)^n - 1) / r) × (1 + r)
      if (periodicRate > 0) {
        totalValue = periodicAmount * (Math.pow(1 + periodicRate, totalPeriods) - 1) / periodicRate * (1 + periodicRate);
      } else {
        totalValue = totalInvestment;
      }
      
      totalGains = totalValue - totalInvestment;
      totalExpense = totalInvestment * (expenseRatio / 100) * investmentPeriod / 2; // Average expense over time
      
      // Yearly breakdown for SIP
      for (let year = 1; year <= investmentPeriod; year++) {
        const yearInvestment = periodicAmount;
        const yearPeriods = sipFrequencyMultiplier;
        const yearValue = periodicAmount * (Math.pow(1 + periodicRate, yearPeriods) - 1) / periodicRate * (1 + periodicRate);
        const yearGains = yearValue - yearInvestment;
        const yearExpense = yearInvestment * (expenseRatio / 100) / 2;
        const netValue = yearValue - yearExpense;
        const inflationAdjustedValue = netValue / Math.pow(1 + inflationRateDecimal, year);
        
        yearlyBreakdown.push({
          year: startYear + year - 1,
          investment: yearInvestment,
          cumulativeInvestment: yearInvestment * year,
          gains: yearGains,
          expense: yearExpense,
          netValue,
          inflationAdjustedValue
        });
      }
    }

    const netGains = totalGains - totalExpense;
    const annualizedReturn = (Math.pow(totalValue / totalInvestment, 1 / investmentPeriod) - 1) * 100;
    const realReturn = annualizedReturn - inflationRate;

    setDetails(prev => ({
      ...prev,
      totalInvestment: Math.round(totalInvestment * 100) / 100,
      totalValue: Math.round(totalValue * 100) / 100,
      totalGains: Math.round(totalGains * 100) / 100,
      expensePaid: Math.round(totalExpense * 100) / 100,
      netGains: Math.round(netGains * 100) / 100,
      annualizedReturn: Math.round(annualizedReturn * 100) / 100,
      realReturn: Math.round(realReturn * 100) / 100,
    }));
    setBreakdown(yearlyBreakdown);
    setIsCalculated(true);
    setDisplayedYears(5);
  };

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'breakdown') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Clear all
  const clearAll = () => {
    setDetails({
      investmentType: 'lumpsum',
      fundType: 'equity',
      lumpsumAmount: 0,
      sipAmount: 0,
      sipFrequency: 'monthly',
      expectedReturn: 0,
      expenseRatio: 0,
      investmentPeriod: 1,
      startYear: new Date().getFullYear(),
      totalInvestment: 0,
      totalValue: 0,
      totalGains: 0,
      expensePaid: 0,
      netGains: 0,
      annualizedReturn: 0,
      inflationRate: 6,
      realReturn: 0,
    });
    setBreakdown([]);
    setIsCalculated(false);
    setDisplayedYears(5);
  };

  // Prepare data for charts
  const breakdownData = [
    { name: 'Total Investment', value: details.totalInvestment },
    { name: 'Total Gains', value: details.totalGains },
    { name: 'Expenses Paid', value: details.expensePaid }
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28'];

  // Prepare growth data for all years
  const growthData = breakdown.map(item => ({
    year: item.year,
    cumulativeInvestment: item.cumulativeInvestment,
    netValue: item.netValue,
    inflationAdjustedValue: item.inflationAdjustedValue
  }));

  // Prepare composition data for all years
  const compositionData = breakdown.map(item => ({
    year: item.year,
    investment: item.investment,
    gains: item.gains
  }));

  // Prepare yearly breakdown data
  const yearlyBreakdown = breakdown.map(item => ({
    year: `Year ${item.year}`,
    investment: Math.round(item.investment),
    gains: Math.round(item.gains),
    expenses: Math.round(item.expense),
    netValue: Math.round(item.netValue)
  }));

  // Custom tooltip for growth chart
  const GrowthTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ dataKey: string; value: number }>; label?: string }) => {
          if (active && payload && payload.length) {
        const cumulativeInvestment = payload.find((item) => item.dataKey === 'cumulativeInvestment')?.value;
        const netValue = payload.find((item) => item.dataKey === 'netValue')?.value;
        const inflationAdjustedValue = payload.find((item) => item.dataKey === 'inflationAdjustedValue')?.value;
      
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Year {label}</p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-blue-500 mr-1"></span>
            Cumulative Investment: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{cumulativeInvestment?.toLocaleString()}</span>
          </p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-green-500 mr-1"></span>
            Net Value: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{netValue?.toLocaleString()}</span>
          </p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-red-500 mr-1"></span>
            Inflation Adjusted: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{inflationAdjustedValue?.toLocaleString()}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  // Custom tooltip for composition chart
  const CompositionTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ dataKey: string; value: number }>; label?: string }) => {
    if (active && payload && payload.length) {
      const investment = payload.find((item) => item.dataKey === 'investment')?.value;
      const gains = payload.find((item) => item.dataKey === 'gains')?.value;
      const total = investment + gains;
      
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Year {label}</p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-blue-500 mr-1"></span>
            Investment: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{investment?.toLocaleString()}</span>
          </p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-green-500 mr-1"></span>
            Gains: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{gains?.toLocaleString()}</span>
          </p>
          <p className="text-sm mt-1">
            Total Value: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{total?.toLocaleString()}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  // Custom tooltip for yearly breakdown
  const YearlyTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ dataKey: string; value: number }>; label?: string }) => {
    if (active && payload && payload.length) {
      const investment = payload.find((item) => item.dataKey === 'investment')?.value;
      const gains = payload.find((item) => item.dataKey === 'gains')?.value;
      const expenses = payload.find((item) => item.dataKey === 'expenses')?.value;
      const netValue = payload.find((item) => item.dataKey === 'netValue')?.value;
      
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-blue-500 mr-1"></span>
            Investment: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{investment?.toLocaleString()}</span>
          </p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-green-500 mr-1"></span>
            Gains: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{gains?.toLocaleString()}</span>
          </p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-red-500 mr-1"></span>
            Expenses: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{expenses?.toLocaleString()}</span>
          </p>
          <p className="text-sm mt-1">
            Net Value: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{netValue?.toLocaleString()}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const getFundTypeInfo = () => {
    switch (details.fundType) {
      case 'equity':
        return { name: 'Equity Funds', description: 'Invest in stocks, higher risk and return potential' };
      case 'debt':
        return { name: 'Debt Funds', description: 'Invest in bonds, lower risk and stable returns' };
      case 'hybrid':
        return { name: 'Hybrid Funds', description: 'Mix of equity and debt, balanced risk-return' };
      case 'index':
        return { name: 'Index Funds', description: 'Track market indices, low expense ratios' };
      case 'sectoral':
        return { name: 'Sectoral Funds', description: 'Focus on specific sectors, higher volatility' };
      default:
        return { name: 'Mutual Fund', description: 'Diversified investment vehicle' };
    }
  };

  const fundTypeInfo = getFundTypeInfo();

  return (
    <div className="space-y-3">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            {/* Investment Type and Fund Type - Side by side on larger screens */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Investment Type - Takes more space on large screens */}
              <div className="w-full lg:w-3/4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Investment Type</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <select
                    value={details.investmentType}
                    onChange={(e) => setDetails({ ...details, investmentType: e.target.value as 'lumpsum' | 'sip' })}
                    className="select select-bordered w-full"
                  >
                    <option value="lumpsum">Lump Sum Investment</option>
                    <option value="sip">Systematic Investment Plan (SIP)</option>
                  </select>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Choose between one-time or regular investments
                    </span>
                  </div>
                </div>
              </div>

              {/* Fund Type - Takes less space on large screens */}
              <div className="w-full lg:w-1/4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Fund Type</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <select
                    value={details.fundType}
                    onChange={(e) => setDetails({ ...details, fundType: e.target.value as 'equity' | 'debt' | 'hybrid' | 'index' | 'sectoral' })}
                    className="select select-bordered w-full"
                  >
                    <option value="equity">Equity Funds</option>
                    <option value="debt">Debt Funds</option>
                    <option value="hybrid">Hybrid Funds</option>
                    <option value="index">Index Funds</option>
                    <option value="sectoral">Sectoral Funds</option>
                  </select>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      {fundTypeInfo.description}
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

            {/* Investment Amount */}
            {details.investmentType === 'lumpsum' ? (
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Lump Sum Amount</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="number"
                  value={details.lumpsumAmount}
                  onChange={(e) => setDetails({ ...details, lumpsumAmount: Number(e.target.value) })}
                  placeholder="Enter lump sum amount"
                  className="input input-bordered w-full"
                  min="1000"
                  step="1000"
                />
                <AmountInWords amount={details.lumpsumAmount} currency={selectedCurrency} />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    One-time investment amount
                  </span>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">SIP Amount</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={details.sipAmount}
                    onChange={(e) => setDetails({ ...details, sipAmount: Number(e.target.value) })}
                    placeholder="Enter SIP amount"
                    className="input input-bordered w-full"
                    min="500"
                    step="500"
                  />
                  <AmountInWords amount={details.sipAmount} currency={selectedCurrency} />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Regular investment amount per period
                    </span>
                  </div>
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">SIP Frequency</span>
                  </label>
                  <select
                    value={details.sipFrequency}
                    onChange={(e) => setDetails({ ...details, sipFrequency: e.target.value as 'monthly' | 'quarterly' | 'yearly' })}
                    className="select select-bordered w-full"
                  >
                    <option value="monthly">Monthly</option>
                    <option value="quarterly">Quarterly</option>
                    <option value="yearly">Yearly</option>
                  </select>
                </div>
              </div>
            )}

            {/* Expected Return and Expense Ratio - Side by side */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Expected Return (% per annum)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={details.expectedReturn}
                    onChange={(e) => setDetails({ ...details, expectedReturn: Number(e.target.value) })}
                    placeholder="Enter expected return"
                    className="input input-bordered w-full"
                    min="1"
                    max="30"
                    step="0.5"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Historical: Equity 10-15%, Debt 6-8%
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Expense Ratio (% per annum)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={details.expenseRatio}
                    onChange={(e) => setDetails({ ...details, expenseRatio: Number(e.target.value) })}
                    placeholder="Enter expense ratio"
                    className="input input-bordered w-full"
                    min="0.1"
                    max="5"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Typical: Equity 1.5-2%, Index 0.1-0.5%
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Investment Period and Start Year - Side by side */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Investment Period (Years)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={details.investmentPeriod}
                    onChange={(e) => setDetails({ ...details, investmentPeriod: Number(e.target.value) })}
                    placeholder="Enter investment period"
                    className="input input-bordered w-full"
                    min="1"
                    max="30"
                    step="1"
                  />
                </div>
              </div>

              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Start Year</span>
                  </label>
                  <input
                    type="number"
                    value={details.startYear}
                    onChange={(e) => setDetails({ ...details, startYear: Number(e.target.value) })}
                    placeholder="Enter start year"
                    className="input input-bordered w-full"
                    min="2000"
                    max="2050"
                    step="1"
                  />
                </div>
              </div>
            </div>

            {/* Action buttons - positioned above Advanced Options */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Mutual Fund Calculator Summary\nInvestment Type: ${details.investmentType === 'lumpsum' ? 'Lump Sum' : 'SIP'}\nFund Type: ${fundTypeInfo.name}\nTotal Investment: ${getCurrencySymbol(selectedCurrency)}${details.totalInvestment.toLocaleString()}\nTotal Value: ${getCurrencySymbol(selectedCurrency)}${details.totalValue.toLocaleString()}\nNet Gains: ${getCurrencySymbol(selectedCurrency)}${details.netGains.toLocaleString()}\nAnnualized Return: ${details.annualizedReturn}%`,
                  'summary'
                )}
                disabled={details.totalValue === 0}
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
                {/* Inflation Rate */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Inflation Rate (% per annum)</span>
                  </label>
                  <input
                    type="number"
                    value={details.inflationRate}
                    onChange={(e) => setDetails({ ...details, inflationRate: Number(e.target.value) })}
                    placeholder="Enter inflation rate"
                    className="input input-bordered w-full"
                    min="0"
                    max="15"
                    step="0.5"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Used to calculate real returns (inflation-adjusted)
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
                onClick={calculateMutualFund}
                className="btn btn-primary w-full btn-lg"
                disabled={
                  (details.investmentType === 'lumpsum' && details.lumpsumAmount <= 0) ||
                  (details.investmentType === 'sip' && details.sipAmount <= 0) ||
                  details.expectedReturn <= 0 ||
                  details.expenseRatio < 0 ||
                  details.investmentPeriod <= 0
                }
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Returns
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter investment details and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Investment Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Investment Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Investment Type:</span>
                    <span className="font-semibold capitalize">{details.investmentType}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Fund Type:</span>
                    <span className="font-semibold">{fundTypeInfo.name}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Expected Return:</span>
                    <span className="font-semibold text-success">{details.expectedReturn}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Expense Ratio:</span>
                    <span className="font-semibold text-warning">{details.expenseRatio}%</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Investment:</span>
                    <span className="font-semibold text-info">{getCurrencySymbol(selectedCurrency)}{details.totalInvestment.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Value:</span>
                    <span className="font-bold text-lg text-primary">{getCurrencySymbol(selectedCurrency)}{details.totalValue.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Gains:</span>
                    <span className="font-semibold text-success">{getCurrencySymbol(selectedCurrency)}{details.totalGains.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Expenses Paid:</span>
                    <span className="font-semibold text-error">{getCurrencySymbol(selectedCurrency)}{details.expensePaid.toLocaleString()}</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Net Gains:</span>
                    <span className="font-semibold text-success">{getCurrencySymbol(selectedCurrency)}{details.netGains.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Annualized Return:</span>
                    <span className="font-semibold text-success">{details.annualizedReturn}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Real Return:</span>
                    <span className="font-semibold text-warning">{details.realReturn}%</span>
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
                      onClick={() => setActiveChart('growth')}
                      className={`btn btn-xs ${activeChart === 'growth' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Growth
                    </button>
                    <button
                      onClick={() => setActiveChart('breakdown')}
                      className={`btn btn-xs ${activeChart === 'breakdown' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Breakdown
                    </button>
                    <button
                      onClick={() => setActiveChart('composition')}
                      className={`btn btn-xs ${activeChart === 'composition' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Composition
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
                        <XAxis dataKey="year" />
                        <YAxis 
                          tickFormatter={(value) => `${getCurrencySymbol(selectedCurrency)}${(value / 100000).toFixed(1)}L`}
                        />
                        <Tooltip content={<GrowthTooltip />} />
                        <Legend />
                        <Line type="monotone" dataKey="cumulativeInvestment" stroke="#0088FE" strokeWidth={2} dot={false} />
                        <Line type="monotone" dataKey="netValue" stroke="#00C49F" strokeWidth={2} dot={false} />
                        <Line type="monotone" dataKey="inflationAdjustedValue" stroke="#FF8042" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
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
                  
                  {activeChart === 'composition' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={compositionData}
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
                          tickFormatter={(value) => `${getCurrencySymbol(selectedCurrency)}${(value / 1000).toFixed(0)}k`}
                        />
                        <Tooltip content={<CompositionTooltip />} />
                        <Area type="monotone" dataKey="investment" stackId="1" stroke="#0088FE" fill="#0088FE" />
                        <Area type="monotone" dataKey="gains" stackId="1" stroke="#00C49F" fill="#00C49F" />
                        <Legend />
                      </AreaChart>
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
                        <Bar dataKey="investment" stackId="a" fill="#0088FE" name="Investment" />
                        <Bar dataKey="gains" stackId="a" fill="#00C49F" name="Gains" />
                        <Bar dataKey="expenses" stackId="a" fill="#FF8042" name="Expenses" />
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
                      onClick={() => copyToClipboard(
                        breakdown.map(item => 
                          `Year ${item.year}: Investment ${getCurrencySymbol(selectedCurrency)}${item.investment.toLocaleString()}, Net Value ${getCurrencySymbol(selectedCurrency)}${item.netValue.toLocaleString()}, Gains ${getCurrencySymbol(selectedCurrency)}${item.gains.toLocaleString()}`
                        ).join('\n'),
                        'breakdown'
                      )}
                      disabled={breakdown.length === 0}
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
            </div>
          )}
        </div>
      </div>

      {/* Year Breakdown Table */}
      {isCalculated && breakdown.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Year-wise Breakdown</h3>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Year</th>
                    <th>Investment</th>
                    <th>Cumulative Investment</th>
                    <th>Gains</th>
                    <th>Expenses</th>
                    <th>Net Value</th>
                    <th>Inflation Adjusted</th>
                  </tr>
                </thead>
                <tbody>
                  {breakdown.slice(0, displayedYears).map((item) => (
                    <tr key={item.year}>
                      <td className="font-mono">{item.year}</td>
                      <td className="font-mono">{getCurrencySymbol(selectedCurrency)}{item.investment.toLocaleString()}</td>
                      <td className="font-mono">{getCurrencySymbol(selectedCurrency)}{item.cumulativeInvestment.toLocaleString()}</td>
                      <td className="font-mono text-success">{getCurrencySymbol(selectedCurrency)}{item.gains.toLocaleString()}</td>
                      <td className="font-mono text-error">{getCurrencySymbol(selectedCurrency)}{item.expense.toLocaleString()}</td>
                      <td className="font-mono font-bold">{getCurrencySymbol(selectedCurrency)}{item.netValue.toLocaleString()}</td>
                      <td className="font-mono text-warning">{getCurrencySymbol(selectedCurrency)}{item.inflationAdjustedValue.toLocaleString()}</td>
                    </tr>
                  ))}
                  {breakdown.length > displayedYears && (
                    <tr>
                      <td colSpan={7} className="text-center text-base-content/60">
                        ... and {breakdown.length - displayedYears} more years
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <div className="mt-4 text-center">
              {breakdown.length > displayedYears ? (
                <button
                  onClick={() => setDisplayedYears(Math.min(displayedYears + 5, breakdown.length))}
                  className="btn btn-outline btn-sm"
                >
                  Show {Math.min(5, breakdown.length - displayedYears)} More Years
                </button>
              ) : (
                <div className="text-sm text-base-content/60">
                  All {breakdown.length} years displayed
                </div>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
} 
