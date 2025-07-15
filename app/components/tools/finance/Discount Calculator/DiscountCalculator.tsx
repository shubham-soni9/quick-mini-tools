"use client";

import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface Calculation {
  originalPrice: number;
  discountPercent: number;
  discountAmount: number;
  finalPrice: number;
  timestamp: Date;
}

const DiscountCalculator: React.FC = () => {
  const [originalPrice, setOriginalPrice] = useState<string>('');
  const [discountPercent, setDiscountPercent] = useState<string>('');
  const [discountAmount, setDiscountAmount] = useState<string>('');
  const [finalPrice, setFinalPrice] = useState<string>('');
  const [mode, setMode] = useState<'percent' | 'amount'>('percent');
  const [history, setHistory] = useState<Calculation[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  const calculateDiscount = () => {
    const original = parseFloat(originalPrice);
    if (original <= 0) return;

    if (mode === 'percent') {
      const percent = parseFloat(discountPercent);
      if (percent >= 0 && percent <= 100) {
        const discount = (original * percent) / 100;
        const final = original - discount;
        setDiscountAmount(discount.toFixed(2));
        setFinalPrice(final.toFixed(2));
        addToHistory(original, percent, discount, final);
      }
    } else {
      const amount = parseFloat(discountAmount);
      if (amount >= 0 && amount <= original) {
        const percent = (amount / original) * 100;
        const final = original - amount;
        setDiscountPercent(percent.toFixed(2));
        setFinalPrice(final.toFixed(2));
        addToHistory(original, percent, amount, final);
      }
    }
  };

  const addToHistory = (original: number, percent: number, amount: number, final: number) => {
    const newCalc = { originalPrice: original, discountPercent: percent, discountAmount: amount, finalPrice: final, timestamp: new Date() };
    const newHistory = [newCalc, ...history.slice(0, 9)];
    setHistory(newHistory);
    localStorage.setItem('discountHistory', JSON.stringify(newHistory));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('discountHistory');
  };

  const quickExamples = [
    { original: '100', percent: '10', description: '10% off $100' },
    { original: '50', percent: '20', description: '20% off $50' },
    { original: '200', percent: '15', description: '15% off $200' },
    { original: '75', percent: '25', description: '25% off $75' }
  ];

  const chartData = Array.from({ length: 20 }, (_, i) => {
    const percent = i * 5;
    const original = 100;
    const discount = (original * percent) / 100;
    const final = original - discount;
    return { percent, original, discount, final };
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>, setter: React.Dispatch<React.SetStateAction<string>>) => {
    setter(e.target.value);
  };

  const handleModeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setMode(e.target.value as 'percent' | 'amount');
  };

  useEffect(() => {
    const saved = localStorage.getItem('discountHistory');
    if (saved) {
      try {
        setHistory(JSON.parse(saved).map((item: any) => ({
          ...item,
          timestamp: new Date(item.timestamp)
        })));
      } catch (error) {
        console.error('Failed to load history');
      }
    }
  }, []);

  useEffect(() => {
    calculateDiscount();
  }, [originalPrice, discountPercent, discountAmount, mode, calculateDiscount]);

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Discount Calculator
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Calculate discounts by percentage or amount
            </p>

            <div className="tabs tabs-boxed">
              <button
                className={`tab ${mode === 'percent' ? 'tab-active' : ''}`}
                onClick={() => setMode('percent')}
              >
                Percentage Discount
              </button>
              <button
                className={`tab ${mode === 'amount' ? 'tab-active' : ''}`}
                onClick={() => setMode('amount')}
              >
                Amount Discount
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Original Price</span>
                </label>
                <input
                  type="number"
                  value={originalPrice}
                  onChange={(e) => handleInputChange(e, setOriginalPrice)}
                  placeholder="Enter original price"
                  className="input input-bordered w-full"
                />
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">
                    {mode === 'percent' ? 'Discount %' : 'Discount Amount'}
                  </span>
                </label>
                <input
                  type="number"
                  value={mode === 'percent' ? discountPercent : discountAmount}
                  onChange={(e) => handleInputChange(e, mode === 'percent' ? setDiscountPercent : setDiscountAmount)}
                  placeholder={mode === 'percent' ? 'Enter discount %' : 'Enter discount amount'}
                  className="input input-bordered w-full"
                />
              </div>
            </div>

            <div className="divider"></div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Discount Amount</span>
                </label>
                <div className="bg-base-200 rounded-lg p-3">
                  <div className="text-lg font-mono text-base-content">
                    ${discountAmount || '0.00'}
                  </div>
                </div>
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Discount %</span>
                </label>
                <div className="bg-base-200 rounded-lg p-3">
                  <div className="text-lg font-mono text-base-content">
                    {discountPercent || '0'}%
                  </div>
                </div>
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Final Price</span>
                </label>
                <div className="bg-base-200 rounded-lg p-3">
                  <div className="text-lg font-mono text-base-content">
                    ${finalPrice || '0.00'}
                  </div>
                </div>
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Quick Examples</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {quickExamples.map((example, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setOriginalPrice(example.original);
                      setDiscountPercent(example.percent);
                      setMode('percent');
                    }}
                    className="btn btn-outline btn-xs"
                  >
                    {example.description}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3 flex-1">
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Discount Impact Chart</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="percent" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="original" stroke="#3b82f6" name="Original Price" />
                    <Line type="monotone" dataKey="final" stroke="#10b981" name="Final Price" />
                    <Line type="monotone" dataKey="discount" stroke="#f59e0b" name="Discount Amount" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <div className="flex justify-between items-center mb-4">
                <h3 className="card-title text-base">Calculation History</h3>
                <div className="space-x-2">
                  <button
                    onClick={() => setShowHistory(!showHistory)}
                    className="btn btn-xs btn-outline"
                  >
                    {showHistory ? 'Hide' : 'Show'} History
                  </button>
                  {history.length > 0 && (
                    <button onClick={clearHistory} className="btn btn-xs btn-error">
                      Clear
                    </button>
                  )}
                </div>
              </div>
              
              {showHistory && (
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {history.length === 0 ? (
                    <p className="text-base-content/50 text-sm">No calculation history yet.</p>
                  ) : (
                    history.map((item, index) => (
                      <div key={index} className="bg-base-200 p-3 rounded-lg text-sm">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="font-mono">
                              ${item.originalPrice} - {item.discountPercent.toFixed(1)}% = ${item.finalPrice}
                            </div>
                            <div className="text-base-content/50 text-xs mt-1">
                              {item.timestamp.toLocaleString()}
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              setOriginalPrice(item.originalPrice.toString());
                              setDiscountPercent(item.discountPercent.toString());
                              setMode('percent');
                            }}
                            className="ml-2 btn btn-xs btn-ghost"
                          >
                            Use
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About Discount Calculator</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80">
              Calculate discounts, savings, and final prices for shopping and financial planning.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Formulas:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Discount Amount:</strong> Original Price × (Discount % ÷ 100)</li>
                  <li>• <strong>Final Price:</strong> Original Price - Discount Amount</li>
                  <li>• <strong>Discount %:</strong> (Discount Amount ÷ Original Price) × 100</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Applications:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Shopping and sales calculations</li>
                  <li>• Price comparison analysis</li>
                  <li>• Budget planning and savings</li>
                  <li>• Business pricing strategies</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiscountCalculator; 