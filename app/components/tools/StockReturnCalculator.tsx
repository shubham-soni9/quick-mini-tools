"use client";

import { useState, useEffect } from 'react';
import ToolFAQ from './ToolFAQ';
import { getToolById } from '../tools-categories';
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
  ResponsiveContainer
} from 'recharts';

interface StockInvestment {
  initialPrice: number;
  finalPrice: number;
  shares: number;
  dividends: number;
  dividendFrequency: 'monthly' | 'quarterly' | 'yearly' | 'none';
  holdingPeriod: number;
  startDate: string;
  endDate: string;
  totalInvestment: number;
  totalValue: number;
  capitalGains: number;
  dividendIncome: number;
  totalReturn: number;
  totalReturnPercentage: number;
  annualizedReturn: number;
  inflationRate: number;
  realReturn: number;
}

interface YearlyBreakdown {
  year: number;
  shareValue: number;
  dividendIncome: number;
  totalValue: number;
  returnPercentage: number;
}

export default function StockReturnCalculator() {
  const [investment, setInvestment] = useState<StockInvestment>({
    initialPrice: 100,
    finalPrice: 150,
    shares: 100,
    dividends: 2,
    dividendFrequency: 'yearly',
    holdingPeriod: 5,
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date(Date.now() + 5 * 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    totalInvestment: 0,
    totalValue: 0,
    capitalGains: 0,
    dividendIncome: 0,
    totalReturn: 0,
    totalReturnPercentage: 0,
    annualizedReturn: 0,
    inflationRate: 6,
    realReturn: 0,
  });

  const [breakdown, setBreakdown] = useState<YearlyBreakdown[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'breakdown'>(null);
  const [activeChart, setActiveChart] = useState<'performance' | 'breakdown' | 'returns'>('performance');
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Consistent number formatting function to prevent locale-based hydration issues
  const formatNumber = (num: number): string => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  // Calculate stock returns
  const calculateReturns = () => {
    const {
      initialPrice,
      finalPrice,
      shares,
      dividends,
      dividendFrequency,
      holdingPeriod,
      inflationRate
    } = investment;

    const totalInvestment = initialPrice * shares;
    const finalValue = finalPrice * shares;
    const capitalGains = finalValue - totalInvestment;

    // Calculate dividend income
    let dividendIncome = 0;
    if (dividendFrequency !== 'none' && dividends > 0) {
      const dividendPerShare = dividends;
      const frequencyMultiplier = dividendFrequency === 'monthly' ? 12 : 
                                 dividendFrequency === 'quarterly' ? 4 : 1;
      const totalDividendPayments = holdingPeriod * frequencyMultiplier;
      dividendIncome = dividendPerShare * shares * totalDividendPayments;
    }

    const totalValue = finalValue + dividendIncome;
    const totalReturn = capitalGains + dividendIncome;
    const totalReturnPercentage = (totalReturn / totalInvestment) * 100;
    const annualizedReturn = (Math.pow(totalValue / totalInvestment, 1 / holdingPeriod) - 1) * 100;
    const realReturn = annualizedReturn - inflationRate;

    // Yearly breakdown
    const yearlyBreakdown: YearlyBreakdown[] = [];
    for (let year = 1; year <= holdingPeriod; year++) {
      const yearStartDate = new Date(investment.startDate);
      yearStartDate.setFullYear(yearStartDate.getFullYear() + year - 1);
      
      // Linear interpolation for share price
      const priceGrowth = (finalPrice - initialPrice) / holdingPeriod;
      const yearEndPrice = initialPrice + (priceGrowth * year);
      const shareValue = yearEndPrice * shares;

      // Calculate dividend income for this year
      let yearDividendIncome = 0;
      if (dividendFrequency !== 'none' && dividends > 0) {
        const frequencyMultiplier = dividendFrequency === 'monthly' ? 12 : 
                                   dividendFrequency === 'quarterly' ? 4 : 1;
        yearDividendIncome = dividends * shares * frequencyMultiplier;
      }

      const yearTotalValue = shareValue + yearDividendIncome;
      const yearReturnPercentage = ((yearTotalValue - totalInvestment) / totalInvestment) * 100;

      yearlyBreakdown.push({
        year: yearStartDate.getFullYear(),
        shareValue,
        dividendIncome: yearDividendIncome,
        totalValue: yearTotalValue,
        returnPercentage: yearReturnPercentage
      });
    }

    setInvestment(prev => ({
      ...prev,
      totalInvestment: Math.round(totalInvestment * 100) / 100,
      totalValue: Math.round(totalValue * 100) / 100,
      capitalGains: Math.round(capitalGains * 100) / 100,
      dividendIncome: Math.round(dividendIncome * 100) / 100,
      totalReturn: Math.round(totalReturn * 100) / 100,
      totalReturnPercentage: Math.round(totalReturnPercentage * 100) / 100,
      annualizedReturn: Math.round(annualizedReturn * 100) / 100,
      realReturn: Math.round(realReturn * 100) / 100,
    }));
    setBreakdown(yearlyBreakdown);
  };

  useEffect(() => {
    calculateReturns();
  }, [
    investment.initialPrice,
    investment.finalPrice,
    investment.shares,
    investment.dividends,
    investment.dividendFrequency,
    investment.holdingPeriod,
    investment.inflationRate
  ]);

  const copyToClipboard = (content: string, type: 'summary' | 'breakdown') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Recharts data format
  const performanceChartData = breakdown.map(item => ({
    year: `Year ${item.year}`,
    'Share Value': item.shareValue,
    'Dividend Income': item.dividendIncome,
    'Total Value': item.totalValue,
  }));

  const breakdownChartData = [
    { name: 'Capital Gains', value: investment.capitalGains, fill: '#8884d8' },
    { name: 'Dividend Income', value: investment.dividendIncome, fill: '#82ca9d' },
  ];

  const returnsChartData = [
    {
      name: 'Investment Performance',
      'Total Return %': investment.totalReturnPercentage,
      'Annualized Return %': investment.annualizedReturn,
      'Real Return %': investment.realReturn,
    }
  ];

  const tool = getToolById('stock-return-calculator');

  const getPerformanceAdvice = () => {
    if (investment.totalReturnPercentage > 20) {
      return {
        recommendation: 'Excellent Performance',
        reason: 'Your investment has shown exceptional returns, significantly outperforming market averages.',
        icon: '🚀',
        color: 'text-success'
      };
    } else if (investment.totalReturnPercentage > 10) {
      return {
        recommendation: 'Good Performance',
        reason: 'Your investment has performed well, providing solid returns above inflation.',
        icon: '📈',
        color: 'text-primary'
      };
    } else if (investment.totalReturnPercentage > 0) {
      return {
        recommendation: 'Moderate Performance',
        reason: 'Your investment has provided positive returns, though below optimal levels.',
        icon: '📊',
        color: 'text-warning'
      };
    } else {
      return {
        recommendation: 'Poor Performance',
        reason: 'Your investment has lost value. Consider reviewing your investment strategy.',
        icon: '📉',
        color: 'text-error'
      };
    }
  };

  const performanceAdvice = getPerformanceAdvice();

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Stock Return Calculator
              </h2>
              <button
                onClick={() => copyToClipboard(
                  `Stock Investment Summary\nInitial Investment: ₹${formatNumber(investment.totalInvestment)}\nFinal Value: ₹${formatNumber(investment.totalValue)}\nTotal Return: ₹${formatNumber(investment.totalReturn)} (${investment.totalReturnPercentage}%)\nAnnualized Return: ${investment.annualizedReturn}%\nPerformance: ${performanceAdvice.recommendation}`,
                  'summary'
                )}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {copied === "summary" ? "Copied!" : "Copy Summary"}
              </button>
            </div>
            <p className="text-sm text-base-content/70">
              Calculate returns on stock investments including capital gains and dividend income
            </p>
            
            {/* Initial Price */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Initial Share Price (₹)</span>
              </label>
              <input
                type="number"
                value={investment.initialPrice}
                onChange={(e) => setInvestment({ ...investment, initialPrice: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="1"
                step="0.01"
              />
              <div className="mt-1 text-xs text-base-content/60">
                Price per share when you bought
              </div>
            </div>

            {/* Final Price */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Final Share Price (₹)</span>
              </label>
              <input
                type="number"
                value={investment.finalPrice}
                onChange={(e) => setInvestment({ ...investment, finalPrice: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="1"
                step="0.01"
              />
              <div className="mt-1 text-xs text-base-content/60">
                Current or expected final price per share
              </div>
            </div>

            {/* Number of Shares */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Number of Shares</span>
              </label>
              <input
                type="number"
                value={investment.shares}
                onChange={(e) => setInvestment({ ...investment, shares: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="1"
                step="1"
              />
              <div className="mt-1 text-xs text-base-content/60">
                Total shares owned
              </div>
            </div>

            {/* Dividend Amount */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Dividend per Share (₹)</span>
              </label>
              <input
                type="number"
                value={investment.dividends}
                onChange={(e) => setInvestment({ ...investment, dividends: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                step="0.01"
              />
              <div className="mt-1 text-xs text-base-content/60">
                Annual dividend payment per share
              </div>
            </div>

            {/* Dividend Frequency */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Dividend Frequency</span>
              </label>
              <select
                value={investment.dividendFrequency}
                onChange={(e) => setInvestment({ ...investment, dividendFrequency: e.target.value as 'monthly' | 'quarterly' | 'yearly' | 'none' })}
                className="select select-bordered w-full"
              >
                <option value="none">No Dividends</option>
                <option value="monthly">Monthly</option>
                <option value="quarterly">Quarterly</option>
                <option value="yearly">Yearly</option>
              </select>
            </div>

            {/* Holding Period */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Holding Period (Years)</span>
              </label>
              <input
                type="number"
                value={investment.holdingPeriod}
                onChange={(e) => setInvestment({ ...investment, holdingPeriod: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="1"
                max="50"
                step="1"
              />
            </div>

            {/* Start Date */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Investment Start Date</span>
              </label>
              <input
                type="date"
                value={investment.startDate}
                onChange={(e) => setInvestment({ ...investment, startDate: e.target.value })}
                className="input input-bordered w-full"
              />
            </div>

            {/* Advanced Options */}
            <div className="form-control">
              <button
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="btn btn-ghost btn-sm justify-start"
              >
                Advanced Options
              </button>
            </div>

            {showAdvanced && (
              <div className="space-y-4 p-4 bg-base-200/50 rounded-lg">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Inflation Rate (% per annum)</span>
                  </label>
                  <input
                    type="number"
                    value={investment.inflationRate}
                    onChange={(e) => setInvestment({ ...investment, inflationRate: Number(e.target.value) })}
                    className="input input-bordered w-full"
                    min="0"
                    max="15"
                    step="0.5"
                  />
                  <div className="mt-1 text-xs text-base-content/60">
                    Used for real return calculations
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          {/* Performance Recommendation */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Performance Analysis</h3>
              <div className="text-center space-y-3">
                <div className="text-4xl">{performanceAdvice.icon}</div>
                <div className={`text-xl font-bold ${performanceAdvice.color}`}>
                  {performanceAdvice.recommendation}
                </div>
                <p className="text-sm text-base-content/70">
                  {performanceAdvice.reason}
                </p>
                <div className="text-lg font-semibold">
                  Total Return: {investment.totalReturnPercentage}%
                </div>
              </div>
            </div>
          </div>

          {/* Investment Summary */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Investment Summary</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Investment Details */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-primary">Investment Details</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Initial Investment:</span>
                      <span className="font-mono">₹{formatNumber(investment.totalInvestment)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Final Value:</span>
                      <span className="font-mono font-bold">₹{formatNumber(investment.totalValue)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Capital Gains:</span>
                      <span className="font-mono text-success">₹{formatNumber(investment.capitalGains)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Dividend Income:</span>
                      <span className="font-mono text-success">₹{formatNumber(investment.dividendIncome)}</span>
                    </div>
                  </div>
                </div>

                {/* Return Metrics */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-success">Return Metrics</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Total Return:</span>
                      <span className="font-mono">₹{formatNumber(investment.totalReturn)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Total Return %:</span>
                      <span className="font-mono font-bold">{investment.totalReturnPercentage}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Annualized Return:</span>
                      <span className="font-mono">{investment.annualizedReturn}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Real Return:</span>
                      <span className="font-mono">{investment.realReturn}%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Charts Section */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <div className="flex justify-between items-center mb-4">
                <h3 className="card-title text-base">Visual Analysis</h3>
                <div className="flex gap-1">
                  <button
                    onClick={() => setActiveChart('performance')}
                    className={`btn btn-xs ${activeChart === 'performance' ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    Performance
                  </button>
                  <button
                    onClick={() => setActiveChart('breakdown')}
                    className={`btn btn-xs ${activeChart === 'breakdown' ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    Breakdown
                  </button>
                  <button
                    onClick={() => setActiveChart('returns')}
                    className={`btn btn-xs ${activeChart === 'returns' ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    Returns
                  </button>
                </div>
              </div>
              
              <div className="h-64">
                {activeChart === 'performance' && (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={performanceChartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="year" />
                      <YAxis />
                      <Tooltip formatter={(value) => `₹${formatNumber(Number(value))}`} />
                      <Legend />
                      <Line type="monotone" dataKey="Share Value" stroke="#8884d8" activeDot={{ r: 8 }} />
                      <Line type="monotone" dataKey="Dividend Income" stroke="#82ca9d" activeDot={{ r: 8 }} />
                      <Line type="monotone" dataKey="Total Value" stroke="#ffc658" activeDot={{ r: 8 }} />
                    </LineChart>
                  </ResponsiveContainer>
                )}
                {activeChart === 'breakdown' && (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={breakdownChartData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, value }) => `${name}: ₹${formatNumber(value)}`}
                      >
                        {breakdownChartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => `₹${formatNumber(Number(value))}`} />
                    </PieChart>
                  </ResponsiveContainer>
                )}
                {activeChart === 'returns' && (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={returnsChartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip formatter={(value) => `${value}%`} />
                      <Legend />
                      <Bar dataKey="Total Return %" fill="#8884d8" />
                      <Bar dataKey="Annualized Return %" fill="#82ca9d" />
                      <Bar dataKey="Real Return %" fill="#ffc658" />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Year Breakdown Table */}
      {breakdown.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <div className="flex justify-between items-center mb-4">
              <h3 className="card-title text-base">Year-wise Breakdown</h3>
              <button
                onClick={() => copyToClipboard(
                  breakdown.map(item => 
                    `Year ${item.year}: Share Value ₹${formatNumber(item.shareValue)}, Dividend ₹${formatNumber(item.dividendIncome)}, Total ₹${formatNumber(item.totalValue)}, Return ${item.returnPercentage}%`
                  ).join('\n'),
                  'breakdown'
                )}
                className="btn btn-outline btn-sm"
              >
                {copied === "breakdown" ? "Copied!" : "Copy Breakdown"}
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Year</th>
                    <th>Share Value</th>
                    <th>Dividend Income</th>
                    <th>Total Value</th>
                    <th>Return %</th>
                  </tr>
                </thead>
                <tbody>
                  {breakdown.map((item) => (
                    <tr key={item.year}>
                      <td className="font-mono">{item.year}</td>
                      <td className="font-mono">₹{formatNumber(item.shareValue)}</td>
                      <td className="font-mono text-success">₹{formatNumber(item.dividendIncome)}</td>
                      <td className="font-mono">₹{formatNumber(item.totalValue)}</td>
                      <td className={`font-mono font-bold ${item.returnPercentage > 0 ? 'text-success' : 'text-error'}`}>
                        {item.returnPercentage}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
      
      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">Stock Return Calculation</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Stock returns consist of two main components: capital gains (price appreciation) and dividend income. Understanding your total return helps evaluate investment performance and make informed decisions.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Capital Gains:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Price appreciation over time</li>
                  <li>• Realized when shares are sold</li>
                  <li>• Subject to capital gains tax</li>
                  <li>• Can be short-term or long-term</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Dividend Income:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Regular payments from company profits</li>
                  <li>• Provides steady income stream</li>
                  <li>• Reinvestment can compound returns</li>
                  <li>• Taxed as dividend income</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* FAQ Section */}
      <ToolFAQ faqs={tool?.faqs || []} />
    </div>
  );
} 