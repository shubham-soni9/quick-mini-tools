"use client";

import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface Calculation {
  totalPrice: number;
  quantity: number;
  unitPrice: number;
  timestamp: Date;
}

const UnitPriceCalculator: React.FC = () => {
  const [totalPrice, setTotalPrice] = useState<string>('');
  const [quantity, setQuantity] = useState<string>('');
  const [unitPrice, setUnitPrice] = useState<string>('');
  const [mode, setMode] = useState<'total-to-unit' | 'unit-to-total'>('total-to-unit');
  const [history, setHistory] = useState<Calculation[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  const calculateUnitPrice = () => {
    const total = parseFloat(totalPrice);
    const qty = parseFloat(quantity);
    if (total > 0 && qty > 0) {
      const unit = total / qty;
      setUnitPrice(unit.toFixed(2));
      addToHistory(total, qty, unit);
    }
  };

  const calculateTotalPrice = () => {
    const unit = parseFloat(unitPrice);
    const qty = parseFloat(quantity);
    if (unit > 0 && qty > 0) {
      const total = unit * qty;
      setTotalPrice(total.toFixed(2));
      addToHistory(total, qty, unit);
    }
  };

  const addToHistory = (total: number, qty: number, unit: number) => {
    const newCalc = { totalPrice: total, quantity: qty, unitPrice: unit, timestamp: new Date() };
    const newHistory = [newCalc, ...history.slice(0, 9)];
    setHistory(newHistory);
    localStorage.setItem('unitPriceHistory', JSON.stringify(newHistory));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('unitPriceHistory');
  };

  const quickExamples = [
    { total: '100', quantity: '10', description: '100 for 10 items' },
    { total: '50', quantity: '5', description: '50 for 5 items' },
    { total: '200', quantity: '20', description: '200 for 20 items' },
    { total: '75', quantity: '15', description: '75 for 15 items' }
  ];

  const chartData = Array.from({ length: 20 }, (_, i) => ({
    quantity: i + 1,
    unitPrice5: 5,
    unitPrice10: 10,
    unitPrice15: 15
  }));

  useEffect(() => {
    const saved = localStorage.getItem('unitPriceHistory');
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
    if (mode === 'total-to-unit' && totalPrice && quantity) {
      calculateUnitPrice();
    } else if (mode === 'unit-to-total' && unitPrice && quantity) {
      calculateTotalPrice();
    }
  }, [totalPrice, quantity, unitPrice, mode]);

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Unit Price Calculator
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Calculate unit price from total cost or total cost from unit price
            </p>

            <div className="tabs tabs-boxed">
              <button
                className={`tab ${mode === 'total-to-unit' ? 'tab-active' : ''}`}
                onClick={() => setMode('total-to-unit')}
              >
                Total → Unit Price
              </button>
              <button
                className={`tab ${mode === 'unit-to-total' ? 'tab-active' : ''}`}
                onClick={() => setMode('unit-to-total')}
              >
                Unit Price → Total
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mode === 'total-to-unit' ? (
                <>
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium">Total Price</span>
                    </label>
                    <input
                      type="number"
                      value={totalPrice}
                      onChange={(e) => setTotalPrice(e.target.value)}
                      placeholder="Enter total price"
                      className="input input-bordered w-full"
                    />
                  </div>
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium">Quantity</span>
                    </label>
                    <input
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      placeholder="Enter quantity"
                      className="input input-bordered w-full"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium">Unit Price</span>
                    </label>
                    <input
                      type="number"
                      value={unitPrice}
                      onChange={(e) => setUnitPrice(e.target.value)}
                      placeholder="Enter unit price"
                      className="input input-bordered w-full"
                    />
                  </div>
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium">Quantity</span>
                    </label>
                    <input
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      placeholder="Enter quantity"
                      className="input input-bordered w-full"
                    />
                  </div>
                </>
              )}
            </div>

            <div className="divider"></div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Result</span>
              </label>
              <div className="bg-base-200 rounded-lg p-4">
                <div className="text-2xl font-mono text-base-content">
                  {mode === 'total-to-unit' && unitPrice ? `$${unitPrice} per unit` :
                   mode === 'unit-to-total' && totalPrice ? `$${totalPrice} total` :
                   'Enter values to calculate'}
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
                      setTotalPrice(example.total);
                      setQuantity(example.quantity);
                      setMode('total-to-unit');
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
              <h3 className="card-title text-base">Unit Price Comparison</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="quantity" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="unitPrice5" stroke="#3b82f6" name="$5/unit" />
                    <Line type="monotone" dataKey="unitPrice10" stroke="#10b981" name="$10/unit" />
                    <Line type="monotone" dataKey="unitPrice15" stroke="#f59e0b" name="$15/unit" />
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
                              ${item.totalPrice} ÷ {item.quantity} = ${item.unitPrice.toFixed(2)}/unit
                            </div>
                            <div className="text-base-content/50 text-xs mt-1">
                              {item.timestamp.toLocaleString()}
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              setTotalPrice(item.totalPrice.toString());
                              setQuantity(item.quantity.toString());
                              setMode('total-to-unit');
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
          <h3 className="card-title text-base">About Unit Price Calculator</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80">
              Calculate the cost per unit item or total cost based on quantity and unit price.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Formulas:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Unit Price:</strong> Total Price ÷ Quantity</li>
                  <li>• <strong>Total Price:</strong> Unit Price × Quantity</li>
                  <li>• <strong>Quantity:</strong> Total Price ÷ Unit Price</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Applications:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Shopping and price comparison</li>
                  <li>• Bulk purchasing decisions</li>
                  <li>• Inventory cost analysis</li>
                  <li>• Budget planning</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UnitPriceCalculator; 