"use client";

import { useState, useEffect } from "react";
import ToolFAQ from "./ToolFAQ";
import { getToolById } from "../tools-categories";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  Filler,
} from "chart.js";
import { Line, Doughnut, Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  Filler
);

interface Inputs {
  buyPrice: number;
  sellPrice: number;
  buyAmount: number;
  sellAmount: number;
  buyFee: number;
  sellFee: number;
  buyFeeType: 'percentage' | 'fixed';
  sellFeeType: 'percentage' | 'fixed';
  cryptoAmount: number;
  holdingPeriod: number;
  holdingPeriodType: 'days' | 'months' | 'years';
}

interface Results {
  totalInvestment: number;
  totalFees: number;
  totalProceeds: number;
  netProfit: number;
  netLoss: number;
  roi: number;
  annualizedRoi: number;
  breakevenPrice: number;
  scenarios: Array<{
    price: number;
    profit: number;
    roi: number;
    totalValue: number;
  }>;
}

export default function CryptoProfitCalculator() {
  const [inputs, setInputs] = useState<Inputs>({
    buyPrice: 50000,
    sellPrice: 60000,
    buyAmount: 1000,
    sellAmount: 1200,
    buyFee: 0.1,
    sellFee: 0.1,
    buyFeeType: 'percentage',
    sellFeeType: 'percentage',
    cryptoAmount: 0.02,
    holdingPeriod: 30,
    holdingPeriodType: 'days',
  });

  const [results, setResults] = useState<Results>({
    totalInvestment: 0,
    totalFees: 0,
    totalProceeds: 0,
    netProfit: 0,
    netLoss: 0,
    roi: 0,
    annualizedRoi: 0,
    breakevenPrice: 0,
    scenarios: [],
  });

  const [copied, setCopied] = useState<null | "summary">(null);
  const [activeChart, setActiveChart] = useState<'pie' | 'line' | 'bar'>('pie');

  const calculateCryptoProfit = () => {
    // Calculate crypto amount if not provided
    const actualCryptoAmount = inputs.cryptoAmount || inputs.buyAmount / inputs.buyPrice;
    
    // Calculate fees
    const buyFeeAmount = inputs.buyFeeType === 'percentage' 
      ? (inputs.buyAmount * inputs.buyFee / 100)
      : inputs.buyFee;
    
    const sellFeeAmount = inputs.sellFeeType === 'percentage'
      ? (inputs.sellAmount * inputs.sellFee / 100)
      : inputs.sellFee;
    
    const totalFees = buyFeeAmount + sellFeeAmount;
    
    // Calculate total investment and proceeds
    const totalInvestment = inputs.buyAmount + buyFeeAmount;
    const totalProceeds = inputs.sellAmount - sellFeeAmount;
    
    // Calculate profit/loss
    const netProfit = totalProceeds - totalInvestment;
    const netLoss = totalInvestment - totalProceeds;
    
    // Calculate ROI
    const roi = (netProfit / totalInvestment) * 100;
    
    // Calculate annualized ROI
    let holdingPeriodInDays = inputs.holdingPeriod;
    if (inputs.holdingPeriodType === 'months') {
      holdingPeriodInDays = inputs.holdingPeriod * 30;
    } else if (inputs.holdingPeriodType === 'years') {
      holdingPeriodInDays = inputs.holdingPeriod * 365;
    }
    const annualizedRoi = ((1 + roi / 100) ** (365 / holdingPeriodInDays) - 1) * 100;
    
    // Calculate breakeven price
    const breakevenPrice = (totalInvestment / actualCryptoAmount);
    
    // Generate scenarios
    const scenarios: Results['scenarios'] = [];
    const priceRange = [
      inputs.buyPrice * 0.5,
      inputs.buyPrice * 0.75,
      inputs.buyPrice * 0.9,
      inputs.buyPrice,
      inputs.buyPrice * 1.1,
      inputs.buyPrice * 1.25,
      inputs.buyPrice * 1.5,
      inputs.buyPrice * 2,
      inputs.buyPrice * 3
    ];
    
    priceRange.forEach(price => {
      const sellValue = price * actualCryptoAmount;
      const sellFee = inputs.sellFeeType === 'percentage' 
        ? (sellValue * inputs.sellFee / 100)
        : inputs.sellFee;
      const netProceeds = sellValue - sellFee;
      const profit = netProceeds - totalInvestment;
      const scenarioRoi = (profit / totalInvestment) * 100;
      
      scenarios.push({
        price: Math.round(price),
        profit: Math.round(profit),
        roi: Math.round(scenarioRoi * 100) / 100,
        totalValue: Math.round(netProceeds),
      });
    });

    setResults({
      totalInvestment: Math.round(totalInvestment),
      totalFees: Math.round(totalFees),
      totalProceeds: Math.round(totalProceeds),
      netProfit: Math.round(netProfit),
      netLoss: Math.round(netLoss),
      roi: Math.round(roi * 100) / 100,
      annualizedRoi: Math.round(annualizedRoi * 100) / 100,
      breakevenPrice: Math.round(breakevenPrice),
      scenarios,
    });
  };

  useEffect(() => {
    calculateCryptoProfit();
  }, [inputs]);

  const copySummary = () => {
    const text = `Crypto Profit Calculator Summary

Buy Price: $${inputs.buyPrice.toLocaleString()}
Sell Price: $${inputs.sellPrice.toLocaleString()}
Buy Amount: $${inputs.buyAmount.toLocaleString()}
Sell Amount: $${inputs.sellAmount.toLocaleString()}
Crypto Amount: ${inputs.cryptoAmount || (inputs.buyAmount / inputs.buyPrice).toFixed(6)} BTC

Results:
- Total Investment: $${results.totalInvestment.toLocaleString()}
- Total Fees: $${results.totalFees.toLocaleString()}
- Total Proceeds: $${results.totalProceeds.toLocaleString()}
- Net Profit: $${results.netProfit.toLocaleString()}
- ROI: ${results.roi}%
- Annualized ROI: ${results.annualizedRoi}%
- Breakeven Price: $${results.breakevenPrice.toLocaleString()}

Holding Period: ${inputs.holdingPeriod} ${inputs.holdingPeriodType}`;
    
    navigator.clipboard.writeText(text);
    setCopied("summary");
    setTimeout(() => setCopied(null), 1000);
  };

  const pieChartData = {
    labels: ['Total Investment', 'Total Fees', 'Net Profit', 'Total Proceeds'],
    datasets: [{
      data: [
        results.totalInvestment,
        results.totalFees,
        results.netProfit > 0 ? results.netProfit : 0,
        results.totalProceeds
      ],
      backgroundColor: [
        'rgba(54, 162, 235, 0.8)',
        'rgba(255, 99, 132, 0.8)',
        'rgba(75, 192, 192, 0.8)',
        'rgba(255, 205, 86, 0.8)'
      ],
      borderColor: [
        'rgba(54, 162, 235, 1)',
        'rgba(255, 99, 132, 1)',
        'rgba(75, 192, 192, 1)',
        'rgba(255, 205, 86, 1)'
      ],
      borderWidth: 2
    }]
  };

  const lineChartData = {
    labels: results.scenarios.map(s => `$${s.price.toLocaleString()}`),
    datasets: [
      {
        label: 'Profit/Loss ($)',
        data: results.scenarios.map(s => s.profit),
        borderColor: 'rgba(75, 192, 192, 1)',
        backgroundColor: 'rgba(75, 192, 192, 0.1)',
        fill: true,
        tension: 0.4
      },
      {
        label: 'ROI (%)',
        data: results.scenarios.map(s => s.roi),
        borderColor: 'rgba(255, 99, 132, 1)',
        backgroundColor: 'rgba(255, 99, 132, 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
  };

  const barChartData = {
    labels: ['Buy Price', 'Sell Price', 'Breakeven Price'],
    datasets: [
      {
        label: 'Price ($)',
        data: [
          inputs.buyPrice,
          inputs.sellPrice,
          results.breakevenPrice
        ],
        backgroundColor: [
          'rgba(54, 162, 235, 0.8)',
          'rgba(75, 192, 192, 0.8)',
          'rgba(255, 205, 86, 0.8)'
        ]
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: "bottom" as const },
      tooltip: {
        callbacks: {
          label: function (context: any) {
            return `${context.label}: $${context.parsed.toLocaleString()}`;
          },
        },
      },
    },
  };

  const tool = getToolById("crypto-profit-calculator-online");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Crypto Profit Calculator
              </h2>
              <button
                onClick={copySummary}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {copied === "summary" ? "Copied!" : "Copy Summary"}
              </button>
            </div>
            <p className="text-sm text-base-content/70">
              Calculate profits, losses, and ROI for cryptocurrency trades
            </p>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Buy Price ($)</span>
              </label>
              <input
                type="number"
                value={inputs.buyPrice}
                onChange={(e) => setInputs({ ...inputs, buyPrice: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                step="0.01"
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Sell Price ($)</span>
              </label>
              <input
                type="number"
                value={inputs.sellPrice}
                onChange={(e) => setInputs({ ...inputs, sellPrice: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                step="0.01"
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Buy Amount ($)</span>
              </label>
              <input
                type="number"
                value={inputs.buyAmount}
                onChange={(e) => setInputs({ ...inputs, buyAmount: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                step="0.01"
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Sell Amount ($)</span>
              </label>
              <input
                type="number"
                value={inputs.sellAmount}
                onChange={(e) => setInputs({ ...inputs, sellAmount: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                step="0.01"
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Crypto Amount (Optional)</span>
              </label>
              <input
                type="number"
                value={inputs.cryptoAmount}
                onChange={(e) => setInputs({ ...inputs, cryptoAmount: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                step="0.000001"
                placeholder="Leave empty to auto-calculate"
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Buy Fee</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={inputs.buyFee}
                  onChange={(e) => setInputs({ ...inputs, buyFee: Number(e.target.value) })}
                  className="input input-bordered flex-1"
                  min="0"
                  step="0.01"
                />
                <select
                  value={inputs.buyFeeType}
                  onChange={(e) => setInputs({ ...inputs, buyFeeType: e.target.value as 'percentage' | 'fixed' })}
                  className="select select-bordered"
                >
                  <option value="percentage">%</option>
                  <option value="fixed">$</option>
                </select>
              </div>
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Sell Fee</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={inputs.sellFee}
                  onChange={(e) => setInputs({ ...inputs, sellFee: Number(e.target.value) })}
                  className="input input-bordered flex-1"
                  min="0"
                  step="0.01"
                />
                <select
                  value={inputs.sellFeeType}
                  onChange={(e) => setInputs({ ...inputs, sellFeeType: e.target.value as 'percentage' | 'fixed' })}
                  className="select select-bordered"
                >
                  <option value="percentage">%</option>
                  <option value="fixed">$</option>
                </select>
              </div>
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Holding Period</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={inputs.holdingPeriod}
                  onChange={(e) => setInputs({ ...inputs, holdingPeriod: Number(e.target.value) })}
                  className="input input-bordered flex-1"
                  min="1"
                />
                <select
                  value={inputs.holdingPeriodType}
                  onChange={(e) => setInputs({ ...inputs, holdingPeriodType: e.target.value as 'days' | 'months' | 'years' })}
                  className="select select-bordered"
                >
                  <option value="days">Days</option>
                  <option value="months">Months</option>
                  <option value="years">Years</option>
                </select>
              </div>
            </div>
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Profit Analysis</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Total Investment:</span>
                  <span className="font-bold text-lg text-primary">${results.totalInvestment.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Total Fees:</span>
                  <span className="font-semibold text-error">${results.totalFees.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Total Proceeds:</span>
                  <span className="font-semibold">${results.totalProceeds.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Net Profit/Loss:</span>
                  <span className={`font-bold text-lg ${results.netProfit > 0 ? 'text-success' : 'text-error'}`}>
                    {results.netProfit > 0 ? '+' : ''}${results.netProfit.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">ROI:</span>
                  <span className={`font-semibold ${results.roi > 0 ? 'text-success' : 'text-error'}`}>
                    {results.roi > 0 ? '+' : ''}{results.roi}%
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Annualized ROI:</span>
                  <span className={`font-semibold ${results.annualizedRoi > 0 ? 'text-success' : 'text-error'}`}>
                    {results.annualizedRoi > 0 ? '+' : ''}{results.annualizedRoi}%
                  </span>
                </div>
                <div className="divider"></div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Breakeven Price:</span>
                  <span className="font-semibold">${results.breakevenPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Crypto Amount:</span>
                  <span className="font-semibold">
                    {(inputs.cryptoAmount || inputs.buyAmount / inputs.buyPrice).toFixed(6)} BTC
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Holding Period:</span>
                  <span className="font-semibold">
                    {inputs.holdingPeriod} {inputs.holdingPeriodType}
                    {inputs.holdingPeriod > 1 ? 's' : ''}
                  </span>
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
                    onClick={() => setActiveChart('pie')}
                    className={`btn btn-xs ${activeChart === 'pie' ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    Pie
                  </button>
                  <button
                    onClick={() => setActiveChart('line')}
                    className={`btn btn-xs ${activeChart === 'line' ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    Line
                  </button>
                  <button
                    onClick={() => setActiveChart('bar')}
                    className={`btn btn-xs ${activeChart === 'bar' ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    Bar
                  </button>
                </div>
              </div>
              <div className="h-64">
                {activeChart === 'pie' && <Doughnut data={pieChartData} options={chartOptions} />}
                {activeChart === 'line' && <Line data={lineChartData} options={chartOptions} />}
                {activeChart === 'bar' && <Bar data={barChartData} options={chartOptions} />}
              </div>
            </div>
          </div>
          
          {/* Scenarios Table */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Price Scenarios</h3>
              <div className="overflow-x-auto">
                <table className="table table-zebra w-full">
                  <thead>
                    <tr>
                      <th>Price ($)</th>
                      <th>Profit/Loss ($)</th>
                      <th>ROI (%)</th>
                      <th>Total Value ($)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.scenarios.map((scenario) => (
                      <tr key={scenario.price}>
                        <td className="font-mono">${scenario.price.toLocaleString()}</td>
                        <td className={`font-mono ${scenario.profit > 0 ? 'text-success' : scenario.profit < 0 ? 'text-error' : ''}`}>
                          {scenario.profit > 0 ? '+' : ''}${scenario.profit.toLocaleString()}
                        </td>
                        <td className={`font-mono ${scenario.roi > 0 ? 'text-success' : scenario.roi < 0 ? 'text-error' : ''}`}>
                          {scenario.roi > 0 ? '+' : ''}{scenario.roi}%
                        </td>
                        <td className="font-mono">${scenario.totalValue.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About Crypto Trading</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Cryptocurrency trading involves buying and selling digital assets. Understanding fees, taxes, and timing is crucial for profitable trading. This calculator helps you analyze potential profits and losses before making trading decisions.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Key Considerations:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Trading fees can significantly impact profits</li>
                  <li>• Consider tax implications on gains</li>
                  <li>• Volatility can lead to rapid price changes</li>
                  <li>• Diversification reduces risk</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Risk Management:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Never invest more than you can afford to lose</li>
                  <li>• Set stop-loss orders to limit losses</li>
                  <li>• Research projects before investing</li>
                  <li>• Consider dollar-cost averaging</li>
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