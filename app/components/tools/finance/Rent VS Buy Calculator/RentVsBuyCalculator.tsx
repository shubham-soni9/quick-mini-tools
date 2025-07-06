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
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import AmountInWords from '@/app/components/AmountInWords';
import CurrencySelector from '@/app/components/CurrencySelector';
import { getCurrencySymbol } from '@/app/components/utils/currencyUtils';

interface RentVsBuyInputs {
  // Property Details
  propertyPrice: number;
  downPayment: number;
  loanAmount: number;
  interestRate: number;
  loanTerm: number;
  
  // Monthly Costs
  monthlyRent: number;
  rentIncreaseRate: number;
  propertyTax: number;
  insurance: number;
  maintenance: number;
  utilities: number;
  
  // Additional Costs
  closingCosts: number;
  movingCosts: number;
  opportunityCost: number;
  
  // Investment Assumptions
  homeAppreciationRate: number;
  investmentReturnRate: number;
  inflationRate: number;
}

interface CalculationResults {
  // Monthly Costs
  monthlyMortgage: number;
  monthlyPropertyCosts: number;
  totalMonthlyBuying: number;
  monthlyRentCost: number;
  
  // Annual Costs
  annualBuyingCost: number;
  annualRentingCost: number;
  
  // Long-term Analysis
  totalBuyingCost: number;
  totalRentingCost: number;
  homeValue: number;
  equity: number;
  netBuyingCost: number;
  netRentingCost: number;
  
  // Break-even Analysis
  breakEvenYears: number;
  breakEvenMonths: number;
  
  // Investment Comparison
  downPaymentInvestment: number;
  monthlySavingsInvestment: number;
  totalInvestmentValue: number;
  
  // Recommendations
  recommendation: 'buy' | 'rent' | 'neutral';
  reasoning: string;
}

interface YearlyBreakdown {
  year: number;
  buyingCost: number;
  rentingCost: number;
  homeValue: number;
  equity: number;
  investmentValue: number;
  netBuyingCost: number;
  netRentingCost: number;
}

