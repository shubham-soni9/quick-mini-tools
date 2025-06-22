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

interface RentDetails {
  monthlyRent: number;
  rentIncreaseRate: number;
  securityDeposit: number;
  utilities: number;
  rentersInsurance: number;
}

interface BuyDetails {
  homePrice: number;
  downPayment: number;
  loanAmount: number;
  interestRate: number;
  loanTerm: number;
  propertyTaxRate: number;
  homeInsuranceRate: number;
  pmiRate: number;
  maintenanceRate: number;
  closingCosts: number;
  homeAppreciationRate: number;
  propertyTaxDeduction: boolean;
  mortgageInterestDeduction: boolean;
}

interface ComparisonResult {
  totalRentCost: number;
  totalBuyCost: number;
  netBuyCost: number;
  breakEvenYear: number;
  breakEvenMonth: number;
  recommendation: 'rent' | 'buy' | 'neutral';
  reasoning: string[];
  rentSavings: number;
  buyEquity: number;
  opportunityCost: number;
  taxSavings: number;
  maintenanceCosts: number;
  appreciationValue: number;
  totalRentPayments: number[];
  totalBuyPayments: number[];
  cumulativeRentCost: number[];
  cumulativeBuyCost: number[];
  years: number[];
}

export default function RentVsBuyCalculator() {
  const [rentDetails, setRentDetails] = useState<RentDetails>({
    monthlyRent: 25000,
    rentIncreaseRate: 3,
    securityDeposit: 50000,
    utilities: 3000,
    rentersInsurance: 500
  });

  const [buyDetails, setBuyDetails] = useState<BuyDetails>({
    homePrice: 5000000,
    downPayment: 1000000,
    loanAmount: 4000000,
    interestRate: 7.5,
    loanTerm: 30,
    propertyTaxRate: 1.2,
    homeInsuranceRate: 0.5,
    pmiRate: 0.5,
    maintenanceRate: 1,
    closingCosts: 150000,
    homeAppreciationRate: 3,
    propertyTaxDeduction: true,
    mortgageInterestDeduction: true
  });

  const [analysisPeriod, setAnalysisPeriod] = useState(10);
  const [investmentReturnRate, setInvestmentReturnRate] = useState(8);
  const [taxRate, setTaxRate] = useState(30);
  const [comparison, setComparison] = useState<ComparisonResult>({
    totalRentCost: 0,
    totalBuyCost: 0,
    netBuyCost: 0,
    breakEvenYear: 0,
    breakEvenMonth: 0,
    recommendation: 'neutral',
    reasoning: [],
    rentSavings: 0,
    buyEquity: 0,
    opportunityCost: 0,
    taxSavings: 0,
    maintenanceCosts: 0,
    appreciationValue: 0,
    totalRentPayments: [],
    totalBuyPayments: [],
    cumulativeRentCost: [],
    cumulativeBuyCost: [],
    years: []
  });

  const [copied, setCopied] = useState<null | 'summary' | 'analysis'>(null);
  const [activeChart, setActiveChart] = useState<'comparison' | 'breakdown' | 'timeline'>('comparison');
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Calculate EMI using the formula: EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)
  const calculateEMI = (principal: number, rate: number, tenure: number): number => {
    const monthlyRate = rate / 12 / 100;
    const totalMonths = tenure * 12;
    
    if (monthlyRate === 0) return principal / totalMonths;
    
    const emi = principal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths) / 
                (Math.pow(1 + monthlyRate, totalMonths) - 1);
    
    return Math.round(emi * 100) / 100;
  };

  // Calculate mortgage interest for a given year
  const calculateMortgageInterest = (principal: number, rate: number, tenure: number, year: number): number => {
    const monthlyRate = rate / 12 / 100;
    const totalMonths = tenure * 12;
    const monthsPaid = year * 12;
    
    if (monthlyRate === 0) return 0;
    
    const emi = calculateEMI(principal, rate, tenure);
    let remainingBalance = principal;
    
    for (let i = 0; i < monthsPaid; i++) {
      const interest = remainingBalance * monthlyRate;
      const principalPayment = emi - interest;
      remainingBalance -= principalPayment;
    }
    
    let totalInterest = 0;
    for (let i = 0; i < 12; i++) {
      const interest = remainingBalance * monthlyRate;
      totalInterest += interest;
      const principalPayment = emi - interest;
      remainingBalance -= principalPayment;
    }
    
    return totalInterest;
  };

  // Calculate comparison
  const calculateComparison = () => {
    const years = Array.from({ length: analysisPeriod + 1 }, (_, i) => i);
    const totalRentPayments: number[] = [];
    const totalBuyPayments: number[] = [];
    const cumulativeRentCost: number[] = [];
    const cumulativeBuyCost: number[] = [];
    
    let currentRent = rentDetails.monthlyRent;
    let totalRentCost = 0;
    let totalBuyCost = buyDetails.downPayment + buyDetails.closingCosts;
    let buyEquity = buyDetails.downPayment;
    let taxSavings = 0;
    let maintenanceCosts = 0;
    let appreciationValue = 0;
    
    // Calculate monthly mortgage payment
    const monthlyMortgage = calculateEMI(buyDetails.loanAmount, buyDetails.interestRate, buyDetails.loanTerm);
    
    for (let year = 0; year <= analysisPeriod; year++) {
      // Rent costs for this year
      const yearlyRent = currentRent * 12;
      const yearlyUtilities = rentDetails.utilities * 12;
      const yearlyRentersInsurance = rentDetails.rentersInsurance * 12;
      const yearlyRentCost = yearlyRent + yearlyUtilities + yearlyRentersInsurance;
      
      totalRentCost += yearlyRentCost;
      totalRentPayments.push(yearlyRentCost);
      cumulativeRentCost.push(totalRentCost);
      
      // Buy costs for this year
      if (year > 0) {
        const yearlyMortgage = monthlyMortgage * 12;
        const yearlyPropertyTax = buyDetails.homePrice * (buyDetails.propertyTaxRate / 100);
        const yearlyHomeInsurance = buyDetails.homePrice * (buyDetails.homeInsuranceRate / 100);
        const yearlyMaintenance = buyDetails.homePrice * (buyDetails.maintenanceRate / 100);
        
        // PMI if down payment < 20%
        const yearlyPMI = buyDetails.downPayment < buyDetails.homePrice * 0.2 ? 
          buyDetails.loanAmount * (buyDetails.pmiRate / 100) : 0;
        
        const yearlyBuyCost = yearlyMortgage + yearlyPropertyTax + yearlyHomeInsurance + 
                             yearlyMaintenance + yearlyPMI;
        
        totalBuyCost += yearlyBuyCost;
        totalBuyPayments.push(yearlyBuyCost);
        
        // Calculate equity (principal paid + appreciation)
        const mortgageInterest = calculateMortgageInterest(buyDetails.loanAmount, buyDetails.interestRate, buyDetails.loanTerm, year);
        const principalPaid = yearlyMortgage - mortgageInterest;
        buyEquity += principalPaid;
        
        // Calculate appreciation
        const currentHomeValue = buyDetails.homePrice * Math.pow(1 + buyDetails.homeAppreciationRate / 100, year);
        appreciationValue = currentHomeValue - buyDetails.homePrice;
        
        // Calculate tax savings
        let yearlyTaxSavings = 0;
        if (buyDetails.propertyTaxDeduction) {
          yearlyTaxSavings += yearlyPropertyTax * (taxRate / 100);
        }
        if (buyDetails.mortgageInterestDeduction) {
          yearlyTaxSavings += mortgageInterest * (taxRate / 100);
        }
        taxSavings += yearlyTaxSavings;
        
        maintenanceCosts += yearlyMaintenance;
        
        // Increase rent for next year
        currentRent *= (1 + rentDetails.rentIncreaseRate / 100);
      } else {
        totalBuyPayments.push(0);
      }
      
      cumulativeBuyCost.push(totalBuyCost - taxSavings);
    }
    
    // Calculate opportunity cost of down payment
    const opportunityCost = buyDetails.downPayment * Math.pow(1 + investmentReturnRate / 100, analysisPeriod) - buyDetails.downPayment;
    
    // Calculate net buy cost
    const netBuyCost = totalBuyCost - taxSavings - buyEquity - appreciationValue + opportunityCost;
    
    // Find break-even point
    let breakEvenYear = 0;
    let breakEvenMonth = 0;
    for (let i = 0; i < cumulativeRentCost.length; i++) {
      if (cumulativeBuyCost[i] <= cumulativeRentCost[i]) {
        breakEvenYear = i;
        breakEvenMonth = i * 12;
        break;
      }
    }
    
    // Determine recommendation
    let recommendation: 'rent' | 'buy' | 'neutral' = 'neutral';
    const reasoning: string[] = [];
    
    if (netBuyCost < totalRentCost) {
      recommendation = 'buy';
      reasoning.push(`Buying is more cost-effective over ${analysisPeriod} years.`);
    } else {
      recommendation = 'rent';
      reasoning.push(`Renting is more cost-effective over ${analysisPeriod} years.`);
    }
    
    if (breakEvenYear > 0 && breakEvenYear <= analysisPeriod) {
      reasoning.push(`Break-even point: ${breakEvenYear} years and ${breakEvenMonth % 12} months.`);
    } else {
      reasoning.push(`No break-even point within ${analysisPeriod} years.`);
    }
    
    if (appreciationValue > 0) {
      reasoning.push(`Home appreciation: ₹${appreciationValue.toLocaleString()}`);
    }
    
    if (taxSavings > 0) {
      reasoning.push(`Tax savings: ₹${taxSavings.toLocaleString()}`);
    }
    
    if (opportunityCost > 0) {
      reasoning.push(`Opportunity cost of down payment: ₹${opportunityCost.toLocaleString()}`);
    }
    
    setComparison({
      totalRentCost,
      totalBuyCost,
      netBuyCost,
      breakEvenYear,
      breakEvenMonth,
      recommendation,
      reasoning,
      rentSavings: totalRentCost - netBuyCost,
      buyEquity,
      opportunityCost,
      taxSavings,
      maintenanceCosts,
      appreciationValue,
      totalRentPayments,
      totalBuyPayments,
      cumulativeRentCost,
      cumulativeBuyCost,
      years
    });
  };

  // Auto-calculate when inputs change
  useEffect(() => {
    calculateComparison();
  }, [rentDetails, buyDetails, analysisPeriod, investmentReturnRate, taxRate]);

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'analysis') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Generate summary text
  const generateSummary = () => {
    return `Rent vs. Buy Calculator Summary

RENT DETAILS:
- Monthly Rent: ₹${rentDetails.monthlyRent.toLocaleString()}
- Rent Increase Rate: ${rentDetails.rentIncreaseRate}%
- Security Deposit: ₹${rentDetails.securityDeposit.toLocaleString()}
- Monthly Utilities: ₹${rentDetails.utilities.toLocaleString()}
- Monthly Renters Insurance: ₹${rentDetails.rentersInsurance.toLocaleString()}

BUY DETAILS:
- Home Price: ₹${buyDetails.homePrice.toLocaleString()}
- Down Payment: ₹${buyDetails.downPayment.toLocaleString()}
- Loan Amount: ₹${buyDetails.loanAmount.toLocaleString()}
- Interest Rate: ${buyDetails.interestRate}%
- Loan Term: ${buyDetails.loanTerm} years
- Property Tax Rate: ${buyDetails.propertyTaxRate}%
- Home Insurance Rate: ${buyDetails.homeInsuranceRate}%
- Maintenance Rate: ${buyDetails.maintenanceRate}%
- Closing Costs: ₹${buyDetails.closingCosts.toLocaleString()}
- Home Appreciation Rate: ${buyDetails.homeAppreciationRate}%

ANALYSIS PERIOD: ${analysisPeriod} years
INVESTMENT RETURN RATE: ${investmentReturnRate}%
TAX RATE: ${taxRate}%

COMPARISON RESULTS:
- Total Rent Cost: ₹${comparison.totalRentCost.toLocaleString()}
- Total Buy Cost: ₹${comparison.totalBuyCost.toLocaleString()}
- Net Buy Cost: ₹${comparison.netBuyCost.toLocaleString()}
- Break-even Year: ${comparison.breakEvenYear} years
- Break-even Month: ${comparison.breakEvenMonth} months
- Recommendation: ${comparison.recommendation.toUpperCase()}

FINANCIAL BREAKDOWN:
- Rent Savings: ₹${comparison.rentSavings.toLocaleString()}
- Buy Equity: ₹${comparison.buyEquity.toLocaleString()}
- Tax Savings: ₹${comparison.taxSavings.toLocaleString()}
- Maintenance Costs: ₹${comparison.maintenanceCosts.toLocaleString()}
- Appreciation Value: ₹${comparison.appreciationValue.toLocaleString()}
- Opportunity Cost: ₹${comparison.opportunityCost.toLocaleString()}

REASONING:
${comparison.reasoning.join('\n')}`;
  };

  // Chart data
  const comparisonChartData = {
    labels: comparison.years,
    datasets: [
      {
        label: 'Cumulative Rent Cost',
        data: comparison.cumulativeRentCost,
        borderColor: 'rgba(239, 68, 68, 1)',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        fill: true,
        tension: 0.4
      },
      {
        label: 'Cumulative Buy Cost (Net)',
        data: comparison.cumulativeBuyCost,
        borderColor: 'rgba(34, 197, 94, 1)',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
  };

  const breakdownChartData = {
    labels: ['Rent Cost', 'Buy Cost', 'Tax Savings', 'Equity', 'Appreciation', 'Opportunity Cost'],
    datasets: [
      {
        data: [
          comparison.totalRentCost,
          comparison.totalBuyCost,
          comparison.taxSavings,
          comparison.buyEquity,
          comparison.appreciationValue,
          comparison.opportunityCost
        ],
        backgroundColor: [
          'rgba(239, 68, 68, 0.8)',
          'rgba(59, 130, 246, 0.8)',
          'rgba(34, 197, 94, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(168, 85, 247, 0.8)',
          'rgba(107, 114, 128, 0.8)'
        ],
        borderColor: [
          'rgba(239, 68, 68, 1)',
          'rgba(59, 130, 246, 1)',
          'rgba(34, 197, 94, 1)',
          'rgba(245, 158, 11, 1)',
          'rgba(168, 85, 247, 1)',
          'rgba(107, 114, 128, 1)'
        ],
        borderWidth: 1
      }
    ]
  };

  const timelineChartData = {
    labels: comparison.years,
    datasets: [
      {
        label: 'Annual Rent Cost',
        data: comparison.totalRentPayments,
        backgroundColor: 'rgba(239, 68, 68, 0.8)',
        borderColor: 'rgba(239, 68, 68, 1)',
        borderWidth: 1
      },
      {
        label: 'Annual Buy Cost',
        data: comparison.totalBuyPayments,
        backgroundColor: 'rgba(34, 197, 94, 0.8)',
        borderColor: 'rgba(34, 197, 94, 1)',
        borderWidth: 1
      }
    ]
  };

  const tool = getToolById('rent-vs-buy-calculator-online');

  const getRecommendationColor = (recommendation: string) => {
    switch (recommendation) {
      case 'buy': return 'text-green-600 bg-green-50';
      case 'rent': return 'text-red-600 bg-red-50';
      case 'neutral': return 'text-gray-600 bg-gray-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Rent vs. Buy Calculator
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Compare the long-term financial implications of renting versus buying a home
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input Section */}
          <div className="lg:col-span-1">
            {/* Rent Details */}
            <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Rent Details</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Monthly Rent (₹)
                  </label>
                  <input
                    type="number"
                    value={rentDetails.monthlyRent}
                    onChange={(e) => setRentDetails(prev => ({ ...prev, monthlyRent: Number(e.target.value) }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="25000"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Annual Rent Increase Rate (%)
                  </label>
                  <input
                    type="number"
                    value={rentDetails.rentIncreaseRate}
                    onChange={(e) => setRentDetails(prev => ({ ...prev, rentIncreaseRate: Number(e.target.value) }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="3"
                    step="0.1"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Security Deposit (₹)
                  </label>
                  <input
                    type="number"
                    value={rentDetails.securityDeposit}
                    onChange={(e) => setRentDetails(prev => ({ ...prev, securityDeposit: Number(e.target.value) }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="50000"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Monthly Utilities (₹)
                  </label>
                  <input
                    type="number"
                    value={rentDetails.utilities}
                    onChange={(e) => setRentDetails(prev => ({ ...prev, utilities: Number(e.target.value) }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="3000"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Monthly Renters Insurance (₹)
                  </label>
                  <input
                    type="number"
                    value={rentDetails.rentersInsurance}
                    onChange={(e) => setRentDetails(prev => ({ ...prev, rentersInsurance: Number(e.target.value) }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="500"
                  />
                </div>
              </div>
            </div>

            {/* Buy Details */}
            <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Buy Details</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Home Price (₹)
                  </label>
                  <input
                    type="number"
                    value={buyDetails.homePrice}
                    onChange={(e) => setBuyDetails(prev => ({ 
                      ...prev, 
                      homePrice: Number(e.target.value),
                      loanAmount: Number(e.target.value) - prev.downPayment
                    }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="5000000"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Down Payment (₹)
                  </label>
                  <input
                    type="number"
                    value={buyDetails.downPayment}
                    onChange={(e) => setBuyDetails(prev => ({ 
                      ...prev, 
                      downPayment: Number(e.target.value),
                      loanAmount: prev.homePrice - Number(e.target.value)
                    }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="1000000"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Interest Rate (%)
                  </label>
                  <input
                    type="number"
                    value={buyDetails.interestRate}
                    onChange={(e) => setBuyDetails(prev => ({ ...prev, interestRate: Number(e.target.value) }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="7.5"
                    step="0.01"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Loan Term (years)
                  </label>
                  <select
                    value={buyDetails.loanTerm}
                    onChange={(e) => setBuyDetails(prev => ({ ...prev, loanTerm: Number(e.target.value) }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value={15}>15 years</option>
                    <option value={20}>20 years</option>
                    <option value={25}>25 years</option>
                    <option value={30}>30 years</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Property Tax Rate (%)
                  </label>
                  <input
                    type="number"
                    value={buyDetails.propertyTaxRate}
                    onChange={(e) => setBuyDetails(prev => ({ ...prev, propertyTaxRate: Number(e.target.value) }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="1.2"
                    step="0.01"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Home Insurance Rate (%)
                  </label>
                  <input
                    type="number"
                    value={buyDetails.homeInsuranceRate}
                    onChange={(e) => setBuyDetails(prev => ({ ...prev, homeInsuranceRate: Number(e.target.value) }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="0.5"
                    step="0.01"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Maintenance Rate (%)
                  </label>
                  <input
                    type="number"
                    value={buyDetails.maintenanceRate}
                    onChange={(e) => setBuyDetails(prev => ({ ...prev, maintenanceRate: Number(e.target.value) }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="1"
                    step="0.1"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Closing Costs (₹)
                  </label>
                  <input
                    type="number"
                    value={buyDetails.closingCosts}
                    onChange={(e) => setBuyDetails(prev => ({ ...prev, closingCosts: Number(e.target.value) }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="150000"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Home Appreciation Rate (%)
                  </label>
                  <input
                    type="number"
                    value={buyDetails.homeAppreciationRate}
                    onChange={(e) => setBuyDetails(prev => ({ ...prev, homeAppreciationRate: Number(e.target.value) }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="3"
                    step="0.1"
                  />
                </div>
              </div>
            </div>

            {/* Analysis Settings */}
            <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Analysis Settings</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Analysis Period (years)
                  </label>
                  <input
                    type="number"
                    value={analysisPeriod}
                    onChange={(e) => setAnalysisPeriod(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="10"
                    min="1"
                    max="30"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Investment Return Rate (%)
                  </label>
                  <input
                    type="number"
                    value={investmentReturnRate}
                    onChange={(e) => setInvestmentReturnRate(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="8"
                    step="0.1"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tax Rate (%)
                  </label>
                  <input
                    type="number"
                    value={taxRate}
                    onChange={(e) => setTaxRate(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="30"
                    step="1"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={buyDetails.propertyTaxDeduction}
                      onChange={(e) => setBuyDetails(prev => ({ ...prev, propertyTaxDeduction: e.target.checked }))}
                      className="mr-2"
                    />
                    <span className="text-sm text-gray-700">Property Tax Deduction</span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={buyDetails.mortgageInterestDeduction}
                      onChange={(e) => setBuyDetails(prev => ({ ...prev, mortgageInterestDeduction: e.target.checked }))}
                      className="mr-2"
                    />
                    <span className="text-sm text-gray-700">Mortgage Interest Deduction</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-2">
            {/* Comparison Summary */}
            <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Comparison Summary</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-red-50 rounded-lg">
                    <span className="text-gray-700">Total Rent Cost:</span>
                    <span className="font-semibold text-lg text-red-600">₹{comparison.totalRentCost.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
                    <span className="text-gray-700">Total Buy Cost:</span>
                    <span className="font-semibold text-lg text-blue-600">₹{comparison.totalBuyCost.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg">
                    <span className="text-gray-700">Net Buy Cost:</span>
                    <span className="font-semibold text-lg text-green-600">₹{comparison.netBuyCost.toLocaleString()}</span>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-purple-50 rounded-lg">
                    <span className="text-gray-700">Break-even Year:</span>
                    <span className="font-semibold text-lg text-purple-600">{comparison.breakEvenYear} years</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 bg-indigo-50 rounded-lg">
                    <span className="text-gray-700">Break-even Month:</span>
                    <span className="font-semibold text-lg text-indigo-600">{comparison.breakEvenMonth} months</span>
                  </div>
                  
                  <div className={`flex justify-between items-center p-4 rounded-lg ${getRecommendationColor(comparison.recommendation)}`}>
                    <span className="text-gray-700">Recommendation:</span>
                    <span className="font-semibold text-lg">{comparison.recommendation.toUpperCase()}</span>
                  </div>
                </div>
              </div>

              {/* Financial Breakdown */}
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
                <h4 className="font-medium text-gray-900 mb-2">Financial Breakdown:</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-lg font-semibold text-gray-900">₹{comparison.rentSavings.toLocaleString()}</div>
                    <div className="text-sm text-gray-600">Rent Savings</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-gray-900">₹{comparison.buyEquity.toLocaleString()}</div>
                    <div className="text-sm text-gray-600">Buy Equity</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-gray-900">₹{comparison.taxSavings.toLocaleString()}</div>
                    <div className="text-sm text-gray-600">Tax Savings</div>
                  </div>
                </div>
              </div>

              {/* Recommendations */}
              {comparison.reasoning.length > 0 && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-medium text-blue-900 mb-2">Analysis:</h4>
                  <ul className="space-y-1">
                    {comparison.reasoning.map((reason, index) => (
                      <li key={index} className="text-sm text-blue-800 flex items-start">
                        <span className="text-blue-500 mr-2">•</span>
                        {reason}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Charts */}
            <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
              <div className="flex space-x-4 mb-6">
                <button
                  onClick={() => setActiveChart('comparison')}
                  className={`px-4 py-2 rounded-lg ${
                    activeChart === 'comparison' 
                      ? 'bg-blue-500 text-white' 
                      : 'bg-gray-200 text-gray-700'
                  }`}
                >
                  Cost Comparison
                </button>
                <button
                  onClick={() => setActiveChart('breakdown')}
                  className={`px-4 py-2 rounded-lg ${
                    activeChart === 'breakdown' 
                      ? 'bg-blue-500 text-white' 
                      : 'bg-gray-200 text-gray-700'
                  }`}
                >
                  Financial Breakdown
                </button>
                <button
                  onClick={() => setActiveChart('timeline')}
                  className={`px-4 py-2 rounded-lg ${
                    activeChart === 'timeline' 
                      ? 'bg-blue-500 text-white' 
                      : 'bg-gray-200 text-gray-700'
                  }`}
                >
                  Annual Timeline
                </button>
              </div>

              <div className="h-80">
                {activeChart === 'comparison' && (
                  <Line 
                    data={comparisonChartData}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: {
                        legend: { position: 'top' },
                        title: { display: true, text: 'Cumulative Cost Comparison' }
                      },
                      scales: {
                        y: {
                          beginAtZero: true,
                          ticks: {
                            callback: function(value) {
                              return '₹' + (Number(value) / 1000000).toFixed(1) + 'M';
                            }
                          }
                        }
                      }
                    }}
                  />
                )}
                {activeChart === 'breakdown' && (
                  <Doughnut 
                    data={breakdownChartData}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: {
                        legend: { position: 'top' },
                        title: { display: true, text: 'Financial Breakdown' }
                      }
                    }}
                  />
                )}
                {activeChart === 'timeline' && (
                  <Bar 
                    data={timelineChartData}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: {
                        legend: { position: 'top' },
                        title: { display: true, text: 'Annual Costs Timeline' }
                      },
                      scales: {
                        y: {
                          beginAtZero: true,
                          ticks: {
                            callback: function(value) {
                              return '₹' + (Number(value) / 1000).toFixed(0) + 'K';
                            }
                          }
                        }
                      }
                    }}
                  />
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => copyToClipboard(generateSummary(), 'summary')}
                  className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                  {copied === 'summary' ? 'Copied!' : 'Copy Summary'}
                </button>
                <button
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                >
                  {showAdvanced ? 'Hide' : 'Show'} Detailed Breakdown
                </button>
              </div>
            </div>

            {/* Detailed Breakdown */}
            {showAdvanced && (
              <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Detailed Financial Breakdown</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="bg-red-50 p-4 rounded-lg">
                      <h4 className="font-medium text-red-900 mb-2">Rent Costs</h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span>Total Rent Payments:</span>
                          <span>₹{comparison.totalRentCost.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Utilities & Insurance:</span>
                          <span>₹{(rentDetails.utilities + rentDetails.rentersInsurance) * 12 * analysisPeriod}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-green-50 p-4 rounded-lg">
                      <h4 className="font-medium text-green-900 mb-2">Buy Benefits</h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span>Home Equity:</span>
                          <span>₹{comparison.buyEquity.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Tax Savings:</span>
                          <span>₹{comparison.taxSavings.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Appreciation:</span>
                          <span>₹{comparison.appreciationValue.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h4 className="font-medium text-blue-900 mb-2">Buy Costs</h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span>Down Payment:</span>
                          <span>₹{buyDetails.downPayment.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Closing Costs:</span>
                          <span>₹{buyDetails.closingCosts.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Maintenance:</span>
                          <span>₹{comparison.maintenanceCosts.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Opportunity Cost:</span>
                          <span>₹{comparison.opportunityCost.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-purple-50 p-4 rounded-lg">
                      <h4 className="font-medium text-purple-900 mb-2">Key Metrics</h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span>Down Payment %:</span>
                          <span>{((buyDetails.downPayment / buyDetails.homePrice) * 100).toFixed(1)}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Monthly Mortgage:</span>
                          <span>₹{calculateEMI(buyDetails.loanAmount, buyDetails.interestRate, buyDetails.loanTerm).toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Total Savings:</span>
                          <span>₹{Math.abs(comparison.rentSavings).toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* FAQ Section */}
        <ToolFAQ faqs={tool?.faqs || []} />
      </div>
    </div>
  );
} 