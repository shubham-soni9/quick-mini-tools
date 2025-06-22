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
  currentAge: number;
  retirementAge: number;
  currentSalary: number;
  currentBalance: number;
  employeeContribution: number;
  employerMatch: number;
  employerMatchLimit: number;
  expectedReturn: number;
  salaryGrowth: number;
}

interface Results {
  totalContributions: number;
  employerMatchTotal: number;
  investmentGrowth: number;
  finalBalance: number;
  monthlyRetirementIncome: number;
  yearlyBreakdown: Array<{
    year: number;
    age: number;
    salary: number;
    employeeContribution: number;
    employerMatch: number;
    totalContribution: number;
    balance: number;
    investmentGrowth: number;
  }>;
}

export default function Calculator401k() {
  const [inputs, setInputs] = useState<Inputs>({
    currentAge: 30,
    retirementAge: 65,
    currentSalary: 75000,
    currentBalance: 25000,
    employeeContribution: 6,
    employerMatch: 50,
    employerMatchLimit: 6,
    expectedReturn: 7,
    salaryGrowth: 3,
  });

  const [results, setResults] = useState<Results>({
    totalContributions: 0,
    employerMatchTotal: 0,
    investmentGrowth: 0,
    finalBalance: 0,
    monthlyRetirementIncome: 0,
    yearlyBreakdown: [],
  });

  const [copied, setCopied] = useState<null | "summary">(null);
  const [activeChart, setActiveChart] = useState<'pie' | 'line' | 'bar'>('pie');

  const calculate401k = () => {
    const yearsToRetirement = inputs.retirementAge - inputs.currentAge;
    const breakdown: Results['yearlyBreakdown'] = [];
    
    let currentBalance = inputs.currentBalance;
    let totalContributions = 0;
    let employerMatchTotal = 0;
    let currentSalary = inputs.currentSalary;

    for (let year = 1; year <= yearsToRetirement; year++) {
      const age = inputs.currentAge + year;
      
      // Calculate salary for this year
      currentSalary = currentSalary * (1 + inputs.salaryGrowth / 100);
      
      // Calculate employee contribution
      const employeeContribution = (currentSalary * inputs.employeeContribution / 100);
      
      // Calculate employer match (up to the limit)
      const employerMatch = Math.min(
        employeeContribution * (inputs.employerMatch / 100),
        (currentSalary * inputs.employerMatchLimit / 100) * (inputs.employerMatch / 100)
      );
      
      const totalContribution = employeeContribution + employerMatch;
      
      // Calculate investment growth
      const investmentGrowth = currentBalance * (inputs.expectedReturn / 100);
      
      // Update balance
      currentBalance = currentBalance + totalContribution + investmentGrowth;
      
      totalContributions += employeeContribution;
      employerMatchTotal += employerMatch;
      
      breakdown.push({
        year,
        age,
        salary: Math.round(currentSalary),
        employeeContribution: Math.round(employeeContribution),
        employerMatch: Math.round(employerMatch),
        totalContribution: Math.round(totalContribution),
        balance: Math.round(currentBalance),
        investmentGrowth: Math.round(investmentGrowth),
      });
    }

    const finalBalance = currentBalance;
    const investmentGrowth = finalBalance - inputs.currentBalance - totalContributions - employerMatchTotal;
    
    // Calculate monthly retirement income (4% rule)
    const monthlyRetirementIncome = (finalBalance * 0.04) / 12;

    setResults({
      totalContributions: Math.round(totalContributions),
      employerMatchTotal: Math.round(employerMatchTotal),
      investmentGrowth: Math.round(investmentGrowth),
      finalBalance: Math.round(finalBalance),
      monthlyRetirementIncome: Math.round(monthlyRetirementIncome),
      yearlyBreakdown: breakdown,
    });
  };

  useEffect(() => {
    calculate401k();
  }, [inputs]);

  const copySummary = () => {
    const text = `401(k) Calculator Summary\n\nCurrent Age: ${inputs.currentAge}\nRetirement Age: ${inputs.retirementAge}\nCurrent Salary: $${inputs.currentSalary.toLocaleString()}\nCurrent Balance: $${inputs.currentBalance.toLocaleString()}\nEmployee Contribution: ${inputs.employeeContribution}%\nEmployer Match: ${inputs.employerMatch}% up to ${inputs.employerMatchLimit}%\n\nResults:\nTotal Employee Contributions: $${results.totalContributions.toLocaleString()}\nTotal Employer Match: $${results.employerMatchTotal.toLocaleString()}\nInvestment Growth: $${results.investmentGrowth.toLocaleString()}\nFinal Balance: $${results.finalBalance.toLocaleString()}\nMonthly Retirement Income: $${results.monthlyRetirementIncome.toLocaleString()}`;
    
    navigator.clipboard.writeText(text);
    setCopied("summary");
    setTimeout(() => setCopied(null), 1000);
  };

  const pieChartData = {
    labels: ['Current Balance', 'Employee Contributions', 'Employer Match', 'Investment Growth'],
    datasets: [{
      data: [
        inputs.currentBalance,
        results.totalContributions,
        results.employerMatchTotal,
        results.investmentGrowth
      ],
      backgroundColor: [
        'rgba(54, 162, 235, 0.8)',
        'rgba(75, 192, 192, 0.8)',
        'rgba(255, 205, 86, 0.8)',
        'rgba(255, 99, 132, 0.8)'
      ],
      borderColor: [
        'rgba(54, 162, 235, 1)',
        'rgba(75, 192, 192, 1)',
        'rgba(255, 205, 86, 1)',
        'rgba(255, 99, 132, 1)'
      ],
      borderWidth: 2
    }]
  };

  const lineChartData = {
    labels: results.yearlyBreakdown.slice(0, 20).map(row => `Age ${row.age}`),
    datasets: [
      {
        label: 'Account Balance',
        data: results.yearlyBreakdown.slice(0, 20).map(row => row.balance),
        borderColor: 'rgba(54, 162, 235, 1)',
        backgroundColor: 'rgba(54, 162, 235, 0.1)',
        fill: true,
        tension: 0.4
      },
      {
        label: 'Total Contributions',
        data: results.yearlyBreakdown.slice(0, 20).map(row => 
          results.yearlyBreakdown.slice(0, row.year).reduce((sum, r) => sum + r.totalContribution, 0)
        ),
        borderColor: 'rgba(75, 192, 192, 1)',
        backgroundColor: 'rgba(75, 192, 192, 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
  };

  const barChartData = {
    labels: ['Year 1-5', 'Year 6-10', 'Year 11-15', 'Year 16-20', 'Year 21-25', 'Year 26-30', 'Year 31-35'],
    datasets: [
      {
        label: 'Employee Contributions',
        data: [0, 0, 0, 0, 0, 0, 0], // Will be calculated
        backgroundColor: 'rgba(75, 192, 192, 0.8)'
      },
      {
        label: 'Employer Match',
        data: [0, 0, 0, 0, 0, 0, 0], // Will be calculated
        backgroundColor: 'rgba(255, 205, 86, 0.8)'
      }
    ]
  };

  // Calculate 5-year periods for bar chart
  useEffect(() => {
    if (results.yearlyBreakdown.length > 0) {
      const periods = [0, 0, 0, 0, 0, 0, 0];
      const employerPeriods = [0, 0, 0, 0, 0, 0, 0];
      
      results.yearlyBreakdown.forEach((row, index) => {
        const period = Math.floor(index / 5);
        if (period < 7) {
          periods[period] += row.employeeContribution;
          employerPeriods[period] += row.employerMatch;
        }
      });
      
      barChartData.datasets[0].data = periods;
      barChartData.datasets[1].data = employerPeriods;
    }
  }, [results.yearlyBreakdown]);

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

  const tool = getToolById("401k-calculator-online");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                401(k) Calculator
              </h2>
              <button
                onClick={copySummary}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {copied === "summary" ? "Copied!" : "Copy Summary"}
              </button>
            </div>
            <p className="text-sm text-base-content/70">
              Calculate your 401(k) retirement savings growth with employer matching
            </p>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Current Age</span>
              </label>
              <input
                type="number"
                value={inputs.currentAge}
                onChange={(e) => setInputs({ ...inputs, currentAge: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="18"
                max="80"
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Retirement Age</span>
              </label>
              <input
                type="number"
                value={inputs.retirementAge}
                onChange={(e) => setInputs({ ...inputs, retirementAge: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="50"
                max="80"
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Current Annual Salary ($)</span>
              </label>
              <input
                type="number"
                value={inputs.currentSalary}
                onChange={(e) => setInputs({ ...inputs, currentSalary: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                step="1000"
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Current 401(k) Balance ($)</span>
              </label>
              <input
                type="number"
                value={inputs.currentBalance}
                onChange={(e) => setInputs({ ...inputs, currentBalance: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                step="1000"
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Employee Contribution (%)</span>
              </label>
              <input
                type="number"
                value={inputs.employeeContribution}
                onChange={(e) => setInputs({ ...inputs, employeeContribution: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                max="100"
                step="0.1"
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Employer Match (%)</span>
              </label>
              <input
                type="number"
                value={inputs.employerMatch}
                onChange={(e) => setInputs({ ...inputs, employerMatch: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                max="100"
                step="0.1"
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Employer Match Limit (%)</span>
              </label>
              <input
                type="number"
                value={inputs.employerMatchLimit}
                onChange={(e) => setInputs({ ...inputs, employerMatchLimit: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                max="100"
                step="0.1"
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
                max="20"
                step="0.1"
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Annual Salary Growth (%)</span>
              </label>
              <input
                type="number"
                value={inputs.salaryGrowth}
                onChange={(e) => setInputs({ ...inputs, salaryGrowth: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                max="10"
                step="0.1"
              />
            </div>
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">401(k) Projection Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Final Balance:</span>
                  <span className="font-bold text-lg text-primary">${results.finalBalance.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Employee Contributions:</span>
                  <span className="font-semibold">${results.totalContributions.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Employer Match:</span>
                  <span className="font-semibold">${results.employerMatchTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Investment Growth:</span>
                  <span className="font-semibold">${results.investmentGrowth.toLocaleString()}</span>
                </div>
                <div className="divider"></div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Years to Retirement:</span>
                  <span className="font-semibold">{inputs.retirementAge - inputs.currentAge} years</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Monthly Retirement Income (4% rule):</span>
                  <span className="font-semibold text-success">${results.monthlyRetirementIncome.toLocaleString()}</span>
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
          
          {/* Yearly Breakdown */}
          {results.yearlyBreakdown.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Yearly Breakdown (First 10 Years)</h3>
                <div className="overflow-x-auto">
                  <table className="table table-zebra w-full">
                    <thead>
                      <tr>
                        <th>Year</th>
                        <th>Age</th>
                        <th>Salary</th>
                        <th>Employee Cont.</th>
                        <th>Employer Match</th>
                        <th>Total Cont.</th>
                        <th>Balance</th>
                      </tr>
                    </thead>
                    <tbody>
                      {results.yearlyBreakdown.slice(0, 10).map((row) => (
                        <tr key={row.year}>
                          <td className="font-mono">{row.year}</td>
                          <td className="font-mono">{row.age}</td>
                          <td className="font-mono">${row.salary.toLocaleString()}</td>
                          <td className="font-mono">${row.employeeContribution.toLocaleString()}</td>
                          <td className="font-mono">${row.employerMatch.toLocaleString()}</td>
                          <td className="font-mono">${row.totalContribution.toLocaleString()}</td>
                          <td className="font-mono">${row.balance.toLocaleString()}</td>
                        </tr>
                      ))}
                      {results.yearlyBreakdown.length > 10 && (
                        <tr>
                          <td colSpan={7} className="text-center text-base-content/60">
                            ... and {results.yearlyBreakdown.length - 10} more years
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About 401(k) Plans</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              A 401(k) is a retirement savings plan sponsored by an employer that allows employees to save and invest a portion of their paycheck before taxes are taken out. Many employers offer matching contributions, which is essentially free money for your retirement.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Key Benefits:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Tax-deferred growth on contributions</li>
                  <li>• Employer matching contributions</li>
                  <li>• Automatic payroll deductions</li>
                  <li>• Higher contribution limits than IRAs</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Important Considerations:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Early withdrawals subject to penalties</li>
                  <li>• Required minimum distributions after age 72</li>
                  <li>• Investment options limited by employer</li>
                  <li>• Vesting schedules may apply to employer match</li>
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