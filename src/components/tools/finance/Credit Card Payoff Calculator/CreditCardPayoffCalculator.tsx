"use client";

import { useState } from 'react';
import {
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
  BarChart,
  Bar
} from 'recharts';
import AmountInWords from '@/components/AmountInWords';
import CurrencySelector from '@/components/CurrencySelector';
import { getCurrencySymbol } from '@/components/utils/currencyUtils';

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
  totalPayments: number;
  totalInterest: number;
  monthsToPayoff: number;
  monthlyPayment: number;
  schedule: PaymentSchedule[];
  interestSavings: number;
  timeSavings: number;
}

interface PaymentSchedule {
  month: number;
  payment: number;
  principal: number;
  interest: number;
  remainingBalance: number;
  cardBreakdown: { [cardId: string]: number };
}

export default function CreditCardPayoffCalculator() {
  const [cards, setCards] = useState<CreditCard[]>([
    {
      id: '1',
      name: 'Card 1',
      balance: 5000,
      interestRate: 18.99,
      minimumPayment: 2,
      minimumPaymentType: 'percentage'
    }
  ]);
  
  const [monthlyPayment, setMonthlyPayment] = useState(500);
  const [selectedStrategy, setSelectedStrategy] = useState<'avalanche' | 'snowball' | 'custom'>('avalanche');
  const [results, setResults] = useState<PayoffStrategy[]>([]);
  const [selectedResult, setSelectedResult] = useState<PayoffStrategy | null>(null);
  const [activeChart, setActiveChart] = useState<'breakdown' | 'progress' | 'interest' | 'comparison'>('breakdown');
  const [isCalculated, setIsCalculated] = useState(false);
  const [displayedMonths, setDisplayedMonths] = useState(12);
  const [selectedCurrency, setSelectedCurrency] = useState('INR');
  const [isChartLoading, setIsChartLoading] = useState(false);
  const [chartData, setChartData] = useState<{
    breakdown: Array<{ name: string; value: number; fill: string }>;
    progress: Array<{ month: number; balance: number }>;
    interest: Array<{ month: number; principal: number; interest: number }>;
    comparison: Array<{ name: string; 'Total Interest': number; 'Months to Payoff': number; 'Total Payments': number }>;
  }>({
    breakdown: [],
    progress: [],
    interest: [],
    comparison: []
  });

  // Calculate minimum payment for a card
  const calculateMinimumPayment = (card: CreditCard): number => {
    if (card.minimumPaymentType === 'percentage') {
      return Math.max(card.balance * (card.minimumPayment / 100), 25);
    }
    return card.minimumPayment;
  };

  // Calculate total minimum payments
  const calculateTotalMinimumPayments = (): number => {
    return cards.reduce((total, card) => total + calculateMinimumPayment(card), 0);
  };

  // Calculate minimum payment payoff (baseline for comparison)
  const calculateMinimumPaymentPayoff = (): { months: number; totalInterest: number } => {
    const totalBalance = cards.reduce((sum, card) => sum + card.balance, 0);
    const avgRate = cards.reduce((sum, card) => sum + card.interestRate * card.balance, 0) / totalBalance;
    const minPayment = calculateTotalMinimumPayments();
    
    if (minPayment <= 0) return { months: 0, totalInterest: 0 };
    
    let balance = totalBalance;
    let months = 0;
    let totalInterest = 0;
    
    while (balance > 0 && months < 300) {
      const interest = balance * (avgRate / 12 / 100);
      totalInterest += interest;
      const principal = Math.min(minPayment - interest, balance);
      balance = Math.max(0, balance - principal);
      months++;
    }
    
    return { months, totalInterest };
  };

  // Add new card
  const addCard = () => {
    const newCard: CreditCard = {
      id: Date.now().toString(),
      name: `Card ${cards.length + 1}`,
      balance: 0,
      interestRate: 18.99,
      minimumPayment: 2,
      minimumPaymentType: 'percentage'
    };
    setCards([...cards, newCard]);
  };

  // Remove card
  const removeCard = (id: string) => {
    if (cards.length > 1) {
      setCards(cards.filter(card => card.id !== id));
    }
  };

  // Update card
  const updateCard = (id: string, field: keyof CreditCard, value: string | number) => {
    setCards(cards.map(card => 
      card.id === id ? { ...card, [field]: value } : card
    ));
  };

  // Calculate payoff using avalanche method (highest interest first)
  const calculateAvalancheMethod = (): PayoffStrategy => {
    const sortedCards = [...cards].sort((a, b) => b.interestRate - a.interestRate);
    const schedule: PaymentSchedule[] = [];
    const remainingBalances = { ...Object.fromEntries(cards.map(card => [card.id, card.balance])) };
    let month = 1;
    let totalInterest = 0;

    while (Object.values(remainingBalances).some(balance => balance > 0)) {
      let availablePayment = monthlyPayment;
      const monthInterest = { ...remainingBalances };
      const cardBreakdown: { [cardId: string]: number } = {};

      // Calculate interest for each card
      Object.keys(remainingBalances).forEach(cardId => {
        if (remainingBalances[cardId] > 0) {
          const card = cards.find(c => c.id === cardId)!;
          const interest = remainingBalances[cardId] * (card.interestRate / 12 / 100);
          monthInterest[cardId] = interest;
          totalInterest += interest;
        }
      });

      // Pay minimum payments first
      sortedCards.forEach(card => {
        if (remainingBalances[card.id] > 0) {
          const minPayment = calculateMinimumPayment(card);
          const payment = Math.min(minPayment, availablePayment);
          availablePayment -= payment;
          cardBreakdown[card.id] = payment;
        }
      });

      // Apply remaining payment to highest interest card
      if (availablePayment > 0) {
        for (const card of sortedCards) {
          if (remainingBalances[card.id] > 0 && availablePayment > 0) {
            const currentPayment = cardBreakdown[card.id] || 0;
            const additionalPayment = Math.min(availablePayment, remainingBalances[card.id] + monthInterest[card.id]);
            cardBreakdown[card.id] = currentPayment + additionalPayment;
            availablePayment -= additionalPayment;
          }
        }
      }

      // Update balances
      Object.keys(remainingBalances).forEach(cardId => {
        if (remainingBalances[cardId] > 0) {
          const payment = cardBreakdown[cardId] || 0;
          const interest = monthInterest[cardId];
          const principal = Math.min(payment - interest, remainingBalances[cardId]);
          remainingBalances[cardId] = Math.max(0, remainingBalances[cardId] - principal);
        }
      });

      schedule.push({
        month,
        payment: monthlyPayment,
        principal: monthlyPayment - Object.values(monthInterest).reduce((sum, interest) => sum + interest, 0),
        interest: Object.values(monthInterest).reduce((sum, interest) => sum + interest, 0),
        remainingBalance: Object.values(remainingBalances).reduce((sum, balance) => sum + balance, 0),
        cardBreakdown
      });

      month++;
      if (month > 300) break; // Prevent infinite loop
    }

    const minPayoff = calculateMinimumPaymentPayoff();
    const interestSavings = minPayoff.totalInterest - totalInterest;
    const timeSavings = minPayoff.months - schedule.length;

    return {
      name: 'Avalanche Method',
      description: 'Pay off highest interest rate cards first',
      totalPayments: schedule.reduce((sum, s) => sum + s.payment, 0),
      totalInterest,
      monthsToPayoff: schedule.length,
      monthlyPayment,
      schedule,
      interestSavings,
      timeSavings
    };
  };

  // Calculate payoff using snowball method (lowest balance first)
  const calculateSnowballMethod = (): PayoffStrategy => {
    const sortedCards = [...cards].sort((a, b) => a.balance - b.balance);
    const schedule: PaymentSchedule[] = [];
    const remainingBalances = { ...Object.fromEntries(cards.map(card => [card.id, card.balance])) };
    let month = 1;
    let totalInterest = 0;

    while (Object.values(remainingBalances).some(balance => balance > 0)) {
      let availablePayment = monthlyPayment;
      const monthInterest = { ...remainingBalances };
      const cardBreakdown: { [cardId: string]: number } = {};

      // Calculate interest for each card
      Object.keys(remainingBalances).forEach(cardId => {
        if (remainingBalances[cardId] > 0) {
          const card = cards.find(c => c.id === cardId)!;
          const interest = remainingBalances[cardId] * (card.interestRate / 12 / 100);
          monthInterest[cardId] = interest;
          totalInterest += interest;
        }
      });

      // Pay minimum payments first
      sortedCards.forEach(card => {
        if (remainingBalances[card.id] > 0) {
          const minPayment = calculateMinimumPayment(card);
          const payment = Math.min(minPayment, availablePayment);
          availablePayment -= payment;
          cardBreakdown[card.id] = payment;
        }
      });

      // Apply remaining payment to lowest balance card
      if (availablePayment > 0) {
        for (const card of sortedCards) {
          if (remainingBalances[card.id] > 0 && availablePayment > 0) {
            const currentPayment = cardBreakdown[card.id] || 0;
            const additionalPayment = Math.min(availablePayment, remainingBalances[card.id] + monthInterest[card.id]);
            cardBreakdown[card.id] = currentPayment + additionalPayment;
            availablePayment -= additionalPayment;
          }
        }
      }

      // Update balances
      Object.keys(remainingBalances).forEach(cardId => {
        if (remainingBalances[cardId] > 0) {
          const payment = cardBreakdown[cardId] || 0;
          const interest = monthInterest[cardId];
          const principal = Math.min(payment - interest, remainingBalances[cardId]);
          remainingBalances[cardId] = Math.max(0, remainingBalances[cardId] - principal);
        }
      });

      schedule.push({
        month,
        payment: monthlyPayment,
        principal: monthlyPayment - Object.values(monthInterest).reduce((sum, interest) => sum + interest, 0),
        interest: Object.values(monthInterest).reduce((sum, interest) => sum + interest, 0),
        remainingBalance: Object.values(remainingBalances).reduce((sum, balance) => sum + balance, 0),
        cardBreakdown
      });

      month++;
      if (month > 300) break; // Prevent infinite loop
    }

    const minPayoff = calculateMinimumPaymentPayoff();
    const interestSavings = minPayoff.totalInterest - totalInterest;
    const timeSavings = minPayoff.months - schedule.length;

    return {
      name: 'Snowball Method',
      description: 'Pay off lowest balance cards first for quick wins',
      totalPayments: schedule.reduce((sum, s) => sum + s.payment, 0),
      totalInterest,
      monthsToPayoff: schedule.length,
      monthlyPayment,
      schedule,
      interestSavings,
      timeSavings
    };
  };

  // Calculate payoff using custom method (proportional to balance)
  const calculateCustomMethod = (): PayoffStrategy => {
    const schedule: PaymentSchedule[] = [];
    const remainingBalances = { ...Object.fromEntries(cards.map(card => [card.id, card.balance])) };
    let month = 1;
    let totalInterest = 0;

    while (Object.values(remainingBalances).some(balance => balance > 0)) {
      let availablePayment = monthlyPayment;
      const monthInterest = { ...remainingBalances };
      const cardBreakdown: { [cardId: string]: number } = {};

      // Calculate interest for each card
      Object.keys(remainingBalances).forEach(cardId => {
        if (remainingBalances[cardId] > 0) {
          const card = cards.find(c => c.id === cardId)!;
          const interest = remainingBalances[cardId] * (card.interestRate / 12 / 100);
          monthInterest[cardId] = interest;
          totalInterest += interest;
        }
      });

      // Pay minimum payments first
      cards.forEach(card => {
        if (remainingBalances[card.id] > 0) {
          const minPayment = calculateMinimumPayment(card);
          const payment = Math.min(minPayment, availablePayment);
          availablePayment -= payment;
          cardBreakdown[card.id] = payment;
        }
      });

      // Distribute remaining payment proportionally
      if (availablePayment > 0) {
        const totalRemainingBalance = Object.values(remainingBalances).reduce((sum, balance) => sum + balance, 0);
        if (totalRemainingBalance > 0) {
          cards.forEach(card => {
            if (remainingBalances[card.id] > 0) {
              const proportion = remainingBalances[card.id] / totalRemainingBalance;
              const additionalPayment = Math.min(availablePayment * proportion, remainingBalances[card.id] + monthInterest[card.id]);
              cardBreakdown[card.id] = (cardBreakdown[card.id] || 0) + additionalPayment;
              availablePayment -= additionalPayment;
            }
          });
        }
      }

      // Update balances
      Object.keys(remainingBalances).forEach(cardId => {
        if (remainingBalances[cardId] > 0) {
          const payment = cardBreakdown[cardId] || 0;
          const interest = monthInterest[cardId];
          const principal = Math.min(payment - interest, remainingBalances[cardId]);
          remainingBalances[cardId] = Math.max(0, remainingBalances[cardId] - principal);
        }
      });

      schedule.push({
        month,
        payment: monthlyPayment,
        principal: monthlyPayment - Object.values(monthInterest).reduce((sum, interest) => sum + interest, 0),
        interest: Object.values(monthInterest).reduce((sum, interest) => sum + interest, 0),
        remainingBalance: Object.values(remainingBalances).reduce((sum, balance) => sum + balance, 0),
        cardBreakdown
      });

      month++;
      if (month > 300) break; // Prevent infinite loop
    }

    const minPayoff = calculateMinimumPaymentPayoff();
    const interestSavings = minPayoff.totalInterest - totalInterest;
    const timeSavings = minPayoff.months - schedule.length;

    return {
      name: 'Custom Method',
      description: 'Distribute payments proportionally to balances',
      totalPayments: schedule.reduce((sum, s) => sum + s.payment, 0),
      totalInterest,
      monthsToPayoff: schedule.length,
      monthlyPayment,
      schedule,
      interestSavings,
      timeSavings
    };
  };

  // Calculate all strategies
  const calculatePayoff = async () => {
    const avalanche = calculateAvalancheMethod();
    const snowball = calculateSnowballMethod();
    const custom = calculateCustomMethod();
    
    const allResults = [avalanche, snowball, custom];
    setResults(allResults);
    setSelectedResult(avalanche);
    setIsCalculated(true);
    setDisplayedMonths(12);
    
    // Prepare chart data in background
    setIsChartLoading(true);
    try {
      const data = await prepareChartData(avalanche, allResults);
      setChartData(data);
    } catch (error) {
      console.error('Error preparing chart data:', error);
    } finally {
      setIsChartLoading(false);
    }
  };

  // Copy to clipboard
  const copyToClipboard = (content: string) => {
    navigator.clipboard.writeText(content);
  };

  // Download as CSV
  const downloadCSV = () => {
    if (!selectedResult) return;
    
    const headers = 'Month,Payment,Principal,Interest,Remaining Balance\n';
    const csvContent = headers + selectedResult.schedule.map(row => 
      `${row.month},${row.payment},${row.principal},${row.interest},${row.remainingBalance}`
    ).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `credit-card-payoff-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Download as Excel
  const downloadExcel = () => {
    if (!selectedResult) return;
    
    const excelContent = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
        <head>
          <meta charset="UTF-8">
          <title>Credit Card Payoff Schedule</title>
          <style>
            table { border-collapse: collapse; width: 100%; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background-color: #f2f2f2; font-weight: bold; }
            .summary { margin-bottom: 20px; }
          </style>
        </head>
        <body>
          <div class="summary">
            <h2>Credit Card Payoff Summary</h2>
            <table>
              <tr><td>Strategy:</td><td>${selectedResult.name}</td></tr>
              <tr><td>Total Balance:</td><td>${getCurrencySymbol(selectedCurrency)}${cards.reduce((sum, card) => sum + card.balance, 0).toLocaleString()}</td></tr>
              <tr><td>Monthly Payment:</td><td>${getCurrencySymbol(selectedCurrency)}${selectedResult.monthlyPayment.toLocaleString()}</td></tr>
              <tr><td>Time to Payoff:</td><td>${selectedResult.monthsToPayoff} months</td></tr>
              <tr><td>Total Interest:</td><td>${getCurrencySymbol(selectedCurrency)}${selectedResult.totalInterest.toLocaleString()}</td></tr>
              <tr><td>Interest Savings:</td><td>${getCurrencySymbol(selectedCurrency)}${selectedResult.interestSavings.toLocaleString()}</td></tr>
            </table>
          </div>
          <h2>Payment Schedule</h2>
          <table>
            <thead>
              <tr>
                <th>Month</th>
                <th>Payment</th>
                <th>Principal</th>
                <th>Interest</th>
                <th>Remaining Balance</th>
              </tr>
            </thead>
            <tbody>
              ${selectedResult.schedule.map(row => `
                <tr>
                  <td>${row.month}</td>
                  <td>${getCurrencySymbol(selectedCurrency)}${row.payment.toLocaleString()}</td>
                  <td>${getCurrencySymbol(selectedCurrency)}${row.principal.toLocaleString()}</td>
                  <td>${getCurrencySymbol(selectedCurrency)}${row.interest.toLocaleString()}</td>
                  <td>${getCurrencySymbol(selectedCurrency)}${row.remainingBalance.toLocaleString()}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </body>
      </html>
    `;
    
    const blob = new Blob([excelContent], { type: 'application/vnd.ms-excel' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `credit-card-payoff-${new Date().toISOString().split('T')[0]}.xls`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Clear all
  const clearAll = () => {
    setCards([{
      id: '1',
      name: 'Card 1',
      balance: 0,
      interestRate: 18.99,
      minimumPayment: 2,
      minimumPaymentType: 'percentage'
    }]);
    setMonthlyPayment(500);
    setResults([]);
    setSelectedResult(null);
    setIsCalculated(false);
    setDisplayedMonths(12);
    setChartData({
      breakdown: [],
      progress: [],
      interest: [],
      comparison: []
    });
    setIsChartLoading(false);
  };

  // Prepare chart data in background
  const prepareChartData = async (selectedResult: PayoffStrategy | null, results: PayoffStrategy[]) => {
    return new Promise<{
      breakdown: Array<{ name: string; value: number; fill: string }>;
      progress: Array<{ month: number; balance: number }>;
      interest: Array<{ month: number; principal: number; interest: number }>;
      comparison: Array<{ name: string; 'Total Interest': number; 'Months to Payoff': number; 'Total Payments': number }>;
    }>((resolve) => {
      // Use setTimeout to move to next tick and avoid blocking UI
      setTimeout(() => {
        const breakdownData = selectedResult ? [
          { name: 'Principal', value: selectedResult.totalPayments - selectedResult.totalInterest, fill: '#0088FE' },
          { name: 'Interest', value: selectedResult.totalInterest, fill: '#FF8042' }
        ] : [];

        const progressData = selectedResult?.schedule.map(row => ({
          month: row.month,
          balance: row.remainingBalance
        })) || [];

        const interestData = selectedResult?.schedule.map(row => ({
          month: row.month,
          principal: row.principal,
          interest: row.interest
        })) || [];

        const comparisonData = results.map(result => ({
          name: result.name,
          'Total Interest': result.totalInterest,
          'Months to Payoff': result.monthsToPayoff,
          'Total Payments': result.totalPayments
        }));

        resolve({
          breakdown: breakdownData,
          progress: progressData,
          interest: interestData,
          comparison: comparisonData
        });
      }, 0);
    });
  };

  // Custom tooltips
  const ProgressTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) => {
    if (active && payload && payload.length) {
      const value = payload[0].value ?? 0;
      
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Month {label}</p>
          <p className="text-sm">Remaining Balance: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{value.toLocaleString()}</span></p>
        </div>
      );
    }
    return null;
  };

  const InterestTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ dataKey: string; value: number }>; label?: string }) => {
    if (active && payload && payload.length) {
      const principal = payload.find((item) => item.dataKey === 'principal')?.value ?? 0;
      const interest = payload.find((item) => item.dataKey === 'interest')?.value ?? 0;
      
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Month {label}</p>
          <p className="text-sm">Principal: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{principal.toLocaleString()}</span></p>
          <p className="text-sm">Interest: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{interest.toLocaleString()}</span></p>
          <p className="text-sm">Total: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{(principal + interest).toLocaleString()}</span></p>
        </div>
      );
    }
    return null;
  };

  // Handle chart switching with background processing
  const handleChartSwitch = async (chartType: 'breakdown' | 'progress' | 'interest' | 'comparison') => {
    if (activeChart === chartType) return;
    
    setIsChartLoading(true);
    setActiveChart(chartType);
    
    // Simulate processing time for chart data preparation
    setTimeout(() => {
      setIsChartLoading(false);
    }, 300);
  };

  const totalBalance = cards.reduce((sum, card) => sum + card.balance, 0);
  const totalMinimumPayments = calculateTotalMinimumPayments();

  return (
    <div className="space-y-3">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            {/* Credit Cards Section */}
            <div>
              <h3 className="text-lg font-semibold mb-3">Credit Cards</h3>
              <div className="space-y-3">
                {cards.map((card) => (
                  <div key={card.id} className="p-4 border border-base-300 rounded-lg">
                    <div className="flex justify-between items-center mb-3">
                      <h4 className="font-medium">{card.name}</h4>
                      {cards.length > 1 && (
                        <button
                          onClick={() => removeCard(card.id)}
                          className="btn btn-ghost btn-xs text-error"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      )}
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="form-control">
                        <label className="label">
                          <span className="label-text font-medium">Card Name</span>
                        </label>
                        <input
                          type="text"
                          value={card.name}
                          onChange={(e) => updateCard(card.id, 'name', e.target.value)}
                          className="input input-bordered w-full"
                          placeholder="e.g., Chase Visa"
                        />
                      </div>
                      
                      <div className="form-control">
                        <label className="label">
                          <span className="label-text font-medium">Balance</span>
                        </label>
                        <input
                          type="number"
                          value={card.balance}
                          onChange={(e) => updateCard(card.id, 'balance', Number(e.target.value))}
                          className="input input-bordered w-full"
                          placeholder="0"
                          min="0"
                          step="100"
                        />
                      </div>
                      
                      <div className="form-control">
                        <label className="label">
                          <span className="label-text font-medium">Interest Rate (%)</span>
                        </label>
                        <input
                          type="number"
                          value={card.interestRate}
                          onChange={(e) => updateCard(card.id, 'interestRate', Number(e.target.value))}
                          className="input input-bordered w-full"
                          placeholder="18.99"
                          min="0"
                          max="50"
                          step="0.01"
                        />
                      </div>
                      
                      <div className="form-control">
                        <label className="label">
                          <span className="label-text font-medium">Minimum Payment</span>
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="number"
                            value={card.minimumPayment}
                            onChange={(e) => updateCard(card.id, 'minimumPayment', Number(e.target.value))}
                            className="input input-bordered flex-1"
                            placeholder="2"
                            min="0"
                            step="0.01"
                          />
                          <select
                            value={card.minimumPaymentType}
                            onChange={(e) => updateCard(card.id, 'minimumPaymentType', e.target.value as 'percentage' | 'fixed')}
                            className="select select-bordered"
                          >
                            <option value="percentage">%</option>
                            <option value="fixed">{getCurrencySymbol(selectedCurrency)}</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                
                <button
                  onClick={addCard}
                  className="btn btn-outline btn-sm w-full"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  Add Another Card
                </button>
              </div>
            </div>

            {/* Payment Strategy */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Payment Strategy</span>
              </label>
              <select
                value={selectedStrategy}
                onChange={(e) => setSelectedStrategy(e.target.value as 'avalanche' | 'snowball' | 'custom')}
                className="select select-bordered w-full"
              >
                <option value="avalanche">Avalanche Method (Highest Interest First)</option>
                <option value="snowball">Snowball Method (Lowest Balance First)</option>
                <option value="custom">Custom Method (Proportional)</option>
              </select>
              <div className="mt-2 text-sm text-base-content/50">
                {selectedStrategy === 'avalanche' && 'Pay off highest interest rate cards first to minimize total interest'}
                {selectedStrategy === 'snowball' && 'Pay off lowest balance cards first for quick wins and motivation'}
                {selectedStrategy === 'custom' && 'Distribute payments proportionally across all cards'}
              </div>
            </div>

            {/* Monthly Payment */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Monthly Payment Amount</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={monthlyPayment}
                onChange={(e) => setMonthlyPayment(Number(e.target.value))}
                placeholder="Enter monthly payment"
                className="input input-bordered w-full"
                min={totalMinimumPayments}
                step="50"
              />
              <AmountInWords amount={monthlyPayment} currency={selectedCurrency} />
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Minimum required: {getCurrencySymbol(selectedCurrency)}{totalMinimumPayments.toLocaleString()}
                </span>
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
                onClick={() => copyToClipboard(
                  `Total Balance: ${getCurrencySymbol(selectedCurrency)}${totalBalance.toLocaleString()}\nMonthly Payment: ${getCurrencySymbol(selectedCurrency)}${monthlyPayment.toLocaleString()}\nStrategy: ${selectedStrategy}`,
              
                )}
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
          </div>
        </div>

        {/* Results Section - Right Side */}
        <div className="space-y-3">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button
                onClick={calculatePayoff}
                className="btn btn-primary w-full btn-lg"
                disabled={totalBalance <= 0 || monthlyPayment < totalMinimumPayments}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Payoff Plan
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter card details and click Calculate to see payoff strategies
                </p>
              )}
            </div>
          </div>

          {/* Strategy Comparison - Only show when calculated */}
          {isCalculated && results.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Strategy Comparison</h3>
                <div className="space-y-2">
                  {results.map((result) => (
                    <div
                      key={result.name}
                      className={`p-3 rounded-lg border cursor-pointer transition-all ${
                        selectedResult?.name === result.name
                          ? 'border-primary bg-primary/10'
                          : 'border-base-300 hover:border-primary/50'
                      }`}
                      onClick={() => setSelectedResult(result)}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-medium">{result.name}</h4>
                          <p className="text-sm text-base-content/60">{result.description}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-primary">
                            {result.monthsToPayoff} months
                          </div>
                          <div className="text-sm text-base-content/60">
                            {getCurrencySymbol(selectedCurrency)}{result.totalInterest.toLocaleString()} interest
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Selected Strategy Results - Only show when calculated */}
          {isCalculated && selectedResult && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">{selectedResult.name} Results</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Time to Payoff:</span>
                    <span className="font-bold text-lg text-primary">
                      {selectedResult.monthsToPayoff} months
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Interest:</span>
                    <span className="font-semibold text-warning">
                      {getCurrencySymbol(selectedCurrency)}{selectedResult.totalInterest.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Payments:</span>
                    <span className="font-semibold">
                      {getCurrencySymbol(selectedCurrency)}{selectedResult.totalPayments.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Monthly Payment:</span>
                    <span className="font-semibold">
                      {getCurrencySymbol(selectedCurrency)}{selectedResult.monthlyPayment.toLocaleString()}
                    </span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Original Balance:</span>
                    <span className="font-semibold">
                      {getCurrencySymbol(selectedCurrency)}{totalBalance.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Interest Savings vs Min:</span>
                    <span className="font-semibold text-success">
                      {getCurrencySymbol(selectedCurrency)}{selectedResult.interestSavings.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Time Savings vs Min:</span>
                    <span className="font-semibold text-success">
                      {selectedResult.timeSavings} months
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section - Only show when calculated */}
          {isCalculated && selectedResult && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="card-title text-base">Visual Analysis</h3>
                  <div className="flex gap-1">
                    <button
                      onClick={() => handleChartSwitch('breakdown')}
                      className={`btn btn-xs ${activeChart === 'breakdown' ? 'btn-primary' : 'btn-ghost'}`}
                      disabled={isChartLoading}
                    >
                      Breakdown
                    </button>
                    <button
                      onClick={() => handleChartSwitch('progress')}
                      className={`btn btn-xs ${activeChart === 'progress' ? 'btn-primary' : 'btn-ghost'}`}
                      disabled={isChartLoading}
                    >
                      Progress
                    </button>
                    <button
                      onClick={() => handleChartSwitch('interest')}
                      className={`btn btn-xs ${activeChart === 'interest' ? 'btn-primary' : 'btn-ghost'}`}
                      disabled={isChartLoading}
                    >
                      Interest
                    </button>
                    <button
                      onClick={() => handleChartSwitch('comparison')}
                      className={`btn btn-xs ${activeChart === 'comparison' ? 'btn-primary' : 'btn-ghost'}`}
                      disabled={isChartLoading}
                    >
                      Compare
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {isChartLoading ? (
                    <div className="flex justify-center items-center h-full">
                      <svg className="animate-spin h-10 w-10 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    </div>
                  ) : (
                    <>
                      {activeChart === 'breakdown' && (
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
                              label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                            >
                              {chartData.breakdown.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.fill} />
                              ))}
                            </Pie>
                            <Tooltip 
                              formatter={(value) => [`${getCurrencySymbol(selectedCurrency)}${Number(value).toLocaleString()}`, '']}
                            />
                            <Legend />
                          </PieChart>
                        </ResponsiveContainer>
                      )}
                      
                      {activeChart === 'progress' && (
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart
                            data={chartData.progress}
                            margin={{
                              top: 10,
                              right: 30,
                              left: 0,
                              bottom: 0,
                            }}
                          >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="month" />
                            <YAxis 
                              tickFormatter={(value) => `${getCurrencySymbol(selectedCurrency)}${(value / 1000).toFixed(0)}k`}
                            />
                            <Tooltip content={<ProgressTooltip />} />
                            <Line type="monotone" dataKey="balance" stroke="#8884d8" strokeWidth={2} dot={false} />
                            <Legend />
                          </LineChart>
                        </ResponsiveContainer>
                      )}
                      
                      {activeChart === 'interest' && (
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart
                            data={chartData.interest}
                            margin={{
                              top: 10,
                              right: 30,
                              left: 0,
                              bottom: 0,
                            }}
                          >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="month" />
                            <YAxis 
                              tickFormatter={(value) => `${getCurrencySymbol(selectedCurrency)}${(value / 1000).toFixed(0)}k`}
                            />
                            <Tooltip content={<InterestTooltip />} />
                            <Line type="monotone" dataKey="principal" stroke="#0088FE" strokeWidth={2} dot={false} />
                            <Line type="monotone" dataKey="interest" stroke="#FF8042" strokeWidth={2} dot={false} />
                            <Legend />
                          </LineChart>
                        </ResponsiveContainer>
                      )}
                      
                      {activeChart === 'comparison' && (
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart
                            data={chartData.comparison}
                            margin={{
                              top: 10,
                              right: 30,
                              left: 0,
                              bottom: 0,
                            }}
                          >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="Months to Payoff" fill="#0088FE" name="Months" />
                            <Bar dataKey="Total Interest" fill="#FF8042" name="Interest" />
                          </BarChart>
                        </ResponsiveContainer>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Quick Actions - Only show when calculated */}
          {isCalculated && selectedResult && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Quick Actions</h3>
                <div className="space-y-2">
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => copyToClipboard(
                        selectedResult.schedule.map(row => 
                          `Month ${row.month}: Payment ${getCurrencySymbol(selectedCurrency)}${row.payment}, Principal ${getCurrencySymbol(selectedCurrency)}${row.principal}, Interest ${getCurrencySymbol(selectedCurrency)}${row.interest}, Balance ${getCurrencySymbol(selectedCurrency)}${row.remainingBalance}`
                        ).join('\n')
                      )}
                      disabled={selectedResult.schedule.length === 0}
                      className="btn btn-outline btn-sm"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      Copy Schedule
                    </button>
                    <button
                      onClick={downloadCSV}
                      disabled={selectedResult.schedule.length === 0}
                      className="btn btn-outline btn-sm"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      Download CSV
                    </button>
                    <button
                      onClick={downloadExcel}
                      disabled={selectedResult.schedule.length === 0}
                      className="btn btn-outline btn-sm"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      Download Excel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Payment Schedule */}
      {isCalculated && selectedResult && selectedResult.schedule.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Payment Schedule</h3>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Month</th>
                    <th>Payment</th>
                    <th>Principal</th>
                    <th>Interest</th>
                    <th>Remaining Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedResult.schedule.slice(0, displayedMonths).map((row) => (
                    <tr key={row.month}>
                      <td className="font-mono">{row.month}</td>
                      <td className="font-mono">{getCurrencySymbol(selectedCurrency)}{row.payment.toLocaleString()}</td>
                      <td className="font-mono">{getCurrencySymbol(selectedCurrency)}{row.principal.toLocaleString()}</td>
                      <td className="font-mono">{getCurrencySymbol(selectedCurrency)}{row.interest.toLocaleString()}</td>
                      <td className="font-mono">{getCurrencySymbol(selectedCurrency)}{row.remainingBalance.toLocaleString()}</td>
                    </tr>
                  ))}
                  {selectedResult.schedule.length > displayedMonths && (
                    <tr>
                      <td colSpan={5} className="text-center text-base-content/60">
                        ... and {selectedResult.schedule.length - displayedMonths} more months
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <div className="mt-4 text-center">
              {selectedResult.schedule.length > displayedMonths ? (
                <button
                  onClick={() => setDisplayedMonths(Math.min(displayedMonths + 20, selectedResult.schedule.length))}
                  className="btn btn-outline btn-sm"
                >
                  Show {Math.min(20, selectedResult.schedule.length - displayedMonths)} More Months
                </button>
              ) : (
                <div className="text-sm text-base-content/60">
                  All {selectedResult.schedule.length} months displayed
                </div>
              )}
            </div>
          </div>
        </div>
      )}

         {/* Credit Card Payoff Formula */}
         <div className="card bg-base-200/30 border border-base-300/50">
              <div className="card-body p-4">
                <h3 className="card-title text-sm font-medium text-base-content/80 mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                  Credit Card Payoff Formulas
                </h3>
                <div className="text-sm text-base-content/70 space-y-3">
                  {/* Minimum Payment Formula */}
                  <div>
                    <div className="font-semibold text-xs text-base-content/80 mb-1">Minimum Payment:</div>
                    <div className="font-mono bg-base-100 p-2 rounded border text-center">
                      <div className="text-sm font-semibold">
                        {cards[0]?.minimumPaymentType === 'percentage' ? 'Min Payment = Balance × (Min%) / 100' : 'Min Payment = Fixed Amount'}
                      </div>
                    </div>
                  </div>
                  
                  {/* Interest Calculation Formula */}
                  <div>
                    <div className="font-semibold text-xs text-base-content/80 mb-1">Monthly Interest:</div>
                    <div className="font-mono bg-base-100 p-2 rounded border text-center">
                      <div className="text-sm font-semibold">Interest = Balance × (Annual Rate ÷ 12 ÷ 100)</div>
                    </div>
                  </div>
                  
                  {/* Payoff Strategy Formulas */}
                  <div>
                    <div className="font-semibold text-xs text-base-content/80 mb-1">Payoff Strategies:</div>
                    <div className="font-mono bg-base-100 p-2 rounded border text-center">
                      <div className="text-sm font-semibold">
                        Avalanche: Pay highest interest first<br/>
                        Snowball: Pay lowest balance first<br/>
                        Custom: Distribute proportionally
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    <div><strong>Balance</strong> = Current card balance</div>
                    <div><strong>Rate</strong> = Annual interest rate</div>
                    <div><strong>Min%</strong> = Minimum payment percentage</div>
                    <div><strong>Payment</strong> = Monthly payment amount</div>
                  </div>
                  <div className="text-xs text-base-content/60 mt-2 p-2 bg-base-100 rounded border">
                    <strong>Credit Card Features:</strong> High interest rates (15-25%), compound interest, minimum payments often only cover interest. Payoff strategies can save thousands in interest.
                  </div>
                </div>
              </div>
            </div>
    </div>
  );
}
