"use client";

import { useState, useEffect } from 'react';
import ToolFAQ from './ToolFAQ';
import { getToolById } from '../tools-categories';

interface ROIDetails {
  initialInvestment: number;
  finalValue: number;
  additionalCosts: number;
  timePeriod: number;
  timeUnit: 'years' | 'months' | 'days';
  roi: number;
  totalReturn: number;
  netProfit: number;
  annualizedROI: number;
  paybackPeriod: number;
  breakEvenPoint: number;
}

export default function ROICalculator() {
  const [details, setDetails] = useState<ROIDetails>({
    initialInvestment: 100000,
    finalValue: 120000,
    additionalCosts: 5000,
    timePeriod: 2,
    timeUnit: 'years',
    roi: 0,
    totalReturn: 0,
    netProfit: 0,
    annualizedROI: 0,
    paybackPeriod: 0,
    breakEvenPoint: 0,
  });

  // Calculate ROI and related metrics
  const calculateROI = () => {
    const initialInv = details.initialInvestment;
    const finalVal = details.finalValue;
    const additionalCosts = details.additionalCosts;
    
    // Convert time period to years for calculations
    let timeInYears = details.timePeriod;
    if (details.timeUnit === 'months') timeInYears = details.timePeriod / 12;
    if (details.timeUnit === 'days') timeInYears = details.timePeriod / 365;

    // Total investment cost
    const totalInvestment = initialInv + additionalCosts;
    
    // Net profit
    const netProfit = finalVal - totalInvestment;
    
    // Total return (percentage)
    const totalReturn = ((finalVal - totalInvestment) / totalInvestment) * 100;
    
    // ROI (percentage)
    const roi = ((finalVal - totalInvestment) / totalInvestment) * 100;
    
    // Annualized ROI
    const annualizedROI = timeInYears > 0 ? (Math.pow(1 + roi / 100, 1 / timeInYears) - 1) * 100 : 0;
    
    // Payback period (time to recover initial investment)
    const paybackPeriod = netProfit > 0 ? totalInvestment / (netProfit / timeInYears) : Infinity;
    
    // Break-even point (final value needed to break even)
    const breakEvenPoint = totalInvestment;

    setDetails(prev => ({
      ...prev,
      roi: Math.round(roi * 100) / 100,
      totalReturn: Math.round(totalReturn * 100) / 100,
      netProfit: Math.round(netProfit * 100) / 100,
      annualizedROI: Math.round(annualizedROI * 100) / 100,
      paybackPeriod: Math.round(paybackPeriod * 100) / 100,
      breakEvenPoint: Math.round(breakEvenPoint * 100) / 100,
    }));
  };

  // Auto-calculate when inputs change
  useEffect(() => {
    calculateROI();
  }, [details.initialInvestment, details.finalValue, details.additionalCosts, details.timePeriod, details.timeUnit]);

  const tool = getToolById('roi-calculator-return-on-investment');

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                ROI Calculator (Return on Investment)
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Measure return percentage relative to investment cost with time period analysis
            </p>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Initial Investment (₹)</span>
              </label>
              <input
                type="number"
                value={details.initialInvestment}
                onChange={(e) => setDetails({ ...details, initialInvestment: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                step="1000"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Final Value (₹)</span>
              </label>
              <input
                type="number"
                value={details.finalValue}
                onChange={(e) => setDetails({ ...details, finalValue: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                step="1000"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Additional Costs (₹)</span>
              </label>
              <input
                type="number"
                value={details.additionalCosts}
                onChange={(e) => setDetails({ ...details, additionalCosts: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                step="1000"
                placeholder="Fees, taxes, maintenance, etc."
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Time Period</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={details.timePeriod}
                  onChange={(e) => setDetails({ ...details, timePeriod: Number(e.target.value) })}
                  className="input input-bordered flex-1"
                  min="0"
                  step="1"
                />
                <select
                  value={details.timeUnit}
                  onChange={(e) => setDetails({ ...details, timeUnit: e.target.value as 'years' | 'months' | 'days' })}
                  className="select select-bordered"
                >
                  <option value="years">Years</option>
                  <option value="months">Months</option>
                  <option value="days">Days</option>
                </select>
              </div>
            </div>
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">ROI Analysis</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Initial Investment:</span>
                  <span className="font-bold text-lg text-primary">₹{details.initialInvestment.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Final Value:</span>
                  <span className="font-semibold">₹{details.finalValue.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Additional Costs:</span>
                  <span className="font-semibold text-error">₹{details.additionalCosts.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Time Period:</span>
                  <span className="font-semibold">
                    {details.timePeriod} {details.timeUnit}
                  </span>
                </div>
                <div className="divider"></div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Net Profit/Loss:</span>
                  <span className={`font-semibold ${details.netProfit >= 0 ? 'text-success' : 'text-error'}`}>
                    ₹{details.netProfit.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">ROI:</span>
                  <span className={`font-bold text-lg ${details.roi >= 0 ? 'text-success' : 'text-error'}`}>
                    {details.roi.toFixed(2)}%
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Annualized ROI:</span>
                  <span className={`font-semibold ${details.annualizedROI >= 0 ? 'text-success' : 'text-error'}`}>
                    {details.annualizedROI.toFixed(2)}% p.a.
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Payback Period:</span>
                  <span className="font-semibold">
                    {details.paybackPeriod === Infinity ? 'Never' : `${details.paybackPeriod.toFixed(1)} ${details.timeUnit}`}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Break-even Point:</span>
                  <span className="font-semibold text-warning">₹{details.breakEvenPoint.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About ROI Calculation</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Return on Investment (ROI) measures the efficiency of an investment by comparing the return to the cost. It helps evaluate the profitability of different investment opportunities and is expressed as a percentage.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Key Metrics:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• ROI: (Net Profit / Total Investment) × 100</li>
                  <li>• Annualized ROI: Compound annual growth rate</li>
                  <li>• Payback Period: Time to recover investment</li>
                  <li>• Break-even Point: Value needed to break even</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Interpretation:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Positive ROI: Profitable investment</li>
                  <li>• Negative ROI: Loss-making investment</li>
                  <li>• Higher ROI: Better investment opportunity</li>
                  <li>• Compare with risk-free rates for context</li>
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