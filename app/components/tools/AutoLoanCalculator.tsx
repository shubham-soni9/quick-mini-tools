"use client";

import { useState, useEffect } from 'react';
import ToolFAQ from './ToolFAQ';
import { getToolById } from '../tools-categories';

interface LoanDetails {
  carPrice: number;
  downPayment: number;
  tradeInValue: number;
  loanAmount: number;
  interestRate: number;
  tenure: number;
  tenureType: 'years' | 'months';
  emi: number;
  totalInterest: number;
  totalAmount: number;
  processingFee: number;
  processingFeeType: 'percentage' | 'fixed';
  processingFeeAmount: number;
  effectiveRate: number;
  totalCost: number;
}

export default function AutoLoanCalculator() {
  const [loanDetails, setLoanDetails] = useState<LoanDetails>({
    carPrice: 1500000, // 15 lakh - typical car price
    downPayment: 300000, // 20% down payment
    tradeInValue: 0,
    loanAmount: 1200000,
    interestRate: 8.5, // Auto loan rates are typically higher than home loans
    tenure: 5,
    tenureType: 'years',
    emi: 0,
    totalInterest: 0,
    totalAmount: 0,
    processingFee: 1,
    processingFeeType: 'percentage',
    processingFeeAmount: 0,
    effectiveRate: 0,
    totalCost: 0
  });

  // Calculate EMI using the formula: EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)
  const calculateEMI = (principal: number, rate: number, tenure: number): number => {
    const monthlyRate = rate / 12 / 100;
    const totalMonths = tenure;
    
    if (monthlyRate === 0) return principal / totalMonths;
    
    const emi = principal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths) / 
                (Math.pow(1 + monthlyRate, totalMonths) - 1);
    
    return Math.round(emi * 100) / 100;
  };

  // Calculate effective interest rate including processing fees
  const calculateEffectiveRate = (principal: number, totalInterest: number, processingFee: number, tenure: number): number => {
    const totalCost = totalInterest + processingFee;
    const effectiveRate = (totalCost / principal) * (12 / tenure) * 100;
    return Math.round(effectiveRate * 100) / 100;
  };

  // Process loan calculation
  const calculateLoan = () => {
    // Calculate loan amount
    const loanAmount = loanDetails.carPrice - loanDetails.downPayment - loanDetails.tradeInValue;
    
    const tenureInMonths = loanDetails.tenureType === 'years' ? loanDetails.tenure * 12 : loanDetails.tenure;
    const emi = calculateEMI(loanAmount, loanDetails.interestRate, tenureInMonths);
    const totalAmount = emi * tenureInMonths;
    const totalInterest = totalAmount - loanAmount;
    
    const processingFeeAmount = loanDetails.processingFeeType === 'percentage' 
      ? (loanAmount * loanDetails.processingFee / 100)
      : loanDetails.processingFee;
    
    const effectiveRate = calculateEffectiveRate(loanAmount, totalInterest, processingFeeAmount, tenureInMonths);
    const totalCost = loanDetails.carPrice + totalInterest + processingFeeAmount;
    
    setLoanDetails(prev => ({
      ...prev,
      loanAmount,
      emi,
      totalInterest,
      totalAmount,
      processingFeeAmount,
      effectiveRate,
      totalCost
    }));
  };

  // Auto-calculate when inputs change
  useEffect(() => {
    calculateLoan();
  }, [loanDetails.carPrice, loanDetails.downPayment, loanDetails.tradeInValue, loanDetails.interestRate, loanDetails.tenure, loanDetails.tenureType, loanDetails.processingFee, loanDetails.processingFeeType]);

  return (
    <div className="space-y-3 mx-auto">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            {/* Header with title */}
            <div className="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a2 2 0 012-2h4a2 2 0 012 2v4m-6 0V7a2 2 0 012-2h4a2 2 0 012 2v0M8 7v10a2 2 0 002 2h4a2 2 0 002-2V7M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V9a2 2 0 00-2-2h-2" />
              </svg>
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Auto Loan Calculator
              </h2>
            </div>
            
            {/* Description */}
            <p className="text-sm text-base-content/70">
              Calculate monthly car loan payments, total interest, and complete amortization schedule
            </p>

            {/* Car Price */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Car Price (₹)</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={loanDetails.carPrice}
                onChange={(e) => setLoanDetails({ ...loanDetails, carPrice: Number(e.target.value) })}
                placeholder="Enter car price"
                className="input input-bordered w-full"
                min="0"
                step="1000"
              />
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Total cost of the vehicle including taxes and fees
                </span>
              </div>
            </div>

            {/* Down Payment */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Down Payment (₹)</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={loanDetails.downPayment}
                onChange={(e) => setLoanDetails({ ...loanDetails, downPayment: Number(e.target.value) })}
                placeholder="Enter down payment"
                className="input input-bordered w-full"
                min="0"
                max={loanDetails.carPrice}
                step="1000"
              />
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Initial payment you'll make upfront (typically 10-20% of car price)
                </span>
              </div>
            </div>

            {/* Trade-in Value */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Trade-in Value (₹)</span>
                <span className="label-text-alt text-base-content/60">Optional</span>
              </label>
              <input
                type="number"
                value={loanDetails.tradeInValue}
                onChange={(e) => setLoanDetails({ ...loanDetails, tradeInValue: Number(e.target.value) })}
                placeholder="Enter trade-in value"
                className="input input-bordered w-full"
                min="0"
                step="1000"
              />
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Value of your current vehicle if trading in
                </span>
              </div>
            </div>

            {/* Interest Rate */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Interest Rate (% per annum)</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={loanDetails.interestRate}
                onChange={(e) => setLoanDetails({ ...loanDetails, interestRate: Number(e.target.value) })}
                placeholder="Enter interest rate"
                className="input input-bordered w-full"
                min="0"
                max="50"
                step="0.1"
              />
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Annual interest rate charged by the lender
                </span>
              </div>
            </div>

            {/* Tenure */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Loan Tenure</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={loanDetails.tenure}
                  onChange={(e) => setLoanDetails({ ...loanDetails, tenure: Number(e.target.value) })}
                  placeholder="Enter tenure"
                  className="input input-bordered flex-1"
                  min="1"
                  max={loanDetails.tenureType === 'years' ? '8' : '96'}
                />
                <select
                  value={loanDetails.tenureType}
                  onChange={(e) => setLoanDetails({ ...loanDetails, tenureType: e.target.value as 'years' | 'months' })}
                  className="select select-bordered"
                >
                  <option value="years">Years</option>
                  <option value="months">Months</option>
                </select>
              </div>
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Loan repayment period (typically 3-7 years for auto loans)
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Results Section - Right Side */}
        <div className="space-y-3">
          {/* Loan Summary */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Loan Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Monthly EMI:</span>
                  <span className="font-bold text-lg text-primary">₹{loanDetails.emi.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Loan Amount:</span>
                  <span className="font-semibold">₹{loanDetails.loanAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Total Interest:</span>
                  <span className="font-semibold">₹{loanDetails.totalInterest.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Total Amount:</span>
                  <span className="font-semibold">₹{loanDetails.totalAmount.toLocaleString()}</span>
                </div>
                <div className="divider"></div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Total Cost:</span>
                  <span className="font-semibold text-success">₹{loanDetails.totalCost.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Tenure:</span>
                  <span className="font-semibold">
                    {loanDetails.tenure} {loanDetails.tenureType}
                    {loanDetails.tenureType === 'years' && loanDetails.tenure > 1 ? 's' : ''}
                    {loanDetails.tenureType === 'months' && loanDetails.tenure > 1 ? 's' : ''}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Total Payments:</span>
                  <span className="font-semibold">
                    {loanDetails.tenureType === 'years' ? loanDetails.tenure * 12 : loanDetails.tenure} months
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* About Auto Loans Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">
            About Auto Loans
          </h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Auto loans are secured loans specifically designed for purchasing vehicles. The car itself serves as collateral, 
              which typically results in lower interest rates compared to unsecured personal loans. Auto loans are available 
              through banks, credit unions, and dealership financing.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Key Features:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Secured by the vehicle</li>
                  <li>• Lower interest rates than personal loans</li>
                  <li>• Flexible down payment options</li>
                  <li>• Trade-in value consideration</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Considerations:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Vehicle depreciation affects loan-to-value</li>
                  <li>• Processing fees and documentation charges</li>
                  <li>• Prepayment penalties may apply</li>
                  <li>• Insurance requirements</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <ToolFAQ faqs={getToolById('auto-loan-calculator-online')?.faqs || []} />
    </div>
  );
} 