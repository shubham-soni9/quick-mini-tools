"use client";

import { useState, useEffect } from 'react';
import ToolFAQ from './ToolFAQ';
import { getToolById } from '../tools-categories';

interface ReverseMortgageDetails {
  homeValue: number;
  borrowerAge: number;
  coBorrowerAge: number;
  hasCoBorrower: boolean;
  interestRate: number;
  loanType: 'lump-sum' | 'monthly' | 'line-of-credit' | 'tenure';
  principalLimit: number;
  availableEquity: number;
  maxLoanAmount: number;
  monthlyPayment: number;
  totalInterest: number;
  loanBalance: number;
  remainingEquity: number;
}

export default function ReverseMortgageCalculator() {
  const [details, setDetails] = useState<ReverseMortgageDetails>({
    homeValue: 500000,
    borrowerAge: 65,
    coBorrowerAge: 65,
    hasCoBorrower: false,
    interestRate: 5.5,
    loanType: 'monthly',
    principalLimit: 0,
    availableEquity: 0,
    maxLoanAmount: 0,
    monthlyPayment: 0,
    totalInterest: 0,
    loanBalance: 0,
    remainingEquity: 0,
  });

  // Calculate reverse mortgage details
  const calculateReverseMortgage = () => {
    const homeValue = details.homeValue;
    const borrowerAge = details.borrowerAge;
    const coBorrowerAge = details.coBorrowerAge;
    const interestRate = details.interestRate / 100;
    
    // Principal limit factor (simplified calculation based on age and interest rate)
    // In reality, this is determined by HUD tables
    let principalLimitFactor = 0;
    const youngestBorrower = details.hasCoBorrower ? Math.min(borrowerAge, coBorrowerAge) : borrowerAge;
    
    if (youngestBorrower >= 62) {
      // Simplified principal limit factor calculation
      // In reality, this varies by age and interest rate
      principalLimitFactor = 0.5 + (youngestBorrower - 62) * 0.01;
      principalLimitFactor = Math.min(principalLimitFactor, 0.8); // Cap at 80%
    }
    
    // Principal limit (maximum loan amount)
    const principalLimit = homeValue * principalLimitFactor;
    
    // Available equity (typically 50-60% of home value)
    const availableEquity = homeValue * 0.55;
    
    // Maximum loan amount (lesser of principal limit or available equity)
    const maxLoanAmount = Math.min(principalLimit, availableEquity);
    
    // Calculate payments based on loan type
    let monthlyPayment = 0;
    let totalInterest = 0;
    let loanBalance = 0;
    
    switch (details.loanType) {
      case 'lump-sum':
        monthlyPayment = 0;
        loanBalance = maxLoanAmount;
        break;
      case 'monthly':
        // Monthly payment for life (simplified calculation)
        const lifeExpectancy = Math.max(90 - youngestBorrower, 10);
        const monthlyRate = interestRate / 12;
        const totalMonths = lifeExpectancy * 12;
        
        if (monthlyRate > 0) {
          monthlyPayment = (maxLoanAmount * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / 
                          (Math.pow(1 + monthlyRate, totalMonths) - 1);
        } else {
          monthlyPayment = maxLoanAmount / totalMonths;
        }
        loanBalance = maxLoanAmount;
        break;
      case 'line-of-credit':
        monthlyPayment = 0;
        loanBalance = 0; // Starts at 0, grows as used
        break;
      case 'tenure':
        // Fixed monthly payment for life
        const tenureLifeExpectancy = Math.max(95 - youngestBorrower, 15);
        monthlyPayment = maxLoanAmount / (tenureLifeExpectancy * 12);
        loanBalance = maxLoanAmount;
        break;
    }
    
    // Calculate total interest (simplified)
    const yearsToRepay = Math.max(95 - youngestBorrower, 10);
    totalInterest = loanBalance * interestRate * yearsToRepay;
    
    // Remaining equity
    const remainingEquity = homeValue - loanBalance - totalInterest;

    setDetails(prev => ({
      ...prev,
      principalLimit: Math.round(principalLimit * 100) / 100,
      availableEquity: Math.round(availableEquity * 100) / 100,
      maxLoanAmount: Math.round(maxLoanAmount * 100) / 100,
      monthlyPayment: Math.round(monthlyPayment * 100) / 100,
      totalInterest: Math.round(totalInterest * 100) / 100,
      loanBalance: Math.round(loanBalance * 100) / 100,
      remainingEquity: Math.round(remainingEquity * 100) / 100,
    }));
  };

  // Auto-calculate when inputs change
  useEffect(() => {
    calculateReverseMortgage();
  }, [details.homeValue, details.borrowerAge, details.coBorrowerAge, details.hasCoBorrower, details.interestRate, details.loanType]);

  const tool = getToolById('reverse-mortgage-calculator');

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Reverse Mortgage Calculator
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Calculate how much money seniors can receive from a reverse mortgage
            </p>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Home Value (₹)</span>
              </label>
              <input
                type="number"
                value={details.homeValue}
                onChange={(e) => setDetails({ ...details, homeValue: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                step="10000"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Borrower Age</span>
              </label>
              <input
                type="number"
                value={details.borrowerAge}
                onChange={(e) => setDetails({ ...details, borrowerAge: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="62"
                max="100"
                step="1"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Has Co-Borrower?</span>
              </label>
              <input
                type="checkbox"
                checked={details.hasCoBorrower}
                onChange={(e) => setDetails({ ...details, hasCoBorrower: e.target.checked })}
                className="checkbox checkbox-primary"
              />
            </div>

            {details.hasCoBorrower && (
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Co-Borrower Age</span>
                </label>
                <input
                  type="number"
                  value={details.coBorrowerAge}
                  onChange={(e) => setDetails({ ...details, coBorrowerAge: Number(e.target.value) })}
                  className="input input-bordered w-full"
                  min="62"
                  max="100"
                  step="1"
                />
              </div>
            )}

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Interest Rate (%)</span>
              </label>
              <input
                type="number"
                value={details.interestRate}
                onChange={(e) => setDetails({ ...details, interestRate: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                max="20"
                step="0.1"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Loan Type</span>
              </label>
              <select
                value={details.loanType}
                onChange={(e) => setDetails({ ...details, loanType: e.target.value as any })}
                className="select select-bordered w-full"
              >
                <option value="lump-sum">Lump Sum</option>
                <option value="monthly">Monthly Payment</option>
                <option value="line-of-credit">Line of Credit</option>
                <option value="tenure">Tenure (Fixed Monthly)</option>
              </select>
            </div>
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Reverse Mortgage Analysis</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Home Value:</span>
                  <span className="font-bold text-lg text-primary">₹{details.homeValue.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Youngest Borrower Age:</span>
                  <span className="font-semibold">
                    {details.hasCoBorrower ? Math.min(details.borrowerAge, details.coBorrowerAge) : details.borrowerAge} years
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Interest Rate:</span>
                  <span className="font-semibold">{details.interestRate}%</span>
                </div>
                <div className="divider"></div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Principal Limit:</span>
                  <span className="font-semibold text-info">₹{details.principalLimit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Available Equity:</span>
                  <span className="font-semibold text-success">₹{details.availableEquity.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Maximum Loan Amount:</span>
                  <span className="font-bold text-lg text-primary">₹{details.maxLoanAmount.toLocaleString()}</span>
                </div>
                {details.loanType !== 'lump-sum' && details.loanType !== 'line-of-credit' && (
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Monthly Payment:</span>
                    <span className="font-semibold text-success">₹{details.monthlyPayment.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Initial Loan Balance:</span>
                  <span className="font-semibold text-warning">₹{details.loanBalance.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Estimated Total Interest:</span>
                  <span className="font-semibold text-error">₹{details.totalInterest.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Remaining Equity:</span>
                  <span className={`font-semibold ${details.remainingEquity >= 0 ? 'text-success' : 'text-error'}`}>
                    ₹{details.remainingEquity.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About Reverse Mortgages</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              A reverse mortgage allows seniors (62+) to borrow against their home equity without making monthly payments. The loan is repaid when the borrower moves out, sells the home, or passes away. It's designed to provide income for seniors while allowing them to stay in their home.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Loan Types:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Lump Sum: One-time payment</li>
                  <li>• Monthly: Regular monthly payments</li>
                  <li>• Line of Credit: Draw as needed</li>
                  <li>• Tenure: Fixed monthly for life</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Key Requirements:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Minimum age: 62 years</li>
                  <li>• Must own home outright or have significant equity</li>
                  <li>• Must live in home as primary residence</li>
                  <li>• Must maintain property and pay taxes/insurance</li>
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