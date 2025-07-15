"use client";

import { useState } from 'react';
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
  const [copied, setCopied] = useState<null | 'summary' | 'schedule'>(null);
  const [activeChart, setActiveChart] = useState<'breakdown' | 'progress' | 'interest' | 'comparison'>('breakdown');
  const [isCalculated, setIsCalculated] = useState(false);
  const [displayedMonths, setDisplayedMonths] = useState(12);
  const [selectedCurrency, setSelectedCurrency] = useState('INR');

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
  const updateCard = (id: string, field: keyof CreditCard, value: any) => {
    setCards(cards.map(card => 
      card.id === id ? { ...card, [field]: value } : card
    ));
  };

  // Calculate payoff using avalanche method (highest interest first)
  const calculateAvalancheMethod = (): PayoffStrategy => {
    const sortedCards = [...cards].sort((a, b) => b.interestRate - a.interestRate);
    const schedule: PaymentSchedule[] = [];
    let remainingBalances = { ...Object.fromEntries(cards.map(card => [card.id, card.balance])) };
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

    return {
      name: 'Avalanche Method',
      description: 'Pay off highest interest rate cards first',
      totalPayments: schedule.reduce((sum, s) => sum + s.payment, 0),
      totalInterest,
      monthsToPayoff: schedule.length,
      monthlyPayment,
      schedule
    };
  };

  // Calculate payoff using snowball method (lowest balance first)
  const calculateSnowballMethod = (): PayoffStrategy => {
    const sortedCards = [...cards].sort((a, b) => a.balance - b.balance);
    const schedule: PaymentSchedule[] = [];
    let remainingBalances = { ...Object.fromEntries(cards.map(card => [card.id, card.balance])) };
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

    return {
      name: 'Snowball Method',
      description: 'Pay off lowest balance cards first',
      totalPayments: schedule.reduce((sum, s) => sum + s.payment, 0),
      totalInterest,
      monthsToPayoff: schedule.length,
      monthlyPayment,
      schedule
    };
  };

  // Calculate payoff using custom method (proportional to balance)
  const calculateCustomMethod = (): PayoffStrategy => {
    const schedule: PaymentSchedule[] = [];
    let remainingBalances = { ...Object.fromEntries(cards.map(card => [card.id, card.balance])) };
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

    return {
      name: 'Custom Method',
      description: 'Distribute payments proportionally to balances',
      totalPayments: schedule.reduce((sum, s) => sum + s.payment, 0),
      totalInterest,
      monthsToPayoff: schedule.length,
      monthlyPayment,
      schedule
    };
  };

  // Calculate all strategies
  const calculatePayoff = () => {
    const avalanche = calculateAvalancheMethod();
    const snowball = calculateSnowballMethod();
    const custom = calculateCustomMethod();
    
    setResults([avalanche, snowball, custom]);
    setSelectedResult(avalanche);
    setIsCalculated(true);
    setDisplayedMonths(12);
  };

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'schedule') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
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
  };

  // Prepare data for charts
  const breakdownData = selectedResult ? [
    { name: 'Principal', value: selectedResult.totalPayments - selectedResult.totalInterest },
    { name: 'Interest', value: selectedResult.totalInterest }
  ] : [];

  const COLORS = ['#0088FE', '#FF8042'];

  // Prepare progress data
  const progressData = selectedResult?.schedule.map(row => ({
    month: row.month,
    balance: row.remainingBalance,
    paid: selectedResult.totalPayments - row.remainingBalance
  })) || [];

  // Prepare interest data
  const interestData = selectedResult?.schedule.map(row => ({
    month: row.month,
    interest: row.interest,
    principal: row.principal
  })) || [];

  // Prepare comparison data
  const comparisonData = results.map(result => ({
    method: result.name,
    months: result.monthsToPayoff,
    interest: result.totalInterest,
    total: result.totalPayments
  }));

  // Custom tooltips
  const ProgressTooltip = ({ active, payload, label }: {
    active?: boolean;
    payload?: Array<{value: number, name: string, color: string}>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Month {label}</p>
          <p className="text-sm">
            Remaining Balance: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{payload[0].value.toLocaleString()}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const InterestTooltip = ({ active, payload, label }: {
    active?: boolean;
    payload?: Array<{value: number, name: string, color: string}>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      const principal = payload.find((item: any) => item.dataKey === 'principal')?.value;
      const interest = payload.find((item: any) => item.dataKey === 'interest')?.value;
      
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Month {label}</p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-blue-500 mr-1"></span>
            Principal: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{principal?.toLocaleString()}</span>
          </p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-orange-500 mr-1"></span>
            Interest: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{interest?.toLocaleString()}</span>
          </p>
        </div>
      );
    }
    return null;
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
                {cards.map((card, index) => (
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
                  'summary'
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
                  {results.map((result, index) => (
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
                      {getCurrencySymbol(selectedCurrency)}{(totalBalance * 0.18 * 10 - selectedResult.totalInterest).toLocaleString()}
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
                      onClick={() => setActiveChart('breakdown')}
                      className={`btn btn-xs ${activeChart === 'breakdown' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Breakdown
                    </button>
                    <button
                      onClick={() => setActiveChart('progress')}
                      className={`btn btn-xs ${activeChart === 'progress' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Progress
                    </button>
                    <button
                      onClick={() => setActiveChart('interest')}
                      className={`btn btn-xs ${activeChart === 'interest' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Interest
                    </button>
                    <button
                      onClick={() => setActiveChart('comparison')}
                      className={`btn btn-xs ${activeChart === 'comparison' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Compare
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {activeChart === 'breakdown' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={breakdownData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                        >
                          {breakdownData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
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
                        data={progressData}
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
                      <AreaChart
                        data={interestData}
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
                        <Area type="monotone" dataKey="principal" stackId="1" stroke="#0088FE" fill="#0088FE" />
                        <Area type="monotone" dataKey="interest" stackId="1" stroke="#FF8042" fill="#FF8042" />
                        <Legend />
                      </AreaChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'comparison' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={comparisonData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="method" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="months" fill="#0088FE" name="Months" />
                        <Bar dataKey="interest" fill="#FF8042" name="Interest" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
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
    </div>
  );
}
