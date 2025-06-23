"use client";

import { useState, useEffect } from 'react';
import ToolFAQ from './ToolFAQ';
import { getToolById } from '../tools-categories';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

interface CreditFactors {
  paymentHistory: number;
  creditUtilization: number;
  creditAge: number;
  creditMix: number;
  newCredit: number;
  currentScore: number;
  simulatedScore: number;
  scoreChange: number;
  scoreCategory: 'excellent' | 'good' | 'fair' | 'poor' | 'very-poor';
  recommendations: string[];
}

interface CreditAction {
  action: string;
  impact: number;
  description: string;
  timeframe: string;
}

interface ScoreBreakdown {
  factor: string;
  weight: number;
  score: number;
  impact: number;
}

export default function CreditScoreSimulator() {
  const [factors, setFactors] = useState<CreditFactors>({
    paymentHistory: 85,
    creditUtilization: 70,
    creditAge: 60,
    creditMix: 75,
    newCredit: 80,
    currentScore: 0,
    simulatedScore: 0,
    scoreChange: 0,
    scoreCategory: 'fair',
    recommendations: []
  });

  const [scoreBreakdown, setScoreBreakdown] = useState<ScoreBreakdown[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'breakdown'>(null);
  const [activeChart, setActiveChart] = useState<'factors' | 'impact' | 'breakdown'>('factors');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [selectedAction, setSelectedAction] = useState<string>('');

  const creditWeights = {
    paymentHistory: 0.35,
    creditUtilization: 0.30,
    creditAge: 0.15,
    creditMix: 0.10,
    newCredit: 0.10
  };

  const scoreRanges = {
    'excellent': { min: 800, max: 850, color: '#10b981' },
    'good': { min: 670, max: 799, color: '#3b82f6' },
    'fair': { min: 580, max: 669, color: '#f59e0b' },
    'poor': { min: 300, max: 579, color: '#ef4444' },
    'very-poor': { min: 300, max: 579, color: '#dc2626' }
  };

  const creditActions: CreditAction[] = [
    {
      action: "Pay all bills on time for 6 months",
      impact: 15,
      description: "Improves payment history",
      timeframe: "6 months"
    },
    {
      action: "Reduce credit utilization to 30%",
      impact: 25,
      description: "Lowers credit utilization ratio",
      timeframe: "1-2 months"
    },
    {
      action: "Keep old accounts open",
      impact: 10,
      description: "Increases average credit age",
      timeframe: "Ongoing"
    },
    {
      action: "Diversify credit mix",
      impact: 8,
      description: "Adds different types of credit",
      timeframe: "3-6 months"
    },
    {
      action: "Limit new credit applications",
      impact: 5,
      description: "Reduces hard inquiries",
      timeframe: "6-12 months"
    },
    {
      action: "Dispute errors on credit report",
      impact: 20,
      description: "Removes negative items",
      timeframe: "1-3 months"
    },
    {
      action: "Pay off high-interest debt",
      impact: 30,
      description: "Reduces overall debt load",
      timeframe: "3-6 months"
    },
    {
      action: "Become authorized user",
      impact: 12,
      description: "Benefits from good credit history",
      timeframe: "1-2 months"
    }
  ];

  const formatNumber = (num: number): string => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  const calculateCreditScore = (factors: CreditFactors): number => {
    const weightedScore = 
      factors.paymentHistory * creditWeights.paymentHistory +
      factors.creditUtilization * creditWeights.creditUtilization +
      factors.creditAge * creditWeights.creditAge +
      factors.creditMix * creditWeights.creditMix +
      factors.newCredit * creditWeights.newCredit;
    
    return Math.round(300 + (weightedScore * 5.5));
  };

  const getScoreCategory = (score: number): 'excellent' | 'good' | 'fair' | 'poor' | 'very-poor' => {
    if (score >= 800) return 'excellent';
    if (score >= 670) return 'good';
    if (score >= 580) return 'fair';
    return 'poor';
  };

  const generateRecommendations = (factors: CreditFactors): string[] => {
    const recommendations: string[] = [];
    
    if (factors.paymentHistory < 90) {
      recommendations.push("Set up automatic payments to avoid late payments");
    }
    if (factors.creditUtilization > 70) {
      recommendations.push("Pay down credit card balances to reduce utilization");
    }
    if (factors.creditAge < 60) {
      recommendations.push("Keep old credit accounts open to build credit history");
    }
    if (factors.creditMix < 70) {
      recommendations.push("Consider adding different types of credit (installment loans)");
    }
    if (factors.newCredit < 80) {
      recommendations.push("Avoid applying for multiple new credit accounts");
    }
    
    if (recommendations.length === 0) {
      recommendations.push("Your credit factors are well-balanced. Maintain current practices.");
    }
    
    return recommendations;
  };

  const calculateScoreBreakdown = (factors: CreditFactors): ScoreBreakdown[] => {
    return [
      {
        factor: "Payment History",
        weight: creditWeights.paymentHistory * 100,
        score: factors.paymentHistory,
        impact: factors.paymentHistory * creditWeights.paymentHistory
      },
      {
        factor: "Credit Utilization",
        weight: creditWeights.creditUtilization * 100,
        score: factors.creditUtilization,
        impact: factors.creditUtilization * creditWeights.creditUtilization
      },
      {
        factor: "Credit Age",
        weight: creditWeights.creditAge * 100,
        score: factors.creditAge,
        impact: factors.creditAge * creditWeights.creditAge
      },
      {
        factor: "Credit Mix",
        weight: creditWeights.creditMix * 100,
        score: factors.creditMix,
        impact: factors.creditMix * creditWeights.creditMix
      },
      {
        factor: "New Credit",
        weight: creditWeights.newCredit * 100,
        score: factors.newCredit,
        impact: factors.newCredit * creditWeights.newCredit
      }
    ];
  };

  const applyCreditAction = (action: CreditAction) => {
    const newFactors = { ...factors };
    
    switch (action.action) {
      case "Pay all bills on time for 6 months":
        newFactors.paymentHistory = Math.min(100, newFactors.paymentHistory + 15);
        break;
      case "Reduce credit utilization to 30%":
        newFactors.creditUtilization = Math.min(100, newFactors.creditUtilization + 25);
        break;
      case "Keep old accounts open":
        newFactors.creditAge = Math.min(100, newFactors.creditAge + 10);
        break;
      case "Diversify credit mix":
        newFactors.creditMix = Math.min(100, newFactors.creditMix + 8);
        break;
      case "Limit new credit applications":
        newFactors.newCredit = Math.min(100, newFactors.newCredit + 5);
        break;
      case "Dispute errors on credit report":
        newFactors.paymentHistory = Math.min(100, newFactors.paymentHistory + 20);
        break;
      case "Pay off high-interest debt":
        newFactors.creditUtilization = Math.min(100, newFactors.creditUtilization + 30);
        break;
      case "Become authorized user":
        newFactors.creditAge = Math.min(100, newFactors.creditAge + 12);
        break;
    }
    
    setFactors(newFactors);
  };

  useEffect(() => {
    const currentScore = calculateCreditScore(factors);
    const category = getScoreCategory(currentScore);
    const recommendations = generateRecommendations(factors);
    const breakdown = calculateScoreBreakdown(factors);
    
    setFactors(prev => ({
      ...prev,
      currentScore,
      scoreCategory: category,
      recommendations
    }));
    setScoreBreakdown(breakdown);
  }, [factors.paymentHistory, factors.creditUtilization, factors.creditAge, factors.creditMix, factors.newCredit]);

  useEffect(() => {
    if (selectedAction) {
      const action = creditActions.find(a => a.action === selectedAction);
      if (action) {
        const simulatedFactors = { ...factors };
        
        switch (action.action) {
          case "Pay all bills on time for 6 months":
            simulatedFactors.paymentHistory = Math.min(100, factors.paymentHistory + 15);
            break;
          case "Reduce credit utilization to 30%":
            simulatedFactors.creditUtilization = Math.min(100, factors.creditUtilization + 25);
            break;
          case "Keep old accounts open":
            simulatedFactors.creditAge = Math.min(100, factors.creditAge + 10);
            break;
          case "Diversify credit mix":
            simulatedFactors.creditMix = Math.min(100, factors.creditMix + 8);
            break;
          case "Limit new credit applications":
            simulatedFactors.newCredit = Math.min(100, factors.newCredit + 5);
            break;
          case "Dispute errors on credit report":
            simulatedFactors.paymentHistory = Math.min(100, factors.paymentHistory + 20);
            break;
          case "Pay off high-interest debt":
            simulatedFactors.creditUtilization = Math.min(100, factors.creditUtilization + 30);
            break;
          case "Become authorized user":
            simulatedFactors.creditAge = Math.min(100, factors.creditAge + 12);
            break;
        }
        
        const simulatedScore = calculateCreditScore(simulatedFactors);
        const scoreChange = simulatedScore - factors.currentScore;
        
        setFactors(prev => ({
          ...prev,
          simulatedScore,
          scoreChange
        }));
      }
    } else {
      setFactors(prev => ({
        ...prev,
        simulatedScore: prev.currentScore,
        scoreChange: 0
      }));
    }
  }, [selectedAction, factors]);

  const copyToClipboard = (content: string, type: 'summary' | 'breakdown') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  const factorsChartData = [
    { name: 'Payment History', score: factors.paymentHistory, weight: creditWeights.paymentHistory * 100 },
    { name: 'Credit Utilization', score: factors.creditUtilization, weight: creditWeights.creditUtilization * 100 },
    { name: 'Credit Age', score: factors.creditAge, weight: creditWeights.creditAge * 100 },
    { name: 'Credit Mix', score: factors.creditMix, weight: creditWeights.creditMix * 100 },
    { name: 'New Credit', score: factors.newCredit, weight: creditWeights.newCredit * 100 },
  ];

  const impactChartData = [
    { name: 'Current Score', score: factors.currentScore },
    { name: 'Simulated Score', score: factors.simulatedScore },
  ];

  const breakdownChartData = scoreBreakdown.map(item => ({
    name: item.factor,
    value: item.impact,
    fill: scoreRanges[factors.scoreCategory].color
  }));

  const tool = getToolById('credit-score-simulator-online');

  const getScoreColor = (score: number) => {
    if (score >= 800) return 'text-success';
    if (score >= 670) return 'text-primary';
    if (score >= 580) return 'text-warning';
    return 'text-error';
  };

  const getScoreEmoji = (category: string) => {
    switch (category) {
      case 'excellent': return '🏆';
      case 'good': return '👍';
      case 'fair': return '⚠️';
      case 'poor': return '📉';
      default: return '📊';
    }
  };

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Credit Score Simulator
              </h2>
              <button
                onClick={() => copyToClipboard(
                  `Credit Score Analysis\nCurrent Score: ${factors.currentScore} (${factors.scoreCategory})\nPayment History: ${factors.paymentHistory}%\nCredit Utilization: ${factors.creditUtilization}%\nCredit Age: ${factors.creditAge}%\nCredit Mix: ${factors.creditMix}%\nNew Credit: ${factors.newCredit}%`,
                  'summary'
                )}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {copied === "summary" ? "Copied!" : "Copy Summary"}
              </button>
            </div>
            <p className="text-sm text-base-content/70">
              Simulate how different financial actions affect your credit score
            </p>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Payment History (%)</span>
                <span className="label-text-alt">{factors.paymentHistory}%</span>
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={factors.paymentHistory}
                onChange={(e) => setFactors({ ...factors, paymentHistory: Number(e.target.value) })}
                className="range range-primary"
                step="5"
              />
              <div className="flex justify-between text-xs text-base-content/60 mt-1">
                <span>Poor (0%)</span>
                <span>Excellent (100%)</span>
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Credit Utilization (%)</span>
                <span className="label-text-alt">{factors.creditUtilization}%</span>
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={factors.creditUtilization}
                onChange={(e) => setFactors({ ...factors, creditUtilization: Number(e.target.value) })}
                className="range range-primary"
                step="5"
              />
              <div className="flex justify-between text-xs text-base-content/60 mt-1">
                <span>High (0%)</span>
                <span>Low (100%)</span>
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Credit Age (%)</span>
                <span className="label-text-alt">{factors.creditAge}%</span>
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={factors.creditAge}
                onChange={(e) => setFactors({ ...factors, creditAge: Number(e.target.value) })}
                className="range range-primary"
                step="5"
              />
              <div className="flex justify-between text-xs text-base-content/60 mt-1">
                <span>New (0%)</span>
                <span>Old (100%)</span>
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Credit Mix (%)</span>
                <span className="label-text-alt">{factors.creditMix}%</span>
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={factors.creditMix}
                onChange={(e) => setFactors({ ...factors, creditMix: Number(e.target.value) })}
                className="range range-primary"
                step="5"
              />
              <div className="flex justify-between text-xs text-base-content/60 mt-1">
                <span>Limited (0%)</span>
                <span>Diverse (100%)</span>
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">New Credit (%)</span>
                <span className="label-text-alt">{factors.newCredit}%</span>
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={factors.newCredit}
                onChange={(e) => setFactors({ ...factors, newCredit: Number(e.target.value) })}
                className="range range-primary"
                step="5"
              />
              <div className="flex justify-between text-xs text-base-content/60 mt-1">
                <span>Many (0%)</span>
                <span>Few (100%)</span>
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Simulate Credit Action</span>
              </label>
              <select
                value={selectedAction}
                onChange={(e) => setSelectedAction(e.target.value)}
                className="select select-bordered w-full"
              >
                <option value="">Select an action to simulate...</option>
                {creditActions.map((action) => (
                  <option key={action.action} value={action.action}>
                    {action.action} (+{action.impact} points)
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
        
        <div className="space-y-3 flex-1">
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Current Credit Score</h3>
              <div className="text-center space-y-3">
                <div className="text-4xl">{getScoreEmoji(factors.scoreCategory)}</div>
                <div className={`text-3xl font-bold ${getScoreColor(factors.currentScore)}`}>
                  {factors.currentScore}
                </div>
                <div className="text-lg font-semibold capitalize">
                  {factors.scoreCategory}
                </div>
              </div>
            </div>
          </div>

          {selectedAction && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Simulated Score</h3>
                <div className="text-center space-y-3">
                  <div className="text-4xl">🎯</div>
                  <div className={`text-3xl font-bold ${getScoreColor(factors.simulatedScore)}`}>
                    {factors.simulatedScore}
                  </div>
                  <div className={`text-lg font-semibold ${factors.scoreChange > 0 ? 'text-success' : 'text-error'}`}>
                    {factors.scoreChange > 0 ? '+' : ''}{factors.scoreChange} points
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Score Breakdown</h3>
              <div className="space-y-3">
                {scoreBreakdown.map((item) => (
                  <div key={item.factor} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>{item.factor}</span>
                      <span className="font-mono">{item.score}%</span>
                    </div>
                    <div className="w-full bg-base-200 rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-300"
                        style={{ width: `${item.score}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">Recommendations</h3>
          <div className="space-y-3">
            {factors.recommendations.map((recommendation, index) => (
              <div key={index} className="flex items-start gap-3 p-3 bg-base-200/50 rounded-lg">
                <div className="text-primary text-lg">💡</div>
                <p className="text-sm">{recommendation}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">Credit Improvement Actions</h3>
          <div className="overflow-x-auto">
            <table className="table table-zebra w-full">
              <thead>
                <tr>
                  <th>Action</th>
                  <th>Impact</th>
                  <th>Description</th>
                  <th>Timeframe</th>
                  <th>Apply</th>
                </tr>
              </thead>
              <tbody>
                {creditActions.map((action) => (
                  <tr key={action.action}>
                    <td className="font-medium">{action.action}</td>
                    <td className="font-mono text-success">+{action.impact}</td>
                    <td className="text-sm">{action.description}</td>
                    <td className="text-sm">{action.timeframe}</td>
                    <td>
                      <button
                        onClick={() => applyCreditAction(action)}
                        className="btn btn-primary btn-xs"
                      >
                        Apply
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      
      <ToolFAQ faqs={tool?.faqs || []} />
    </div>
  );
}
