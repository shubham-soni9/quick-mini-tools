"use client";

import { useState, useEffect } from 'react';

import { getToolById } from "@/components/constants";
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

interface APYCalculation {
  principal: number;
  nominalRate: number;
  compoundingFrequency: 'annually' | 'semi-annually' | 'quarterly' | 'monthly' | 'weekly' | 'daily' | 'continuously';
  timePeriod: number;
  timeUnit: 'years' | 'months' | 'days';
  apy: number;
  effectiveRate: number;
  totalInterest: number;
  finalAmount: number;
  difference: number;
  comparisonRate: number;
}

interface YearlyBreakdown {
  year: number;
  principal: number;
  interest: number;
  balance: number;
  apy: number;
}

export default function APYCalculator() {
  const [calculation, setCalculation] = useState<APYCalculation>({
    principal: 10000,
    nominalRate: 5,
    compoundingFrequency: 'monthly',
    timePeriod: 1,
    timeUnit: 'years',
    apy: 0,
    effectiveRate: 0,
    totalInterest: 0,
    finalAmount: 0,
    difference: 0,
    comparisonRate: 0,
  });

  const [yearlyBreakdown, setYearlyBreakdown] = useState<YearlyBreakdown[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'breakdown'>(null);
  const [activeChart, setActiveChart] = useState<'comparison' | 'growth' | 'breakdown'>('comparison');
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Consistent number formatting function
  const formatNumber = (num: number): string => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  // Set current date after component mounts
  useEffect(() => {
    setCalculation(prev => ({
      ...prev,
      timePeriod: 1
    }));
  }, []);

  // Calculate APY
  const calculateAPY = (nominalRate: number, compoundingFrequency: string): number => {
    const r = nominalRate / 100;
    let n = 1;
    
    switch (compoundingFrequency) {
      case 'annually': n = 1; break;
      case 'semi-annually': n = 2; break;
      case 'quarterly': n = 4; break;
      case 'monthly': n = 12; break;
      case 'weekly': n = 52; break;
      case 'daily': n = 365; break;
      case 'continuously': return (Math.exp(r) - 1) * 100;
    }
    
    return (Math.pow(1 + r / n, n) - 1) * 100;
  };

  // Calculate compound interest
  const calculateCompoundInterest = (principal: number, rate: number, time: number, frequency: string): number => {
    const r = rate / 100;
    let n = 1;
    
    switch (frequency) {
      case 'annually': n = 1; break;
      case 'semi-annually': n = 2; break;
      case 'quarterly': n = 4; break;
      case 'monthly': n = 12; break;
      case 'weekly': n = 52; break;
      case 'daily': n = 365; break;
      case 'continuously': return principal * (Math.exp(r * time) - 1);
    }
    
    return principal * (Math.pow(1 + r / n, n * time) - 1);
  };

  // Calculate APY and related metrics
  const calculateAPYAnalysis = () => {
    const {
      principal,
      nominalRate,
      compoundingFrequency,
      timePeriod,
      timeUnit
    } = calculation;

    // Convert time period to years
    let timeInYears = timePeriod;
    if (timeUnit === 'months') timeInYears = timePeriod / 12;
    if (timeUnit === 'days') timeInYears = timePeriod / 365;

    // Calculate APY
    const apy = calculateAPY(nominalRate, compoundingFrequency);
    
    // Calculate effective rate (same as APY for annual compounding)
    const effectiveRate = apy;
    
    // Calculate total interest earned
    const totalInterest = calculateCompoundInterest(principal, nominalRate, timeInYears, compoundingFrequency);
    
    // Calculate final amount
    const finalAmount = principal + totalInterest;
    
    // Calculate difference between APY and nominal rate
    const difference = apy - nominalRate;
    
    // Calculate comparison rate (simple interest equivalent)
    const comparisonRate = (totalInterest / principal / timeInYears) * 100;

    // Yearly breakdown
    const breakdown: YearlyBreakdown[] = [];
    let currentPrincipal = principal;
    
    for (let year = 1; year <= Math.ceil(timeInYears); year++) {
      const yearTime = Math.min(1, timeInYears - (year - 1));
      const yearInterest = calculateCompoundInterest(currentPrincipal, nominalRate, yearTime, compoundingFrequency);
      const yearBalance = currentPrincipal + yearInterest;
      const yearAPY = calculateAPY(nominalRate, compoundingFrequency);
      
      breakdown.push({
        year: year,
        principal: currentPrincipal,
        interest: yearInterest,
        balance: yearBalance,
        apy: yearAPY
      });
      
      currentPrincipal = yearBalance;
    }

    setCalculation(prev => ({
      ...prev,
      apy: Math.round(apy * 100) / 100,
      effectiveRate: Math.round(effectiveRate * 100) / 100,
      totalInterest: Math.round(totalInterest * 100) / 100,
      finalAmount: Math.round(finalAmount * 100) / 100,
      difference: Math.round(difference * 100) / 100,
      comparisonRate: Math.round(comparisonRate * 100) / 100,
    }));
    setYearlyBreakdown(breakdown);
  };

  useEffect(() => {
    calculateAPYAnalysis();
  }, [
    calculation.principal,
    calculation.nominalRate,
    calculation.compoundingFrequency,
    calculation.timePeriod,
    calculation.timeUnit
  ]);

  const copyToClipboard = (content: string, type: 'summary' | 'breakdown') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Recharts data format
  const comparisonChartData = [
    {
      name: 'Rate Comparison',
      'Nominal Rate': calculation.nominalRate,
      'APY': calculation.apy,
      'Effective Rate': calculation.effectiveRate,
    }
  ];

  const growthChartData = yearlyBreakdown.map(item => ({
    year: `Year ${item.year}`,
    'Principal': item.principal,
    'Interest': item.interest,
    'Total Balance': item.balance,
  }));

  const breakdownChartData = [
    { name: 'Principal', value: calculation.principal, fill: '#8884d8' },
    { name: 'Interest Earned', value: calculation.totalInterest, fill: '#82ca9d' },
  ];

  const tool = getToolById('apy-calculator-annual-percentage-yield');

  const getFrequencyMultiplier = (frequency: string): number => {
    switch (frequency) {
      case 'annually': return 1;
      case 'semi-annually': return 2;
      case 'quarterly': return 4;
      case 'monthly': return 12;
      case 'weekly': return 52;
      case 'daily': return 365;
      case 'continuously': return Infinity;
      default: return 1;
    }
  };

  const getAdvice = () => {
    if (calculation.difference > 0.5) {
      return {
        recommendation: 'High Compounding Benefit',
        reason: 'Frequent compounding significantly increases your effective return.',
        icon: '📈',
        color: 'text-success'
      };
    } else if (calculation.difference > 0.1) {
      return {
        recommendation: 'Moderate Compounding Benefit',
        reason: 'Compounding provides a reasonable boost to your returns.',
        icon: '📊',
        color: 'text-primary'
      };
    } else {
      return {
        recommendation: 'Low Compounding Benefit',
        reason: 'Compounding frequency has minimal impact on returns.',
        icon: '📉',
        color: 'text-warning'
      };
    }
  };

  const advice = getAdvice();

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                APY Calculator
              </h2>
              <button
                onClick={() => copyToClipboard(
                  `APY Analysis Summary\nPrincipal: ₹${formatNumber(calculation.principal)}\nNominal Rate: ${calculation.nominalRate}%\nCompounding: ${calculation.compoundingFrequency}\nAPY: ${calculation.apy}%\nFinal Amount: ₹${formatNumber(calculation.finalAmount)}\nTotal Interest: ₹${formatNumber(calculation.totalInterest)}`,
                  'summary'
                )}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {copied === "summary" ? "Copied!" : "Copy Summary"}
              </button>
            </div>
            <p className="text-sm text-base-content/70">
              Compare savings or deposit account returns considering compound interest
            </p>
            
            {/* Principal Amount */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Principal Amount (₹)</span>
              </label>
              <input
                type="number"
                value={calculation.principal}
                onChange={(e) => setCalculation({ ...calculation, principal: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="100"
                step="100"
              />
              <div className="mt-1 text-xs text-base-content/60">
                Initial investment amount
              </div>
            </div>

            {/* Nominal Rate */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Nominal Interest Rate (% per annum)</span>
              </label>
              <input
                type="number"
                value={calculation.nominalRate}
                onChange={(e) => setCalculation({ ...calculation, nominalRate: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                max="50"
                step="0.01"
              />
              <div className="mt-1 text-xs text-base-content/60">
                Stated annual interest rate
              </div>
            </div>

            {/* Compounding Frequency */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Compounding Frequency</span>
              </label>
              <select
                value={calculation.compoundingFrequency}
                onChange={(e) => setCalculation({ ...calculation, compoundingFrequency: e.target.value as 'annually' | 'semi-annually' | 'quarterly' | 'monthly' | 'weekly' | 'daily' | 'continuously' })}
                className="select select-bordered w-full"
              >
                <option value="annually">Annually</option>
                <option value="semi-annually">Semi-annually</option>
                <option value="quarterly">Quarterly</option>
                <option value="monthly">Monthly</option>
                <option value="weekly">Weekly</option>
                <option value="daily">Daily</option>
                <option value="continuously">Continuously</option>
              </select>
              <div className="mt-1 text-xs text-base-content/60">
                How often interest is compounded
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
                  min="0.01"
                  max="50"
                  step="0.01"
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
                <div className="text-sm text-base-content/70">
                  <p>APY = (1 + r/n)^n - 1, where r is nominal rate and n is compounding frequency.</p>
                  <p className="mt-2">For continuous compounding: APY = e^r - 1</p>
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          {/* Compounding Benefit */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Compounding Benefit</h3>
              <div className="text-center space-y-3">
                <div className="text-4xl">{advice.icon}</div>
                <div className={`text-xl font-bold ${advice.color}`}>
                  {advice.recommendation}
                </div>
                <p className="text-sm text-base-content/70">
                  {advice.reason}
                </p>
                <div className="text-lg font-semibold">
                  APY: {calculation.apy}%
                </div>
              </div>
            </div>
          </div>

          {/* APY Analysis Summary */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">APY Analysis Summary</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Investment Details */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-primary">Investment Details</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Principal Amount:</span>
                      <span className="font-mono">₹{formatNumber(calculation.principal)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Nominal Rate:</span>
                      <span className="font-mono">{calculation.nominalRate}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Compounding:</span>
                      <span className="font-mono capitalize">{calculation.compoundingFrequency}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Time Period:</span>
                      <span className="font-mono">{calculation.timePeriod} {calculation.timeUnit}</span>
                    </div>
                  </div>
                </div>

                {/* APY Metrics */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-success">APY Metrics</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Annual Percentage Yield:</span>
                      <span className="font-mono font-bold text-success">{calculation.apy}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Effective Rate:</span>
                      <span className="font-mono">{calculation.effectiveRate}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Total Interest:</span>
                      <span className="font-mono text-success">₹{formatNumber(calculation.totalInterest)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Final Amount:</span>
                      <span className="font-mono font-bold">₹{formatNumber(calculation.finalAmount)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Rate Difference:</span>
                      <span className={`font-mono ${calculation.difference > 0 ? 'text-success' : 'text-base-content'}`}>
                        +{calculation.difference}%
                      </span>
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
                      <Tooltip formatter={(value) => `${Number(value).toFixed(2)}%`} />
                      <Legend />
                      <Bar dataKey="Nominal Rate" fill="#8884d8" />
                      <Bar dataKey="APY" fill="#82ca9d" />
                      <Bar dataKey="Effective Rate" fill="#ffc658" />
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
                      <Line type="monotone" dataKey="Principal" stroke="#8884d8" activeDot={{ r: 8 }} />
                      <Line type="monotone" dataKey="Interest" stroke="#82ca9d" activeDot={{ r: 8 }} />
                      <Line type="monotone" dataKey="Total Balance" stroke="#ffc658" activeDot={{ r: 8 }} />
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
      {yearlyBreakdown.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <div className="flex justify-between items-center mb-4">
              <h3 className="card-title text-base">Year-wise Breakdown</h3>
              <button
                onClick={() => copyToClipboard(
                  yearlyBreakdown.map(item => 
                    `Year ${item.year}: Principal ₹${formatNumber(item.principal)}, Interest ₹${formatNumber(item.interest)}, Balance ₹${formatNumber(item.balance)}, APY ${item.apy}%`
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
                    <th>Principal</th>
                    <th>Interest</th>
                    <th>Balance</th>
                    <th>APY</th>
                  </tr>
                </thead>
                <tbody>
                  {yearlyBreakdown.map((item) => (
                    <tr key={item.year}>
                      <td className="font-mono">{item.year}</td>
                      <td className="font-mono">₹{formatNumber(item.principal)}</td>
                      <td className="font-mono text-success">₹{formatNumber(item.interest)}</td>
                      <td className="font-mono font-bold">₹{formatNumber(item.balance)}</td>
                      <td className="font-mono">{item.apy}%</td>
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
          <h3 className="card-title text-base">Annual Percentage Yield (APY)</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              APY (Annual Percentage Yield) is the real rate of return earned on an investment, taking into account the effect of compound interest. Unlike the nominal interest rate, APY reflects the actual yield you'll receive.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">APY vs Nominal Rate:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• APY includes compound interest effects</li>
                  <li>• Nominal rate is the stated rate</li>
                  <li>• APY is always ≥ nominal rate</li>
                  <li>• Higher frequency = higher APY</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Key Benefits:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Accurate comparison tool</li>
                  <li>• Shows true returns</li>
                  <li>• Accounts for compounding</li>
                  <li>• Standardized metric</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* FAQ Section */}</div>
  );
} 
