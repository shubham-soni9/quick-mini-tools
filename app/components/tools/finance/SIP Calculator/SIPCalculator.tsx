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

interface SIPDetails {
  monthlyInvestment: number;
  expectedReturn: number;
  timePeriod: number;
  timePeriodType: 'years' | 'months';
  totalInvestment: number;
  totalReturns: number;
  maturityValue: number;
  stepUpAmount: number;
  stepUpPercentage: number;
  inflationRate: number;
  realReturn: number;
}

interface SIPRow {
  month: number;
  investment: number;
  returns: number;
  totalValue: number;
  cumulativeInvestment: number;
}

export default function SIPCalculator() {
  const [sipDetails, setSipDetails] = useState<SIPDetails>({
    monthlyInvestment: 10000,
    expectedReturn: 12,
    timePeriod: 10,
    timePeriodType: 'years',
    totalInvestment: 0,
    totalReturns: 0,
    maturityValue: 0,
    stepUpAmount: 0,
    stepUpPercentage: 0,
    inflationRate: 6,
    realReturn: 0
  });

  const [sipSchedule, setSipSchedule] = useState<SIPRow[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'schedule'>(null);
  const [activeChart, setActiveChart] = useState<'breakdown' | 'growth' | 'investment' | 'yearly'>('breakdown');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [showDownloadOptions, setShowDownloadOptions] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);
  const [displayedMonths, setDisplayedMonths] = useState(12);
  const [selectedCurrency, setSelectedCurrency] = useState('INR');

  // Calculate SIP using compound interest formula
  const calculateSIPSchedule = (monthlyInvestment: number, rate: number, months: number, stepUpAmount: number = 0): SIPRow[] => {
    const monthlyRate = rate / 12 / 100;
    const schedule: SIPRow[] = [];
    
    let totalValue = 0;
    let cumulativeInvestment = 0;
    
    for (let month = 1; month <= months; month++) {
      // Calculate step-up investment for this month
      const stepUpInvestment = stepUpAmount > 0 ? (stepUpAmount * (month - 1)) : 0;
      const currentMonthInvestment = monthlyInvestment + stepUpInvestment;
      
      cumulativeInvestment += currentMonthInvestment;
      
      // Calculate returns using compound interest formula
      if (month === 1) {
        totalValue = currentMonthInvestment;
      } else {
        totalValue = (totalValue + currentMonthInvestment) * (1 + monthlyRate);
      }
      
      const returns = totalValue - cumulativeInvestment;
      
      schedule.push({
        month,
        investment: Math.round(currentMonthInvestment * 100) / 100,
        returns: Math.round(returns * 100) / 100,
        totalValue: Math.round(totalValue * 100) / 100,
        cumulativeInvestment: Math.round(cumulativeInvestment * 100) / 100
      });
    }
    
    return schedule;
  };

  // Calculate real return (inflation-adjusted)
  const calculateRealReturn = (nominalReturn: number, inflationRate: number): number => {
    const realReturn = ((1 + nominalReturn / 100) / (1 + inflationRate / 100) - 1) * 100;
    return Math.round(realReturn * 100) / 100;
  };

  // Process SIP calculation
  const calculateSIP = () => {
    const months = sipDetails.timePeriodType === 'years' ? sipDetails.timePeriod * 12 : sipDetails.timePeriod;
    const schedule = calculateSIPSchedule(sipDetails.monthlyInvestment, sipDetails.expectedReturn, months, sipDetails.stepUpAmount);
    
    const lastRow = schedule[schedule.length - 1];
    const totalInvestment = lastRow.cumulativeInvestment;
    const totalReturns = lastRow.returns;
    const maturityValue = lastRow.totalValue;
    const realReturn = calculateRealReturn(sipDetails.expectedReturn, sipDetails.inflationRate);
    
    setSipDetails(prev => ({
      ...prev,
      totalInvestment,
      totalReturns,
      maturityValue,
      realReturn
    }));
    
    setSipSchedule(schedule);
    setIsCalculated(true);
    setDisplayedMonths(12); // Reset to show first 12 months
  };

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'schedule') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Download as CSV
  const downloadCSV = () => {
    const headers = 'Month,Monthly Investment (₹),Returns (₹),Total Value (₹),Cumulative Investment (₹)\n';
    const csvContent = headers + sipSchedule.map(row => 
      `${row.month},${row.investment},${row.returns},${row.totalValue},${row.cumulativeInvestment}`
    ).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sip-schedule-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Download as Excel (XLSX)
  const downloadExcel = () => {
    const excelContent = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
        <head>
          <meta charset="UTF-8">
          <title>SIP Investment Schedule</title>
          <style>
            table { border-collapse: collapse; width: 100%; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background-color: #f2f2f2; font-weight: bold; }
            .summary { margin-bottom: 20px; }
          </style>
        </head>
        <body>
          <div class="summary">
            <h2>SIP Investment Summary</h2>
            <table>
              <tr><td>Monthly Investment:</td><td>₹${sipDetails.monthlyInvestment.toLocaleString()}</td></tr>
              <tr><td>Expected Return:</td><td>${sipDetails.expectedReturn}%</td></tr>
              <tr><td>Time Period:</td><td>${sipDetails.timePeriod} ${sipDetails.timePeriodType}</td></tr>
              <tr><td>Total Investment:</td><td>₹${sipDetails.totalInvestment.toLocaleString()}</td></tr>
              <tr><td>Total Returns:</td><td>₹${sipDetails.totalReturns.toLocaleString()}</td></tr>
              <tr><td>Maturity Value:</td><td>₹${sipDetails.maturityValue.toLocaleString()}</td></tr>
            </table>
          </div>
          <h2>SIP Schedule</h2>
          <table>
            <thead>
              <tr>
                <th>Month</th>
                <th>Monthly Investment (₹)</th>
                <th>Returns (₹)</th>
                <th>Total Value (₹)</th>
                <th>Cumulative Investment (₹)</th>
              </tr>
            </thead>
            <tbody>
              ${sipSchedule.map(row => `
                <tr>
                  <td>${row.month}</td>
                  <td>${row.investment.toLocaleString()}</td>
                  <td>${row.returns.toLocaleString()}</td>
                  <td>${row.totalValue.toLocaleString()}</td>
                  <td>${row.cumulativeInvestment.toLocaleString()}</td>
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
    a.download = `sip-schedule-${new Date().toISOString().split('T')[0]}.xls`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Clear all
  const clearAll = () => {
    setSipDetails({
      monthlyInvestment: 0,
      expectedReturn: 0,
      timePeriod: 1,
      timePeriodType: 'years',
      totalInvestment: 0,
      totalReturns: 0,
      maturityValue: 0,
      stepUpAmount: 0,
      stepUpPercentage: 0,
      inflationRate: 6,
      realReturn: 0
    });
    setSipSchedule([]);
    setIsCalculated(false);
    setDisplayedMonths(12);
  };

  // Prepare data for charts
  const breakdownData = [
    { name: 'Total Investment', value: sipDetails.totalInvestment },
    { name: 'Total Returns', value: sipDetails.totalReturns }
  ];

  const COLORS = ['#0088FE', '#00C49F'];

  // Prepare growth data for all months
  const growthData = sipSchedule.map(row => ({
    month: row.month,
    investment: row.cumulativeInvestment,
    returns: row.returns,
    totalValue: row.totalValue
  }));

  // Prepare investment vs returns data
  const investmentVsReturnsData = sipSchedule.map(row => ({
    month: row.month,
    investment: row.cumulativeInvestment,
    returns: row.returns
  }));

  // Prepare yearly breakdown data
  const yearlyBreakdown = [];
  if (sipSchedule.length > 0) {
    const totalYears = Math.ceil(sipSchedule.length / 12);
    for (let year = 1; year <= totalYears; year++) {
      const startMonth = (year - 1) * 12;
      const endMonth = Math.min(year * 12, sipSchedule.length);
      
      let totalInvestment = 0;
      let totalReturns = 0;
      
      for (let i = startMonth; i < endMonth; i++) {
        totalInvestment += sipSchedule[i].investment;
        totalReturns += sipSchedule[i].returns;
      }
      
      yearlyBreakdown.push({
        year: `Year ${year}`,
        investment: Math.round(totalInvestment),
        returns: Math.round(totalReturns),
        total: Math.round(totalInvestment + totalReturns)
      });
    }
  }

  // Custom tooltips
  const GrowthTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const investment = payload.find((item: any) => item.dataKey === 'investment')?.value;
      const returns = payload.find((item: any) => item.dataKey === 'returns')?.value;
      const totalValue = payload.find((item: any) => item.dataKey === 'totalValue')?.value;
      
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Month {label}</p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-blue-500 mr-1"></span>
            Investment: <span className="font-medium">₹{investment?.toLocaleString()}</span>
          </p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-green-500 mr-1"></span>
            Returns: <span className="font-medium">₹{returns?.toLocaleString()}</span>
          </p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-purple-500 mr-1"></span>
            Total Value: <span className="font-medium">₹{totalValue?.toLocaleString()}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const InvestmentTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const investment = payload.find((item: any) => item.dataKey === 'investment')?.value;
      const returns = payload.find((item: any) => item.dataKey === 'returns')?.value;
      
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Month {label}</p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-blue-500 mr-1"></span>
            Investment: <span className="font-medium">₹{investment?.toLocaleString()}</span>
          </p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-green-500 mr-1"></span>
            Returns: <span className="font-medium">₹{returns?.toLocaleString()}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const YearlyTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const investment = payload.find((item: any) => item.dataKey === 'investment')?.value;
      const returns = payload.find((item: any) => item.dataKey === 'returns')?.value;
      const total = investment + returns;
      
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-blue-500 mr-1"></span>
            Investment: <span className="font-medium">₹{investment?.toLocaleString()}</span>
          </p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-green-500 mr-1"></span>
            Returns: <span className="font-medium">₹{returns?.toLocaleString()}</span>
          </p>
          <p className="text-sm mt-1">
            Total: <span className="font-medium">₹{total?.toLocaleString()}</span>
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
            {/* Monthly Investment and Expected Return - Side by side on larger screens */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Monthly Investment - Takes more space on large screens */}
              <div className="w-full lg:w-3/4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Monthly Investment</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={sipDetails.monthlyInvestment}
                    onChange={(e) => setSipDetails({ ...sipDetails, monthlyInvestment: Number(e.target.value) })}
                    placeholder="Enter monthly investment amount"
                    className="input input-bordered w-full"
                    min="0"
                    step="1000"
                  />
                  <AmountInWords amount={sipDetails.monthlyInvestment} currency={selectedCurrency} />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Amount you plan to invest every month
                    </span>
                  </div>
                </div>
              </div>

              {/* Expected Return - Takes less space on large screens */}
              <div className="w-full lg:w-1/4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Expected Return (% per annum)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={sipDetails.expectedReturn}
                    onChange={(e) => setSipDetails({ ...sipDetails, expectedReturn: Number(e.target.value) })}
                    placeholder="Enter expected return"
                    className="input input-bordered w-full"
                    min="0"
                    max="50"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Annual expected return rate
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

            {/* Time Period */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Investment Time Period</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={sipDetails.timePeriod}
                  onChange={(e) => setSipDetails({ ...sipDetails, timePeriod: Number(e.target.value) })}
                  placeholder="Enter time period"
                  className="input input-bordered flex-1"
                  min="1"
                  max={sipDetails.timePeriodType === 'years' ? '50' : '600'}
                />
                <select
                  value={sipDetails.timePeriodType}
                  onChange={(e) => setSipDetails({ ...sipDetails, timePeriodType: e.target.value as 'years' | 'months' })}
                  className="select select-bordered"
                >
                  <option value="years">Years</option>
                  <option value="months">Months</option>
                </select>
              </div>
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Duration for which you plan to invest
                </span>
              </div>
            </div>

            {/* Action buttons - positioned above Advanced Options */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Monthly Investment: ₹${sipDetails.monthlyInvestment.toLocaleString()}\nTotal Investment: ₹${sipDetails.totalInvestment.toLocaleString()}\nTotal Returns: ₹${sipDetails.totalReturns.toLocaleString()}\nMaturity Value: ₹${sipDetails.maturityValue.toLocaleString()}`,
                  'summary'
                )}
                disabled={sipDetails.maturityValue === 0}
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
                {/* Step-up SIP */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Step-up SIP Amount</span>
                  </label>
                  <input
                    type="number"
                    value={sipDetails.stepUpAmount}
                    onChange={(e) => setSipDetails({ ...sipDetails, stepUpAmount: Number(e.target.value) })}
                    placeholder="Enter step-up amount"
                    className="input input-bordered w-full"
                    min="0"
                    step="1000"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Additional amount to increase monthly investment each year
                    </span>
                  </div>
                </div>

                {/* Inflation Rate */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Inflation Rate (% per annum)</span>
                  </label>
                  <input
                    type="number"
                    value={sipDetails.inflationRate}
                    onChange={(e) => setSipDetails({ ...sipDetails, inflationRate: Number(e.target.value) })}
                    placeholder="Enter inflation rate"
                    className="input input-bordered w-full"
                    min="0"
                    max="20"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Expected inflation rate for real return calculation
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
                onClick={calculateSIP}
                className="btn btn-primary w-full btn-lg"
                disabled={sipDetails.monthlyInvestment <= 0 || sipDetails.expectedReturn <= 0 || sipDetails.timePeriod <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate SIP
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter investment details and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* SIP Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">SIP Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Investment:</span>
                    <span className="font-bold text-lg text-primary">{getCurrencySymbol(selectedCurrency)}{sipDetails.totalInvestment.toLocaleString()}</span>
                  </div>
                  <AmountInWords amount={sipDetails.totalInvestment} currency={selectedCurrency} />
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Returns:</span>
                    <span className="font-semibold text-success">{getCurrencySymbol(selectedCurrency)}{sipDetails.totalReturns.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Maturity Value:</span>
                    <span className="font-semibold text-info">{getCurrencySymbol(selectedCurrency)}{sipDetails.maturityValue.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Return Rate:</span>
                    <span className="font-semibold text-warning">{sipDetails.expectedReturn}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Real Return:</span>
                    <span className="font-semibold text-warning">{sipDetails.realReturn}%</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Time Period:</span>
                    <span className="font-semibold">
                      {sipDetails.timePeriod} {sipDetails.timePeriodType}
                      {sipDetails.timePeriodType === 'years' && sipDetails.timePeriod > 1 ? 's' : ''}
                      {sipDetails.timePeriodType === 'months' && sipDetails.timePeriod > 1 ? 's' : ''}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Months:</span>
                    <span className="font-semibold">
                      {sipDetails.timePeriodType === 'years' ? sipDetails.timePeriod * 12 : sipDetails.timePeriod} months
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
                      onClick={() => setActiveChart('growth')}
                      className={`btn btn-xs ${activeChart === 'growth' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Growth
                    </button>
                    <button
                      onClick={() => setActiveChart('investment')}
                      className={`btn btn-xs ${activeChart === 'investment' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Investment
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
                          formatter={(value) => [`₹${Number(value).toLocaleString()}`, '']}
                        />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'growth' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={growthData}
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
                        <Tooltip content={<GrowthTooltip />} />
                        <Area type="monotone" dataKey="investment" stackId="1" stroke="#0088FE" fill="#0088FE" />
                        <Area type="monotone" dataKey="returns" stackId="1" stroke="#00C49F" fill="#00C49F" />
                        <Area type="monotone" dataKey="totalValue" stroke="#8884d8" fill="transparent" strokeWidth={2} />
                        <Legend />
                      </AreaChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'investment' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={investmentVsReturnsData}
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
                        <Tooltip content={<InvestmentTooltip />} />
                        <Bar dataKey="investment" fill="#0088FE" name="Investment" />
                        <Bar dataKey="returns" fill="#00C49F" name="Returns" />
                        <Legend />
                      </BarChart>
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
                          tickFormatter={(value) => `₹${(value / 100000).toFixed(1)}L`}
                        />
                        <Tooltip content={<YearlyTooltip />} />
                        <Legend />
                        <Bar dataKey="investment" stackId="a" fill="#0088FE" name="Investment" />
                        <Bar dataKey="returns" stackId="a" fill="#00C49F" name="Returns" />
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
                      disabled={sipSchedule.length === 0}
                      className="btn btn-outline btn-sm"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      Download Schedule
                    </button>
                    <button
                      onClick={() => copyToClipboard(
                        sipSchedule.map(row => 
                          `Month ${row.month}: Investment ₹${row.investment}, Returns ₹${row.returns}, Total Value ₹${row.totalValue}`
                        ).join('\n'),
                        'schedule'
                      )}
                      disabled={sipSchedule.length === 0}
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

      {/* SIP Schedule */}
      {isCalculated && sipSchedule.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">SIP Investment Schedule</h3>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Month</th>
                    <th>Monthly Investment (₹)</th>
                    <th>Returns (₹)</th>
                    <th>Total Value (₹)</th>
                    <th>Cumulative Investment (₹)</th>
                  </tr>
                </thead>
                <tbody>
                  {sipSchedule.slice(0, displayedMonths).map((row) => (
                    <tr key={row.month}>
                      <td className="font-mono">{row.month}</td>
                      <td className="font-mono">{row.investment.toLocaleString()}</td>
                      <td className="font-mono text-success">{row.returns.toLocaleString()}</td>
                      <td className="font-mono text-info">{row.totalValue.toLocaleString()}</td>
                      <td className="font-mono">{row.cumulativeInvestment.toLocaleString()}</td>
                    </tr>
                  ))}
                  {sipSchedule.length > displayedMonths && (
                    <tr>
                      <td colSpan={5} className="text-center text-base-content/60">
                        ... and {sipSchedule.length - displayedMonths} more months
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <div className="mt-4 text-center">
              {sipSchedule.length > displayedMonths ? (
                <button
                  onClick={() => setDisplayedMonths(Math.min(displayedMonths + 20, sipSchedule.length))}
                  className="btn btn-outline btn-sm"
                >
                  Show {Math.min(20, sipSchedule.length - displayedMonths)} More Months
                </button>
              ) : (
                <div className="text-sm text-base-content/60">
                  All {sipSchedule.length} months displayed
                </div>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
