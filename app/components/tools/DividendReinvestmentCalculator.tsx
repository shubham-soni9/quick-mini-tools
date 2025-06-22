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

interface DRIPInvestment {
  initialShares: number;
  sharePrice: number;
  dividendPerShare: number;
  dividendFrequency: 'monthly' | 'quarterly' | 'yearly';
  dividendGrowthRate: number;
  sharePriceGrowthRate: number;
  investmentPeriod: number;
  startDate: string;
  endDate: string;
  totalInvestment: number;
  finalValue: number;
  totalDividends: number;
  reinvestedShares: number;
  totalShares: number;
  capitalGains: number;
  totalReturn: number;
  totalReturnPercentage: number;
  annualizedReturn: number;
  dripAdvantage: number;
}

interface YearlyBreakdown {
  year: number;
  shares: number;
  sharePrice: number;
  dividendIncome: number;
  reinvestedShares: number;
  totalValue: number;
  returnPercentage: number;
}

export default function DividendReinvestmentCalculator() {
  const [investment, setInvestment] = useState<DRIPInvestment>({
    initialShares: 100,
    sharePrice: 100,
    dividendPerShare: 4,
    dividendFrequency: 'quarterly',
    dividendGrowthRate: 5,
    sharePriceGrowthRate: 8,
    investmentPeriod: 10,
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date(Date.now() + 10 * 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    totalInvestment: 0,
    finalValue: 0,
    totalDividends: 0,
    reinvestedShares: 0,
    totalShares: 0,
    capitalGains: 0,
    totalReturn: 0,
    totalReturnPercentage: 0,
    annualizedReturn: 0,
    dripAdvantage: 0,
  });

  const [breakdown, setBreakdown] = useState<YearlyBreakdown[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'breakdown'>(null);
  const [activeChart, setActiveChart] = useState<'growth' | 'comparison' | 'breakdown'>('growth');
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Consistent number formatting function to prevent locale-based hydration issues
  const formatNumber = (num: number): string => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  // Calculate DRIP returns
  const calculateDRIP = () => {
    const {
      initialShares,
      sharePrice,
      dividendPerShare,
      dividendFrequency,
      dividendGrowthRate,
      sharePriceGrowthRate,
      investmentPeriod
    } = investment;

    const totalInvestment = initialShares * sharePrice;
    const frequencyMultiplier = dividendFrequency === 'monthly' ? 12 : 
                               dividendFrequency === 'quarterly' ? 4 : 1;
    
    let currentShares = initialShares;
    let currentSharePrice = sharePrice;
    let currentDividendPerShare = dividendPerShare;
    let totalDividends = 0;
    let reinvestedShares = 0;
    
    const yearlyBreakdown: YearlyBreakdown[] = [];
    
    for (let year = 1; year <= investmentPeriod; year++) {
      // Calculate dividend income for the year
      const yearDividendIncome = currentDividendPerShare * currentShares * frequencyMultiplier;
      totalDividends += yearDividendIncome;
      
      // Calculate shares purchased with dividends
      const sharesPurchased = yearDividendIncome / currentSharePrice;
      currentShares += sharesPurchased;
      reinvestedShares += sharesPurchased;
      
      // Update share price and dividend for next year
      currentSharePrice *= (1 + sharePriceGrowthRate / 100);
      currentDividendPerShare *= (1 + dividendGrowthRate / 100);
      
      const yearTotalValue = currentShares * currentSharePrice;
      const yearReturnPercentage = ((yearTotalValue - totalInvestment) / totalInvestment) * 100;
      
      const yearStartDate = new Date(investment.startDate);
      yearStartDate.setFullYear(yearStartDate.getFullYear() + year - 1);
      
      yearlyBreakdown.push({
        year: yearStartDate.getFullYear(),
        shares: currentShares,
        sharePrice: currentSharePrice,
        dividendIncome: yearDividendIncome,
        reinvestedShares: sharesPurchased,
        totalValue: yearTotalValue,
        returnPercentage: yearReturnPercentage
      });
    }
    
    const finalValue = currentShares * currentSharePrice;
    const capitalGains = finalValue - totalInvestment;
    const totalReturn = capitalGains + totalDividends;
    const totalReturnPercentage = (totalReturn / totalInvestment) * 100;
    const annualizedReturn = (Math.pow(finalValue / totalInvestment, 1 / investmentPeriod) - 1) * 100;
    
    // Calculate DRIP advantage (difference between DRIP and non-DRIP)
    const nonDRIPValue = initialShares * currentSharePrice + totalDividends;
    const dripAdvantage = finalValue - nonDRIPValue;

    setInvestment(prev => ({
      ...prev,
      totalInvestment: Math.round(totalInvestment * 100) / 100,
      finalValue: Math.round(finalValue * 100) / 100,
      totalDividends: Math.round(totalDividends * 100) / 100,
      reinvestedShares: Math.round(reinvestedShares * 100) / 100,
      totalShares: Math.round(currentShares * 100) / 100,
      capitalGains: Math.round(capitalGains * 100) / 100,
      totalReturn: Math.round(totalReturn * 100) / 100,
      totalReturnPercentage: Math.round(totalReturnPercentage * 100) / 100,
      annualizedReturn: Math.round(annualizedReturn * 100) / 100,
      dripAdvantage: Math.round(dripAdvantage * 100) / 100,
    }));
    setBreakdown(yearlyBreakdown);
  };

  useEffect(() => {
    calculateDRIP();
  }, [
    investment.initialShares,
    investment.sharePrice,
    investment.dividendPerShare,
    investment.dividendFrequency,
    investment.dividendGrowthRate,
    investment.sharePriceGrowthRate,
    investment.investmentPeriod
  ]);

  const copyToClipboard = (content: string, type: 'summary' | 'breakdown') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Recharts data format
  const growthChartData = breakdown.map(item => ({
    year: `Year ${item.year}`,
    'Total Value': item.totalValue,
    'Dividend Income': item.dividendIncome,
    'Shares Owned': item.shares,
  }));

  const comparisonChartData = [
    {
      name: 'DRIP vs Non-DRIP',
      'DRIP Value': investment.finalValue,
      'Non-DRIP Value': investment.finalValue - investment.dripAdvantage,
      'DRIP Advantage': investment.dripAdvantage,
    }
  ];

  const breakdownChartData = [
    { name: 'Initial Investment', value: investment.totalInvestment, fill: '#8884d8' },
    { name: 'Capital Gains', value: investment.capitalGains, fill: '#82ca9d' },
    { name: 'Dividend Income', value: investment.totalDividends, fill: '#ffc658' },
  ];

  const tool = getToolById('dividend-reinvestment-calculator-drip');

  const getDRIPAdvice = () => {
    if (investment.dripAdvantage > investment.totalInvestment * 0.5) {
      return {
        recommendation: 'Excellent DRIP Strategy',
        reason: 'Dividend reinvestment has significantly enhanced your returns, showing the power of compound growth.',
        icon: '🚀',
        color: 'text-success'
      };
    } else if (investment.dripAdvantage > investment.totalInvestment * 0.2) {
      return {
        recommendation: 'Strong DRIP Benefits',
        reason: 'Dividend reinvestment has provided substantial additional returns through compound growth.',
        icon: '📈',
        color: 'text-primary'
      };
    } else if (investment.dripAdvantage > 0) {
      return {
        recommendation: 'Moderate DRIP Benefits',
        reason: 'Dividend reinvestment has provided some additional returns, though the impact is moderate.',
        icon: '📊',
        color: 'text-warning'
      };
    } else {
      return {
        recommendation: 'Limited DRIP Benefits',
        reason: 'Dividend reinvestment benefits are minimal. Consider reviewing dividend yield and growth rates.',
        icon: '📉',
        color: 'text-error'
      };
    }
  };

  const dripAdvice = getDRIPAdvice();

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Dividend Reinvestment Calculator (DRIP)
              </h2>
              <button
                onClick={() => copyToClipboard(
                  `DRIP Investment Summary\nInitial Investment: ₹${formatNumber(investment.totalInvestment)}\nFinal Value: ₹${formatNumber(investment.finalValue)}\nTotal Shares: ${investment.totalShares.toFixed(2)}\nReinvested Shares: ${investment.reinvestedShares.toFixed(2)}\nDRIP Advantage: ₹${formatNumber(investment.dripAdvantage)}\nTotal Return: ${investment.totalReturnPercentage}%\nPerformance: ${dripAdvice.recommendation}`,
                  'summary'
                )}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {copied === "summary" ? "Copied!" : "Copy Summary"}
              </button>
            </div>
            <p className="text-sm text-base-content/70">
              Calculate the power of dividend reinvestment and compound growth over time
            </p>
            
            {/* Initial Shares */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Initial Shares</span>
              </label>
              <input
                type="number"
                value={investment.initialShares}
                onChange={(e) => setInvestment({ ...investment, initialShares: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="1"
                step="1"
              />
              <div className="mt-1 text-xs text-base-content/60">
                Number of shares initially purchased
              </div>
            </div>

            {/* Share Price */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Initial Share Price (₹)</span>
              </label>
              <input
                type="number"
                value={investment.sharePrice}
                onChange={(e) => setInvestment({ ...investment, sharePrice: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="1"
                step="0.01"
              />
              <div className="mt-1 text-xs text-base-content/60">
                Price per share when initially purchased
              </div>
            </div>

            {/* Dividend Per Share */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Annual Dividend Per Share (₹)</span>
              </label>
              <input
                type="number"
                value={investment.dividendPerShare}
                onChange={(e) => setInvestment({ ...investment, dividendPerShare: Number(e.target.value) })}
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
                onChange={(e) => setInvestment({ ...investment, dividendFrequency: e.target.value as 'monthly' | 'quarterly' | 'yearly' })}
                className="select select-bordered w-full"
              >
                <option value="monthly">Monthly</option>
                <option value="quarterly">Quarterly</option>
                <option value="yearly">Yearly</option>
              </select>
            </div>

            {/* Dividend Growth Rate */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Dividend Growth Rate (% per annum)</span>
              </label>
              <input
                type="number"
                value={investment.dividendGrowthRate}
                onChange={(e) => setInvestment({ ...investment, dividendGrowthRate: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                max="20"
                step="0.5"
              />
              <div className="mt-1 text-xs text-base-content/60">
                Expected annual growth in dividend payments
              </div>
            </div>

            {/* Share Price Growth Rate */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Share Price Growth Rate (% per annum)</span>
              </label>
              <input
                type="number"
                value={investment.sharePriceGrowthRate}
                onChange={(e) => setInvestment({ ...investment, sharePriceGrowthRate: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="-20"
                max="30"
                step="0.5"
              />
              <div className="mt-1 text-xs text-base-content/60">
                Expected annual growth in share price
              </div>
            </div>

            {/* Investment Period */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Investment Period (Years)</span>
              </label>
              <input
                type="number"
                value={investment.investmentPeriod}
                onChange={(e) => setInvestment({ ...investment, investmentPeriod: Number(e.target.value) })}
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

            {/* End Date */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Investment End Date</span>
              </label>
              <input
                type="date"
                value={investment.endDate}
                onChange={(e) => setInvestment({ ...investment, endDate: e.target.value })}
                className="input input-bordered w-full"
              />
            </div>
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          {/* DRIP Analysis */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">DRIP Analysis</h3>
              <div className="text-center space-y-3">
                <div className="text-4xl">{dripAdvice.icon}</div>
                <div className={`text-xl font-bold ${dripAdvice.color}`}>
                  {dripAdvice.recommendation}
                </div>
                <p className="text-sm text-base-content/70">
                  {dripAdvice.reason}
                </p>
                <div className="text-lg font-semibold">
                  DRIP Advantage: ₹{formatNumber(investment.dripAdvantage)}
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
                      <span className="font-mono font-bold">₹{formatNumber(investment.finalValue)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Total Shares:</span>
                      <span className="font-mono">{investment.totalShares.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Reinvested Shares:</span>
                      <span className="font-mono text-success">{investment.reinvestedShares.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                {/* Return Metrics */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-success">Return Metrics</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Capital Gains:</span>
                      <span className="font-mono">₹{formatNumber(investment.capitalGains)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Dividend Income:</span>
                      <span className="font-mono">₹{formatNumber(investment.totalDividends)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Total Return:</span>
                      <span className="font-mono font-bold">{investment.totalReturnPercentage}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Annualized Return:</span>
                      <span className="font-mono">{investment.annualizedReturn}%</span>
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
                    onClick={() => setActiveChart('growth')}
                    className={`btn btn-xs ${activeChart === 'growth' ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    Growth
                  </button>
                  <button
                    onClick={() => setActiveChart('comparison')}
                    className={`btn btn-xs ${activeChart === 'comparison' ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    Comparison
                  </button>
                  <button
                    onClick={() => setActiveChart('breakdown')}
                    className={`btn btn-xs ${activeChart === 'breakdown' ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    Breakdown
                  </button>
                </div>
              </div>
              
              <div className="h-64">
                {activeChart === 'growth' && (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={growthChartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="year" />
                      <YAxis />
                      <Tooltip formatter={(value) => `₹${formatNumber(Number(value))}`} />
                      <Legend />
                      <Line type="monotone" dataKey="Total Value" stroke="#8884d8" activeDot={{ r: 8 }} />
                      <Line type="monotone" dataKey="Dividend Income" stroke="#82ca9d" activeDot={{ r: 8 }} />
                      <Line type="monotone" dataKey="Shares Owned" stroke="#ffc658" activeDot={{ r: 8 }} />
                    </LineChart>
                  </ResponsiveContainer>
                )}
                {activeChart === 'comparison' && (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={comparisonChartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip formatter={(value) => `₹${formatNumber(Number(value))}`} />
                      <Legend />
                      <Bar dataKey="DRIP Value" fill="#8884d8" />
                      <Bar dataKey="Non-DRIP Value" fill="#82ca9d" />
                      <Bar dataKey="DRIP Advantage" fill="#ffc658" />
                    </BarChart>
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
                    `Year ${item.year}: Shares ${item.shares.toFixed(2)}, Dividend ₹${formatNumber(item.dividendIncome)}, Reinvested ${item.reinvestedShares.toFixed(2)} shares, Total Value ₹${formatNumber(item.totalValue)}, Return ${item.returnPercentage}%`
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
                    <th>Shares</th>
                    <th>Share Price</th>
                    <th>Dividend Income</th>
                    <th>Reinvested Shares</th>
                    <th>Total Value</th>
                    <th>Return %</th>
                  </tr>
                </thead>
                <tbody>
                  {breakdown.map((item) => (
                    <tr key={item.year}>
                      <td className="font-mono">{item.year}</td>
                      <td className="font-mono">{item.shares.toFixed(2)}</td>
                      <td className="font-mono">₹{formatNumber(item.sharePrice)}</td>
                      <td className="font-mono text-success">₹{formatNumber(item.dividendIncome)}</td>
                      <td className="font-mono text-primary">{item.reinvestedShares.toFixed(2)}</td>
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
          <h3 className="card-title text-base">Dividend Reinvestment Plan (DRIP)</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              A Dividend Reinvestment Plan (DRIP) automatically reinvests dividend payments to purchase additional shares instead of receiving cash. This strategy harnesses the power of compound growth by allowing dividends to generate more dividends over time.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">DRIP Benefits:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Compound growth acceleration</li>
                  <li>• Dollar-cost averaging effect</li>
                  <li>• Reduced transaction costs</li>
                  <li>• Automatic reinvestment</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Key Factors:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Dividend yield and growth</li>
                  <li>• Share price appreciation</li>
                  <li>• Investment time horizon</li>
                  <li>• Reinvestment frequency</li>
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