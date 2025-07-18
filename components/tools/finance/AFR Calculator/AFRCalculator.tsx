"use client";

import { useState, useEffect, useCallback } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  TooltipProps,
} from 'recharts';

interface AFRCalculation {
  loanAmount: number;
  loanTerm: number;
  loanType: 'short-term' | 'mid-term' | 'long-term';
  currentAFR: number;
  actualRate: number;
  imputedInterest: number;
  taxImplications: number;
  monthlyPayment: number;
  totalInterest: number;
  totalPayments: number;
}

interface AFRRates {
  shortTerm: number;
  midTerm: number;
  longTerm: number;
}

interface MonthlyBreakdown {
  month: number;
  payment: number;
  principal: number;
  interest: number;
  remainingBalance: number;
  imputedInterest: number;
}

export default function AFRCalculator() {
  const [calculation, setCalculation] = useState<AFRCalculation>({
    loanAmount: 100000,
    loanTerm: 30,
    loanType: 'long-term',
    currentAFR: 4.5,
    actualRate: 2.0,
    imputedInterest: 0,
    taxImplications: 0,
    monthlyPayment: 0,
    totalInterest: 0,
    totalPayments: 0,
  });

  const [monthlyBreakdown, setMonthlyBreakdown] = useState<MonthlyBreakdown[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'breakdown'>(null);
  const [activeChart, setActiveChart] = useState<'comparison' | 'breakdown' | 'tax'>('comparison');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [showAbout, setShowAbout] = useState(false);

  // Current AFR rates (these would typically come from IRS)
  const currentAFRRates: AFRRates = {
    shortTerm: 4.5, // 3 years or less
    midTerm: 4.2,   // 3-9 years
    longTerm: 4.0   // 9+ years
  };

  // Consistent number formatting function
  const formatNumber = (num: number): string => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  // Calculate monthly payment
  const calculateMonthlyPayment = (principal: number, rate: number, years: number): number => {
    const monthlyRate = rate / 100 / 12;
    const numberOfPayments = years * 12;
    
    if (monthlyRate === 0) return principal / numberOfPayments;
    
    return principal * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / 
           (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
  };

  // Calculate total interest
  const calculateTotalInterest = (principal: number, monthlyPayment: number, years: number): number => {
    return (monthlyPayment * years * 12) - principal;
  };

  // Calculate imputed interest
  const calculateImputedInterest = (principal: number, afrRate: number, actualRate: number, years: number): number => {
    const afrMonthlyPayment = calculateMonthlyPayment(principal, afrRate, years);
    const actualMonthlyPayment = calculateMonthlyPayment(principal, actualRate, years);
    
    const afrTotalInterest = calculateTotalInterest(principal, afrMonthlyPayment, years);
    const actualTotalInterest = calculateTotalInterest(principal, actualMonthlyPayment, years);
    
    return Math.max(0, afrTotalInterest - actualTotalInterest);
  };

  // Generate monthly breakdown
  const generateMonthlyBreakdown = (principal: number, rate: number, years: number, afrRate: number): MonthlyBreakdown[] => {
    const monthlyRate = rate / 100 / 12;
    const afrMonthlyRate = afrRate / 100 / 12;
    const numberOfPayments = years * 12;
    const monthlyPayment = calculateMonthlyPayment(principal, rate, years);
    const afrMonthlyPayment = calculateMonthlyPayment(principal, afrRate, years);
    
    const breakdown: MonthlyBreakdown[] = [];
    let remainingBalance = principal;
    let afrRemainingBalance = principal;
    
    for (let month = 1; month <= numberOfPayments; month++) {
      const interest = remainingBalance * monthlyRate;
      const principalPaid = monthlyPayment - interest;
      remainingBalance -= principalPaid;
      
      const afrInterest = afrRemainingBalance * afrMonthlyRate;
      const afrPrincipalPaid = afrMonthlyPayment - afrInterest;
      afrRemainingBalance -= afrPrincipalPaid;
      
      const imputedInterest = Math.max(0, afrInterest - interest);
      
      breakdown.push({
        month,
        payment: monthlyPayment,
        principal: principalPaid,
        interest,
        remainingBalance: Math.max(0, remainingBalance),
        imputedInterest
      });
    }
    
    return breakdown;
  };

  // Calculate AFR analysis
  const calculateAFRAnalysis = useCallback(() => {
    const {
      loanAmount,
      loanTerm,
      loanType,
      currentAFR,
      actualRate
    } = calculation;

    // Get appropriate AFR rate based on loan type
    let afrRate = currentAFR;
    switch (loanType) {
      case 'short-term':
        afrRate = currentAFRRates.shortTerm;
        break;
      case 'mid-term':
        afrRate = currentAFRRates.midTerm;
        break;
      case 'long-term':
        afrRate = currentAFRRates.longTerm;
        break;
    }

    // Calculate payments
    const monthlyPayment = calculateMonthlyPayment(loanAmount, actualRate, loanTerm);
    const totalInterest = calculateTotalInterest(loanAmount, monthlyPayment, loanTerm);
    const totalPayments = monthlyPayment * loanTerm * 12;

    // Calculate imputed interest
    const imputedInterest = calculateImputedInterest(loanAmount, afrRate, actualRate, loanTerm);
    
    // Calculate tax implications (assuming 24% tax bracket)
    const taxImplications = imputedInterest * 0.24;

    // Generate monthly breakdown
    const breakdown = generateMonthlyBreakdown(loanAmount, actualRate, loanTerm, afrRate);

    setCalculation(prev => ({
      ...prev,
      currentAFR: afrRate,
      imputedInterest,
      taxImplications,
      monthlyPayment,
      totalInterest,
      totalPayments
    }));

    setMonthlyBreakdown(breakdown);
  }, [calculation]);

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'breakdown') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Clear all
  const clearAll = () => {
    setCalculation({
      loanAmount: 100000,
      loanTerm: 30,
      loanType: 'long-term',
      currentAFR: 4.5,
      actualRate: 2.0,
      imputedInterest: 0,
      taxImplications: 0,
      monthlyPayment: 0,
      totalInterest: 0,
      totalPayments: 0,
    });
    setMonthlyBreakdown([]);
  };

  // Calculate on component mount and when inputs change
  useEffect(() => {
    calculateAFRAnalysis();
  }, [calculation.loanAmount, calculation.loanTerm, calculation.loanType, calculation.actualRate]);

  // Prepare data for charts
  const comparisonData = [
    {
      type: 'Actual Rate',
      rate: calculation.actualRate,
      monthlyPayment: calculation.monthlyPayment,
      totalInterest: calculation.totalInterest
    },
    {
      type: 'AFR Rate',
      rate: calculation.currentAFR,
      monthlyPayment: calculateMonthlyPayment(calculation.loanAmount, calculation.currentAFR, calculation.loanTerm),
      totalInterest: calculateTotalInterest(calculation.loanAmount, calculateMonthlyPayment(calculation.loanAmount, calculation.currentAFR, calculation.loanTerm), calculation.loanTerm)
    }
  ];

  const breakdownData = monthlyBreakdown.slice(0, 60).map(item => ({
    month: item.month,
    payment: item.payment,
    interest: item.interest,
    principal: item.principal,
    imputedInterest: item.imputedInterest
  }));

  const taxData = [
    { name: 'Actual Interest', value: calculation.totalInterest, color: '#0088FE' },
    { name: 'Imputed Interest', value: calculation.imputedInterest, color: '#FF8042' },
    { name: 'Tax Implications', value: calculation.taxImplications, color: '#FFBB28' }
  ];

  // Custom tooltip for comparison chart
  const ComparisonTooltip = ({ active, payload, label }: TooltipProps<number, string>) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">
            Rate: <span className="font-medium">{payload[0]?.value}%</span>
          </p>
          <p className="text-sm">
            Monthly Payment: <span className="font-medium">${formatNumber(Math.round(payload[1]?.value || 0))}</span>
          </p>
          <p className="text-sm">
            Total Interest: <span className="font-medium">${formatNumber(Math.round(payload[2]?.value || 0))}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-3">
      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <div className="flex justify-between items-center">
            <h3 className="card-title text-base">About AFR Calculator</h3>
            <button
              onClick={() => setShowAbout(!showAbout)}
              className="btn btn-ghost btn-sm"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>
          </div>
          
          {showAbout && (
            <div className="space-y-4 mt-4 p-4 bg-base-200/50 rounded-lg">
              <div className="text-sm text-base-content/70">
                <p className="mb-3">
                  <strong>Applicable Federal Rate (AFR)</strong> is the minimum interest rate that the IRS requires for private loans to avoid imputed interest.
                </p>
                
                <div className="space-y-2">
                  <h4 className="font-semibold text-base-content">Key Formulas:</h4>
                  
                  <div className="bg-base-100 p-3 rounded border-l-4 border-primary">
                    <p className="text-sm font-mono">
                      <strong>Monthly Payment:</strong> P × (r(1+r)ⁿ) / ((1+r)ⁿ - 1)
                    </p>
                    <p className="text-xs text-base-content/60 mt-1">
                      Where: P = Principal, r = Monthly Rate, n = Total Payments
                    </p>
                  </div>
                  
                  <div className="bg-base-100 p-3 rounded border-l-4 border-secondary">
                    <p className="text-sm font-mono">
                      <strong>Imputed Interest:</strong> AFR Interest - Actual Interest
                    </p>
                    <p className="text-xs text-base-content/60 mt-1">
                      The difference between what should be charged (AFR) and what is charged
                    </p>
                  </div>
                  
                  <div className="bg-base-100 p-3 rounded border-l-4 border-accent">
                    <p className="text-sm font-mono">
                      <strong>Tax Implications:</strong> Imputed Interest × Tax Rate
                    </p>
                    <p className="text-xs text-base-content/60 mt-1">
                      Additional tax burden due to imputed interest
                    </p>
                  </div>
                </div>
                
                <div className="mt-3 p-3 bg-warning/10 rounded border border-warning/20">
                  <p className="text-sm">
                    <strong>Note:</strong> AFR rates are published monthly by the IRS and vary based on loan term length. 
                    This calculator uses current rates but should be verified with official IRS publications.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            {/* Loan Amount */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Loan Amount ($)</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={calculation.loanAmount}
                onChange={(e) => setCalculation({ ...calculation, loanAmount: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="1000"
                step="1000"
              />
              <div className="mt-1 text-xs text-base-content/60">
                Principal amount of the loan
              </div>
            </div>

            {/* Loan Term */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Loan Term (Years)</span>
              </label>
              <input
                type="number"
                value={calculation.loanTerm}
                onChange={(e) => setCalculation({ ...calculation, loanTerm: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="1"
                max="50"
                step="1"
              />
              <div className="mt-1 text-xs text-base-content/60">
                Duration of the loan in years
              </div>
            </div>

            {/* Loan Type */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Loan Type</span>
              </label>
                             <select
                 value={calculation.loanType}
                 onChange={(e) => setCalculation({ ...calculation, loanType: e.target.value as 'short-term' | 'mid-term' | 'long-term' })}
                 className="select select-bordered w-full"
               >
                <option value="short-term">Short-term (≤ 3 years) - {currentAFRRates.shortTerm}%</option>
                <option value="mid-term">Mid-term (3-9 years) - {currentAFRRates.midTerm}%</option>
                <option value="long-term">Long-term (≥ 9 years) - {currentAFRRates.longTerm}%</option>
              </select>
              <div className="mt-1 text-xs text-base-content/60">
                Determines the applicable AFR rate
              </div>
            </div>

            {/* Actual Interest Rate */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Actual Interest Rate (%)</span>
              </label>
              <input
                type="number"
                value={calculation.actualRate}
                onChange={(e) => setCalculation({ ...calculation, actualRate: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                max="20"
                step="0.01"
              />
              <div className="mt-1 text-xs text-base-content/60">
                Interest rate actually charged on the loan
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `AFR Calculator Results:\n` +
                  `Loan Amount: $${formatNumber(calculation.loanAmount)}\n` +
                  `Loan Term: ${calculation.loanTerm} years\n` +
                  `AFR Rate: ${calculation.currentAFR}%\n` +
                  `Actual Rate: ${calculation.actualRate}%\n` +
                  `Monthly Payment: $${formatNumber(Math.round(calculation.monthlyPayment))}\n` +
                  `Imputed Interest: $${formatNumber(Math.round(calculation.imputedInterest))}\n` +
                  `Tax Implications: $${formatNumber(Math.round(calculation.taxImplications))}`,
                  'summary'
                )}
                disabled={calculation.monthlyPayment === 0}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>Copy Results</span>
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
                <div className="text-sm text-base-content/70">
                  <p className="mb-2">Advanced AFR calculation options:</p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Real-time AFR rate updates</li>
                    <li>Tax bracket customization</li>
                    <li>Multiple loan comparison</li>
                    <li>Amortization schedule generation</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Results Section - Right Side */}
        <div className="space-y-3">
          {/* Key Results */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">AFR Analysis Results</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">AFR Rate:</span>
                  <span className="font-bold text-lg text-primary">{calculation.currentAFR}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Monthly Payment:</span>
                  <span className="font-semibold">${formatNumber(Math.round(calculation.monthlyPayment))}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Total Interest:</span>
                  <span className="font-semibold">${formatNumber(Math.round(calculation.totalInterest))}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Imputed Interest:</span>
                  <span className="font-semibold text-warning">${formatNumber(Math.round(calculation.imputedInterest))}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Tax Implications:</span>
                  <span className="font-semibold text-error">${formatNumber(Math.round(calculation.taxImplications))}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Charts Section */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <div className="flex justify-between items-center mb-4">
                <h3 className="card-title text-base">AFR Analysis Charts</h3>
                <div className="flex gap-1">
                  <button
                    onClick={() => setActiveChart('comparison')}
                    className={`btn btn-xs ${activeChart === 'comparison' ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    Comparison
                  </button>
                  <button
                    onClick={() => setActiveChart('breakdown')}
                    className={`btn btn-xs ${activeChart === 'breakdown' ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    Breakdown
                  </button>
                  <button
                    onClick={() => setActiveChart('tax')}
                    className={`btn btn-xs ${activeChart === 'tax' ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    Tax Impact
                  </button>
                </div>
              </div>
              
              <div className="h-64">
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
                      <XAxis dataKey="type" />
                      <YAxis />
                      <Tooltip content={<ComparisonTooltip />} />
                      <Legend />
                      <Bar dataKey="rate" fill="#0088FE" name="Interest Rate (%)" />
                      <Bar dataKey="monthlyPayment" fill="#FF8042" name="Monthly Payment ($)" />
                    </BarChart>
                  </ResponsiveContainer>
                )}
                
                {activeChart === 'breakdown' && (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={breakdownData}
                      margin={{
                        top: 10,
                        right: 30,
                        left: 0,
                        bottom: 0,
                      }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip 
                        formatter={(value, name) => [
                          `$${formatNumber(Math.round(Number(value)))}`, 
                          name
                        ]}
                      />
                      <Legend />
                      <Line type="monotone" dataKey="payment" stroke="#0088FE" name="Payment" />
                      <Line type="monotone" dataKey="interest" stroke="#FF8042" name="Interest" />
                      <Line type="monotone" dataKey="principal" stroke="#00C49F" name="Principal" />
                    </LineChart>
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
                      <YAxis />
                      <Tooltip 
                        formatter={(value) => [`$${formatNumber(Math.round(Number(value)))}`, 'Amount']}
                      />
                      <Legend />
                      <Bar dataKey="value" fill="#8884d8" name="Amount ($)" />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Monthly Breakdown Table */}
      {monthlyBreakdown.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <div className="flex justify-between items-center mb-4">
              <h3 className="card-title text-base">Amortization Schedule (First 12 Months)</h3>
              <button
                onClick={() => copyToClipboard(
                  monthlyBreakdown.slice(0, 12).map(item => 
                    `Month ${item.month}: Payment $${formatNumber(Math.round(item.payment))}, ` +
                    `Principal $${formatNumber(Math.round(item.principal))}, ` +
                    `Interest $${formatNumber(Math.round(item.interest))}, ` +
                    `Imputed $${formatNumber(Math.round(item.imputedInterest))}`
                  ).join('\n'),
                  'breakdown'
                )}
                className="btn btn-outline btn-sm"
              >
                Copy Schedule
              </button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="table table-zebra table-sm">
                <thead>
                  <tr>
                    <th>Month</th>
                    <th>Payment</th>
                    <th>Principal</th>
                    <th>Interest</th>
                    <th>Remaining Balance</th>
                    <th>Imputed Interest</th>
                  </tr>
                </thead>
                <tbody>
                  {monthlyBreakdown.slice(0, 12).map((item) => (
                    <tr key={item.month}>
                      <td className="font-medium">{item.month}</td>
                      <td>${formatNumber(Math.round(item.payment))}</td>
                      <td>${formatNumber(Math.round(item.principal))}</td>
                      <td>${formatNumber(Math.round(item.interest))}</td>
                      <td>${formatNumber(Math.round(item.remainingBalance))}</td>
                      <td className="text-warning">${formatNumber(Math.round(item.imputedInterest))}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Copy Success Message */}
      {copied && (
        <div className="toast toast-end">
          <div className="alert alert-success">
            <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{copied === 'summary' ? 'Results copied!' : 'Schedule copied!'}</span>
          </div>
        </div>
      )}
    </div>
  );
}
