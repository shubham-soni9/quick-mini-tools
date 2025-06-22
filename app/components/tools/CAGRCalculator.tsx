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

interface CAGRCalculation {
  initialValue: number;
  finalValue: number;
  timePeriod: number;
  timeUnit: 'years' | 'months' | 'days';
  cagr: number;
  totalGrowth: number;
  totalGrowthPercentage: number;
  annualizedGrowth: number;
  inflationRate: number;
  realCAGR: number;
  startDate: string;
  endDate: string;
}

interface YearlyBreakdown {
  year: number;
  value: number;
  growth: number;
  growthPercentage: number;
}

export default function CAGRCalculator() {
  const [calculation, setCalculation] = useState<CAGRCalculation>({
    initialValue: 100000,
    finalValue: 150000,
    timePeriod: 5,
    timeUnit: 'years',
    cagr: 0,
    totalGrowth: 0,
    totalGrowthPercentage: 0,
    annualizedGrowth: 0,
    inflationRate: 6,
    realCAGR: 0,
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date(Date.now() + 5 * 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  });

  const [breakdown, setBreakdown] = useState<YearlyBreakdown[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'breakdown'>(null);
  const [activeChart, setActiveChart] = useState<'growth' | 'comparison' | 'breakdown'>('growth');
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Consistent number formatting function to prevent locale-based hydration issues
  const formatNumber = (num: number): string => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  // Calculate CAGR
  const calculateCAGR = () => {
    const {
      initialValue,
      finalValue,
      timePeriod,
      timeUnit,
      inflationRate
    } = calculation;

    // Convert time period to years
    let years = timePeriod;
    if (timeUnit === 'months') {
      years = timePeriod / 12;
    } else if (timeUnit === 'days') {
      years = timePeriod / 365.25;
    }

    // Calculate CAGR
    const cagr = years > 0 ? (Math.pow(finalValue / initialValue, 1 / years) - 1) * 100 : 0;
    
    const totalGrowth = finalValue - initialValue;
    const totalGrowthPercentage = initialValue > 0 ? (totalGrowth / initialValue) * 100 : 0;
    const annualizedGrowth = finalValue * (cagr / 100);
    const realCAGR = cagr - inflationRate;

    // Yearly breakdown
    const yearlyBreakdown: YearlyBreakdown[] = [];
    for (let year = 1; year <= Math.ceil(years); year++) {
      const yearValue = initialValue * Math.pow(1 + cagr / 100, year);
      const yearGrowth = yearValue - initialValue;
      const yearGrowthPercentage = (yearGrowth / initialValue) * 100;

      const yearStartDate = new Date(calculation.startDate);
      yearStartDate.setFullYear(yearStartDate.getFullYear() + year - 1);

      yearlyBreakdown.push({
        year: yearStartDate.getFullYear(),
        value: yearValue,
        growth: yearGrowth,
        growthPercentage: yearGrowthPercentage
      });
    }

    setCalculation(prev => ({
      ...prev,
      cagr: Math.round(cagr * 100) / 100,
      totalGrowth: Math.round(totalGrowth * 100) / 100,
      totalGrowthPercentage: Math.round(totalGrowthPercentage * 100) / 100,
      annualizedGrowth: Math.round(annualizedGrowth * 100) / 100,
      realCAGR: Math.round(realCAGR * 100) / 100,
    }));
    setBreakdown(yearlyBreakdown);
  };

  useEffect(() => {
    calculateCAGR();
  }, [
    calculation.initialValue,
    calculation.finalValue,
    calculation.timePeriod,
    calculation.timeUnit,
    calculation.inflationRate
  ]);

  const copyToClipboard = (content: string, type: 'summary' | 'breakdown') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Recharts data format
  const growthChartData = breakdown.map(item => ({
    year: `Year ${item.year}`,
    'Value': item.value,
    'Growth': item.growth,
  }));

  const comparisonChartData = [
    {
      name: 'Growth Comparison',
      'Total Growth %': calculation.totalGrowthPercentage,
      'CAGR %': calculation.cagr,
      'Real CAGR %': calculation.realCAGR,
    }
  ];

  const breakdownChartData = [
    { name: 'Initial Value', value: calculation.initialValue, fill: '#8884d8' },
    { name: 'Total Growth', value: calculation.totalGrowth, fill: '#82ca9d' },
  ];

  const tool = getToolById('cagr-calculator-compound-annual-growth-rate');

  const getCAGRAdvice = () => {
    if (calculation.cagr > 15) {
      return {
        recommendation: 'Exceptional Growth',
        reason: 'Your investment has shown exceptional compound growth, significantly outperforming most benchmarks.',
        icon: '🚀',
        color: 'text-success'
      };
    } else if (calculation.cagr > 10) {
      return {
        recommendation: 'Strong Growth',
        reason: 'Your investment has demonstrated strong compound growth, well above average market returns.',
        icon: '📈',
        color: 'text-primary'
      };
    } else if (calculation.cagr > 5) {
      return {
        recommendation: 'Moderate Growth',
        reason: 'Your investment has shown moderate compound growth, providing reasonable returns.',
        icon: '📊',
        color: 'text-warning'
      };
    } else if (calculation.cagr > 0) {
      return {
        recommendation: 'Low Growth',
        reason: 'Your investment has minimal compound growth. Consider reviewing your investment strategy.',
        icon: '📉',
        color: 'text-error'
      };
    } else {
      return {
        recommendation: 'Negative Growth',
        reason: 'Your investment has lost value over time. Immediate review of strategy is recommended.',
        icon: '💸',
        color: 'text-error'
      };
    }
  };

  const cagrAdvice = getCAGRAdvice();

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                CAGR Calculator
              </h2>
              <button
                onClick={() => copyToClipboard(
                  `CAGR Calculation Summary\nInitial Value: ₹${formatNumber(calculation.initialValue)}\nFinal Value: ₹${formatNumber(calculation.finalValue)}\nTime Period: ${calculation.timePeriod} ${calculation.timeUnit}\nCAGR: ${calculation.cagr}%\nTotal Growth: ${calculation.totalGrowthPercentage}%\nPerformance: ${cagrAdvice.recommendation}`,
                  'summary'
                )}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {copied === "summary" ? "Copied!" : "Copy Summary"}
              </button>
            </div>
            <p className="text-sm text-base-content/70">
              Calculate the Compound Annual Growth Rate (CAGR) to measure investment performance over time
            </p>
            
            {/* Initial Value */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Initial Value (₹)</span>
              </label>
              <input
                type="number"
                value={calculation.initialValue}
                onChange={(e) => setCalculation({ ...calculation, initialValue: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="1"
                step="1000"
              />
              <div className="mt-1 text-xs text-base-content/60">
                Starting value of your investment
              </div>
            </div>

            {/* Final Value */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Final Value (₹)</span>
              </label>
              <input
                type="number"
                value={calculation.finalValue}
                onChange={(e) => setCalculation({ ...calculation, finalValue: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="1"
                step="1000"
              />
              <div className="mt-1 text-xs text-base-content/60">
                Ending value of your investment
              </div>
            </div>

            {/* Time Period */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Time Period</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={calculation.timePeriod}
                  onChange={(e) => setCalculation({ ...calculation, timePeriod: Number(e.target.value) })}
                  className="input input-bordered flex-1"
                  min="1"
                  step="1"
                />
                <select
                  value={calculation.timeUnit}
                  onChange={(e) => setCalculation({ ...calculation, timeUnit: e.target.value as 'years' | 'months' | 'days' })}
                  className="select select-bordered"
                >
                  <option value="years">Years</option>
                  <option value="months">Months</option>
                  <option value="days">Days</option>
                </select>
              </div>
            </div>

            {/* Start Date */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Start Date</span>
              </label>
              <input
                type="date"
                value={calculation.startDate}
                onChange={(e) => setCalculation({ ...calculation, startDate: e.target.value })}
                className="input input-bordered w-full"
              />
            </div>

            {/* End Date */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">End Date</span>
              </label>
              <input
                type="date"
                value={calculation.endDate}
                onChange={(e) => setCalculation({ ...calculation, endDate: e.target.value })}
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
                    value={calculation.inflationRate}
                    onChange={(e) => setCalculation({ ...calculation, inflationRate: Number(e.target.value) })}
                    className="input input-bordered w-full"
                    min="0"
                    max="15"
                    step="0.5"
                  />
                  <div className="mt-1 text-xs text-base-content/60">
                    Used for real CAGR calculations
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          {/* CAGR Analysis */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">CAGR Analysis</h3>
              <div className="text-center space-y-3">
                <div className="text-4xl">{cagrAdvice.icon}</div>
                <div className={`text-xl font-bold ${cagrAdvice.color}`}>
                  {cagrAdvice.recommendation}
                </div>
                <p className="text-sm text-base-content/70">
                  {cagrAdvice.reason}
                </p>
                <div className="text-lg font-semibold">
                  CAGR: {calculation.cagr}%
                </div>
              </div>
            </div>
          </div>

          {/* Calculation Summary */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Calculation Summary</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Growth Details */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-primary">Growth Details</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Initial Value:</span>
                      <span className="font-mono">₹{formatNumber(calculation.initialValue)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Final Value:</span>
                      <span className="font-mono font-bold">₹{formatNumber(calculation.finalValue)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Total Growth:</span>
                      <span className="font-mono text-success">₹{formatNumber(calculation.totalGrowth)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Growth %:</span>
                      <span className="font-mono">{calculation.totalGrowthPercentage}%</span>
                    </div>
                  </div>
                </div>

                {/* CAGR Metrics */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-success">CAGR Metrics</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>CAGR:</span>
                      <span className="font-mono font-bold">{calculation.cagr}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Annualized Growth:</span>
                      <span className="font-mono">₹{formatNumber(calculation.annualizedGrowth)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Real CAGR:</span>
                      <span className="font-mono">{calculation.realCAGR}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Time Period:</span>
                      <span className="font-mono">{calculation.timePeriod} {calculation.timeUnit}</span>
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
                      <Line type="monotone" dataKey="Value" stroke="#8884d8" activeDot={{ r: 8 }} />
                      <Line type="monotone" dataKey="Growth" stroke="#82ca9d" activeDot={{ r: 8 }} />
                    </LineChart>
                  </ResponsiveContainer>
                )}
                {activeChart === 'comparison' && (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={comparisonChartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip formatter={(value) => `${value}%`} />
                      <Legend />
                      <Bar dataKey="Total Growth %" fill="#8884d8" />
                      <Bar dataKey="CAGR %" fill="#82ca9d" />
                      <Bar dataKey="Real CAGR %" fill="#ffc658" />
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
                    `Year ${item.year}: Value ₹${formatNumber(item.value)}, Growth ₹${formatNumber(item.growth)}, Growth ${item.growthPercentage}%`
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
                    <th>Value</th>
                    <th>Growth</th>
                    <th>Growth %</th>
                  </tr>
                </thead>
                <tbody>
                  {breakdown.map((item) => (
                    <tr key={item.year}>
                      <td className="font-mono">{item.year}</td>
                      <td className="font-mono">₹{formatNumber(item.value)}</td>
                      <td className="font-mono text-success">₹{formatNumber(item.growth)}</td>
                      <td className={`font-mono font-bold ${item.growthPercentage > 0 ? 'text-success' : 'text-error'}`}>
                        {item.growthPercentage}%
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
          <h3 className="card-title text-base">Compound Annual Growth Rate (CAGR)</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              CAGR is a measure of the mean annual growth rate of an investment over a specified time period longer than one year. It represents one of the most accurate ways to calculate and determine returns for anything that can rise or fall in value over time.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">CAGR Formula:</h4>
                <div className="text-xs font-mono bg-base-200 p-2 rounded">
                  CAGR = (Final Value / Initial Value)^(1/n) - 1
                  <br />
                  Where n = number of years
                </div>
              </div>
              <div>
                <h4 className="font-medium mb-2">Key Benefits:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Smooths out volatility</li>
                  <li>• Easy to compare investments</li>
                  <li>• Accounts for compound growth</li>
                  <li>• Standardized performance metric</li>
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