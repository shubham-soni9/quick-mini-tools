"use client";

import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface Calculation {
  billAmount: number;
  tipPercent: number;
  tipAmount: number;
  totalAmount: number;
  splitCount: number;
  perPerson: number;
  timestamp: Date;
}

const TipCalculator: React.FC = () => {
  const [billAmount, setBillAmount] = useState<string>('');
  const [tipPercent, setTipPercent] = useState<string>('15');
  const [splitCount, setSplitCount] = useState<string>('1');
  const [tipAmount, setTipAmount] = useState<string>('');
  const [totalAmount, setTotalAmount] = useState<string>('');
  const [perPerson, setPerPerson] = useState<string>('');
  const [history, setHistory] = useState<Calculation[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  const tipPresets = [
    { value: '10', label: '10% (Poor)' },
    { value: '15', label: '15% (Good)' },
    { value: '18', label: '18% (Very Good)' },
    { value: '20', label: '20% (Excellent)' },
    { value: '25', label: '25% (Outstanding)' }
  ];

  const calculateTip = () => {
    const bill = parseFloat(billAmount);
    const tip = parseFloat(tipPercent);
    const split = parseInt(splitCount);
    
    if (bill > 0 && tip >= 0 && split > 0) {
      const tipAmt = (bill * tip) / 100;
      const total = bill + tipAmt;
      const perPersonAmt = total / split;
      
      setTipAmount(tipAmt.toFixed(2));
      setTotalAmount(total.toFixed(2));
      setPerPerson(perPersonAmt.toFixed(2));
      addToHistory(bill, tip, tipAmt, total, split, perPersonAmt);
    }
  };

  const addToHistory = (bill: number, tip: number, tipAmt: number, total: number, split: number, perPerson: number) => {
    const newCalc = { 
      billAmount: bill, 
      tipPercent: tip, 
      tipAmount: tipAmt, 
      totalAmount: total, 
      splitCount: split, 
      perPerson: perPerson, 
      timestamp: new Date() 
    };
    const newHistory = [newCalc, ...history.slice(0, 9)];
    setHistory(newHistory);
    localStorage.setItem('tipHistory', JSON.stringify(newHistory));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('tipHistory');
  };

  const quickExamples = [
    { bill: '50', tip: '15', split: '2', description: '$50 bill, 15% tip, 2 people' },
    { bill: '100', tip: '20', split: '4', description: '$100 bill, 20% tip, 4 people' },
    { bill: '75', tip: '18', split: '3', description: '$75 bill, 18% tip, 3 people' },
    { bill: '25', tip: '10', split: '1', description: '$25 bill, 10% tip, 1 person' }
  ];

  const chartData = Array.from({ length: 20 }, (_, i) => {
    const bill = (i + 1) * 10;
    const tip15 = (bill * 15) / 100;
    const tip20 = (bill * 20) / 100;
    const tip25 = (bill * 25) / 100;
    return { bill, tip15, tip20, tip25 };
  });

  useEffect(() => {
    const saved = localStorage.getItem('tipHistory');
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
    if (billAmount && tipPercent && splitCount) {
      calculateTip();
    }
  }, [billAmount, tipPercent, splitCount]);

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Tip Calculator
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Calculate tips and split bills among multiple people
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Bill Amount</span>
                </label>
                <input
                  type="number"
                  value={billAmount}
                  onChange={(e) => setBillAmount(e.target.value)}
                  placeholder="Enter bill amount"
                  className="input input-bordered w-full"
                />
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Tip Percentage</span>
                </label>
                <select
                  value={tipPercent}
                  onChange={(e) => setTipPercent(e.target.value)}
                  className="select select-bordered w-full"
                >
                  {tipPresets.map(preset => (
                    <option key={preset.value} value={preset.value}>
                      {preset.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Split Between</span>
                </label>
                <input
                  type="number"
                  value={splitCount}
                  onChange={(e) => setSplitCount(e.target.value)}
                  placeholder="Number of people"
                  className="input input-bordered w-full"
                />
              </div>
            </div>

            <div className="divider"></div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Tip Amount</span>
                </label>
                <div className="bg-base-200 rounded-lg p-3">
                  <div className="text-lg font-mono text-base-content">
                    ${tipAmount || '0.00'}
                  </div>
                </div>
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Total Amount</span>
                </label>
                <div className="bg-base-200 rounded-lg p-3">
                  <div className="text-lg font-mono text-base-content">
                    ${totalAmount || '0.00'}
                  </div>
                </div>
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Per Person</span>
                </label>
                <div className="bg-base-200 rounded-lg p-3">
                  <div className="text-lg font-mono text-base-content">
                    ${perPerson || '0.00'}
                  </div>
                </div>
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Tip %</span>
                </label>
                <div className="bg-base-200 rounded-lg p-3">
                  <div className="text-lg font-mono text-base-content">
                    {tipPercent || '0'}%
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
                      setBillAmount(example.bill);
                      setTipPercent(example.tip);
                      setSplitCount(example.split);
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
              <h3 className="card-title text-base">Tip Amount Comparison</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="bill" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="tip15" stroke="#3b82f6" name="15% Tip" />
                    <Line type="monotone" dataKey="tip20" stroke="#10b981" name="20% Tip" />
                    <Line type="monotone" dataKey="tip25" stroke="#f59e0b" name="25% Tip" />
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
                              ${item.billAmount} + {item.tipPercent}% = ${item.totalAmount}
                            </div>
                            <div className="text-base-content/50 text-xs mt-1">
                              Split {item.splitCount} ways: ${item.perPerson} each
                            </div>
                            <div className="text-base-content/50 text-xs mt-1">
                              {item.timestamp.toLocaleString()}
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              setBillAmount(item.billAmount.toString());
                              setTipPercent(item.tipPercent.toString());
                              setSplitCount(item.splitCount.toString());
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
          <h3 className="card-title text-base">About Tip Calculator</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80">
              Calculate tips and split bills for restaurants, services, and group expenses.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Standard Tip Rates:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>10%:</strong> Basic service or poor experience</li>
                  <li>• <strong>15%:</strong> Standard service (most common)</li>
                  <li>• <strong>18%:</strong> Good service</li>
                  <li>• <strong>20%:</strong> Excellent service</li>
                  <li>• <strong>25%:</strong> Outstanding service</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Formulas:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Tip Amount:</strong> Bill Amount × (Tip % ÷ 100)</li>
                  <li>• <strong>Total Amount:</strong> Bill Amount + Tip Amount</li>
                  <li>• <strong>Per Person:</strong> Total Amount ÷ Number of People</li>
                </ul>
              </div>
            </div>
            <div className="bg-base-200 p-3 rounded-lg">
              <h4 className="font-medium mb-2">Applications:</h4>
              <ul className="space-y-1 text-xs">
                <li>• Restaurant dining and service tips</li>
                <li>• Group expense splitting</li>
                <li>• Service industry calculations</li>
                <li>• Budget planning for dining out</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TipCalculator; 