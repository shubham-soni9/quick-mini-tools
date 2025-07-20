"use client";

import { useState, useEffect } from 'react';

// Removed unused import: getToolById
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
  ResponsiveContainer
} from 'recharts';

interface BalanceTransfer {
  currentBalance: number;
  currentAPR: number;
  newAPR: number;
  transferFee: number;
  transferFeeType: 'percentage' | 'fixed';
  promotionalPeriod: number;
  monthlyPayment: number;
  payoffStrategy: 'minimum' | 'fixed' | 'aggressive';
  totalInterestCurrent: number;
  totalInterestNew: number;
  totalFees: number;
  totalSavings: number;
  payoffTimeCurrent: number;
  payoffTimeNew: number;
  timeSaved: number;
  breakEvenMonths: number;
}

interface MonthlyBreakdown {
  month: number;
  currentBalance: number;
  newBalance: number;
  currentInterest: number;
  newInterest: number;
  currentPayment: number;
  newPayment: number;
  savings: number;
}

export default function BalanceTransferCalculator() {
  const [transfer, setTransfer] = useState<BalanceTransfer>({
    currentBalance: 10000,
    currentAPR: 18.99,
    newAPR: 0,
    transferFee: 3,
    transferFeeType: 'percentage',
    promotionalPeriod: 12,
    monthlyPayment: 300,
    payoffStrategy: 'fixed',
    totalInterestCurrent: 0,
    totalInterestNew: 0,
    totalFees: 0,
    totalSavings: 0,
    payoffTimeCurrent: 0,
    payoffTimeNew: 0,
    timeSaved: 0,
    breakEvenMonths: 0,
  });

  const [monthlyBreakdown, setMonthlyBreakdown] = useState<MonthlyBreakdown[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'breakdown'>(null);
  const [activeChart, setActiveChart] = useState<'comparison' | 'savings' | 'breakdown'>('comparison');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isChartLoading, setIsChartLoading] = useState(false);
  const [chartData, setChartData] = useState<{
    comparison: Array<{ name: string; 'Total Interest': number; 'Payoff Time': number }>;
    savings: Array<{ month: string; 'Current Interest': number; 'New Interest': number; 'Monthly Savings': number }>;
    breakdown: Array<{ name: string; value: number; fill: string }>;
  }>({
    comparison: [],
    savings: [],
    breakdown: []
  });

  // Consistent number formatting function
  const formatNumber = (num: number): string => {
    return num.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  // Calculate minimum payment (typically 2-3% of balance)
  const calculateMinimumPayment = (balance: number): number => {
    return Math.max(balance * 0.02, 25); // 2% or $25 minimum
  };

  // Calculate monthly interest
  const calculateMonthlyInterest = (balance: number, apr: number): number => {
    return balance * (apr / 100) / 12;
  };

  // Calculate payoff time and total interest
  const calculatePayoffDetails = (balance: number, apr: number, monthlyPayment: number): { months: number; totalInterest: number } => {
    if (monthlyPayment <= 0) return { months: Infinity, totalInterest: Infinity };
    
    const monthlyRate = apr / 100 / 12;
    let remainingBalance = balance;
    let totalInterest = 0;
    let months = 0;
    
    while (remainingBalance > 0 && months < 600) { // Cap at 50 years
      const interest = remainingBalance * monthlyRate;
      totalInterest += interest;
      remainingBalance = remainingBalance + interest - monthlyPayment;
      months++;
    }
    
    return { months, totalInterest };
  };

  // Calculate break-even point
  const calculateBreakEven = (transfer: BalanceTransfer): number => {
    const transferFeeAmount = transfer.transferFeeType === 'percentage' 
      ? transfer.currentBalance * (transfer.transferFee / 100)
      : transfer.transferFee;
    
    const monthlySavings = (transfer.currentAPR - transfer.newAPR) / 100 / 12 * transfer.currentBalance;
    
    if (monthlySavings <= 0) return Infinity;
    
    return Math.ceil(transferFeeAmount / monthlySavings);
  };

  // Prepare chart data in background
  const prepareChartData = async (transfer: BalanceTransfer, breakdown: MonthlyBreakdown[]) => {
    return new Promise<{
      comparison: Array<{ name: string; 'Total Interest': number; 'Payoff Time': number }>;
      savings: Array<{ month: string; 'Current Interest': number; 'New Interest': number; 'Monthly Savings': number }>;
      breakdown: Array<{ name: string; value: number; fill: string }>;
    }>((resolve) => {
      // Use setTimeout to move to next tick and avoid blocking UI
      setTimeout(() => {
        // Comparison chart data
        const comparisonData = [
          {
            name: 'Current Card',
            'Total Interest': transfer.totalInterestCurrent,
            'Payoff Time': transfer.payoffTimeCurrent,
          },
          {
            name: 'New Card',
            'Total Interest': transfer.totalInterestNew,
            'Payoff Time': transfer.payoffTimeNew,
          }
        ];

        // Savings chart data
        const savingsData = breakdown.slice(0, 60).map(item => ({
          month: `Month ${item.month}`,
          'Current Interest': item.currentInterest,
          'New Interest': item.newInterest,
          'Monthly Savings': item.savings,
        }));

        // Breakdown chart data
        const breakdownData = [
          { name: 'Current Interest', value: transfer.totalInterestCurrent, fill: '#ef4444' },
          { name: 'New Interest', value: transfer.totalInterestNew, fill: '#10b981' },
          { name: 'Transfer Fee', value: transfer.totalFees, fill: '#f59e0b' },
        ];

        resolve({
          comparison: comparisonData,
          savings: savingsData,
          breakdown: breakdownData
        });
      }, 0);
    });
  };

  // Calculate balance transfer analysis
  const calculateBalanceTransfer = async () => {
    const {
      currentBalance,
      currentAPR,
      newAPR,
      transferFee,
      transferFeeType,
      monthlyPayment,
      payoffStrategy
    } = transfer;

    // Calculate transfer fee
    const transferFeeAmount = transferFeeType === 'percentage' 
      ? currentBalance * (transferFee / 100)
      : transferFee;

    // Calculate payoff details for current card
    const currentPayoff = calculatePayoffDetails(currentBalance, currentAPR, monthlyPayment);

    // Calculate payoff details for new card
    let newPayoff: { months: number; totalInterest: number };
    
    if (payoffStrategy === 'minimum') {
      const newMinimumPayment = calculateMinimumPayment(currentBalance);
      newPayoff = calculatePayoffDetails(currentBalance, newAPR, newMinimumPayment);
    } else if (payoffStrategy === 'aggressive') {
      const aggressivePayment = monthlyPayment * 1.5; // 50% more than current
      newPayoff = calculatePayoffDetails(currentBalance, newAPR, aggressivePayment);
    } else {
      newPayoff = calculatePayoffDetails(currentBalance, newAPR, monthlyPayment);
    }

    // Calculate total savings
    const totalSavings = currentPayoff.totalInterest - newPayoff.totalInterest - transferFeeAmount;
    const timeSaved = currentPayoff.months - newPayoff.months;
    const breakEvenMonths = calculateBreakEven(transfer);

    // Generate monthly breakdown
    const breakdown: MonthlyBreakdown[] = [];
    let currentBalanceRemaining = currentBalance;
    let newBalanceRemaining = currentBalance;
    
    for (let month = 1; month <= Math.max(currentPayoff.months, newPayoff.months, 60); month++) {
      const currentInterest = month <= currentPayoff.months ? calculateMonthlyInterest(currentBalanceRemaining, currentAPR) : 0;
      const newInterest = month <= newPayoff.months ? calculateMonthlyInterest(newBalanceRemaining, newAPR) : 0;
      
      const currentPayment = month <= currentPayoff.months ? monthlyPayment : 0;
      const newPayment = month <= newPayoff.months ? monthlyPayment : 0;
      
      const savings = currentInterest - newInterest;
      
      breakdown.push({
        month,
        currentBalance: currentBalanceRemaining,
        newBalance: newBalanceRemaining,
        currentInterest,
        newInterest,
        currentPayment,
        newPayment,
        savings
      });
      
      if (month <= currentPayoff.months) {
        currentBalanceRemaining = Math.max(0, currentBalanceRemaining + currentInterest - currentPayment);
      }
      if (month <= newPayoff.months) {
        newBalanceRemaining = Math.max(0, newBalanceRemaining + newInterest - newPayment);
      }
    }

    setTransfer(prev => ({
      ...prev,
      totalInterestCurrent: Math.round(currentPayoff.totalInterest * 100) / 100,
      totalInterestNew: Math.round(newPayoff.totalInterest * 100) / 100,
      totalFees: Math.round(transferFeeAmount * 100) / 100,
      totalSavings: Math.round(totalSavings * 100) / 100,
      payoffTimeCurrent: currentPayoff.months,
      payoffTimeNew: newPayoff.months,
      timeSaved: Math.max(0, timeSaved),
      breakEvenMonths: breakEvenMonths === Infinity ? 0 : breakEvenMonths,
    }));
    setMonthlyBreakdown(breakdown);

    // Prepare chart data in background
    setIsChartLoading(true);
    try {
      const data = await prepareChartData(transfer, breakdown);
      setChartData(data);
    } catch (error) {
      console.error('Error preparing chart data:', error);
    } finally {
      setIsChartLoading(false);
    }
  };

  useEffect(() => {
    calculateBalanceTransfer();
  }, [
    transfer.currentBalance,
    transfer.currentAPR,
    transfer.newAPR,
    transfer.transferFee,
    transfer.transferFeeType,
    transfer.promotionalPeriod,
    transfer.monthlyPayment,
    transfer.payoffStrategy
  ]);

  const copyToClipboard = (content: string, type: 'summary' | 'breakdown') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Handle chart switching with background processing
  const handleChartSwitch = async (chartType: 'comparison' | 'savings' | 'breakdown') => {
    if (activeChart === chartType) return;
    
    setIsChartLoading(true);
    setActiveChart(chartType);
    
    // Simulate processing time for chart data preparation
    setTimeout(() => {
      setIsChartLoading(false);
    }, 300);
  };

  // Removed unused variable: tool

  const getRecommendation = () => {
    if (transfer.totalSavings > 0 && transfer.breakEvenMonths <= 6) {
      return {
        recommendation: 'Highly Recommended',
        reason: 'Significant savings with quick break-even period.',
        icon: '✅',
        color: 'text-success'
      };
    } else if (transfer.totalSavings > 0 && transfer.breakEvenMonths <= 12) {
      return {
        recommendation: 'Recommended',
        reason: 'Good savings potential with reasonable break-even time.',
        icon: '👍',
        color: 'text-primary'
      };
    } else if (transfer.totalSavings > 0) {
      return {
        recommendation: 'Consider Carefully',
        reason: 'Some savings but longer break-even period.',
        icon: '🤔',
        color: 'text-warning'
      };
    } else {
      return {
        recommendation: 'Not Recommended',
        reason: 'No savings or potential loss after fees.',
        icon: '❌',
        color: 'text-error'
      };
    }
  };

  const recommendation = getRecommendation();

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Balance Transfer Calculator
              </h2>
              <button
                onClick={() => copyToClipboard(
                  `Balance Transfer Analysis\nCurrent Balance: ₹${formatNumber(transfer.currentBalance)}\nCurrent APR: ${transfer.currentAPR.toFixed(2)}%\nNew APR: ${transfer.newAPR.toFixed(2)}%\nTransfer Fee: ₹${formatNumber(transfer.totalFees)}\nTotal Savings: ₹${formatNumber(transfer.totalSavings)}\nBreak-even: ${transfer.breakEvenMonths} months\nRecommendation: ${recommendation.recommendation}`,
                  'summary'
                )}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {copied === "summary" ? "Copied!" : "Copy Summary"}
              </button>
            </div>
            <p className="text-sm text-base-content/70">
              Determine savings from moving debt to a lower-interest credit card
            </p>
            
            {/* Current Balance */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Current Balance (₹)</span>
              </label>
              <input
                type="number"
                value={transfer.currentBalance}
                onChange={(e) => setTransfer({ ...transfer, currentBalance: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="100"
                step="100"
              />
              <div className="mt-1 text-xs text-base-content/60">
                Amount you want to transfer
              </div>
            </div>

            {/* Current APR */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Current APR (%)</span>
              </label>
              <input
                type="number"
                value={transfer.currentAPR}
                onChange={(e) => setTransfer({ ...transfer, currentAPR: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                max="50"
                step="0.01"
              />
              <div className="mt-1 text-xs text-base-content/60">
                Annual percentage rate on current card
              </div>
            </div>

            {/* New APR */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">New APR (%)</span>
              </label>
              <input
                type="number"
                value={transfer.newAPR}
                onChange={(e) => setTransfer({ ...transfer, newAPR: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                max="50"
                step="0.01"
              />
              <div className="mt-1 text-xs text-base-content/60">
                Promotional or new card APR
              </div>
            </div>

            {/* Transfer Fee */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Transfer Fee</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={transfer.transferFee}
                  onChange={(e) => setTransfer({ ...transfer, transferFee: Number(e.target.value) })}
                  className="input input-bordered flex-1"
                  min="0"
                  max="10"
                  step="0.1"
                />
                <select
                  value={transfer.transferFeeType}
                  onChange={(e) => setTransfer({ ...transfer, transferFeeType: e.target.value as 'percentage' | 'fixed' })}
                  className="select select-bordered"
                >
                  <option value="percentage">%</option>
                  <option value="fixed">₹</option>
                </select>
              </div>
              <div className="mt-1 text-xs text-base-content/60">
                Fee for balance transfer (typically 3-5%)
              </div>
            </div>

            {/* Promotional Period */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Promotional Period (Months)</span>
              </label>
              <input
                type="number"
                value={transfer.promotionalPeriod}
                onChange={(e) => setTransfer({ ...transfer, promotionalPeriod: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                max="24"
                step="1"
              />
              <div className="mt-1 text-xs text-base-content/60">
                How long the low APR lasts
              </div>
            </div>

            {/* Monthly Payment */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Monthly Payment (₹)</span>
              </label>
              <input
                type="number"
                value={transfer.monthlyPayment}
                onChange={(e) => setTransfer({ ...transfer, monthlyPayment: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="25"
                step="25"
              />
              <div className="mt-1 text-xs text-base-content/60">
                Amount you plan to pay monthly
              </div>
            </div>

            {/* Payoff Strategy */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Payoff Strategy</span>
              </label>
              <select
                value={transfer.payoffStrategy}
                onChange={(e) => setTransfer({ ...transfer, payoffStrategy: e.target.value as 'minimum' | 'fixed' | 'aggressive' })}
                className="select select-bordered w-full"
              >
                <option value="fixed">Fixed Payment (Current Amount)</option>
                <option value="minimum">Minimum Payment</option>
                <option value="aggressive">Aggressive (50% More)</option>
              </select>
              <div className="mt-1 text-xs text-base-content/60">
                How you'll pay off the transferred balance
              </div>
            </div>

            {/* Advanced Options */}
            <div className="form-control">
              <button
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="btn btn-ghost btn-sm justify-start"
              >
                Advanced Options
              </button>
            </div>

            {showAdvanced && (
              <div className="space-y-4 p-4 bg-base-200/50 rounded-lg">
                <div className="text-sm text-base-content/70">
                  <p><strong>Balance Transfer Tips:</strong></p>
                  <ul className="mt-2 space-y-1 text-xs">
                    <li>• Transfer fees typically range from 3-5%</li>
                    <li>• Promotional periods usually last 12-18 months</li>
                    <li>• Pay off balance before promotional period ends</li>
                    <li>• Don't use new card for additional purchases</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          {/* Recommendation */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Transfer Recommendation</h3>
              <div className="text-center space-y-3">
                <div className="text-4xl">{recommendation.icon}</div>
                <div className={`text-xl font-bold ${recommendation.color}`}>
                  {recommendation.recommendation}
                </div>
                <p className="text-sm text-base-content/70">
                  {recommendation.reason}
                </p>
                <div className="text-lg font-semibold">
                  Break-even: {transfer.breakEvenMonths} months
                </div>
              </div>
            </div>
          </div>

          {/* Savings Summary */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Savings Summary</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Current Card */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-error">Current Card</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Total Interest:</span>
                      <span className="font-mono text-error">₹{formatNumber(transfer.totalInterestCurrent)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Payoff Time:</span>
                      <span className="font-mono">{transfer.payoffTimeCurrent} months</span>
                    </div>
                    <div className="flex justify-between">
                      <span>APR:</span>
                      <span className="font-mono">{transfer.currentAPR.toFixed(2)}%</span>
                    </div>
                  </div>
                </div>

                {/* New Card */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-success">New Card</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Total Interest:</span>
                      <span className="font-mono text-success">₹{formatNumber(transfer.totalInterestNew)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Payoff Time:</span>
                      <span className="font-mono">{transfer.payoffTimeNew} months</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Transfer Fee:</span>
                      <span className="font-mono text-warning">₹{formatNumber(transfer.totalFees)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>APR:</span>
                      <span className="font-mono">{transfer.newAPR.toFixed(2)}%</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Total Savings */}
              <div className="mt-4 p-3 bg-base-200/50 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Total Savings:</span>
                  <span className={`font-mono text-lg font-bold ${transfer.totalSavings > 0 ? 'text-success' : 'text-error'}`}>
                    ₹{formatNumber(transfer.totalSavings)}
                  </span>
                </div>
                <div className="flex justify-between items-center mt-1">
                  <span className="text-sm">Time Saved:</span>
                  <span className="font-mono text-sm">{transfer.timeSaved} months</span>
                </div>
              </div>
            </div>
          </div>

          {/* Charts Section */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <div className="flex justify-between items-center mb-4">
                <h3 className="card-title text-base">Visual Analysis</h3>
                <div className="flex gap-1">
                  <button
                    onClick={() => handleChartSwitch('comparison')}
                    className={`btn btn-xs ${activeChart === 'comparison' ? 'btn-primary' : 'btn-ghost'}`}
                    disabled={isChartLoading}
                  >
                    Comparison
                  </button>
                  <button
                    onClick={() => handleChartSwitch('savings')}
                    className={`btn btn-xs ${activeChart === 'savings' ? 'btn-primary' : 'btn-ghost'}`}
                    disabled={isChartLoading}
                  >
                    Savings
                  </button>
                  <button
                    onClick={() => handleChartSwitch('breakdown')}
                    className={`btn btn-xs ${activeChart === 'breakdown' ? 'btn-primary' : 'btn-ghost'}`}
                    disabled={isChartLoading}
                  >
                    Breakdown
                  </button>
                </div>
              </div>
              
              <div className="h-64">
                {isChartLoading ? (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center">
                      <div className="loading loading-spinner loading-lg text-primary mb-2"></div>
                      <p className="text-sm text-base-content/60">Preparing chart...</p>
                    </div>
                  </div>
                ) : (
                  <>
                    {activeChart === 'comparison' && chartData.comparison.length > 0 && (
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData.comparison}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" />
                          <YAxis />
                          <Tooltip formatter={(value, name) => [
                            name === 'Total Interest' ? `₹${formatNumber(Number(value))}` : `${value} months`,
                            name
                          ]} />
                          <Legend />
                          <Bar dataKey="Total Interest" fill="#8884d8" />
                          <Bar dataKey="Payoff Time" fill="#82ca9d" />
                        </BarChart>
                      </ResponsiveContainer>
                    )}
                    {activeChart === 'savings' && chartData.savings.length > 0 && (
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={chartData.savings}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="month" />
                          <YAxis />
                          <Tooltip formatter={(value) => `₹${formatNumber(Number(value))}`} />
                          <Legend />
                          <Line type="monotone" dataKey="Current Interest" stroke="#ef4444" activeDot={{ r: 8 }} />
                          <Line type="monotone" dataKey="New Interest" stroke="#10b981" activeDot={{ r: 8 }} />
                          <Line type="monotone" dataKey="Monthly Savings" stroke="#3b82f6" activeDot={{ r: 8 }} />
                        </LineChart>
                      </ResponsiveContainer>
                    )}
                    {activeChart === 'breakdown' && chartData.breakdown.length > 0 && (
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={chartData.breakdown}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                            label={({ name, value }) => `${name}: ₹${formatNumber(value)}`}
                          >
                            {chartData.breakdown.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.fill} />
                            ))}
                          </Pie>
                          <Tooltip formatter={(value) => `₹${formatNumber(Number(value))}`} />
                        </PieChart>
                      </ResponsiveContainer>
                    )}
                  </>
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
              <h3 className="card-title text-base">Monthly Breakdown</h3>
              <button
                onClick={() => copyToClipboard(
                  monthlyBreakdown.slice(0, 24).map(item => 
                    `Month ${item.month}: Current ₹${formatNumber(item.currentInterest)}, New ₹${formatNumber(item.newInterest)}, Savings ₹${formatNumber(item.savings)}`
                  ).join('\n'),
                  'breakdown'
                )}
                className="btn btn-outline btn-sm"
              >
                {copied === "breakdown" ? "Copied!" : "Copy Breakdown"}
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Month</th>
                    <th>Current Interest</th>
                    <th>New Interest</th>
                    <th>Monthly Savings</th>
                    <th>Current Balance</th>
                    <th>New Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {monthlyBreakdown.slice(0, 24).map((item) => (
                    <tr key={item.month}>
                      <td className="font-mono">{item.month}</td>
                      <td className="font-mono text-error">₹{formatNumber(item.currentInterest)}</td>
                      <td className="font-mono text-success">₹{formatNumber(item.newInterest)}</td>
                      <td className={`font-mono font-bold ${item.savings > 0 ? 'text-success' : 'text-error'}`}>
                        ₹{formatNumber(item.savings)}
                      </td>
                      <td className="font-mono">₹{formatNumber(item.currentBalance)}</td>
                      <td className="font-mono">₹{formatNumber(item.newBalance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
      
      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">Balance Transfer Strategy</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Balance transfers can be an effective debt management strategy when used wisely. They allow you to move high-interest debt to a card with a lower promotional rate, potentially saving hundreds or thousands in interest charges.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">When to Consider:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• High-interest credit card debt</li>
                  <li>• Good credit score (650+)</li>
                  <li>• Ability to pay off during promo period</li>
                  <li>• Transfer fee potential savings</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Key Considerations:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Transfer fees (3-5% typical)</li>
                  <li>• Promotional period length</li>
                  <li>• Post-promo APR rate</li>
                  <li>• Credit score impact</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* FAQ Section */}</div>
  );
} 
