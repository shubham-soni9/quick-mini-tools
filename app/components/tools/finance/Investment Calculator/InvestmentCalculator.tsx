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

interface InvestmentDetails {
  initialInvestment: number;
  monthlyContribution: number;
  annualReturn: number;
  years: number;
  inflationRate: number;
  futureValue: number;
  totalContributions: number;
  totalInterest: number;
  inflationAdjustedValue: number;
  realReturn: number;
}

interface YearlyBreakdown {
  year: number;
  beginningBalance: number;
  contributions: number;
  interest: number;
  endingBalance: number;
  inflationAdjustedBalance: number;
}

export default function InvestmentCalculator() {
  const [investmentDetails, setInvestmentDetails] = useState<InvestmentDetails>({
    initialInvestment: 100000,
    monthlyContribution: 10000,
    annualReturn: 8,
    years: 20,
    inflationRate: 3,
    futureValue: 0,
    totalContributions: 0,
    totalInterest: 0,
    inflationAdjustedValue: 0,
    realReturn: 0
  });

  const [yearlyBreakdown, setYearlyBreakdown] = useState<YearlyBreakdown[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'breakdown'>(null);
  const [activeChart, setActiveChart] = useState<'growth' | 'composition' | 'inflation' | 'yearly'>('growth');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState('INR');

  // Calculate compound interest with monthly contributions
  const calculateInvestment = () => {
    const monthlyRate = investmentDetails.annualReturn / 12 / 100;
    
    let balance = investmentDetails.initialInvestment;
    let totalContributions = investmentDetails.initialInvestment;
    let totalInterest = 0;
    const breakdown: YearlyBreakdown[] = [];
    
    for (let year = 1; year <= investmentDetails.years; year++) {
      const yearStartBalance = balance;
      let yearContributions = 0;
      let yearInterest = 0;
      
      // Calculate monthly compounding for the year
      for (let month = 1; month <= 12; month++) {
        const monthlyInterest = balance * monthlyRate;
        balance += monthlyInterest + investmentDetails.monthlyContribution;
        yearContributions += investmentDetails.monthlyContribution;
        yearInterest += monthlyInterest;
      }
      
      totalContributions += yearContributions;
      totalInterest += yearInterest;
      
      // Calculate inflation-adjusted value
      const inflationAdjustedBalance = balance / Math.pow(1 + investmentDetails.inflationRate / 100, year);
      
      breakdown.push({
        year,
        beginningBalance: Math.round(yearStartBalance),
        contributions: Math.round(yearContributions),
        interest: Math.round(yearInterest),
        endingBalance: Math.round(balance),
        inflationAdjustedBalance: Math.round(inflationAdjustedBalance)
      });
    }
    
    const inflationAdjustedValue = balance / Math.pow(1 + investmentDetails.inflationRate / 100, investmentDetails.years);
    const realReturn = ((inflationAdjustedValue / totalContributions) - 1) * 100;
    
    setInvestmentDetails(prev => ({
      ...prev,
      futureValue: Math.round(balance),
      totalContributions: Math.round(totalContributions),
      totalInterest: Math.round(totalInterest),
      inflationAdjustedValue: Math.round(inflationAdjustedValue),
      realReturn: Math.round(realReturn * 100) / 100
    }));
    
    setYearlyBreakdown(breakdown);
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
    setInvestmentDetails({
      initialInvestment: 0,
      monthlyContribution: 0,
      annualReturn: 0,
      years: 1,
      inflationRate: 0,
      futureValue: 0,
      totalContributions: 0,
      totalInterest: 0,
      inflationAdjustedValue: 0,
      realReturn: 0
    });
    setYearlyBreakdown([]);
    setIsCalculated(false);
  };

  // Prepare data for charts
  const growthData = yearlyBreakdown.map(row => ({
    year: row.year,
    balance: row.endingBalance,
    inflationAdjusted: row.inflationAdjustedBalance
  }));

  const compositionData = [
    { name: 'Initial Investment', value: investmentDetails.initialInvestment },
    { name: 'Total Contributions', value: investmentDetails.totalContributions - investmentDetails.initialInvestment },
    { name: 'Total Interest', value: investmentDetails.totalInterest }
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28'];

  const inflationComparisonData = yearlyBreakdown.map(row => ({
    year: row.year,
    nominal: row.endingBalance,
    inflationAdjusted: row.inflationAdjustedBalance
  }));

  const yearlyContributionData = yearlyBreakdown.map(row => ({
    year: row.year,
    contributions: row.contributions,
    interest: row.interest
  }));

  // Custom tooltips
  const GrowthTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ dataKey: string; value: number }>; label?: string }) => {
    if (active && payload && payload.length) {
      const nominal = payload.find((item) => item.dataKey === 'balance')?.value;
      const inflationAdjusted = payload.find((item) => item.dataKey === 'inflationAdjusted')?.value;
      
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Year {label}</p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-blue-500 mr-1"></span>
            Nominal Value: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{nominal?.toLocaleString()}</span>
          </p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-orange-500 mr-1"></span>
            Inflation Adjusted: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{inflationAdjusted?.toLocaleString()}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const YearlyTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ dataKey: string; value: number }>; label?: string }) => {
    if (active && payload && payload.length) {
      const contributions = payload.find((item) => item.dataKey === 'contributions')?.value;
      const interest = payload.find((item) => item.dataKey === 'interest')?.value;
      
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Year {label}</p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-blue-500 mr-1"></span>
            Contributions: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{contributions?.toLocaleString()}</span>
          </p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-orange-500 mr-1"></span>
            Interest Earned: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{interest?.toLocaleString()}</span>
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
            {/* Initial Investment and Monthly Contribution */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Initial Investment</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={investmentDetails.initialInvestment}
                    onChange={(e) => setInvestmentDetails({ ...investmentDetails, initialInvestment: Number(e.target.value) })}
                    placeholder="Enter initial amount"
                    className="input input-bordered w-full"
                    min="0"
                    step="1000"
                  />
                  <AmountInWords amount={investmentDetails.initialInvestment} currency={selectedCurrency} />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Starting amount to invest
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Monthly Contribution</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={investmentDetails.monthlyContribution}
                    onChange={(e) => setInvestmentDetails({ ...investmentDetails, monthlyContribution: Number(e.target.value) })}
                    placeholder="Enter monthly amount"
                    className="input input-bordered w-full"
                    min="0"
                    step="100"
                  />
                  <AmountInWords amount={investmentDetails.monthlyContribution} currency={selectedCurrency} />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Amount to invest monthly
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

            {/* Annual Return and Years */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Annual Return Rate (%)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={investmentDetails.annualReturn}
                    onChange={(e) => setInvestmentDetails({ ...investmentDetails, annualReturn: Number(e.target.value) })}
                    placeholder="Enter annual return"
                    className="input input-bordered w-full"
                    min="0"
                    max="50"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Expected annual return on investment
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Investment Period (Years)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={investmentDetails.years}
                    onChange={(e) => setInvestmentDetails({ ...investmentDetails, years: Number(e.target.value) })}
                    placeholder="Enter years"
                    className="input input-bordered w-full"
                    min="1"
                    max="50"
                    step="1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Number of years to invest
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Initial Investment: ${getCurrencySymbol(selectedCurrency)}${investmentDetails.initialInvestment.toLocaleString()}\nMonthly Contribution: ${getCurrencySymbol(selectedCurrency)}${investmentDetails.monthlyContribution.toLocaleString()}\nFuture Value: ${getCurrencySymbol(selectedCurrency)}${investmentDetails.futureValue.toLocaleString()}\nTotal Interest: ${getCurrencySymbol(selectedCurrency)}${investmentDetails.totalInterest.toLocaleString()}`,
                  'summary'
                )}
                disabled={investmentDetails.futureValue === 0}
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
                    <span className="label-text font-medium text-base-content">Inflation Rate (%)</span>
                  </label>
                  <input
                    type="number"
                    value={investmentDetails.inflationRate}
                    onChange={(e) => setInvestmentDetails({ ...investmentDetails, inflationRate: Number(e.target.value) })}
                    placeholder="Enter inflation rate"
                    className="input input-bordered w-full"
                    min="0"
                    max="20"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Expected annual inflation rate for real value calculation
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
                onClick={calculateInvestment}
                className="btn btn-primary w-full btn-lg"
                disabled={investmentDetails.initialInvestment < 0 || investmentDetails.monthlyContribution < 0 || investmentDetails.annualReturn < 0 || investmentDetails.years <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Investment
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
                    <span className="text-base-content/70">Future Value:</span>
                    <span className="font-bold text-lg text-primary">{getCurrencySymbol(selectedCurrency)}{investmentDetails.futureValue.toLocaleString()}</span>
                  </div>
                  <AmountInWords amount={investmentDetails.futureValue} currency={selectedCurrency} />
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Contributions:</span>
                    <span className="font-semibold">{getCurrencySymbol(selectedCurrency)}{investmentDetails.totalContributions.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Interest Earned:</span>
                    <span className="font-semibold text-success">{getCurrencySymbol(selectedCurrency)}{investmentDetails.totalInterest.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Inflation Adjusted Value:</span>
                    <span className="font-semibold">{getCurrencySymbol(selectedCurrency)}{investmentDetails.inflationAdjustedValue.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Real Return Rate:</span>
                    <span className="font-semibold text-warning">{investmentDetails.realReturn}%</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Investment Period:</span>
                    <span className="font-semibold">
                      {investmentDetails.years} year{investmentDetails.years > 1 ? 's' : ''}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Monthly Contribution:</span>
                    <span className="font-semibold">
                      {getCurrencySymbol(selectedCurrency)}{investmentDetails.monthlyContribution.toLocaleString()}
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
                      onClick={() => setActiveChart('inflation')}
                      className={`btn btn-xs ${activeChart === 'inflation' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Inflation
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
                        <Line type="monotone" dataKey="balance" stroke="#0088FE" strokeWidth={2} name="Nominal Value" />
                        <Line type="monotone" dataKey="inflationAdjusted" stroke="#FF8042" strokeWidth={2} name="Inflation Adjusted" />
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
                  
                  {activeChart === 'inflation' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={inflationComparisonData}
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
                        <Tooltip 
                          formatter={(value) => [`${getCurrencySymbol(selectedCurrency)}${Number(value).toLocaleString()}`, '']}
                        />
                        <Area type="monotone" dataKey="nominal" stackId="1" stroke="#0088FE" fill="#0088FE" name="Nominal Value" />
                        <Area type="monotone" dataKey="inflationAdjusted" stackId="1" stroke="#FF8042" fill="#FF8042" name="Inflation Adjusted" />
                        <Legend />
                      </AreaChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'yearly' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={yearlyContributionData}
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
                        <Tooltip content={<YearlyTooltip />} />
                        <Legend />
                        <Bar dataKey="contributions" stackId="a" fill="#0088FE" name="Contributions" />
                        <Bar dataKey="interest" stackId="a" fill="#FF8042" name="Interest" />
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
                        yearlyBreakdown.map(row => 
                          `Year ${row.year}: Balance ${getCurrencySymbol(selectedCurrency)}${row.endingBalance.toLocaleString()}, Contributions ${getCurrencySymbol(selectedCurrency)}${row.contributions.toLocaleString()}, Interest ${getCurrencySymbol(selectedCurrency)}${row.interest.toLocaleString()}`
                        ).join('\n'),
                        'breakdown'
                      )}
                      disabled={yearlyBreakdown.length === 0}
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

      {/* Yearly Breakdown Table */}
      {isCalculated && yearlyBreakdown.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Yearly Investment Breakdown</h3>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Year</th>
                    <th>Beginning Balance</th>
                    <th>Contributions</th>
                    <th>Interest Earned</th>
                    <th>Ending Balance</th>
                    <th>Inflation Adjusted</th>
                  </tr>
                </thead>
                <tbody>
                  {yearlyBreakdown.map((row) => (
                    <tr key={row.year}>
                      <td className="font-mono">{row.year}</td>
                      <td className="font-mono">{getCurrencySymbol(selectedCurrency)}{row.beginningBalance.toLocaleString()}</td>
                      <td className="font-mono">{getCurrencySymbol(selectedCurrency)}{row.contributions.toLocaleString()}</td>
                      <td className="font-mono text-success">{getCurrencySymbol(selectedCurrency)}{row.interest.toLocaleString()}</td>
                      <td className="font-mono">{getCurrencySymbol(selectedCurrency)}{row.endingBalance.toLocaleString()}</td>
                      <td className="font-mono text-warning">{getCurrencySymbol(selectedCurrency)}{row.inflationAdjustedBalance.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
