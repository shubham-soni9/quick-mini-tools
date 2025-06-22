"use client";

import { useState, useEffect } from 'react';
import ToolFAQ from './ToolFAQ';
import { getToolById } from '../tools-categories';

interface InterestDetails {
  principal: number;
  rate: number;
  time: number;
  timeUnit: 'years' | 'months';
  compoundFrequency: 'yearly' | 'half-yearly' | 'quarterly' | 'monthly';
  interestType: 'simple' | 'compound';
  simpleInterest: number;
  compoundInterest: number;
  totalAmount: number;
}

const frequencyMap = {
  yearly: 1,
  'half-yearly': 2,
  quarterly: 4,
  monthly: 12,
};

export default function InterestCalculator() {
  const [details, setDetails] = useState<InterestDetails>({
    principal: 100000,
    rate: 8,
    time: 2,
    timeUnit: 'years',
    compoundFrequency: 'yearly',
    interestType: 'simple',
    simpleInterest: 0,
    compoundInterest: 0,
    totalAmount: 0,
  });

  // Calculate interest
  const calculateInterest = () => {
    let time = details.time;
    if (details.timeUnit === 'months') time = time / 12;
    const P = details.principal;
    const R = details.rate;
    const T = time;
    const n = frequencyMap[details.compoundFrequency];

    // Simple Interest
    const SI = (P * R * T) / 100;

    // Compound Interest
    const CI = P * Math.pow(1 + R / (100 * n), n * T) - P;

    setDetails((prev) => ({
      ...prev,
      simpleInterest: Math.round(SI * 100) / 100,
      compoundInterest: Math.round(CI * 100) / 100,
      totalAmount:
        prev.interestType === 'simple'
          ? Math.round((P + SI) * 100) / 100
          : Math.round((P + CI) * 100) / 100,
    }));
  };

  useEffect(() => {
    calculateInterest();
    // eslint-disable-next-line
  }, [details.principal, details.rate, details.time, details.timeUnit, details.compoundFrequency, details.interestType]);

  const tool = getToolById('interest-calculator-simple-compound');

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Interest Calculator (Simple & Compound)
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Compute accrued interest over time using simple or compound interest formulas
            </p>
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Principal Amount (₹)</span>
              </label>
              <input
                type="number"
                value={details.principal}
                onChange={(e) => setDetails({ ...details, principal: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                step="100"
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Interest Rate (% p.a.)</span>
              </label>
              <input
                type="number"
                value={details.rate}
                onChange={(e) => setDetails({ ...details, rate: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                step="0.01"
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Time Period</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={details.time}
                  onChange={(e) => setDetails({ ...details, time: Number(e.target.value) })}
                  className="input input-bordered flex-1"
                  min="0"
                  step="1"
                />
                <select
                  value={details.timeUnit}
                  onChange={(e) => setDetails({ ...details, timeUnit: e.target.value as 'years' | 'months' })}
                  className="select select-bordered"
                >
                  <option value="years">Years</option>
                  <option value="months">Months</option>
                </select>
              </div>
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Interest Type</span>
              </label>
              <select
                value={details.interestType}
                onChange={(e) => setDetails({ ...details, interestType: e.target.value as 'simple' | 'compound' })}
                className="select select-bordered w-full"
              >
                <option value="simple">Simple Interest</option>
                <option value="compound">Compound Interest</option>
              </select>
            </div>
            {details.interestType === 'compound' && (
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Compounding Frequency</span>
                </label>
                <select
                  value={details.compoundFrequency}
                  onChange={(e) => setDetails({ ...details, compoundFrequency: e.target.value as any })}
                  className="select select-bordered w-full"
                >
                  <option value="yearly">Yearly</option>
                  <option value="half-yearly">Half-Yearly</option>
                  <option value="quarterly">Quarterly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>
            )}
          </div>
        </div>
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Results</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Principal:</span>
                  <span className="font-bold text-lg text-primary">₹{details.principal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Interest Rate:</span>
                  <span className="font-semibold">{details.rate}% p.a.</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Time Period:</span>
                  <span className="font-semibold">
                    {details.time} {details.timeUnit}
                  </span>
                </div>
                <div className="divider"></div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Simple Interest:</span>
                  <span className="font-semibold text-success">₹{details.simpleInterest.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Compound Interest:</span>
                  <span className="font-semibold text-info">₹{details.compoundInterest.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Total Amount ({details.interestType === 'simple' ? 'Simple' : 'Compound'}):</span>
                  <span className="font-bold text-lg text-primary">₹{details.totalAmount.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About Interest Calculation</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Simple interest is calculated only on the principal, while compound interest is calculated on principal plus accumulated interest. Compounding frequency can significantly affect the total interest earned or paid.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Simple Interest Formula:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• SI = Principal × Rate × Time / 100</li>
                  <li>• Used for short-term loans, fixed deposits, etc.</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Compound Interest Formula:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• CI = Principal × (1 + Rate/(100×n))<sup>n×Time</sup> - Principal</li>
                  <li>• n = compounding frequency per year</li>
                  <li>• Used for savings, investments, recurring deposits, etc.</li>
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