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

interface Debt {
  id: string;
  name: string;
  balance: number;
  interestRate: number;
  minimumPayment: number;
  type: 'credit-card' | 'personal-loan' | 'car-loan' | 'student-loan' | 'other';
}

interface PaymentPlan {
  name: string;
  totalPayments: number;
  totalInterest: number;
  monthsToPayoff: number;
  monthlyPayment: number;
  savings: number;
  payoffOrder: string[];
}

interface MonthlyBreakdown {
  month: number;
  snowballPayment: number;
  avalanchePayment: number;
  snowballRemaining: number;
  avalancheRemaining: number;
}

export default function DebtSnowballCalculator() {
  const [debts, setDebts] = useState<Debt[]>([
    {
      id: '1',
      name: 'Credit Card 1',
      balance: 5000,
      interestRate: 18.99,
      minimumPayment: 150,
      type: 'credit-card'
    },
    {
      id: '2',
      name: 'Personal Loan',
      balance: 15000,
      interestRate: 12.5,
      minimumPayment: 300,
      type: 'personal-loan'
    },
    {
      id: '3',
      name: 'Car Loan',
      balance: 25000,
      interestRate: 6.5,
      minimumPayment: 500,
      type: 'car-loan'
    }
  ]);

  const [extraPayment, setExtraPayment] = useState(500);
  const [selectedCurrency, setSelectedCurrency] = useState('INR');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);
  const [results, setResults] = useState<{
    snowball: PaymentPlan;
    avalanche: PaymentPlan;
    monthlyBreakdown: MonthlyBreakdown[];
  } | null>(null);

  // Calculate debt payoff using Snowball method (lowest balance first)
  const calculateSnowball = (debts: Debt[], extraPayment: number): PaymentPlan => {
    const sortedDebts = [...debts].sort((a, b) => a.balance - b.balance);
    const payoffOrder = sortedDebts.map(d => d.name);
    
    let totalPayments = 0;
    let totalInterest = 0;
    let monthsToPayoff = 0;
    const remainingDebts = [...debts];
    let currentExtraPayment = extraPayment;
    
    while (remainingDebts.length > 0) {
      monthsToPayoff++;
      const currentDebt = remainingDebts[0]; // Lowest balance
      
      // Calculate interest for current month
      const monthlyInterest = (currentDebt.balance * currentDebt.interestRate) / 12 / 100;
      totalInterest += monthlyInterest;
      
      // Calculate payment for this debt
      const payment = currentDebt.minimumPayment + currentExtraPayment;
      const principalPaid = payment - monthlyInterest;
      
      // Update debt balance
      currentDebt.balance = Math.max(0, currentDebt.balance - principalPaid);
      totalPayments += payment;
      
      // If debt is paid off, move to next debt
      if (currentDebt.balance <= 0) {
        remainingDebts.shift();
        // Add minimum payment to extra payment for next debt
        currentExtraPayment += currentDebt.minimumPayment;
      }
    }
    
    return {
      name: 'Debt Snowball',
      totalPayments,
      totalInterest,
      monthsToPayoff,
      monthlyPayment: debts.reduce((sum, debt) => sum + debt.minimumPayment, 0) + extraPayment,
      savings: 0, // Will be calculated later
      payoffOrder
    };
  };

  // Calculate debt payoff using Avalanche method (highest interest first)
  const calculateAvalanche = (debts: Debt[], extraPayment: number): PaymentPlan => {
    const sortedDebts = [...debts].sort((a, b) => b.interestRate - a.interestRate);
    const payoffOrder = sortedDebts.map(d => d.name);
    
    let totalPayments = 0;
    let totalInterest = 0;
    let monthsToPayoff = 0;
    const remainingDebts = [...debts];
    let currentExtraPayment = extraPayment;
    
    while (remainingDebts.length > 0) {
      monthsToPayoff++;
      const currentDebt = remainingDebts[0]; // Highest interest rate
      
      // Calculate interest for current month
      const monthlyInterest = (currentDebt.balance * currentDebt.interestRate) / 12 / 100;
      totalInterest += monthlyInterest;
      
      // Calculate payment for this debt
      const payment = currentDebt.minimumPayment + currentExtraPayment;
      const principalPaid = payment - monthlyInterest;
      
      // Update debt balance
      currentDebt.balance = Math.max(0, currentDebt.balance - principalPaid);
      totalPayments += payment;
      
      // If debt is paid off, move to next debt
      if (currentDebt.balance <= 0) {
        remainingDebts.shift();
        // Add minimum payment to extra payment for next debt
        currentExtraPayment += currentDebt.minimumPayment;
      }
    }
    
    return {
      name: 'Debt Avalanche',
      totalPayments,
      totalInterest,
      monthsToPayoff,
      monthlyPayment: debts.reduce((sum, debt) => sum + debt.minimumPayment, 0) + extraPayment,
      savings: 0, // Will be calculated later
      payoffOrder
    };
  };

  // Calculate monthly breakdown for comparison
  const calculateMonthlyBreakdown = (debts: Debt[], extraPayment: number): MonthlyBreakdown[] => {
    const breakdown: MonthlyBreakdown[] = [];
    const maxMonths = Math.max(
      calculateSnowball(debts, extraPayment).monthsToPayoff,
      calculateAvalanche(debts, extraPayment).monthsToPayoff
    );
    
    for (let month = 1; month <= maxMonths; month++) {
      // Calculate remaining debt for both methods at this month
      const snowballRemaining = calculateRemainingAtMonth(debts, extraPayment, month, 'snowball');
      const avalancheRemaining = calculateRemainingAtMonth(debts, extraPayment, month, 'avalanche');
      
      breakdown.push({
        month,
        snowballPayment: debts.reduce((sum, debt) => sum + debt.minimumPayment, 0) + extraPayment,
        avalanchePayment: debts.reduce((sum, debt) => sum + debt.minimumPayment, 0) + extraPayment,
        snowballRemaining,
        avalancheRemaining
      });
    }
    
    return breakdown;
  };

  // Helper function to calculate remaining debt at specific month
  const calculateRemainingAtMonth = (debts: Debt[], extraPayment: number, targetMonth: number, method: 'snowball' | 'avalanche'): number => {
    const sortedDebts = method === 'snowball' 
      ? [...debts].sort((a, b) => a.balance - b.balance)
      : [...debts].sort((a, b) => b.interestRate - a.interestRate);
    
    const remainingDebts = sortedDebts.map(d => ({ ...d }));
    let currentExtraPayment = extraPayment;
    
    for (let month = 1; month <= targetMonth; month++) {
      if (remainingDebts.length === 0) break;
      
      const currentDebt = remainingDebts[0];
      const monthlyInterest = (currentDebt.balance * currentDebt.interestRate) / 12 / 100;
      const payment = currentDebt.minimumPayment + currentExtraPayment;
      const principalPaid = payment - monthlyInterest;
      
      currentDebt.balance = Math.max(0, currentDebt.balance - principalPaid);
      
      if (currentDebt.balance <= 0) {
        remainingDebts.shift();
        currentExtraPayment += currentDebt.minimumPayment;
      }
    }
    
    return remainingDebts.reduce((sum, debt) => sum + debt.balance, 0);
  };

  // Calculate results
  const calculateResults = () => {
    const snowball = calculateSnowball(debts, extraPayment);
    const avalanche = calculateAvalanche(debts, extraPayment);
    const monthlyBreakdown = calculateMonthlyBreakdown(debts, extraPayment);
    
    // Calculate savings
    const totalDebt = debts.reduce((sum, debt) => sum + debt.balance, 0);
    const minimumOnlyPayments = debts.reduce((sum, debt) => {
      const monthlyInterest = (debt.balance * debt.interestRate) / 12 / 100;
      return sum + (debt.minimumPayment - monthlyInterest);
    }, 0);
    
    const minimumOnlyMonths = Math.ceil(totalDebt / minimumOnlyPayments);
    const minimumOnlyInterest = (minimumOnlyMonths * debts.reduce((sum, debt) => sum + debt.minimumPayment, 0)) - totalDebt;
    
    snowball.savings = minimumOnlyInterest - snowball.totalInterest;
    avalanche.savings = minimumOnlyInterest - avalanche.totalInterest;
    
    setResults({ snowball, avalanche, monthlyBreakdown });
    setIsCalculated(true);
  };

  // Add new debt
  const addDebt = () => {
    const newDebt: Debt = {
      id: Date.now().toString(),
      name: `Debt ${debts.length + 1}`,
      balance: 0,
      interestRate: 0,
      minimumPayment: 0,
      type: 'other'
    };
    setDebts([...debts, newDebt]);
  };

  // Remove debt
  const removeDebt = (id: string) => {
    setDebts(debts.filter(debt => debt.id !== id));
  };

  // Update debt
  const updateDebt = (id: string, field: keyof Debt, value: any) => {
    setDebts(debts.map(debt => 
      debt.id === id ? { ...debt, [field]: value } : debt
    ));
  };

  // Clear all
  const clearAll = () => {
    setDebts([]);
    setExtraPayment(0);
    setResults(null);
    setIsCalculated(false);
  };

  // Copy results
  const copyResults = () => {
    if (!results) return;
    
    const text = `Debt Payoff Comparison:
    
Snowball Method:
- Total Payments: ${getCurrencySymbol(selectedCurrency)}${results.snowball.totalPayments.toLocaleString()}
- Total Interest: ${getCurrencySymbol(selectedCurrency)}${results.snowball.totalInterest.toLocaleString()}
- Months to Payoff: ${results.snowball.monthsToPayoff}
- Interest Savings: ${getCurrencySymbol(selectedCurrency)}${results.snowball.savings.toLocaleString()}

Avalanche Method:
- Total Payments: ${getCurrencySymbol(selectedCurrency)}${results.avalanche.totalPayments.toLocaleString()}
- Total Interest: ${getCurrencySymbol(selectedCurrency)}${results.avalanche.totalInterest.toLocaleString()}
- Months to Payoff: ${results.avalanche.monthsToPayoff}
- Interest Savings: ${getCurrencySymbol(selectedCurrency)}${results.avalanche.savings.toLocaleString()}`;
    
    navigator.clipboard.writeText(text);
  };

  // Prepare chart data
  const comparisonData = results ? [
    {
      name: 'Snowball',
      totalPayments: results.snowball.totalPayments,
      totalInterest: results.snowball.totalInterest,
      monthsToPayoff: results.snowball.monthsToPayoff,
      savings: results.snowball.savings
    },
    {
      name: 'Avalanche',
      totalPayments: results.avalanche.totalPayments,
      totalInterest: results.avalanche.totalInterest,
      monthsToPayoff: results.avalanche.monthsToPayoff,
      savings: results.avalanche.savings
    }
  ] : [];

  const COLORS = ['#0088FE', '#FF8042', '#FFBB28', '#00C49F'];

  return (
    <div className="space-y-3">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            {/* Extra Payment */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Extra Monthly Payment</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={extraPayment}
                onChange={(e) => setExtraPayment(Number(e.target.value))}
                placeholder="Enter extra payment amount"
                className="input input-bordered w-full"
                min="0"
                step="100"
              />
              <AmountInWords amount={extraPayment} currency={selectedCurrency} />
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Additional amount you can pay towards debt each month
                </span>
              </div>
            </div>

            {/* Currency Selector */}
            <CurrencySelector
              selectedCurrency={selectedCurrency}
              onCurrencyChange={setSelectedCurrency}
            />

            {/* Debts Section */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Your Debts</h3>
                <button
                  onClick={addDebt}
                  className="btn btn-primary btn-sm"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  Add Debt
                </button>
              </div>

              {debts.map((debt, index) => (
                <div key={debt.id} className="card bg-base-200/50">
                  <div className="card-body space-y-3">
                    <div className="flex justify-between items-center">
                      <h4 className="font-medium">Debt {index + 1}</h4>
                      <button
                        onClick={() => removeDebt(debt.id)}
                        className="btn btn-ghost btn-xs text-error"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="form-control">
                        <label className="label">
                          <span className="label-text text-sm mr-2 ">Debt Name</span>
                        </label>
                        <input
                          type="text"
                          value={debt.name}
                          onChange={(e) => updateDebt(debt.id, 'name', e.target.value)}
                          className="input input-bordered input-sm"
                          placeholder="e.g., Credit Card 1"
                        />
                      </div>

                      <div className="form-control">
                        <label className="label">
                          <span className="label-text text-sm mr-2">Type</span>
                        </label>
                        <select
                          value={debt.type}
                          onChange={(e) => updateDebt(debt.id, 'type', e.target.value)}
                          className="select select-bordered select-sm"
                        >
                          <option value="credit-card">Credit Card</option>
                          <option value="personal-loan">Personal Loan</option>
                          <option value="car-loan">Car Loan</option>
                          <option value="student-loan">Student Loan</option>
                          <option value="other">Other</option>
                        </select>
                      </div>

                      <div className="form-control">
                        <label className="label">
                          <span className="label-text text-sm mr-2">Balance</span>
                        </label>
                        <input
                          type="number"
                          value={debt.balance}
                          onChange={(e) => updateDebt(debt.id, 'balance', Number(e.target.value))}
                          className="input input-bordered input-sm"
                          placeholder="0"
                          min="0"
                          step="100"
                        />
                      </div>

                      <div className="form-control">
                        <label className="label">
                          <span className="label-text text-sm mr-2">Interest Rate (%)</span>
                        </label>
                        <input
                          type="number"
                          value={debt.interestRate}
                          onChange={(e) => updateDebt(debt.id, 'interestRate', Number(e.target.value))}
                          className="input input-bordered input-sm"
                          placeholder="0"
                          min="0"
                          max="50"
                          step="0.1"
                        />
                      </div>

                      <div className="form-control">
                        <label className="label">
                          <span className="label-text text-sm mr-2">Minimum Payment</span>
                        </label>
                        <input
                          type="number"
                          value={debt.minimumPayment}
                          onChange={(e) => updateDebt(debt.id, 'minimumPayment', Number(e.target.value))}
                          className="input input-bordered input-sm"
                          placeholder="0"
                          min="0"
                          step="10"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {debts.length === 0 && (
                <div className="text-center py-8 text-base-content/60">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto mb-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <p>No debts added yet. Click "Add Debt" to get started.</p>
                </div>
              )}
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={copyResults}
                disabled={!isCalculated}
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
          </div>
        </div>

        {/* Results Section - Right Side */}
        <div className="space-y-3">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button
                onClick={calculateResults}
                className="btn btn-primary w-full btn-lg"
                disabled={debts.length === 0 || extraPayment <= 0 || debts.some(d => d.balance <= 0 || d.interestRate <= 0 || d.minimumPayment <= 0)}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Compare Methods
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Add your debts and extra payment, then click Compare to see results
                </p>
              )}
            </div>
          </div>

          {/* Results Summary - Only show when calculated */}
          {isCalculated && results && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Comparison Results</h3>
                <div className="space-y-4">
                  {/* Snowball Method */}
                  <div className="card bg-primary/10 border border-primary/20">
                    <div className="card-body p-4">
                      <h4 className="font-semibold text-primary mb-2">Debt Snowball Method</h4>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div>
                          <span className="text-base-content/70">Total Payments:</span>
                          <div className="font-semibold">{getCurrencySymbol(selectedCurrency)}{results.snowball.totalPayments.toLocaleString()}</div>
                        </div>
                        <div>
                          <span className="text-base-content/70">Total Interest:</span>
                          <div className="font-semibold">{getCurrencySymbol(selectedCurrency)}{results.snowball.totalInterest.toLocaleString()}</div>
                        </div>
                        <div>
                          <span className="text-base-content/70">Months to Payoff:</span>
                          <div className="font-semibold">{results.snowball.monthsToPayoff}</div>
                        </div>
                        <div>
                          <span className="text-base-content/70">Interest Savings:</span>
                          <div className="font-semibold text-success">{getCurrencySymbol(selectedCurrency)}{results.snowball.savings.toLocaleString()}</div>
                        </div>
                      </div>
                      <div className="mt-2">
                        <span className="text-xs text-base-content/60">Payoff Order:</span>
                        <div className="text-xs font-medium">{results.snowball.payoffOrder.join(' → ')}</div>
                      </div>
                    </div>
                  </div>

                  {/* Avalanche Method */}
                  <div className="card bg-warning/10 border border-warning/20">
                    <div className="card-body p-4">
                      <h4 className="font-semibold text-warning mb-2">Debt Avalanche Method</h4>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div>
                          <span className="text-base-content/70">Total Payments:</span>
                          <div className="font-semibold">{getCurrencySymbol(selectedCurrency)}{results.avalanche.totalPayments.toLocaleString()}</div>
                        </div>
                        <div>
                          <span className="text-base-content/70">Total Interest:</span>
                          <div className="font-semibold">{getCurrencySymbol(selectedCurrency)}{results.avalanche.totalInterest.toLocaleString()}</div>
                        </div>
                        <div>
                          <span className="text-base-content/70">Months to Payoff:</span>
                          <div className="font-semibold">{results.avalanche.monthsToPayoff}</div>
                        </div>
                        <div>
                          <span className="text-base-content/70">Interest Savings:</span>
                          <div className="font-semibold text-success">{getCurrencySymbol(selectedCurrency)}{results.avalanche.savings.toLocaleString()}</div>
                        </div>
                      </div>
                      <div className="mt-2">
                        <span className="text-xs text-base-content/60">Payoff Order:</span>
                        <div className="text-xs font-medium">{results.avalanche.payoffOrder.join(' → ')}</div>
                      </div>
                    </div>
                  </div>

                  {/* Recommendation */}
                  <div className="alert alert-info">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    <div>
                      <h3 className="font-bold">Recommendation</h3>
                      <div className="text-xs">
                        {results.avalanche.totalInterest < results.snowball.totalInterest ? (
                          <span>
                            <strong>Debt Avalanche</strong> saves {getCurrencySymbol(selectedCurrency)}{(results.snowball.totalInterest - results.avalanche.totalInterest).toLocaleString()} more in interest.
                          </span>
                        ) : (
                          <span>
                            <strong>Debt Snowball</strong> saves {getCurrencySymbol(selectedCurrency)}{(results.avalanche.totalInterest - results.snowball.totalInterest).toLocaleString()} more in interest.
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section - Only show when calculated */}
          {isCalculated && results && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Visual Comparison</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={comparisonData}
                      margin={{
                        top: 20,
                        right: 30,
                        left: 20,
                        bottom: 5,
                      }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis 
                        tickFormatter={(value) => `${getCurrencySymbol(selectedCurrency)}${(value / 1000).toFixed(0)}k`}
                      />
                      <Tooltip 
                        formatter={(value) => [`${getCurrencySymbol(selectedCurrency)}${Number(value).toLocaleString()}`, '']}
                      />
                      <Legend />
                      <Bar dataKey="totalInterest" fill="#FF8042" name="Total Interest" />
                      <Bar dataKey="savings" fill="#00C49F" name="Interest Savings" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {/* Monthly Progress Chart */}
          {isCalculated && results && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Monthly Progress Comparison</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={results.monthlyBreakdown.slice(0, 24)} // Show first 24 months
                      margin={{
                        top: 5,
                        right: 30,
                        left: 20,
                        bottom: 5,
                      }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis 
                        tickFormatter={(value) => `${getCurrencySymbol(selectedCurrency)}${(value / 1000).toFixed(0)}k`}
                      />
                      <Tooltip 
                        formatter={(value) => [`${getCurrencySymbol(selectedCurrency)}${Number(value).toLocaleString()}`, '']}
                      />
                      <Legend />
                      <Line type="monotone" dataKey="snowballRemaining" stroke="#0088FE" strokeWidth={2} name="Snowball Remaining" />
                      <Line type="monotone" dataKey="avalancheRemaining" stroke="#FF8042" strokeWidth={2} name="Avalanche Remaining" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
