"use client";

import { useState, useEffect } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Legend,
} from "chart.js";
import { Line as LineChartJS } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Legend
);

interface SavingsGoalInputs {
  targetAmount: number;
  currentSavings: number;
  monthlyContribution: number;
  expectedReturn: number;
  targetDate: string;
}

interface MonthlyProgress {
  month: number;
  savings: number;
  contribution: number;
  interest: number;
  targetAmount: number;
}

export default function SavingsGoalCalculator() {
  const [inputs, setInputs] = useState<SavingsGoalInputs>({
    targetAmount: 1000000,
    currentSavings: 100000,
    monthlyContribution: 10000,
    expectedReturn: 8,
    targetDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  });

  const [timeToReach, setTimeToReach] = useState(0);
  const [requiredMonthlyContribution, setRequiredMonthlyContribution] = useState(0);
  const [monthlyProgress, setMonthlyProgress] = useState<MonthlyProgress[]>([]);
  const [copied, setCopied] = useState<null | "summary">(null);

  const calculateSavingsGoal = () => {
    const gap = Math.max(0, inputs.targetAmount - inputs.currentSavings);
    const monthlyReturn = inputs.expectedReturn / 100 / 12;
    
    // Calculate time to reach goal
    if (gap <= 0) {
      setTimeToReach(0);
    } else if (inputs.monthlyContribution <= 0) {
      setTimeToReach(999);
    } else {
      let n = 0;
      let currentValue = inputs.currentSavings;
      while (currentValue < inputs.targetAmount && n < 600) {
        currentValue = currentValue * (1 + monthlyReturn) + inputs.monthlyContribution;
        n++;
      }
      setTimeToReach(n);
    }
    
    // Calculate required monthly contribution
    const targetDate = new Date(inputs.targetDate);
    const currentDate = new Date();
    const monthsToTarget = Math.max(0, (targetDate.getFullYear() - currentDate.getFullYear()) * 12 + 
      (targetDate.getMonth() - currentDate.getMonth()));
    
    if (gap > 0 && monthsToTarget > 0 && monthlyReturn > 0) {
      const requiredPMT = (inputs.targetAmount - inputs.currentSavings * Math.pow(1 + monthlyReturn, monthsToTarget)) / 
        ((Math.pow(1 + monthlyReturn, monthsToTarget) - 1) / monthlyReturn);
      setRequiredMonthlyContribution(Math.max(0, Math.round(requiredPMT)));
    } else {
      setRequiredMonthlyContribution(Math.max(0, Math.round(gap / monthsToTarget)));
    }

    // Generate monthly progress
    const progress: MonthlyProgress[] = [];
    let currentSavings = inputs.currentSavings;
    const maxMonths = Math.min(120, Math.max(timeToReach + 12, 60));
    
    for (let month = 0; month <= maxMonths; month++) {
      const contribution = inputs.monthlyContribution;
      const interest = currentSavings * monthlyReturn;
      progress.push({
        month,
        savings: Math.round(currentSavings),
        contribution: Math.round(contribution),
        interest: Math.round(interest),
        targetAmount: Math.round(inputs.targetAmount)
      });
      currentSavings = currentSavings + contribution + interest;
    }
    setMonthlyProgress(progress);
  };

  useEffect(() => {
    calculateSavingsGoal();
  }, [inputs]);

  const progressChartData = {
    labels: monthlyProgress.map(p => `Month ${p.month}`),
    datasets: [
      {
        label: "Current Savings",
        data: monthlyProgress.map(p => p.savings),
        borderColor: "rgba(54, 162, 235, 1)",
        backgroundColor: "rgba(54, 162, 235, 0.1)",
        fill: true,
        tension: 0.4,
      },
      {
        label: "Target Amount",
        data: monthlyProgress.map(p => p.targetAmount),
        borderColor: "rgba(255, 99, 132, 1)",
        backgroundColor: "rgba(255, 99, 132, 0.1)",
        fill: false,
        borderDash: [5, 5],
        tension: 0.4,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: "bottom" as const },
      tooltip: {
        callbacks: {
          label: function (context: { parsed: { y: number } }) {
            return `₹${context.parsed.y.toLocaleString()}`;
          },
        },
      },
    },
  };

  const copySummary = () => {
    const text = `Savings Goal Calculator Summary

Target Amount: ₹${inputs.targetAmount.toLocaleString()}
Current Savings: ₹${inputs.currentSavings.toLocaleString()}
Monthly Contribution: ₹${inputs.monthlyContribution.toLocaleString()}
Expected Return: ${inputs.expectedReturn}%
Time to Reach Goal: ${timeToReach === 0 ? "Already reached!" : timeToReach === 999 ? "Never (increase contribution)" : `${timeToReach} months`}
Required Monthly Contribution: ₹${requiredMonthlyContribution.toLocaleString()}`;
    navigator.clipboard.writeText(text);
    setCopied("summary");
    setTimeout(() => setCopied(null), 1000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>, key: keyof SavingsGoalInputs) => {
    setInputs(prev => ({
      ...prev,
      [key]: e.target.type === 'number' ? Number(e.target.value) : e.target.value
    }));
  };

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Savings Goal Calculator
              </h2>
              <button
                onClick={copySummary}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {copied === "summary" ? "Copied!" : "Copy Summary"}
              </button>
            </div>
            <p className="text-sm text-base-content/70">
              Plan how long it takes to reach your savings goal with regular contributions
            </p>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Target Amount (₹)</span>
              </label>
              <input
                type="number"
                value={inputs.targetAmount}
                onChange={(e) => handleInputChange(e, 'targetAmount')}
                className="input input-bordered w-full"
                min="0"
                step="1000"
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Current Savings (₹)</span>
              </label>
              <input
                type="number"
                value={inputs.currentSavings}
                onChange={(e) => handleInputChange(e, 'currentSavings')}
                className="input input-bordered w-full"
                min="0"
                step="1000"
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Monthly Contribution (₹)</span>
              </label>
              <input
                type="number"
                value={inputs.monthlyContribution}
                onChange={(e) => handleInputChange(e, 'monthlyContribution')}
                className="input input-bordered w-full"
                min="0"
                step="100"
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Expected Annual Return (%)</span>
              </label>
              <input
                type="number"
                value={inputs.expectedReturn}
                onChange={(e) => handleInputChange(e, 'expectedReturn')}
                className="input input-bordered w-full"
                min="0"
                max="20"
                step="0.1"
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Target Date</span>
              </label>
              <input
                type="date"
                value={inputs.targetDate}
                onChange={(e) => handleInputChange(e, 'targetDate')}
                className="input input-bordered w-full"
              />
            </div>
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Savings Goal Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Target Amount:</span>
                  <span className="font-bold text-lg text-primary">₹{inputs.targetAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Current Savings:</span>
                  <span className="font-semibold">₹{inputs.currentSavings.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Gap to Target:</span>
                  <span className="font-semibold text-warning">₹{(inputs.targetAmount - inputs.currentSavings).toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Time to Reach Goal:</span>
                  <span className="font-semibold">
                    {timeToReach === 0 ? "Already reached!" : 
                     timeToReach === 999 ? "Never (increase contribution)" : 
                     `${timeToReach} months (${Math.round(timeToReach / 12)} years)`}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Required Monthly Contribution:</span>
                  <span className="font-semibold">₹{requiredMonthlyContribution.toLocaleString()}</span>
                </div>
                <div className="divider"></div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Expected Return:</span>
                  <span className="font-semibold">{inputs.expectedReturn}%</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Charts Section */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Savings Progress</h3>
              <div className="h-64">
                <LineChartJS data={progressChartData} options={chartOptions} />
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About Savings Goals</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Setting and achieving savings goals is crucial for financial security. This calculator helps you plan how much to save regularly to reach your target amount, considering compound interest.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Tips for reaching your goal:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Start early to benefit from compound interest</li>
                  <li>• Automate your savings contributions</li>
                  <li>• Increase contributions when possible</li>
                  <li>• Consider higher-yield investment options</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Common savings goals:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Emergency fund (3-6 months expenses)</li>
                  <li>• Down payment for home</li>
                  <li>• Vacation or travel fund</li>
                  <li>• Education or skill development</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* FAQ Section */}
    </div>
  );
} 
