"use client";

import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface Calculation {
  baseAmount: number;
  gstRate: number;
  gstAmount: number;
  totalAmount: number;
  timestamp: Date;
}

const GSTCalculator: React.FC = () => {
  const [baseAmount, setBaseAmount] = useState<string>('');
  const [gstRate, setGstRate] = useState<string>('18');
  const [gstAmount, setGstAmount] = useState<string>('');
  const [totalAmount, setTotalAmount] = useState<string>('');
  const [mode, setMode] = useState<'base-to-total' | 'total-to-base'>('base-to-total');
  const [history, setHistory] = useState<Calculation[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  const gstRates = [
    { value: '0', label: '0% (Exempt)' },
    { value: '5', label: '5% (Reduced)' },
    { value: '12', label: '12% (Standard)' },
    { value: '18', label: '18% (Standard)' },
    { value: '28', label: '28% (Luxury)' }
  ];

  const calculateGST = () => {
    const base = parseFloat(baseAmount);
    const rate = parseFloat(gstRate);
    
    if (base > 0 && rate >= 0) {
      const gst = (base * rate) / 100;
      const total = base + gst;
      setGstAmount(gst.toFixed(2));
      setTotalAmount(total.toFixed(2));
      addToHistory(base, rate, gst, total);
    }
  };

  const calculateFromTotal = () => {
    const total = parseFloat(totalAmount);
    const rate = parseFloat(gstRate);
    
    if (total > 0 && rate >= 0) {
      const base = total / (1 + rate / 100);
      const gst = total - base;
      setBaseAmount(base.toFixed(2));
      setGstAmount(gst.toFixed(2));
      addToHistory(base, rate, gst, total);
    }
  };

  const addToHistory = (base: number, rate: number, gst: number, total: number) => {
    const newCalc = { baseAmount: base, gstRate: rate, gstAmount: gst, totalAmount: total, timestamp: new Date() };
    const newHistory = [newCalc, ...history.slice(0, 9)];
    setHistory(newHistory);
    localStorage.setItem('gstHistory', JSON.stringify(newHistory));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('gstHistory');
  };

  const quickExamples = [
    { base: '1000', rate: '18', description: '₹1000 + 18% GST' },
    { base: '500', rate: '12', description: '₹500 + 12% GST' },
    { base: '2000', rate: '28', description: '₹2000 + 28% GST' },
    { base: '750', rate: '5', description: '₹750 + 5% GST' }
  ];

  const chartData = Array.from({ length: 20 }, (_, i) => {
    const base = (i + 1) * 100;
    const rate = 18;
    const gst = (base * rate) / 100;
    const total = base + gst;
    return { base, gst, total, rate };
  });

  useEffect(() => {
    const saved = localStorage.getItem('gstHistory');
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
    if (mode === 'base-to-total' && baseAmount && gstRate) {
      calculateGST();
    } else if (mode === 'total-to-base' && totalAmount && gstRate) {
      calculateFromTotal();
    }
  }, [baseAmount, totalAmount, gstRate, mode]);

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                GST Calculator
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Calculate GST (Goods and Services Tax) for Indian businesses
            </p>

            <div className="tabs tabs-boxed">
              <button
                className={`tab ${mode === 'base-to-total' ? 'tab-active' : ''}`}
                onClick={() => setMode('base-to-total')}
              >
                Base → Total
              </button>
              <button
                className={`tab ${mode === 'total-to-base' ? 'tab-active' : ''}`}
                onClick={() => setMode('total-to-base')}
              >
                Total → Base
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mode === 'base-to-total' ? (
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium">Base Amount (₹)</span>
                  </label>
                  <input
                    type="number"
                    value={baseAmount}
                    onChange={(e) => setBaseAmount(e.target.value)}
                    placeholder="Enter base amount"
                    className="input input-bordered w-full"
                  />
                </div>
              ) : (
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium">Total Amount (₹)</span>
                  </label>
                  <input
                    type="number"
                    value={totalAmount}
                    onChange={(e) => setTotalAmount(e.target.value)}
                    placeholder="Enter total amount"
                    className="input input-bordered w-full"
                  />
                </div>
              )}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">GST Rate</span>
                </label>
                <select
                  value={gstRate}
                  onChange={(e) => setGstRate(e.target.value)}
                  className="select select-bordered w-full"
                >
                  {gstRates.map(rate => (
                    <option key={rate.value} value={rate.value}>
                      {rate.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="divider"></div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Base Amount</span>
                </label>
                <div className="bg-base-200 rounded-lg p-3">
                  <div className="text-lg font-mono text-base-content">
                    ₹{baseAmount || '0.00'}
                  </div>
                </div>
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">GST Amount</span>
                </label>
                <div className="bg-base-200 rounded-lg p-3">
                  <div className="text-lg font-mono text-base-content">
                    ₹{gstAmount || '0.00'}
                  </div>
                </div>
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Total Amount</span>
                </label>
                <div className="bg-base-200 rounded-lg p-3">
                  <div className="text-lg font-mono text-base-content">
                    ₹{totalAmount || '0.00'}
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
                      setBaseAmount(example.base);
                      setGstRate(example.rate);
                      setMode('base-to-total');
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
              <h3 className="card-title text-base">GST Impact Chart</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="base" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="base" stroke="#3b82f6" name="Base Amount" />
                    <Line type="monotone" dataKey="gst" stroke="#f59e0b" name="GST Amount" />
                    <Line type="monotone" dataKey="total" stroke="#10b981" name="Total Amount" />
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
                              ₹{item.baseAmount} + {item.gstRate}% = ₹{item.totalAmount}
                            </div>
                            <div className="text-base-content/50 text-xs mt-1">
                              {item.timestamp.toLocaleString()}
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              setBaseAmount(item.baseAmount.toString());
                              setGstRate(item.gstRate.toString());
                              setMode('base-to-total');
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
          <h3 className="card-title text-base">About GST Calculator</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80">
              Calculate Goods and Services Tax (GST) for Indian businesses and consumers.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">GST Rates in India:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>0%:</strong> Essential goods and services</li>
                  <li>• <strong>5%:</strong> Reduced rate items</li>
                  <li>• <strong>12%:</strong> Standard rate items</li>
                  <li>• <strong>18%:</strong> Standard rate items</li>
                  <li>• <strong>28%:</strong> Luxury and sin goods</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Formulas:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>GST Amount:</strong> Base Amount × (GST Rate ÷ 100)</li>
                  <li>• <strong>Total Amount:</strong> Base Amount + GST Amount</li>
                  <li>• <strong>Base Amount:</strong> Total Amount ÷ (1 + GST Rate ÷ 100)</li>
                </ul>
              </div>
            </div>
            <div className="bg-base-200 p-3 rounded-lg">
              <h4 className="font-medium mb-2">Applications:</h4>
              <ul className="space-y-1 text-xs">
                <li>• Business invoicing and billing</li>
                <li>• Tax compliance and reporting</li>
                <li>• Price calculation for consumers</li>
                <li>• Financial planning and budgeting</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GSTCalculator; 