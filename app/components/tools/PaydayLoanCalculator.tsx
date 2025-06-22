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

interface PaydayLoanDetails {
  loanAmount: number;
  fee: number;
  feeType: 'percentage' | 'fixed';
  term: number; // in days
  rolloverFee: number;
  rolloverFeeType: 'percentage' | 'fixed';
  rollovers: number;
  totalCost: number;
  effectiveAPR: number;
  totalRepayment: number;
  dailyInterestRate: number;
  annualInterestRate: number;
}

interface RolloverSchedule {
  period: number;
  originalAmount: number;
  fees: number;
  totalOwed: number;
  cumulativeFees: number;
  effectiveAPR: number;
}

export default function PaydayLoanCalculator() {
  const [loanDetails, setLoanDetails] = useState<PaydayLoanDetails>({
    loanAmount: 1000,
    fee: 15,
    feeType: 'percentage',
    term: 14,
    rolloverFee: 15,
    rolloverFeeType: 'percentage',
    rollovers: 0,
    totalCost: 0,
    effectiveAPR: 0,
    totalRepayment: 0,
    dailyInterestRate: 0,
    annualInterestRate: 0
  });

  const [rolloverSchedule, setRolloverSchedule] = useState<RolloverSchedule[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'schedule'>(null);
  const [activeChart, setActiveChart] = useState<'cost' | 'apr' | 'timeline'>('cost');
  const [showWarnings, setShowWarnings] = useState(true);

  // Calculate payday loan costs
  const calculatePaydayLoan = () => {
    const initialFee = loanDetails.feeType === 'percentage' 
      ? (loanDetails.loanAmount * loanDetails.fee / 100)
      : loanDetails.fee;
    
    const rolloverFees = loanDetails.rollovers * (
      loanDetails.rolloverFeeType === 'percentage' 
        ? (loanDetails.loanAmount * loanDetails.rolloverFee / 100)
        : loanDetails.rolloverFee
    );
    
    const totalFees = initialFee + rolloverFees;
    const totalRepayment = loanDetails.loanAmount + totalFees;
    
    // Calculate effective APR
    const totalDays = loanDetails.term + (loanDetails.rollovers * loanDetails.term);
    const dailyRate = totalFees / loanDetails.loanAmount / totalDays;
    const annualRate = dailyRate * 365 * 100;
    
    // Calculate daily interest rate for the initial period
    const dailyInterestRate = (initialFee / loanDetails.loanAmount / loanDetails.term) * 100;
    
    setLoanDetails(prev => ({
      ...prev,
      totalCost: totalFees,
      effectiveAPR: annualRate,
      totalRepayment,
      dailyInterestRate,
      annualInterestRate: dailyInterestRate * 365
    }));
    
    // Generate rollover schedule
    const schedule: RolloverSchedule[] = [];
    let cumulativeFees = initialFee;
    let currentAmount = loanDetails.loanAmount;
    
    schedule.push({
      period: 1,
      originalAmount: loanDetails.loanAmount,
      fees: initialFee,
      totalOwed: currentAmount + initialFee,
      cumulativeFees,
      effectiveAPR: (initialFee / loanDetails.loanAmount / loanDetails.term) * 365 * 100
    });
    
    for (let i = 1; i <= loanDetails.rollovers; i++) {
      const rolloverFee = loanDetails.rolloverFeeType === 'percentage' 
        ? (loanDetails.loanAmount * loanDetails.rolloverFee / 100)
        : loanDetails.rolloverFee;
      
      cumulativeFees += rolloverFee;
      const totalDays = loanDetails.term * (i + 1);
      const effectiveAPR = (cumulativeFees / loanDetails.loanAmount / totalDays) * 365 * 100;
      
      schedule.push({
        period: i + 1,
        originalAmount: loanDetails.loanAmount,
        fees: rolloverFee,
        totalOwed: loanDetails.loanAmount + cumulativeFees,
        cumulativeFees,
        effectiveAPR
      });
    }
    
    setRolloverSchedule(schedule);
  };

  // Auto-calculate when inputs change
  useEffect(() => {
    calculatePaydayLoan();
  }, [loanDetails.loanAmount, loanDetails.fee, loanDetails.feeType, loanDetails.term, loanDetails.rolloverFee, loanDetails.rolloverFeeType, loanDetails.rollovers]);

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'schedule') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Generate summary text
  const generateSummary = () => {
    return `Payday Loan Calculator Summary

Loan Amount: ₹${loanDetails.loanAmount.toLocaleString()}
Loan Term: ${loanDetails.term} days
Initial Fee: ₹${loanDetails.feeType === 'percentage' ? (loanDetails.loanAmount * loanDetails.fee / 100) : loanDetails.fee} (${loanDetails.feeType === 'percentage' ? loanDetails.fee + '%' : 'Fixed'})

Rollovers: ${loanDetails.rollovers}
Rollover Fee: ₹${loanDetails.rolloverFeeType === 'percentage' ? (loanDetails.loanAmount * loanDetails.rolloverFee / 100) : loanDetails.rolloverFee} per rollover

TOTAL COSTS:
- Total Fees: ₹${loanDetails.totalCost.toLocaleString()}
- Total Repayment: ₹${loanDetails.totalRepayment.toLocaleString()}
- Effective APR: ${loanDetails.effectiveAPR.toFixed(2)}%
- Daily Interest Rate: ${loanDetails.dailyInterestRate.toFixed(2)}%

WARNING: Payday loans have extremely high interest rates and can lead to a cycle of debt. Consider alternatives like personal loans, credit unions, or emergency funds.`;
  };

  // Chart data
  const costChartData = {
    labels: ['Loan Amount', 'Total Fees', 'Total Repayment'],
    datasets: [
      {
        data: [
          loanDetails.loanAmount,
          loanDetails.totalCost,
          loanDetails.totalRepayment
        ],
        backgroundColor: [
          'rgba(54, 162, 235, 0.8)',
          'rgba(255, 99, 132, 0.8)',
          'rgba(255, 205, 86, 0.8)'
        ],
        borderColor: [
          'rgba(54, 162, 235, 1)',
          'rgba(255, 99, 132, 1)',
          'rgba(255, 205, 86, 1)'
        ],
        borderWidth: 1
      }
    ]
  };

  const aprChartData = {
    labels: rolloverSchedule.map(row => `Period ${row.period}`),
    datasets: [
      {
        label: 'Effective APR (%)',
        data: rolloverSchedule.map(row => row.effectiveAPR),
        borderColor: 'rgba(255, 99, 132, 1)',
        backgroundColor: 'rgba(255, 99, 132, 0.1)',
        fill: true
      }
    ]
  };

  const timelineChartData = {
    labels: rolloverSchedule.map(row => `Period ${row.period}`),
    datasets: [
      {
        label: 'Total Owed (₹)',
        data: rolloverSchedule.map(row => row.totalOwed),
        borderColor: 'rgba(255, 159, 64, 1)',
        backgroundColor: 'rgba(255, 159, 64, 0.1)',
        fill: true
      },
      {
        label: 'Cumulative Fees (₹)',
        data: rolloverSchedule.map(row => row.cumulativeFees),
        borderColor: 'rgba(153, 102, 255, 1)',
        backgroundColor: 'rgba(153, 102, 255, 0.1)',
        fill: true
      }
    ]
  };

  const tool = getToolById('payday-loan-calculator-online');

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Payday Loan Calculator
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Calculate the true cost of payday loans and understand the risks involved
          </p>
        </div>

        {/* Warning Banner */}
        {showWarnings && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-8">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <svg className="h-6 w-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-lg font-medium text-red-800">
                  ⚠️ Important Warning
                </h3>
                <div className="mt-2 text-red-700">
                  <p className="mb-2">
                    <strong>Payday loans have extremely high interest rates</strong> - often 400% APR or higher. 
                    They can trap you in a cycle of debt that's difficult to escape.
                  </p>
                  <p className="mb-2">
                    <strong>Consider alternatives:</strong> Personal loans, credit union loans, 
                    emergency funds, or borrowing from family/friends.
                  </p>
                  <p>
                    This calculator is for educational purposes to show the true cost of payday loans.
                  </p>
                </div>
                <button
                  onClick={() => setShowWarnings(false)}
                  className="mt-3 text-red-600 hover:text-red-800 underline"
                >
                  I understand, hide this warning
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Loan Details</h2>
              
              {/* Loan Amount */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Loan Amount (₹)
                </label>
                <input
                  type="number"
                  value={loanDetails.loanAmount}
                  onChange={(e) => setLoanDetails(prev => ({ ...prev, loanAmount: Number(e.target.value) }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                  placeholder="1000"
                />
              </div>

              {/* Fee */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Fee
                </label>
                <div className="flex space-x-2">
                  <input
                    type="number"
                    value={loanDetails.fee}
                    onChange={(e) => setLoanDetails(prev => ({ ...prev, fee: Number(e.target.value) }))}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                    placeholder="15"
                  />
                  <select
                    value={loanDetails.feeType}
                    onChange={(e) => setLoanDetails(prev => ({ ...prev, feeType: e.target.value as 'percentage' | 'fixed' }))}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                  >
                    <option value="percentage">%</option>
                    <option value="fixed">₹</option>
                  </select>
                </div>
              </div>

              {/* Term */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Loan Term (days)
                </label>
                <input
                  type="number"
                  value={loanDetails.term}
                  onChange={(e) => setLoanDetails(prev => ({ ...prev, term: Number(e.target.value) }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                  placeholder="14"
                />
              </div>

              {/* Rollover Fee */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Rollover Fee
                </label>
                <div className="flex space-x-2">
                  <input
                    type="number"
                    value={loanDetails.rolloverFee}
                    onChange={(e) => setLoanDetails(prev => ({ ...prev, rolloverFee: Number(e.target.value) }))}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                    placeholder="15"
                  />
                  <select
                    value={loanDetails.rolloverFeeType}
                    onChange={(e) => setLoanDetails(prev => ({ ...prev, rolloverFeeType: e.target.value as 'percentage' | 'fixed' }))}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                  >
                    <option value="percentage">%</option>
                    <option value="fixed">₹</option>
                  </select>
                </div>
              </div>

              {/* Number of Rollovers */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Number of Rollovers
                </label>
                <input
                  type="number"
                  value={loanDetails.rollovers}
                  onChange={(e) => setLoanDetails(prev => ({ ...prev, rollovers: Number(e.target.value) }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                  placeholder="0"
                  min="0"
                  max="12"
                />
                <p className="text-sm text-gray-500 mt-1">
                  Each rollover extends the loan by the original term
                </p>
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-2">
            {/* Cost Summary */}
            <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Cost Summary</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <span className="text-gray-700">Loan Amount:</span>
                    <span className="font-semibold text-lg">₹{loanDetails.loanAmount.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 bg-red-50 rounded-lg">
                    <span className="text-gray-700">Total Fees:</span>
                    <span className="font-semibold text-lg text-red-600">₹{loanDetails.totalCost.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 bg-orange-50 rounded-lg">
                    <span className="text-gray-700">Total Repayment:</span>
                    <span className="font-semibold text-lg text-orange-600">₹{loanDetails.totalRepayment.toLocaleString()}</span>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-red-100 rounded-lg">
                    <span className="text-gray-700">Effective APR:</span>
                    <span className="font-semibold text-lg text-red-600">{loanDetails.effectiveAPR.toFixed(2)}%</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 bg-yellow-50 rounded-lg">
                    <span className="text-gray-700">Daily Interest Rate:</span>
                    <span className="font-semibold text-lg text-yellow-600">{loanDetails.dailyInterestRate.toFixed(2)}%</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
                    <span className="text-gray-700">Annual Interest Rate:</span>
                    <span className="font-semibold text-lg text-blue-600">{loanDetails.annualInterestRate.toFixed(2)}%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Charts */}
            <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
              <div className="flex space-x-4 mb-6">
                <button
                  onClick={() => setActiveChart('cost')}
                  className={`px-4 py-2 rounded-lg ${
                    activeChart === 'cost' 
                      ? 'bg-red-500 text-white' 
                      : 'bg-gray-200 text-gray-700'
                  }`}
                >
                  Cost Breakdown
                </button>
                <button
                  onClick={() => setActiveChart('apr')}
                  className={`px-4 py-2 rounded-lg ${
                    activeChart === 'apr' 
                      ? 'bg-red-500 text-white' 
                      : 'bg-gray-200 text-gray-700'
                  }`}
                >
                  APR Timeline
                </button>
                <button
                  onClick={() => setActiveChart('timeline')}
                  className={`px-4 py-2 rounded-lg ${
                    activeChart === 'timeline' 
                      ? 'bg-red-500 text-white' 
                      : 'bg-gray-200 text-gray-700'
                  }`}
                >
                  Debt Growth
                </button>
              </div>

              <div className="h-80">
                {activeChart === 'cost' && (
                  <Doughnut 
                    data={costChartData}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: {
                        legend: { position: 'top' },
                        title: { display: true, text: 'Cost Breakdown' }
                      }
                    }}
                  />
                )}
                {activeChart === 'apr' && (
                  <Line 
                    data={aprChartData}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: {
                        legend: { position: 'top' },
                        title: { display: true, text: 'Effective APR Over Time' }
                      }
                    }}
                  />
                )}
                {activeChart === 'timeline' && (
                  <Line 
                    data={timelineChartData}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: {
                        legend: { position: 'top' },
                        title: { display: true, text: 'Debt Growth Over Time' }
                      }
                    }}
                  />
                )}
              </div>
            </div>

            {/* Rollover Schedule */}
            {loanDetails.rollovers > 0 && (
              <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Rollover Schedule</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-2 text-left">Period</th>
                        <th className="px-4 py-2 text-left">Original Amount</th>
                        <th className="px-4 py-2 text-left">Fees</th>
                        <th className="px-4 py-2 text-left">Total Owed</th>
                        <th className="px-4 py-2 text-left">Cumulative Fees</th>
                        <th className="px-4 py-2 text-left">Effective APR</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rolloverSchedule.map((row) => (
                        <tr key={row.period} className="border-b">
                          <td className="px-4 py-2">{row.period}</td>
                          <td className="px-4 py-2">₹{row.originalAmount.toLocaleString()}</td>
                          <td className="px-4 py-2">₹{row.fees.toLocaleString()}</td>
                          <td className="px-4 py-2">₹{row.totalOwed.toLocaleString()}</td>
                          <td className="px-4 py-2">₹{row.cumulativeFees.toLocaleString()}</td>
                          <td className="px-4 py-2">{row.effectiveAPR.toFixed(2)}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => copyToClipboard(generateSummary(), 'summary')}
                  className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                >
                  {copied === 'summary' ? 'Copied!' : 'Copy Summary'}
                </button>
                <button
                  onClick={() => setShowWarnings(true)}
                  className="px-6 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors"
                >
                  Show Warnings
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <ToolFAQ faqs={tool?.faqs || []} />
      </div>
    </div>
  );
} 