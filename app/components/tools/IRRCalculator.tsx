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

interface IRRCalculation {
  initialInvestment: number;
  cashFlows: number[];
  projectDuration: number;
  startDate: string;
  irr: number;
  npv: number;
  totalCashFlows: number;
  paybackPeriod: number;
  profitabilityIndex: number;
  modifiedIRR: number;
  projectViability: 'viable' | 'not-viable' | 'break-even';
}

interface CashFlowBreakdown {
  year: number;
  cashFlow: number;
  discountedCashFlow: number;
  cumulativeCashFlow: number;
  cumulativeDiscountedCashFlow: number;
}

export default function IRRCalculator() {
  const [calculation, setCalculation] = useState<IRRCalculation>({
    initialInvestment: 100000,
    cashFlows: [15000, 20000, 25000, 30000, 35000],
    projectDuration: 5,
    startDate: new Date().toISOString().split('T')[0],
    irr: 0,
    npv: 0,
    totalCashFlows: 0,
    paybackPeriod: 0,
    profitabilityIndex: 0,
    modifiedIRR: 0,
    projectViability: 'break-even',
  });

  const [breakdown, setBreakdown] = useState<CashFlowBreakdown[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'breakdown'>(null);
  const [activeChart, setActiveChart] = useState<'cashflows' | 'npv' | 'breakdown'>('cashflows');
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Consistent number formatting function
  const formatNumber = (num: number): string => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  // Set current date after component mounts
  useEffect(() => {
    setCalculation(prev => ({
      ...prev,
      startDate: new Date().toISOString().split('T')[0]
    }));
  }, []);

  // Newton-Raphson method to calculate IRR
  const calculateIRR = (cashFlows: number[], initialInvestment: number, maxIterations: number = 100, tolerance: number = 0.0001): number => {
    let guess = 0.1; // Start with 10% guess
    
    for (let i = 0; i < maxIterations; i++) {
      let npv = -initialInvestment;
      let derivative = 0;
      
      for (let j = 0; j < cashFlows.length; j++) {
        const discountFactor = Math.pow(1 + guess, j + 1);
        npv += cashFlows[j] / discountFactor;
        derivative -= (j + 1) * cashFlows[j] / (discountFactor * (1 + guess));
      }
      
      const newGuess = guess - npv / derivative;
      
      if (Math.abs(newGuess - guess) < tolerance) {
        return newGuess * 100; // Convert to percentage
      }
      
      guess = newGuess;
    }
    
    return guess * 100; // Return best approximation
  };

  // Calculate NPV at a given rate
  const calculateNPV = (cashFlows: number[], initialInvestment: number, rate: number): number => {
    let npv = -initialInvestment;
    for (let i = 0; i < cashFlows.length; i++) {
      npv += cashFlows[i] / Math.pow(1 + rate / 100, i + 1);
    }
    return npv;
  };

  // Calculate IRR and related metrics
  const calculateIRRAnalysis = () => {
    const {
      initialInvestment,
      cashFlows,
      projectDuration
    } = calculation;

    // Calculate IRR
    const irr = calculateIRR(cashFlows, initialInvestment);
    
    // Calculate NPV at IRR
    const npv = calculateNPV(cashFlows, initialInvestment, irr);
    
    // Calculate total cash flows
    const totalCashFlows = cashFlows.reduce((sum, cf) => sum + cf, 0);
    
    // Calculate payback period
    let cumulativeCashFlow = -initialInvestment;
    let paybackPeriod = 0;
    let paybackFound = false;
    
    for (let year = 1; year <= projectDuration; year++) {
      const cashFlow = year <= cashFlows.length ? cashFlows[year - 1] : 0;
      cumulativeCashFlow += cashFlow;
      
      if (!paybackFound && cumulativeCashFlow >= 0) {
        paybackPeriod = year - 1 + Math.abs(cumulativeCashFlow - cashFlow) / cashFlow;
        paybackFound = true;
      }
    }
    
    // Calculate profitability index
    const profitabilityIndex = (npv + initialInvestment) / initialInvestment;
    
    // Calculate Modified IRR (simplified - using reinvestment rate of 10%)
    const reinvestmentRate = 10;
    let futureValue = 0;
    for (let i = 0; i < cashFlows.length; i++) {
      futureValue += cashFlows[i] * Math.pow(1 + reinvestmentRate / 100, cashFlows.length - i - 1);
    }
    const modifiedIRR = (Math.pow(futureValue / initialInvestment, 1 / cashFlows.length) - 1) * 100;
    
    // Determine project viability
    let projectViability: 'viable' | 'not-viable' | 'break-even' = 'break-even';
    if (irr > 15) projectViability = 'viable';
    else if (irr < 10) projectViability = 'not-viable';
    
    // Yearly breakdown
    const cashFlowBreakdown: CashFlowBreakdown[] = [];
    let cumulativeCashFlowBreakdown = -initialInvestment;
    let cumulativeDiscountedCashFlow = -initialInvestment;
    
    for (let year = 1; year <= projectDuration; year++) {
      const cashFlow = year <= cashFlows.length ? cashFlows[year - 1] : 0;
      const discountedCashFlow = cashFlow / Math.pow(1 + irr / 100, year);
      
      cumulativeCashFlowBreakdown += cashFlow;
      cumulativeDiscountedCashFlow += discountedCashFlow;
      
      const yearStartDate = new Date(calculation.startDate);
      yearStartDate.setFullYear(yearStartDate.getFullYear() + year - 1);
      
      cashFlowBreakdown.push({
        year: yearStartDate.getFullYear(),
        cashFlow,
        discountedCashFlow,
        cumulativeCashFlow: cumulativeCashFlowBreakdown,
        cumulativeDiscountedCashFlow
      });
    }

    setCalculation(prev => ({
      ...prev,
      irr: Math.round(irr * 100) / 100,
      npv: Math.round(npv * 100) / 100,
      totalCashFlows: Math.round(totalCashFlows * 100) / 100,
      paybackPeriod: Math.round(paybackPeriod * 100) / 100,
      profitabilityIndex: Math.round(profitabilityIndex * 100) / 100,
      modifiedIRR: Math.round(modifiedIRR * 100) / 100,
      projectViability,
    }));
    setBreakdown(cashFlowBreakdown);
  };

  useEffect(() => {
    calculateIRRAnalysis();
  }, [
    calculation.initialInvestment,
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
      name: 'IRR Analysis',
      'Initial Investment': -calculation.initialInvestment,
      'Total Cash Flows': calculation.totalCashFlows,
      'NPV at IRR': calculation.npv,
    }
  ];

  const breakdownChartData = [
    { name: 'Initial Investment', value: calculation.initialInvestment, fill: '#8884d8' },
    { name: 'Cash Flows', value: calculation.totalCashFlows, fill: '#82ca9d' },
    { name: 'Net Present Value', value: calculation.npv, fill: '#ffc658' },
  ];

  const tool = getToolById('irr-calculator-internal-rate-of-return');

  const getViabilityAdvice = () => {
    if (calculation.projectViability === 'viable') {
      return {
        recommendation: 'Project is Viable',
        reason: 'IRR exceeds the required rate of return, indicating good investment potential.',
        icon: '✅',
        color: 'text-success'
      };
    } else if (calculation.projectViability === 'not-viable') {
      return {
        recommendation: 'Project is Not Viable',
        reason: 'IRR is below the required rate of return, consider alternative investments.',
        icon: '❌',
        color: 'text-error'
      };
    } else {
      return {
        recommendation: 'Project is Break-Even',
        reason: 'IRR is at the threshold level, carefully evaluate other factors.',
        icon: '⚠️',
        color: 'text-warning'
      };
    }
  };

  const viabilityAdvice = getViabilityAdvice();

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                IRR Calculator
              </h2>
              <button
                onClick={() => copyToClipboard(
                  `IRR Analysis Summary\nInitial Investment: ₹${formatNumber(calculation.initialInvestment)}\nIRR: ${calculation.irr}%\nNPV: ₹${formatNumber(calculation.npv)}\nPayback Period: ${calculation.paybackPeriod} years\nProject Viability: ${viabilityAdvice.recommendation}`,
                  'summary'
                )}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {copied === "summary" ? "Copied!" : "Copy Summary"}
              </button>
            </div>
            <p className="text-sm text-base-content/70">
              Calculate annual return rate that sets net present value to zero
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
                Upfront investment amount (negative cash flow)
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
                <span className="label-text font-medium text-base-content">Start Date</span>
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
              <div className="mt-1 text-xs text-base-content/60">
                Expected annual cash inflows (positive values)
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
                  <p>IRR is calculated using the Newton-Raphson method for numerical approximation.</p>
                  <p className="mt-2">Modified IRR assumes a 10% reinvestment rate for positive cash flows.</p>
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          {/* Project Viability */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Project Viability</h3>
              <div className="text-center space-y-3">
                <div className="text-4xl">{viabilityAdvice.icon}</div>
                <div className={`text-xl font-bold ${viabilityAdvice.color}`}>
                  {viabilityAdvice.recommendation}
                </div>
                <p className="text-sm text-base-content/70">
                  {viabilityAdvice.reason}
                </p>
                <div className="text-lg font-semibold">
                  IRR: {calculation.irr}%
                </div>
              </div>
            </div>
          </div>

          {/* IRR Analysis Summary */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">IRR Analysis Summary</h3>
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
                      <span className="font-mono">₹{formatNumber(calculation.totalCashFlows)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Project Duration:</span>
                      <span className="font-mono">{calculation.projectDuration} years</span>
                    </div>
                  </div>
                </div>

                {/* IRR Metrics */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-success">IRR Metrics</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Internal Rate of Return:</span>
                      <span className="font-mono font-bold text-success">{calculation.irr}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>NPV at IRR:</span>
                      <span className={`font-mono ${calculation.npv > 0 ? 'text-success' : 'text-error'}`}>
                        ₹{formatNumber(calculation.npv)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Payback Period:</span>
                      <span className="font-mono">{calculation.paybackPeriod} years</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Modified IRR:</span>
                      <span className="font-mono">{calculation.modifiedIRR}%</span>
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
                    NPV Analysis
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
                      <Bar dataKey="NPV at IRR" fill="#45b7d1" />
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
              <h3 className="card-title text-base">Year-wise Cash Flow Analysis</h3>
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
          <h3 className="card-title text-base">Internal Rate of Return (IRR)</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              The Internal Rate of Return (IRR) is the discount rate that makes the net present value (NPV) of all cash flows from a project equal to zero. It represents the annualized rate of return expected from an investment.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
  <h4 className="font-medium mb-2">IRR Interpretation:</h4>
  <ul className="space-y-1 text-xs">
    <li>• IRR &gt; Required Rate: The project is viable.</li>
    <li>• IRR = Required Rate: The project is at the break-even point.</li>
    <li>• IRR &lt; Required Rate: The project is not viable.</li>
    <li>• A higher IRR indicates a better investment.</li>
  </ul>
</div>

              <div>
                <h4 className="font-medium mb-2">Key Advantages:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Considers time value of money</li>
                  <li>• Easy to compare projects</li>
                  <li>• Shows annualized return</li>
                  <li>• Widely used in finance</li>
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