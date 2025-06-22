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

interface BusinessLoanDetails {
  principal: number;
  interestRate: number;
  tenure: number;
  tenureType: 'years' | 'months';
  loanType: 'term-loan' | 'working-capital' | 'equipment-financing' | 'invoice-financing' | 'sba-loan';
  emi: number;
  totalInterest: number;
  totalAmount: number;
  processingFee: number;
  processingFeeType: 'percentage' | 'fixed';
  processingFeeAmount: number;
  effectiveRate: number;
  monthlyRevenue: number;
  debtServiceCoverageRatio: number;
  breakEvenMonths: number;
}

interface AmortizationRow {
  month: number;
  emi: number;
  principal: number;
  interest: number;
  remainingBalance: number;
  cumulativeInterest: number;
}

export default function BusinessLoanCalculator() {
  const [loanDetails, setLoanDetails] = useState<BusinessLoanDetails>({
    principal: 1000000, // 10 lakh
    interestRate: 12,
    tenure: 5,
    tenureType: 'years',
    loanType: 'term-loan',
    emi: 0,
    totalInterest: 0,
    totalAmount: 0,
    processingFee: 1.5,
    processingFeeType: 'percentage',
    processingFeeAmount: 0,
    effectiveRate: 0,
    monthlyRevenue: 500000,
    debtServiceCoverageRatio: 0,
    breakEvenMonths: 0
  });

  const [amortizationSchedule, setAmortizationSchedule] = useState<AmortizationRow[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'schedule'>(null);
  const [activeChart, setActiveChart] = useState<'pie' | 'line' | 'bar'>('pie');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [showBusinessMetrics, setShowBusinessMetrics] = useState(false);

  // Calculate EMI using the formula: EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)
  const calculateEMI = (principal: number, rate: number, tenure: number): number => {
    const monthlyRate = rate / 12 / 100;
    const totalMonths = tenure;
    
    if (monthlyRate === 0) return principal / totalMonths;
    
    const emi = principal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths) / 
                (Math.pow(1 + monthlyRate, totalMonths) - 1);
    
    return Math.round(emi * 100) / 100;
  };

  // Calculate amortization schedule
  const calculateAmortizationSchedule = (principal: number, rate: number, tenure: number): AmortizationRow[] => {
    const monthlyRate = rate / 12 / 100;
    const emi = calculateEMI(principal, rate, tenure);
    const schedule: AmortizationRow[] = [];
    
    let remainingBalance = principal;
    let cumulativeInterest = 0;
    
    for (let month = 1; month <= tenure; month++) {
      const interest = remainingBalance * monthlyRate;
      const principalPaid = emi - interest;
      remainingBalance = remainingBalance - principalPaid;
      cumulativeInterest += interest;
      
      schedule.push({
        month,
        emi: Math.round(emi * 100) / 100,
        principal: Math.round(principalPaid * 100) / 100,
        interest: Math.round(interest * 100) / 100,
        remainingBalance: Math.max(0, Math.round(remainingBalance * 100) / 100),
        cumulativeInterest: Math.round(cumulativeInterest * 100) / 100
      });
    }
    
    return schedule;
  };

  // Calculate effective interest rate including processing fees
  const calculateEffectiveRate = (principal: number, totalInterest: number, processingFee: number, tenure: number): number => {
    const totalCost = totalInterest + processingFee;
    const effectiveRate = (totalCost / principal) * (12 / tenure) * 100;
    return Math.round(effectiveRate * 100) / 100;
  };

  // Calculate business metrics
  const calculateBusinessMetrics = (emi: number, monthlyRevenue: number, principal: number): { dscr: number; breakEven: number } => {
    const dscr = monthlyRevenue / emi;
    const breakEven = principal / (monthlyRevenue - emi);
    return {
      dscr: Math.round(dscr * 100) / 100,
      breakEven: Math.max(0, Math.round(breakEven * 100) / 100)
    };
  };

  // Process loan calculation
  const calculateLoan = () => {
    const tenureInMonths = loanDetails.tenureType === 'years' ? loanDetails.tenure * 12 : loanDetails.tenure;
    const emi = calculateEMI(loanDetails.principal, loanDetails.interestRate, tenureInMonths);
    const totalAmount = emi * tenureInMonths;
    const totalInterest = totalAmount - loanDetails.principal;
    
    const processingFeeAmount = loanDetails.processingFeeType === 'percentage' 
      ? (loanDetails.principal * loanDetails.processingFee / 100)
      : loanDetails.processingFee;
    
    const effectiveRate = calculateEffectiveRate(loanDetails.principal, totalInterest, processingFeeAmount, tenureInMonths);
    
    const schedule = calculateAmortizationSchedule(loanDetails.principal, loanDetails.interestRate, tenureInMonths);
    
    const businessMetrics = calculateBusinessMetrics(emi, loanDetails.monthlyRevenue, loanDetails.principal);
    
    setLoanDetails(prev => ({
      ...prev,
      emi,
      totalInterest,
      totalAmount,
      processingFeeAmount,
      effectiveRate,
      debtServiceCoverageRatio: businessMetrics.dscr,
      breakEvenMonths: businessMetrics.breakEven
    }));
    
    setAmortizationSchedule(schedule);
  };

  // Auto-calculate when inputs change
  useEffect(() => {
    calculateLoan();
  }, [loanDetails.principal, loanDetails.interestRate, loanDetails.tenure, loanDetails.tenureType, loanDetails.processingFee, loanDetails.processingFeeType, loanDetails.monthlyRevenue]);

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'schedule') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Download as CSV
  const downloadCSV = () => {
    const headers = 'Month,EMI (₹),Principal (₹),Interest (₹),Remaining Balance (₹),Cumulative Interest (₹)\n';
    const csvContent = headers + amortizationSchedule.map(row => 
      `${row.month},${row.emi},${row.principal},${row.interest},${row.remainingBalance},${row.cumulativeInterest}`
    ).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `business-loan-schedule-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Generate summary text
  const generateSummary = () => {
    const loanTypeNames = {
      'term-loan': 'Term Loan',
      'working-capital': 'Working Capital Loan',
      'equipment-financing': 'Equipment Financing',
      'invoice-financing': 'Invoice Financing',
      'sba-loan': 'SBA Loan'
    };

    return `Business Loan Calculator Summary

Loan Type: ${loanTypeNames[loanDetails.loanType]}
Loan Amount: ₹${loanDetails.principal.toLocaleString()}
Interest Rate: ${loanDetails.interestRate}%
Tenure: ${loanDetails.tenure} ${loanDetails.tenureType}
Processing Fee: ₹${loanDetails.processingFeeType === 'percentage' ? (loanDetails.principal * loanDetails.processingFee / 100) : loanDetails.processingFee} (${loanDetails.processingFeeType === 'percentage' ? loanDetails.processingFee + '%' : 'Fixed'})

LOAN SUMMARY:
- Monthly EMI: ₹${loanDetails.emi.toLocaleString()}
- Total Interest: ₹${loanDetails.totalInterest.toLocaleString()}
- Total Amount: ₹${loanDetails.totalAmount.toLocaleString()}
- Effective Rate: ${loanDetails.effectiveRate.toFixed(2)}%

BUSINESS METRICS:
- Monthly Revenue: ₹${loanDetails.monthlyRevenue.toLocaleString()}
- Debt Service Coverage Ratio: ${loanDetails.debtServiceCoverageRatio}
- Break-even Months: ${loanDetails.breakEvenMonths.toFixed(1)}

RECOMMENDATION: ${loanDetails.debtServiceCoverageRatio > 1.5 ? 'Strong debt service coverage ratio indicates good repayment capacity.' : 'Consider improving cash flow or reducing loan amount for better coverage.'}`;
  };

  // Chart data
  const pieChartData = {
    labels: ['Principal', 'Total Interest', 'Processing Fees'],
    datasets: [
      {
        data: [
          loanDetails.principal,
          loanDetails.totalInterest,
          loanDetails.processingFeeAmount
        ],
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(239, 68, 68, 0.8)',
          'rgba(245, 158, 11, 0.8)'
        ],
        borderColor: [
          'rgba(59, 130, 246, 1)',
          'rgba(239, 68, 68, 1)',
          'rgba(245, 158, 11, 1)'
        ],
        borderWidth: 1
      }
    ]
  };

  const lineChartData = {
    labels: amortizationSchedule.slice(0, 60).map(row => `Month ${row.month}`),
    datasets: [
      {
        label: 'Remaining Balance (₹)',
        data: amortizationSchedule.slice(0, 60).map(row => row.remainingBalance),
        borderColor: 'rgba(59, 130, 246, 1)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true
      },
      {
        label: 'Cumulative Interest (₹)',
        data: amortizationSchedule.slice(0, 60).map(row => row.cumulativeInterest),
        borderColor: 'rgba(239, 68, 68, 1)',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        fill: true
      }
    ]
  };

  const barChartData = {
    labels: ['Principal', 'Interest', 'Processing Fees', 'Total Cost'],
    datasets: [
      {
        label: 'Amount (₹)',
        data: [
          loanDetails.principal,
          loanDetails.totalInterest,
          loanDetails.processingFeeAmount,
          loanDetails.totalAmount + loanDetails.processingFeeAmount
        ],
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(239, 68, 68, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(34, 197, 94, 0.8)'
        ],
        borderColor: [
          'rgba(59, 130, 246, 1)',
          'rgba(239, 68, 68, 1)',
          'rgba(245, 158, 11, 1)',
          'rgba(34, 197, 94, 1)'
        ],
        borderWidth: 1
      }
    ]
  };

  const tool = getToolById('business-loan-calculator-online');

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Business Loan Calculator
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Calculate repayment schedules and total interest for business loans and financing
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Loan Details</h2>
              
              {/* Loan Type */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Loan Type
                </label>
                <select
                  value={loanDetails.loanType}
                  onChange={(e) => setLoanDetails(prev => ({ ...prev, loanType: e.target.value as any }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="term-loan">Term Loan</option>
                  <option value="working-capital">Working Capital Loan</option>
                  <option value="equipment-financing">Equipment Financing</option>
                  <option value="invoice-financing">Invoice Financing</option>
                  <option value="sba-loan">SBA Loan</option>
                </select>
              </div>

              {/* Principal Amount */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Loan Amount (₹)
                </label>
                <input
                  type="number"
                  value={loanDetails.principal}
                  onChange={(e) => setLoanDetails(prev => ({ ...prev, principal: Number(e.target.value) }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="1000000"
                />
              </div>

              {/* Interest Rate */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Interest Rate (%)
                </label>
                <input
                  type="number"
                  value={loanDetails.interestRate}
                  onChange={(e) => setLoanDetails(prev => ({ ...prev, interestRate: Number(e.target.value) }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="12"
                  step="0.01"
                />
              </div>

              {/* Tenure */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Loan Tenure
                </label>
                <div className="flex space-x-2">
                  <input
                    type="number"
                    value={loanDetails.tenure}
                    onChange={(e) => setLoanDetails(prev => ({ ...prev, tenure: Number(e.target.value) }))}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="5"
                  />
                  <select
                    value={loanDetails.tenureType}
                    onChange={(e) => setLoanDetails(prev => ({ ...prev, tenureType: e.target.value as 'years' | 'months' }))}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="years">Years</option>
                    <option value="months">Months</option>
                  </select>
                </div>
              </div>

              {/* Processing Fee */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Processing Fee
                </label>
                <div className="flex space-x-2">
                  <input
                    type="number"
                    value={loanDetails.processingFee}
                    onChange={(e) => setLoanDetails(prev => ({ ...prev, processingFee: Number(e.target.value) }))}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="1.5"
                    step="0.01"
                  />
                  <select
                    value={loanDetails.processingFeeType}
                    onChange={(e) => setLoanDetails(prev => ({ ...prev, processingFeeType: e.target.value as 'percentage' | 'fixed' }))}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="percentage">%</option>
                    <option value="fixed">₹</option>
                  </select>
                </div>
              </div>

              {/* Monthly Revenue */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Monthly Revenue (₹)
                </label>
                <input
                  type="number"
                  value={loanDetails.monthlyRevenue}
                  onChange={(e) => setLoanDetails(prev => ({ ...prev, monthlyRevenue: Number(e.target.value) }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="500000"
                />
                <p className="text-sm text-gray-500 mt-1">
                  For debt service coverage ratio calculation
                </p>
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-2">
            {/* Loan Summary */}
            <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Loan Summary</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
                    <span className="text-gray-700">Monthly EMI:</span>
                    <span className="font-semibold text-lg text-blue-600">₹{loanDetails.emi.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 bg-red-50 rounded-lg">
                    <span className="text-gray-700">Total Interest:</span>
                    <span className="font-semibold text-lg text-red-600">₹{loanDetails.totalInterest.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg">
                    <span className="text-gray-700">Total Amount:</span>
                    <span className="font-semibold text-lg text-green-600">₹{loanDetails.totalAmount.toLocaleString()}</span>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-purple-50 rounded-lg">
                    <span className="text-gray-700">Effective Rate:</span>
                    <span className="font-semibold text-lg text-purple-600">{loanDetails.effectiveRate.toFixed(2)}%</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 bg-yellow-50 rounded-lg">
                    <span className="text-gray-700">Processing Fee:</span>
                    <span className="font-semibold text-lg text-yellow-600">₹{loanDetails.processingFeeAmount.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 bg-indigo-50 rounded-lg">
                    <span className="text-gray-700">Total Cost:</span>
                    <span className="font-semibold text-lg text-indigo-600">₹{(loanDetails.totalAmount + loanDetails.processingFeeAmount).toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Business Metrics */}
            <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Business Metrics</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">{loanDetails.debtServiceCoverageRatio}</div>
                  <div className="text-sm text-gray-600">Debt Service Coverage Ratio</div>
                  <div className={`text-xs mt-1 ${loanDetails.debtServiceCoverageRatio > 1.5 ? 'text-green-600' : 'text-red-600'}`}>
                    {loanDetails.debtServiceCoverageRatio > 1.5 ? 'Good' : 'Needs Improvement'}
                  </div>
                </div>
                
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">{loanDetails.breakEvenMonths.toFixed(1)}</div>
                  <div className="text-sm text-gray-600">Break-even Months</div>
                  <div className="text-xs mt-1 text-gray-500">To recover loan amount</div>
                </div>
                
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">₹{loanDetails.monthlyRevenue.toLocaleString()}</div>
                  <div className="text-sm text-gray-600">Monthly Revenue</div>
                  <div className="text-xs mt-1 text-gray-500">Available for debt service</div>
                </div>
              </div>
            </div>

            {/* Charts */}
            <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
              <div className="flex space-x-4 mb-6">
                <button
                  onClick={() => setActiveChart('pie')}
                  className={`px-4 py-2 rounded-lg ${
                    activeChart === 'pie' 
                      ? 'bg-purple-500 text-white' 
                      : 'bg-gray-200 text-gray-700'
                  }`}
                >
                  Cost Breakdown
                </button>
                <button
                  onClick={() => setActiveChart('line')}
                  className={`px-4 py-2 rounded-lg ${
                    activeChart === 'line' 
                      ? 'bg-purple-500 text-white' 
                      : 'bg-gray-200 text-gray-700'
                  }`}
                >
                  Amortization
                </button>
                <button
                  onClick={() => setActiveChart('bar')}
                  className={`px-4 py-2 rounded-lg ${
                    activeChart === 'bar' 
                      ? 'bg-purple-500 text-white' 
                      : 'bg-gray-200 text-gray-700'
                  }`}
                >
                  Cost Comparison
                </button>
              </div>

              <div className="h-80">
                {activeChart === 'pie' && (
                  <Doughnut 
                    data={pieChartData}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: {
                        legend: { position: 'top' },
                        title: { display: true, text: 'Loan Cost Breakdown' }
                      }
                    }}
                  />
                )}
                {activeChart === 'line' && (
                  <Line 
                    data={lineChartData}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: {
                        legend: { position: 'top' },
                        title: { display: true, text: 'Loan Amortization Schedule' }
                      }
                    }}
                  />
                )}
                {activeChart === 'bar' && (
                  <Bar 
                    data={barChartData}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: {
                        legend: { position: 'top' },
                        title: { display: true, text: 'Cost Comparison' }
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
                  className="px-6 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
                >
                  {copied === 'summary' ? 'Copied!' : 'Copy Summary'}
                </button>
                <button
                  onClick={downloadCSV}
                  className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                >
                  Download CSV
                </button>
                <button
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                >
                  {showAdvanced ? 'Hide' : 'Show'} Amortization Schedule
                </button>
              </div>
            </div>

            {/* Amortization Schedule */}
            {showAdvanced && (
              <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Amortization Schedule</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-2 text-left">Month</th>
                        <th className="px-4 py-2 text-left">EMI (₹)</th>
                        <th className="px-4 py-2 text-left">Principal (₹)</th>
                        <th className="px-4 py-2 text-left">Interest (₹)</th>
                        <th className="px-4 py-2 text-left">Remaining Balance (₹)</th>
                        <th className="px-4 py-2 text-left">Cumulative Interest (₹)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {amortizationSchedule.slice(0, 24).map((row) => (
                        <tr key={row.month} className="border-b">
                          <td className="px-4 py-2">{row.month}</td>
                          <td className="px-4 py-2">₹{row.emi.toLocaleString()}</td>
                          <td className="px-4 py-2">₹{row.principal.toLocaleString()}</td>
                          <td className="px-4 py-2">₹{row.interest.toLocaleString()}</td>
                          <td className="px-4 py-2">₹{row.remainingBalance.toLocaleString()}</td>
                          <td className="px-4 py-2">₹{row.cumulativeInterest.toLocaleString()}</td>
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