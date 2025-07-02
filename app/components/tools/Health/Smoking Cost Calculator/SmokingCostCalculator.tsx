"use client";

import React, { useState, useEffect } from 'react';
import { getToolById } from "@/app/components/tools-categories";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface SmokingCostResult {
  dailyCost: number;
  weeklyCost: number;
  monthlyCost: number;
  yearlyCost: number;
  totalSpent: number;
  potentialSavings: number;
  cigarettesPerDay: number;
  pricePerPack: number;
  cigarettesPerPack: number;
  yearsSmoking: number;
  timestamp: Date;
}

const SmokingCostCalculator: React.FC = () => {
  const [cigarettesPerDay, setCigarettesPerDay] = useState<number>(20);
  const [pricePerPack, setPricePerPack] = useState<number>(8);
  const [cigarettesPerPack, setCigarettesPerPack] = useState<number>(20);
  const [yearsSmoking, setYearsSmoking] = useState<number>(5);
  const [result, setResult] = useState<SmokingCostResult | null>(null);
  const [history, setHistory] = useState<SmokingCostResult[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  // Calculate smoking costs
  const calculateCosts = (): SmokingCostResult => {
    const packsPerDay = cigarettesPerDay / cigarettesPerPack;
    const dailyCost = packsPerDay * pricePerPack;
    const weeklyCost = dailyCost * 7;
    const monthlyCost = dailyCost * 30.44; // Average days per month
    const yearlyCost = dailyCost * 365;
    const totalSpent = yearlyCost * yearsSmoking;
    const potentialSavings = totalSpent; // If they quit now

    return {
      dailyCost,
      weeklyCost,
      monthlyCost,
      yearlyCost,
      totalSpent,
      potentialSavings,
      cigarettesPerDay,
      pricePerPack,
      cigarettesPerPack,
      yearsSmoking,
      timestamp: new Date()
    };
  };

  // Handle calculation
  const handleCalculate = () => {
    const calculatedResult = calculateCosts();
    setResult(calculatedResult);
    
    // Add to history
    const newHistory = [calculatedResult, ...history.slice(0, 9)];
    setHistory(newHistory);
    localStorage.setItem('smokingCostCalculatorHistory', JSON.stringify(newHistory));
  };

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('smokingCostCalculatorHistory');
    if (savedHistory) {
      try {
        const parsed = JSON.parse(savedHistory);
        setHistory(parsed.map((item: any) => ({
          ...item,
          timestamp: new Date(item.timestamp)
        })));
      } catch (error) {
        console.error('Failed to load history');
      }
    }
  }, []);

  // Auto-calculate when inputs change
  useEffect(() => {
    handleCalculate();
  }, [cigarettesPerDay, pricePerPack, cigarettesPerPack, yearsSmoking]);

  // Clear history
  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('smokingCostCalculatorHistory');
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    if (!result) return;
    
    const text = `Smoking Cost Analysis:
Daily Cost: $${result.dailyCost.toFixed(2)}
Weekly Cost: $${result.weeklyCost.toFixed(2)}
Monthly Cost: $${result.monthlyCost.toFixed(2)}
Yearly Cost: $${result.yearlyCost.toFixed(2)}
Total Spent (${result.yearsSmoking} years): $${result.totalSpent.toFixed(2)}
Potential Savings if Quit: $${result.potentialSavings.toFixed(2)}`;
    
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };

  // Quick examples
  const quickExamples = [
    { cigarettesPerDay: 10, pricePerPack: 6, cigarettesPerPack: 20, yearsSmoking: 3, description: 'Light Smoker' },
    { cigarettesPerDay: 20, pricePerPack: 8, cigarettesPerPack: 20, yearsSmoking: 5, description: 'Average Smoker' },
    { cigarettesPerDay: 30, pricePerPack: 10, cigarettesPerPack: 20, yearsSmoking: 10, description: 'Heavy Smoker' },
    { cigarettesPerDay: 40, pricePerPack: 12, cigarettesPerPack: 20, yearsSmoking: 15, description: 'Very Heavy Smoker' }
  ];

  const handleQuickExample = (example: typeof quickExamples[0]) => {
    setCigarettesPerDay(example.cigarettesPerDay);
    setPricePerPack(example.pricePerPack);
    setCigarettesPerPack(example.cigarettesPerPack);
    setYearsSmoking(example.yearsSmoking);
  };

  // Chart data for cost breakdown
  const costBreakdownData = result ? [
    { period: 'Daily', cost: result.dailyCost },
    { period: 'Weekly', cost: result.weeklyCost },
    { period: 'Monthly', cost: result.monthlyCost },
    { period: 'Yearly', cost: result.yearlyCost }
  ] : [];

  // Chart data for savings projection
  const savingsProjectionData = result ? Array.from({ length: 10 }, (_, i) => ({
    year: i + 1,
    saved: result.yearlyCost * (i + 1),
    invested: result.yearlyCost * (i + 1) * Math.pow(1.07, i + 1) // 7% annual return
  })) : [];

  const tool = getToolById("smoking-cost-calculator");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Smoking Cost Calculator
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Calculate the financial impact of smoking and potential savings from quitting
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Cigarettes per day */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Cigarettes per Day</span>
                </label>
                <input
                  type="number"
                  value={cigarettesPerDay}
                  onChange={(e) => setCigarettesPerDay(Number(e.target.value))}
                  placeholder="20"
                  min="1"
                  max="100"
                  className="input input-bordered w-full"
                />
              </div>

              {/* Price per pack */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Price per Pack ($)</span>
                </label>
                <input
                  type="number"
                  value={pricePerPack}
                  onChange={(e) => setPricePerPack(Number(e.target.value))}
                  placeholder="8.00"
                  min="0.01"
                  step="0.01"
                  className="input input-bordered w-full"
                />
              </div>

              {/* Cigarettes per pack */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Cigarettes per Pack</span>
                </label>
                <select
                  value={cigarettesPerPack}
                  onChange={(e) => setCigarettesPerPack(Number(e.target.value))}
                  className="select select-bordered w-full"
                >
                  <option value={20}>20 cigarettes</option>
                  <option value={25}>25 cigarettes</option>
                  <option value={30}>30 cigarettes</option>
                  <option value={35}>35 cigarettes</option>
                  <option value={40}>40 cigarettes</option>
                </select>
              </div>

              {/* Years smoking */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Years Smoking</span>
                </label>
                <input
                  type="number"
                  value={yearsSmoking}
                  onChange={(e) => setYearsSmoking(Number(e.target.value))}
                  placeholder="5"
                  min="0"
                  max="50"
                  className="input input-bordered w-full"
                />
              </div>
            </div>

            {/* Quick Examples */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Quick Examples</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {quickExamples.map((example, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickExample(example)}
                    className="btn btn-outline btn-xs"
                  >
                    {example.description}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          {/* Results */}
          {result && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Cost Analysis</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="stat bg-base-200 rounded-lg p-4">
                    <div className="stat-title text-xs">Daily Cost</div>
                    <div className="stat-value text-lg">${result.dailyCost.toFixed(2)}</div>
                  </div>
                  <div className="stat bg-base-200 rounded-lg p-4">
                    <div className="stat-title text-xs">Weekly Cost</div>
                    <div className="stat-value text-lg">${result.weeklyCost.toFixed(2)}</div>
                  </div>
                  <div className="stat bg-base-200 rounded-lg p-4">
                    <div className="stat-title text-xs">Monthly Cost</div>
                    <div className="stat-value text-lg">${result.monthlyCost.toFixed(2)}</div>
                  </div>
                  <div className="stat bg-base-200 rounded-lg p-4">
                    <div className="stat-title text-xs">Yearly Cost</div>
                    <div className="stat-value text-lg">${result.yearlyCost.toFixed(2)}</div>
                  </div>
                  <div className="stat bg-base-200 rounded-lg p-4">
                    <div className="stat-title text-xs">Total Spent</div>
                    <div className="stat-value text-lg">${result.totalSpent.toFixed(2)}</div>
                  </div>
                  <div className="stat bg-error/10 rounded-lg p-4">
                    <div className="stat-title text-xs">Potential Savings</div>
                    <div className="stat-value text-lg text-error">${result.potentialSavings.toFixed(2)}</div>
                  </div>
                </div>
                <button
                  onClick={copyToClipboard}
                  className="btn btn-sm btn-outline mt-4"
                >
                  {copied ? "Copied!" : "Copy Results"}
                </button>
              </div>
            </div>
          )}

          {/* Cost Breakdown Chart */}
          {result && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Cost Breakdown</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={costBreakdownData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="period" />
                      <YAxis />
                      <Tooltip formatter={(value: number) => [`$${value.toFixed(2)}`, 'Cost']} />
                      <Bar dataKey="cost" fill="#ef4444" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {/* Savings Projection Chart */}
          {result && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Savings Projection (if you quit)</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={savingsProjectionData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="year" label={{ value: 'Years', position: 'insideBottom', offset: -5 }} />
                      <YAxis label={{ value: 'Amount ($)', angle: -90, position: 'insideLeft' }} />
                      <Tooltip formatter={(value: number) => [`$${value.toFixed(0)}`, 'Amount']} />
                      <Line type="monotone" dataKey="saved" stroke="#ef4444" strokeWidth={2} name="Saved" />
                      <Line type="monotone" dataKey="invested" stroke="#10b981" strokeWidth={2} name="Invested (7% return)" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {/* History */}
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
                    <button
                      onClick={clearHistory}
                      className="btn btn-xs btn-error"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>
              
              {showHistory && (
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {history.length === 0 ? (
                    <p className="text-base-content/50 text-sm">
                      No calculation history yet.
                    </p>
                  ) : (
                    history.map((item, index) => (
                      <div
                        key={index}
                        className="bg-base-200 p-3 rounded-lg text-sm"
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="font-medium">
                              {item.cigarettesPerDay} cigs/day @ ${item.pricePerPack}/pack
                            </div>
                            <div className="text-base-content/70 text-xs mt-1">
                              Yearly: ${item.yearlyCost.toFixed(2)} | Total: ${item.totalSpent.toFixed(2)}
                            </div>
                            <div className="text-base-content/50 text-xs mt-1">
                              {item.timestamp.toLocaleString()}
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              setCigarettesPerDay(item.cigarettesPerDay);
                              setPricePerPack(item.pricePerPack);
                              setCigarettesPerPack(item.cigarettesPerPack);
                              setYearsSmoking(item.yearsSmoking);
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

      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About Smoking Cost Calculator</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              This calculator helps you understand the true financial impact of smoking and the potential savings from quitting. 
              It considers daily consumption, pack prices, and duration to provide comprehensive cost analysis.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">What it calculates:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Daily Cost:</strong> Money spent on cigarettes each day</li>
                  <li>• <strong>Weekly/Monthly/Yearly:</strong> Cumulative costs over different time periods</li>
                  <li>• <strong>Total Spent:</strong> Total money spent over your smoking years</li>
                  <li>• <strong>Potential Savings:</strong> Money you could save by quitting</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Health Benefits of Quitting:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>20 minutes:</strong> Heart rate and blood pressure drop</li>
                  <li>• <strong>12 hours:</strong> Carbon monoxide level normalizes</li>
                  <li>• <strong>2-3 months:</strong> Circulation improves, lung function increases</li>
                  <li>• <strong>1 year:</strong> Risk of heart disease drops by half</li>
                </ul>
              </div>
            </div>
            <div className="bg-base-200 p-3 rounded-lg">
              <h4 className="font-medium mb-2">Financial Impact:</h4>
              <ul className="space-y-1 text-xs">
                <li>• Average smoker spends $2,000-4,000 annually on cigarettes</li>
                <li>• Over 20 years, this could be $40,000-80,000</li>
                <li>• If invested, this could grow to $100,000+ with compound interest</li>
                <li>• Quitting smoking is one of the best financial decisions you can make</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SmokingCostCalculator; 