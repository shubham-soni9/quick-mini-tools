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

interface PensionInputs {
  currentAge: number;
  retirementAge: number;
  currentSavings: number;
  monthlyContribution: number;
  annualReturn: number;
  monthlyExpense: number;
  postRetirementReturn: number;
  yearsInRetirement: number;
}

interface YearlyBreakdown {
  year: number;
  age: number;
  savings: number;
  contribution: number;
  interest: number;
}

export default function PensionCalculator() {
  const [inputs, setInputs] = useState<PensionInputs>({
    currentAge: 30,
    retirementAge: 60,
    currentSavings: 200000,
    monthlyContribution: 10000,
    annualReturn: 8,
    monthlyExpense: 40000,
    postRetirementReturn: 6,
    yearsInRetirement: 25,
  });

  const [projectedCorpus, setProjectedCorpus] = useState(0);
  const [monthlyPension, setMonthlyPension] = useState(0);
  const [breakdown, setBreakdown] = useState<YearlyBreakdown[]>([]);
  const [copied, setCopied] = useState<null | "summary">(null);
  const [activeChart, setActiveChart] = useState<'growth' | 'withdrawal'>('growth');

  // Calculate corpus at retirement
  const calculatePension = () => {
    const yearsToRetire = inputs.retirementAge - inputs.currentAge;
    let savings = inputs.currentSavings;
    const yearlyBreakdown: YearlyBreakdown[] = [];
    for (let i = 1; i <= yearsToRetire; i++) {
      let yearlyContribution = inputs.monthlyContribution * 12;
      let interest = (savings + yearlyContribution / 2) * (inputs.annualReturn / 100);
      savings += yearlyContribution + interest;
      yearlyBreakdown.push({
        year: i,
        age: inputs.currentAge + i,
        savings: Math.round(savings),
        contribution: yearlyContribution,
        interest: Math.round(interest),
      });
    }
    setProjectedCorpus(Math.round(savings));
    setBreakdown(yearlyBreakdown);

    // Calculate sustainable monthly pension (inflation not considered)
    const r = inputs.postRetirementReturn / 100 / 12;
    const n = inputs.yearsInRetirement * 12;
    // Annuity formula: PMT = PV * r / [1 - (1 + r)^-n]
    const pmt = r > 0 ? (savings * r) / (1 - Math.pow(1 + r, -n)) : savings / n;
    setMonthlyPension(Math.round(pmt));
  };

  useEffect(() => {
    calculatePension();
    // eslint-disable-next-line
  }, [inputs]);

  // Chart data
  const growthChartData = {
    labels: breakdown.map((b) => `Age ${b.age}`),
    datasets: [
      {
        label: "Projected Savings",
        data: breakdown.map((b) => b.savings),
        borderColor: "rgba(54, 162, 235, 1)",
        backgroundColor: "rgba(54, 162, 235, 0.1)",
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const withdrawalChartData = {
    labels: Array.from({ length: inputs.yearsInRetirement }, (_, i) => `Year ${i + 1}`),
    datasets: [
      {
        label: "Corpus Remaining",
        data: (() => {
          let corpus = projectedCorpus;
          const arr = [];
          const r = inputs.postRetirementReturn / 100 / 12;
          for (let i = 0; i < inputs.yearsInRetirement * 12; i++) {
            corpus = corpus * (1 + r) - monthlyPension;
            if ((i + 1) % 12 === 0) arr.push(Math.max(0, Math.round(corpus)));
          }
          return arr;
        })(),
        borderColor: "rgba(255, 99, 132, 1)",
        backgroundColor: "rgba(255, 99, 132, 0.1)",
        fill: true,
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
          label: function (context: any) {
            return `${context.label}: ₹${context.parsed.toLocaleString()}`;
          },
        },
      },
    },
  };

  // Copy summary
  const copySummary = () => {
    const text = `Pension Calculator Summary\n\nRetirement Age: ${inputs.retirementAge}\nProjected Corpus: ₹${projectedCorpus.toLocaleString()}\nEstimated Monthly Pension: ₹${monthlyPension.toLocaleString()}\n`;
    navigator.clipboard.writeText(text);
    setCopied("summary");
    setTimeout(() => setCopied(null), 1000);
  };

  const tool = getToolById("pension-calculator-online");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Pension Calculator
              </h2>
              <button
                onClick={copySummary}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {copied === "summary" ? "Copied!" : "Copy Summary"}
              </button>
            </div>
            <p className="text-sm text-base-content/70">
              Estimate your retirement corpus and sustainable monthly pension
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
                max={inputs.retirementAge - 1}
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
                min={inputs.currentAge + 1}
                max="80"
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Current Savings (₹)</span>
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
                <span className="label-text font-medium text-base-content">Monthly Contribution (₹)</span>
              </label>
              <input
                type="number"
                value={inputs.monthlyContribution}
                onChange={(e) => setInputs({ ...inputs, monthlyContribution: Number(e.target.value) })}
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
                value={inputs.annualReturn}
                onChange={(e) => setInputs({ ...inputs, annualReturn: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                max="20"
                step="0.1"
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Expected Monthly Expense in Retirement (₹)</span>
              </label>
              <input
                type="number"
                value={inputs.monthlyExpense}
                onChange={(e) => setInputs({ ...inputs, monthlyExpense: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                step="100"
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Expected Return After Retirement (%)</span>
              </label>
              <input
                type="number"
                value={inputs.postRetirementReturn}
                onChange={(e) => setInputs({ ...inputs, postRetirementReturn: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                max="15"
                step="0.1"
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Years in Retirement</span>
              </label>
              <input
                type="number"
                value={inputs.yearsInRetirement}
                onChange={(e) => setInputs({ ...inputs, yearsInRetirement: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="1"
                max="40"
              />
            </div>
          </div>
        </div>
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Retirement Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Projected Corpus at Retirement:</span>
                  <span className="font-bold text-lg text-primary">₹{projectedCorpus.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Estimated Monthly Pension:</span>
                  <span className="font-semibold">₹{monthlyPension.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Years in Retirement:</span>
                  <span className="font-semibold">{inputs.yearsInRetirement}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Target Monthly Expense:</span>
                  <span className="font-semibold">₹{inputs.monthlyExpense.toLocaleString()}</span>
                </div>
                <div className="divider"></div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Retirement Age:</span>
                  <span className="font-semibold">{inputs.retirementAge}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Current Age:</span>
                  <span className="font-semibold">{inputs.currentAge}</span>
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
                    onClick={() => setActiveChart('growth')}
                    className={`btn btn-xs ${activeChart === 'growth' ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    Growth
                  </button>
                  <button
                    onClick={() => setActiveChart('withdrawal')}
                    className={`btn btn-xs ${activeChart === 'withdrawal' ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    Withdrawal
                  </button>
                </div>
              </div>
              <div className="h-64">
                {activeChart === 'growth' && <Line data={growthChartData} options={chartOptions} />}
                {activeChart === 'withdrawal' && <Line data={withdrawalChartData} options={chartOptions} />}
              </div>
            </div>
          </div>
          {/* Yearly Breakdown Table */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Yearly Growth Breakdown</h3>
              <div className="overflow-x-auto">
                <table className="table table-zebra w-full">
                  <thead>
                    <tr>
                      <th>Year</th>
                      <th>Age</th>
                      <th>Contribution (₹)</th>
                      <th>Interest (₹)</th>
                      <th>Savings (₹)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {breakdown.slice(0, 10).map((row) => (
                      <tr key={row.year}>
                        <td className="font-mono">{row.year}</td>
                        <td className="font-mono">{row.age}</td>
                        <td className="font-mono">{row.contribution.toLocaleString()}</td>
                        <td className="font-mono">{row.interest.toLocaleString()}</td>
                        <td className="font-mono">{row.savings.toLocaleString()}</td>
                      </tr>
                    ))}
                    {breakdown.length > 10 && (
                      <tr>
                        <td colSpan={5} className="text-center text-base-content/60">
                          ... and {breakdown.length - 10} more years
                        </td>
                      </tr>
                    )}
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
          <h3 className="card-title text-base">About Pension Planning</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Pension planning helps you estimate how much you need to save for a comfortable retirement. This calculator projects your retirement corpus and the monthly pension you can safely withdraw, based on your savings, contributions, and expected returns.
            </p>
            <ul className="space-y-1 text-xs">
              <li>• Adjust your monthly contributions to reach your retirement goals.</li>
              <li>• Review your expected expenses and plan for inflation.</li>
              <li>• Consider longevity and healthcare costs in your planning.</li>
            </ul>
          </div>
        </div>
      </div>
      {/* FAQ Section */}
      <ToolFAQ faqs={tool?.faqs || []} />
    </div>
  );
} 