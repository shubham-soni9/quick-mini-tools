"use client";

import { useState, useEffect } from 'react';
import ToolFAQ from './ToolFAQ';
import { getToolById } from '../tools-categories';

interface CapitalGainsDetails {
  assetType: 'stocks' | 'crypto' | 'property' | 'mutual-funds' | 'bonds' | 'gold';
  buyPrice: number;
  sellPrice: number;
  quantity: number;
  buyDate: string;
  sellDate: string;
  holdingPeriod: number;
  isLongTerm: boolean;
  capitalGain: number;
  capitalLoss: number;
  netGain: number;
  taxRate: number;
  taxAmount: number;
  netAmount: number;
  indexedCost: number;
  indexedGain: number;
  indexedTax: number;
}

export default function CapitalGainsTaxCalculator() {
  const [gainsDetails, setGainsDetails] = useState<CapitalGainsDetails>({
    assetType: 'stocks',
    buyPrice: 1000,
    sellPrice: 1500,
    quantity: 100,
    buyDate: '2023-01-01',
    sellDate: '2024-01-01',
    holdingPeriod: 0,
    isLongTerm: false,
    capitalGain: 0,
    capitalLoss: 0,
    netGain: 0,
    taxRate: 0,
    taxAmount: 0,
    netAmount: 0,
    indexedCost: 0,
    indexedGain: 0,
    indexedTax: 0
  });

  const [annualIncome, setAnnualIncome] = useState<number>(800000);
  const [copied, setCopied] = useState<null | 'summary'>(null);

  // Long-term holding periods for different assets
  const longTermPeriods = {
    stocks: 365,
    mutual_funds: 365,
    bonds: 365,
    crypto: 1095,
    property: 1095,
    gold: 1095
  };

  // Calculate holding period in days
  const calculateHoldingPeriod = (buyDate: string, sellDate: string): number => {
    const buy = new Date(buyDate);
    const sell = new Date(sellDate);
    const diffTime = Math.abs(sell.getTime() - buy.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  // Determine if it's long-term capital gains
  const isLongTermGains = (assetType: string, holdingPeriod: number): boolean => {
    const requiredPeriod = longTermPeriods[assetType as keyof typeof longTermPeriods] || 365;
    return holdingPeriod >= requiredPeriod;
  };

  // Get tax rate based on asset type and holding period
  const getTaxRate = (assetType: string, isLongTerm: boolean, annualIncome: number): number => {
    if (isLongTerm) {
      switch (assetType) {
        case 'stocks':
        case 'mutual-funds':
          return 10;
        case 'property':
          return 20;
        case 'crypto':
          return 30;
        case 'bonds':
        case 'gold':
          return 20;
        default:
          return 20;
      }
    } else {
      // Short-term capital gains are taxed as per income tax slabs
      if (annualIncome <= 300000) return 0;
      if (annualIncome <= 600000) return 5;
      if (annualIncome <= 900000) return 10;
      if (annualIncome <= 1200000) return 15;
      if (annualIncome <= 1500000) return 20;
      return 30;
    }
  };

  // Calculate indexed cost for long-term assets
  const calculateIndexedCost = (buyDate: string, sellDate: string, buyPrice: number): number => {
    const buyYear = new Date(buyDate).getFullYear();
    const sellYear = new Date(sellDate).getFullYear();
    
    // Simplified CII values
    const buyCII = 100 + (buyYear - 2001) * 10;
    const sellCII = 100 + (sellYear - 2001) * 10;
    
    return (buyPrice * sellCII) / buyCII;
  };

  // Calculate capital gains
  const calculateCapitalGains = () => {
    const holdingPeriodDays = calculateHoldingPeriod(gainsDetails.buyDate, gainsDetails.sellDate);
    const isLongTerm = isLongTermGains(gainsDetails.assetType, holdingPeriodDays);
    
    const totalBuyValue = gainsDetails.buyPrice * gainsDetails.quantity;
    const totalSellValue = gainsDetails.sellPrice * gainsDetails.quantity;
    
    let capitalGain = 0;
    let capitalLoss = 0;
    let indexedCost = totalBuyValue;
    let indexedGain = 0;
    
    if (totalSellValue > totalBuyValue) {
      capitalGain = totalSellValue - totalBuyValue;
      
      if (isLongTerm && ['property', 'bonds', 'gold'].includes(gainsDetails.assetType)) {
        indexedCost = calculateIndexedCost(gainsDetails.buyDate, gainsDetails.sellDate, totalBuyValue);
        indexedGain = totalSellValue - indexedCost;
      }
    } else {
      capitalLoss = totalBuyValue - totalSellValue;
    }
    
    const netGain = capitalGain - capitalLoss;
    const taxRate = getTaxRate(gainsDetails.assetType, isLongTerm, annualIncome);
    
    let taxAmount = 0;
    let indexedTax = 0;
    
    if (netGain > 0) {
      if (isLongTerm && ['property', 'bonds', 'gold'].includes(gainsDetails.assetType)) {
        indexedTax = Math.max(0, indexedGain * (taxRate / 100));
        taxAmount = indexedTax;
      } else {
        taxAmount = netGain * (taxRate / 100);
      }
    }
    
    const netAmount = totalSellValue - taxAmount;
    
    setGainsDetails(prev => ({
      ...prev,
      holdingPeriod: holdingPeriodDays,
      isLongTerm,
      capitalGain,
      capitalLoss,
      netGain,
      taxRate,
      taxAmount,
      netAmount,
      indexedCost,
      indexedGain,
      indexedTax
    }));
  };

  // Auto-calculate when inputs change
  useEffect(() => {
    calculateCapitalGains();
  }, [gainsDetails.buyPrice, gainsDetails.sellPrice, gainsDetails.quantity, gainsDetails.buyDate, gainsDetails.sellDate, gainsDetails.assetType, annualIncome]);

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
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
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
                <h2 className="card-title text-sm md:text-xl font-bold text-base-content">
                  Capital Gains Tax Calculator
                </h2>
              </div>
              <div className="flex flex-wrap gap-1 sm:gap-2 min-w-0 flex-shrink-0">
                <button
                  onClick={() => copyToClipboard(
                    `Asset Type: ${gainsDetails.assetType}\nBuy Price: Rs.${gainsDetails.buyPrice}\nSell Price: Rs.${gainsDetails.sellPrice}\nQuantity: ${gainsDetails.quantity}\nHolding Period: ${gainsDetails.holdingPeriod} days\nCapital Gain: Rs.${gainsDetails.capitalGain.toLocaleString()}\nTax Amount: Rs.${gainsDetails.taxAmount.toLocaleString()}\nNet Amount: Rs.${gainsDetails.netAmount.toLocaleString()}`,
                    'summary'
                  )}
                  disabled={gainsDetails.netGain === 0}
                  className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  <span className="hidden sm:inline">Copy Summary</span>
                </button>
              </div>
            </div>
            
            {/* Description below title and buttons */}
            <p className="text-sm text-base-content/70">
              Calculate taxes on gains from stocks, crypto, or property investments
            </p>

            {/* Asset Type */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Asset Type</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <select
                value={gainsDetails.assetType}
                onChange={(e) => setGainsDetails({ ...gainsDetails, assetType: e.target.value as any })}
                className="select select-bordered w-full"
              >
                <option value="stocks">Stocks</option>
                <option value="crypto">Cryptocurrency</option>
                <option value="property">Property</option>
                <option value="mutual-funds">Mutual Funds</option>
                <option value="bonds">Bonds</option>
                <option value="gold">Gold</option>
              </select>
            </div>

            {/* Buy Price */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Buy Price (Rs.)</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={gainsDetails.buyPrice}
                onChange={(e) => setGainsDetails({ ...gainsDetails, buyPrice: Number(e.target.value) })}
                placeholder="Enter buy price per unit"
                className="input input-bordered w-full"
                min="0"
                step="0.01"
              />
            </div>

            {/* Sell Price */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Sell Price (Rs.)</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={gainsDetails.sellPrice}
                onChange={(e) => setGainsDetails({ ...gainsDetails, sellPrice: Number(e.target.value) })}
                placeholder="Enter sell price per unit"
                className="input input-bordered w-full"
                min="0"
                step="0.01"
              />
            </div>

            {/* Quantity */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Quantity</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={gainsDetails.quantity}
                onChange={(e) => setGainsDetails({ ...gainsDetails, quantity: Number(e.target.value) })}
                placeholder="Enter quantity"
                className="input input-bordered w-full"
                min="1"
                step="1"
              />
            </div>

            {/* Buy Date */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Buy Date</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="date"
                value={gainsDetails.buyDate}
                onChange={(e) => setGainsDetails({ ...gainsDetails, buyDate: e.target.value })}
                className="input input-bordered w-full"
              />
            </div>

            {/* Sell Date */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Sell Date</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="date"
                value={gainsDetails.sellDate}
                onChange={(e) => setGainsDetails({ ...gainsDetails, sellDate: e.target.value })}
                className="input input-bordered w-full"
              />
            </div>

            {/* Annual Income */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Annual Income (Rs.)</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={annualIncome}
                onChange={(e) => setAnnualIncome(Number(e.target.value))}
                placeholder="Enter annual income"
                className="input input-bordered w-full"
                min="0"
                step="1000"
              />
            </div>
          </div>
        </div>

        {/* Results Section - Right Side */}
        <div className="space-y-3">
          {/* Capital Gains Summary */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Capital Gains Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Total Buy Value:</span>
                  <span className="font-semibold">Rs.{(gainsDetails.buyPrice * gainsDetails.quantity).toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Total Sell Value:</span>
                  <span className="font-semibold">Rs.{(gainsDetails.sellPrice * gainsDetails.quantity).toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Holding Period:</span>
                  <span className="font-semibold">
                    {gainsDetails.holdingPeriod} days
                    <span className={`ml-2 badge ${gainsDetails.isLongTerm ? 'badge-success' : 'badge-warning'}`}>
                      {gainsDetails.isLongTerm ? 'Long Term' : 'Short Term'}
                    </span>
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Capital Gain:</span>
                  <span className="font-semibold text-success">Rs.{gainsDetails.capitalGain.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Capital Loss:</span>
                  <span className="font-semibold text-error">Rs.{gainsDetails.capitalLoss.toLocaleString()}</span>
                </div>
                <div className="divider"></div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Net Gain/Loss:</span>
                  <span className={`font-bold text-lg ${gainsDetails.netGain >= 0 ? 'text-success' : 'text-error'}`}>
                    Rs.{gainsDetails.netGain.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Tax Rate:</span>
                  <span className="font-semibold">{gainsDetails.taxRate}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Tax Amount:</span>
                  <span className="font-semibold text-error">Rs.{gainsDetails.taxAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Net Amount After Tax:</span>
                  <span className="font-bold text-lg text-primary">Rs.{gainsDetails.netAmount.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Indexation Details (for long-term assets) */}
          {gainsDetails.isLongTerm && ['property', 'bonds', 'gold'].includes(gainsDetails.assetType) && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Indexation Details</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Original Cost:</span>
                    <span className="font-semibold">Rs.{(gainsDetails.buyPrice * gainsDetails.quantity).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Indexed Cost:</span>
                    <span className="font-semibold">Rs.{gainsDetails.indexedCost.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Indexed Gain:</span>
                    <span className="font-semibold text-success">Rs.{gainsDetails.indexedGain.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Tax on Indexed Gain:</span>
                    <span className="font-semibold text-error">Rs.{gainsDetails.indexedTax.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* About Capital Gains Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">
            About Capital Gains Tax
          </h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Capital gains tax is levied on profits from the sale of capital assets like stocks, property, and investments. 
              The tax rate depends on the type of asset and holding period, with different rules for short-term and long-term gains.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Short-term Capital Gains:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Stocks/Mutual Funds: &lt; 1 year</li>
                  <li>• Property/Bonds/Gold: &lt; 3 years</li>
                  <li>• Crypto: &lt; 3 years</li>
                  <li>• Taxed as per income tax slabs</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Long-term Capital Gains:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Stocks/Mutual Funds: 10% (no indexation)</li>
                  <li>• Property/Bonds/Gold: 20% (with indexation)</li>
                  <li>• Crypto: 30% (no indexation)</li>
                  <li>• Indexation reduces tax burden</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <ToolFAQ faqs={getToolById('capital-gains-tax-calculator')?.faqs || []} />
    </div>
  );
} 