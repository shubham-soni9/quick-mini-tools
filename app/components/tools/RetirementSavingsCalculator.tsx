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
  lifeExpectancy: number;
  currentAnnualIncome: number;
  desiredRetirementIncome: number;
  currentSavings: number;
  expectedReturn: number;
  inflationRate: number;
  socialSecurityIncome: number;
  otherIncome: number;
}

interface Results {
  totalRetirementNeeds: number;
  requiredSavings: number;
  monthlySavingsNeeded: number;
  savingsGap: number;
  yearlyBreakdown: Array<{
    year: number;
    age: number;
    currentSavings: number;
    newSavings: number;
    investmentGrowth: number;
    totalSavings: number;
    retirementNeeds: number;
    gap: number;
  }>;
}

export default function RetirementSavingsCalculator() {
  const [inputs, setInputs] = useState<Inputs>({
    currentAge: 35,
    retirementAge: 65,
    lifeExpectancy: 85,
    currentAnnualIncome: 75000,
    desiredRetirementIncome: 60000,
    currentSavings: 100000,
    expectedReturn: 7,
    inflationRate: 2.5,
    socialSecurityIncome: 2000,
    otherIncome: 0,
  });

  const [results, setResults] = useState<Results>({
    totalRetirementNeeds: 0,
    requiredSavings: 0,
    monthlySavingsNeeded: 0,
    savingsGap: 0,
    yearlyBreakdown: [],
  });

  const [copied, setCopied] = useState<null | "summary">(null);
  const [activeChart, setActiveChart] = useState<'pie' | 'line' | 'bar'>('pie');

  const calculateRetirement = () => {
    const yearsToRetirement = inputs.retirementAge - inputs.currentAge;
    const yearsInRetirement = inputs.lifeExpectancy - inputs.retirementAge;
    
    // Calculate inflation-adjusted retirement income needs
    const inflationFactor = Math.pow(1 + inputs.inflationRate / 100, yearsToRetirement);
    const inflatedRetirementIncome = inputs.desiredRetirementIncome * inflationFactor;
    
    // Calculate total retirement needs (simplified - could be more complex)
    const totalRetirementNeeds = (inflatedRetirementIncome - inputs.socialSecurityIncome * 12 - inputs.otherIncome * 12) * yearsInRetirement;
    
    // Calculate required savings at retirement
    const requiredSavings = totalRetirementNeeds / Math.pow(1 + inputs.expectedReturn / 100, yearsInRetirement);
    
    // Calculate how much current savings will grow
    const futureCurrentSavings = inputs.currentSavings * Math.pow(1 + inputs.expectedReturn / 100, yearsToRetirement);
    
    // Calculate savings gap
    const savingsGap = Math.max(0, requiredSavings - futureCurrentSavings);
    
    // Calculate monthly savings needed
    const monthlySavingsNeeded = savingsGap > 0 
      ? (savingsGap * (inputs.expectedReturn / 100 / 12)) / (Math.pow(1 + inputs.expectedReturn / 100 / 12, yearsToRetirement * 12) - 1)
      : 0;
    
    // Generate yearly breakdown
    const breakdown: Results['yearlyBreakdown'] = [];
    let currentSavings = inputs.currentSavings;
    
    for (let year = 1; year <= yearsToRetirement; year++) {
      const age = inputs.currentAge + year;
      const newSavings = monthlySavingsNeeded * 12;
      const investmentGrowth = currentSavings * (inputs.expectedReturn / 100);
      const totalSavings = currentSavings + newSavings + investmentGrowth;
      
      // Calculate retirement needs at this point (simplified)
      const yearsRemaining = yearsToRetirement - year;
      const retirementNeeds = requiredSavings / Math.pow(1 + inputs.expectedReturn / 100, yearsRemaining);
      const gap = Math.max(0, retirementNeeds - totalSavings);
      
      breakdown.push({
        year,
        age,
        currentSavings: Math.round(currentSavings),
        newSavings: Math.round(newSavings),
        investmentGrowth: Math.round(investmentGrowth),
        totalSavings: Math.round(totalSavings),
        retirementNeeds: Math.round(retirementNeeds),
        gap: Math.round(gap),
      });
      
      currentSavings = totalSavings;
    }

    setResults({
      totalRetirementNeeds: Math.round(totalRetirementNeeds),
      requiredSavings: Math.round(requiredSavings),
      monthlySavingsNeeded: Math.round(monthlySavingsNeeded),
      savingsGap: Math.round(savingsGap),
      yearlyBreakdown: breakdown,
    });
  };

  useEffect(() => {
    calculateRetirement();
  }, [inputs]);

  const copySummary = () => {
    const text = `Retirement Savings Calculator Summary\n\nCurrent Age: ${inputs.currentAge}\nRetirement Age: ${inputs.retirementAge}\nLife Expectancy: ${inputs.lifeExpectancy}\nCurrent Annual Income: $${inputs.currentAnnualIncome.toLocaleString()}\nDesired Retirement Income: $${inputs.desiredRetirementIncome.toLocaleString()}\nCurrent Savings: $${inputs.currentSavings.toLocaleString()}\n\nResults:\nTotal Retirement Needs: $${results.totalRetirementNeeds.toLocaleString()}\nRequired Savings at Retirement: $${results.requiredSavings.toLocaleString()}\nMonthly Savings Needed: $${results.monthlySavingsNeeded.toLocaleString()}\nSavings Gap: $${results.savingsGap.toLocaleString()}`;
    
    navigator.clipboard.writeText(text);
    setCopied("summary");
    setTimeout(() => setCopied(null), 1000);
  };

  const pieChartData = {
    labels: ['Current Savings', 'Required Additional Savings', 'Social Security', 'Other Income'],
    datasets: [{
      data: [
        inputs.currentSavings,
        results.savingsGap,
        inputs.socialSecurityIncome * 12 * (inputs.lifeExpectancy - inputs.retirementAge),
        inputs.otherIncome * 12 * (inputs.lifeExpectancy - inputs.retirementAge)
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
    labels: results.yearlyBreakdown.slice(0, 20).map(row => `Age ${row.age}`),
    datasets: [
      {
        label: 'Total Savings',
        data: results.yearlyBreakdown.slice(0, 20).map(row => row.totalSavings),
        borderColor: 'rgba(54, 162, 235, 1)',
        backgroundColor: 'rgba(54, 162, 235, 0.1)',
        fill: true,
        tension: 0.4
      },
      {
        label: 'Required Savings',
        data: results.yearlyBreakdown.slice(0, 20).map(row => row.retirementNeeds),
        borderColor: 'rgba(255, 99, 132, 1)',
        backgroundColor: 'rgba(255, 99, 132, 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
  };

  const barChartData = {
    labels: ['Year 1-5', 'Year 6-10', 'Year 11-15', 'Year 16-20', 'Year 21-25', 'Year 26-30'],
    datasets: [
      {
        label: 'New Savings',
        data: [0, 0, 0, 0, 0, 0], // Will be calculated
        backgroundColor: 'rgba(75, 192, 192, 0.8)'
      },
      {
        label: 'Investment Growth',
        data: [0, 0, 0, 0, 0, 0], // Will be calculated
        backgroundColor: 'rgba(255, 205, 86, 0.8)'
      }
    ]
  };

  // Calculate 5-year periods for bar chart
  useEffect(() => {
    if (results.yearlyBreakdown.length > 0) {
      const newSavingsPeriods = [0, 0, 0, 0, 0, 0];
      const growthPeriods = [0, 0, 0, 0, 0, 0];
      
      results.yearlyBreakdown.forEach((row, index) => {
        const period = Math.floor(index / 5);
        if (period < 6) {
          newSavingsPeriods[period] += row.newSavings;
          growthPeriods[period] += row.investmentGrowth;
        }
      });
      
      barChartData.datasets[0].data = newSavingsPeriods;
      barChartData.datasets[1].data = growthPeriods;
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

  const tool = getToolById("retirement-savings-calculator");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Retirement Savings Calculator
              </h2>
              <button
                onClick={copySummary}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {copied === "summary" ? "Copied!" : "Copy Summary"}
              </button>
            </div>
            <p className="text-sm text-base-content/70">
              Calculate how much you need to save for a comfortable retirement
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
                <span className="label-text font-medium text-base-content">Life Expectancy</span>
              </label>
              <input
                type="number"
                value={inputs.lifeExpectancy}
                onChange={(e) => setInputs({ ...inputs, lifeExpectancy: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="70"
                max="100"
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Current Annual Income ($)</span>
              </label>
              <input
                type="number"
                value={inputs.currentAnnualIncome}
                onChange={(e) => setInputs({ ...inputs, currentAnnualIncome: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                step="1000"
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Desired Annual Retirement Income ($)</span>
              </label>
              <input
                type="number"
                value={inputs.desiredRetirementIncome}
                onChange={(e) => setInputs({ ...inputs, desiredRetirementIncome: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                step="1000"
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Current Savings ($)</span>
              </label>
              <input
                type="number"
                value={inputs.currentSavings}
                onChange={(e) => setInputs({ ...inputs, currentSavings: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                step="1000"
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
                <span className="label-text font-medium text-base-content">Expected Inflation Rate (%)</span>
              </label>
              <input
                type="number"
                value={inputs.inflationRate}
                onChange={(e) => setInputs({ ...inputs, inflationRate: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                max="10"
                step="0.1"
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Monthly Social Security Income ($)</span>
              </label>
              <input
                type="number"
                value={inputs.socialSecurityIncome}
                onChange={(e) => setInputs({ ...inputs, socialSecurityIncome: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                step="100"
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Monthly Other Income ($)</span>
              </label>
              <input
                type="number"
                value={inputs.otherIncome}
                onChange={(e) => setInputs({ ...inputs, otherIncome: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                step="100"
              />
            </div>
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Retirement Analysis</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Total Retirement Needs:</span>
                  <span className="font-bold text-lg text-primary">${results.totalRetirementNeeds.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Required Savings at Retirement:</span>
                  <span className="font-semibold">${results.requiredSavings.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Monthly Savings Needed:</span>
                  <span className="font-semibold text-success">${results.monthlySavingsNeeded.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Savings Gap:</span>
                  <span className={`font-semibold ${results.savingsGap > 0 ? 'text-error' : 'text-success'}`}>
                    ${results.savingsGap.toLocaleString()}
                  </span>
                </div>
                <div className="divider"></div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Years to Retirement:</span>
                  <span className="font-semibold">{inputs.retirementAge - inputs.currentAge} years</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Years in Retirement:</span>
                  <span className="font-semibold">{inputs.lifeExpectancy - inputs.retirementAge} years</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Replacement Ratio:</span>
                  <span className="font-semibold">{((inputs.desiredRetirementIncome / inputs.currentAnnualIncome) * 100).toFixed(1)}%</span>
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
                <h3 className="card-title text-base">Savings Projection (First 10 Years)</h3>
                <div className="overflow-x-auto">
                  <table className="table table-zebra w-full">
                    <thead>
                      <tr>
                        <th>Year</th>
                        <th>Age</th>
                        <th>Current Savings</th>
                        <th>New Savings</th>
                        <th>Growth</th>
                        <th>Total Savings</th>
                        <th>Gap</th>
                      </tr>
                    </thead>
                    <tbody>
                      {results.yearlyBreakdown.slice(0, 10).map((row) => (
                        <tr key={row.year}>
                          <td className="font-mono">{row.year}</td>
                          <td className="font-mono">{row.age}</td>
                          <td className="font-mono">${row.currentSavings.toLocaleString()}</td>
                          <td className="font-mono">${row.newSavings.toLocaleString()}</td>
                          <td className="font-mono">${row.investmentGrowth.toLocaleString()}</td>
                          <td className="font-mono">${row.totalSavings.toLocaleString()}</td>
                          <td className={`font-mono ${row.gap > 0 ? 'text-error' : 'text-success'}`}>
                            ${row.gap.toLocaleString()}
                          </td>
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
          <h3 className="card-title text-base">About Retirement Planning</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Retirement planning involves determining how much money you'll need to maintain your desired lifestyle after you stop working. It's important to start early and consider factors like inflation, life expectancy, and various income sources.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Key Factors:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Start saving early to benefit from compound growth</li>
                  <li>• Consider inflation's impact on purchasing power</li>
                  <li>• Factor in Social Security and other income sources</li>
                  <li>• Plan for healthcare costs in retirement</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Common Rules:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• 4% rule: Safe withdrawal rate from retirement savings</li>
                  <li>• 70-80% replacement ratio of pre-retirement income</li>
                  <li>• Save 10-15% of income for retirement</li>
                  <li>• Have 25x annual expenses saved before retiring</li>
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