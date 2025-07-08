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

interface PPFDetails {
  monthlyContribution: number;
  annualContribution: number;
  tenure: number;
  interestRate: number;
  maturityAmount: number;
  totalContribution: number;
  totalInterest: number;
  effectiveRate: number;
}

interface YearlyBreakdown {
  year: number;
  openingBalance: number;
  contribution: number;
  interest: number;
  closingBalance: number;
}

export default function PPFCalculator() {
  const [ppfDetails, setPpfDetails] = useState<PPFDetails>({
    monthlyContribution: 12500,
    annualContribution: 150000,
    tenure: 15,
    interestRate: 7.1,
    maturityAmount: 0,
    totalContribution: 0,
    totalInterest: 0,
    effectiveRate: 0
  });

  const [yearlyBreakdown, setYearlyBreakdown] = useState<YearlyBreakdown[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'breakdown'>(null);
  const [activeChart, setActiveChart] = useState<'growth' | 'contribution' | 'interest' | 'yearly'>('growth');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState('INR');

  // Calculate PPF maturity amount
  const calculatePPF = (monthlyContribution: number, tenure: number, rate: number): PPFDetails => {
    const annualContribution = monthlyContribution * 12;
    const monthlyRate = rate / 12 / 100;
    const totalMonths = tenure * 12;
    
    let balance = 0;
    const yearlyData: YearlyBreakdown[] = [];
    
    for (let year = 1; year <= tenure; year++) {
      const openingBalance = balance;
      let yearContribution = 0;
      let yearInterest = 0;
      
      for (let month = 1; month <= 12; month++) {
        balance += monthlyContribution;
        yearContribution += monthlyContribution;
        const monthlyInterest = balance * monthlyRate;
        balance += monthlyInterest;
        yearInterest += monthlyInterest;
      }
      
      yearlyData.push({
        year,
        openingBalance: Math.round(openingBalance),
        contribution: yearContribution,
        interest: Math.round(yearInterest),
        closingBalance: Math.round(balance)
      });
    }
    
    const totalContribution = annualContribution * tenure;
    const totalInterest = balance - totalContribution;
    const effectiveRate = ((balance / totalContribution) ** (1 / tenure) - 1) * 100;
    
    return {
      monthlyContribution,
      annualContribution,
      tenure,
      interestRate: rate,
      maturityAmount: Math.round(balance),
      totalContribution,
      totalInterest: Math.round(totalInterest),
      effectiveRate: Math.round(effectiveRate * 100) / 100
    };
  };

  // Process PPF calculation
  const calculatePPFInvestment = () => {
    const annualContribution = ppfDetails.monthlyContribution * 12;
    const monthlyRate = ppfDetails.interestRate / 12 / 100;
    const totalMonths = ppfDetails.tenure * 12;
    let balance = 0;
    const yearlyData: YearlyBreakdown[] = [];
    for (let year = 1; year <= ppfDetails.tenure; year++) {
      const openingBalance = balance;
      let yearContribution = 0;
      let yearInterest = 0;
      for (let month = 1; month <= 12; month++) {
        balance += ppfDetails.monthlyContribution;
        yearContribution += ppfDetails.monthlyContribution;
        const monthlyInterest = balance * monthlyRate;
        balance += monthlyInterest;
        yearInterest += monthlyInterest;
      }
      yearlyData.push({
        year,
        openingBalance: Math.round(openingBalance),
        contribution: yearContribution,
        interest: Math.round(yearInterest),
        closingBalance: Math.round(balance)
      });
    }
    const totalContribution = annualContribution * ppfDetails.tenure;
    const totalInterest = balance - totalContribution;
    const effectiveRate = ((balance / totalContribution) ** (1 / ppfDetails.tenure) - 1) * 100;
    setPpfDetails({
      monthlyContribution: ppfDetails.monthlyContribution,
      annualContribution,
      tenure: ppfDetails.tenure,
      interestRate: ppfDetails.interestRate,
      maturityAmount: Math.round(balance),
      totalContribution,
      totalInterest: Math.round(totalInterest),
      effectiveRate: Math.round(effectiveRate * 100) / 100
    });
    setYearlyBreakdown(yearlyData);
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
    setPpfDetails({
      monthlyContribution: 0,
      annualContribution: 0,
      tenure: 15,
      interestRate: 7.1,
      maturityAmount: 0,
      totalContribution: 0,
      totalInterest: 0,
      effectiveRate: 0
    });
    setYearlyBreakdown([]);
    setIsCalculated(false);
  };

  // Prepare data for charts
  const growthData = yearlyBreakdown.map(row => ({
    year: `Year ${row.year}`,
    balance: row.closingBalance,
    contribution: row.contribution,
    interest: row.interest
  }));

  const contributionData = yearlyBreakdown.map(row => ({
    year: `Year ${row.year}`,
    contribution: row.contribution,
    interest: row.interest
  }));

  const interestData = yearlyBreakdown.map(row => ({
    year: `Year ${row.year}`,
    interest: row.interest,
    contribution: row.contribution
  }));

  const yearlyData = yearlyBreakdown.map(row => ({
    year: `Year ${row.year}`,
    opening: row.openingBalance,
    contribution: row.contribution,
    interest: row.interest,
    closing: row.closingBalance
  }));

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  // Custom tooltips
  const GrowthTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const balance = payload.find((item: any) => item.dataKey === 'balance')?.value;
      const contribution = payload.find((item: any) => item.dataKey === 'contribution')?.value;
      const interest = payload.find((item: any) => item.dataKey === 'interest')?.value;
      
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-blue-500 mr-1"></span>
            Balance: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{balance?.toLocaleString()}</span>
          </p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-green-500 mr-1"></span>
            Contribution: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{contribution?.toLocaleString()}</span>
          </p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-yellow-500 mr-1"></span>
            Interest: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{interest?.toLocaleString()}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const YearlyTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const opening = payload.find((item: any) => item.dataKey === 'opening')?.value;
      const contribution = payload.find((item: any) => item.dataKey === 'contribution')?.value;
      const interest = payload.find((item: any) => item.dataKey === 'interest')?.value;
      const closing = payload.find((item: any) => item.dataKey === 'closing')?.value;
      
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">
            Opening: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{opening?.toLocaleString()}</span>
          </p>
          <p className="text-sm">
            Contribution: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{contribution?.toLocaleString()}</span>
          </p>
          <p className="text-sm">
            Interest: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{interest?.toLocaleString()}</span>
          </p>
          <p className="text-sm">
            Closing: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{closing?.toLocaleString()}</span>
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
            {/* Monthly Contribution and Interest Rate */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Monthly Contribution */}
              <div className="w-full lg:w-3/4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Monthly Contribution</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={ppfDetails.monthlyContribution}
                    onChange={(e) => setPpfDetails({ 
                      ...ppfDetails, 
                      monthlyContribution: Number(e.target.value),
                      annualContribution: Number(e.target.value) * 12
                    })}
                    placeholder="Enter monthly contribution"
                    className="input input-bordered w-full"
                    min="500"
                    max="12500"
                    step="100"
                  />
                  <AmountInWords amount={ppfDetails.monthlyContribution} currency={selectedCurrency} />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Monthly contribution (₹500 - ₹12,500)
                    </span>
                  </div>
                </div>
              </div>

              {/* Interest Rate */}
              <div className="w-full lg:w-1/4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Interest Rate (% per annum)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={ppfDetails.interestRate}
                    onChange={(e) => setPpfDetails({ ...ppfDetails, interestRate: Number(e.target.value) })}
                    placeholder="Enter interest rate"
                    className="input input-bordered w-full"
                    min="0"
                    max="20"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Current PPF interest rate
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

            {/* Tenure */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Investment Tenure (Years)</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={ppfDetails.tenure}
                onChange={(e) => setPpfDetails({ ...ppfDetails, tenure: Number(e.target.value) })}
                placeholder="Enter tenure"
                className="input input-bordered w-full"
                min="1"
                max="50"
              />
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Investment period in years (minimum 15 years)
                </span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Monthly Contribution: ${getCurrencySymbol(selectedCurrency)}${ppfDetails.monthlyContribution.toLocaleString()}\nAnnual Contribution: ${getCurrencySymbol(selectedCurrency)}${ppfDetails.annualContribution.toLocaleString()}\nMaturity Amount: ${getCurrencySymbol(selectedCurrency)}${ppfDetails.maturityAmount.toLocaleString()}\nTotal Interest: ${getCurrencySymbol(selectedCurrency)}${ppfDetails.totalInterest.toLocaleString()}`,
                  'summary'
                )}
                disabled={ppfDetails.maturityAmount === 0}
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
                {/* Additional PPF Features */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Extension Period (Years)</span>
                  </label>
                  <input
                    type="number"
                    placeholder="Extension beyond 15 years"
                    className="input input-bordered w-full"
                    min="0"
                    max="5"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Optional extension in blocks of 5 years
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
                onClick={calculatePPFInvestment}
                className="btn btn-primary w-full btn-lg"
                disabled={ppfDetails.monthlyContribution <= 0 || ppfDetails.interestRate <= 0 || ppfDetails.tenure <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate PPF
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter PPF details and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* PPF Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">PPF Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Maturity Amount:</span>
                    <span className="font-bold text-lg text-primary">{getCurrencySymbol(selectedCurrency)}{ppfDetails.maturityAmount.toLocaleString()}</span>
                  </div>
                  <AmountInWords amount={ppfDetails.maturityAmount} currency={selectedCurrency} />
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Contribution:</span>
                    <span className="font-semibold">{getCurrencySymbol(selectedCurrency)}{ppfDetails.totalContribution.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Interest:</span>
                    <span className="font-semibold text-success">{getCurrencySymbol(selectedCurrency)}{ppfDetails.totalInterest.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Annual Contribution:</span>
                    <span className="font-semibold">{getCurrencySymbol(selectedCurrency)}{ppfDetails.annualContribution.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Effective Rate:</span>
                    <span className="font-semibold text-warning">{ppfDetails.effectiveRate}%</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Tenure:</span>
                    <span className="font-semibold">
                      {ppfDetails.tenure} year{ppfDetails.tenure > 1 ? 's' : ''}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Months:</span>
                    <span className="font-semibold">
                      {ppfDetails.tenure * 12} months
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
                      onClick={() => setActiveChart('contribution')}
                      className={`btn btn-xs ${activeChart === 'contribution' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Contribution
                    </button>
                    <button
                      onClick={() => setActiveChart('interest')}
                      className={`btn btn-xs ${activeChart === 'interest' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Interest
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
                        <Line type="monotone" dataKey="balance" stroke="#0088FE" strokeWidth={2} dot={false} />
                        <Legend />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'contribution' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={contributionData}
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
                        <Tooltip />
                        <Area type="monotone" dataKey="contribution" stackId="1" stroke="#00C49F" fill="#00C49F" />
                        <Area type="monotone" dataKey="interest" stackId="1" stroke="#FFBB28" fill="#FFBB28" />
                        <Legend />
                      </AreaChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'interest' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={interestData}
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
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="interest" fill="#FFBB28" name="Interest Earned" />
                        <Bar dataKey="contribution" fill="#00C49F" name="Contribution" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'yearly' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={yearlyData}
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
                        <Bar dataKey="opening" stackId="a" fill="#0088FE" name="Opening Balance" />
                        <Bar dataKey="contribution" stackId="a" fill="#00C49F" name="Contribution" />
                        <Bar dataKey="interest" stackId="a" fill="#FFBB28" name="Interest" />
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
                          `Year ${row.year}: Opening ₹${row.openingBalance.toLocaleString()}, Contribution ₹${row.contribution.toLocaleString()}, Interest ₹${row.interest.toLocaleString()}, Closing ₹${row.closingBalance.toLocaleString()}`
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
            <h3 className="card-title text-base">Yearly Breakdown</h3>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Year</th>
                    <th>Opening Balance ({getCurrencySymbol(selectedCurrency)})</th>
                    <th>Contribution ({getCurrencySymbol(selectedCurrency)})</th>
                    <th>Interest ({getCurrencySymbol(selectedCurrency)})</th>
                    <th>Closing Balance ({getCurrencySymbol(selectedCurrency)})</th>
                  </tr>
                </thead>
                <tbody>
                  {yearlyBreakdown.map((row) => (
                    <tr key={row.year}>
                      <td className="font-mono">{row.year}</td>
                      <td className="font-mono">{row.openingBalance.toLocaleString()}</td>
                      <td className="font-mono">{row.contribution.toLocaleString()}</td>
                      <td className="font-mono text-success">{row.interest.toLocaleString()}</td>
                      <td className="font-mono font-semibold">{row.closingBalance.toLocaleString()}</td>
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