export default function RentVsBuyCalculator() {
  const [inputs, setInputs] = useState<RentVsBuyInputs>({
    propertyPrice: 50000000, // 50 lakh
    downPayment: 10000000, // 10 lakh
    loanAmount: 40000000, // 40 lakh
    interestRate: 8.5,
    loanTerm: 20,
    monthlyRent: 25000,
    rentIncreaseRate: 5,
    propertyTax: 5000,
    insurance: 2000,
    maintenance: 3000,
    utilities: 2000,
    closingCosts: 200000,
    movingCosts: 50000,
    opportunityCost: 7,
    homeAppreciationRate: 4,
    investmentReturnRate: 8,
    inflationRate: 3
  });

  const [results, setResults] = useState<CalculationResults | null>(null);
  const [yearlyBreakdown, setYearlyBreakdown] = useState<YearlyBreakdown[]>([]);
  const [selectedCurrency, setSelectedCurrency] = useState('INR');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [activeChart, setActiveChart] = useState<'comparison' | 'breakdown' | 'equity' | 'investment'>('comparison');
  const [copied, setCopied] = useState<boolean>(false);
  const [displayedYears, setDisplayedYears] = useState(10);

  // Calculate monthly mortgage payment
  const calculateMonthlyMortgage = (principal: number, rate: number, term: number): number => {
    const monthlyRate = rate / 12 / 100;
    const totalMonths = term * 12;
    
    if (monthlyRate === 0) return principal / totalMonths;
    
    const emi = principal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths) / 
                (Math.pow(1 + monthlyRate, totalMonths) - 1);
    
    return Math.round(emi * 100) / 100;
  };

  // Calculate total costs and comparison
  const calculateComparison = () => {
    const monthlyMortgage = calculateMonthlyMortgage(inputs.loanAmount, inputs.interestRate, inputs.loanTerm);
    const monthlyPropertyCosts = inputs.propertyTax + inputs.insurance + inputs.maintenance + inputs.utilities;
    const totalMonthlyBuying = monthlyMortgage + monthlyPropertyCosts;
    
    const results: CalculationResults = {
      monthlyMortgage,
      monthlyPropertyCosts,
      totalMonthlyBuying,
      monthlyRentCost: inputs.monthlyRent,
      annualBuyingCost: totalMonthlyBuying * 12,
      annualRentingCost: inputs.monthlyRent * 12,
      totalBuyingCost: 0,
      totalRentingCost: 0,
      homeValue: 0,
      equity: 0,
      netBuyingCost: 0,
      netRentingCost: 0,
      breakEvenYears: 0,
      breakEvenMonths: 0,
      downPaymentInvestment: 0,
      monthlySavingsInvestment: 0,
      totalInvestmentValue: 0,
      recommendation: 'neutral',
      reasoning: ''
    };

    // Calculate long-term costs and break-even
    const breakdown: YearlyBreakdown[] = [];
    let totalBuyingCost = inputs.closingCosts + inputs.movingCosts;
    let totalRentingCost = 0;
    let currentRent = inputs.monthlyRent;
    let homeValue = inputs.propertyPrice;
    let equity = inputs.downPayment;
    let downPaymentInvestment = inputs.downPayment;
    let monthlySavingsInvestment = 0;
    let breakEvenFound = false;
    let breakEvenYear = 0;

    for (let year = 1; year <= inputs.loanTerm; year++) {
      // Buying costs for this year
      const yearlyBuyingCost = totalMonthlyBuying * 12;
      totalBuyingCost += yearlyBuyingCost;
      
      // Renting costs for this year
      const yearlyRentingCost = currentRent * 12;
      totalRentingCost += yearlyRentingCost;
      
      // Home appreciation
      homeValue *= (1 + inputs.homeAppreciationRate / 100);
      
      // Equity calculation (simplified)
      if (year <= inputs.loanTerm) {
        const yearlyPrincipal = calculateYearlyPrincipal(inputs.loanAmount, inputs.interestRate, inputs.loanTerm, year);
        equity = inputs.downPayment + yearlyPrincipal;
      }
      
      // Investment growth
      downPaymentInvestment *= (1 + inputs.investmentReturnRate / 100);
      monthlySavingsInvestment += (totalMonthlyBuying - currentRent) * 12;
      const totalInvestmentValue = downPaymentInvestment + monthlySavingsInvestment;
      
      // Net costs
      const netBuyingCost = totalBuyingCost - equity;
      const netRentingCost = totalRentingCost - totalInvestmentValue;
      
      breakdown.push({
        year,
        buyingCost: totalBuyingCost,
        rentingCost: totalRentingCost,
        homeValue,
        equity,
        investmentValue: totalInvestmentValue,
        netBuyingCost,
        netRentingCost
      });
      
      // Check for break-even
      if (!breakEvenFound && netBuyingCost <= netRentingCost) {
        breakEvenFound = true;
        breakEvenYear = year;
      }
      
      // Increase rent for next year
      currentRent *= (1 + inputs.rentIncreaseRate / 100);
    }
    
    // Final calculations
    results.totalBuyingCost = totalBuyingCost;
    results.totalRentingCost = totalRentingCost;
    results.homeValue = homeValue;
    results.equity = equity;
    results.netBuyingCost = totalBuyingCost - equity;
    results.netRentingCost = totalRentingCost - (downPaymentInvestment + monthlySavingsInvestment);
    results.breakEvenYears = breakEvenYear;
    results.breakEvenMonths = breakEvenYear * 12;
    results.downPaymentInvestment = downPaymentInvestment;
    results.monthlySavingsInvestment = monthlySavingsInvestment;
    results.totalInvestmentValue = downPaymentInvestment + monthlySavingsInvestment;
    
    // Determine recommendation
    if (results.netBuyingCost < results.netRentingCost) {
      results.recommendation = 'buy';
      results.reasoning = `Buying is more cost-effective by ${getCurrencySymbol(selectedCurrency)}${Math.abs(results.netBuyingCost - results.netRentingCost).toLocaleString()} over ${inputs.loanTerm} years.`;
    } else if (results.netRentingCost < results.netBuyingCost) {
      results.recommendation = 'rent';
      results.reasoning = `Renting is more cost-effective by ${getCurrencySymbol(selectedCurrency)}${Math.abs(results.netRentingCost - results.netBuyingCost).toLocaleString()} over ${inputs.loanTerm} years.`;
    } else {
      results.recommendation = 'neutral';
      results.reasoning = 'Both options have similar long-term costs. Consider non-financial factors.';
    }
    
    setResults(results);
    setYearlyBreakdown(breakdown);
    setDisplayedYears(10); // Reset to show first 10 years
  };

  // Calculate yearly principal payment
  const calculateYearlyPrincipal = (principal: number, rate: number, term: number, year: number): number => {
    const monthlyRate = rate / 12 / 100;
    const totalMonths = term * 12;
    const emi = calculateMonthlyMortgage(principal, rate, term);
    
    let remainingBalance = principal;
    let totalPrincipal = 0;
    
    for (let month = 1; month <= year * 12; month++) {
      const interest = remainingBalance * monthlyRate;
      const principalPaid = emi - interest;
      remainingBalance -= principalPaid;
      totalPrincipal += principalPaid;
    }
    
    return totalPrincipal;
  };

  // Update loan amount when property price or down payment changes
  useEffect(() => {
    setInputs(prev => ({
      ...prev,
      loanAmount: Math.max(0, prev.propertyPrice - prev.downPayment)
    }));
  }, [inputs.propertyPrice, inputs.downPayment]);

  // Copy results to clipboard
  const copyToClipboard = () => {
    if (!results) return;
    
    const content = `Rent vs Buy Analysis:
    
Property Price: ${getCurrencySymbol(selectedCurrency)}${inputs.propertyPrice.toLocaleString()}
Down Payment: ${getCurrencySymbol(selectedCurrency)}${inputs.downPayment.toLocaleString()}
Monthly Mortgage: ${getCurrencySymbol(selectedCurrency)}${results.monthlyMortgage.toLocaleString()}
Monthly Rent: ${getCurrencySymbol(selectedCurrency)}${inputs.monthlyRent.toLocaleString()}

Total Buying Cost: ${getCurrencySymbol(selectedCurrency)}${results.totalBuyingCost.toLocaleString()}
Total Renting Cost: ${getCurrencySymbol(selectedCurrency)}${results.totalRentingCost.toLocaleString()}
Net Buying Cost: ${getCurrencySymbol(selectedCurrency)}${results.netBuyingCost.toLocaleString()}
Net Renting Cost: ${getCurrencySymbol(selectedCurrency)}${results.netRentingCost.toLocaleString()}

Recommendation: ${results.recommendation.toUpperCase()}
Break-even: ${results.breakEvenYears} years

${results.reasoning}`;
    
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Chart data preparation
  const comparisonData = [
    { name: 'Buying', value: results?.totalBuyingCost || 0 },
    { name: 'Renting', value: results?.totalRentingCost || 0 }
  ];

  const breakdownData = [
    { name: 'Mortgage', value: results?.monthlyMortgage || 0 },
    { name: 'Property Tax', value: inputs.propertyTax },
    { name: 'Insurance', value: inputs.insurance },
    { name: 'Maintenance', value: inputs.maintenance },
    { name: 'Utilities', value: inputs.utilities }
  ];

  const equityData = yearlyBreakdown.map(item => ({
    year: item.year,
    equity: item.equity,
    homeValue: item.homeValue,
    remainingLoan: item.homeValue - item.equity
  }));

  const investmentData = yearlyBreakdown.map(item => ({
    year: item.year,
    downPaymentInvestment: item.investmentValue - results?.monthlySavingsInvestment!,
    monthlySavingsInvestment: results?.monthlySavingsInvestment!,
    totalInvestment: item.investmentValue
  }));

  const COLORS = ['#0088FE', '#FF8042', '#FFBB28', '#00C49F', '#FF6B6B'];

  // Custom tooltips
  const ComparisonTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{payload[0].name}</p>
          <p className="text-sm">
            Total Cost: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{payload[0].value.toLocaleString()}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const EquityTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Year {label}</p>
          <p className="text-sm">
            Equity: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{payload[0].value.toLocaleString()}</span>
          </p>
          <p className="text-sm">
            Home Value: <span className="font-medium">{getCurrencySymbol(selectedCurrency)}{payload[1].value.toLocaleString()}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-3">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            <h3 className="card-title text-base">Property & Loan Details</h3>
            
            {/* Property Price and Down Payment */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="w-full lg:w-2/3">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Property Price</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={inputs.propertyPrice}
                    onChange={(e) => setInputs({ ...inputs, propertyPrice: Number(e.target.value) })}
                    placeholder="Enter property price"
                    className="input input-bordered w-full"
                    min="0"
                    step="100000"
                  />
                  <AmountInWords amount={inputs.propertyPrice} currency={selectedCurrency} />
                </div>
              </div>
              
              <div className="w-full lg:w-1/3">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Down Payment</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={inputs.downPayment}
                    onChange={(e) => setInputs({ ...inputs, downPayment: Number(e.target.value) })}
                    placeholder="Enter down payment"
                    className="input input-bordered w-full"
                    min="0"
                    max={inputs.propertyPrice}
                    step="100000"
                  />
                  <div className="text-sm text-base-content/50 mt-1">
                    {((inputs.downPayment / inputs.propertyPrice) * 100).toFixed(1)}% of property price
                  </div>
                </div>
              </div>
            </div>

            {/* Loan Amount (Auto-calculated) */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Loan Amount</span>
                <span className="label-text-alt text-base-content/60">Auto-calculated</span>
              </label>
              <input
                type="number"
                value={inputs.loanAmount}
                className="input input-bordered w-full bg-base-200"
                readOnly
              />
              <AmountInWords amount={inputs.loanAmount} currency={selectedCurrency} />
            </div>

            {/* Interest Rate and Loan Term */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Interest Rate (% per annum)</span>
                  </label>
                  <input
                    type="number"
                    value={inputs.interestRate}
                    onChange={(e) => setInputs({ ...inputs, interestRate: Number(e.target.value) })}
                    placeholder="Enter interest rate"
                    className="input input-bordered w-full"
                    min="0"
                    max="20"
                    step="0.1"
                  />
                </div>
              </div>
              
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Loan Term (Years)</span>
                  </label>
                  <input
                    type="number"
                    value={inputs.loanTerm}
                    onChange={(e) => setInputs({ ...inputs, loanTerm: Number(e.target.value) })}
                    placeholder="Enter loan term"
                    className="input input-bordered w-full"
                    min="1"
                    max="30"
                    step="1"
                  />
                </div>
              </div>
            </div>

            <h3 className="card-title text-base mt-6">Monthly Costs</h3>
            
            {/* Monthly Rent */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Monthly Rent</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={inputs.monthlyRent}
                onChange={(e) => setInputs({ ...inputs, monthlyRent: Number(e.target.value) })}
                placeholder="Enter monthly rent"
                className="input input-bordered w-full"
                min="0"
                step="1000"
              />
              <AmountInWords amount={inputs.monthlyRent} currency={selectedCurrency} />
            </div>

            {/* Property Costs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Monthly Property Tax</span>
                </label>
                <input
                  type="number"
                  value={inputs.propertyTax}
                  onChange={(e) => setInputs({ ...inputs, propertyTax: Number(e.target.value) })}
                  placeholder="Enter property tax"
                  className="input input-bordered w-full"
                  min="0"
                  step="100"
                />
              </div>
              
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Monthly Insurance</span>
                </label>
                <input
                  type="number"
                  value={inputs.insurance}
                  onChange={(e) => setInputs({ ...inputs, insurance: Number(e.target.value) })}
                  placeholder="Enter insurance"
                  className="input input-bordered w-full"
                  min="0"
                  step="100"
                />
              </div>
              
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Monthly Maintenance</span>
                </label>
                <input
                  type="number"
                  value={inputs.maintenance}
                  onChange={(e) => setInputs({ ...inputs, maintenance: Number(e.target.value) })}
                  placeholder="Enter maintenance"
                  className="input input-bordered w-full"
                  min="0"
                  step="100"
                />
              </div>
              
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Monthly Utilities</span>
                </label>
                <input
                  type="number"
                  value={inputs.utilities}
                  onChange={(e) => setInputs({ ...inputs, utilities: Number(e.target.value) })}
                  placeholder="Enter utilities"
                  className="input input-bordered w-full"
                  min="0"
                  step="100"
                />
              </div>
            </div>

            {/* Currency Selector */}
            <CurrencySelector
              selectedCurrency={selectedCurrency}
              onCurrencyChange={setSelectedCurrency}
            />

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
                <h4 className="font-medium text-base">Additional Costs</h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Closing Costs</span>
                    </label>
                    <input
                      type="number"
                      value={inputs.closingCosts}
                      onChange={(e) => setInputs({ ...inputs, closingCosts: Number(e.target.value) })}
                      placeholder="Enter closing costs"
                      className="input input-bordered w-full"
                      min="0"
                      step="1000"
                    />
                  </div>
                  
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Moving Costs</span>
                    </label>
                    <input
                      type="number"
                      value={inputs.movingCosts}
                      onChange={(e) => setInputs({ ...inputs, movingCosts: Number(e.target.value) })}
                      placeholder="Enter moving costs"
                      className="input input-bordered w-full"
                      min="0"
                      step="1000"
                    />
                  </div>
                </div>

                <h4 className="font-medium text-base">Growth Rates</h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Rent Increase Rate (% per year)</span>
                    </label>
                    <input
                      type="number"
                      value={inputs.rentIncreaseRate}
                      onChange={(e) => setInputs({ ...inputs, rentIncreaseRate: Number(e.target.value) })}
                      placeholder="Enter rent increase rate"
                      className="input input-bordered w-full"
                      min="0"
                      max="20"
                      step="0.1"
                    />
                  </div>
                  
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Home Appreciation Rate (% per year)</span>
                    </label>
                    <input
                      type="number"
                      value={inputs.homeAppreciationRate}
                      onChange={(e) => setInputs({ ...inputs, homeAppreciationRate: Number(e.target.value) })}
                      placeholder="Enter appreciation rate"
                      className="input input-bordered w-full"
                      min="0"
                      max="20"
                      step="0.1"
                    />
                  </div>
                  
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Investment Return Rate (% per year)</span>
                    </label>
                    <input
                      type="number"
                      value={inputs.investmentReturnRate}
                      onChange={(e) => setInputs({ ...inputs, investmentReturnRate: Number(e.target.value) })}
                      placeholder="Enter investment return"
                      className="input input-bordered w-full"
                      min="0"
                      max="20"
                      step="0.1"
                    />
                  </div>
                  
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Inflation Rate (% per year)</span>
                    </label>
                    <input
                      type="number"
                      value={inputs.inflationRate}
                      onChange={(e) => setInputs({ ...inputs, inflationRate: Number(e.target.value) })}
                      placeholder="Enter inflation rate"
                      className="input input-bordered w-full"
                      min="0"
                      max="20"
                      step="0.1"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={copyToClipboard}
                disabled={!results}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>{copied ? 'Copied!' : 'Copy Results'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Results Section - Right Side */}
        <div className="space-y-3">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button
                onClick={calculateComparison}
                className="btn btn-primary w-full btn-lg"
                disabled={inputs.propertyPrice <= 0 || inputs.downPayment <= 0 || inputs.monthlyRent <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Comparison
              </button>
              {!results && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter property and rent details to see the comparison
                </p>
              )}
            </div>
          </div>

          {/* Results Summary */}
          {results && (
            <>
              {/* Recommendation Card */}
              <div className={`card ${results.recommendation === 'buy' ? 'bg-success/10 border-success' : results.recommendation === 'rent' ? 'bg-warning/10 border-warning' : 'bg-info/10 border-info'}`}>
                <div className="card-body">
                  <h3 className="card-title text-base">
                    <span className={`badge ${results.recommendation === 'buy' ? 'badge-success' : results.recommendation === 'rent' ? 'badge-warning' : 'badge-info'}`}>
                      {results.recommendation.toUpperCase()}
                    </span>
                    Recommendation
                  </h3>
                  <p className="text-base-content/80">{results.reasoning}</p>
                  {results.breakEvenYears > 0 && (
                    <p className="text-sm text-base-content/60">
                      Break-even point: <span className="font-medium">{results.breakEvenYears} years</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Monthly Comparison */}
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Monthly Comparison</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Monthly Mortgage:</span>
                      <span className="font-semibold">{getCurrencySymbol(selectedCurrency)}{results.monthlyMortgage.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Monthly Property Costs:</span>
                      <span className="font-semibold">{getCurrencySymbol(selectedCurrency)}{results.monthlyPropertyCosts.toLocaleString()}</span>
                    </div>
                    <div className="divider"></div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70 font-medium">Total Monthly Buying:</span>
                      <span className="font-bold text-lg text-primary">{getCurrencySymbol(selectedCurrency)}{results.totalMonthlyBuying.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70 font-medium">Monthly Rent:</span>
                      <span className="font-bold text-lg text-warning">{getCurrencySymbol(selectedCurrency)}{results.monthlyRentCost.toLocaleString()}</span>
                    </div>
                    <div className="divider"></div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Monthly Difference:</span>
                      <span className={`font-semibold ${results.totalMonthlyBuying > results.monthlyRentCost ? 'text-error' : 'text-success'}`}>
                        {getCurrencySymbol(selectedCurrency)}{Math.abs(results.totalMonthlyBuying - results.monthlyRentCost).toLocaleString()}
                        {results.totalMonthlyBuying > results.monthlyRentCost ? ' more to buy' : ' less to buy'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Long-term Analysis */}
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Long-term Analysis ({inputs.loanTerm} years)</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Total Buying Cost:</span>
                      <span className="font-semibold">{getCurrencySymbol(selectedCurrency)}{results.totalBuyingCost.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Total Renting Cost:</span>
                      <span className="font-semibold">{getCurrencySymbol(selectedCurrency)}{results.totalRentingCost.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Home Value:</span>
                      <span className="font-semibold text-success">{getCurrencySymbol(selectedCurrency)}{results.homeValue.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Equity Built:</span>
                      <span className="font-semibold text-success">{getCurrencySymbol(selectedCurrency)}{results.equity.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Investment Value:</span>
                      <span className="font-semibold text-info">{getCurrencySymbol(selectedCurrency)}{results.totalInvestmentValue.toLocaleString()}</span>
                    </div>
                    <div className="divider"></div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70 font-medium">Net Buying Cost:</span>
                      <span className="font-bold text-lg">{getCurrencySymbol(selectedCurrency)}{results.netBuyingCost.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70 font-medium">Net Renting Cost:</span>
                      <span className="font-bold text-lg">{getCurrencySymbol(selectedCurrency)}{results.netRentingCost.toLocaleString()}</span>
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
                        onClick={() => setActiveChart('breakdown')}
                        className={`btn btn-xs ${activeChart === 'breakdown' ? 'btn-primary' : 'btn-ghost'}`}
                      >
                        Breakdown
                      </button>
                      <button
                        onClick={() => setActiveChart('equity')}
                        className={`btn btn-xs ${activeChart === 'equity' ? 'btn-primary' : 'btn-ghost'}`}
                      >
                        Equity
                      </button>
                      <button
                        onClick={() => setActiveChart('investment')}
                        className={`btn btn-xs ${activeChart === 'investment' ? 'btn-primary' : 'btn-ghost'}`}
                      >
                        Investment
                      </button>
                    </div>
                  </div>
                  
                  <div className="h-64">
                    {activeChart === 'comparison' && (
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={comparisonData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" />
                          <YAxis tickFormatter={(value) => `${(value / 1000000).toFixed(1)}M`} />
                          <Tooltip content={<ComparisonTooltip />} />
                          <Bar dataKey="value" fill="#8884d8" />
                        </BarChart>
                      </ResponsiveContainer>
                    )}
                    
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
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip formatter={(value) => [`${getCurrencySymbol(selectedCurrency)}${Number(value).toLocaleString()}`, '']} />
                          <Legend />
                        </PieChart>
                      </ResponsiveContainer>
                    )}
                    
                    {activeChart === 'equity' && (
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={equityData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="year" />
                          <YAxis tickFormatter={(value) => `${(value / 1000000).toFixed(1)}M`} />
                          <Tooltip content={<EquityTooltip />} />
                          <Area type="monotone" dataKey="equity" stackId="1" stroke="#0088FE" fill="#0088FE" />
                          <Area type="monotone" dataKey="remainingLoan" stackId="1" stroke="#FF8042" fill="#FF8042" />
                          <Legend />
                        </AreaChart>
                      </ResponsiveContainer>
                    )}
                    
                    {activeChart === 'investment' && (
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={investmentData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="year" />
                          <YAxis tickFormatter={(value) => `${(value / 1000000).toFixed(1)}M`} />
                          <Tooltip formatter={(value) => [`${getCurrencySymbol(selectedCurrency)}${Number(value).toLocaleString()}`, '']} />
                          <Line type="monotone" dataKey="totalInvestment" stroke="#8884d8" strokeWidth={2} />
                          <Legend />
                        </LineChart>
                      </ResponsiveContainer>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Yearly Breakdown Table */}
      {results && yearlyBreakdown.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Yearly Breakdown</h3>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Year</th>
                    <th>Buying Cost</th>
                    <th>Renting Cost</th>
                    <th>Home Value</th>
                    <th>Equity</th>
                    <th>Investment Value</th>
                    <th>Net Buying</th>
                    <th>Net Renting</th>
                  </tr>
                </thead>
                <tbody>
                  {yearlyBreakdown.slice(0, displayedYears).map((row) => (
                    <tr key={row.year}>
                      <td className="font-mono">{row.year}</td>
                      <td className="font-mono">{getCurrencySymbol(selectedCurrency)}{row.buyingCost.toLocaleString()}</td>
                      <td className="font-mono">{getCurrencySymbol(selectedCurrency)}{row.rentingCost.toLocaleString()}</td>
                      <td className="font-mono">{getCurrencySymbol(selectedCurrency)}{row.homeValue.toLocaleString()}</td>
                      <td className="font-mono">{getCurrencySymbol(selectedCurrency)}{row.equity.toLocaleString()}</td>
                      <td className="font-mono">{getCurrencySymbol(selectedCurrency)}{row.investmentValue.toLocaleString()}</td>
                      <td className="font-mono">{getCurrencySymbol(selectedCurrency)}{row.netBuyingCost.toLocaleString()}</td>
                      <td className="font-mono">{getCurrencySymbol(selectedCurrency)}{row.netRentingCost.toLocaleString()}</td>
                    </tr>
                  ))}
                  {yearlyBreakdown.length > displayedYears && (
                    <tr>
                      <td colSpan={8} className="text-center text-base-content/60">
                        ... and {yearlyBreakdown.length - displayedYears} more years
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <div className="mt-4 text-center">
              {yearlyBreakdown.length > displayedYears ? (
                <button
                  onClick={() => setDisplayedYears(Math.min(displayedYears + 10, yearlyBreakdown.length))}
                  className="btn btn-outline btn-sm"
                >
                  Show {Math.min(10, yearlyBreakdown.length - displayedYears)} More Years
                </button>
              ) : (
                <div className="text-sm text-base-content/60">
                  All {yearlyBreakdown.length} years displayed
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
