"use client";

import { useState } from 'react';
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
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import AmountInWords from '@/app/components/AmountInWords';
import CurrencySelector from '@/app/components/CurrencySelector';
import { getCurrencySymbol } from '@/app/components/utils/currencyUtils';

interface PropertyDetails {
  propertyValue: number;
  propertyType: 'residential' | 'commercial' | 'industrial' | 'agricultural';
  propertySize: number;
  propertySizeUnit: 'sqft' | 'sqm' | 'acres';
  location: string;
  assessmentYear: number;
  taxRate: number;
  taxRateType: 'percentage' | 'perSqft' | 'perSqm';
  exemptions: number;
  exemptionsType: 'percentage' | 'fixed';
  penalties: number;
  penaltiesType: 'percentage' | 'fixed';
  totalTax: number;
  effectiveRate: number;
}

interface TaxBreakdown {
  category: string;
  amount: number;
  percentage: number;
}

interface YearlyComparison {
  year: number;
  propertyValue: number;
  taxAmount: number;
  effectiveRate: number;
}

export default function PropertyTaxCalculator() {
  const [propertyDetails, setPropertyDetails] = useState<PropertyDetails>({
    propertyValue: 5000000, // 50 lakh
    propertyType: 'residential',
    propertySize: 1500,
    propertySizeUnit: 'sqft',
    location: 'Metropolitan City',
    assessmentYear: new Date().getFullYear(),
    taxRate: 1.2,
    taxRateType: 'percentage',
    exemptions: 0,
    exemptionsType: 'percentage',
    penalties: 0,
    penaltiesType: 'percentage',
    totalTax: 0,
    effectiveRate: 0
  });

  const [taxBreakdown, setTaxBreakdown] = useState<TaxBreakdown[]>([]);
  const [yearlyComparison, setYearlyComparison] = useState<YearlyComparison[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'breakdown'>(null);
  const [activeChart, setActiveChart] = useState<'breakdown' | 'yearly' | 'comparison' | 'trend'>('breakdown');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState('INR');
  const [comparisonYears, setComparisonYears] = useState(5);

  // Calculate property tax based on different rate types
  const calculatePropertyTax = (details: PropertyDetails): number => {
    let baseTax = 0;
    
    switch (details.taxRateType) {
      case 'percentage':
        baseTax = (details.propertyValue * details.taxRate) / 100;
        break;
      case 'perSqft':
        baseTax = details.propertySize * details.taxRate;
        break;
      case 'perSqm':
        const sizeInSqm = details.propertySizeUnit === 'sqft' ? details.propertySize * 0.0929 : details.propertySize;
        baseTax = sizeInSqm * details.taxRate;
        break;
    }
    
    return baseTax;
  };

  // Calculate exemptions
  const calculateExemptions = (baseTax: number, details: PropertyDetails): number => {
    if (details.exemptionsType === 'percentage') {
      return (baseTax * details.exemptions) / 100;
    }
    return details.exemptions;
  };

  // Calculate penalties
  const calculatePenalties = (baseTax: number, details: PropertyDetails): number => {
    if (details.penaltiesType === 'percentage') {
      return (baseTax * details.penalties) / 100;
    }
    return details.penalties;
  };

  // Calculate effective tax rate
  const calculateEffectiveRate = (totalTax: number, propertyValue: number): number => {
    return (totalTax / propertyValue) * 100;
  };

  // Process tax calculation
  const calculateTax = () => {
    const baseTax = calculatePropertyTax(propertyDetails);
    const exemptions = calculateExemptions(baseTax, propertyDetails);
    const penalties = calculatePenalties(baseTax, propertyDetails);
    const netTax = baseTax - exemptions + penalties;
    const effectiveRate = calculateEffectiveRate(netTax, propertyDetails.propertyValue);

    // Prepare tax breakdown
    const breakdown: TaxBreakdown[] = [
      { category: 'Base Tax', amount: baseTax, percentage: (baseTax / propertyDetails.propertyValue) * 100 },
      { category: 'Exemptions', amount: -exemptions, percentage: -(exemptions / propertyDetails.propertyValue) * 100 },
      { category: 'Penalties', amount: penalties, percentage: (penalties / propertyDetails.propertyValue) * 100 },
      { category: 'Net Tax', amount: netTax, percentage: effectiveRate }
    ];

    // Prepare yearly comparison
    const yearly: YearlyComparison[] = [];
    const currentYear = new Date().getFullYear();
    for (let i = 0; i < comparisonYears; i++) {
      const year = currentYear - i;
      const valueGrowth = Math.pow(1.05, i); // Assume 5% annual appreciation
      const taxGrowth = Math.pow(1.03, i); // Assume 3% annual tax rate increase
      
      const yearValue = propertyDetails.propertyValue * valueGrowth;
      const yearTax = netTax * taxGrowth;
      const yearEffectiveRate = calculateEffectiveRate(yearTax, yearValue);
      
      yearly.unshift({
        year,
        propertyValue: Math.round(yearValue),
        taxAmount: Math.round(yearTax),
        effectiveRate: Math.round(yearEffectiveRate * 100) / 100
      });
    }

    setPropertyDetails(prev => ({
      ...prev,
      totalTax: netTax,
      effectiveRate
    }));
    
    setTaxBreakdown(breakdown);
    setYearlyComparison(yearly);
    setIsCalculated(true);
  };

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'breakdown') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Clear all
  const clearAll = () => {
    setPropertyDetails({
      propertyValue: 0,
      propertyType: 'residential',
      propertySize: 0,
      propertySizeUnit: 'sqft',
      location: '',
      assessmentYear: new Date().getFullYear(),
      taxRate: 0,
      taxRateType: 'percentage',
      exemptions: 0,
      exemptionsType: 'percentage',
      penalties: 0,
      penaltiesType: 'percentage',
      totalTax: 0,
      effectiveRate: 0
    });
    setTaxBreakdown([]);
    setYearlyComparison([]);
    setIsCalculated(false);
  };

  // Prepare data for charts
  const breakdownData = taxBreakdown.filter(item => item.amount !== 0).map(item => ({
    name: item.category,
    value: Math.abs(item.amount),
    color: item.category === 'Exemptions' ? '#10B981' : 
           item.category === 'Penalties' ? '#EF4444' : 
           item.category === 'Net Tax' ? '#3B82F6' : '#F59E0B'
  }));



  // Custom tooltip for breakdown chart
  const BreakdownTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number, name: string }>; label?: string }) => {
    if (active && payload && payload.length) {
      const item = payload[0];
      const originalItem = taxBreakdown.find(t => t.category === label);
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">
            Amount: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{Math.abs(item.value).toLocaleString()}</span>
          </p>
          {originalItem && (
            <p className="text-sm">
              Percentage: <span className="font-medium">{Math.abs(originalItem.percentage).toFixed(2)}%</span>
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  // Custom tooltip for yearly comparison
  const YearlyTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Year {label}</p>
          <p className="text-sm">
            Property Value: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{payload[0].value.toLocaleString()}</span>
          </p>
          <p className="text-sm">
            Tax Amount: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{payload[1].value.toLocaleString()}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  // Get property type color
  const getPropertyTypeColor = (type: string) => {
    switch (type) {
      case 'residential': return 'text-blue-600';
      case 'commercial': return 'text-green-600';
      case 'industrial': return 'text-orange-600';
      case 'agricultural': return 'text-purple-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="space-y-3">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            {/* Property Value and Type */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="w-full lg:w-2/3">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Property Value</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={propertyDetails.propertyValue}
                    onChange={(e) => setPropertyDetails({ ...propertyDetails, propertyValue: Number(e.target.value) })}
                    placeholder="Enter property value"
                    className="input input-bordered w-full"
                    min="0"
                    step="10000"
                  />
                  <AmountInWords amount={propertyDetails.propertyValue} currency={selectedCurrency} />
                  <div className="mt-2 text-sm text-base-content/50">
                    Current market value or assessed value of the property
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/3">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Property Type</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <select
                    value={propertyDetails.propertyType}
                    onChange={(e) => setPropertyDetails({ ...propertyDetails, propertyType: e.target.value as PropertyType })}
                    className="select select-bordered w-full"
                  >
                    <option value="residential">Residential</option>
                    <option value="commercial">Commercial</option>
                    <option value="industrial">Industrial</option>
                    <option value="agricultural">Agricultural</option>
                  </select>
                  <div className="mt-2 text-sm text-base-content/50">
                    Type of property affects tax rates
                  </div>
                </div>
              </div>
            </div>

            {/* Currency Selector */}
            <CurrencySelector
              selectedCurrency={selectedCurrency}
              onCurrencyChange={setSelectedCurrency}
            />

            {/* Property Size */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Property Size</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={propertyDetails.propertySize}
                  onChange={(e) => setPropertyDetails({ ...propertyDetails, propertySize: Number(e.target.value) })}
                  placeholder="Enter property size"
                  className="input input-bordered flex-1"
                  min="0"
                  step="0.01"
                />
                <select
                  value={propertyDetails.propertySizeUnit}
                  onChange={(e) => setPropertyDetails({ ...propertyDetails, propertySizeUnit: e.target.value as 'sqft' | 'sqm' | 'acres' })}
                  className="select select-bordered"
                >
                  <option value="sqft">Sq Ft</option>
                  <option value="sqm">Sq M</option>
                  <option value="acres">Acres</option>
                </select>
              </div>
              <div className="mt-2 text-sm text-base-content/50">
                Required for area-based tax calculations
              </div>
            </div>

            {/* Location and Assessment Year */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Location</span>
                  </label>
                  <input
                    type="text"
                    value={propertyDetails.location}
                    onChange={(e) => setPropertyDetails({ ...propertyDetails, location: e.target.value })}
                    placeholder="Enter city/location"
                    className="input input-bordered w-full"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    City or municipality for tax rate reference
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Assessment Year</span>
                  </label>
                  <input
                    type="number"
                    value={propertyDetails.assessmentYear}
                    onChange={(e) => setPropertyDetails({ ...propertyDetails, assessmentYear: Number(e.target.value) })}
                    placeholder="Enter assessment year"
                    className="input input-bordered w-full"
                    min="2000"
                    max="2030"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    Year for which tax is being calculated
                  </div>
                </div>
              </div>
            </div>

            {/* Tax Rate */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Tax Rate</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={propertyDetails.taxRate}
                  onChange={(e) => setPropertyDetails({ ...propertyDetails, taxRate: Number(e.target.value) })}
                  placeholder="Enter tax rate"
                  className="input input-bordered flex-1"
                  min="0"
                  step="0.01"
                />
                <select
                  value={propertyDetails.taxRateType}
                  onChange={(e) => setPropertyDetails({ ...propertyDetails, taxRateType: e.target.value as 'percentage' | 'perSqft' | 'perSqm' })}
                  className="select select-bordered"
                >
                  <option value="percentage">% of Value</option>
                  <option value="perSqft">Per Sq Ft</option>
                  <option value="perSqm">Per Sq M</option>
                </select>
              </div>
              <div className="mt-2 text-sm text-base-content/50">
                Annual property tax rate as per local regulations
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Property Value: ${getCurrencySymbol(selectedCurrency)}${propertyDetails.propertyValue.toLocaleString()}\nProperty Type: ${propertyDetails.propertyType}\nTotal Tax: ${getCurrencySymbol(selectedCurrency)}${propertyDetails.totalTax.toLocaleString()}\nEffective Rate: ${propertyDetails.effectiveRate.toFixed(2)}%`,
                  'summary'
                )}
                disabled={propertyDetails.totalTax === 0}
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
                {/* Exemptions */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Exemptions</span>
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={propertyDetails.exemptions}
                      onChange={(e) => setPropertyDetails({ ...propertyDetails, exemptions: Number(e.target.value) })}
                      placeholder="Enter exemptions"
                      className="input input-bordered flex-1"
                      min="0"
                      step="0.01"
                    />
                    <select
                      value={propertyDetails.exemptionsType}
                      onChange={(e) => setPropertyDetails({ ...propertyDetails, exemptionsType: e.target.value as 'percentage' | 'fixed' })}
                      className="select select-bordered"
                    >
                      <option value="percentage">%</option>
                      <option value="fixed">{getCurrencySymbol(selectedCurrency)}</option>
                    </select>
                  </div>
                  <div className="mt-2 text-sm text-base-content/50">
                    Tax exemptions or rebates applicable
                  </div>
                </div>

                {/* Penalties */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Penalties</span>
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={propertyDetails.penalties}
                      onChange={(e) => setPropertyDetails({ ...propertyDetails, penalties: Number(e.target.value) })}
                      placeholder="Enter penalties"
                      className="input input-bordered flex-1"
                      min="0"
                      step="0.01"
                    />
                    <select
                      value={propertyDetails.penaltiesType}
                      onChange={(e) => setPropertyDetails({ ...propertyDetails, penaltiesType: e.target.value as 'percentage' | 'fixed' })}
                      className="select select-bordered"
                    >
                      <option value="percentage">%</option>
                      <option value="fixed">{getCurrencySymbol(selectedCurrency)}</option>
                    </select>
                  </div>
                  <div className="mt-2 text-sm text-base-content/50">
                    Late payment penalties or additional charges
                  </div>
                </div>

                {/* Comparison Years */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Comparison Years</span>
                  </label>
                  <input
                    type="number"
                    value={comparisonYears}
                    onChange={(e) => setComparisonYears(Number(e.target.value))}
                    placeholder="Number of years to compare"
                    className="input input-bordered w-full"
                    min="1"
                    max="10"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    Number of years for historical comparison
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Results Section - Right Side */}
        <div className="space-y-3">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button
                onClick={calculateTax}
                className="btn btn-primary w-full btn-lg"
                disabled={propertyDetails.propertyValue <= 0 || propertyDetails.taxRate <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Property Tax
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter property details and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Tax Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Tax Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Property Tax:</span>
                    <span className="font-bold text-lg text-primary">{getCurrencySymbol(selectedCurrency)}{propertyDetails.totalTax.toLocaleString()}</span>
                  </div>
                  <AmountInWords amount={propertyDetails.totalTax} currency={selectedCurrency} />
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Effective Tax Rate:</span>
                    <span className="font-semibold text-warning">{propertyDetails.effectiveRate.toFixed(2)}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Property Type:</span>
                    <span className={`font-semibold ${getPropertyTypeColor(propertyDetails.propertyType)}`}>
                      {propertyDetails.propertyType.charAt(0).toUpperCase() + propertyDetails.propertyType.slice(1)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Assessment Year:</span>
                    <span className="font-semibold">{propertyDetails.assessmentYear}</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Monthly Tax (Est.):</span>
                    <span className="font-semibold">{getCurrencySymbol(selectedCurrency)}{(propertyDetails.totalTax / 12).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Quarterly Tax (Est.):</span>
                    <span className="font-semibold">{getCurrencySymbol(selectedCurrency)}{(propertyDetails.totalTax / 4).toLocaleString()}</span>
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
                      onClick={() => setActiveChart('breakdown')}
                      className={`btn btn-xs ${activeChart === 'breakdown' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Breakdown
                    </button>
                    <button
                      onClick={() => setActiveChart('yearly')}
                      className={`btn btn-xs ${activeChart === 'yearly' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Yearly
                    </button>
                    <button
                      onClick={() => setActiveChart('comparison')}
                      className={`btn btn-xs ${activeChart === 'comparison' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Comparison
                    </button>
                    <button
                      onClick={() => setActiveChart('trend')}
                      className={`btn btn-xs ${activeChart === 'trend' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Trend
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {activeChart === 'breakdown' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={breakdownData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                        >
                          {breakdownData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip content={<BreakdownTooltip />} />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'yearly' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={yearlyComparison}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="year" />
                        <YAxis 
                          tickFormatter={(value) => `${getCurrencySymbol(selectedCurrency)}${(value / 1000).toFixed(0)}k`}
                        />
                        <Tooltip content={<YearlyTooltip />} />
                        <Legend />
                        <Bar dataKey="propertyValue" fill="#8884d8" name="Property Value" />
                        <Bar dataKey="taxAmount" fill="#82ca9d" name="Tax Amount" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'comparison' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={yearlyComparison}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="year" />
                        <YAxis 
                          tickFormatter={(value) => `${getCurrencySymbol(selectedCurrency)}${(value / 100000).toFixed(1)}L`}
                        />
                        <Tooltip content={<YearlyTooltip />} />
                        <Line type="monotone" dataKey="propertyValue" stroke="#8884d8" strokeWidth={2} name="Property Value" />
                        <Line type="monotone" dataKey="taxAmount" stroke="#82ca9d" strokeWidth={2} name="Tax Amount" />
                        <Legend />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'trend' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={yearlyComparison}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="year" />
                        <YAxis 
                          tickFormatter={(value) => `${value.toFixed(2)}%`}
                        />
                        <Tooltip 
                          formatter={(value) => [`${Number(value).toFixed(2)}%`, 'Effective Rate']}
                        />
                        <Area type="monotone" dataKey="effectiveRate" stroke="#8884d8" fill="#8884d8" name="Effective Rate" />
                        <Legend />
                      </AreaChart>
                    </ResponsiveContainer>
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
                        taxBreakdown.map(item => 
                          `${item.category}: ${getCurrencySymbol(selectedCurrency)}${item.amount.toLocaleString()} (${item.percentage.toFixed(2)}%)`
                        ).join('\n'),
                        'breakdown'
                      )}
                      disabled={taxBreakdown.length === 0}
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

      {/* Tax Breakdown Table */}
      {isCalculated && taxBreakdown.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Tax Breakdown</h3>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Amount ({getCurrencySymbol(selectedCurrency)})</th>
                    <th>Percentage</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  {taxBreakdown.map((item, index) => (
                    <tr key={index}>
                      <td className="font-medium">{item.category}</td>
                      <td className={`font-mono ${item.amount < 0 ? 'text-success' : 'text-base-content'}`}>
                        {item.amount < 0 ? '-' : ''}{getCurrencySymbol(selectedCurrency)}{Math.abs(item.amount).toLocaleString()}
                      </td>
                      <td className="font-mono">{Math.abs(item.percentage).toFixed(2)}%</td>
                      <td className="text-sm text-base-content/70">
                        {item.category === 'Base Tax' && 'Initial tax calculated on property value'}
                        {item.category === 'Exemptions' && 'Tax deductions or rebates applied'}
                        {item.category === 'Penalties' && 'Additional charges for late payment or violations'}
                        {item.category === 'Net Tax' && 'Final tax amount after all adjustments'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Yearly Comparison Table */}
      {isCalculated && yearlyComparison.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Yearly Comparison</h3>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Year</th>
                    <th>Property Value ({getCurrencySymbol(selectedCurrency)})</th>
                    <th>Tax Amount ({getCurrencySymbol(selectedCurrency)})</th>
                    <th>Effective Rate (%)</th>
                    <th>Monthly Tax ({getCurrencySymbol(selectedCurrency)})</th>
                  </tr>
                </thead>
                <tbody>
                  {yearlyComparison.map((item, index) => (
                    <tr key={index}>
                      <td className="font-mono">{item.year}</td>
                      <td className="font-mono">{item.propertyValue.toLocaleString()}</td>
                      <td className="font-mono">{item.taxAmount.toLocaleString()}</td>
                      <td className="font-mono">{item.effectiveRate.toFixed(2)}%</td>
                      <td className="font-mono">{(item.taxAmount / 12).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
