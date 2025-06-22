"use client";

import { useState, useEffect } from 'react';
import ToolFAQ from './ToolFAQ';
import { getToolById } from '../tools-categories';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  Filler,
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  Filler
);

interface GratuityDetails {
  basicSalary: number;
  da: number; // Dearness Allowance
  tenure: number;
  tenureType: 'years' | 'months';
  organizationType: 'private' | 'public' | 'government';
  lastDrawnSalary: number;
  gratuityAmount: number;
  maxGratuityLimit: number;
  actualGratuity: number;
  taxExemptAmount: number;
  taxableAmount: number;
  effectiveTenure: number;
}

interface YearlyBreakdown {
  year: number;
  basicSalary: number;
  da: number;
  totalSalary: number;
  gratuityEarned: number;
  cumulativeGratuity: number;
}

export default function GratuityCalculator() {
  const [gratuityDetails, setGratuityDetails] = useState<GratuityDetails>({
    basicSalary: 50000,
    da: 10000,
    tenure: 15,
    tenureType: 'years',
    organizationType: 'private',
    lastDrawnSalary: 0,
    gratuityAmount: 0,
    maxGratuityLimit: 2000000, // 20 lakhs as per current law
    actualGratuity: 0,
    taxExemptAmount: 0,
    taxableAmount: 0,
    effectiveTenure: 0
  });

  const [yearlyBreakdown, setYearlyBreakdown] = useState<YearlyBreakdown[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'breakdown'>(null);
  const [activeChart, setActiveChart] = useState<'pie' | 'line' | 'bar'>('pie');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [showDownloadOptions, setShowDownloadOptions] = useState(false);

  // Calculate gratuity based on organization type
  const calculateGratuity = (basicSalary: number, da: number, tenure: number, organizationType: string): number => {
    const totalSalary = basicSalary + da;
    const effectiveTenure = tenure;
    
    let gratuityAmount = 0;
    
    if (organizationType === 'government') {
      // Government employees: 7 days salary for each completed year
      gratuityAmount = (totalSalary / 30) * 7 * effectiveTenure;
    } else {
      // Private/Public sector: 15 days salary for each completed year
      gratuityAmount = (totalSalary / 26) * 15 * effectiveTenure;
    }
    
    return Math.round(gratuityAmount);
  };

  // Calculate tax implications
  const calculateTaxImplications = (gratuityAmount: number, organizationType: string): { taxExempt: number; taxable: number } => {
    let taxExemptAmount = 0;
    let taxableAmount = 0;
    
    if (organizationType === 'government') {
      // Government employees: Fully tax exempt
      taxExemptAmount = gratuityAmount;
      taxableAmount = 0;
    } else {
      // Private/Public sector: Tax exempt up to 20 lakhs
      taxExemptAmount = Math.min(gratuityAmount, 2000000);
      taxableAmount = Math.max(0, gratuityAmount - 2000000);
    }
    
    return { taxExempt: taxExemptAmount, taxable: taxableAmount };
  };

  // Generate yearly breakdown
  const generateYearlyBreakdown = (basicSalary: number, da: number, tenure: number, organizationType: string): YearlyBreakdown[] => {
    const breakdown: YearlyBreakdown[] = [];
    let cumulativeGratuity = 0;
    
    // Assume salary growth of 5% per year
    let currentBasicSalary = basicSalary;
    let currentDA = da;
    
    for (let year = 1; year <= tenure; year++) {
      const totalSalary = currentBasicSalary + currentDA;
      const yearlyGratuity = calculateGratuity(currentBasicSalary, currentDA, 1, organizationType);
      cumulativeGratuity += yearlyGratuity;
      
      breakdown.push({
        year,
        basicSalary: Math.round(currentBasicSalary),
        da: Math.round(currentDA),
        totalSalary: Math.round(totalSalary),
        gratuityEarned: yearlyGratuity,
        cumulativeGratuity: Math.round(cumulativeGratuity)
      });
      
      // Increase salary by 5% each year
      currentBasicSalary *= 1.05;
      currentDA *= 1.05;
    }
    
    return breakdown;
  };

  // Process gratuity calculation
  const calculateGratuityDetails = () => {
    const effectiveTenure = gratuityDetails.tenureType === 'years' ? gratuityDetails.tenure : gratuityDetails.tenure / 12;
    const lastDrawnSalary = gratuityDetails.basicSalary + gratuityDetails.da;
    
    const gratuityAmount = calculateGratuity(
      gratuityDetails.basicSalary,
      gratuityDetails.da,
      effectiveTenure,
      gratuityDetails.organizationType
    );
    
    const maxGratuityLimit = gratuityDetails.organizationType === 'government' ? Infinity : 2000000;
    const actualGratuity = Math.min(gratuityAmount, maxGratuityLimit);
    
    const { taxExempt, taxable } = calculateTaxImplications(actualGratuity, gratuityDetails.organizationType);
    
    const breakdown = generateYearlyBreakdown(
      gratuityDetails.basicSalary,
      gratuityDetails.da,
      effectiveTenure,
      gratuityDetails.organizationType
    );
    
    setGratuityDetails(prev => ({
      ...prev,
      lastDrawnSalary,
      gratuityAmount,
      maxGratuityLimit,
      actualGratuity,
      taxExemptAmount: taxExempt,
      taxableAmount: taxable,
      effectiveTenure
    }));
    
    setYearlyBreakdown(breakdown);
  };

  // Auto-calculate when inputs change
  useEffect(() => {
    calculateGratuityDetails();
  }, [gratuityDetails.basicSalary, gratuityDetails.da, gratuityDetails.tenure, gratuityDetails.tenureType, gratuityDetails.organizationType]);

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'breakdown') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Download as CSV
  const downloadCSV = () => {
    const headers = 'Year,Basic Salary (₹),DA (₹),Total Salary (₹),Gratuity Earned (₹),Cumulative Gratuity (₹)\n';
    const csvContent = headers + yearlyBreakdown.map(row => 
      `${row.year},${row.basicSalary},${row.da},${row.totalSalary},${row.gratuityEarned},${row.cumulativeGratuity}`
    ).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gratuity-breakdown-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Download as Excel (XLSX)
  const downloadExcel = () => {
    const excelContent = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
        <head>
          <meta charset="UTF-8">
          <title>Gratuity Calculation Breakdown</title>
          <style>
            table { border-collapse: collapse; width: 100%; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background-color: #f2f2f2; font-weight: bold; }
            .summary { margin-bottom: 20px; }
          </style>
        </head>
        <body>
          <div class="summary">
            <h2>Gratuity Summary</h2>
            <table>
              <tr><td>Basic Salary:</td><td>₹${gratuityDetails.basicSalary.toLocaleString()}</td></tr>
              <tr><td>Dearness Allowance:</td><td>₹${gratuityDetails.da.toLocaleString()}</td></tr>
              <tr><td>Total Salary:</td><td>₹${gratuityDetails.lastDrawnSalary.toLocaleString()}</td></tr>
              <tr><td>Tenure:</td><td>${gratuityDetails.tenure} ${gratuityDetails.tenureType}</td></tr>
              <tr><td>Organization Type:</td><td>${gratuityDetails.organizationType.charAt(0).toUpperCase() + gratuityDetails.organizationType.slice(1)}</td></tr>
              <tr><td>Gratuity Amount:</td><td>₹${gratuityDetails.gratuityAmount.toLocaleString()}</td></tr>
              <tr><td>Actual Gratuity (Capped):</td><td>₹${gratuityDetails.actualGratuity.toLocaleString()}</td></tr>
              <tr><td>Tax Exempt Amount:</td><td>₹${gratuityDetails.taxExemptAmount.toLocaleString()}</td></tr>
              <tr><td>Taxable Amount:</td><td>₹${gratuityDetails.taxableAmount.toLocaleString()}</td></tr>
            </table>
          </div>
          <h2>Yearly Breakdown</h2>
          <table>
            <thead>
              <tr>
                <th>Year</th>
                <th>Basic Salary (₹)</th>
                <th>DA (₹)</th>
                <th>Total Salary (₹)</th>
                <th>Gratuity Earned (₹)</th>
                <th>Cumulative Gratuity (₹)</th>
              </tr>
            </thead>
            <tbody>
              ${yearlyBreakdown.map(row => `
                <tr>
                  <td>${row.year}</td>
                  <td>${row.basicSalary.toLocaleString()}</td>
                  <td>${row.da.toLocaleString()}</td>
                  <td>${row.totalSalary.toLocaleString()}</td>
                  <td>${row.gratuityEarned.toLocaleString()}</td>
                  <td>${row.cumulativeGratuity.toLocaleString()}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </body>
      </html>
    `;
    
    const blob = new Blob([excelContent], { type: 'application/vnd.ms-excel' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gratuity-breakdown-${new Date().toISOString().split('T')[0]}.xls`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Clear all
  const clearAll = () => {
    setGratuityDetails({
      basicSalary: 0,
      da: 0,
      tenure: 1,
      tenureType: 'years',
      organizationType: 'private',
      lastDrawnSalary: 0,
      gratuityAmount: 0,
      maxGratuityLimit: 2000000,
      actualGratuity: 0,
      taxExemptAmount: 0,
      taxableAmount: 0,
      effectiveTenure: 0
    });
  };

  // Chart data
  const pieChartData = {
    labels: ['Tax Exempt', 'Taxable'],
    datasets: [{
      data: [gratuityDetails.taxExemptAmount, gratuityDetails.taxableAmount],
      backgroundColor: [
        'rgba(34, 197, 94, 0.8)',
        'rgba(239, 68, 68, 0.8)'
      ],
      borderColor: [
        'rgba(34, 197, 94, 1)',
        'rgba(239, 68, 68, 1)'
      ],
      borderWidth: 2
    }]
  };

  const lineChartData = {
    labels: yearlyBreakdown.map(row => `Year ${row.year}`),
    datasets: [
      {
        label: 'Cumulative Gratuity',
        data: yearlyBreakdown.map(row => row.cumulativeGratuity),
        borderColor: 'rgba(59, 130, 246, 1)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.4
      },
      {
        label: 'Yearly Gratuity',
        data: yearlyBreakdown.map(row => row.gratuityEarned),
        borderColor: 'rgba(16, 185, 129, 1)',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        fill: false,
        tension: 0.4
      }
    ]
  };

  const barChartData = {
    labels: yearlyBreakdown.slice(-10).map(row => `Year ${row.year}`),
    datasets: [
      {
        label: 'Basic Salary',
        data: yearlyBreakdown.slice(-10).map(row => row.basicSalary),
        backgroundColor: 'rgba(59, 130, 246, 0.8)'
      },
      {
        label: 'Dearness Allowance',
        data: yearlyBreakdown.slice(-10).map(row => row.da),
        backgroundColor: 'rgba(16, 185, 129, 0.8)'
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
      },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            return `${context.label}: ₹${context.parsed.toLocaleString()}`;
          }
        }
      }
    }
  };

  return (
    <div className="space-y-3 mx-auto">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            {/* Header with title and buttons on same row */}
            <div className="flex justify-between items-start gap-4">
              <div className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
                <h2 className="card-title text-sm md:text-xl font-bold text-base-content">
                  Gratuity Calculator
                </h2>
              </div>
              <div className="flex flex-wrap gap-1 sm:gap-2 min-w-0 flex-shrink-0">
                <button
                  onClick={() => copyToClipboard(
                    `Basic Salary: ₹${gratuityDetails.basicSalary.toLocaleString()}\nDA: ₹${gratuityDetails.da.toLocaleString()}\nTenure: ${gratuityDetails.tenure} ${gratuityDetails.tenureType}\nGratuity Amount: ₹${gratuityDetails.actualGratuity.toLocaleString()}\nTax Exempt: ₹${gratuityDetails.taxExemptAmount.toLocaleString()}\nTaxable: ₹${gratuityDetails.taxableAmount.toLocaleString()}`,
                    'summary'
                  )}
                  disabled={gratuityDetails.actualGratuity === 0}
                  className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  <span className="hidden sm:inline">Copy Summary</span>
                </button>
                <button
                  onClick={clearAll}
                  className="btn btn-outline btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  <span className="hidden sm:inline">Clear</span>
                </button>
              </div>
            </div>
            
            {/* Description below title and buttons */}
            <p className="text-sm text-base-content/70">
              Calculate gratuity benefits based on tenure and last drawn salary
            </p>

            {/* Basic Salary */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Basic Salary (₹)</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={gratuityDetails.basicSalary}
                onChange={(e) => setGratuityDetails({ ...gratuityDetails, basicSalary: Number(e.target.value) })}
                placeholder="Enter basic salary"
                className="input input-bordered w-full"
                min="0"
                step="1000"
              />
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Your basic salary component
                </span>
              </div>
            </div>

            {/* Dearness Allowance */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Dearness Allowance (₹)</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={gratuityDetails.da}
                onChange={(e) => setGratuityDetails({ ...gratuityDetails, da: Number(e.target.value) })}
                placeholder="Enter dearness allowance"
                className="input input-bordered w-full"
                min="0"
                step="1000"
              />
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Dearness allowance component
                </span>
              </div>
            </div>

            {/* Tenure */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Service Tenure</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={gratuityDetails.tenure}
                  onChange={(e) => setGratuityDetails({ ...gratuityDetails, tenure: Number(e.target.value) })}
                  placeholder="Enter tenure"
                  className="input input-bordered flex-1"
                  min="1"
                  max={gratuityDetails.tenureType === 'years' ? '50' : '600'}
                />
                <select
                  value={gratuityDetails.tenureType}
                  onChange={(e) => setGratuityDetails({ ...gratuityDetails, tenureType: e.target.value as 'years' | 'months' })}
                  className="select select-bordered"
                >
                  <option value="years">Years</option>
                  <option value="months">Months</option>
                </select>
              </div>
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Total years/months of service
                </span>
              </div>
            </div>

            {/* Organization Type */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Organization Type</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <select
                value={gratuityDetails.organizationType}
                onChange={(e) => setGratuityDetails({ ...gratuityDetails, organizationType: e.target.value as 'private' | 'public' | 'government' })}
                className="select select-bordered w-full"
              >
                <option value="private">Private Sector</option>
                <option value="public">Public Sector</option>
                <option value="government">Government</option>
              </select>
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Type of organization you work for
                </span>
              </div>
            </div>

            {/* Advanced Options */}
            <div className="form-control">
              <button
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="btn btn-ghost btn-sm justify-start"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
                Advanced Options
              </button>
            </div>

            {showAdvanced && (
              <div className="space-y-4 p-4 bg-base-200/50 rounded-lg">
                <div className="text-sm text-base-content/70">
                  <h4 className="font-medium mb-2">Gratuity Calculation Rules:</h4>
                  <ul className="space-y-1 text-xs">
                    <li>• <strong>Government:</strong> 7 days salary × years of service</li>
                    <li>• <strong>Private/Public:</strong> 15 days salary × years of service</li>
                    <li>• <strong>Maximum Limit:</strong> ₹20 lakhs (Private/Public)</li>
                    <li>• <strong>Tax Exemption:</strong> Up to ₹20 lakhs</li>
                    <li>• <strong>Minimum Service:</strong> 5 years required</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Results Section - Right Side */}
        <div className="space-y-3">
          {/* Gratuity Summary */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Gratuity Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Total Salary:</span>
                  <span className="font-bold text-lg text-primary">₹{gratuityDetails.lastDrawnSalary.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Service Tenure:</span>
                  <span className="font-semibold">
                    {gratuityDetails.effectiveTenure.toFixed(1)} years
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Gratuity Amount:</span>
                  <span className="font-semibold text-success">₹{gratuityDetails.gratuityAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Actual Gratuity (Capped):</span>
                  <span className="font-semibold text-warning">₹{gratuityDetails.actualGratuity.toLocaleString()}</span>
                </div>
                <div className="divider"></div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Tax Exempt Amount:</span>
                  <span className="font-semibold text-success">₹{gratuityDetails.taxExemptAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Taxable Amount:</span>
                  <span className="font-semibold text-error">₹{gratuityDetails.taxableAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Organization Type:</span>
                  <span className="font-semibold capitalize">{gratuityDetails.organizationType}</span>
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
                    Tax
                  </button>
                  <button
                    onClick={() => setActiveChart('line')}
                    className={`btn btn-xs ${activeChart === 'line' ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    Growth
                  </button>
                  <button
                    onClick={() => setActiveChart('bar')}
                    className={`btn btn-xs ${activeChart === 'bar' ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    Salary
                  </button>
                </div>
              </div>
              
              <div className="h-64">
                {activeChart === 'pie' && (
                  <Doughnut data={pieChartData} options={chartOptions} />
                )}
                {activeChart === 'line' && (
                  <Line data={lineChartData} options={chartOptions} />
                )}
                {activeChart === 'bar' && (
                  <Bar data={barChartData} options={chartOptions} />
                )}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Quick Actions</h3>
              <div className="space-y-2">
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setShowDownloadOptions(!showDownloadOptions)}
                    disabled={yearlyBreakdown.length === 0}
                    className="btn btn-outline btn-sm"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Download Breakdown
                  </button>
                  <button
                    onClick={() => copyToClipboard(
                      yearlyBreakdown.map(row => 
                        `Year ${row.year}: Basic ₹${row.basicSalary.toLocaleString()}, DA ₹${row.da.toLocaleString()}, Total ₹${row.totalSalary.toLocaleString()}, Gratuity ₹${row.gratuityEarned.toLocaleString()}, Cumulative ₹${row.cumulativeGratuity.toLocaleString()}`
                      ).join('\n'),
                      'breakdown'
                    )}
                    disabled={yearlyBreakdown.length === 0}
                    className="btn btn-outline btn-sm"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    Copy Breakdown
                  </button>
                </div>
                
                {/* Download Options */}
                {showDownloadOptions && (
                  <div className="p-3 bg-base-200/50 rounded-lg space-y-2">
                    <p className="text-sm font-medium text-base-content/80">Choose format:</p>
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={downloadCSV}
                        className="btn btn-sm btn-ghost text-success hover:text-success-focus"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        CSV
                      </button>
                      <button
                        onClick={downloadExcel}
                        className="btn btn-sm btn-ghost text-info hover:text-info-focus"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        Excel
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Yearly Breakdown Table */}
      {yearlyBreakdown.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Yearly Breakdown</h3>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Year</th>
                    <th>Basic Salary (₹)</th>
                    <th>DA (₹)</th>
                    <th>Total Salary (₹)</th>
                    <th>Gratuity Earned (₹)</th>
                    <th>Cumulative Gratuity (₹)</th>
                  </tr>
                </thead>
                <tbody>
                  {yearlyBreakdown.slice(0, 10).map((row) => (
                    <tr key={row.year}>
                      <td className="font-mono">{row.year}</td>
                      <td className="font-mono">{row.basicSalary.toLocaleString()}</td>
                      <td className="font-mono">{row.da.toLocaleString()}</td>
                      <td className="font-mono">{row.totalSalary.toLocaleString()}</td>
                      <td className="font-mono">{row.gratuityEarned.toLocaleString()}</td>
                      <td className="font-mono">{row.cumulativeGratuity.toLocaleString()}</td>
                    </tr>
                  ))}
                  {yearlyBreakdown.length > 10 && (
                    <tr>
                      <td colSpan={6} className="text-center text-base-content/60">
                        ... and {yearlyBreakdown.length - 10} more years
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* About Gratuity Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">
            About Gratuity
          </h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Gratuity is a statutory benefit paid by employers to employees who have completed at least 5 years of service. 
              It's calculated based on the last drawn salary and years of service, with different rules for government and 
              private sector employees.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Calculation Rules:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Government: 7 days salary × years</li>
                  <li>• Private/Public: 15 days salary × years</li>
                  <li>• Maximum limit: ₹20 lakhs</li>
                  <li>• Minimum 5 years service required</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Tax Implications:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Government: Fully tax exempt</li>
                  <li>• Private/Public: Exempt up to ₹20L</li>
                  <li>• Amount above limit is taxable</li>
                  <li>• Taxed as 'Income from Salary'</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <ToolFAQ faqs={getToolById('gratuity-calculator-online')?.faqs || []} />
    </div>
  );
} 