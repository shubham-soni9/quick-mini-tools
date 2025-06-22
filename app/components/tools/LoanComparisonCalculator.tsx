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

interface LoanOption {
  id: string;
  name: string;
  principal: number;
  interestRate: number;
  tenure: number;
  tenureType: 'years' | 'months';
  processingFee: number;
  processingFeeType: 'percentage' | 'fixed';
  emi: number;
  totalInterest: number;
  totalAmount: number;
  effectiveRate: number;
  totalCost: number;
}

interface ComparisonResult {
  bestOption: LoanOption | null;
  savings: number;
  recommendations: string[];
}

export default function LoanComparisonCalculator() {
  const [loanOptions, setLoanOptions] = useState<LoanOption[]>([
    {
      id: '1',
      name: 'Bank A Personal Loan',
      principal: 500000,
      interestRate: 12.5,
      tenure: 5,
      tenureType: 'years',
      processingFee: 2,
      processingFeeType: 'percentage',
      emi: 0,
      totalInterest: 0,
      totalAmount: 0,
      effectiveRate: 0,
      totalCost: 0
    },
    {
      id: '2',
      name: 'Credit Union Loan',
      principal: 500000,
      interestRate: 10.8,
      tenure: 5,
      tenureType: 'years',
      processingFee: 1000,
      processingFeeType: 'fixed',
      emi: 0,
      totalInterest: 0,
      totalAmount: 0,
      effectiveRate: 0,
      totalCost: 0
    },
    {
      id: '3',
      name: 'Online Lender',
      principal: 500000,
      interestRate: 14.2,
      tenure: 5,
      tenureType: 'years',
      processingFee: 1.5,
      processingFeeType: 'percentage',
      emi: 0,
      totalInterest: 0,
      totalAmount: 0,
      effectiveRate: 0,
      totalCost: 0
    }
  ]);

  const [comparisonResult, setComparisonResult] = useState<ComparisonResult>({
    bestOption: null,
    savings: 0,
    recommendations: []
  });
  const [copied, setCopied] = useState<null | 'summary' | 'comparison'>('summary');
  const [activeChart, setActiveChart] = useState<'cost' | 'emi' | 'timeline'>('cost');
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Calculate EMI using the formula: EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)
  const calculateEMI = (principal: number, rate: number, tenure: number): number => {
    const monthlyRate = rate / 12 / 100;
    const totalMonths = tenure;
    
    if (monthlyRate === 0) return principal / totalMonths;
    
    const emi = principal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths) / 
                (Math.pow(1 + monthlyRate, totalMonths) - 1);
    
    return Math.round(emi * 100) / 100;
  };

  // Calculate effective interest rate including processing fees
  const calculateEffectiveRate = (principal: number, totalInterest: number, processingFee: number, tenure: number): number => {
    const totalCost = totalInterest + processingFee;
    const effectiveRate = (totalCost / principal) * (12 / tenure) * 100;
    return Math.round(effectiveRate * 100) / 100;
  };

  // Calculate loan details
  const calculateLoan = (loan: LoanOption): LoanOption => {
    const tenureInMonths = loan.tenureType === 'years' ? loan.tenure * 12 : loan.tenure;
    const emi = calculateEMI(loan.principal, loan.interestRate, tenureInMonths);
    const totalAmount = emi * tenureInMonths;
    const totalInterest = totalAmount - loan.principal;
    
    const processingFeeAmount = loan.processingFeeType === 'percentage' 
      ? (loan.principal * loan.processingFee / 100)
      : loan.processingFee;
    
    const effectiveRate = calculateEffectiveRate(loan.principal, totalInterest, processingFeeAmount, tenureInMonths);
    const totalCost = totalInterest + processingFeeAmount;
    
    return {
      ...loan,
      emi,
      totalInterest,
      totalAmount,
      effectiveRate,
      totalCost
    };
  };

  // Calculate all loans and find best option
  const calculateComparison = () => {
    const calculatedLoans = loanOptions.map(calculateLoan);
    setLoanOptions(calculatedLoans);
    
    if (calculatedLoans.length > 0) {
      const bestOption = calculatedLoans.reduce((best, current) => 
        current.totalCost < best.totalCost ? current : best
      );
      
      const worstOption = calculatedLoans.reduce((worst, current) => 
        current.totalCost > worst.totalCost ? current : worst
      );
      
      const savings = worstOption.totalCost - bestOption.totalCost;
      
      const recommendations = [];
      if (bestOption.effectiveRate < 12) {
        recommendations.push("Excellent rate! This is a very competitive offer.");
      } else if (bestOption.effectiveRate < 15) {
        recommendations.push("Good rate. Consider this option if you have a good credit score.");
      } else {
        recommendations.push("Higher rate. Consider improving your credit score or looking for better offers.");
      }
      
      if (savings > 50000) {
        recommendations.push(`Significant savings of ₹${savings.toLocaleString()} compared to the most expensive option.`);
      }
      
      if (bestOption.processingFeeType === 'fixed' && bestOption.processingFee < 2000) {
        recommendations.push("Low processing fees make this option more attractive.");
      }
      
      setComparisonResult({
        bestOption,
        savings,
        recommendations
      });
    }
  };

  // Auto-calculate when loan options change
  useEffect(() => {
    calculateComparison();
  }, [loanOptions]);

  // Add new loan option
  const addLoanOption = () => {
    const newLoan: LoanOption = {
      id: Date.now().toString(),
      name: `Loan Option ${loanOptions.length + 1}`,
      principal: 500000,
      interestRate: 12,
      tenure: 5,
      tenureType: 'years',
      processingFee: 1,
      processingFeeType: 'percentage',
      emi: 0,
      totalInterest: 0,
      totalAmount: 0,
      effectiveRate: 0,
      totalCost: 0
    };
    setLoanOptions([...loanOptions, newLoan]);
  };

  // Update loan option
  const updateLoanOption = (id: string, field: keyof LoanOption, value: string | number) => {
    setLoanOptions(loanOptions.map(loan => 
      loan.id === id ? { ...loan, [field]: value } : loan
    ));
  };

  // Remove loan option
  const removeLoanOption = (id: string) => {
    if (loanOptions.length > 1) {
      setLoanOptions(loanOptions.filter(loan => loan.id !== id));
    }
  };

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'comparison') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Generate comparison summary
  const generateComparisonSummary = () => {
    if (loanOptions.length === 0) return '';
    
    const sortedLoans = [...loanOptions].sort((a, b) => a.totalCost - b.totalCost);
    const best = sortedLoans[0];
    const worst = sortedLoans[sortedLoans.length - 1];
    const savings = worst.totalCost - best.totalCost;
    
    return `Loan Comparison Summary

${loanOptions.map((loan, index) => `
${index + 1}. ${loan.name}
   - Principal: ₹${loan.principal.toLocaleString()}
   - Interest Rate: ${loan.interestRate}%
   - Tenure: ${loan.tenure} ${loan.tenureType}
   - EMI: ₹${loan.emi.toLocaleString()}
   - Total Interest: ₹${loan.totalInterest.toLocaleString()}
   - Processing Fee: ₹${loan.processingFeeType === 'percentage' ? (loan.principal * loan.processingFee / 100) : loan.processingFee}
   - Effective Rate: ${loan.effectiveRate.toFixed(2)}%
   - Total Cost: ₹${loan.totalCost.toLocaleString()}`).join('')}

RECOMMENDATION:
Best Option: ${best.name}
Total Savings: ₹${savings.toLocaleString()}
Effective Rate: ${best.effectiveRate.toFixed(2)}%

${comparisonResult.recommendations.join('\n')}`;
  };

  // Chart data
  const costChartData = {
    labels: loanOptions.map(loan => loan.name),
    datasets: [
      {
        label: 'Total Cost (₹)',
        data: loanOptions.map(loan => loan.totalCost),
        backgroundColor: loanOptions.map((_, index) => 
          index === 0 ? 'rgba(34, 197, 94, 0.8)' : 
          index === 1 ? 'rgba(59, 130, 246, 0.8)' : 
          'rgba(239, 68, 68, 0.8)'
        ),
        borderColor: loanOptions.map((_, index) => 
          index === 0 ? 'rgba(34, 197, 94, 1)' : 
          index === 1 ? 'rgba(59, 130, 246, 1)' : 
          'rgba(239, 68, 68, 1)'
        ),
        borderWidth: 1
      }
    ]
  };

  const emiChartData = {
    labels: loanOptions.map(loan => loan.name),
    datasets: [
      {
        label: 'Monthly EMI (₹)',
        data: loanOptions.map(loan => loan.emi),
        backgroundColor: loanOptions.map((_, index) => 
          index === 0 ? 'rgba(34, 197, 94, 0.8)' : 
          index === 1 ? 'rgba(59, 130, 246, 0.8)' : 
          'rgba(239, 68, 68, 0.8)'
        ),
        borderColor: loanOptions.map((_, index) => 
          index === 0 ? 'rgba(34, 197, 94, 1)' : 
          index === 1 ? 'rgba(59, 130, 246, 1)' : 
          'rgba(239, 68, 68, 1)'
        ),
        borderWidth: 1
      }
    ]
  };

  const timelineChartData = {
    labels: loanOptions.map(loan => loan.name),
    datasets: [
      {
        label: 'Principal (₹)',
        data: loanOptions.map(loan => loan.principal),
        backgroundColor: 'rgba(59, 130, 246, 0.6)',
        borderColor: 'rgba(59, 130, 246, 1)',
        borderWidth: 1
      },
      {
        label: 'Total Interest (₹)',
        data: loanOptions.map(loan => loan.totalInterest),
        backgroundColor: 'rgba(239, 68, 68, 0.6)',
        borderColor: 'rgba(239, 68, 68, 1)',
        borderWidth: 1
      },
      {
        label: 'Processing Fees (₹)',
        data: loanOptions.map(loan => loan.processingFeeType === 'percentage' ? (loan.principal * loan.processingFee / 100) : loan.processingFee),
        backgroundColor: 'rgba(245, 158, 11, 0.6)',
        borderColor: 'rgba(245, 158, 11, 1)',
        borderWidth: 1
      }
    ]
  };

  const tool = getToolById('loan-comparison-calculator-online');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Loan Comparison Calculator
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Compare multiple loan options side by side to find the best deal for your needs
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Loan Options</h2>
              
              {/* Loan Options List */}
              <div className="space-y-6">
                {loanOptions.map((loan, index) => (
                  <div key={loan.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="font-medium text-gray-900">Option {index + 1}</h3>
                      {loanOptions.length > 1 && (
                        <button
                          onClick={() => removeLoanOption(loan.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          ✕
                        </button>
                      )}
                    </div>
                    
                    <div className="space-y-3">
                      <input
                        type="text"
                        value={loan.name}
                        onChange={(e) => updateLoanOption(loan.id, 'name', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Loan name"
                      />
                      
                      <input
                        type="number"
                        value={loan.principal}
                        onChange={(e) => updateLoanOption(loan.id, 'principal', Number(e.target.value))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Principal amount"
                      />
                      
                      <input
                        type="number"
                        value={loan.interestRate}
                        onChange={(e) => updateLoanOption(loan.id, 'interestRate', Number(e.target.value))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Interest rate (%)"
                      />
                      
                      <div className="flex space-x-2">
                        <input
                          type="number"
                          value={loan.tenure}
                          onChange={(e) => updateLoanOption(loan.id, 'tenure', Number(e.target.value))}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Tenure"
                        />
                        <select
                          value={loan.tenureType}
                          onChange={(e) => updateLoanOption(loan.id, 'tenureType', e.target.value as 'years' | 'months')}
                          className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="years">Years</option>
                          <option value="months">Months</option>
                        </select>
                      </div>
                      
                      <div className="flex space-x-2">
                        <input
                          type="number"
                          value={loan.processingFee}
                          onChange={(e) => updateLoanOption(loan.id, 'processingFee', Number(e.target.value))}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Processing fee"
                        />
                        <select
                          value={loan.processingFeeType}
                          onChange={(e) => updateLoanOption(loan.id, 'processingFeeType', e.target.value as 'percentage' | 'fixed')}
                          className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="percentage">%</option>
                          <option value="fixed">₹</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
                
                <button
                  onClick={addLoanOption}
                  className="w-full py-2 px-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-gray-400 hover:text-gray-800 transition-colors"
                >
                  + Add Another Loan Option
                </button>
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-2">
            {/* Best Option Recommendation */}
            {comparisonResult.bestOption && (
              <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
                <div className="flex items-center mb-4">
                  <div className="w-4 h-4 bg-green-500 rounded-full mr-3"></div>
                  <h2 className="text-2xl font-semibold text-gray-900">Best Option</h2>
                </div>
                
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                  <h3 className="text-lg font-semibold text-green-800 mb-2">
                    {comparisonResult.bestOption.name}
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <span className="text-sm text-gray-600">EMI:</span>
                      <p className="font-semibold">₹{comparisonResult.bestOption.emi.toLocaleString()}</p>
                    </div>
                    <div>
                      <span className="text-sm text-gray-600">Total Cost:</span>
                      <p className="font-semibold">₹{comparisonResult.bestOption.totalCost.toLocaleString()}</p>
                    </div>
                    <div>
                      <span className="text-sm text-gray-600">Effective Rate:</span>
                      <p className="font-semibold">{comparisonResult.bestOption.effectiveRate.toFixed(2)}%</p>
                    </div>
                    <div>
                      <span className="text-sm text-gray-600">Savings:</span>
                      <p className="font-semibold text-green-600">₹{comparisonResult.savings.toLocaleString()}</p>
                    </div>
                  </div>
                </div>
                
                {comparisonResult.recommendations.length > 0 && (
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Recommendations:</h4>
                    <ul className="space-y-1">
                      {comparisonResult.recommendations.map((rec, index) => (
                        <li key={index} className="text-sm text-gray-600 flex items-start">
                          <span className="text-green-500 mr-2">✓</span>
                          {rec}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* Comparison Table */}
            <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Detailed Comparison</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-2 text-left">Loan Option</th>
                      <th className="px-4 py-2 text-left">EMI (₹)</th>
                      <th className="px-4 py-2 text-left">Total Interest (₹)</th>
                      <th className="px-4 py-2 text-left">Processing Fee (₹)</th>
                      <th className="px-4 py-2 text-left">Effective Rate (%)</th>
                      <th className="px-4 py-2 text-left">Total Cost (₹)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loanOptions.map((loan, index) => (
                      <tr key={loan.id} className={`border-b ${index === 0 ? 'bg-green-50' : ''}`}>
                        <td className="px-4 py-2 font-medium">{loan.name}</td>
                        <td className="px-4 py-2">₹{loan.emi.toLocaleString()}</td>
                        <td className="px-4 py-2">₹{loan.totalInterest.toLocaleString()}</td>
                        <td className="px-4 py-2">₹{(loan.processingFeeType === 'percentage' ? (loan.principal * loan.processingFee / 100) : loan.processingFee).toLocaleString()}</td>
                        <td className="px-4 py-2">{loan.effectiveRate.toFixed(2)}%</td>
                        <td className={`px-4 py-2 font-semibold ${index === 0 ? 'text-green-600' : ''}`}>
                          ₹{loan.totalCost.toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Charts */}
            <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
              <div className="flex space-x-4 mb-6">
                <button
                  onClick={() => setActiveChart('cost')}
                  className={`px-4 py-2 rounded-lg ${
                    activeChart === 'cost' 
                      ? 'bg-blue-500 text-white' 
                      : 'bg-gray-200 text-gray-700'
                  }`}
                >
                  Total Cost
                </button>
                <button
                  onClick={() => setActiveChart('emi')}
                  className={`px-4 py-2 rounded-lg ${
                    activeChart === 'emi' 
                      ? 'bg-blue-500 text-white' 
                      : 'bg-gray-200 text-gray-700'
                  }`}
                >
                  Monthly EMI
                </button>
                <button
                  onClick={() => setActiveChart('timeline')}
                  className={`px-4 py-2 rounded-lg ${
                    activeChart === 'timeline' 
                      ? 'bg-blue-500 text-white' 
                      : 'bg-gray-200 text-gray-700'
                  }`}
                >
                  Cost Breakdown
                </button>
              </div>

              <div className="h-80">
                {activeChart === 'cost' && (
                  <Bar 
                    data={costChartData}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: {
                        legend: { position: 'top' },
                        title: { display: true, text: 'Total Cost Comparison' }
                      }
                    }}
                  />
                )}
                {activeChart === 'emi' && (
                  <Bar 
                    data={emiChartData}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: {
                        legend: { position: 'top' },
                        title: { display: true, text: 'Monthly EMI Comparison' }
                      }
                    }}
                  />
                )}
                {activeChart === 'timeline' && (
                  <Bar 
                    data={timelineChartData}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: {
                        legend: { position: 'top' },
                        title: { display: true, text: 'Cost Breakdown by Loan' }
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
                  onClick={() => copyToClipboard(generateComparisonSummary(), 'comparison')}
                  className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                  {copied === 'comparison' ? 'Copied!' : 'Copy Comparison'}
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
                  {/* Cost Efficiency */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">Cost Efficiency</h4>
                    <div className="space-y-2">
                      {loanOptions.map((loan, index) => {
                        const costPerLakh = (loan.totalCost / loan.principal) * 100000;
                        return (
                          <div key={loan.id} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                            <span className="text-sm">{loan.name}</span>
                            <span className="text-sm font-medium">₹{costPerLakh.toLocaleString()}/lakh</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Interest Rate Impact */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">Interest Rate Impact</h4>
                    <div className="space-y-2">
                      {loanOptions.map((loan) => {
                        const interestPercentage = (loan.totalInterest / loan.totalCost) * 100;
                        return (
                          <div key={loan.id} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                            <span className="text-sm">{loan.name}</span>
                            <span className="text-sm font-medium">{interestPercentage.toFixed(1)}% of total cost</span>
                          </div>
                        );
                      })}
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