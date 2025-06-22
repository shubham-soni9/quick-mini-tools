"use client";

import { useState, useEffect } from 'react';
import ToolFAQ from './ToolFAQ';
import { getToolById } from '../tools-categories';

interface InflationAdjustedDetails {
  initialInvestment: number;
  finalValue: number;
  investmentPeriod: number;
  periodUnit: 'years' | 'months';
  inflationRate: number;
  nominalReturn: number;
  realReturn: number;
  inflationAdjustedValue: number;
  purchasingPowerLoss: number;
  realGrowthRate: number;
}

export default function InflationAdjustedReturnCalculator() {
  const [details, setDetails] = useState<InflationAdjustedDetails>({
    initialInvestment: 100000,
    finalValue: 120000,
    investmentPeriod: 5,
    periodUnit: 'years',
    inflationRate: 3,
    nominalReturn: 0,
    realReturn: 0,
    inflationAdjustedValue: 0,
    purchasingPowerLoss: 0,
    realGrowthRate: 0,
  });

  // Calculate inflation-adjusted returns
  const calculateInflationAdjustedReturns = () => {
    let period = details.investmentPeriod;
    if (details.periodUnit === 'months') period = period / 12;
    
    const P = details.initialInvestment;
    const FV = details.finalValue;
    const r = details.inflationRate / 100;
    const t = period;

    // Nominal return (percentage)
    const nominalReturnPercent = ((FV - P) / P) * 100;
    
    // Nominal return (amount)
    const nominalReturn = FV - P;
    
    // Inflation-adjusted final value
    const inflationAdjustedValue = FV / Math.pow(1 + r, t);
    
    // Real return (amount)
    const realReturn = inflationAdjustedValue - P;
    
    // Real return (percentage)
    const realReturnPercent = (realReturn / P) * 100;
    
    // Purchasing power loss
    const purchasingPowerLoss = FV - inflationAdjustedValue;
    
    // Real growth rate (annualized)
    const realGrowthRate = (Math.pow(FV / P, 1 / t) - 1) * 100 - details.inflationRate;

    setDetails(prev => ({
      ...prev,
      nominalReturn: Math.round(nominalReturn * 100) / 100,
      realReturn: Math.round(realReturn * 100) / 100,
      inflationAdjustedValue: Math.round(inflationAdjustedValue * 100) / 100,
      purchasingPowerLoss: Math.round(purchasingPowerLoss * 100) / 100,
      realGrowthRate: Math.round(realGrowthRate * 100) / 100,
    }));
  };

  // Auto-calculate when inputs change
  useEffect(() => {
    calculateInflationAdjustedReturns();
  }, [details.initialInvestment, details.finalValue, details.investmentPeriod, details.periodUnit, details.inflationRate]);

  const tool = getToolById('inflation-adjusted-return-calculator');

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Inflation-Adjusted Return Calculator
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Find real return on investment after adjusting for inflation and purchasing power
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
                <span className="label-text font-medium text-base-content">Investment Period</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={details.investmentPeriod}
                  onChange={(e) => setDetails({ ...details, investmentPeriod: Number(e.target.value) })}
                  className="input input-bordered flex-1"
                  min="0"
                  step="1"
                />
                <select
                  value={details.periodUnit}
                  onChange={(e) => setDetails({ ...details, periodUnit: e.target.value as 'years' | 'months' })}
                  className="select select-bordered"
                >
                  <option value="years">Years</option>
                  <option value="months">Months</option>
                </select>
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Annual Inflation Rate (%)</span>
              </label>
              <input
                type="number"
                value={details.inflationRate}
                onChange={(e) => setDetails({ ...details, inflationRate: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                max="50"
                step="0.1"
              />
            </div>
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Results</h3>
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
                  <span className="text-base-content/70">Investment Period:</span>
                  <span className="font-semibold">
                    {details.investmentPeriod} {details.periodUnit}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Inflation Rate:</span>
                  <span className="font-semibold">{details.inflationRate}% p.a.</span>
                </div>
                <div className="divider"></div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Nominal Return:</span>
                  <span className="font-semibold text-success">₹{details.nominalReturn.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Real Return:</span>
                  <span className={`font-semibold ${details.realReturn >= 0 ? 'text-success' : 'text-error'}`}>
                    ₹{details.realReturn.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Inflation-Adjusted Value:</span>
                  <span className="font-semibold text-info">₹{details.inflationAdjustedValue.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Purchasing Power Loss:</span>
                  <span className="font-semibold text-error">₹{details.purchasingPowerLoss.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Real Growth Rate:</span>
                  <span className={`font-bold text-lg ${details.realGrowthRate >= 0 ? 'text-success' : 'text-error'}`}>
                    {details.realGrowthRate.toFixed(2)}% p.a.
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
          <h3 className="card-title text-base">About Inflation-Adjusted Returns</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Inflation-adjusted returns show the real purchasing power of your investment gains. While nominal returns look at absolute gains, real returns account for the erosion of purchasing power due to inflation.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Key Concepts:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Nominal Return: Absolute gain without inflation adjustment</li>
                  <li>• Real Return: Gain adjusted for inflation</li>
                  <li>• Purchasing Power: What your money can actually buy</li>
                  <li>• Real Growth Rate: Annual growth minus inflation</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Formula:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Real Return = Final Value / (1 + Inflation Rate)^Time - Initial Investment</li>
                  <li>• Real Growth Rate = Nominal Growth Rate - Inflation Rate</li>
                  <li>• Inflation-Adjusted Value = Final Value / (1 + Inflation Rate)^Time</li>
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