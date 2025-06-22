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
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  Filler,
} from "chart.js";
import { Line, Doughnut } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  Filler
);

interface EmergencyFundInputs {
  monthlyExpenses: number;
  monthsToCover: number;
  currentEmergencyFund: number;
  monthlySavings: number;
  expectedReturn: number;
  jobSecurity: 'high' | 'medium' | 'low';
  dependents: number;
  healthInsurance: boolean;
}

interface EmergencyFundScenario {
  name: string;
  months: number;
  targetAmount: number;
  timeToReach: number;
  monthlyContribution: number;
}

interface MonthlyProgress {
  month: number;
  currentFund: number;
  targetFund: number;
  gap: number;
}

export default function EmergencyFundCalculator() {
  const [inputs, setInputs] = useState<EmergencyFundInputs>({
    monthlyExpenses: 50000,
    monthsToCover: 6,
    currentEmergencyFund: 100000,
    monthlySavings: 10000,
    expectedReturn: 4,
    jobSecurity: 'medium',
    dependents: 0,
    healthInsurance: true,
  });

  const [targetEmergencyFund, setTargetEmergencyFund] = useState(0);
  const [timeToReach, setTimeToReach] = useState(0);
  const [scenarios, setScenarios] = useState<EmergencyFundScenario[]>([]);
  const [monthlyProgress, setMonthlyProgress] = useState<MonthlyProgress[]>([]);
  const [copied, setCopied] = useState<null | "summary">(null);
  const [activeChart, setActiveChart] = useState<'progress' | 'scenarios'>('progress');

  // Calculate emergency fund requirements
  const calculateEmergencyFund = () => {
    // Base emergency fund calculation
    let baseTarget = inputs.monthlyExpenses * inputs.monthsToCover;
    
    // Adjust for job security
    const jobSecurityMultiplier = {
      high: 1,
      medium: 1.2,
      low: 1.5
    };
    
    // Adjust for dependents
    const dependentMultiplier = 1 + (inputs.dependents * 0.1);
    
    // Adjust for health insurance
    const healthMultiplier = inputs.healthInsurance ? 0.9 : 1.2;
    
    const adjustedTarget = baseTarget * jobSecurityMultiplier[inputs.jobSecurity] * dependentMultiplier * healthMultiplier;
    setTargetEmergencyFund(Math.round(adjustedTarget));
    
    // Calculate time to reach target
    const gap = Math.max(0, adjustedTarget - inputs.currentEmergencyFund);
    const monthlyReturn = inputs.expectedReturn / 100 / 12;
    
    if (gap <= 0) {
      setTimeToReach(0);
    } else if (inputs.monthlySavings <= 0) {
      setTimeToReach(999); // Never reach
    } else {
      // Using future value formula to solve for time
      // FV = PMT * [(1 + r)^n - 1] / r + PV * (1 + r)^n
      // Solving for n when FV = target
      let n = 0;
      let currentValue = inputs.currentEmergencyFund;
      while (currentValue < adjustedTarget && n < 120) { // Max 10 years
        currentValue = currentValue * (1 + monthlyReturn) + inputs.monthlySavings;
        n++;
      }
      setTimeToReach(n);
    }
    
    // Generate scenarios
    const scenarioMonths = [3, 6, 9, 12];
    const newScenarios: EmergencyFundScenario[] = scenarioMonths.map(months => {
      const scenarioTarget = inputs.monthlyExpenses * months * jobSecurityMultiplier[inputs.jobSecurity] * dependentMultiplier * healthMultiplier;
      const scenarioGap = Math.max(0, scenarioTarget - inputs.currentEmergencyFund);
      let scenarioTime = 0;
      
      if (scenarioGap > 0 && inputs.monthlySavings > 0) {
        let n = 0;
        let currentValue = inputs.currentEmergencyFund;
        while (currentValue < scenarioTarget && n < 120) {
          currentValue = currentValue * (1 + monthlyReturn) + inputs.monthlySavings;
          n++;
        }
        scenarioTime = n;
      }
      
      return {
        name: `${months} months`,
        months,
        targetAmount: Math.round(scenarioTarget),
        timeToReach: scenarioTime,
        monthlyContribution: inputs.monthlySavings
      };
    });
    setScenarios(newScenarios);
    
    // Generate monthly progress
    const progress: MonthlyProgress[] = [];
    let currentFund = inputs.currentEmergencyFund;
    for (let month = 0; month <= Math.min(60, timeToReach + 12); month++) {
      progress.push({
        month,
        currentFund: Math.round(currentFund),
        targetFund: Math.round(adjustedTarget),
        gap: Math.round(adjustedTarget - currentFund)
      });
      currentFund = currentFund * (1 + monthlyReturn) + inputs.monthlySavings;
    }
    setMonthlyProgress(progress);
  };

  useEffect(() => {
    calculateEmergencyFund();
    // eslint-disable-next-line
  }, [inputs]);

  // Chart data
  const progressChartData = {
    labels: monthlyProgress.map(p => `Month ${p.month}`),
    datasets: [
      {
        label: "Current Fund",
        data: monthlyProgress.map(p => p.currentFund),
        borderColor: "rgba(54, 162, 235, 1)",
        backgroundColor: "rgba(54, 162, 235, 0.1)",
        fill: true,
        tension: 0.4,
      },
      {
        label: "Target Fund",
        data: monthlyProgress.map(p => p.targetFund),
        borderColor: "rgba(255, 99, 132, 1)",
        backgroundColor: "rgba(255, 99, 132, 0.1)",
        fill: false,
        borderDash: [5, 5],
        tension: 0.4,
      },
    ],
  };

  const scenariosChartData = {
    labels: scenarios.map(s => s.name),
    datasets: [
      {
        label: "Target Amount (₹)",
        data: scenarios.map(s => s.targetAmount),
        backgroundColor: [
          "rgba(54, 162, 235, 0.8)",
          "rgba(255, 99, 132, 0.8)",
          "rgba(255, 205, 86, 0.8)",
          "rgba(75, 192, 192, 0.8)",
        ],
        borderColor: [
          "rgba(54, 162, 235, 1)",
          "rgba(255, 99, 132, 1)",
          "rgba(255, 205, 86, 1)",
          "rgba(75, 192, 192, 1)",
        ],
        borderWidth: 2,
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
          label: function (context: any) {
            return `${context.label}: ₹${context.parsed.toLocaleString()}`;
          },
        },
      },
    },
  };

  // Copy summary
  const copySummary = () => {
    const text = `Emergency Fund Calculator Summary

Monthly Expenses: ₹${inputs.monthlyExpenses.toLocaleString()}
Target Emergency Fund: ₹${targetEmergencyFund.toLocaleString()}
Current Emergency Fund: ₹${inputs.currentEmergencyFund.toLocaleString()}
Gap: ₹${(targetEmergencyFund - inputs.currentEmergencyFund).toLocaleString()}
Time to Reach Target: ${timeToReach} months
Monthly Savings Needed: ₹${inputs.monthlySavings.toLocaleString()}`;
    navigator.clipboard.writeText(text);
    setCopied("summary");
    setTimeout(() => setCopied(null), 1000);
  };

  const tool = getToolById("emergency-fund-calculator");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Emergency Fund Calculator
              </h2>
              <button
                onClick={copySummary}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {copied === "summary" ? "Copied!" : "Copy Summary"}
              </button>
            </div>
            <p className="text-sm text-base-content/70">
              Calculate how much emergency fund you need and how long to build it
            </p>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Monthly Expenses (₹)</span>
              </label>
              <input
                type="number"
                value={inputs.monthlyExpenses}
                onChange={(e) => setInputs({ ...inputs, monthlyExpenses: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                step="1000"
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Months to Cover</span>
              </label>
              <select
                value={inputs.monthsToCover}
                onChange={(e) => setInputs({ ...inputs, monthsToCover: Number(e.target.value) })}
                className="select select-bordered w-full"
              >
                <option value={3}>3 months</option>
                <option value={6}>6 months</option>
                <option value={9}>9 months</option>
                <option value={12}>12 months</option>
              </select>
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Current Emergency Fund (₹)</span>
              </label>
              <input
                type="number"
                value={inputs.currentEmergencyFund}
                onChange={(e) => setInputs({ ...inputs, currentEmergencyFund: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                step="1000"
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Monthly Savings (₹)</span>
              </label>
              <input
                type="number"
                value={inputs.monthlySavings}
                onChange={(e) => setInputs({ ...inputs, monthlySavings: Number(e.target.value) })}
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
                onChange={(e) => setInputs({ ...inputs, expectedReturn: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                max="10"
                step="0.1"
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Job Security</span>
              </label>
              <select
                value={inputs.jobSecurity}
                onChange={(e) => setInputs({ ...inputs, jobSecurity: e.target.value as 'high' | 'medium' | 'low' })}
                className="select select-bordered w-full"
              >
                <option value="high">High (Stable job)</option>
                <option value="medium">Medium (Some risk)</option>
                <option value="low">Low (Unstable/Contract)</option>
              </select>
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Number of Dependents</span>
              </label>
              <input
                type="number"
                value={inputs.dependents}
                onChange={(e) => setInputs({ ...inputs, dependents: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                max="10"
              />
            </div>
            
            <div className="form-control">
              <label className="label cursor-pointer">
                <span className="label-text font-medium text-base-content">Have Health Insurance</span>
                <input
                  type="checkbox"
                  checked={inputs.healthInsurance}
                  onChange={(e) => setInputs({ ...inputs, healthInsurance: e.target.checked })}
                  className="checkbox checkbox-primary"
                />
              </label>
            </div>
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Emergency Fund Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Target Emergency Fund:</span>
                  <span className="font-bold text-lg text-primary">₹{targetEmergencyFund.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Current Emergency Fund:</span>
                  <span className="font-semibold">₹{inputs.currentEmergencyFund.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Gap to Target:</span>
                  <span className="font-semibold text-warning">₹{(targetEmergencyFund - inputs.currentEmergencyFund).toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Time to Reach Target:</span>
                  <span className="font-semibold">{timeToReach === 0 ? "Already reached!" : timeToReach === 999 ? "Never (increase savings)" : `${timeToReach} months`}</span>
                </div>
                <div className="divider"></div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Monthly Expenses:</span>
                  <span className="font-semibold">₹{inputs.monthlyExpenses.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Months to Cover:</span>
                  <span className="font-semibold">{inputs.monthsToCover} months</span>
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
                    onClick={() => setActiveChart('progress')}
                    className={`btn btn-xs ${activeChart === 'progress' ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    Progress
                  </button>
                  <button
                    onClick={() => setActiveChart('scenarios')}
                    className={`btn btn-xs ${activeChart === 'scenarios' ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    Scenarios
                  </button>
                </div>
              </div>
              <div className="h-64">
                {activeChart === 'progress' && <Line data={progressChartData} options={chartOptions} />}
                {activeChart === 'scenarios' && <Doughnut data={scenariosChartData} options={chartOptions} />}
              </div>
            </div>
          </div>
          
          {/* Scenarios Table */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Emergency Fund Scenarios</h3>
              <div className="overflow-x-auto">
                <table className="table table-zebra w-full">
                  <thead>
                    <tr>
                      <th>Scenario</th>
                      <th>Target Amount (₹)</th>
                      <th>Time to Reach</th>
                      <th>Monthly Contribution</th>
                    </tr>
                  </thead>
                  <tbody>
                    {scenarios.map((scenario) => (
                      <tr key={scenario.name}>
                        <td className="font-mono">{scenario.name}</td>
                        <td className="font-mono">{scenario.targetAmount.toLocaleString()}</td>
                        <td className="font-mono">
                          {scenario.timeToReach === 0 ? "Already reached!" : 
                           scenario.timeToReach === 999 ? "Never" : 
                           `${scenario.timeToReach} months`}
                        </td>
                        <td className="font-mono">{scenario.monthlyContribution.toLocaleString()}</td>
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
          <h3 className="card-title text-base">About Emergency Funds</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              An emergency fund is a financial safety net designed to cover unexpected expenses or loss of income. It should be easily accessible and cover 3-12 months of your essential expenses, depending on your circumstances.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">When to use emergency fund:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Job loss or reduced income</li>
                  <li>• Medical emergencies</li>
                  <li>• Major home/car repairs</li>
                  <li>• Unexpected travel expenses</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Tips for building:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Start with a small goal (₹10,000)</li>
                  <li>• Automate monthly transfers</li>
                  <li>• Keep in high-yield savings</li>
                  <li>• Replenish after using</li>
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