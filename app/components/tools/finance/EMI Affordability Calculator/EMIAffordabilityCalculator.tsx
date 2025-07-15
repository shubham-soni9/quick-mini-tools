"use client";

import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface Calculation {
  monthlyIncome: number;
  monthlyExpenses: number;
  interestRate: number;
  loanTenure: number;
  maxEMI: number;
  maxLoanAmount: number;
  timestamp: Date;
}

const EMIAffordabilityCalculator: React.FC = () => {
  const [monthlyIncome, setMonthlyIncome] = useState<string>('');
  const [monthlyExpenses, setMonthlyExpenses] = useState<string>('');
  const [interestRate, setInterestRate] = useState<string>('8');
  const [loanTenure, setLoanTenure] = useState<string>('20');
  const [maxEMI, setMaxEMI] = useState<string>('');
  const [maxLoanAmount, setMaxLoanAmount] = useState<string>('');
  const [history, setHistory] = useState<Calculation[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  const tenureOptions = [
    { value: '5', label: '5 Years' },
    { value: '10', label: '10 Years' },
    { value: '15', label: '15 Years' },
    { value: '20', label: '20 Years' },
    { value: '25', label: '25 Years' },
    { value: '30', label: '30 Years' }
  ];

  const calculateAffordability = () => {
    const income = parseFloat(monthlyIncome);
    const expenses = parseFloat(monthlyExpenses);
    const rate = parseFloat(interestRate);
    const tenure = parseInt(loanTenure);
    
    if (income > 0 && expenses >= 0 && rate > 0 && tenure > 0) {
      // Calculate maximum EMI (50% of disposable income)
      const disposableIncome = income - expenses;
      const maxEMIAmount = disposableIncome * 0.5;
      
      // Calculate maximum loan amount using EMI formula
      const monthlyRate = rate / 12 / 100;
      const totalMonths = tenure * 12;
      const maxLoan = maxEMIAmount * ((Math.pow(1 + monthlyRate, totalMonths) - 1) / (monthlyRate * Math.pow(1 + monthlyRate, totalMonths)));
      
      setMaxEMI(maxEMIAmount.toFixed(2));
      setMaxLoanAmount(maxLoan.toFixed(2));
      addToHistory(income, expenses, rate, tenure, maxEMIAmount, maxLoan);
    }
  };

  const addToHistory = (income: number, expenses: number, rate: number, tenure: number, emi: number, loan: number) => {
    const newCalc = { 
      monthlyIncome: income, 
      monthlyExpenses: expenses, 
      interestRate: rate, 
      loanTenure: tenure, 
      maxEMI: emi, 
      maxLoanAmount: loan, 
      timestamp: new Date() 
    };
    const newHistory = [newCalc, ...history.slice(0, 9)];
    setHistory(newHistory);
    localStorage.setItem('emiAffordabilityHistory', JSON.stringify(newHistory));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('emiAffordabilityHistory');
  };

  const quickExamples = [
    { income: '50000', expenses: '20000', rate: '8', tenure: '20', description: '₹50K income, ₹20K expenses' },
    { income: '75000', expenses: '30000', rate: '10', tenure: '15', description: '₹75K income, ₹30K expenses' },
    { income: '100000', expenses: '40000', rate: '9', tenure: '25', description: '₹1L income, ₹40K expenses' },
    { income: '30000', expenses: '15000', rate: '12', tenure: '10', description: '₹30K income, ₹15K expenses' }
  ];

  const chartData = Array.from({ length: 20 }, (_, i) => {
    const income = (i + 1) * 5000;
    const expenses = income * 0.4;
    const disposableIncome = income - expenses;
    const maxEMI = disposableIncome * 0.5;
    const rate = 8;
    const tenure = 20;
    const monthlyRate = rate / 12 / 100;
    const totalMonths = tenure * 12;
    const maxLoan = maxEMI * ((Math.pow(1 + monthlyRate, totalMonths) - 1) / (monthlyRate * Math.pow(1 + monthlyRate, totalMonths)));
    
    return { income, maxEMI, maxLoan };
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>, setter: React.Dispatch<React.SetStateAction<string>>) => {
    setter(e.target.value);
  };

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>, setter: React.Dispatch<React.SetStateAction<string>>) => {
    setter(e.target.value);
  };

  useEffect(() => {
    const saved = localStorage.getItem('emiAffordabilityHistory');
    if (saved) {
      try {
        setHistory(JSON.parse(saved).map((item: any) => ({
          ...item,
          timestamp: new Date(item.timestamp)
        })));
      } catch (error) {
        console.error('Failed to load history');
      }
    }
  }, []);

  useEffect(() => {
    if (monthlyIncome && monthlyExpenses && interestRate && loanTenure) {
      calculateAffordability();
    }
  }, [monthlyIncome, monthlyExpenses, interestRate, loanTenure]);

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                EMI Affordability Calculator
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Calculate maximum loan amount you can afford based on income and expenses
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Monthly Income (₹)</span>
                </label>
                <input
                  type="number"
                  value={monthlyIncome}
                  onChange={(e) => handleInputChange(e, setMonthlyIncome)}
                  placeholder="Enter monthly income"
                  className="input input-bordered w-full"
                  min="0"
                  step="1000"
                />
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Monthly Expenses (₹)</span>
                </label>
                <input
                  type="number"
                  value={monthlyExpenses}
                  onChange={(e) => handleInputChange(e, setMonthlyExpenses)}
                  placeholder="Enter monthly expenses"
                  className="input input-bordered w-full"
                  min="0"
                  step="1000"
                />
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Interest Rate (%)</span>
                </label>
                <input
                  type="number"
                  value={interestRate}
                  onChange={(e) => handleInputChange(e, setInterestRate)}
                  placeholder="Enter interest rate"
                  className="input input-bordered w-full"
                  min="0"
                  step="0.1"
                />
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Loan Tenure</span>
                </label>
                <select
                  value={loanTenure}
                  onChange={(e) => handleSelectChange(e, setLoanTenure)}
                  className="select select-bordered w-full"
                >
                  {tenureOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="divider"></div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Disposable Income</span>
                </label>
                <div className="bg-base-200 rounded-lg p-3">
                  <div className="text-lg font-mono text-base-content">
                    ₹{monthlyIncome && monthlyExpenses ? (parseFloat(monthlyIncome) - parseFloat(monthlyExpenses)).toFixed(2) : '0.00'}
                  </div>
                </div>
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Maximum EMI</span>
                </label>
                <div className="bg-base-200 rounded-lg p-3">
                  <div className="text-lg font-mono text-base-content">
                    ₹{maxEMI || '0.00'}
                  </div>
                </div>
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Maximum Loan Amount</span>
                </label>
                <div className="bg-base-200 rounded-lg p-3">
                  <div className="text-lg font-mono text-base-content">
                    ₹{maxLoanAmount || '0.00'}
                  </div>
                </div>
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Quick Examples</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {quickExamples.map((example, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setMonthlyIncome(example.income);
                      setMonthlyExpenses(example.expenses);
                      setInterestRate(example.rate);
                      setLoanTenure(example.tenure);
                    }}
                    className="btn btn-outline btn-xs"
                  >
                    {example.description}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3 flex-1">
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Affordability vs Income</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="income" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="maxEMI" stroke="#3b82f6" name="Max EMI" />
                    <Line type="monotone" dataKey="maxLoan" stroke="#10b981" name="Max Loan" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <div className="flex justify-between items-center mb-4">
                <h3 className="card-title text-base">Calculation History</h3>
                <div className="space-x-2">
                  <button
                    onClick={() => setShowHistory(!showHistory)}
                    className="btn btn-xs btn-outline"
                  >
                    {showHistory ? 'Hide' : 'Show'} History
                  </button>
                  {history.length > 0 && (
                    <button onClick={clearHistory} className="btn btn-xs btn-error">
                      Clear
                    </button>
                  )}
                </div>
              </div>
              
              {showHistory && (
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {history.length === 0 ? (
                    <p className="text-base-content/50 text-sm">No calculation history yet.</p>
                  ) : (
                    history.map((item, index) => (
                      <div key={index} className="bg-base-200 p-3 rounded-lg text-sm">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="font-mono">
                              Income: ₹{item.monthlyIncome}, Max Loan: ₹{item.maxLoanAmount.toFixed(0)}
                            </div>
                            <div className="text-base-content/50 text-xs mt-1">
                              EMI: ₹{item.maxEMI.toFixed(0)} | Rate: {item.interestRate}% | Tenure: {item.loanTenure}Y
                            </div>
                            <div className="text-base-content/50 text-xs mt-1">
                              {item.timestamp.toLocaleString()}
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              setMonthlyIncome(item.monthlyIncome.toString());
                              setMonthlyExpenses(item.monthlyExpenses.toString());
                              setInterestRate(item.interestRate.toString());
                              setLoanTenure(item.loanTenure.toString());
                            }}
                            className="ml-2 btn btn-xs btn-ghost"
                          >
                            Use
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About EMI Affordability Calculator</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80">
              Calculate the maximum loan amount you can afford based on your income, expenses, and financial capacity.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Calculation Method:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Disposable Income:</strong> Monthly Income - Monthly Expenses</li>
                  <li>• <strong>Max EMI:</strong> 50% of Disposable Income</li>
                  <li>• <strong>Max Loan:</strong> Calculated using EMI formula</li>
                  <li>• <strong>EMI Formula:</strong> P × r × (1+r)^n / ((1+r)^n - 1)</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Best Practices:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Keep EMI below 50% of disposable income</li>
                  <li>• Consider emergency fund requirements</li>
                  <li>• Factor in other existing loans</li>
                  <li>• Plan for interest rate fluctuations</li>
                </ul>
              </div>
            </div>
            <div className="bg-base-200 p-3 rounded-lg">
              <h4 className="font-medium mb-2">Applications:</h4>
              <ul className="space-y-1 text-xs">
                <li>• Home loan affordability assessment</li>
                <li>• Personal loan planning</li>
                <li>• Vehicle loan calculations</li>
                <li>• Financial planning and budgeting</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EMIAffordabilityCalculator; 