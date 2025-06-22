"use client";

import { useState, useEffect } from 'react';
import ToolFAQ from './ToolFAQ';
import { getToolById } from '../tools-categories';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  Filler,
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  Filler
);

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

  // Generate summary text
  const generateSummary = () => {
    return `Debt-to-Income Ratio Calculator Summary

MONTHLY INCOME:
${incomeSources.map(income => `- ${income.name}: ₹${convertToMonthly(income.amount, income.frequency).toLocaleString()}`).join('\n')}
Total Monthly Income: ₹${analysis.totalMonthlyIncome.toLocaleString()}

MONTHLY DEBT OBLIGATIONS:
${debtObligations.map(debt => `- ${debt.name}: ₹${convertToMonthly(debt.amount, debt.frequency).toLocaleString()}`).join('\n')}
Total Monthly Debt: ₹${analysis.totalMonthlyDebt.toLocaleString()}

DTI ANALYSIS:
- Debt-to-Income Ratio: ${analysis.dtiRatio.toFixed(1)}%
- Front-End Ratio (Housing): ${analysis.frontEndRatio.toFixed(1)}%
- Back-End Ratio (All Debt): ${analysis.backEndRatio.toFixed(1)}%
- Category: ${analysis.category.charAt(0).toUpperCase() + analysis.category.slice(1)}

RECOMMENDATIONS:
${analysis.recommendations.join('\n')}

AVAILABLE FOR NEW DEBT: ₹${analysis.availableForNewDebt.toLocaleString()}`;
  };

  // Chart data
  const dtiChartData = {
    labels: ['Income', 'Debt', 'Available'],
    datasets: [
      {
        data: [
          analysis.totalMonthlyIncome,
          analysis.totalMonthlyDebt,
          analysis.availableForNewDebt
        ],
        backgroundColor: [
          'rgba(34, 197, 94, 0.8)',
          'rgba(239, 68, 68, 0.8)',
          'rgba(59, 130, 246, 0.8)'
        ],
        borderColor: [
          'rgba(34, 197, 94, 1)',
          'rgba(239, 68, 68, 1)',
          'rgba(59, 130, 246, 1)'
        ],
        borderWidth: 1
      }
    ]
  };

  const breakdownChartData = {
    labels: debtObligations.map(debt => debt.name),
    datasets: [
      {
        label: 'Monthly Payment (₹)',
        data: debtObligations.map(debt => convertToMonthly(debt.amount, debt.frequency)),
        backgroundColor: debtObligations.map((_, index) => 
          index % 2 === 0 ? 'rgba(239, 68, 68, 0.8)' : 'rgba(245, 158, 11, 0.8)'
        ),
        borderColor: debtObligations.map((_, index) => 
          index % 2 === 0 ? 'rgba(239, 68, 68, 1)' : 'rgba(245, 158, 11, 1)'
        ),
        borderWidth: 1
      }
    ]
  };

  const recommendationsChartData = {
    labels: ['Current DTI', 'Recommended Max', 'Available'],
    datasets: [
      {
        data: [
          analysis.dtiRatio,
          43 - analysis.dtiRatio,
          analysis.availableForNewDebt / analysis.totalMonthlyIncome * 100
        ],
        backgroundColor: [
          analysis.dtiRatio > 43 ? 'rgba(239, 68, 68, 0.8)' : 'rgba(34, 197, 94, 0.8)',
          'rgba(59, 130, 246, 0.8)',
          'rgba(34, 197, 94, 0.8)'
        ],
        borderColor: [
          analysis.dtiRatio > 43 ? 'rgba(239, 68, 68, 1)' : 'rgba(34, 197, 94, 1)',
          'rgba(59, 130, 246, 1)',
          'rgba(34, 197, 94, 1)'
        ],
        borderWidth: 1
      }
    ]
  };

  const tool = getToolById('debt-to-income-ratio-calculator');

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'excellent': return 'text-green-600 bg-green-50';
      case 'good': return 'text-blue-600 bg-blue-50';
      case 'fair': return 'text-yellow-600 bg-yellow-50';
      case 'poor': return 'text-orange-600 bg-orange-50';
      case 'very-poor': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Debt-to-Income Ratio Calculator
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Assess your financial health based on monthly income and debt payments
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input Section */}
          <div className="lg:col-span-1">
            {/* Income Sources */}
            <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Income Sources</h2>
              
              <div className="space-y-4">
                {incomeSources.map((income, index) => (
                  <div key={income.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-center mb-3">
                      <h3 className="font-medium text-gray-900">Income {index + 1}</h3>
                      {incomeSources.length > 1 && (
                        <button
                          onClick={() => removeIncomeSource(income.id)}
                          className="text-red-500 hover:text-red-700"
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
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        placeholder="Income source name"
                      />
                      
                      <input
                        type="number"
                        value={income.amount}
                        onChange={(e) => updateIncomeSource(income.id, 'amount', Number(e.target.value))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        placeholder="Amount"
                      />
                      
                      <select
                        value={income.frequency}
                        onChange={(e) => updateIncomeSource(income.id, 'frequency', e.target.value as any)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      >
                        <option value="monthly">Monthly</option>
                        <option value="weekly">Weekly</option>
                        <option value="bi-weekly">Bi-weekly</option>
                        <option value="annual">Annual</option>
                      </select>
                    </div>
                  </div>
                ))}
                
                <button
                  onClick={addIncomeSource}
                  className="w-full py-2 px-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-gray-400 hover:text-gray-800 transition-colors"
                >
                  + Add Income Source
                </button>
              </div>
            </div>

            {/* Debt Obligations */}
            <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Debt Obligations</h2>
              
              <div className="space-y-4">
                {debtObligations.map((debt, index) => (
                  <div key={debt.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-center mb-3">
                      <h3 className="font-medium text-gray-900">Debt {index + 1}</h3>
                      {debtObligations.length > 1 && (
                        <button
                          onClick={() => removeDebtObligation(debt.id)}
                          className="text-red-500 hover:text-red-700"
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
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        placeholder="Debt name"
                      />
                      
                      <input
                        type="number"
                        value={debt.amount}
                        onChange={(e) => updateDebtObligation(debt.id, 'amount', Number(e.target.value))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        placeholder="Payment amount"
                      />
                      
                      <select
                        value={debt.frequency}
                        onChange={(e) => updateDebtObligation(debt.id, 'frequency', e.target.value as any)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      >
                        <option value="monthly">Monthly</option>
                        <option value="weekly">Weekly</option>
                        <option value="bi-weekly">Bi-weekly</option>
                        <option value="annual">Annual</option>
                      </select>
                      
                      <select
                        value={debt.type}
                        onChange={(e) => updateDebtObligation(debt.id, 'type', e.target.value as any)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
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
                ))}
                
                <button
                  onClick={addDebtObligation}
                  className="w-full py-2 px-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-gray-400 hover:text-gray-800 transition-colors"
                >
                  + Add Debt Obligation
                </button>
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-2">
            {/* DTI Summary */}
            <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">DTI Analysis</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg">
                    <span className="text-gray-700">Total Monthly Income:</span>
                    <span className="font-semibold text-lg text-green-600">₹{analysis.totalMonthlyIncome.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 bg-red-50 rounded-lg">
                    <span className="text-gray-700">Total Monthly Debt:</span>
                    <span className="font-semibold text-lg text-red-600">₹{analysis.totalMonthlyDebt.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
                    <span className="text-gray-700">Available for New Debt:</span>
                    <span className="font-semibold text-lg text-blue-600">₹{analysis.availableForNewDebt.toLocaleString()}</span>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-purple-50 rounded-lg">
                    <span className="text-gray-700">DTI Ratio:</span>
                    <span className="font-semibold text-lg text-purple-600">{analysis.dtiRatio.toFixed(1)}%</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 bg-yellow-50 rounded-lg">
                    <span className="text-gray-700">Front-End Ratio:</span>
                    <span className="font-semibold text-lg text-yellow-600">{analysis.frontEndRatio.toFixed(1)}%</span>
                  </div>
                  
                  <div className={`flex justify-between items-center p-4 rounded-lg ${getCategoryColor(analysis.category)}`}>
                    <span className="text-gray-700">Category:</span>
                    <span className="font-semibold text-lg">{analysis.category.charAt(0).toUpperCase() + analysis.category.slice(1)}</span>
                  </div>
                </div>
              </div>

              {/* Recommendations */}
              {analysis.recommendations.length > 0 && (
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                  <h4 className="font-medium text-gray-900 mb-2">Recommendations:</h4>
                  <ul className="space-y-1">
                    {analysis.recommendations.map((rec, index) => (
                      <li key={index} className="text-sm text-gray-600 flex items-start">
                        <span className="text-emerald-500 mr-2">✓</span>
                        {rec}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Charts */}
            <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
              <div className="flex space-x-4 mb-6">
                <button
                  onClick={() => setActiveChart('dti')}
                  className={`px-4 py-2 rounded-lg ${
                    activeChart === 'dti' 
                      ? 'bg-emerald-500 text-white' 
                      : 'bg-gray-200 text-gray-700'
                  }`}
                >
                  DTI Overview
                </button>
                <button
                  onClick={() => setActiveChart('breakdown')}
                  className={`px-4 py-2 rounded-lg ${
                    activeChart === 'breakdown' 
                      ? 'bg-emerald-500 text-white' 
                      : 'bg-gray-200 text-gray-700'
                  }`}
                >
                  Debt Breakdown
                </button>
                <button
                  onClick={() => setActiveChart('recommendations')}
                  className={`px-4 py-2 rounded-lg ${
                    activeChart === 'recommendations' 
                      ? 'bg-emerald-500 text-white' 
                      : 'bg-gray-200 text-gray-700'
                  }`}
                >
                  Recommendations
                </button>
              </div>

              <div className="h-80">
                {activeChart === 'dti' && (
                  <Doughnut 
                    data={dtiChartData}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: {
                        legend: { position: 'top' },
                        title: { display: true, text: 'Income vs Debt Overview' }
                      }
                    }}
                  />
                )}
                {activeChart === 'breakdown' && (
                  <Bar 
                    data={breakdownChartData}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: {
                        legend: { position: 'top' },
                        title: { display: true, text: 'Monthly Debt Breakdown' }
                      }
                    }}
                  />
                )}
                {activeChart === 'recommendations' && (
                  <Doughnut 
                    data={recommendationsChartData}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: {
                        legend: { position: 'top' },
                        title: { display: true, text: 'DTI Ratio Analysis' }
                      }
                    }}
                  />
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => copyToClipboard(generateSummary(), 'summary')}
                  className="px-6 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors"
                >
                  {copied === 'summary' ? 'Copied!' : 'Copy Summary'}
                </button>
                <button
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                >
                  {showAdvanced ? 'Hide' : 'Show'} Advanced Analysis
                </button>
              </div>
            </div>

            {/* Advanced Analysis */}
            {showAdvanced && (
              <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Advanced Analysis</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* DTI Guidelines */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">DTI Ratio Guidelines</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center p-2 bg-green-50 rounded">
                        <span className="text-sm">Excellent (0-20%)</span>
                        <span className="text-sm font-medium text-green-600">Strong borrowing capacity</span>
                      </div>
                      <div className="flex justify-between items-center p-2 bg-blue-50 rounded">
                        <span className="text-sm">Good (21-30%)</span>
                        <span className="text-sm font-medium text-blue-600">Good financial health</span>
                      </div>
                      <div className="flex justify-between items-center p-2 bg-yellow-50 rounded">
                        <span className="text-sm">Fair (31-40%)</span>
                        <span className="text-sm font-medium text-yellow-600">Monitor closely</span>
                      </div>
                      <div className="flex justify-between items-center p-2 bg-orange-50 rounded">
                        <span className="text-sm">Poor (41-50%)</span>
                        <span className="text-sm font-medium text-orange-600">Reduce debt</span>
                      </div>
                      <div className="flex justify-between items-center p-2 bg-red-50 rounded">
                        <span className="text-sm">Very Poor (50%+)</span>
                        <span className="text-sm font-medium text-red-600">Immediate action needed</span>
                      </div>
                    </div>
                  </div>

                  {/* Financial Health Score */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">Financial Health Score</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                        <span className="text-sm">Current DTI:</span>
                        <span className="text-sm font-medium">{analysis.dtiRatio.toFixed(1)}%</span>
                      </div>
                      <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                        <span className="text-sm">Recommended Max:</span>
                        <span className="text-sm font-medium">43%</span>
                      </div>
                      <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                        <span className="text-sm">Available Capacity:</span>
                        <span className="text-sm font-medium">{(43 - analysis.dtiRatio).toFixed(1)}%</span>
                      </div>
                      <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                        <span className="text-sm">Monthly Available:</span>
                        <span className="text-sm font-medium">₹{analysis.availableForNewDebt.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* FAQ Section */}
        <ToolFAQ faqs={tool?.faqs || []} />
      </div>
    </div>
  );
} 