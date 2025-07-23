"use client";

import { useState, useEffect } from 'react';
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
import AmountInWords from '@/components/AmountInWords';
import CurrencySelector from '@/components/CurrencySelector';
import { getCurrencySymbol } from '@/components/utils/currencyUtils';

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
    inflationRate: 0,
    realCAGR: 0,
  });

  const [breakdown, setBreakdown] = useState<YearlyBreakdown[]>([]);
  const [activeChart, setActiveChart] = useState<'growth' | 'comparison' | 'breakdown' | 'projection'>('growth');
  const [isCalculated, setIsCalculated] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState('INR');
  const [isChartLoading, setIsChartLoading] = useState(false);
  const [chartData, setChartData] = useState<{
    growth: Array<{ year: string; Value: number; Growth: number }>;
    comparison: Array<{ name: string; 'Total Growth %': number; 'CAGR %': number; 'Real CAGR %': number }>;
    breakdown: Array<{ name: string; value: number; fill: string }>;
    projection: Array<{ year: string; 'Projected Value': number; Growth: number }>;
  }>({
    growth: [],
    comparison: [],
    breakdown: [],
    projection: []
  });

  // Prepare chart data in background
  const prepareChartData = async (breakdown: YearlyBreakdown[], calculation: CAGRCalculation) => {
    return new Promise<{
      growth: Array<{ year: string; Value: number; Growth: number }>;
      comparison: Array<{ name: string; 'Total Growth %': number; 'CAGR %': number; 'Real CAGR %': number }>;
      breakdown: Array<{ name: string; value: number; fill: string }>;
      projection: Array<{ year: string; 'Projected Value': number; Growth: number }>;
    }>((resolve) => {
      // Use setTimeout to move to next tick and avoid blocking UI
      setTimeout(() => {
        // Growth chart data
        const growthChartData = breakdown.map(item => ({
          year: `Year ${item.year}`,
          'Value': item.value,
          'Growth': item.growth,
        }));

        // Comparison chart data
        const comparisonChartData = [
          {
            name: 'Growth Comparison',
            'Total Growth %': calculation.totalGrowthPercentage,
            'CAGR %': calculation.cagr,
            'Real CAGR %': calculation.realCAGR,
          }
        ];

        // Breakdown chart data
        const breakdownChartData = [
          { name: 'Initial Value', value: calculation.initialValue, fill: '#8884d8' },
          { name: 'Total Growth', value: calculation.totalGrowth, fill: '#82ca9d' },
        ];

        // Projection data for future years
        const projectionData = [];
        if (calculation.cagr > 0) {
          for (let year = 1; year <= 10; year++) {
            const projectedValue = calculation.finalValue * Math.pow(1 + calculation.cagr / 100, year);
            projectionData.push({
              year: `Year +${year}`,
              'Projected Value': Number(projectedValue.toFixed(2)),
              'Growth': Number((projectedValue - calculation.finalValue).toFixed(2)),
            });
          }
        }

        resolve({
          growth: growthChartData,
          comparison: comparisonChartData,
          breakdown: breakdownChartData,
          projection: projectionData
        });
      }, 0);
    });
  };

  // Calculate CAGR using the formula: CAGR = (Final Value / Initial Value)^(1/n) - 1
  const calculateCAGR = async () => {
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

      yearlyBreakdown.push({
        year: year,
        value: Number(yearValue.toFixed(2)),
        growth: Number(yearGrowth.toFixed(2)),
        growthPercentage: Number(yearGrowthPercentage.toFixed(2))
      });
    }

    const updatedCalculation = {
      ...calculation,
      cagr: Number(cagr.toFixed(2)),
      totalGrowth: Number(totalGrowth.toFixed(2)),
      totalGrowthPercentage: Number(totalGrowthPercentage.toFixed(2)),
      annualizedGrowth: Number(annualizedGrowth.toFixed(2)),
      realCAGR: Number(realCAGR.toFixed(2)),
    };

    setCalculation(updatedCalculation);
    setBreakdown(yearlyBreakdown);
    setIsCalculated(true);

    // Prepare chart data in background
    setIsChartLoading(true);
    try {
      const data = await prepareChartData(yearlyBreakdown, updatedCalculation);
      setChartData(data);
    } catch (error) {
      console.error('Error preparing chart data:', error);
    } finally {
      setIsChartLoading(false);
    }
  };

  // Auto-calculate when inputs change
  useEffect(() => {
    if (calculation.initialValue > 0 && calculation.finalValue > 0 && calculation.timePeriod > 0) {
      calculateCAGR();
    }
  }, [
    calculation.initialValue,
    calculation.finalValue,
    calculation.timePeriod,
    calculation.timeUnit,
    calculation.inflationRate
  ]);

  // Copy to clipboard
  const copyToClipboard = (content: string) => {
    navigator.clipboard.writeText(content);
  };

  // Clear all
  const clearAll = () => {
    setCalculation({
      initialValue: 0,
      finalValue: 0,
      timePeriod: 1,
      timeUnit: 'years',
      cagr: 0,
      totalGrowth: 0,
      totalGrowthPercentage: 0,
      annualizedGrowth: 0,
      inflationRate: 0,
      realCAGR: 0,
    });
    setBreakdown([]);
    setIsCalculated(false);
    setChartData({
      growth: [],
      comparison: [],
      breakdown: [],
      projection: []
    });
    setIsChartLoading(false);
  };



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

  // Custom tooltip for growth chart
  const GrowthTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ dataKey: string; value: number }>; label?: string }) => {
    if (active && payload && payload.length) {
      const value = payload.find((item) => item.dataKey === 'Value')?.value ?? 0;
      const growth = payload.find((item) => item.dataKey === 'Growth')?.value ?? 0;
      
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">Value: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span></p>
          <p className="text-sm">Growth: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{growth.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span></p>
        </div>
      );
    }
    return null;
  };

  // Custom tooltip for projection chart
  const ProjectionTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ dataKey: string; value: number }>; label?: string }) => {
    if (active && payload && payload.length) {
      const value = payload.find((item) => item.dataKey === 'Projected Value')?.value ?? 0;
      const growth = payload.find((item) => item.dataKey === 'Growth')?.value ?? 0;
      
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">Projected: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span></p>
          <p className="text-sm">Growth: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{growth.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span></p>
        </div>
      );
    }
    return null;
  };

  // Typed input change handler
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCalculation(prev => ({
      ...prev,
      [name]: name === 'initialValue' || name === 'finalValue' || name === 'timePeriod' || name === 'inflationRate' 
        ? Number(value) 
        : value
    }));
  };

  // Typed select change handler
  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setCalculation(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle chart switching with background processing
  const handleChartSwitch = async (chartType: 'growth' | 'comparison' | 'breakdown' | 'projection') => {
    if (activeChart === chartType) return;
    
    setIsChartLoading(true);
    setActiveChart(chartType);
    
    // Simulate processing time for chart data preparation
    setTimeout(() => {
      setIsChartLoading(false);
    }, 300);
  };

  return (
    <div className="space-y-3">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            {/* Initial and Final Values - Side by side on larger screens */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Initial Value */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Initial Value</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    name="initialValue"
                    value={calculation.initialValue}
                    onChange={handleInputChange}
                    className="input input-bordered w-full"
                    min="1"
                    step="1000"
                    placeholder="Initial investment value"
                  />
                  <AmountInWords amount={calculation.initialValue} currency={selectedCurrency} />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Starting value of your investment
                    </span>
                  </div>
                </div>
              </div>

              {/* Final Value */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Final Value</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    name="finalValue"
                    value={calculation.finalValue}
                    onChange={handleInputChange}
                    className="input input-bordered w-full"
                    min="1"
                    step="1000"
                    placeholder="Final investment value"
                  />
                  <AmountInWords amount={calculation.finalValue} currency={selectedCurrency} />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Ending value of your investment
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Currency Selector */}
            <CurrencySelector
              selectedCurrency={selectedCurrency}
              onCurrencyChange={setSelectedCurrency}
            />

            {/* Time Period */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Time Period</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  name="timePeriod"
                  value={calculation.timePeriod}
                  onChange={handleInputChange}
                  className="input input-bordered flex-1"
                  min="1"
                  step="1"
                  placeholder="Time period"
                />
                <select
                  name="timeUnit"
                  value={calculation.timeUnit}
                  onChange={handleSelectChange}
                  className="select select-bordered"
                >
                  <option value="years">Years</option>
                  <option value="months">Months</option>
                  <option value="days">Days</option>
                </select>
              </div>
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Investment duration period
                </span>
              </div>
            </div>



            {/* Inflation Rate */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Inflation Rate (% per annum)</span>
                <span className="label-text-alt text-base-content/60">Optional</span>
              </label>
              <input
                type="number"
                name="inflationRate"
                value={calculation.inflationRate}
                onChange={handleInputChange}
                className="input input-bordered w-full"
                min="0"
                max="15"
                step="0.5"
                placeholder="Inflation rate (default: 0)"
              />
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Used for real CAGR calculations (inflation-adjusted returns)
                </span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `CAGR Calculation Summary\nInitial Value: ${getCurrencySymbol(selectedCurrency)}${calculation.initialValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}\nFinal Value: ${getCurrencySymbol(selectedCurrency)}${calculation.finalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}\nTime Period: ${calculation.timePeriod} ${calculation.timeUnit}\nCAGR: ${calculation.cagr.toFixed(2)}%\nTotal Growth: ${calculation.totalGrowthPercentage.toFixed(2)}%\nPerformance: ${cagrAdvice.recommendation}`,
                  
                )}
                disabled={!isCalculated}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>Copy Summary</span>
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
        </div>

        {/* Results Section - Right Side */}
        <div className="space-y-3">
          {/* CAGR Analysis - Only show when calculated */}
          {isCalculated && (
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
                  <div className="text-lg font-semibold text-primary">
                    CAGR: {calculation.cagr.toFixed(2)}%
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Calculation Summary - Only show when calculated */}
          {isCalculated && (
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
                        <span className="font-mono">{getCurrencySymbol(selectedCurrency)}{calculation.initialValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Final Value:</span>
                        <span className="font-mono font-bold">{getCurrencySymbol(selectedCurrency)}{calculation.finalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Total Growth:</span>
                        <span className="font-mono text-success">{getCurrencySymbol(selectedCurrency)}{calculation.totalGrowth.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Growth %:</span>
                        <span className="font-mono">{calculation.totalGrowthPercentage.toFixed(2)}%</span>
                      </div>
                    </div>
                  </div>

                  {/* CAGR Metrics */}
                  <div className="space-y-3">
                    <h4 className="font-semibold text-success">CAGR Metrics</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>CAGR:</span>
                        <span className="font-mono font-bold">{calculation.cagr.toFixed(2)}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Annualized Growth:</span>
                        <span className="font-mono">{getCurrencySymbol(selectedCurrency)}{calculation.annualizedGrowth.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Real CAGR:</span>
                        <span className="font-mono">{calculation.realCAGR.toFixed(2)}%</span>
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
          )}

          {/* Charts Section - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="card-title text-base">Visual Analysis</h3>
                  <div className="flex gap-1">
                    <button
                      onClick={() => handleChartSwitch('growth')}
                      className={`btn btn-xs ${activeChart === 'growth' ? 'btn-primary' : 'btn-ghost'}`}
                      disabled={isChartLoading}
                    >
                      Growth
                    </button>
                    <button
                      onClick={() => handleChartSwitch('comparison')}
                      className={`btn btn-xs ${activeChart === 'comparison' ? 'btn-primary' : 'btn-ghost'}`}
                      disabled={isChartLoading}
                    >
                      Comparison
                    </button>
                    <button
                      onClick={() => handleChartSwitch('breakdown')}
                      className={`btn btn-xs ${activeChart === 'breakdown' ? 'btn-primary' : 'btn-ghost'}`}
                      disabled={isChartLoading}
                    >
                      Breakdown
                    </button>
                    <button
                      onClick={() => handleChartSwitch('projection')}
                      className={`btn btn-xs ${activeChart === 'projection' ? 'btn-primary' : 'btn-ghost'}`}
                      disabled={isChartLoading}
                    >
                      Projection
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {isChartLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <div className="text-center">
                        <div className="loading loading-spinner loading-lg text-primary mb-2"></div>
                        <p className="text-sm text-base-content/60">Preparing chart...</p>
                      </div>
                    </div>
                  ) : (
                    <>
                      {activeChart === 'growth' && chartData.growth.length > 0 && (
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={chartData.growth}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="year" />
                            <YAxis 
                              tickFormatter={(value) => `${getCurrencySymbol(selectedCurrency)}${(value / 1000).toFixed(0)}k`}
                            />
                            <Tooltip content={<GrowthTooltip />} />
                            <Legend />
                            <Line type="monotone" dataKey="Value" stroke="#8884d8" activeDot={{ r: 8 }} />
                            <Line type="monotone" dataKey="Growth" stroke="#82ca9d" activeDot={{ r: 8 }} />
                          </LineChart>
                        </ResponsiveContainer>
                      )}
                      
                      {activeChart === 'comparison' && chartData.comparison.length > 0 && (
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={chartData.comparison}>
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
                      
                      {activeChart === 'breakdown' && chartData.breakdown.length > 0 && (
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={chartData.breakdown}
                              cx="50%"
                              cy="50%"
                              labelLine={false}
                              outerRadius={80}
                              fill="#8884d8"
                              dataKey="value"
                              label={({ name, value }: { name: string; value: number }) => `${name}: ${getCurrencySymbol(selectedCurrency)}${(value / 1000).toFixed(0)}k`}
                            >
                              {chartData.breakdown.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.fill} />
                              ))}
                            </Pie>
                            <Tooltip formatter={(value) => `${getCurrencySymbol(selectedCurrency)}${Number(value).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`} />
                          </PieChart>
                        </ResponsiveContainer>
                      )}
                      
                      {activeChart === 'projection' && chartData.projection.length > 0 && (
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={chartData.projection}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="year" />
                            <YAxis 
                              tickFormatter={(value) => `${getCurrencySymbol(selectedCurrency)}${(value / 100000).toFixed(1)}L`}
                            />
                            <Tooltip content={<ProjectionTooltip />} />
                            <Legend />
                            <Line type="monotone" dataKey="Projected Value" stroke="#8884d8" activeDot={{ r: 8 }} />
                            <Line type="monotone" dataKey="Growth" stroke="#82ca9d" activeDot={{ r: 8 }} />
                          </LineChart>
                        </ResponsiveContainer>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Quick Actions - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Quick Actions</h3>
                <div className="space-y-2">
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => copyToClipboard(
                        breakdown.map(item => 
                          `Year ${item.year}: Value ${getCurrencySymbol(selectedCurrency)}${item.value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}, Growth ${getCurrencySymbol(selectedCurrency)}${item.growth.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}, Growth ${item.growthPercentage.toFixed(2)}%`
                        ).join('\n')
                      )}
                      disabled={breakdown.length === 0}
                      className="btn btn-outline btn-sm"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      Copy Breakdown
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Year Breakdown Table - Only show when calculated */}
      {isCalculated && breakdown.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Year-wise Breakdown</h3>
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
                                        <td className="font-mono">{getCurrencySymbol(selectedCurrency)}{item.value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                  <td className="font-mono text-success">{getCurrencySymbol(selectedCurrency)}{item.growth.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                  <td className={`font-mono font-bold ${item.growthPercentage > 0 ? 'text-success' : 'text-error'}`}>
                    {item.growthPercentage.toFixed(2)}%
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
                <h4 className="font-medium mb-2">Key Benefits:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Smooths out volatility</li>
                  <li>• Easy to compare investments</li>
                  <li>• Accounts for compound growth</li>
                  <li>• Standardized performance metric</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Use Cases:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Investment portfolio analysis</li>
                  <li>• Business growth measurement</li>
                  <li>• Fund performance comparison</li>
                  <li>• Long-term financial planning</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

                {/* CAGR Formula */}
                <div className="card bg-base-200/30 border border-base-300/50">
              <div className="card-body p-4">
                <h3 className="card-title text-sm font-medium text-base-content/80 mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                  Calculation Formulas
                </h3>
                <div className="text-sm text-base-content/70 space-y-3">
                  {/* CAGR Formula */}
                  <div>
                    <div className="font-semibold text-xs text-base-content/80 mb-1">Compound Annual Growth Rate:</div>
                    <div className="font-mono bg-base-100 p-3 rounded border text-center">
                      <div className="text-base font-semibold mb-1">CAGR = (Final Value / Initial Value)^(1/n) - 1</div>
                      <div className="text-xs text-base-content/60 mt-1">Where n = number of years</div>
                    </div>
                  </div>
                  
                  {/* Total Growth Formula */}
                  <div>
                    <div className="font-semibold text-xs text-base-content/80 mb-1">Total Growth:</div>
                    <div className="font-mono bg-base-100 p-2 rounded border text-center">
                      <div className="text-sm font-semibold">Total Growth = Final Value - Initial Value</div>
                    </div>
                  </div>
                  
                  {/* Real CAGR Formula */}
                  <div>
                    <div className="font-semibold text-xs text-base-content/80 mb-1">Real CAGR (inflation-adjusted):</div>
                    <div className="font-mono bg-base-100 p-2 rounded border text-center">
                      <div className="text-sm font-semibold">Real CAGR = CAGR - Inflation Rate</div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    <div><strong>CAGR</strong> = Compound Annual Growth Rate</div>
                    <div><strong>n</strong> = Number of years</div>
                    <div><strong>Real CAGR</strong> = Inflation-adjusted returns</div>
                    <div><strong>Growth %</strong> = Total percentage growth</div>
                  </div>
                  <div className="text-xs text-base-content/60 mt-2 p-2 bg-base-100 rounded border">
                    <strong>Note:</strong> CAGR smooths out volatility and provides a standardized way to compare investment performance over different time periods.
                  </div>
                </div>
              </div>
            </div>
    </div>
  );
} 
