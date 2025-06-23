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

interface NPVCalculation {
  initialInvestment: number;
  discountRate: number;
  cashFlows: number[];
  npv: number;
  totalCashFlows: number;
  paybackPeriod: number;
  profitabilityIndex: number;
  irr: number;
  projectDuration: number;
  startDate: string;
}

interface CashFlowBreakdown {
  year: number;
  cashFlow: number;
  discountedCashFlow: number;
  cumulativeCashFlow: number;
  cumulativeDiscountedCashFlow: number;
}

export default function NPVCalculator() {
  const [calculation, setCalculation] = useState<NPVCalculation>({
    initialInvestment: 100000,
    discountRate: 10,
    cashFlows: [30000, 35000, 40000, 45000, 50000],
    npv: 0,
    totalCashFlows: 0,
    paybackPeriod: 0,
    profitabilityIndex: 0,
    irr: 0,
    projectDuration: 5,
    startDate: new Date().toISOString().split('T')[0],
  });

  const [breakdown, setBreakdown] = useState<CashFlowBreakdown[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'breakdown'>(null);
  const [activeChart, setActiveChart] = useState<'cashflows' | 'npv' | 'breakdown'>('cashflows');
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Consistent number formatting function to prevent locale-based hydration issues
  const formatNumber = (num: number): string => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  // Calculate NPV and related metrics
  const calculateNPV = () => {
    const {
      initialInvestment,
      discountRate,
      cashFlows,
      projectDuration
    } = calculation;

    const r = discountRate / 100;
    let npv = -initialInvestment; // Initial investment is negative cash flow
    let totalCashFlows = 0;
    let cumulativeCashFlow = -initialInvestment;
    let cumulativeDiscountedCashFlow = -initialInvestment;
    let paybackPeriod = 0;
    let paybackFound = false;

    const cashFlowBreakdown: CashFlowBreakdown[] = [];

    // Calculate NPV for each year
    for (let year = 1; year <= projectDuration; year++) {
      const cashFlow = year <= cashFlows.length ? cashFlows[year - 1] : 0;
      const discountedCashFlow = cashFlow / Math.pow(1 + r, year);
      
      npv += discountedCashFlow;
      totalCashFlows += cashFlow;
      cumulativeCashFlow += cashFlow;
      cumulativeDiscountedCashFlow += discountedCashFlow;

      // Calculate payback period
      if (!paybackFound && cumulativeCashFlow >= 0) {
        paybackPeriod = year - 1 + Math.abs(cumulativeCashFlow - cashFlow) / cashFlow;
        paybackFound = true;
      }

      const yearStartDate = new Date(calculation.startDate);
      yearStartDate.setFullYear(yearStartDate.getFullYear() + year - 1);

      cashFlowBreakdown.push({
        year: yearStartDate.getFullYear(),
        cashFlow,
        discountedCashFlow,
        cumulativeCashFlow,
        cumulativeDiscountedCashFlow
      });
    }

    // Calculate profitability index
    const profitabilityIndex = (npv + initialInvestment) / initialInvestment;

    // Calculate IRR (simplified approximation)
    let irr = 0;
    if (npv > 0) {
      // Simple approximation - in real scenarios, this would use iterative methods
      irr = discountRate + (npv / initialInvestment) * 10;
    }

    setCalculation(prev => ({
      ...prev,
      npv: Math.round(npv * 100) / 100,
      totalCashFlows: Math.round(totalCashFlows * 100) / 100,
      paybackPeriod: Math.round(paybackPeriod * 100) / 100,
      profitabilityIndex: Math.round(profitabilityIndex * 100) / 100,
      irr: Math.round(irr * 100) / 100,
    }));
    setBreakdown(cashFlowBreakdown);
  };

  useEffect(() => {
    calculateNPV();
  }, [
    calculation.initialInvestment,
    calculation.discountRate,
    calculation.cashFlows,
    calculation.projectDuration
  ]);

  const copyToClipboard = (content: string, type: 'summary' | 'breakdown') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  const addCashFlow = () => {
    setCalculation(prev => ({
      ...prev,
      cashFlows: [...prev.cashFlows, 0],
      projectDuration: prev.projectDuration + 1
    }));
  };

  const removeCashFlow = (index: number) => {
    if (calculation.cashFlows.length > 1) {
      setCalculation(prev => ({
        ...prev,
        cashFlows: prev.cashFlows.filter((_, i) => i !== index),
        projectDuration: prev.projectDuration - 1
      }));
    }
  };

  const updateCashFlow = (index: number, value: number) => {
    setCalculation(prev => ({
      ...prev,
      cashFlows: prev.cashFlows.map((cf, i) => i === index ? value : cf)
    }));
  };

  // Recharts data format
  const cashFlowsChartData = breakdown.map(item => ({
    year: `Year ${item.year}`,
    'Cash Flow': item.cashFlow,
    'Discounted Cash Flow': item.discountedCashFlow,
  }));

  const npvChartData = [
    {
      name: 'NPV Analysis',
      'Initial Investment': -calculation.initialInvestment,
      'Total Cash Flows': calculation.totalCashFlows,
      'NPV': calculation.npv,
    }
  ];

  const breakdownChartData = [
    { name: 'Initial Investment', value: calculation.initialInvestment, fill: '#8884d8' },
    { name: 'Total Cash Flows', value: calculation.totalCashFlows, fill: '#82ca9d' },
  ];

  const tool = getToolById('npv-calculator-net-present-value');

  const getNPVAdvice = () => {
    if (calculation.npv > calculation.initialInvestment * 0.5) {
      return {
        recommendation: 'Highly Profitable',
        reason: 'This investment shows excellent profitability with a high positive NPV.',
        icon: '🚀',
        color: 'text-success'
      };
    } else if (calculation.npv > 0) {
      return {
        recommendation: 'Profitable',
        reason: 'This investment is profitable with a positive NPV.',
        icon: '📈',
        color: 'text-primary'
      };
    } else if (calculation.npv > -calculation.initialInvestment * 0.1) {
      return {
        recommendation: 'Marginally Unprofitable',
        reason: 'This investment shows minimal losses. Consider reviewing assumptions.',
        icon: '📊',
        color: 'text-warning'
      };
    } else {
      return {
        recommendation: 'Unprofitable',
        reason: 'This investment shows significant losses and should be reconsidered.',
        icon: '📉',
        color: 'text-error'
      };
    }
  };

  const npvAdvice = getNPVAdvice();

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                NPV Calculator
              </h2>
              <button
                onClick={() => copyToClipboard(
                  `NPV Analysis Summary\nInitial Investment: ₹${formatNumber(calculation.initialInvestment)}\nNPV: ₹${formatNumber(calculation.npv)}\nProfitability Index: ${calculation.profitabilityIndex}\nPayback Period: ${calculation.paybackPeriod} years\nIRR: ${calculation.irr}%\nRecommendation: ${npvAdvice.recommendation}`,
                  'summary'
                )}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {copied === "summary" ? "Copied!" : "Copy Summary"}
              </button>
            </div>
            <p className="text-sm text-base-content/70">
              Evaluate investment profitability based on future cash flows and discount rate
            </p>
            
            {/* Initial Investment */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Initial Investment (₹)</span>
              </label>
              <input
                type="number"
                value={calculation.initialInvestment}
                onChange={(e) => setCalculation({ ...calculation, initialInvestment: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                step="1000"
              />
              <div className="mt-1 text-xs text-base-content/60">
                Upfront investment amount
              </div>
            </div>

            {/* Discount Rate */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Discount Rate (% per annum)</span>
              </label>
              <input
                type="number"
                value={calculation.discountRate}
                onChange={(e) => setCalculation({ ...calculation, discountRate: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                max="50"
                step="0.5"
              />
              <div className="mt-1 text-xs text-base-content/60">
                Required rate of return or cost of capital
              </div>
            </div>

            {/* Project Duration */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Project Duration (Years)</span>
              </label>
              <input
                type="number"
                value={calculation.projectDuration}
                onChange={(e) => setCalculation({ ...calculation, projectDuration: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="1"
                max="30"
                step="1"
              />
            </div>

            {/* Start Date */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Project Start Date</span>
              </label>
              <input
                type="date"
                value={calculation.startDate}
                onChange={(e) => setCalculation({ ...calculation, startDate: e.target.value })}
                className="input input-bordered w-full"
              />
            </div>

            {/* Cash Flows */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Annual Cash Flows (₹)</span>
              </label>
              <div className="space-y-2">
                {calculation.cashFlows.map((cashFlow, index) => (
                  <div key={index} className="flex gap-2">
                    <input
                      type="number"
                      value={cashFlow}
                      onChange={(e) => updateCashFlow(index, Number(e.target.value))}
                      className="input input-bordered flex-1"
                      placeholder={`Year ${index + 1}`}
                    />
                    {calculation.cashFlows.length > 1 && (
                      <button
                        onClick={() => removeCashFlow(index)}
                        className="btn btn-error btn-sm"
                      >
                        ×
                      </button>
                    )}
                  </div>
                ))}
                <button
                  onClick={addCashFlow}
                  className="btn btn-outline btn-sm w-full"
                >
                  + Add Cash Flow
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          {/* NPV Analysis */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">NPV Analysis</h3>
              <div className="text-center space-y-3">
                <div className="text-4xl">{npvAdvice.icon}</div>
                <div className={`text-xl font-bold ${npvAdvice.color}`}>
                  {npvAdvice.recommendation}
                </div>
                <p className="text-sm text-base-content/70">
                  {npvAdvice.reason}
                </p>
                <div className="text-lg font-semibold">
                  NPV: ₹{formatNumber(calculation.npv)}
                </div>
              </div>
            </div>
          </div>

          {/* Calculation Summary */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Calculation Summary</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Investment Details */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-primary">Investment Details</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Initial Investment:</span>
                      <span className="font-mono">₹{formatNumber(calculation.initialInvestment)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Total Cash Flows:</span>
                      <span className="font-mono font-bold">₹{formatNumber(calculation.totalCashFlows)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Discount Rate:</span>
                      <span className="font-mono">{calculation.discountRate}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Project Duration:</span>
                      <span className="font-mono">{calculation.projectDuration} years</span>
                    </div>
                  </div>
                </div>

                {/* NPV Metrics */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-success">NPV Metrics</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Net Present Value:</span>
                      <span className={`font-mono font-bold ${calculation.npv > 0 ? 'text-success' : 'text-error'}`}>
                        ₹{formatNumber(calculation.npv)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Profitability Index:</span>
                      <span className="font-mono">{calculation.profitabilityIndex}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Payback Period:</span>
                      <span className="font-mono">{calculation.paybackPeriod} years</span>
                    </div>
                    <div className="flex justify-between">
                      <span>IRR (Approx.):</span>
                      <span className="font-mono">{calculation.irr}%</span>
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
                    onClick={() => setActiveChart('cashflows')}
                    className={`btn btn-xs ${activeChart === 'cashflows' ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    Cash Flows
                  </button>
                  <button
                    onClick={() => setActiveChart('npv')}
                    className={`btn btn-xs ${activeChart === 'npv' ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    NPV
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
                {activeChart === 'cashflows' && (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={cashFlowsChartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="year" />
                      <YAxis />
                      <Tooltip formatter={(value) => `₹${formatNumber(Number(value))}`} />
                      <Legend />
                      <Bar dataKey="Cash Flow" fill="#8884d8" />
                      <Bar dataKey="Discounted Cash Flow" fill="#82ca9d" />
                    </BarChart>
                  </ResponsiveContainer>
                )}
                {activeChart === 'npv' && (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={npvChartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip formatter={(value) => `₹${formatNumber(Number(value))}`} />
                      <Legend />
                      <Bar dataKey="Initial Investment" fill="#ff6b6b" />
                      <Bar dataKey="Total Cash Flows" fill="#4ecdc4" />
                      <Bar dataKey="NPV" fill="#45b7d1" />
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
                    `Year ${item.year}: Cash Flow ₹${formatNumber(item.cashFlow)}, Discounted ₹${formatNumber(item.discountedCashFlow)}, Cumulative ₹${formatNumber(item.cumulativeCashFlow)}`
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
                    <th>Cash Flow</th>
                    <th>Discounted Cash Flow</th>
                    <th>Cumulative Cash Flow</th>
                    <th>Cumulative Discounted</th>
                  </tr>
                </thead>
                <tbody>
                  {breakdown.map((item) => (
                    <tr key={item.year}>
                      <td className="font-mono">{item.year}</td>
                      <td className="font-mono">₹{formatNumber(item.cashFlow)}</td>
                      <td className="font-mono">₹{formatNumber(item.discountedCashFlow)}</td>
                      <td className={`font-mono ${item.cumulativeCashFlow >= 0 ? 'text-success' : 'text-error'}`}>
                        ₹{formatNumber(item.cumulativeCashFlow)}
                      </td>
                      <td className={`font-mono ${item.cumulativeDiscountedCashFlow >= 0 ? 'text-success' : 'text-error'}`}>
                        ₹{formatNumber(item.cumulativeDiscountedCashFlow)}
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
          <h3 className="card-title text-base">Net Present Value (NPV)</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Net Present Value (NPV) is a financial metric used to evaluate the profitability of an investment by calculating the present value of all future cash flows minus the initial investment. A positive NPV indicates a profitable investment.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">NPV Formula:</h4>
                <div className="text-xs font-mono bg-base-200 p-2 rounded">
                  NPV = -Initial Investment + Σ(CFt / (1+r)^t)
                  <br />
                  Where CFt = Cash flow at time t, r = Discount rate
                </div>
              </div>
              <div>
                <h4 className="font-medium mb-2">Decision Criteria:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• NPV &gt; 0: Accept the investment</li>
                  <li>• NPV &lt; 0: Reject the investment</li>
                  <li>• NPV = 0: Indifferent</li>
                  <li>• Higher NPV = Better investment</li>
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