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

interface Debt {
  id: string;
  name: string;
  balance: number;
  interestRate: number;
  minimumPayment: number;
}

interface PayoffStrategy {
  name: string;
  description: string;
  totalInterest: number;
  totalPayments: number;
  monthsToPayoff: number;
  monthlyPayment: number;
  schedule: PayoffScheduleRow[];
}

interface PayoffScheduleRow {
  month: number;
  payment: number;
  interest: number;
  principal: number;
  remainingBalance: number;
  debtName: string;
}

export default function DebtPayoffCalculator() {
  const [debts, setDebts] = useState<Debt[]>([
    {
      id: '1',
      name: 'Credit Card 1',
      balance: 5000,
      interestRate: 18.99,
      minimumPayment: 150
    },
    {
      id: '2',
      name: 'Personal Loan',
      balance: 15000,
      interestRate: 12.5,
      minimumPayment: 300
    },
    {
      id: '3',
      name: 'Car Loan',
      balance: 25000,
      interestRate: 6.5,
      minimumPayment: 500
    }
  ]);

  const [monthlyPayment, setMonthlyPayment] = useState(1000);
  const [snowballStrategy, setSnowballStrategy] = useState<PayoffStrategy | null>(null);
  const [avalancheStrategy, setAvalancheStrategy] = useState<PayoffStrategy | null>(null);
  const [copied, setCopied] = useState<null | 'summary' | 'snowball' | 'avalanche'>(null);
  const [activeChart, setActiveChart] = useState<'comparison' | 'timeline' | 'interest'>('comparison');
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Calculate debt payoff using Snowball method (lowest balance first)
  const calculateSnowballStrategy = (debts: Debt[], monthlyPayment: number): PayoffStrategy => {
    const sortedDebts = [...debts].sort((a, b) => a.balance - b.balance);
    return calculatePayoffStrategy(sortedDebts, monthlyPayment, 'Snowball');
  };

  // Calculate debt payoff using Avalanche method (highest interest first)
  const calculateAvalancheStrategy = (debts: Debt[], monthlyPayment: number): PayoffStrategy => {
    const sortedDebts = [...debts].sort((a, b) => b.interestRate - a.interestRate);
    return calculatePayoffStrategy(sortedDebts, monthlyPayment, 'Avalanche');
  };

  // Calculate payoff strategy
  const calculatePayoffStrategy = (sortedDebts: Debt[], monthlyPayment: number, methodName: string): PayoffStrategy => {
    const schedule: PayoffScheduleRow[] = [];
    const debtBalances = new Map(sortedDebts.map(debt => [debt.id, debt.balance]));
    const debtRates = new Map(sortedDebts.map(debt => [debt.id, debt.interestRate / 12 / 100]));
    const debtNames = new Map(sortedDebts.map(debt => [debt.id, debt.name]));
    
    let month = 1;
    let totalInterest = 0;
    let totalPayments = 0;
    
    while (debtBalances.size > 0) {
      let remainingPayment = monthlyPayment;
      let monthInterest = 0;
      let monthPrincipal = 0;
      
      // Pay minimum payments first
      for (const [debtId, balance] of debtBalances) {
        const rate = debtRates.get(debtId)!;
        const interest = balance * rate;
        monthInterest += interest;
        
        // Find minimum payment for this debt
        const debt = sortedDebts.find(d => d.id === debtId)!;
        const minPayment = Math.max(debt.minimumPayment, interest + 10); // At least interest + $10
        
        if (remainingPayment >= minPayment) {
          const principalPaid = minPayment - interest;
          debtBalances.set(debtId, balance - principalPaid);
          remainingPayment -= minPayment;
          monthPrincipal += principalPaid;
        } else {
          const principalPaid = remainingPayment - interest;
          debtBalances.set(debtId, balance - principalPaid);
          monthPrincipal += principalPaid;
          remainingPayment = 0;
          break;
        }
      }
      
      // Apply remaining payment to highest priority debt
      if (remainingPayment > 0) {
        for (const [debtId, balance] of debtBalances) {
          if (remainingPayment <= 0) break;
          
          const principalPaid = Math.min(remainingPayment, balance);
          debtBalances.set(debtId, balance - principalPaid);
          remainingPayment -= principalPaid;
          monthPrincipal += principalPaid;
        }
      }
      
      // Remove paid off debts
      for (const [debtId, balance] of debtBalances) {
        if (balance <= 0) {
          debtBalances.delete(debtId);
        }
      }
      
      // Record this month's payment
      const totalPayment = monthlyPayment - remainingPayment;
      totalPayments += totalPayment;
      totalInterest += monthInterest;
      
      // Find which debt was primarily paid this month
      let primaryDebt = '';
      if (debtBalances.size > 0) {
        primaryDebt = debtNames.get(Array.from(debtBalances.keys())[0]) || '';
      }
      
      schedule.push({
        month,
        payment: totalPayment,
        interest: monthInterest,
        principal: monthPrincipal,
        remainingBalance: Array.from(debtBalances.values()).reduce((sum, balance) => sum + balance, 0),
        debtName: primaryDebt
      });
      
      month++;
      
      // Safety check to prevent infinite loop
      if (month > 600) break; // 50 years max
    }
    
    return {
      name: methodName,
      description: methodName === 'Snowball' 
        ? 'Pay off debts with the smallest balances first for quick wins'
        : 'Pay off debts with the highest interest rates first to minimize total cost',
      totalInterest,
      totalPayments,
      monthsToPayoff: month - 1,
      monthlyPayment,
      schedule
    };
  };

  // Calculate strategies when inputs change
  useEffect(() => {
    if (debts.length > 0 && monthlyPayment > 0) {
      const snowball = calculateSnowballStrategy(debts, monthlyPayment);
      const avalanche = calculateAvalancheStrategy(debts, monthlyPayment);
      
      setSnowballStrategy(snowball);
      setAvalancheStrategy(avalanche);
    }
  }, [debts, monthlyPayment]);

  // Add new debt
  const addDebt = () => {
    const newDebt: Debt = {
      id: Date.now().toString(),
      name: `Debt ${debts.length + 1}`,
      balance: 0,
      interestRate: 0,
      minimumPayment: 0
    };
    setDebts([...debts, newDebt]);
  };

  // Update debt
  const updateDebt = (id: string, field: keyof Debt, value: string | number) => {
    setDebts(debts.map(debt => 
      debt.id === id ? { ...debt, [field]: value } : debt
    ));
  };

  // Remove debt
  const removeDebt = (id: string) => {
    setDebts(debts.filter(debt => debt.id !== id));
  };

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'snowball' | 'avalanche') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Generate summary text
  const generateSummary = () => {
    if (!snowballStrategy || !avalancheStrategy) return '';
    
    const totalDebt = debts.reduce((sum, debt) => sum + debt.balance, 0);
    const savings = snowballStrategy.totalInterest - avalancheStrategy.totalInterest;
    
    return `Debt Payoff Comparison Summary

Total Debt: ₹${totalDebt.toLocaleString()}
Monthly Payment: ₹${monthlyPayment.toLocaleString()}

SNOWBALL METHOD (Lowest Balance First):
- Total Interest: ₹${snowballStrategy.totalInterest.toLocaleString()}
- Total Payments: ₹${snowballStrategy.totalPayments.toLocaleString()}
- Months to Payoff: ${snowballStrategy.monthsToPayoff}
- First Debt Paid: ${snowballStrategy.schedule.find(row => row.principal > 0)?.debtName || 'N/A'}

AVALANCHE METHOD (Highest Interest First):
- Total Interest: ₹${avalancheStrategy.totalInterest.toLocaleString()}
- Total Payments: ₹${avalancheStrategy.totalPayments.toLocaleString()}
- Months to Payoff: ${avalancheStrategy.monthsToPayoff}
- First Debt Paid: ${avalancheStrategy.schedule.find(row => row.principal > 0)?.debtName || 'N/A'}

RECOMMENDATION: ${savings > 0 ? `Avalanche saves ₹${savings.toLocaleString()} in interest` : 'Both methods have similar costs'}`;
  };

  // Chart data
  const comparisonChartData = {
    labels: ['Total Interest', 'Total Payments', 'Months to Payoff'],
    datasets: [
      {
        label: 'Snowball Method',
        data: snowballStrategy ? [
          snowballStrategy.totalInterest,
          snowballStrategy.totalPayments,
          snowballStrategy.monthsToPayoff * 1000 // Scale for visibility
        ] : [0, 0, 0],
        backgroundColor: 'rgba(54, 162, 235, 0.6)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 1
      },
      {
        label: 'Avalanche Method',
        data: avalancheStrategy ? [
          avalancheStrategy.totalInterest,
          avalancheStrategy.totalPayments,
          avalancheStrategy.monthsToPayoff * 1000 // Scale for visibility
        ] : [0, 0, 0],
        backgroundColor: 'rgba(255, 99, 132, 0.6)',
        borderColor: 'rgba(255, 99, 132, 1)',
        borderWidth: 1
      }
    ]
  };

  const timelineChartData = {
    labels: snowballStrategy?.schedule.slice(0, 60).map(row => `Month ${row.month}`) || [],
    datasets: [
      {
        label: 'Snowball - Remaining Balance',
        data: snowballStrategy?.schedule.slice(0, 60).map(row => row.remainingBalance) || [],
        borderColor: 'rgba(54, 162, 235, 1)',
        backgroundColor: 'rgba(54, 162, 235, 0.1)',
        fill: true
      },
      {
        label: 'Avalanche - Remaining Balance',
        data: avalancheStrategy?.schedule.slice(0, 60).map(row => row.remainingBalance) || [],
        borderColor: 'rgba(255, 99, 132, 1)',
        backgroundColor: 'rgba(255, 99, 132, 0.1)',
        fill: true
      }
    ]
  };

  const interestChartData = {
    labels: ['Snowball Method', 'Avalanche Method'],
    datasets: [
      {
        data: [
          snowballStrategy?.totalInterest || 0,
          avalancheStrategy?.totalInterest || 0
        ],
        backgroundColor: [
          'rgba(54, 162, 235, 0.8)',
          'rgba(255, 99, 132, 0.8)'
        ],
        borderColor: [
          'rgba(54, 162, 235, 1)',
          'rgba(255, 99, 132, 1)'
        ],
        borderWidth: 1
      }
    ]
  };

  const tool = getToolById('debt-snowball-avalanche-calculator');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Debt Snowball vs. Avalanche Calculator
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Compare two popular debt payoff strategies to find the most efficient way to eliminate your debt
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Your Debts</h2>
              
              {/* Monthly Payment */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Monthly Payment Amount (₹)
                </label>
                <input
                  type="number"
                  value={monthlyPayment}
                  onChange={(e) => setMonthlyPayment(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="1000"
                />
              </div>

              {/* Debts List */}
              <div className="space-y-4">
                {debts.map((debt, index) => (
                  <div key={debt.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-center mb-3">
                      <h3 className="font-medium text-gray-900">Debt {index + 1}</h3>
                      {debts.length > 1 && (
                        <button
                          onClick={() => removeDebt(debt.id)}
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
                        onChange={(e) => updateDebt(debt.id, 'name', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Debt name"
                      />
                      
                      <input
                        type="number"
                        value={debt.balance}
                        onChange={(e) => updateDebt(debt.id, 'balance', Number(e.target.value))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Balance"
                      />
                      
                      <input
                        type="number"
                        value={debt.interestRate}
                        onChange={(e) => updateDebt(debt.id, 'interestRate', Number(e.target.value))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Interest rate (%)"
                      />
                      
                      <input
                        type="number"
                        value={debt.minimumPayment}
                        onChange={(e) => updateDebt(debt.id, 'minimumPayment', Number(e.target.value))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Minimum payment"
                      />
                    </div>
                  </div>
                ))}
                
                <button
                  onClick={addDebt}
                  className="w-full py-2 px-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-gray-400 hover:text-gray-800 transition-colors"
                >
                  + Add Another Debt
                </button>
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-2">
            {snowballStrategy && avalancheStrategy ? (
              <>
                {/* Strategy Comparison */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  {/* Snowball Method */}
                  <div className="bg-white rounded-lg shadow-lg p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-3 h-3 bg-blue-500 rounded-full mr-3"></div>
                      <h3 className="text-xl font-semibold text-gray-900">Snowball Method</h3>
                    </div>
                    <p className="text-gray-600 mb-4 text-sm">
                      Pay off debts with the smallest balances first for quick wins
                    </p>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Total Interest:</span>
                        <span className="font-semibold">₹{snowballStrategy.totalInterest.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Total Payments:</span>
                        <span className="font-semibold">₹{snowballStrategy.totalPayments.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Months to Payoff:</span>
                        <span className="font-semibold">{snowballStrategy.monthsToPayoff}</span>
                      </div>
                    </div>
                  </div>

                  {/* Avalanche Method */}
                  <div className="bg-white rounded-lg shadow-lg p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-3 h-3 bg-red-500 rounded-full mr-3"></div>
                      <h3 className="text-xl font-semibold text-gray-900">Avalanche Method</h3>
                    </div>
                    <p className="text-gray-600 mb-4 text-sm">
                      Pay off debts with the highest interest rates first to minimize total cost
                    </p>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Total Interest:</span>
                        <span className="font-semibold">₹{avalancheStrategy.totalInterest.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Total Payments:</span>
                        <span className="font-semibold">₹{avalancheStrategy.totalPayments.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Months to Payoff:</span>
                        <span className="font-semibold">{avalancheStrategy.monthsToPayoff}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recommendation */}
                <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Recommendation</h3>
                  {snowballStrategy.totalInterest > avalancheStrategy.totalInterest ? (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <p className="text-green-800">
                        <strong>Avalanche Method</strong> saves you ₹{(snowballStrategy.totalInterest - avalancheStrategy.totalInterest).toLocaleString()} in interest!
                      </p>
                    </div>
                  ) : (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <p className="text-blue-800">
                        <strong>Snowball Method</strong> may be better for motivation, but both methods have similar costs.
                      </p>
                    </div>
                  )}
                </div>

                {/* Charts */}
                <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
                  <div className="flex space-x-4 mb-6">
                    <button
                      onClick={() => setActiveChart('comparison')}
                      className={`px-4 py-2 rounded-lg ${
                        activeChart === 'comparison' 
                          ? 'bg-blue-500 text-white' 
                          : 'bg-gray-200 text-gray-700'
                      }`}
                    >
                      Comparison
                    </button>
                    <button
                      onClick={() => setActiveChart('timeline')}
                      className={`px-4 py-2 rounded-lg ${
                        activeChart === 'timeline' 
                          ? 'bg-blue-500 text-white' 
                          : 'bg-gray-200 text-gray-700'
                      }`}
                    >
                      Timeline
                    </button>
                    <button
                      onClick={() => setActiveChart('interest')}
                      className={`px-4 py-2 rounded-lg ${
                        activeChart === 'interest' 
                          ? 'bg-blue-500 text-white' 
                          : 'bg-gray-200 text-gray-700'
                      }`}
                    >
                      Interest Comparison
                    </button>
                  </div>

                  <div className="h-80">
                    {activeChart === 'comparison' && (
                      <Bar 
                        data={comparisonChartData}
                        options={{
                          responsive: true,
                          maintainAspectRatio: false,
                          plugins: {
                            legend: { position: 'top' },
                            title: { display: true, text: 'Method Comparison' }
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
                            title: { display: true, text: 'Debt Balance Over Time' }
                          }
                        }}
                      />
                    )}
                    {activeChart === 'interest' && (
                      <Doughnut 
                        data={interestChartData}
                        options={{
                          responsive: true,
                          maintainAspectRatio: false,
                          plugins: {
                            legend: { position: 'top' },
                            title: { display: true, text: 'Total Interest Comparison' }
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
                      className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                    >
                      {copied === 'summary' ? 'Copied!' : 'Copy Summary'}
                    </button>
                    <button
                      onClick={() => setShowAdvanced(!showAdvanced)}
                      className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                    >
                      {showAdvanced ? 'Hide' : 'Show'} Detailed Schedules
                    </button>
                  </div>
                </div>

                {/* Detailed Schedules */}
                {showAdvanced && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Snowball Schedule */}
                    <div className="bg-white rounded-lg shadow-lg p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Snowball Schedule</h3>
                      <div className="max-h-96 overflow-y-auto">
                        <table className="w-full text-sm">
                          <thead className="bg-gray-50">
                            <tr>
                              <th className="px-2 py-2 text-left">Month</th>
                              <th className="px-2 py-2 text-left">Payment</th>
                              <th className="px-2 py-2 text-left">Interest</th>
                              <th className="px-2 py-2 text-left">Balance</th>
                            </tr>
                          </thead>
                          <tbody>
                            {snowballStrategy.schedule.slice(0, 24).map((row) => (
                              <tr key={row.month} className="border-b">
                                <td className="px-2 py-2">{row.month}</td>
                                <td className="px-2 py-2">₹{row.payment.toLocaleString()}</td>
                                <td className="px-2 py-2">₹{row.interest.toLocaleString()}</td>
                                <td className="px-2 py-2">₹{row.remainingBalance.toLocaleString()}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Avalanche Schedule */}
                    <div className="bg-white rounded-lg shadow-lg p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Avalanche Schedule</h3>
                      <div className="max-h-96 overflow-y-auto">
                        <table className="w-full text-sm">
                          <thead className="bg-gray-50">
                            <tr>
                              <th className="px-2 py-2 text-left">Month</th>
                              <th className="px-2 py-2 text-left">Payment</th>
                              <th className="px-2 py-2 text-left">Interest</th>
                              <th className="px-2 py-2 text-left">Balance</th>
                            </tr>
                          </thead>
                          <tbody>
                            {avalancheStrategy.schedule.slice(0, 24).map((row) => (
                              <tr key={row.month} className="border-b">
                                <td className="px-2 py-2">{row.month}</td>
                                <td className="px-2 py-2">₹{row.payment.toLocaleString()}</td>
                                <td className="px-2 py-2">₹{row.interest.toLocaleString()}</td>
                                <td className="px-2 py-2">₹{row.remainingBalance.toLocaleString()}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="bg-white rounded-lg shadow-lg p-8 text-center">
                <p className="text-gray-600">Enter your debt information to see the comparison</p>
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