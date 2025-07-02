"use client";

import { useState, useEffect } from 'react';
import { getToolById } from "@/tools-categories";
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
import CurrencySelector from "@/components/CurrencySelector";
import { getCurrencySymbol } from "@/app/components/utils/currencyUtils";

interface IncomeSource {
  id: string;
  name: string;
  amount: number;
  frequency: 'monthly' | 'weekly' | 'bi-weekly' | 'annual';
}

interface DebtObligation {
  id: string;
  name: string;
  amount: number;
  frequency: 'monthly' | 'weekly' | 'bi-weekly' | 'annual';
  type: 'mortgage' | 'auto-loan' | 'personal-loan' | 'credit-card' | 'student-loan' | 'other';
}

interface DTIAnalysis {
  totalMonthlyIncome: number;
  totalMonthlyDebt: number;
  dtiRatio: number;
  frontEndRatio: number;
  backEndRatio: number;
  category: 'excellent' | 'good' | 'fair' | 'poor' | 'very-poor';
  recommendations: string[];
  maxRecommendedDebt: number;
  availableForNewDebt: number;
}

export default function DebtToIncomeCalculator() {
  const [incomeSources, setIncomeSources] = useState<IncomeSource[]>([
    {
      id: '1',
      name: 'Primary Job',
      amount: 75000,
      frequency: 'monthly'
    },
    {
      id: '2',
      name: 'Side Business',
      amount: 15000,
      frequency: 'monthly'
    }
  ]);

  const [debtObligations, setDebtObligations] = useState<DebtObligation[]>([
    {
      id: '1',
      name: 'Home Loan EMI',
      amount: 25000,
      frequency: 'monthly',
      type: 'mortgage'
    },
    {
      id: '2',
      name: 'Car Loan EMI',
      amount: 8000,
      frequency: 'monthly',
      type: 'auto-loan'
    },
    {
      id: '3',
      name: 'Credit Card Payments',
      amount: 5000,
      frequency: 'monthly',
      type: 'credit-card'
    }
  ]);

  const [analysis, setAnalysis] = useState<DTIAnalysis>({
    totalMonthlyIncome: 0,
    totalMonthlyDebt: 0,
    dtiRatio: 0,
    frontEndRatio: 0,
    backEndRatio: 0,
    category: 'excellent',
    recommendations: [],
    maxRecommendedDebt: 0,
    availableForNewDebt: 0
  });

  const [copied, setCopied] = useState<null | 'summary' | 'analysis'>(null);
  const [activeChart, setActiveChart] = useState<'dti' | 'breakdown' | 'recommendations'>('dti');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState('INR');

  // Convert different frequencies to monthly amounts
  const convertToMonthly = (amount: number, frequency: string): number => {
    switch (frequency) {
      case 'monthly':
        return amount;
      case 'weekly':
        return amount * 4.33; // Average weeks per month
      case 'bi-weekly':
        return amount * 2.17; // Average bi-weekly periods per month
      case 'annual':
        return amount / 12;
      default:
        return amount;
    }
  };

  // Calculate DTI analysis
  const calculateDTI = () => {
    const totalMonthlyIncome = incomeSources.reduce((sum, income) => 
      sum + convertToMonthly(income.amount, income.frequency), 0
    );

    const totalMonthlyDebt = debtObligations.reduce((sum, debt) => 
      sum + convertToMonthly(debt.amount, debt.frequency), 0
    );

    const dtiRatio = totalMonthlyIncome > 0 ? (totalMonthlyDebt / totalMonthlyIncome) * 100 : 0;
    
    // Calculate front-end ratio (housing expenses only)
    const housingDebt = debtObligations
      .filter(debt => debt.type === 'mortgage')
      .reduce((sum, debt) => sum + convertToMonthly(debt.amount, debt.frequency), 0);
    const frontEndRatio = totalMonthlyIncome > 0 ? (housingDebt / totalMonthlyIncome) * 100 : 0;
    
    // Calculate back-end ratio (all debt)
    const backEndRatio = dtiRatio;

    // Determine category
    let category: DTIAnalysis['category'] = 'excellent';
    if (dtiRatio <= 20) category = 'excellent';
    else if (dtiRatio <= 30) category = 'good';
    else if (dtiRatio <= 40) category = 'fair';
    else if (dtiRatio <= 50) category = 'poor';
    else category = 'very-poor';

    // Generate recommendations
    const recommendations = [];
    if (dtiRatio > 43) {
      recommendations.push("Your DTI ratio is above the recommended maximum of 43%. Consider reducing debt or increasing income.");
    }
    if (frontEndRatio > 28) {
      recommendations.push("Your housing expenses exceed 28% of income. Consider refinancing or downsizing.");
    }
    if (dtiRatio > 36) {
      recommendations.push("You may face challenges qualifying for new loans. Focus on debt reduction.");
    }
    if (dtiRatio <= 20) {
      recommendations.push("Excellent DTI ratio! You have strong financial health and borrowing capacity.");
    }
    if (dtiRatio <= 30) {
      recommendations.push("Good DTI ratio. You have room for additional debt if needed.");
    }

    const maxRecommendedDebt = totalMonthlyIncome * 0.43; // 43% is the recommended maximum
    const availableForNewDebt = Math.max(0, maxRecommendedDebt - totalMonthlyDebt);

    setAnalysis({
      totalMonthlyIncome,
      totalMonthlyDebt,
      dtiRatio,
      frontEndRatio,
      backEndRatio,
      category,
      recommendations,
      maxRecommendedDebt,
      availableForNewDebt
    });
    
    setIsCalculated(true);
  };

  // Auto-calculate when inputs change
  useEffect(() => {
    calculateDTI();
  }, [incomeSources, debtObligations]);

  // Add new income source
  const addIncomeSource = () => {
    const newIncome: IncomeSource = {
      id: Date.now().toString(),
      name: `Income Source ${incomeSources.length + 1}`,
      amount: 0,
      frequency: 'monthly'
    };
    setIncomeSources([...incomeSources, newIncome]);
  };

  // Update income source
  const updateIncomeSource = (id: string, field: keyof IncomeSource, value: string | number) => {
    setIncomeSources(incomeSources.map(income => 
      income.id === id ? { ...income, [field]: value } : income
    ));
  };

  // Remove income source
  const removeIncomeSource = (id: string) => {
    setIncomeSources(incomeSources.filter(income => income.id !== id));
  };

  // Add new debt obligation
  const addDebtObligation = () => {
    const newDebt: DebtObligation = {
      id: Date.now().toString(),
      name: `Debt ${debtObligations.length + 1}`,
      amount: 0,
      frequency: 'monthly',
      type: 'other'
    };
    setDebtObligations([...debtObligations, newDebt]);
  };

  // Update debt obligation
  const updateDebtObligation = (id: string, field: keyof DebtObligation, value: string | number) => {
    setDebtObligations(debtObligations.map(debt => 
      debt.id === id ? { ...debt, [field]: value } : debt
    ));
  };

  // Remove debt obligation
  const removeDebtObligation = (id: string) => {
    setDebtObligations(debtObligations.filter(debt => debt.id !== id));
  };

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'analysis') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Clear all data
  const clearAll = () => {
    setIncomeSources([
      {
        id: '1',
        name: 'Primary Job',
        amount: 0,
        frequency: 'monthly'
      }
    ]);
    setDebtObligations([
      {
        id: '1',
        name: 'Home Loan EMI',
        amount: 0,
        frequency: 'monthly',
        type: 'mortgage'
      }
    ]);
    setIsCalculated(false);
  };

  // Generate summary text
  const generateSummary = () => {
    return `Debt-to-Income Ratio Calculator Summary

MONTHLY INCOME:
${incomeSources.map(income => `- ${income.name}: ${getCurrencySymbol(selectedCurrency)}${convertToMonthly(income.amount, income.frequency).toLocaleString()}`).join('\n')}
Total Monthly Income: ${getCurrencySymbol(selectedCurrency)}${analysis.totalMonthlyIncome.toLocaleString()}

MONTHLY DEBT OBLIGATIONS:
${debtObligations.map(debt => `- ${debt.name}: ${getCurrencySymbol(selectedCurrency)}${convertToMonthly(debt.amount, debt.frequency).toLocaleString()}`).join('\n')}
Total Monthly Debt: ${getCurrencySymbol(selectedCurrency)}${analysis.totalMonthlyDebt.toLocaleString()}

DTI ANALYSIS:
- Debt-to-Income Ratio: ${analysis.dtiRatio.toFixed(1)}%
- Front-End Ratio (Housing): ${analysis.frontEndRatio.toFixed(1)}%
- Back-End Ratio (All Debt): ${analysis.backEndRatio.toFixed(1)}%
- Category: ${analysis.category.charAt(0).toUpperCase() + analysis.category.slice(1)}

RECOMMENDATIONS:
${analysis.recommendations.join('\n')}

AVAILABLE FOR NEW DEBT: ${getCurrencySymbol(selectedCurrency)}${analysis.availableForNewDebt.toLocaleString()}`;
  };

  // Chart data
  const dtiChartData = [
    { name: 'Income', value: analysis.totalMonthlyIncome, color: '#22c55e' },
    { name: 'Debt', value: analysis.totalMonthlyDebt, color: '#ef4444' },
    { name: 'Available', value: analysis.availableForNewDebt, color: '#3b82f6' }
  ];

  const breakdownChartData = debtObligations.map(debt => ({
    name: debt.name,
    amount: convertToMonthly(debt.amount, debt.frequency)
  }));

  const recommendationsChartData = [
    { name: 'Current DTI', value: analysis.dtiRatio, color: analysis.dtiRatio > 43 ? '#ef4444' : '#22c55e' },
    { name: 'Recommended Max', value: 43 - analysis.dtiRatio, color: '#3b82f6' },
    { name: 'Available', value: analysis.availableForNewDebt / analysis.totalMonthlyIncome * 100, color: '#22c55e' }
  ];

  const tool = getToolById('debt-to-income-ratio-calculator');

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'excellent': return 'text-success';
      case 'good': return 'text-info';
      case 'fair': return 'text-warning';
      case 'poor': return 'text-error';
      case 'very-poor': return 'text-error';
      default: return 'text-base-content';
    }
  };

  const getCategoryBadge = (category: string) => {
    switch (category) {
      case 'excellent': return 'badge badge-success';
      case 'good': return 'badge badge-info';
      case 'fair': return 'badge badge-warning';
      case 'poor': return 'badge badge-error';
      case 'very-poor': return 'badge badge-error';
      default: return 'badge badge-neutral';
    }
  };

  return (
    <div className="space-y-3 mx-auto">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            {/* Income Sources */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Income Sources</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              
              <div className="space-y-3">
                {incomeSources.map((income, index) => (
                  <div key={income.id} className="card bg-base-200/50 shadow-xs">
                    <div className="card-body p-4">
                      <div className="flex justify-between items-center mb-3">
                        <h3 className="font-medium text-base-content">Income {index + 1}</h3>
                        {incomeSources.length > 1 && (
                          <button
                            onClick={() => removeIncomeSource(income.id)}
                            className="btn btn-ghost btn-xs text-error"
                          >
                            ✕
                          </button>
                        )}
                      </div>
                      
                      <div className="space-y-3">
                        <input
                          type="text"
                          value={income.name}
                          onChange={(e) => updateIncomeSource(income.id, 'name', e.target.value)}
                          className="input input-bordered w-full"
                          placeholder="Income source name"
                        />
                        
                        <input
                          type="number"
                          value={income.amount}
                          onChange={(e) => updateIncomeSource(income.id, 'amount', Number(e.target.value))}
                          className="input input-bordered w-full"
                          placeholder="Amount"
                          min="0"
                        />
                        
                        <select
                          value={income.frequency}
                          onChange={(e) => updateIncomeSource(income.id, 'frequency', e.target.value as any)}
                          className="select select-bordered w-full"
                        >
                          <option value="monthly">Monthly</option>
                          <option value="weekly">Weekly</option>
                          <option value="bi-weekly">Bi-weekly</option>
                          <option value="annual">Annual</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
                
                <button
                  onClick={addIncomeSource}
                  className="btn btn-outline btn-sm w-full"
                >
                  + Add Income Source
                </button>
              </div>
            </div>

            {/* Debt Obligations */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Debt Obligations</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              
              <div className="space-y-3">
                {debtObligations.map((debt, index) => (
                  <div key={debt.id} className="card bg-base-200/50 shadow-xs">
                    <div className="card-body p-4">
                      <div className="flex justify-between items-center mb-3">
                        <h3 className="font-medium text-base-content">Debt {index + 1}</h3>
                        {debtObligations.length > 1 && (
                          <button
                            onClick={() => removeDebtObligation(debt.id)}
                            className="btn btn-ghost btn-xs text-error"
                          >
                            ✕
                          </button>
                        )}
                      </div>
                      
                      <div className="space-y-3">
                        <input
                          type="text"
                          value={debt.name}
                          onChange={(e) => updateDebtObligation(debt.id, 'name', e.target.value)}
                          className="input input-bordered w-full"
                          placeholder="Debt name"
                        />
                        
                        <input
                          type="number"
                          value={debt.amount}
                          onChange={(e) => updateDebtObligation(debt.id, 'amount', Number(e.target.value))}
                          className="input input-bordered w-full"
                          placeholder="Payment amount"
                          min="0"
                        />
                        
                        <select
                          value={debt.frequency}
                          onChange={(e) => updateDebtObligation(debt.id, 'frequency', e.target.value as any)}
                          className="select select-bordered w-full"
                        >
                          <option value="monthly">Monthly</option>
                          <option value="weekly">Weekly</option>
                          <option value="bi-weekly">Bi-weekly</option>
                          <option value="annual">Annual</option>
                        </select>
                        
                        <select
                          value={debt.type}
                          onChange={(e) => updateDebtObligation(debt.id, 'type', e.target.value as any)}
                          className="select select-bordered w-full"
                        >
                          <option value="mortgage">Mortgage/Home Loan</option>
                          <option value="auto-loan">Auto Loan</option>
                          <option value="personal-loan">Personal Loan</option>
                          <option value="credit-card">Credit Card</option>
                          <option value="student-loan">Student Loan</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
                
                <button
                  onClick={addDebtObligation}
                  className="btn btn-outline btn-sm w-full"
                >
                  + Add Debt Obligation
                </button>
              </div>
            </div>

            {/* Currency Selector */}
            <CurrencySelector
              selectedCurrency={selectedCurrency}
              onCurrencyChange={setSelectedCurrency}
            />

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(generateSummary(), 'summary')}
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

            {/* Advanced Options */}
            <div className="form-control">
              <button
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="btn btn-ghost btn-sm justify-start"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
                Advanced Analysis
              </button>
            </div>
          </div>
        </div>

        {/* Results Section - Right Side */}
        <div className="space-y-3">
          {/* Calculate Button */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <button
                onClick={calculateDTI}
                className="btn btn-primary w-full btn-lg"
                disabled={incomeSources.length === 0 || debtObligations.length === 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate DTI Ratio
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter income and debt details to see your DTI analysis
                </p>
              )}
            </div>
          </div>

          {/* DTI Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">DTI Analysis</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Monthly Income:</span>
                    <span className="font-bold text-lg text-success">{getCurrencySymbol(selectedCurrency)}{analysis.totalMonthlyIncome.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Monthly Debt:</span>
                    <span className="font-semibold text-error">{getCurrencySymbol(selectedCurrency)}{analysis.totalMonthlyDebt.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">DTI Ratio:</span>
                    <span className="font-semibold text-lg text-primary">{analysis.dtiRatio.toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Category:</span>
                    <span className={`font-semibold ${getCategoryColor(analysis.category)}`}>
                      {analysis.category.charAt(0).toUpperCase() + analysis.category.slice(1)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Available for New Debt:</span>
                    <span className="font-semibold text-info">{getCurrencySymbol(selectedCurrency)}{analysis.availableForNewDebt.toLocaleString()}</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Front-End Ratio:</span>
                    <span className="font-semibold">{analysis.frontEndRatio.toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Back-End Ratio:</span>
                    <span className="font-semibold">{analysis.backEndRatio.toFixed(1)}%</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Recommendations - Only show when calculated */}
          {isCalculated && analysis.recommendations.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Recommendations</h3>
                <div className="space-y-2">
                  {analysis.recommendations.map((rec, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <span className="text-success text-sm mt-0.5">✓</span>
                      <span className="text-sm text-base-content/80">{rec}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Charts - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Visual Analysis</h3>
                
                {/* Chart Tabs */}
                <div className="tabs tabs-boxed mb-4">
                  <button
                    onClick={() => setActiveChart('dti')}
                    className={`tab ${activeChart === 'dti' ? 'tab-active' : ''}`}
                  >
                    DTI Overview
                  </button>
                  <button
                    onClick={() => setActiveChart('breakdown')}
                    className={`tab ${activeChart === 'breakdown' ? 'tab-active' : ''}`}
                  >
                    Debt Breakdown
                  </button>
                  <button
                    onClick={() => setActiveChart('recommendations')}
                    className={`tab ${activeChart === 'recommendations' ? 'tab-active' : ''}`}
                  >
                    Recommendations
                  </button>
                </div>

                {/* Charts */}
                <div className="h-80">
                  {activeChart === 'dti' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={dtiChartData}
                          cx="50%"
                          cy="50%"
                          outerRadius={80}
                          dataKey="value"
                          label={({ name, value }) => `${name}: ${getCurrencySymbol(selectedCurrency)}${value.toLocaleString()}`}
                        >
                          {dtiChartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value: number) => [`${getCurrencySymbol(selectedCurrency)}${value.toLocaleString()}`, 'Amount']} />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'breakdown' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={breakdownChartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis tickFormatter={(value) => `${getCurrencySymbol(selectedCurrency)}${(value / 1000).toFixed(0)}K`} />
                        <Tooltip formatter={(value: number) => [`${getCurrencySymbol(selectedCurrency)}${value.toLocaleString()}`, 'Monthly Payment']} />
                        <Bar dataKey="amount" fill="#ef4444" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'recommendations' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={recommendationsChartData}
                          cx="50%"
                          cy="50%"
                          outerRadius={80}
                          dataKey="value"
                          label={({ name, value }) => `${name}: ${value.toFixed(1)}%`}
                        >
                          {recommendationsChartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value: number) => [`${value.toFixed(1)}%`, 'Percentage']} />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Advanced Analysis - Only show when calculated and advanced is enabled */}
      {isCalculated && showAdvanced && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Advanced Analysis</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* DTI Guidelines */}
              <div>
                <h4 className="font-medium mb-3">DTI Ratio Guidelines</h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center p-2 bg-success/10 rounded">
                    <span className="text-sm">Excellent (0-20%)</span>
                    <span className="text-sm font-medium text-success">Strong borrowing capacity</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-info/10 rounded">
                    <span className="text-sm">Good (21-30%)</span>
                    <span className="text-sm font-medium text-info">Good financial health</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-warning/10 rounded">
                    <span className="text-sm">Fair (31-40%)</span>
                    <span className="text-sm font-medium text-warning">Monitor closely</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-error/10 rounded">
                    <span className="text-sm">Poor (41-50%)</span>
                    <span className="text-sm font-medium text-error">Reduce debt</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-error/20 rounded">
                    <span className="text-sm">Very Poor (50%+)</span>
                    <span className="text-sm font-medium text-error">Immediate action needed</span>
                  </div>
                </div>
              </div>

              {/* Financial Health Score */}
              <div>
                <h4 className="font-medium mb-3">Financial Health Score</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-2 bg-base-200 rounded">
                    <span className="text-sm">Current DTI:</span>
                    <span className={`text-sm font-medium ${getCategoryColor(analysis.category)}`}>{analysis.dtiRatio.toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-base-200 rounded">
                    <span className="text-sm">Recommended Max:</span>
                    <span className="text-sm font-medium">43%</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-base-200 rounded">
                    <span className="text-sm">Available Capacity:</span>
                    <span className="text-sm font-medium">{(43 - analysis.dtiRatio).toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-base-200 rounded">
                    <span className="text-sm">Monthly Available:</span>
                    <span className="text-sm font-medium">{getCurrencySymbol(selectedCurrency)}{analysis.availableForNewDebt.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* About DTI Ratio Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">
            About Debt-to-Income Ratio
          </h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              The Debt-to-Income (DTI) ratio is a key financial metric that measures your monthly debt payments relative to your monthly income. 
              It's used by lenders to assess your ability to manage additional debt and is a crucial factor in loan approval decisions.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Key Components:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Monthly income from all sources</li>
                  <li>• Monthly debt payments</li>
                  <li>• Front-end ratio (housing only)</li>
                  <li>• Back-end ratio (all debt)</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Lender Guidelines:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Conventional loans: 36-43%</li>
                  <li>• FHA loans: 43-50%</li>
                  <li>• VA loans: 41-50%</li>
                  <li>• Personal loans: 40-50%</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 
