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

interface InvestmentDetails {
  lumpsumAmount: number;
  sipAmount: number;
  sipFrequency: 'monthly' | 'quarterly' | 'yearly';
  expectedReturn: number;
  investmentPeriod: number;
  startYear: number;
  inflationRate: number;
  lumpsumTotalValue: number;
  lumpsumTotalGains: number;
  lumpsumAnnualizedReturn: number;
  sipTotalInvestment: number;
  sipTotalValue: number;
  sipTotalGains: number;
  sipAnnualizedReturn: number;
  difference: number;
  betterStrategy: 'lumpsum' | 'sip' | 'equal';
}

interface YearBreakdown {
  year: number;
  lumpsumValue: number;
  lumpsumGains: number;
  sipInvestment: number;
  sipCumulativeInvestment: number;
  sipValue: number;
  sipGains: number;
  difference: number;
}

export default function LumpsumVsSIPCalculator() {
  const [details, setDetails] = useState<InvestmentDetails>({
    lumpsumAmount: 1000000,
    sipAmount: 10000,
    sipFrequency: 'monthly',
    expectedReturn: 12,
    investmentPeriod: 10,
    startYear: 2024,
    inflationRate: 6,
    lumpsumTotalValue: 0,
    lumpsumTotalGains: 0,
    lumpsumAnnualizedReturn: 0,
    sipTotalInvestment: 0,
    sipTotalValue: 0,
    sipTotalGains: 0,
    sipAnnualizedReturn: 0,
    difference: 0,
    betterStrategy: 'equal',
  });

  const [breakdown, setBreakdown] = useState<YearBreakdown[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'breakdown'>(null);
  const [activeChart, setActiveChart] = useState<'comparison' | 'growth' | 'breakdown'>('comparison');
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Consistent number formatting function to prevent locale-based hydration issues
  const formatNumber = (num: number): string => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  // Set current year after component mounts to prevent hydration mismatch
  useEffect(() => {
    setDetails(prev => ({
      ...prev,
      startYear: new Date().getFullYear()
    }));
  }, []);

  // Calculate both investment strategies
  const calculateInvestments = () => {
    const {
      lumpsumAmount,
      sipAmount,
      sipFrequency,
      expectedReturn,
      investmentPeriod,
      startYear,
      inflationRate
    } = details;

    const r = expectedReturn / 100;
    const yearlyBreakdown: YearBreakdown[] = [];
    
    // Lump sum calculation
    const lumpsumTotalValue = lumpsumAmount * Math.pow(1 + r, investmentPeriod);
    const lumpsumTotalGains = lumpsumTotalValue - lumpsumAmount;
    const lumpsumAnnualizedReturn = (Math.pow(lumpsumTotalValue / lumpsumAmount, 1 / investmentPeriod) - 1) * 100;
    
    // SIP calculation
    const sipFrequencyMultiplier = sipFrequency === 'monthly' ? 12 : sipFrequency === 'quarterly' ? 4 : 1;
    const periodicAmount = sipAmount * sipFrequencyMultiplier;
    const periodicRate = r / sipFrequencyMultiplier;
    const totalPeriods = investmentPeriod * sipFrequencyMultiplier;
    
    const sipTotalInvestment = periodicAmount * investmentPeriod;
    
    let sipTotalValue = 0;
    if (periodicRate > 0) {
      sipTotalValue = periodicAmount * (Math.pow(1 + periodicRate, totalPeriods) - 1) / periodicRate * (1 + periodicRate);
    } else {
      sipTotalValue = sipTotalInvestment;
    }
    
    const sipTotalGains = sipTotalValue - sipTotalInvestment;
    const sipAnnualizedReturn = (Math.pow(sipTotalValue / sipTotalInvestment, 1 / investmentPeriod) - 1) * 100;
    
    const difference = lumpsumTotalValue - sipTotalValue;
    const betterStrategy = difference > 0 ? 'lumpsum' : difference < 0 ? 'sip' : 'equal';
    
    // Yearly breakdown
    for (let year = 1; year <= investmentPeriod; year++) {
      const lumpsumValue = lumpsumAmount * Math.pow(1 + r, year);
      const lumpsumGains = lumpsumValue - lumpsumAmount;
      
      const yearInvestment = periodicAmount;
      const yearPeriods = sipFrequencyMultiplier;
      let sipValue = 0;
      if (periodicRate > 0) {
        sipValue = periodicAmount * (Math.pow(1 + periodicRate, yearPeriods) - 1) / periodicRate * (1 + periodicRate);
      } else {
        sipValue = yearInvestment;
      }
      const sipGains = sipValue - yearInvestment;
      const sipCumulativeInvestment = yearInvestment * year;
      
      const yearDifference = lumpsumValue - sipValue;
      
      yearlyBreakdown.push({
        year: startYear + year - 1,
        lumpsumValue,
        lumpsumGains,
        sipInvestment: yearInvestment,
        sipCumulativeInvestment,
        sipValue,
        sipGains,
        difference: yearDifference
      });
    }

    setDetails(prev => ({
      ...prev,
      lumpsumTotalValue: Math.round(lumpsumTotalValue * 100) / 100,
      lumpsumTotalGains: Math.round(lumpsumTotalGains * 100) / 100,
      lumpsumAnnualizedReturn: Math.round(lumpsumAnnualizedReturn * 100) / 100,
      sipTotalInvestment: Math.round(sipTotalInvestment * 100) / 100,
      sipTotalValue: Math.round(sipTotalValue * 100) / 100,
      sipTotalGains: Math.round(sipTotalGains * 100) / 100,
      sipAnnualizedReturn: Math.round(sipAnnualizedReturn * 100) / 100,
      difference: Math.round(difference * 100) / 100,
      betterStrategy,
    }));
    setBreakdown(yearlyBreakdown);
  };

  useEffect(() => {
    calculateInvestments();
  }, [
    details.lumpsumAmount,
    details.sipAmount,
    details.sipFrequency,
    details.expectedReturn,
    details.investmentPeriod,
    details.startYear,
    details.inflationRate
  ]);

  const copyToClipboard = (content: string, type: 'summary' | 'breakdown') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Recharts data format
  const comparisonChartData = [
    {
      name: 'Lump Sum',
      'Total Value': details.lumpsumTotalValue,
      'Total Investment': details.lumpsumAmount,
    },
    {
      name: 'SIP',
      'Total Value': details.sipTotalValue,
      'Total Investment': details.sipTotalInvestment,
    }
  ];

  const growthChartData = breakdown.map(item => ({
    year: `Year ${item.year}`,
    'Lump Sum Value': item.lumpsumValue,
    'SIP Value': item.sipValue,
  }));

  const breakdownChartData = [
    { name: 'Lump Sum Investment', value: details.lumpsumAmount, fill: '#8884d8' },
    { name: 'Lump Sum Gains', value: details.lumpsumTotalGains, fill: '#82ca9d' },
    { name: 'SIP Investment', value: details.sipTotalInvestment, fill: '#ffc658' },
    { name: 'SIP Gains', value: details.sipTotalGains, fill: '#ff7300' },
  ];

  const tool = getToolById('lumpsum-vs-sip-calculator');

  const getStrategyAdvice = () => {
    if (details.betterStrategy === 'lumpsum') {
      return {
        recommendation: 'Lump Sum Investment',
        reason: 'Lump sum investment provides higher returns due to longer time in market and compound interest advantage.',
        icon: '💰',
        color: 'text-success'
      };
    } else if (details.betterStrategy === 'sip') {
      return {
        recommendation: 'SIP Investment',
        reason: 'SIP provides better returns due to rupee-cost averaging and regular investment discipline.',
        icon: '📈',
        color: 'text-primary'
      };
    } else {
      return {
        recommendation: 'Both Equal',
        reason: 'Both strategies provide similar returns. Consider your risk tolerance and cash flow.',
        icon: '⚖️',
        color: 'text-warning'
      };
    }
  };

  const strategyAdvice = getStrategyAdvice();

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Lumpsum vs. SIP Calculator
              </h2>
              <button
                onClick={() => copyToClipboard(
                  `Lumpsum vs SIP Comparison\nLump Sum: ₹${formatNumber(details.lumpsumAmount)} → ₹${formatNumber(details.lumpsumTotalValue)}\nSIP: ₹${formatNumber(details.sipTotalInvestment)} → ₹${formatNumber(details.sipTotalValue)}\nBetter Strategy: ${strategyAdvice.recommendation}\nDifference: ₹${formatNumber(Math.abs(details.difference))}`,
                  'summary'
                )}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {copied === "summary" ? "Copied!" : "Copy Summary"}
              </button>
            </div>
            <p className="text-sm text-base-content/70">
              Compare investment growth between lump sum and systematic investment plan strategies
            </p>
            
            {/* Lump Sum Amount */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Lump Sum Amount (₹)</span>
              </label>
              <input
                type="number"
                value={details.lumpsumAmount}
                onChange={(e) => setDetails({ ...details, lumpsumAmount: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="1000"
                step="1000"
              />
              <div className="mt-1 text-xs text-base-content/60">
                One-time investment amount
              </div>
            </div>

            {/* SIP Amount */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">SIP Amount (₹)</span>
              </label>
              <input
                type="number"
                value={details.sipAmount}
                onChange={(e) => setDetails({ ...details, sipAmount: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="500"
                step="500"
              />
              <div className="mt-1 text-xs text-base-content/60">
                Regular periodic investment amount
              </div>
            </div>

            {/* SIP Frequency */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">SIP Frequency</span>
              </label>
              <select
                value={details.sipFrequency}
                onChange={(e) => setDetails({ ...details, sipFrequency: e.target.value as 'monthly' | 'quarterly' | 'yearly' })}
                className="select select-bordered w-full"
              >
                <option value="monthly">Monthly</option>
                <option value="quarterly">Quarterly</option>
                <option value="yearly">Yearly</option>
              </select>
            </div>

            {/* Expected Return */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Expected Return (% per annum)</span>
              </label>
              <input
                type="number"
                value={details.expectedReturn}
                onChange={(e) => setDetails({ ...details, expectedReturn: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="1"
                max="30"
                step="0.5"
              />
              <div className="mt-1 text-xs text-base-content/60">
                Annual expected return rate
              </div>
            </div>

            {/* Investment Period */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Investment Period (Years)</span>
              </label>
              <input
                type="number"
                value={details.investmentPeriod}
                onChange={(e) => setDetails({ ...details, investmentPeriod: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="1"
                max="30"
                step="1"
              />
            </div>

            {/* Start Year */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Start Year</span>
              </label>
              <input
                type="number"
                value={details.startYear}
                onChange={(e) => setDetails({ ...details, startYear: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="2000"
                max="2050"
                step="1"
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
                    value={details.inflationRate}
                    onChange={(e) => setDetails({ ...details, inflationRate: Number(e.target.value) })}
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
          {/* Strategy Recommendation */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Strategy Recommendation</h3>
              <div className="text-center space-y-3">
                <div className="text-4xl">{strategyAdvice.icon}</div>
                <div className={`text-xl font-bold ${strategyAdvice.color}`}>
                  {strategyAdvice.recommendation}
                </div>
                <p className="text-sm text-base-content/70">
                  {strategyAdvice.reason}
                </p>
                <div className="text-lg font-semibold">
                  Difference: ₹{formatNumber(Math.abs(details.difference))}
                </div>
              </div>
            </div>
          </div>

          {/* Comparison Summary */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Comparison Summary</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Lump Sum */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-primary">Lump Sum Investment</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Initial Investment:</span>
                      <span className="font-mono">₹{formatNumber(details.lumpsumAmount)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Final Value:</span>
                      <span className="font-mono font-bold">₹{formatNumber(details.lumpsumTotalValue)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Total Gains:</span>
                      <span className="font-mono text-success">₹{formatNumber(details.lumpsumTotalGains)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Annualized Return:</span>
                      <span className="font-mono">{details.lumpsumAnnualizedReturn}%</span>
                    </div>
                  </div>
                </div>

                {/* SIP */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-success">SIP Investment</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Total Investment:</span>
                      <span className="font-mono">₹{formatNumber(details.sipTotalInvestment)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Final Value:</span>
                      <span className="font-mono font-bold">₹{formatNumber(details.sipTotalValue)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Total Gains:</span>
                      <span className="font-mono text-success">₹{formatNumber(details.sipTotalGains)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Annualized Return:</span>
                      <span className="font-mono">{details.sipAnnualizedReturn}%</span>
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
                    onClick={() => setActiveChart('comparison')}
                    className={`btn btn-xs ${activeChart === 'comparison' ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    Comparison
                  </button>
                  <button
                    onClick={() => setActiveChart('growth')}
                    className={`btn btn-xs ${activeChart === 'growth' ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    Growth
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
                {activeChart === 'comparison' && (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={comparisonChartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip formatter={(value) => `₹${formatNumber(Number(value))}`} />
                      <Legend />
                      <Bar dataKey="Total Value" fill="#8884d8" />
                      <Bar dataKey="Total Investment" fill="#82ca9d" />
                    </BarChart>
                  </ResponsiveContainer>
                )}
                {activeChart === 'growth' && (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={growthChartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="year" />
                      <YAxis />
                      <Tooltip formatter={(value) => `₹${formatNumber(Number(value))}`} />
                      <Legend />
                      <Line type="monotone" dataKey="Lump Sum Value" stroke="#8884d8" activeDot={{ r: 8 }} />
                      <Line type="monotone" dataKey="SIP Value" stroke="#82ca9d" activeDot={{ r: 8 }} />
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
              <h3 className="card-title text-base">Year-wise Comparison</h3>
              <button
                onClick={() => copyToClipboard(
                  breakdown.map(item => 
                    `Year ${item.year}: Lump Sum ₹${formatNumber(item.lumpsumValue)}, SIP ₹${formatNumber(item.sipValue)}, Difference ₹${formatNumber(item.difference)}`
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
                    <th>Lump Sum Value</th>
                    <th>Lump Sum Gains</th>
                    <th>SIP Investment</th>
                    <th>SIP Value</th>
                    <th>SIP Gains</th>
                    <th>Difference</th>
                  </tr>
                </thead>
                <tbody>
                  {breakdown.map((item) => (
                    <tr key={item.year}>
                      <td className="font-mono">{item.year}</td>
                      <td className="font-mono">₹{formatNumber(item.lumpsumValue)}</td>
                      <td className="font-mono text-success">₹{formatNumber(item.lumpsumGains)}</td>
                      <td className="font-mono">₹{formatNumber(item.sipCumulativeInvestment)}</td>
                      <td className="font-mono">₹{formatNumber(item.sipValue)}</td>
                      <td className="font-mono text-success">₹{formatNumber(item.sipGains)}</td>
                      <td className={`font-mono font-bold ${item.difference > 0 ? 'text-primary' : 'text-success'}`}>
                        ₹{formatNumber(item.difference)}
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
          <h3 className="card-title text-base">Lump Sum vs. SIP Investment</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Both lump sum and SIP (Systematic Investment Plan) are valid investment strategies, each with their own advantages. The choice depends on your financial situation, risk tolerance, and market timing ability.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Lump Sum Advantages:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Longer time in market</li>
                  <li>• Higher compound interest</li>
                  <li>• Lower transaction costs</li>
                  <li>• Simpler to manage</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">SIP Advantages:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Rupee-cost averaging</li>
                  <li>• Reduces market timing risk</li>
                  <li>• Better for regular income</li>
                  <li>• Disciplined investing</li>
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