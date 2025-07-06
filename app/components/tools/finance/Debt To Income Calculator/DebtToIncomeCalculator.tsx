"use client";

import { useState, useEffect } from 'react';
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
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import AmountInWords from '@/app/components/AmountInWords';
import CurrencySelector from '@/app/components/CurrencySelector';
import { getCurrencySymbol } from '@/app/components/utils/currencyUtils';

interface DebtToIncomeData {
  // Income Sources
  monthlySalary: number;
  rentalIncome: number;
  investmentIncome: number;
  otherIncome: number;
  
  // Debt Payments
  mortgagePayment: number;
  carLoanPayment: number;
  creditCardPayments: number;
  studentLoanPayments: number;
  personalLoanPayments: number;
  otherDebtPayments: number;
  
  // Results
  totalMonthlyIncome: number;
  totalMonthlyDebt: number;
  dtiRatio: number;
  frontEndRatio: number;
  backEndRatio: number;
}

interface DebtBreakdown {
  category: string;
  amount: number;
  percentage: number;
}

export default function DebtToIncomeCalculator() {
  const [dtiData, setDtiData] = useState<DebtToIncomeData>({
    // Income Sources
    monthlySalary: 75000,
    rentalIncome: 15000,
    investmentIncome: 5000,
    otherIncome: 0,
    
    // Debt Payments
    mortgagePayment: 25000,
    carLoanPayment: 8000,
    creditCardPayments: 5000,
    studentLoanPayments: 3000,
    personalLoanPayments: 2000,
    otherDebtPayments: 0,
    
    // Results
    totalMonthlyIncome: 0,
    totalMonthlyDebt: 0,
    dtiRatio: 0,
    frontEndRatio: 0,
    backEndRatio: 0
  });

  const [isCalculated, setIsCalculated] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState('INR');
  const [activeChart, setActiveChart] = useState<'income' | 'debt' | 'ratio' | 'comparison'>('income');

  // Calculate DTI ratios
  const calculateDTI = () => {
    const totalIncome = dtiData.monthlySalary + dtiData.rentalIncome + dtiData.investmentIncome + dtiData.otherIncome;
    const totalDebt = dtiData.mortgagePayment + dtiData.carLoanPayment + dtiData.creditCardPayments + 
                     dtiData.studentLoanPayments + dtiData.personalLoanPayments + dtiData.otherDebtPayments;
    
    const dtiRatio = totalIncome > 0 ? (totalDebt / totalIncome) * 100 : 0;
    const frontEndRatio = totalIncome > 0 ? (dtiData.mortgagePayment / totalIncome) * 100 : 0;
    const backEndRatio = totalIncome > 0 ? (totalDebt / totalIncome) * 100 : 0;

    setDtiData(prev => ({
      ...prev,
      totalMonthlyIncome: totalIncome,
      totalMonthlyDebt: totalDebt,
      dtiRatio: Math.round(dtiRatio * 100) / 100,
      frontEndRatio: Math.round(frontEndRatio * 100) / 100,
      backEndRatio: Math.round(backEndRatio * 100) / 100
    }));
    
    setIsCalculated(true);
  };

  // Auto-calculate when inputs change
  useEffect(() => {
    if (dtiData.monthlySalary > 0 || dtiData.rentalIncome > 0 || dtiData.investmentIncome > 0 || dtiData.otherIncome > 0) {
      calculateDTI();
    }
  }, [dtiData.monthlySalary, dtiData.rentalIncome, dtiData.investmentIncome, dtiData.otherIncome,
      dtiData.mortgagePayment, dtiData.carLoanPayment, dtiData.creditCardPayments,
      dtiData.studentLoanPayments, dtiData.personalLoanPayments, dtiData.otherDebtPayments]);

  // Get DTI status and recommendations
  const getDTIStatus = (ratio: number) => {
    if (ratio <= 28) return { status: 'Excellent', color: 'success', description: 'Very low risk, excellent borrowing capacity' };
    if (ratio <= 36) return { status: 'Good', color: 'info', description: 'Low risk, good borrowing capacity' };
    if (ratio <= 43) return { status: 'Fair', color: 'warning', description: 'Moderate risk, may need improvement' };
    if (ratio <= 50) return { status: 'High', color: 'error', description: 'High risk, difficult to get loans' };
    return { status: 'Very High', color: 'error', description: 'Very high risk, likely to be denied loans' };
  };

  // Prepare data for charts
  const incomeData = [
    { name: 'Salary', value: dtiData.monthlySalary },
    { name: 'Rental', value: dtiData.rentalIncome },
    { name: 'Investment', value: dtiData.investmentIncome },
    { name: 'Other', value: dtiData.otherIncome }
  ].filter(item => item.value > 0);

  const debtData = [
    { name: 'Mortgage', value: dtiData.mortgagePayment },
    { name: 'Car Loan', value: dtiData.carLoanPayment },
    { name: 'Credit Cards', value: dtiData.creditCardPayments },
    { name: 'Student Loans', value: dtiData.studentLoanPayments },
    { name: 'Personal Loans', value: dtiData.personalLoanPayments },
    { name: 'Other Debt', value: dtiData.otherDebtPayments }
  ].filter(item => item.value > 0);

  const ratioComparisonData = [
    { category: 'Front-End DTI', value: dtiData.frontEndRatio, limit: 28, color: '#0088FE' },
    { category: 'Back-End DTI', value: dtiData.backEndRatio, limit: 36, color: '#FF8042' }
  ];

  const monthlyComparisonData = [
    { month: 'Jan', income: dtiData.totalMonthlyIncome, debt: dtiData.totalMonthlyDebt },
    { month: 'Feb', income: dtiData.totalMonthlyIncome, debt: dtiData.totalMonthlyDebt },
    { month: 'Mar', income: dtiData.totalMonthlyIncome, debt: dtiData.totalMonthlyDebt },
    { month: 'Apr', income: dtiData.totalMonthlyIncome, debt: dtiData.totalMonthlyDebt },
    { month: 'May', income: dtiData.totalMonthlyIncome, debt: dtiData.totalMonthlyDebt },
    { month: 'Jun', income: dtiData.totalMonthlyIncome, debt: dtiData.totalMonthlyDebt }
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];

  // Custom tooltip for ratio comparison
  const RatioTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{data.category}</p>
          <p className="text-sm">
            Current: <span className="font-medium">{data.value}%</span>
          </p>
          <p className="text-sm">
            Recommended Limit: <span className="font-medium">{data.limit}%</span>
          </p>
          <p className="text-sm">
            Status: <span className={`font-medium ${data.value > data.limit ? 'text-red-500' : 'text-green-500'}`}>
              {data.value > data.limit ? 'Above Limit' : 'Within Limit'}
            </span>
          </p>
        </div>
      );
    }
    return null;
  };

  // Clear all data
  const clearAll = () => {
    setDtiData({
      monthlySalary: 0,
      rentalIncome: 0,
      investmentIncome: 0,
      otherIncome: 0,
      mortgagePayment: 0,
      carLoanPayment: 0,
      creditCardPayments: 0,
      studentLoanPayments: 0,
      personalLoanPayments: 0,
      otherDebtPayments: 0,
      totalMonthlyIncome: 0,
      totalMonthlyDebt: 0,
      dtiRatio: 0,
      frontEndRatio: 0,
      backEndRatio: 0
    });
    setIsCalculated(false);
  };

  const frontEndStatus = getDTIStatus(dtiData.frontEndRatio);
  const backEndStatus = getDTIStatus(dtiData.backEndRatio);

  return (
    <div className="space-y-3">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            <h3 className="card-title text-base">Monthly Income Sources</h3>
            
            {/* Income Sources */}
            <div className="space-y-3">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Monthly Salary/Income</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="number"
                  value={dtiData.monthlySalary}
                  onChange={(e) => setDtiData({ ...dtiData, monthlySalary: Number(e.target.value) })}
                  placeholder="Enter monthly salary"
                  className="input input-bordered w-full"
                  min="0"
                  step="1000"
                />
                <AmountInWords amount={dtiData.monthlySalary} currency={selectedCurrency} />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Rental Income</span>
                </label>
                <input
                  type="number"
                  value={dtiData.rentalIncome}
                  onChange={(e) => setDtiData({ ...dtiData, rentalIncome: Number(e.target.value) })}
                  placeholder="Enter rental income"
                  className="input input-bordered w-full"
                  min="0"
                  step="1000"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Investment Income</span>
                </label>
                <input
                  type="number"
                  value={dtiData.investmentIncome}
                  onChange={(e) => setDtiData({ ...dtiData, investmentIncome: Number(e.target.value) })}
                  placeholder="Enter investment income"
                  className="input input-bordered w-full"
                  min="0"
                  step="1000"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Other Income</span>
                </label>
                <input
                  type="number"
                  value={dtiData.otherIncome}
                  onChange={(e) => setDtiData({ ...dtiData, otherIncome: Number(e.target.value) })}
                  placeholder="Enter other income"
                  className="input input-bordered w-full"
                  min="0"
                  step="1000"
                />
              </div>
            </div>

            <div className="divider"></div>

            <h3 className="card-title text-base">Monthly Debt Payments</h3>
            
            {/* Debt Payments */}
            <div className="space-y-3">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Mortgage/Rent Payment</span>
                </label>
                <input
                  type="number"
                  value={dtiData.mortgagePayment}
                  onChange={(e) => setDtiData({ ...dtiData, mortgagePayment: Number(e.target.value) })}
                  placeholder="Enter mortgage/rent payment"
                  className="input input-bordered w-full"
                  min="0"
                  step="1000"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Car Loan Payment</span>
                </label>
                <input
                  type="number"
                  value={dtiData.carLoanPayment}
                  onChange={(e) => setDtiData({ ...dtiData, carLoanPayment: Number(e.target.value) })}
                  placeholder="Enter car loan payment"
                  className="input input-bordered w-full"
                  min="0"
                  step="1000"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Credit Card Payments</span>
                </label>
                <input
                  type="number"
                  value={dtiData.creditCardPayments}
                  onChange={(e) => setDtiData({ ...dtiData, creditCardPayments: Number(e.target.value) })}
                  placeholder="Enter credit card payments"
                  className="input input-bordered w-full"
                  min="0"
                  step="1000"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Student Loan Payments</span>
                </label>
                <input
                  type="number"
                  value={dtiData.studentLoanPayments}
                  onChange={(e) => setDtiData({ ...dtiData, studentLoanPayments: Number(e.target.value) })}
                  placeholder="Enter student loan payments"
                  className="input input-bordered w-full"
                  min="0"
                  step="1000"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Personal Loan Payments</span>
                </label>
                <input
                  type="number"
                  value={dtiData.personalLoanPayments}
                  onChange={(e) => setDtiData({ ...dtiData, personalLoanPayments: Number(e.target.value) })}
                  placeholder="Enter personal loan payments"
                  className="input input-bordered w-full"
                  min="0"
                  step="1000"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Other Debt Payments</span>
                </label>
                <input
                  type="number"
                  value={dtiData.otherDebtPayments}
                  onChange={(e) => setDtiData({ ...dtiData, otherDebtPayments: Number(e.target.value) })}
                  placeholder="Enter other debt payments"
                  className="input input-bordered w-full"
                  min="0"
                  step="1000"
                />
              </div>
            </div>

            {/* Currency Selector */}
            <CurrencySelector
              selectedCurrency={selectedCurrency}
              onCurrencyChange={setSelectedCurrency}
            />

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={clearAll}
                className="btn btn-outline btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                <span className="hidden sm:inline">Clear</span>
              </button>
            </div>
          </div>
        </div>

        {/* Results Section - Right Side */}
        <div className="space-y-3">
          {/* DTI Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">DTI Analysis</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Monthly Income:</span>
                    <span className="font-bold text-lg text-success">{getCurrencySymbol(selectedCurrency)}{dtiData.totalMonthlyIncome.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Monthly Debt:</span>
                    <span className="font-bold text-lg text-error">{getCurrencySymbol(selectedCurrency)}{dtiData.totalMonthlyDebt.toLocaleString()}</span>
                  </div>
                  <div className="divider"></div>
                  
                  {/* Front-End DTI */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Front-End DTI:</span>
                      <span className={`font-semibold text-${frontEndStatus.color}`}>{dtiData.frontEndRatio}%</span>
                    </div>
                    <div className={`badge badge-${frontEndStatus.color} badge-sm`}>
                      {frontEndStatus.status}
                    </div>
                    <p className="text-xs text-base-content/60">{frontEndStatus.description}</p>
                  </div>

                  {/* Back-End DTI */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Back-End DTI:</span>
                      <span className={`font-semibold text-${backEndStatus.color}`}>{dtiData.backEndRatio}%</span>
                    </div>
                    <div className={`badge badge-${backEndStatus.color} badge-sm`}>
                      {backEndStatus.status}
                    </div>
                    <p className="text-xs text-base-content/60">{backEndStatus.description}</p>
                  </div>

                  {/* Recommendations */}
                  <div className="mt-4 p-3 bg-base-200/50 rounded-lg">
                    <h4 className="font-medium mb-2">Recommendations:</h4>
                    <ul className="text-sm text-base-content/70 space-y-1">
                      {dtiData.backEndRatio > 36 && (
                        <li>• Consider reducing debt payments to improve your DTI ratio</li>
                      )}
                      {dtiData.frontEndRatio > 28 && (
                        <li>• Your housing costs are high relative to income</li>
                      )}
                      {dtiData.backEndRatio <= 36 && (
                        <li>• Your DTI ratio is within acceptable limits</li>
                      )}
                      <li>• Aim for a back-end DTI ratio below 36% for better loan approval chances</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="card-title text-base">Visual Analysis</h3>
                  <div className="flex gap-1">
                    <button
                      onClick={() => setActiveChart('income')}
                      className={`btn btn-xs ${activeChart === 'income' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Income
                    </button>
                    <button
                      onClick={() => setActiveChart('debt')}
                      className={`btn btn-xs ${activeChart === 'debt' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Debt
                    </button>
                    <button
                      onClick={() => setActiveChart('ratio')}
                      className={`btn btn-xs ${activeChart === 'ratio' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Ratios
                    </button>
                    <button
                      onClick={() => setActiveChart('comparison')}
                      className={`btn btn-xs ${activeChart === 'comparison' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Monthly
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {activeChart === 'income' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={incomeData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                        >
                          {incomeData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip 
                          formatter={(value) => [`${getCurrencySymbol(selectedCurrency)}${Number(value).toLocaleString()}`, '']}
                        />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'debt' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={debtData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                        >
                          {debtData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip 
                          formatter={(value) => [`${getCurrencySymbol(selectedCurrency)}${Number(value).toLocaleString()}`, '']}
                        />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'ratio' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={ratioComparisonData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="category" />
                        <YAxis />
                        <Tooltip content={<RatioTooltip />} />
                        <Legend />
                        <Bar dataKey="value" fill="#8884d8" />
                        <Bar dataKey="limit" fill="#82CA9D" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'comparison' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={monthlyComparisonData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis 
                          tickFormatter={(value) => `${getCurrencySymbol(selectedCurrency)}${(value / 1000).toFixed(0)}k`}
                        />
                        <Tooltip 
                          formatter={(value) => [`${getCurrencySymbol(selectedCurrency)}${Number(value).toLocaleString()}`, '']}
                        />
                        <Area type="monotone" dataKey="income" stackId="1" stroke="#00C49F" fill="#00C49F" name="Income" />
                        <Area type="monotone" dataKey="debt" stackId="1" stroke="#FF8042" fill="#FF8042" name="Debt" />
                        <Legend />
                      </AreaChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Quick Tips */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">DTI Guidelines</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between items-center">
                    <span>Front-End DTI (Housing):</span>
                    <span className="font-medium">≤ 28%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Back-End DTI (Total):</span>
                    <span className="font-medium">≤ 36%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Maximum DTI:</span>
                    <span className="font-medium">≤ 43%</span>
                  </div>
                  <div className="mt-3 p-2 bg-info/10 rounded text-info text-xs">
                    <strong>Note:</strong> These are general guidelines. Lenders may have different requirements.
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
