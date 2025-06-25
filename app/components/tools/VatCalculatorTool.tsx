"use client";

import { useState, useEffect } from "react";
import { getToolById } from "../tools-categories";
import GenericFAQ from "../faqs/GenericFAQ";

interface VatCalculation {
  originalPrice: number;
  vatRate: number;
  vatAmount: number;
  finalPrice: number;
  netPrice: number;
  calculationType: 'add' | 'remove';
}

export default function VatCalculatorTool() {
  const [calculationType, setCalculationType] = useState<'add' | 'remove'>('add');
  const [originalPrice, setOriginalPrice] = useState(1000);
  const [vatRate, setVatRate] = useState(18);
  const [customVatRate, setCustomVatRate] = useState(0);
  const [useCustomRate, setUseCustomRate] = useState(false);
  const [calculation, setCalculation] = useState<VatCalculation>({
    originalPrice: 1000,
    vatRate: 18,
    vatAmount: 0,
    finalPrice: 0,
    netPrice: 0,
    calculationType: 'add'
  });
  const [copied, setCopied] = useState<null | "summary">(null);

  // Calculate VAT based on type
  const calculateVat = (price: number, rate: number, type: 'add' | 'remove'): VatCalculation => {
    let vatAmount = 0;
    let finalPrice = 0;
    let netPrice = 0;

    if (type === 'add') {
      // Add VAT to net price
      vatAmount = price * (rate / 100);
      finalPrice = price + vatAmount;
      netPrice = price;
    } else {
      // Remove VAT from gross price
      vatAmount = price * (rate / (100 + rate));
      finalPrice = price;
      netPrice = price - vatAmount;
    }

    return {
      originalPrice: price,
      vatRate: rate,
      vatAmount: Math.round(vatAmount * 100) / 100,
      finalPrice: Math.round(finalPrice * 100) / 100,
      netPrice: Math.round(netPrice * 100) / 100,
      calculationType: type
    };
  };

  // Update calculations when inputs change
  useEffect(() => {
    const effectiveRate = useCustomRate ? customVatRate : vatRate;
    const newCalculation = calculateVat(originalPrice, effectiveRate, calculationType);
    setCalculation(newCalculation);
  }, [originalPrice, vatRate, customVatRate, useCustomRate, calculationType]);

  // Copy to clipboard
  const copyToClipboard = (content: string) => {
    navigator.clipboard.writeText(content);
    setCopied("summary");
    setTimeout(() => setCopied(null), 1000);
  };

  // Generate summary text
  const generateSummary = () => {
    const effectiveRate = useCustomRate ? customVatRate : vatRate;
    return `VAT Calculator Summary

Calculation Type: ${calculationType === 'add' ? 'Add VAT' : 'Remove VAT'}
Original Price: ₹${originalPrice.toLocaleString()}
VAT Rate: ${effectiveRate}%
VAT Amount: ₹${calculation.vatAmount.toLocaleString()}
${calculationType === 'add' ? 'Final Price (with VAT):' : 'Net Price (without VAT):'} ₹${calculationType === 'add' ? calculation.finalPrice.toLocaleString() : calculation.netPrice.toLocaleString()}
${calculationType === 'add' ? 'Net Price (without VAT):' : 'Gross Price (with VAT):'} ₹${calculationType === 'add' ? calculation.netPrice.toLocaleString() : calculation.finalPrice.toLocaleString()}`;
  };

  const tool = getToolById("vat-calculator-online");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                VAT Calculator
              </h2>
              <button
                onClick={() => copyToClipboard(generateSummary())}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {copied === "summary" ? "Copied!" : "Copy Summary"}
              </button>
            </div>
            <p className="text-sm text-base-content/70">
              Add or remove Value-Added Tax from product prices with different tax rates
            </p>

            {/* Calculation Type */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Calculation Type</span>
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => setCalculationType('add')}
                  className={`btn flex-1 ${calculationType === 'add' ? 'btn-primary' : 'btn-outline'}`}
                >
                  Add VAT
                </button>
                <button
                  onClick={() => setCalculationType('remove')}
                  className={`btn flex-1 ${calculationType === 'remove' ? 'btn-primary' : 'btn-outline'}`}
                >
                  Remove VAT
                </button>
              </div>
            </div>

            {/* Price Input */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">
                  {calculationType === 'add' ? 'Net Price (₹)' : 'Gross Price (₹)'}
                </span>
              </label>
              <input
                type="number"
                value={originalPrice}
                onChange={(e) => setOriginalPrice(Number(e.target.value))}
                className="input input-bordered w-full"
                min="0"
                step="0.01"
              />
            </div>

            {/* VAT Rate Selection */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">VAT Rate</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => { setVatRate(0); setUseCustomRate(false); }}
                  className={`btn btn-sm ${vatRate === 0 && !useCustomRate ? 'btn-primary' : 'btn-outline'}`}
                >
                  0%
                </button>
                <button
                  onClick={() => { setVatRate(5); setUseCustomRate(false); }}
                  className={`btn btn-sm ${vatRate === 5 && !useCustomRate ? 'btn-primary' : 'btn-outline'}`}
                >
                  5%
                </button>
                <button
                  onClick={() => { setVatRate(12); setUseCustomRate(false); }}
                  className={`btn btn-sm ${vatRate === 12 && !useCustomRate ? 'btn-primary' : 'btn-outline'}`}
                >
                  12%
                </button>
                <button
                  onClick={() => { setVatRate(18); setUseCustomRate(false); }}
                  className={`btn btn-sm ${vatRate === 18 && !useCustomRate ? 'btn-primary' : 'btn-outline'}`}
                >
                  18%
                </button>
                <button
                  onClick={() => { setVatRate(28); setUseCustomRate(false); }}
                  className={`btn btn-sm ${vatRate === 28 && !useCustomRate ? 'btn-primary' : 'btn-outline'}`}
                >
                  28%
                </button>
                <button
                  onClick={() => setUseCustomRate(true)}
                  className={`btn btn-sm ${useCustomRate ? 'btn-primary' : 'btn-outline'}`}
                >
                  Custom
                </button>
              </div>
            </div>

            {/* Custom VAT Rate */}
            {useCustomRate && (
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Custom VAT Rate (%)</span>
                </label>
                <input
                  type="number"
                  value={customVatRate}
                  onChange={(e) => setCustomVatRate(Number(e.target.value))}
                  className="input input-bordered w-full"
                  min="0"
                  max="100"
                  step="0.01"
                />
              </div>
            )}
          </div>
        </div>

        {/* Results Section */}
        <div className="space-y-3 flex-1">
          {/* Main Result */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">VAT Calculation Result</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">
                    {calculationType === 'add' ? 'Net Price:' : 'Gross Price:'}
                  </span>
                  <span className="font-bold text-lg text-primary">
                    ₹{originalPrice.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">VAT Rate:</span>
                  <span className="font-semibold">{useCustomRate ? customVatRate : vatRate}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">VAT Amount:</span>
                  <span className="font-semibold text-warning">₹{calculation.vatAmount.toLocaleString()}</span>
                </div>
                <div className="divider"></div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">
                    {calculationType === 'add' ? 'Final Price (with VAT):' : 'Net Price (without VAT):'}
                  </span>
                  <span className="font-bold text-lg text-success">
                    ₹{calculationType === 'add' ? calculation.finalPrice.toLocaleString() : calculation.netPrice.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* VAT Rate Scenarios */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">VAT Rate Scenarios</h3>
              <div className="overflow-x-auto">
                <table className="table table-zebra w-full">
                  <thead>
                    <tr>
                      <th>VAT Rate</th>
                      <th>VAT Amount (₹)</th>
                      <th>{calculationType === 'add' ? 'Final Price (₹)' : 'Net Price (₹)'}</th>
                      <th>{calculationType === 'add' ? 'Net Price (₹)' : 'Gross Price (₹)'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[0, 5, 12, 18, 28].map((rate) => {
                      const calc = calculateVat(originalPrice, rate, calculationType);
                      return (
                        <tr key={rate} className={rate === (useCustomRate ? customVatRate : vatRate) ? 'bg-primary/10' : ''}>
                          <td className="font-mono">{rate}%</td>
                          <td className="font-mono">{calc.vatAmount.toLocaleString()}</td>
                          <td className="font-mono">
                            {(calculationType === 'add' ? calc.finalPrice : calc.netPrice).toLocaleString()}
                          </td>
                          <td className="font-mono">
                            {(calculationType === 'add' ? calc.netPrice : calc.finalPrice).toLocaleString()}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* About VAT Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About VAT (Value Added Tax)</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              VAT is a consumption tax levied on goods and services at each stage of the supply chain. In India, 
              GST (Goods and Services Tax) has replaced most indirect taxes including VAT, but VAT is still 
              applicable in some cases and the concept remains important for business calculations.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Common VAT Rates:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• 0%: Essential goods, exports</li>
                  <li>• 5%: Basic necessities</li>
                  <li>• 12%: Standard rate for some goods</li>
                  <li>• 18%: Standard rate for most goods</li>
                  <li>• 28%: Luxury items, demerit goods</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">VAT Calculation Tips:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• To add VAT: Price × (1 + VAT rate)</li>
                  <li>• To remove VAT: Price ÷ (1 + VAT rate)</li>
                  <li>• VAT amount = Price × VAT rate</li>
                  <li>• Always verify rates for your region</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <GenericFAQ faqs={tool?.faqs || []} />
    </div>
  );
}
