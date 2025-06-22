"use client";

import { useState, useEffect } from "react";
import ToolFAQ from "./ToolFAQ";
import { getToolById } from "../tools-categories";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  Filler,
} from "chart.js";
import { Line, Doughnut, Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  Filler
);

interface Inputs {
  netEarnings: number;
  filingStatus: 'single' | 'married-filing-jointly' | 'married-filing-separately' | 'head-of-household';
  otherIncome: number;
  deductions: number;
  dependents: number;
  state: string;
  stateTaxRate: number;
  year: number;
}

interface TaxBrackets {
  rate: number;
  min: number;
  max: number;
}

interface Results {
  netEarnings: number;
  selfEmploymentTax: number;
  selfEmploymentTaxRate: number;
  socialSecurityTax: number;
  medicareTax: number;
  adjustedGrossIncome: number;
  taxableIncome: number;
  federalIncomeTax: number;
  stateIncomeTax: number;
  totalTax: number;
  effectiveTaxRate: number;
  netIncome: number;
  quarterlyEstimatedTax: number;
  taxBreakdown: {
    socialSecurity: number;
    medicare: number;
    federalIncome: number;
    stateIncome: number;
  };
}

export default function SelfEmploymentTaxCalculator() {
  const [inputs, setInputs] = useState<Inputs>({
    netEarnings: 50000,
    filingStatus: 'single',
    otherIncome: 0,
    deductions: 12950, // Standard deduction for 2023
    dependents: 0,
    state: 'CA',
    stateTaxRate: 9.3,
    year: 2024,
  });

  const [results, setResults] = useState<Results>({
    netEarnings: 0,
    selfEmploymentTax: 0,
    selfEmploymentTaxRate: 0,
    socialSecurityTax: 0,
    medicareTax: 0,
    adjustedGrossIncome: 0,
    taxableIncome: 0,
    federalIncomeTax: 0,
    stateIncomeTax: 0,
    totalTax: 0,
    effectiveTaxRate: 0,
    netIncome: 0,
    quarterlyEstimatedTax: 0,
    taxBreakdown: {
      socialSecurity: 0,
      medicare: 0,
      federalIncome: 0,
      stateIncome: 0,
    },
  });

  const [copied, setCopied] = useState<null | "summary">(null);
  const [activeChart, setActiveChart] = useState<'pie' | 'line' | 'bar'>('pie');

  // 2024 Tax Brackets (simplified)
  const getTaxBrackets = (filingStatus: string): TaxBrackets[] => {
    switch (filingStatus) {
      case 'single':
        return [
          { rate: 0.10, min: 0, max: 11600 },
          { rate: 0.12, min: 11600, max: 47150 },
          { rate: 0.22, min: 47150, max: 100525 },
          { rate: 0.24, min: 100525, max: 191950 },
          { rate: 0.32, min: 191950, max: 243725 },
          { rate: 0.35, min: 243725, max: 609350 },
          { rate: 0.37, min: 609350, max: Infinity },
        ];
      case 'married-filing-jointly':
        return [
          { rate: 0.10, min: 0, max: 23200 },
          { rate: 0.12, min: 23200, max: 94300 },
          { rate: 0.22, min: 94300, max: 201050 },
          { rate: 0.24, min: 201050, max: 383900 },
          { rate: 0.32, min: 383900, max: 487450 },
          { rate: 0.35, min: 487450, max: 731200 },
          { rate: 0.37, min: 731200, max: Infinity },
        ];
      case 'married-filing-separately':
        return [
          { rate: 0.10, min: 0, max: 11600 },
          { rate: 0.12, min: 11600, max: 47150 },
          { rate: 0.22, min: 47150, max: 100525 },
          { rate: 0.24, min: 100525, max: 191950 },
          { rate: 0.32, min: 191950, max: 243725 },
          { rate: 0.35, min: 243725, max: 365600 },
          { rate: 0.37, min: 365600, max: Infinity },
        ];
      case 'head-of-household':
        return [
          { rate: 0.10, min: 0, max: 16550 },
          { rate: 0.12, min: 16550, max: 63100 },
          { rate: 0.22, min: 63100, max: 100500 },
          { rate: 0.24, min: 100500, max: 191950 },
          { rate: 0.32, min: 191950, max: 243700 },
          { rate: 0.35, min: 243700, max: 609350 },
          { rate: 0.37, min: 609350, max: Infinity },
        ];
      default:
        return [];
    }
  };

  const calculateFederalIncomeTax = (taxableIncome: number, filingStatus: string): number => {
    const brackets = getTaxBrackets(filingStatus);
    let tax = 0;
    let remainingIncome = taxableIncome;

    for (const bracket of brackets) {
      if (remainingIncome <= 0) break;
      
      const bracketIncome = Math.min(remainingIncome, bracket.max - bracket.min);
      tax += bracketIncome * bracket.rate;
      remainingIncome -= bracketIncome;
    }

    return Math.round(tax);
  };

  const calculateSelfEmploymentTax = () => {
    const netEarnings = inputs.netEarnings;
    
    // Self-employment tax is 15.3% (12.4% Social Security + 2.9% Medicare)
    // Only applies to first $168,600 for Social Security (2024 limit)
    const socialSecurityLimit = 168600;
    const socialSecurityTaxable = Math.min(netEarnings, socialSecurityLimit);
    const socialSecurityTax = socialSecurityTaxable * 0.124;
    
    // Medicare tax applies to all net earnings
    const medicareTax = netEarnings * 0.029;
    
    const selfEmploymentTax = socialSecurityTax + medicareTax;
    const selfEmploymentTaxRate = (selfEmploymentTax / netEarnings) * 100;

    // Calculate AGI (net earnings minus 50% of self-employment tax)
    const adjustedGrossIncome = inputs.otherIncome + netEarnings - (selfEmploymentTax * 0.5);
    
    // Calculate taxable income
    const totalDeductions = inputs.deductions + (inputs.dependents * 1500); // Simplified dependent deduction
    const taxableIncome = Math.max(0, adjustedGrossIncome - totalDeductions);
    
    // Calculate federal income tax
    const federalIncomeTax = calculateFederalIncomeTax(taxableIncome, inputs.filingStatus);
    
    // Calculate state income tax
    const stateIncomeTax = taxableIncome * (inputs.stateTaxRate / 100);
    
    // Calculate totals
    const totalTax = selfEmploymentTax + federalIncomeTax + stateIncomeTax;
    const effectiveTaxRate = (totalTax / netEarnings) * 100;
    const netIncome = netEarnings - totalTax;
    const quarterlyEstimatedTax = totalTax / 4;

    setResults({
      netEarnings,
      selfEmploymentTax: Math.round(selfEmploymentTax),
      selfEmploymentTaxRate: Math.round(selfEmploymentTaxRate * 100) / 100,
      socialSecurityTax: Math.round(socialSecurityTax),
      medicareTax: Math.round(medicareTax),
      adjustedGrossIncome: Math.round(adjustedGrossIncome),
      taxableIncome: Math.round(taxableIncome),
      federalIncomeTax,
      stateIncomeTax: Math.round(stateIncomeTax),
      totalTax: Math.round(totalTax),
      effectiveTaxRate: Math.round(effectiveTaxRate * 100) / 100,
      netIncome: Math.round(netIncome),
      quarterlyEstimatedTax: Math.round(quarterlyEstimatedTax),
      taxBreakdown: {
        socialSecurity: Math.round(socialSecurityTax),
        medicare: Math.round(medicareTax),
        federalIncome: federalIncomeTax,
        stateIncome: Math.round(stateIncomeTax),
      },
    });
  };

  useEffect(() => {
    calculateSelfEmploymentTax();
  }, [inputs]);

  const copySummary = () => {
    const text = `Self-Employment Tax Calculator Summary

Net Earnings: $${inputs.netEarnings.toLocaleString()}
Filing Status: ${inputs.filingStatus.replace('-', ' ')}
Other Income: $${inputs.otherIncome.toLocaleString()}
Deductions: $${inputs.deductions.toLocaleString()}

Tax Breakdown:
- Self-Employment Tax: $${results.selfEmploymentTax.toLocaleString()} (${results.selfEmploymentTaxRate}%)
- Social Security Tax: $${results.socialSecurityTax.toLocaleString()}
- Medicare Tax: $${results.medicareTax.toLocaleString()}
- Federal Income Tax: $${results.federalIncomeTax.toLocaleString()}
- State Income Tax: $${results.stateIncomeTax.toLocaleString()}

Total Tax: $${results.totalTax.toLocaleString()}
Effective Tax Rate: ${results.effectiveTaxRate}%
Net Income: $${results.netIncome.toLocaleString()}
Quarterly Estimated Tax: $${results.quarterlyEstimatedTax.toLocaleString()}

Year: ${inputs.year}
State: ${inputs.state} (${inputs.stateTaxRate}%)`;
    
    navigator.clipboard.writeText(text);
    setCopied("summary");
    setTimeout(() => setCopied(null), 1000);
  };

  const pieChartData = {
    labels: ['Net Income', 'Self-Employment Tax', 'Federal Income Tax', 'State Income Tax'],
    datasets: [{
      data: [
        results.netIncome,
        results.selfEmploymentTax,
        results.federalIncomeTax,
        results.stateIncomeTax
      ],
      backgroundColor: [
        'rgba(75, 192, 192, 0.8)',
        'rgba(255, 99, 132, 0.8)',
        'rgba(54, 162, 235, 0.8)',
        'rgba(255, 205, 86, 0.8)'
      ],
      borderColor: [
        'rgba(75, 192, 192, 1)',
        'rgba(255, 99, 132, 1)',
        'rgba(54, 162, 235, 1)',
        'rgba(255, 205, 86, 1)'
      ],
      borderWidth: 2
    }]
  };

  const lineChartData = {
    labels: ['$0', '$25K', '$50K', '$75K', '$100K', '$125K', '$150K'],
    datasets: [
      {
        label: 'Effective Tax Rate (%)',
        data: [0, 15.3, 25.2, 28.1, 30.5, 32.1, 33.2], // Example rates
        borderColor: 'rgba(255, 99, 132, 1)',
        backgroundColor: 'rgba(255, 99, 132, 0.1)',
        fill: true,
        tension: 0.4
      },
      {
        label: 'Self-Employment Tax Rate (%)',
        data: [15.3, 15.3, 15.3, 15.3, 15.3, 15.3, 15.3],
        borderColor: 'rgba(54, 162, 235, 1)',
        backgroundColor: 'rgba(54, 162, 235, 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
  };

  const barChartData = {
    labels: ['Social Security', 'Medicare', 'Federal Income', 'State Income'],
    datasets: [
      {
        label: 'Tax Amount ($)',
        data: [
          results.taxBreakdown.socialSecurity,
          results.taxBreakdown.medicare,
          results.taxBreakdown.federalIncome,
          results.taxBreakdown.stateIncome
        ],
        backgroundColor: [
          'rgba(255, 99, 132, 0.8)',
          'rgba(54, 162, 235, 0.8)',
          'rgba(255, 205, 86, 0.8)',
          'rgba(75, 192, 192, 0.8)'
        ]
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: "bottom" as const },
      tooltip: {
        callbacks: {
          label: function (context: any) {
            return `${context.label}: $${context.parsed.toLocaleString()}`;
          },
        },
      },
    },
  };

  const tool = getToolById("self-employment-tax-calculator");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Self-Employment Tax Calculator
              </h2>
              <button
                onClick={copySummary}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {copied === "summary" ? "Copied!" : "Copy Summary"}
              </button>
            </div>
            <p className="text-sm text-base-content/70">
              Calculate self-employment taxes, income taxes, and estimated quarterly payments
            </p>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Net Earnings from Self-Employment ($)</span>
              </label>
              <input
                type="number"
                value={inputs.netEarnings}
                onChange={(e) => setInputs({ ...inputs, netEarnings: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                step="100"
              />
              <div className="mt-2 text-sm text-base-content/50">
                Your net profit after business expenses
              </div>
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Filing Status</span>
              </label>
              <select
                value={inputs.filingStatus}
                onChange={(e) => setInputs({ ...inputs, filingStatus: e.target.value as any })}
                className="select select-bordered w-full"
              >
                <option value="single">Single</option>
                <option value="married-filing-jointly">Married Filing Jointly</option>
                <option value="married-filing-separately">Married Filing Separately</option>
                <option value="head-of-household">Head of Household</option>
              </select>
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Other Income ($)</span>
              </label>
              <input
                type="number"
                value={inputs.otherIncome}
                onChange={(e) => setInputs({ ...inputs, otherIncome: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                step="100"
              />
              <div className="mt-2 text-sm text-base-content/50">
                W-2 income, interest, dividends, etc.
              </div>
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Deductions ($)</span>
              </label>
              <input
                type="number"
                value={inputs.deductions}
                onChange={(e) => setInputs({ ...inputs, deductions: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                step="100"
              />
              <div className="mt-2 text-sm text-base-content/50">
                Standard deduction or itemized deductions
              </div>
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Number of Dependents</span>
              </label>
              <input
                type="number"
                value={inputs.dependents}
                onChange={(e) => setInputs({ ...inputs, dependents: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                max="10"
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">State</span>
              </label>
              <select
                value={inputs.state}
                onChange={(e) => setInputs({ ...inputs, state: e.target.value })}
                className="select select-bordered w-full"
              >
                <option value="CA">California (9.3%)</option>
                <option value="NY">New York (6.85%)</option>
                <option value="TX">Texas (0%)</option>
                <option value="FL">Florida (0%)</option>
                <option value="WA">Washington (0%)</option>
                <option value="IL">Illinois (4.95%)</option>
                <option value="PA">Pennsylvania (3.07%)</option>
                <option value="OH">Ohio (3.99%)</option>
                <option value="GA">Georgia (5.75%)</option>
                <option value="NC">North Carolina (4.75%)</option>
              </select>
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">State Tax Rate (%)</span>
              </label>
              <input
                type="number"
                value={inputs.stateTaxRate}
                onChange={(e) => setInputs({ ...inputs, stateTaxRate: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                max="15"
                step="0.1"
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Tax Year</span>
              </label>
              <select
                value={inputs.year}
                onChange={(e) => setInputs({ ...inputs, year: Number(e.target.value) })}
                className="select select-bordered w-full"
              >
                <option value={2024}>2024</option>
                <option value={2023}>2023</option>
                <option value={2022}>2022</option>
              </select>
            </div>
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Tax Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Net Earnings:</span>
                  <span className="font-bold text-lg text-primary">${results.netEarnings.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Self-Employment Tax:</span>
                  <span className="font-semibold text-warning">${results.selfEmploymentTax.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Federal Income Tax:</span>
                  <span className="font-semibold">${results.federalIncomeTax.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">State Income Tax:</span>
                  <span className="font-semibold">${results.stateIncomeTax.toLocaleString()}</span>
                </div>
                <div className="divider"></div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Total Tax:</span>
                  <span className="font-bold text-lg text-error">${results.totalTax.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Effective Tax Rate:</span>
                  <span className="font-semibold text-error">{results.effectiveTaxRate}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Net Income:</span>
                  <span className="font-bold text-lg text-success">${results.netIncome.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Quarterly Estimated Tax:</span>
                  <span className="font-semibold">${results.quarterlyEstimatedTax.toLocaleString()}</span>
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
                    onClick={() => setActiveChart('pie')}
                    className={`btn btn-xs ${activeChart === 'pie' ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    Pie
                  </button>
                  <button
                    onClick={() => setActiveChart('line')}
                    className={`btn btn-xs ${activeChart === 'line' ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    Line
                  </button>
                  <button
                    onClick={() => setActiveChart('bar')}
                    className={`btn btn-xs ${activeChart === 'bar' ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    Bar
                  </button>
                </div>
              </div>
              <div className="h-64">
                {activeChart === 'pie' && <Doughnut data={pieChartData} options={chartOptions} />}
                {activeChart === 'line' && <Line data={lineChartData} options={chartOptions} />}
                {activeChart === 'bar' && <Bar data={barChartData} options={chartOptions} />}
              </div>
            </div>
          </div>
          
          {/* Tax Breakdown */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Tax Breakdown</h3>
              <div className="space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center p-3 bg-warning/10 rounded-lg">
                      <span className="text-base-content/70">Social Security Tax:</span>
                      <span className="font-semibold">${results.socialSecurityTax.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-info/10 rounded-lg">
                      <span className="text-base-content/70">Medicare Tax:</span>
                      <span className="font-semibold">${results.medicareTax.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center p-3 bg-primary/10 rounded-lg">
                      <span className="text-base-content/70">Self-Employment Tax Rate:</span>
                      <span className="font-semibold">{results.selfEmploymentTaxRate}%</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-secondary/10 rounded-lg">
                      <span className="text-base-content/70">Adjusted Gross Income:</span>
                      <span className="font-semibold">${results.adjustedGrossIncome.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Quarterly Payments */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Quarterly Estimated Tax Payments</h3>
              <div className="space-y-3">
                <div className="alert alert-info">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  <span>Estimated quarterly payment: <strong>${results.quarterlyEstimatedTax.toLocaleString()}</strong></span>
                </div>
                <div className="text-sm text-base-content/70">
                  <p><strong>Due Dates:</strong></p>
                  <ul className="list-disc list-inside space-y-1 mt-2">
                    <li>Q1: April 15, 2024</li>
                    <li>Q2: June 17, 2024</li>
                    <li>Q3: September 16, 2024</li>
                    <li>Q4: January 15, 2025</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About Self-Employment Taxes</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Self-employment tax consists of Social Security and Medicare taxes for individuals who work for themselves. Unlike employees who have these taxes withheld by their employers, self-employed individuals must pay both the employee and employer portions.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Self-Employment Tax Components:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Social Security Tax: 12.4% (up to $168,600 in 2024)</li>
                  <li>• Medicare Tax: 2.9% (no income limit)</li>
                  <li>• Total Rate: 15.3% of net earnings</li>
                  <li>• You can deduct 50% of SE tax from income</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Key Considerations:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Quarterly estimated tax payments required</li>
                  <li>• Higher effective tax rate than employees</li>
                  <li>• Additional state and local taxes may apply</li>
                  <li>• Business deductions can reduce tax burden</li>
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