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

interface IncomeDetails {
  monthlyIncome: number;
  additionalIncome: number;
  totalMonthlyIncome: number;
}

interface ExpenseDetails {
  monthlyDebtPayments: number;
  monthlyExpenses: number;
  otherHousingCosts: number;
  totalMonthlyExpenses: number;
}

interface AffordabilityAnalysis {
  maxHomePrice: number;
  maxLoanAmount: number;
  recommendedDownPayment: number;
  monthlyMortgagePayment: number;
  frontEndRatio: number;
  backEndRatio: number;
  affordabilityCategory: 'excellent' | 'good' | 'fair' | 'poor' | 'very-poor';
  recommendations: string[];
  maxMonthlyPayment: number;
  availableForDownPayment: number;
  totalCashNeeded: number;
}

interface AffordabilityScenario {
  downPaymentPercentage: number;
  maxHomePrice: number;
  maxLoanAmount: number;
  monthlyPayment: number;
  downPaymentAmount: number;
  closingCosts: number;
  totalCashNeeded: number;
}

export default function HomeAffordabilityCalculator() {
  const [incomeDetails, setIncomeDetails] = useState<IncomeDetails>({
    monthlyIncome: 100000,
    additionalIncome: 20000,
    totalMonthlyIncome: 120000
  });

  const [expenseDetails, setExpenseDetails] = useState<ExpenseDetails>({
    monthlyDebtPayments: 15000,
    monthlyExpenses: 30000,
    otherHousingCosts: 5000,
    totalMonthlyExpenses: 50000
  });

  const [loanTerms, setLoanTerms] = useState({
    interestRate: 7.5,
    loanTerm: 30,
    downPaymentPercentage: 20,
    propertyTaxRate: 1.2,
    homeInsuranceRate: 0.5,
    pmiRate: 0.5,
    closingCostsPercentage: 3
  });

  const [analysis, setAnalysis] = useState<AffordabilityAnalysis>({
    maxHomePrice: 0,
    maxLoanAmount: 0,
    recommendedDownPayment: 0,
    monthlyMortgagePayment: 0,
    frontEndRatio: 0,
    backEndRatio: 0,
    affordabilityCategory: 'excellent',
    recommendations: [],
    maxMonthlyPayment: 0,
    availableForDownPayment: 0,
    totalCashNeeded: 0
  });

  const [scenarios, setScenarios] = useState<AffordabilityScenario[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'analysis'>(null);
  const [activeChart, setActiveChart] = useState<'affordability' | 'scenarios' | 'breakdown'>('affordability');
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Calculate EMI using the formula: EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)
  const calculateEMI = (principal: number, rate: number, tenure: number): number => {
    const monthlyRate = rate / 12 / 100;
    const totalMonths = tenure * 12;
    
    if (monthlyRate === 0) return principal / totalMonths;
    
    const emi = principal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths) / 
                (Math.pow(1 + monthlyRate, totalMonths) - 1);
    
    return Math.round(emi * 100) / 100;
  };

  // Calculate maximum loan amount based on monthly payment
  const calculateMaxLoanAmount = (maxMonthlyPayment: number, rate: number, tenure: number): number => {
    const monthlyRate = rate / 12 / 100;
    const totalMonths = tenure * 12;
    
    if (monthlyRate === 0) return maxMonthlyPayment * totalMonths;
    
    const maxPrincipal = maxMonthlyPayment * (Math.pow(1 + monthlyRate, totalMonths) - 1) / 
                        (monthlyRate * Math.pow(1 + monthlyRate, totalMonths));
    
    return Math.round(maxPrincipal);
  };

  // Calculate affordability analysis
  const calculateAffordability = () => {
    const totalMonthlyIncome = incomeDetails.monthlyIncome + incomeDetails.additionalIncome;
    const totalMonthlyExpenses = expenseDetails.monthlyDebtPayments + expenseDetails.monthlyExpenses + expenseDetails.otherHousingCosts;
    
    // Calculate maximum monthly payment using 28% front-end ratio and 36% back-end ratio
    const maxPaymentByFrontEnd = totalMonthlyIncome * 0.28;
    const maxPaymentByBackEnd = totalMonthlyIncome * 0.36 - expenseDetails.monthlyDebtPayments;
    const maxMonthlyPayment = Math.min(maxPaymentByFrontEnd, maxPaymentByBackEnd);
    
    // Calculate maximum loan amount
    const maxLoanAmount = calculateMaxLoanAmount(maxMonthlyPayment, loanTerms.interestRate, loanTerms.loanTerm);
    
    // Calculate maximum home price
    const maxHomePrice = maxLoanAmount / (1 - loanTerms.downPaymentPercentage / 100);
    
    // Calculate actual monthly payment for the max loan
    const actualMonthlyPayment = calculateEMI(maxLoanAmount, loanTerms.interestRate, loanTerms.loanTerm);
    
    // Calculate ratios
    const frontEndRatio = (actualMonthlyPayment / totalMonthlyIncome) * 100;
    const backEndRatio = ((actualMonthlyPayment + expenseDetails.monthlyDebtPayments) / totalMonthlyIncome) * 100;
    
    // Determine affordability category
    let affordabilityCategory: AffordabilityAnalysis['affordabilityCategory'] = 'excellent';
    if (frontEndRatio <= 20) affordabilityCategory = 'excellent';
    else if (frontEndRatio <= 25) affordabilityCategory = 'good';
    else if (frontEndRatio <= 28) affordabilityCategory = 'fair';
    else if (frontEndRatio <= 35) affordabilityCategory = 'poor';
    else affordabilityCategory = 'very-poor';
    
    // Generate recommendations
    const recommendations = [];
    if (frontEndRatio > 28) {
      recommendations.push("Your housing payment exceeds 28% of income. Consider a less expensive home or larger down payment.");
    }
    if (backEndRatio > 36) {
      recommendations.push("Your total debt payments exceed 36% of income. Focus on reducing existing debt first.");
    }
    if (frontEndRatio <= 20) {
      recommendations.push("Excellent affordability! You have room for a more expensive home if desired.");
    }
    if (frontEndRatio <= 25) {
      recommendations.push("Good affordability. You have some flexibility in your home choice.");
    }
    
    const recommendedDownPayment = maxHomePrice * (loanTerms.downPaymentPercentage / 100);
    const availableForDownPayment = totalMonthlyIncome * 0.1 * 12; // 10% of income saved annually
    const totalCashNeeded = recommendedDownPayment + (maxHomePrice * loanTerms.closingCostsPercentage / 100);
    
    setAnalysis({
      maxHomePrice,
      maxLoanAmount,
      recommendedDownPayment,
      monthlyMortgagePayment: actualMonthlyPayment,
      frontEndRatio,
      backEndRatio,
      affordabilityCategory,
      recommendations,
      maxMonthlyPayment,
      availableForDownPayment,
      totalCashNeeded
    });
    
    // Generate scenarios with different down payment percentages
    const scenarioPercentages = [5, 10, 15, 20, 25, 30];
    const scenarios: AffordabilityScenario[] = scenarioPercentages.map(dp => {
      const scenarioMaxHomePrice = maxLoanAmount / (1 - dp / 100);
      const scenarioDownPayment = scenarioMaxHomePrice * (dp / 100);
      const scenarioMonthlyPayment = calculateEMI(scenarioMaxHomePrice - scenarioDownPayment, loanTerms.interestRate, loanTerms.loanTerm);
      const scenarioClosingCosts = scenarioMaxHomePrice * (loanTerms.closingCostsPercentage / 100);
      
      return {
        downPaymentPercentage: dp,
        maxHomePrice: scenarioMaxHomePrice,
        maxLoanAmount: scenarioMaxHomePrice - scenarioDownPayment,
        monthlyPayment: scenarioMonthlyPayment,
        downPaymentAmount: scenarioDownPayment,
        closingCosts: scenarioClosingCosts,
        totalCashNeeded: scenarioDownPayment + scenarioClosingCosts
      };
    });
    
    setScenarios(scenarios);
  };

  // Auto-calculate when inputs change
  useEffect(() => {
    calculateAffordability();
  }, [incomeDetails, expenseDetails, loanTerms]);

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'analysis') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Generate summary text
  const generateSummary = () => {
    return `Home Affordability Calculator Summary

INCOME DETAILS:
- Monthly Income: ₹${incomeDetails.monthlyIncome.toLocaleString()}
- Additional Income: ₹${incomeDetails.additionalIncome.toLocaleString()}
- Total Monthly Income: ₹${incomeDetails.totalMonthlyIncome.toLocaleString()}

EXPENSE DETAILS:
- Monthly Debt Payments: ₹${expenseDetails.monthlyDebtPayments.toLocaleString()}
- Monthly Expenses: ₹${expenseDetails.monthlyExpenses.toLocaleString()}
- Other Housing Costs: ₹${expenseDetails.otherHousingCosts.toLocaleString()}
- Total Monthly Expenses: ₹${expenseDetails.totalMonthlyExpenses.toLocaleString()}

LOAN TERMS:
- Interest Rate: ${loanTerms.interestRate}%
- Loan Term: ${loanTerms.loanTerm} years
- Down Payment: ${loanTerms.downPaymentPercentage}%

AFFORDABILITY ANALYSIS:
- Maximum Home Price: ₹${analysis.maxHomePrice.toLocaleString()}
- Maximum Loan Amount: ₹${analysis.maxLoanAmount.toLocaleString()}
- Recommended Down Payment: ₹${analysis.recommendedDownPayment.toLocaleString()}
- Monthly Mortgage Payment: ₹${analysis.monthlyMortgagePayment.toLocaleString()}
- Front-End Ratio: ${analysis.frontEndRatio.toFixed(1)}%
- Back-End Ratio: ${analysis.backEndRatio.toFixed(1)}%
- Affordability Category: ${analysis.affordabilityCategory.charAt(0).toUpperCase() + analysis.affordabilityCategory.slice(1)}

CASH REQUIREMENTS:
- Total Cash Needed: ₹${analysis.totalCashNeeded.toLocaleString()}
- Available for Down Payment: ₹${analysis.availableForDownPayment.toLocaleString()}

RECOMMENDATIONS:
${analysis.recommendations.join('\n')}`;
  };

  // Chart data
  const affordabilityChartData = {
    labels: ['Maximum Home Price', 'Maximum Loan Amount', 'Recommended Down Payment'],
    datasets: [
      {
        data: [
          analysis.maxHomePrice,
          analysis.maxLoanAmount,
          analysis.recommendedDownPayment
        ],
        backgroundColor: [
          'rgba(34, 197, 94, 0.8)',
          'rgba(59, 130, 246, 0.8)',
          'rgba(245, 158, 11, 0.8)'
        ],
        borderColor: [
          'rgba(34, 197, 94, 1)',
          'rgba(59, 130, 246, 1)',
          'rgba(245, 158, 11, 1)'
        ],
        borderWidth: 1
      }
    ]
  };

  const scenariosChartData = {
    labels: scenarios.map(s => `${s.downPaymentPercentage}% Down`),
    datasets: [
      {
        label: 'Max Home Price (₹)',
        data: scenarios.map(s => s.maxHomePrice),
        backgroundColor: 'rgba(34, 197, 94, 0.8)',
        borderColor: 'rgba(34, 197, 94, 1)',
        borderWidth: 1
      },
      {
        label: 'Monthly Payment (₹)',
        data: scenarios.map(s => s.monthlyPayment),
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
        borderColor: 'rgba(59, 130, 246, 1)',
        borderWidth: 1
      }
    ]
  };

  const breakdownChartData = {
    labels: ['Monthly Income', 'Monthly Expenses', 'Available for Housing'],
    datasets: [
      {
        data: [
          incomeDetails.totalMonthlyIncome,
          expenseDetails.totalMonthlyExpenses,
          analysis.maxMonthlyPayment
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

  const tool = getToolById('home-affordability-calculator');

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
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Home Affordability Calculator
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Find out how much house you can afford based on your income, expenses, and down payment
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input Section */}
          <div className="lg:col-span-1">
            {/* Income Details */}
            <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Income Details</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Monthly Income (₹)
                  </label>
                  <input
                    type="number"
                    value={incomeDetails.monthlyIncome}
                    onChange={(e) => setIncomeDetails(prev => ({ 
                      ...prev, 
                      monthlyIncome: Number(e.target.value),
                      totalMonthlyIncome: Number(e.target.value) + prev.additionalIncome
                    }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="100000"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Additional Income (₹)
                  </label>
                  <input
                    type="number"
                    value={incomeDetails.additionalIncome}
                    onChange={(e) => setIncomeDetails(prev => ({ 
                      ...prev, 
                      additionalIncome: Number(e.target.value),
                      totalMonthlyIncome: prev.monthlyIncome + Number(e.target.value)
                    }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="20000"
                  />
                </div>
              </div>
            </div>

            {/* Expense Details */}
            <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Expense Details</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Monthly Debt Payments (₹)
                  </label>
                  <input
                    type="number"
                    value={expenseDetails.monthlyDebtPayments}
                    onChange={(e) => setExpenseDetails(prev => ({ 
                      ...prev, 
                      monthlyDebtPayments: Number(e.target.value),
                      totalMonthlyExpenses: Number(e.target.value) + prev.monthlyExpenses + prev.otherHousingCosts
                    }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="15000"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Monthly Expenses (₹)
                  </label>
                  <input
                    type="number"
                    value={expenseDetails.monthlyExpenses}
                    onChange={(e) => setExpenseDetails(prev => ({ 
                      ...prev, 
                      monthlyExpenses: Number(e.target.value),
                      totalMonthlyExpenses: prev.monthlyDebtPayments + Number(e.target.value) + prev.otherHousingCosts
                    }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="30000"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Other Housing Costs (₹)
                  </label>
                  <input
                    type="number"
                    value={expenseDetails.otherHousingCosts}
                    onChange={(e) => setExpenseDetails(prev => ({ 
                      ...prev, 
                      otherHousingCosts: Number(e.target.value),
                      totalMonthlyExpenses: prev.monthlyDebtPayments + prev.monthlyExpenses + Number(e.target.value)
                    }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="5000"
                  />
                </div>
              </div>
            </div>

            {/* Loan Terms */}
            <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Loan Terms</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Interest Rate (%)
                  </label>
                  <input
                    type="number"
                    value={loanTerms.interestRate}
                    onChange={(e) => setLoanTerms(prev => ({ ...prev, interestRate: Number(e.target.value) }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="7.5"
                    step="0.01"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Loan Term (years)
                  </label>
                  <select
                    value={loanTerms.loanTerm}
                    onChange={(e) => setLoanTerms(prev => ({ ...prev, loanTerm: Number(e.target.value) }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value={15}>15 years</option>
                    <option value={20}>20 years</option>
                    <option value={25}>25 years</option>
                    <option value={30}>30 years</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Down Payment (%)
                  </label>
                  <input
                    type="number"
                    value={loanTerms.downPaymentPercentage}
                    onChange={(e) => setLoanTerms(prev => ({ ...prev, downPaymentPercentage: Number(e.target.value) }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="20"
                    min="3"
                    max="50"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-2">
            {/* Affordability Summary */}
            <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Affordability Summary</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg">
                    <span className="text-gray-700">Maximum Home Price:</span>
                    <span className="font-semibold text-lg text-green-600">₹{analysis.maxHomePrice.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
                    <span className="text-gray-700">Maximum Loan Amount:</span>
                    <span className="font-semibold text-lg text-blue-600">₹{analysis.maxLoanAmount.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 bg-yellow-50 rounded-lg">
                    <span className="text-gray-700">Recommended Down Payment:</span>
                    <span className="font-semibold text-lg text-yellow-600">₹{analysis.recommendedDownPayment.toLocaleString()}</span>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-purple-50 rounded-lg">
                    <span className="text-gray-700">Monthly Mortgage Payment:</span>
                    <span className="font-semibold text-lg text-purple-600">₹{analysis.monthlyMortgagePayment.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 bg-indigo-50 rounded-lg">
                    <span className="text-gray-700">Front-End Ratio:</span>
                    <span className="font-semibold text-lg text-indigo-600">{analysis.frontEndRatio.toFixed(1)}%</span>
                  </div>
                  
                  <div className={`flex justify-between items-center p-4 rounded-lg ${getCategoryColor(analysis.affordabilityCategory)}`}>
                    <span className="text-gray-700">Affordability Category:</span>
                    <span className="font-semibold text-lg">{analysis.affordabilityCategory.charAt(0).toUpperCase() + analysis.affordabilityCategory.slice(1)}</span>
                  </div>
                </div>
              </div>

              {/* Cash Requirements */}
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
                <h4 className="font-medium text-gray-900 mb-2">Cash Requirements:</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-lg font-semibold text-gray-900">₹{analysis.totalCashNeeded.toLocaleString()}</div>
                    <div className="text-sm text-gray-600">Total Cash Needed</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-gray-900">₹{analysis.availableForDownPayment.toLocaleString()}</div>
                    <div className="text-sm text-gray-600">Available for Down Payment</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-gray-900">{(analysis.availableForDownPayment / analysis.totalCashNeeded * 100).toFixed(1)}%</div>
                    <div className="text-sm text-gray-600">Coverage</div>
                  </div>
                </div>
              </div>

              {/* Recommendations */}
              {analysis.recommendations.length > 0 && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-medium text-blue-900 mb-2">Recommendations:</h4>
                  <ul className="space-y-1">
                    {analysis.recommendations.map((rec, index) => (
                      <li key={index} className="text-sm text-blue-800 flex items-start">
                        <span className="text-blue-500 mr-2">✓</span>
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
                  onClick={() => setActiveChart('affordability')}
                  className={`px-4 py-2 rounded-lg ${
                    activeChart === 'affordability' 
                      ? 'bg-green-500 text-white' 
                      : 'bg-gray-200 text-gray-700'
                  }`}
                >
                  Affordability
                </button>
                <button
                  onClick={() => setActiveChart('scenarios')}
                  className={`px-4 py-2 rounded-lg ${
                    activeChart === 'scenarios' 
                      ? 'bg-green-500 text-white' 
                      : 'bg-gray-200 text-gray-700'
                  }`}
                >
                  Down Payment Scenarios
                </button>
                <button
                  onClick={() => setActiveChart('breakdown')}
                  className={`px-4 py-2 rounded-lg ${
                    activeChart === 'breakdown' 
                      ? 'bg-green-500 text-white' 
                      : 'bg-gray-200 text-gray-700'
                  }`}
                >
                  Income Breakdown
                </button>
              </div>

              <div className="h-80">
                {activeChart === 'affordability' && (
                  <Doughnut 
                    data={affordabilityChartData}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: {
                        legend: { position: 'top' },
                        title: { display: true, text: 'Home Affordability Breakdown' }
                      }
                    }}
                  />
                )}
                {activeChart === 'scenarios' && (
                  <Bar 
                    data={scenariosChartData}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: {
                        legend: { position: 'top' },
                        title: { display: true, text: 'Down Payment Scenarios' }
                      }
                    }}
                  />
                )}
                {activeChart === 'breakdown' && (
                  <Doughnut 
                    data={breakdownChartData}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: {
                        legend: { position: 'top' },
                        title: { display: true, text: 'Income vs Expenses' }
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
                  className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                >
                  {copied === 'summary' ? 'Copied!' : 'Copy Summary'}
                </button>
                <button
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                >
                  {showAdvanced ? 'Hide' : 'Show'} Down Payment Scenarios
                </button>
              </div>
            </div>

            {/* Down Payment Scenarios */}
            {showAdvanced && (
              <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Down Payment Scenarios</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-2 text-left">Down Payment</th>
                        <th className="px-4 py-2 text-left">Max Home Price (₹)</th>
                        <th className="px-4 py-2 text-left">Max Loan Amount (₹)</th>
                        <th className="px-4 py-2 text-left">Monthly Payment (₹)</th>
                        <th className="px-4 py-2 text-left">Down Payment Amount (₹)</th>
                        <th className="px-4 py-2 text-left">Total Cash Needed (₹)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {scenarios.map((scenario) => (
                        <tr key={scenario.downPaymentPercentage} className="border-b">
                          <td className="px-4 py-2">{scenario.downPaymentPercentage}%</td>
                          <td className="px-4 py-2">₹{scenario.maxHomePrice.toLocaleString()}</td>
                          <td className="px-4 py-2">₹{scenario.maxLoanAmount.toLocaleString()}</td>
                          <td className="px-4 py-2">₹{scenario.monthlyPayment.toLocaleString()}</td>
                          <td className="px-4 py-2">₹{scenario.downPaymentAmount.toLocaleString()}</td>
                          <td className="px-4 py-2">₹{scenario.totalCashNeeded.toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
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