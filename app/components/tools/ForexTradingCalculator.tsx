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
  accountSize: number;
  riskPercentage: number;
  stopLossPips: number;
  takeProfitPips: number;
  lotSize: number;
  leverage: number;
  currencyPair: string;
  entryPrice: number;
  pipValue: number;
  spread: number;
  commission: number;
}

interface Results {
  riskAmount: number;
  positionSize: number;
  marginRequired: number;
  potentialLoss: number;
  potentialProfit: number;
  riskRewardRatio: number;
  maxDrawdown: number;
  pipValueTotal: number;
  breakevenPips: number;
  scenarios: Array<{
    pips: number;
    profit: number;
    loss: number;
    equity: number;
  }>;
}

export default function ForexTradingCalculator() {
  const [inputs, setInputs] = useState<Inputs>({
    accountSize: 10000,
    riskPercentage: 2,
    stopLossPips: 50,
    takeProfitPips: 100,
    lotSize: 0.1,
    leverage: 100,
    currencyPair: "EUR/USD",
    entryPrice: 1.0850,
    pipValue: 10,
    spread: 1.2,
    commission: 7,
  });

  const [results, setResults] = useState<Results>({
    riskAmount: 0,
    positionSize: 0,
    marginRequired: 0,
    potentialLoss: 0,
    potentialProfit: 0,
    riskRewardRatio: 0,
    maxDrawdown: 0,
    pipValueTotal: 0,
    breakevenPips: 0,
    scenarios: [],
  });

  const [copied, setCopied] = useState<null | "summary">(null);
  const [activeChart, setActiveChart] = useState<'pie' | 'line' | 'bar'>('pie');

  const calculateForex = () => {
    // Calculate risk amount
    const riskAmount = inputs.accountSize * (inputs.riskPercentage / 100);
    
    // Calculate position size based on risk
    const pipValueTotal = inputs.lotSize * inputs.pipValue;
    const positionSize = riskAmount / (inputs.stopLossPips * pipValueTotal);
    
    // Calculate margin required
    const marginRequired = (positionSize * inputs.entryPrice * 100000) / inputs.leverage;
    
    // Calculate potential loss and profit
    const potentialLoss = inputs.stopLossPips * pipValueTotal;
    const potentialProfit = inputs.takeProfitPips * pipValueTotal;
    
    // Calculate risk-reward ratio
    const riskRewardRatio = potentialProfit / potentialLoss;
    
    // Calculate max drawdown (if all trades lose)
    const maxDrawdown = (riskAmount / inputs.accountSize) * 100;
    
    // Calculate breakeven pips (including spread and commission)
    const totalCosts = inputs.spread * pipValueTotal + inputs.commission;
    const breakevenPips = totalCosts / pipValueTotal;
    
    // Generate scenarios
    const scenarios: Results['scenarios'] = [];
    const pipRange = [-100, -75, -50, -25, 0, 25, 50, 75, 100];
    
    pipRange.forEach(pips => {
      const profit = pips > 0 ? pips * pipValueTotal - totalCosts : 0;
      const loss = pips < 0 ? Math.abs(pips) * pipValueTotal + totalCosts : 0;
      const equity = inputs.accountSize + profit - loss;
      
      scenarios.push({
        pips,
        profit: Math.round(profit),
        loss: Math.round(loss),
        equity: Math.round(equity),
      });
    });

    setResults({
      riskAmount: Math.round(riskAmount),
      positionSize: Math.round(positionSize * 100) / 100,
      marginRequired: Math.round(marginRequired),
      potentialLoss: Math.round(potentialLoss),
      potentialProfit: Math.round(potentialProfit),
      riskRewardRatio: Math.round(riskRewardRatio * 100) / 100,
      maxDrawdown: Math.round(maxDrawdown * 100) / 100,
      pipValueTotal: Math.round(pipValueTotal * 100) / 100,
      breakevenPips: Math.round(breakevenPips * 100) / 100,
      scenarios,
    });
  };

  useEffect(() => {
    calculateForex();
  }, [inputs]);

  const copySummary = () => {
    const text = `Forex Trading Calculator Summary

Account Size: $${inputs.accountSize.toLocaleString()}
Risk Percentage: ${inputs.riskPercentage}%
Currency Pair: ${inputs.currencyPair}
Lot Size: ${inputs.lotSize}
Leverage: ${inputs.leverage}:1

Risk Analysis:
- Risk Amount: $${results.riskAmount.toLocaleString()}
- Position Size: ${results.positionSize} lots
- Margin Required: $${results.marginRequired.toLocaleString()}
- Potential Loss: $${results.potentialLoss.toLocaleString()}
- Potential Profit: $${results.potentialProfit.toLocaleString()}
- Risk-Reward Ratio: ${results.riskRewardRatio}:1
- Breakeven Pips: ${results.breakevenPips}

Stop Loss: ${inputs.stopLossPips} pips
Take Profit: ${inputs.takeProfitPips} pips`;
    
    navigator.clipboard.writeText(text);
    setCopied("summary");
    setTimeout(() => setCopied(null), 1000);
  };

  const pieChartData = {
    labels: ['Account Balance', 'Risk Amount', 'Margin Used', 'Available Margin'],
    datasets: [{
      data: [
        inputs.accountSize - results.riskAmount,
        results.riskAmount,
        results.marginRequired,
        inputs.accountSize - results.marginRequired
      ],
      backgroundColor: [
        'rgba(75, 192, 192, 0.8)',
        'rgba(255, 99, 132, 0.8)',
        'rgba(54, 162, 235, 0.8)',
        'rgba(255, 205, 86, 0.8)'
      ],
      borderColor: [
        'rgba(75, 192, 192, 1)',
        'rgba(255, 99, 132, 1)',
        'rgba(54, 162, 235, 1)',
        'rgba(255, 205, 86, 1)'
      ],
      borderWidth: 2
    }]
  };

  const lineChartData = {
    labels: results.scenarios.map(s => `${s.pips} pips`),
    datasets: [
      {
        label: 'Account Equity',
        data: results.scenarios.map(s => s.equity),
        borderColor: 'rgba(54, 162, 235, 1)',
        backgroundColor: 'rgba(54, 162, 235, 0.1)',
        fill: true,
        tension: 0.4
      },
      {
        label: 'Profit/Loss',
        data: results.scenarios.map(s => s.profit - s.loss),
        borderColor: 'rgba(255, 99, 132, 1)',
        backgroundColor: 'rgba(255, 99, 132, 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
  };

  const barChartData = {
    labels: ['Risk Amount', 'Potential Loss', 'Potential Profit', 'Margin Required'],
    datasets: [
      {
        label: 'Amount ($)',
        data: [
          results.riskAmount,
          results.potentialLoss,
          results.potentialProfit,
          results.marginRequired
        ],
        backgroundColor: [
          'rgba(255, 99, 132, 0.8)',
          'rgba(255, 99, 132, 0.8)',
          'rgba(75, 192, 192, 0.8)',
          'rgba(54, 162, 235, 0.8)'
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

  const tool = getToolById("forex-trading-calculator");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Forex Trading Calculator
              </h2>
              <button
                onClick={copySummary}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {copied === "summary" ? "Copied!" : "Copy Summary"}
              </button>
            </div>
            <p className="text-sm text-base-content/70">
              Calculate position sizes, risk management, and profit/loss scenarios
            </p>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Account Size ($)</span>
              </label>
              <input
                type="number"
                value={inputs.accountSize}
                onChange={(e) => setInputs({ ...inputs, accountSize: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="100"
                step="100"
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Risk Percentage (%)</span>
              </label>
              <input
                type="number"
                value={inputs.riskPercentage}
                onChange={(e) => setInputs({ ...inputs, riskPercentage: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0.1"
                max="10"
                step="0.1"
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Currency Pair</span>
              </label>
              <select
                value={inputs.currencyPair}
                onChange={(e) => setInputs({ ...inputs, currencyPair: e.target.value })}
                className="select select-bordered w-full"
              >
                <option value="EUR/USD">EUR/USD</option>
                <option value="GBP/USD">GBP/USD</option>
                <option value="USD/JPY">USD/JPY</option>
                <option value="USD/CHF">USD/CHF</option>
                <option value="AUD/USD">AUD/USD</option>
                <option value="USD/CAD">USD/CAD</option>
                <option value="NZD/USD">NZD/USD</option>
                <option value="EUR/GBP">EUR/GBP</option>
                <option value="EUR/JPY">EUR/JPY</option>
                <option value="GBP/JPY">GBP/JPY</option>
              </select>
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Lot Size</span>
              </label>
              <select
                value={inputs.lotSize}
                onChange={(e) => setInputs({ ...inputs, lotSize: Number(e.target.value) })}
                className="select select-bordered w-full"
              >
                <option value={0.01}>0.01 (Micro)</option>
                <option value={0.1}>0.1 (Mini)</option>
                <option value={1}>1.0 (Standard)</option>
                <option value={10}>10.0 (Large)</option>
              </select>
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Leverage</span>
              </label>
              <select
                value={inputs.leverage}
                onChange={(e) => setInputs({ ...inputs, leverage: Number(e.target.value) })}
                className="select select-bordered w-full"
              >
                <option value={50}>50:1</option>
                <option value={100}>100:1</option>
                <option value={200}>200:1</option>
                <option value={500}>500:1</option>
                <option value={1000}>1000:1</option>
              </select>
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Entry Price</span>
              </label>
              <input
                type="number"
                value={inputs.entryPrice}
                onChange={(e) => setInputs({ ...inputs, entryPrice: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0.0001"
                step="0.0001"
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Stop Loss (Pips)</span>
              </label>
              <input
                type="number"
                value={inputs.stopLossPips}
                onChange={(e) => setInputs({ ...inputs, stopLossPips: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="1"
                step="1"
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Take Profit (Pips)</span>
              </label>
              <input
                type="number"
                value={inputs.takeProfitPips}
                onChange={(e) => setInputs({ ...inputs, takeProfitPips: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="1"
                step="1"
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Spread (Pips)</span>
              </label>
              <input
                type="number"
                value={inputs.spread}
                onChange={(e) => setInputs({ ...inputs, spread: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                step="0.1"
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Commission ($)</span>
              </label>
              <input
                type="number"
                value={inputs.commission}
                onChange={(e) => setInputs({ ...inputs, commission: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                step="0.1"
              />
            </div>
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Risk Analysis</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Risk Amount:</span>
                  <span className="font-bold text-lg text-error">${results.riskAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Position Size:</span>
                  <span className="font-semibold">{results.positionSize} lots</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Margin Required:</span>
                  <span className="font-semibold">${results.marginRequired.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Potential Loss:</span>
                  <span className="font-semibold text-error">${results.potentialLoss.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Potential Profit:</span>
                  <span className="font-semibold text-success">${results.potentialProfit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Risk-Reward Ratio:</span>
                  <span className={`font-semibold ${results.riskRewardRatio >= 2 ? 'text-success' : 'text-warning'}`}>
                    {results.riskRewardRatio}:1
                  </span>
                </div>
                <div className="divider"></div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Pip Value:</span>
                  <span className="font-semibold">${results.pipValueTotal}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Breakeven Pips:</span>
                  <span className="font-semibold">{results.breakevenPips}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Max Drawdown:</span>
                  <span className="font-semibold text-error">{results.maxDrawdown}%</span>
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
              <h3 className="card-title text-base">Profit/Loss Scenarios</h3>
              <div className="overflow-x-auto">
                <table className="table table-zebra w-full">
                  <thead>
                    <tr>
                      <th>Pips</th>
                      <th>Profit ($)</th>
                      <th>Loss ($)</th>
                      <th>Account Equity ($)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.scenarios.map((scenario) => (
                      <tr key={scenario.pips}>
                        <td className={`font-mono ${scenario.pips > 0 ? 'text-success' : scenario.pips < 0 ? 'text-error' : ''}`}>
                          {scenario.pips > 0 ? '+' : ''}{scenario.pips}
                        </td>
                        <td className="font-mono text-success">
                          {scenario.profit > 0 ? `+$${scenario.profit.toLocaleString()}` : '-'}
                        </td>
                        <td className="font-mono text-error">
                          {scenario.loss > 0 ? `-$${scenario.loss.toLocaleString()}` : '-'}
                        </td>
                        <td className={`font-mono ${scenario.equity > inputs.accountSize ? 'text-success' : scenario.equity < inputs.accountSize ? 'text-error' : ''}`}>
                          ${scenario.equity.toLocaleString()}
                        </td>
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
          <h3 className="card-title text-base">About Forex Trading</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Forex trading involves buying and selling currency pairs. Proper risk management is crucial, as leverage can amplify both profits and losses. This calculator helps you determine appropriate position sizes and assess potential outcomes.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Risk Management:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Never risk more than 1-2% per trade</li>
                  <li>• Use stop losses to limit potential losses</li>
                  <li>• Maintain proper risk-reward ratios (1:2 or better)</li>
                  <li>• Consider spread and commission costs</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Key Concepts:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Pip: Smallest price movement in forex</li>
                  <li>• Lot: Standard unit of forex trading</li>
                  <li>• Leverage: Borrowed capital to increase position size</li>
                  <li>• Margin: Required deposit to open a position</li>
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