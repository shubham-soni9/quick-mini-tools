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

interface CreditCard {
  id: string;
  name: string;
  balance: number;
  interestRate: number;
  minimumPayment: number;
  minimumPaymentType: 'percentage' | 'fixed';
}

interface PayoffStrategy {
  name: string;
  description: string;
  monthlyPayment: number;
  monthsToPayoff: number;
  totalInterest: number;
  totalPayments: number;
  schedule: PayoffScheduleRow[];
}

interface PayoffScheduleRow {
  month: number;
  payment: number;
  interest: number;
  principal: number;
  remainingBalance: number;
  cardName: string;
}

export default function CreditCardPayoffCalculator() {
  const [creditCards, setCreditCards] = useState<CreditCard[]>([
    {
      id: '1',
      name: 'Credit Card 1',
      balance: 15000,
      interestRate: 18.99,
      minimumPayment: 3,
      minimumPaymentType: 'percentage'
    },
    {
      id: '2',
      name: 'Credit Card 2',
      balance: 8000,
      interestRate: 15.99,
      minimumPayment: 2.5,
      minimumPaymentType: 'percentage'
    },
    {
      id: '3',
      name: 'Credit Card 3',
      balance: 5000,
      interestRate: 22.99,
      minimumPayment: 100,
      minimumPaymentType: 'fixed'
    }
  ]);

  const [monthlyPayment, setMonthlyPayment] = useState(1000);
  const [avalancheStrategy, setAvalancheStrategy] = useState<PayoffStrategy | null>(null);
  const [snowballStrategy, setSnowballStrategy] = useState<PayoffStrategy | null>(null);
  const [minimumPaymentStrategy, setMinimumPaymentStrategy] = useState<PayoffStrategy | null>(null);
  const [copied, setCopied] = useState<null | 'summary' | 'schedule'>(null);
  const [activeChart, setActiveChart] = useState<'comparison' | 'timeline' | 'interest'>('comparison');
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Calculate debt payoff using Avalanche method (highest interest first)
  const calculateAvalancheStrategy = (cards: CreditCard[], monthlyPayment: number): PayoffStrategy => {
    const sortedCards = [...cards].sort((a, b) => b.interestRate - a.interestRate);
    return calculatePayoffStrategy(sortedCards, monthlyPayment, 'Avalanche');
  };

  // Calculate debt payoff using Snowball method (lowest balance first)
  const calculateSnowballStrategy = (cards: CreditCard[], monthlyPayment: number): PayoffStrategy => {
    const sortedCards = [...cards].sort((a, b) => a.balance - b.balance);
    return calculatePayoffStrategy(sortedCards, monthlyPayment, 'Snowball');
  };

  // Calculate minimum payment strategy
  const calculateMinimumPaymentStrategy = (cards: CreditCard[]): PayoffStrategy => {
    const totalMinimumPayment = cards.reduce((sum, card) => {
      const minPayment = card.minimumPaymentType === 'percentage' 
        ? (card.balance * card.minimumPayment / 100)
        : card.minimumPayment;
      return sum + minPayment;
    }, 0);
    
    return calculatePayoffStrategy(cards, totalMinimumPayment, 'Minimum Payment');
  };

  // Calculate payoff strategy
  const calculatePayoffStrategy = (sortedCards: CreditCard[], monthlyPayment: number, methodName: string): PayoffStrategy => {
    const schedule: PayoffScheduleRow[] = [];
    const cardBalances = new Map(sortedCards.map(card => [card.id, card.balance]));
    const cardRates = new Map(sortedCards.map(card => [card.id, card.interestRate / 12 / 100]));
    const cardNames = new Map(sortedCards.map(card => [card.id, card.name]));
    const cardMinPayments = new Map(sortedCards.map(card => [card.id, {
      type: card.minimumPaymentType,
      value: card.minimumPayment
    }]));
    
    let month = 1;
    let totalInterest = 0;
    let totalPayments = 0;
    
    while (cardBalances.size > 0) {
      let remainingPayment = monthlyPayment;
      let monthInterest = 0;
      let monthPrincipal = 0;
      
      // Pay minimum payments first
      for (const [cardId, balance] of cardBalances) {
        const rate = cardRates.get(cardId)!;
        const interest = balance * rate;
        monthInterest += interest;
        
        // Calculate minimum payment for this card
        const minPaymentInfo = cardMinPayments.get(cardId)!;
        const minPayment = minPaymentInfo.type === 'percentage' 
          ? Math.max(balance * minPaymentInfo.value / 100, interest + 10)
          : Math.max(minPaymentInfo.value, interest + 10);
        
        if (remainingPayment >= minPayment) {
          const principalPaid = minPayment - interest;
          cardBalances.set(cardId, balance - principalPaid);
          remainingPayment -= minPayment;
          monthPrincipal += principalPaid;
        } else {
          const principalPaid = remainingPayment - interest;
          cardBalances.set(cardId, balance - principalPaid);
          monthPrincipal += principalPaid;
          remainingPayment = 0;
          break;
        }
      }
      
      // Apply remaining payment to highest priority card
      if (remainingPayment > 0) {
        for (const [cardId, balance] of cardBalances) {
          if (remainingPayment <= 0) break;
          
          const principalPaid = Math.min(remainingPayment, balance);
          cardBalances.set(cardId, balance - principalPaid);
          remainingPayment -= principalPaid;
          monthPrincipal += principalPaid;
        }
      }
      
      // Remove paid off cards
      for (const [cardId, balance] of cardBalances) {
        if (balance <= 0) {
          cardBalances.delete(cardId);
        }
      }
      
      // Record this month's payment
      const totalPayment = monthlyPayment - remainingPayment;
      totalPayments += totalPayment;
      totalInterest += monthInterest;
      
      // Find which card was primarily paid this month
      let primaryCard = '';
      if (cardBalances.size > 0) {
        primaryCard = cardNames.get(Array.from(cardBalances.keys())[0]) || '';
      }
      
      schedule.push({
        month,
        payment: totalPayment,
        interest: monthInterest,
        principal: monthPrincipal,
        remainingBalance: Array.from(cardBalances.values()).reduce((sum, balance) => sum + balance, 0),
        cardName: primaryCard
      });
      
      month++;
      
      // Safety check to prevent infinite loop
      if (month > 600) break; // 50 years max
    }
    
    return {
      name: methodName,
      description: methodName === 'Avalanche' 
        ? 'Pay off cards with highest interest rates first to minimize total cost'
        : methodName === 'Snowball'
        ? 'Pay off cards with smallest balances first for quick wins'
        : 'Pay only minimum payments on all cards',
      monthlyPayment,
      monthsToPayoff: month - 1,
      totalInterest,
      totalPayments,
      schedule
    };
  };

  // Calculate strategies when inputs change
  useEffect(() => {
    if (creditCards.length > 0 && monthlyPayment > 0) {
      const avalanche = calculateAvalancheStrategy(creditCards, monthlyPayment);
      const snowball = calculateSnowballStrategy(creditCards, monthlyPayment);
      const minimum = calculateMinimumPaymentStrategy(creditCards);
      
      setAvalancheStrategy(avalanche);
      setSnowballStrategy(snowball);
      setMinimumPaymentStrategy(minimum);
    }
  }, [creditCards, monthlyPayment]);

  // Add new credit card
  const addCreditCard = () => {
    const newCard: CreditCard = {
      id: Date.now().toString(),
      name: `Credit Card ${creditCards.length + 1}`,
      balance: 0,
      interestRate: 18.99,
      minimumPayment: 3,
      minimumPaymentType: 'percentage'
    };
    setCreditCards([...creditCards, newCard]);
  };

  // Update credit card
  const updateCreditCard = (id: string, field: keyof CreditCard, value: string | number) => {
    setCreditCards(creditCards.map(card => 
      card.id === id ? { ...card, [field]: value } : card
    ));
  };

  // Remove credit card
  const removeCreditCard = (id: string) => {
    setCreditCards(creditCards.filter(card => card.id !== id));
  };

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'schedule') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Generate summary text
  const generateSummary = () => {
    if (!avalancheStrategy || !snowballStrategy || !minimumPaymentStrategy) return '';
    
    const totalDebt = creditCards.reduce((sum, card) => sum + card.balance, 0);
    const avalancheSavings = minimumPaymentStrategy.totalInterest - avalancheStrategy.totalInterest;
    const snowballSavings = minimumPaymentStrategy.totalInterest - snowballStrategy.totalInterest;
    
    return `Credit Card Payoff Calculator Summary

Total Debt: ₹${totalDebt.toLocaleString()}
Monthly Payment: ₹${monthlyPayment.toLocaleString()}

AVALANCHE METHOD (Highest Interest First):
- Total Interest: ₹${avalancheStrategy.totalInterest.toLocaleString()}
- Total Payments: ₹${avalancheStrategy.totalPayments.toLocaleString()}
- Months to Payoff: ${avalancheStrategy.monthsToPayoff}
- Savings vs Minimum: ₹${avalancheSavings.toLocaleString()}

SNOWBALL METHOD (Lowest Balance First):
- Total Interest: ₹${snowballStrategy.totalInterest.toLocaleString()}
- Total Payments: ₹${snowballStrategy.totalPayments.toLocaleString()}
- Months to Payoff: ${snowballStrategy.monthsToPayoff}
- Savings vs Minimum: ₹${snowballSavings.toLocaleString()}

MINIMUM PAYMENT METHOD:
- Total Interest: ₹${minimumPaymentStrategy.totalInterest.toLocaleString()}
- Total Payments: ₹${minimumPaymentStrategy.totalPayments.toLocaleString()}
- Months to Payoff: ${minimumPaymentStrategy.monthsToPayoff}

RECOMMENDATION: ${avalancheStrategy.totalInterest < snowballStrategy.totalInterest 
  ? `Avalanche method saves ₹${(snowballStrategy.totalInterest - avalancheStrategy.totalInterest).toLocaleString()} more than Snowball method`
  : `Snowball method may be better for motivation, but both methods have similar costs`}`;
  };

  // Chart data
  const comparisonChartData = {
    labels: ['Total Interest', 'Total Payments', 'Months to Payoff'],
    datasets: [
      {
        label: 'Avalanche Method',
        data: avalancheStrategy ? [
          avalancheStrategy.totalInterest,
          avalancheStrategy.totalPayments,
          avalancheStrategy.monthsToPayoff * 1000 // Scale for visibility
        ] : [0, 0, 0],
        backgroundColor: 'rgba(34, 197, 94, 0.6)',
        borderColor: 'rgba(34, 197, 94, 1)',
        borderWidth: 1
      },
      {
        label: 'Snowball Method',
        data: snowballStrategy ? [
          snowballStrategy.totalInterest,
          snowballStrategy.totalPayments,
          snowballStrategy.monthsToPayoff * 1000 // Scale for visibility
        ] : [0, 0, 0],
        backgroundColor: 'rgba(59, 130, 246, 0.6)',
        borderColor: 'rgba(59, 130, 246, 1)',
        borderWidth: 1
      },
      {
        label: 'Minimum Payment',
        data: minimumPaymentStrategy ? [
          minimumPaymentStrategy.totalInterest,
          minimumPaymentStrategy.totalPayments,
          minimumPaymentStrategy.monthsToPayoff * 1000 // Scale for visibility
        ] : [0, 0, 0],
        backgroundColor: 'rgba(239, 68, 68, 0.6)',
        borderColor: 'rgba(239, 68, 68, 1)',
        borderWidth: 1
      }
    ]
  };

  const timelineChartData = {
    labels: avalancheStrategy?.schedule.slice(0, 60).map(row => `Month ${row.month}`) || [],
    datasets: [
      {
        label: 'Avalanche - Remaining Balance',
        data: avalancheStrategy?.schedule.slice(0, 60).map(row => row.remainingBalance) || [],
        borderColor: 'rgba(34, 197, 94, 1)',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        fill: true
      },
      {
        label: 'Snowball - Remaining Balance',
        data: snowballStrategy?.schedule.slice(0, 60).map(row => row.remainingBalance) || [],
        borderColor: 'rgba(59, 130, 246, 1)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true
      },
      {
        label: 'Minimum Payment - Remaining Balance',
        data: minimumPaymentStrategy?.schedule.slice(0, 60).map(row => row.remainingBalance) || [],
        borderColor: 'rgba(239, 68, 68, 1)',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        fill: true
      }
    ]
  };

  const interestChartData = {
    labels: ['Avalanche Method', 'Snowball Method', 'Minimum Payment'],
    datasets: [
      {
        data: [
          avalancheStrategy?.totalInterest || 0,
          snowballStrategy?.totalInterest || 0,
          minimumPaymentStrategy?.totalInterest || 0
        ],
        backgroundColor: [
          'rgba(34, 197, 94, 0.8)',
          'rgba(59, 130, 246, 0.8)',
          'rgba(239, 68, 68, 0.8)'
        ],
        borderColor: [
          'rgba(34, 197, 94, 1)',
          'rgba(59, 130, 246, 1)',
          'rgba(239, 68, 68, 1)'
        ],
        borderWidth: 1
      }
    ]
  };

  const tool = getToolById('credit-card-payoff-calculator');

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Credit Card Payoff Calculator
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Calculate how long it will take to repay credit card debt and find optimal payment strategies
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Your Credit Cards</h2>
              
              {/* Monthly Payment */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Monthly Payment Amount (₹)
                </label>
                <input
                  type="number"
                  value={monthlyPayment}
                  onChange={(e) => setMonthlyPayment(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="1000"
                />
              </div>

              {/* Credit Cards List */}
              <div className="space-y-4">
                {creditCards.map((card, index) => (
                  <div key={card.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-center mb-3">
                      <h3 className="font-medium text-gray-900">Card {index + 1}</h3>
                      {creditCards.length > 1 && (
                        <button
                          onClick={() => removeCreditCard(card.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          ✕
                        </button>
                      )}
                    </div>
                    
                    <div className="space-y-3">
                      <input
                        type="text"
                        value={card.name}
                        onChange={(e) => updateCreditCard(card.id, 'name', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                        placeholder="Card name"
                      />
                      
                      <input
                        type="number"
                        value={card.balance}
                        onChange={(e) => updateCreditCard(card.id, 'balance', Number(e.target.value))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                        placeholder="Balance"
                      />
                      
                      <input
                        type="number"
                        value={card.interestRate}
                        onChange={(e) => updateCreditCard(card.id, 'interestRate', Number(e.target.value))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                        placeholder="Interest rate (%)"
                      />
                      
                      <div className="flex space-x-2">
                        <input
                          type="number"
                          value={card.minimumPayment}
                          onChange={(e) => updateCreditCard(card.id, 'minimumPayment', Number(e.target.value))}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                          placeholder="Minimum payment"
                        />
                        <select
                          value={card.minimumPaymentType}
                          onChange={(e) => updateCreditCard(card.id, 'minimumPaymentType', e.target.value as 'percentage' | 'fixed')}
                          className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                        >
                          <option value="percentage">%</option>
                          <option value="fixed">₹</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
                
                <button
                  onClick={addCreditCard}
                  className="w-full py-2 px-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-gray-400 hover:text-gray-800 transition-colors"
                >
                  + Add Another Credit Card
                </button>
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-2">
            {avalancheStrategy && snowballStrategy && minimumPaymentStrategy ? (
              <>
                {/* Strategy Comparison */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  {/* Avalanche Method */}
                  <div className="bg-white rounded-lg shadow-lg p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <h3 className="text-xl font-semibold text-gray-900">Avalanche Method</h3>
                    </div>
                    <p className="text-gray-600 mb-4 text-sm">
                      Pay off cards with highest interest rates first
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

                  {/* Snowball Method */}
                  <div className="bg-white rounded-lg shadow-lg p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-3 h-3 bg-blue-500 rounded-full mr-3"></div>
                      <h3 className="text-xl font-semibold text-gray-900">Snowball Method</h3>
                    </div>
                    <p className="text-gray-600 mb-4 text-sm">
                      Pay off cards with smallest balances first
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

                  {/* Minimum Payment */}
                  <div className="bg-white rounded-lg shadow-lg p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-3 h-3 bg-red-500 rounded-full mr-3"></div>
                      <h3 className="text-xl font-semibold text-gray-900">Minimum Payment</h3>
                    </div>
                    <p className="text-gray-600 mb-4 text-sm">
                      Pay only minimum payments
                    </p>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Total Interest:</span>
                        <span className="font-semibold">₹{minimumPaymentStrategy.totalInterest.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Total Payments:</span>
                        <span className="font-semibold">₹{minimumPaymentStrategy.totalPayments.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Months to Payoff:</span>
                        <span className="font-semibold">{minimumPaymentStrategy.monthsToPayoff}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recommendation */}
                <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Recommendation</h3>
                  {avalancheStrategy.totalInterest < snowballStrategy.totalInterest ? (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <p className="text-green-800">
                        <strong>Avalanche Method</strong> saves you ₹{(snowballStrategy.totalInterest - avalancheStrategy.totalInterest).toLocaleString()} more than the Snowball method!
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
                          ? 'bg-green-500 text-white' 
                          : 'bg-gray-200 text-gray-700'
                      }`}
                    >
                      Comparison
                    </button>
                    <button
                      onClick={() => setActiveChart('timeline')}
                      className={`px-4 py-2 rounded-lg ${
                        activeChart === 'timeline' 
                          ? 'bg-green-500 text-white' 
                          : 'bg-gray-200 text-gray-700'
                      }`}
                    >
                      Timeline
                    </button>
                    <button
                      onClick={() => setActiveChart('interest')}
                      className={`px-4 py-2 rounded-lg ${
                        activeChart === 'interest' 
                          ? 'bg-green-500 text-white' 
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
                      className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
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
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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

                    {/* Minimum Payment Schedule */}
                    <div className="bg-white rounded-lg shadow-lg p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Minimum Payment Schedule</h3>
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
                            {minimumPaymentStrategy.schedule.slice(0, 24).map((row) => (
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
                <p className="text-gray-600">Enter your credit card information to see the comparison</p>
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