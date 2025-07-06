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

// Reverse Mortgage Calculator interfaces
interface ReverseMortgageDetails {
  homeValue: number;
  age: number;
  interestRate: number;
  tenure: number;
  tenureType: 'years' | 'months';
  payoutType: 'lumpSum' | 'monthly' | 'lineOfCredit';
  payoutAmount: number;
  totalInterest: number;
  totalLoan: number;
  processingFee: number;
  processingFeeType: 'percentage' | 'fixed';
  processingFeeAmount: number;
  effectiveRate: number;
}

interface AmortizationRow {
  month: number;
  payout: number;
  interest: number;
  balance: number;
}

export default function ReverseMortgageCalculator() {
  const [details, setDetails] = useState<ReverseMortgageDetails>({
    homeValue: 5000000,
    age: 65,
    interestRate: 8,
    tenure: 15,
    tenureType: 'years',
    payoutType: 'monthly',
    payoutAmount: 0,
    totalInterest: 0,
    totalLoan: 0,
    processingFee: 0,
    processingFeeType: 'percentage',
    processingFeeAmount: 0,
    effectiveRate: 0
  });

  const [amortizationSchedule, setAmortizationSchedule] = useState<AmortizationRow[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'schedule'>(null);
  const [activeChart, setActiveChart] = useState<'breakdown' | 'growth' | 'balance' | 'yearly'>('breakdown');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [showDownloadOptions, setShowDownloadOptions] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);
  const [displayedMonths, setDisplayedMonths] = useState(10);
  const [selectedCurrency, setSelectedCurrency] = useState('INR');

  // Calculate maximum loan amount based on home value, age, and regulatory LTV (Loan-to-Value)
  const getMaxLoanAmount = (homeValue: number, age: number): number => {
    // Example: LTV increases with age (India: 55-75% for 60-80+)
    let ltv = 0.55;
    if (age >= 70) ltv = 0.65;
    if (age >= 75) ltv = 0.75;
    return Math.round(homeValue * ltv);
  };

  // Calculate payout per month (for monthly payout option)
  const calculateMonthlyPayout = (maxLoan: number, rate: number, tenure: number): number => {
    // Reverse mortgage: payout = PV * r * (1 + r)^n / ((1 + r)^n - 1)
    const monthlyRate = rate / 12 / 100;
    if (monthlyRate === 0) return maxLoan / tenure;
    const payout = maxLoan * monthlyRate * Math.pow(1 + monthlyRate, tenure) / (Math.pow(1 + monthlyRate, tenure) - 1);
    return Math.round(payout * 100) / 100;
  };

  // Calculate amortization/growth schedule for reverse mortgage
  const calculateAmortizationSchedule = (maxLoan: number, rate: number, tenure: number, payout: number): AmortizationRow[] => {
    const monthlyRate = rate / 12 / 100;
    const schedule: AmortizationRow[] = [];
    let balance = 0;
    for (let month = 1; month <= tenure; month++) {
      let interest = balance * monthlyRate;
      balance = balance + interest + payout;
      schedule.push({
        month,
        payout: Math.round(payout * 100) / 100,
        interest: Math.round(interest * 100) / 100,
        balance: Math.round(balance * 100) / 100
      });
    }
    return schedule;
  };

  // Calculate effective interest rate including processing fees
  const calculateEffectiveRate = (maxLoan: number, totalInterest: number, processingFee: number, tenure: number): number => {
    const totalCost = totalInterest + processingFee;
    const effectiveRate = (totalCost / maxLoan) * (12 / tenure) * 100;
    return Math.round(effectiveRate * 100) / 100;
  };

  // Main calculation handler
  const calculateReverseMortgage = () => {
    const tenureInMonths = details.tenureType === 'years' ? details.tenure * 12 : details.tenure;
    const maxLoan = getMaxLoanAmount(details.homeValue, details.age);
    let payout = 0;
    if (details.payoutType === 'monthly') {
      payout = calculateMonthlyPayout(maxLoan, details.interestRate, tenureInMonths);
    } else if (details.payoutType === 'lumpSum') {
      payout = maxLoan;
    } else if (details.payoutType === 'lineOfCredit') {
      payout = maxLoan / 2; // Example: allow half as line of credit
    }
    const schedule = calculateAmortizationSchedule(maxLoan, details.interestRate, tenureInMonths, details.payoutType === 'monthly' ? payout : 0);
    const totalLoan = schedule[schedule.length - 1]?.balance || maxLoan;
    const totalInterest = totalLoan - maxLoan;
    const processingFeeAmount = details.processingFeeType === 'percentage'
      ? (maxLoan * details.processingFee / 100)
      : details.processingFee;
    const effectiveRate = calculateEffectiveRate(maxLoan, totalInterest, processingFeeAmount, tenureInMonths);
    setDetails(prev => ({
      ...prev,
      payoutAmount: payout,
      totalInterest,
      totalLoan,
      processingFeeAmount,
      effectiveRate
    }));
    setAmortizationSchedule(schedule);
    setIsCalculated(true);
    setDisplayedMonths(10);
  };

  return (
    <div className="space-y-3">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            {/* Home Value and Age - Side by side on larger screens */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Home Value */}
              <div className="w-full lg:w-2/3">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Home Value</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={details.homeValue}
                    onChange={(e) => setDetails({ ...details, homeValue: Number(e.target.value) })}
                    placeholder="Enter home value"
                    className="input input-bordered w-full"
                    min="0"
                    step="10000"
                  />
                  <AmountInWords amount={details.homeValue} currency={selectedCurrency} />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Enter the current market value of your home
                    </span>
                  </div>
                </div>
              </div>
              {/* Age */}
              <div className="w-full lg:w-1/3">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Borrower Age</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={details.age}
                    onChange={(e) => setDetails({ ...details, age: Number(e.target.value) })}
                    placeholder="Enter age"
                    className="input input-bordered w-full"
                    min="55"
                    max="99"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Enter the age of the youngest borrower (minimum 55)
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
            {/* Interest Rate */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Interest Rate (% per annum)</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={details.interestRate}
                onChange={(e) => setDetails({ ...details, interestRate: Number(e.target.value) })}
                placeholder="Enter interest rate"
                className="input input-bordered w-full"
                min="0"
                max="20"
                step="0.1"
              />
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Annual interest rate charged by the lender
                </span>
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
                  value={details.tenure}
                  onChange={(e) => setDetails({ ...details, tenure: Number(e.target.value) })}
                  placeholder="Enter tenure"
                  className="input input-bordered flex-1"
                  min="1"
                  max={details.tenureType === 'years' ? '30' : '360'}
                />
                <select
                  value={details.tenureType}
                  onChange={(e) => setDetails({ ...details, tenureType: e.target.value as 'years' | 'months' })}
                  className="select select-bordered"
                >
                  <option value="years">Years</option>
                  <option value="months">Months</option>
                </select>
              </div>
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Loan period in years or months
                </span>
              </div>
            </div>
            {/* Payout Type */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Payout Type</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <select
                value={details.payoutType}
                onChange={(e) => setDetails({ ...details, payoutType: e.target.value as 'lumpSum' | 'monthly' | 'lineOfCredit' })}
                className="select select-bordered"
              >
                <option value="monthly">Monthly Payout</option>
                <option value="lumpSum">Lump Sum</option>
                <option value="lineOfCredit">Line of Credit</option>
              </select>
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Choose how you want to receive the loan proceeds
                </span>
              </div>
            </div>
            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => {
                  setDetails({
                    homeValue: 0,
                    age: 0,
                    interestRate: 0,
                    tenure: 1,
                    tenureType: 'years',
                    payoutType: 'monthly',
                    payoutAmount: 0,
                    totalInterest: 0,
                    totalLoan: 0,
                    processingFee: 0,
                    processingFeeType: 'percentage',
                    processingFeeAmount: 0,
                    effectiveRate: 0
                  });
                  setAmortizationSchedule([]);
                  setIsCalculated(false);
                  setDisplayedMonths(10);
                }}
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
                {/* Processing Fee */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Processing Fee</span>
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={details.processingFee}
                      onChange={(e) => setDetails({ ...details, processingFee: Number(e.target.value) })}
                      placeholder="Enter processing fee"
                      className="input input-bordered flex-1"
                      min="0"
                      step="0.01"
                    />
                    <select
                      value={details.processingFeeType}
                      onChange={(e) => setDetails({ ...details, processingFeeType: e.target.value as 'percentage' | 'fixed' })}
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
                onClick={calculateReverseMortgage}
                className="btn btn-primary w-full btn-lg"
                disabled={details.homeValue <= 0 || details.age < 55 || details.interestRate <= 0 || details.tenure <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Reverse Mortgage
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter details and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Loan Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Reverse Mortgage Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Max Loan Amount:</span>
                    <span className="font-bold text-lg text-primary">{getCurrencySymbol(selectedCurrency)}{getMaxLoanAmount(details.homeValue, details.age).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Payout ({details.payoutType === 'monthly' ? 'Monthly' : details.payoutType === 'lumpSum' ? 'Lump Sum' : 'Line of Credit'}):</span>
                    <span className="font-semibold">{getCurrencySymbol(selectedCurrency)}{details.payoutAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Interest Accrued:</span>
                    <span className="font-semibold">{getCurrencySymbol(selectedCurrency)}{details.totalInterest.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Loan Balance at End:</span>
                    <span className="font-semibold">{getCurrencySymbol(selectedCurrency)}{details.totalLoan.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Processing Fee:</span>
                    <span className="font-semibold">{getCurrencySymbol(selectedCurrency)}{details.processingFeeAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Effective Rate:</span>
                    <span className="font-semibold text-warning">{details.effectiveRate}%</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Tenure:</span>
                    <span className="font-semibold">
                      {details.tenure} {details.tenureType}
                      {details.tenureType === 'years' && details.tenure > 1 ? 's' : ''}
                      {details.tenureType === 'months' && details.tenure > 1 ? 's' : ''}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Period:</span>
                    <span className="font-semibold">
                      {details.tenureType === 'years' ? details.tenure * 12 : details.tenure} months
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
                  {/* Pie breakdown: Principal vs Interest vs Fee */}
                  {activeChart === 'breakdown' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={[
                            { name: 'Principal', value: getMaxLoanAmount(details.homeValue, details.age) },
                            { name: 'Interest', value: details.totalInterest },
                            { name: 'Processing Fee', value: details.processingFeeAmount }
                          ]}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                        >
                          {['#0088FE', '#FF8042', '#FFBB28'].map((color, idx) => (
                            <Cell key={color} fill={color} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value) => [`${getCurrencySymbol(selectedCurrency)}${Number(value).toLocaleString()}`, '']} />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                  {/* Growth chart: Loan balance over time */}
                  {activeChart === 'growth' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={amortizationSchedule}
                        margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis tickFormatter={(value) => `${getCurrencySymbol(selectedCurrency)}${(value / 100000).toFixed(1)}L`} />
                        <Tooltip formatter={(value) => `${getCurrencySymbol(selectedCurrency)}${Number(value).toLocaleString()}`} />
                        <Area type="monotone" dataKey="balance" stroke="#8884d8" fill="#8884d8" />
                        <Legend />
                      </AreaChart>
                    </ResponsiveContainer>
                  )}
                  {/* Balance chart: Interest vs Payout over time */}
                  {activeChart === 'balance' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={amortizationSchedule}
                        margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis tickFormatter={(value) => `${getCurrencySymbol(selectedCurrency)}${(value / 1000).toFixed(0)}k`} />
                        <Tooltip formatter={(value) => `${getCurrencySymbol(selectedCurrency)}${Number(value).toLocaleString()}`} />
                        <Line type="monotone" dataKey="payout" stroke="#0088FE" strokeWidth={2} dot={false} name="Payout" />
                        <Line type="monotone" dataKey="interest" stroke="#FF8042" strokeWidth={2} dot={false} name="Interest" />
                        <Legend />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  {/* Yearly breakdown: Sum of payout and interest per year */}
                  {activeChart === 'yearly' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={(() => {
                          const yearly: { year: string; payout: number; interest: number; total: number }[] = [];
                          if (amortizationSchedule.length > 0) {
                            const totalYears = Math.ceil(amortizationSchedule.length / 12);
                            for (let year = 1; year <= totalYears; year++) {
                              const startMonth = (year - 1) * 12;
                              const endMonth = Math.min(year * 12, amortizationSchedule.length);
                              let payout = 0;
                              let interest = 0;
                              for (let i = startMonth; i < endMonth; i++) {
                                payout += amortizationSchedule[i].payout;
                                interest += amortizationSchedule[i].interest;
                              }
                              yearly.push({
                                year: `Year ${year}`,
                                payout: Math.round(payout),
                                interest: Math.round(interest),
                                total: Math.round(payout + interest)
                              });
                            }
                          }
                          return yearly;
                        })()}
                        margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="year" />
                        <YAxis tickFormatter={(value) => `${getCurrencySymbol(selectedCurrency)}${(value / 100000).toFixed(1)}L`} />
                        <Tooltip formatter={(value) => `${getCurrencySymbol(selectedCurrency)}${Number(value).toLocaleString()}`} />
                        <Legend />
                        <Bar dataKey="payout" stackId="a" fill="#0088FE" name="Payout" />
                        <Bar dataKey="interest" stackId="a" fill="#FF8042" name="Interest" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Amortization Schedule */}
          {isCalculated && amortizationSchedule.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Amortization / Loan Growth Schedule</h3>
                <div className="overflow-x-auto">
                  <table className="table table-zebra w-full">
                    <thead>
                      <tr>
                        <th>Month</th>
                        <th>Payout ({getCurrencySymbol(selectedCurrency)})</th>
                        <th>Interest ({getCurrencySymbol(selectedCurrency)})</th>
                        <th>Loan Balance ({getCurrencySymbol(selectedCurrency)})</th>
                      </tr>
                    </thead>
                    <tbody>
                      {amortizationSchedule.slice(0, displayedMonths).map((row) => (
                        <tr key={row.month}>
                          <td className="font-mono">{row.month}</td>
                          <td className="font-mono">{row.payout.toLocaleString()}</td>
                          <td className="font-mono">{row.interest.toLocaleString()}</td>
                          <td className="font-mono">{row.balance.toLocaleString()}</td>
                        </tr>
                      ))}
                      {amortizationSchedule.length > displayedMonths && (
                        <tr>
                          <td colSpan={4} className="text-center text-base-content/60">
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
      </div>
    </div>
  );
}
