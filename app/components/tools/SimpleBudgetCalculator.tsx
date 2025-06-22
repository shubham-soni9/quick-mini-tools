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
} from "chart.js";
import { Line, Doughnut } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

interface ExpenseCategory {
  id: string;
  name: string;
  amount: number;
  color: string;
  icon: string;
}

interface BudgetData {
  monthlyIncome: number;
  expenses: ExpenseCategory[];
  savingsGoal: number;
  emergencyFund: number;
}

interface BudgetAnalysis {
  totalExpenses: number;
  totalSavings: number;
  remainingAmount: number;
  savingsRate: number;
  expenseBreakdown: { category: string; percentage: number; amount: number }[];
}

export default function SimpleBudgetCalculator() {
  const [budgetData, setBudgetData] = useState<BudgetData>({
    monthlyIncome: 80000,
    expenses: [
      { id: "housing", name: "Housing", amount: 25000, color: "#3B82F6", icon: "🏠" },
      { id: "food", name: "Food & Groceries", amount: 12000, color: "#10B981", icon: "🍽️" },
      { id: "transportation", name: "Transportation", amount: 8000, color: "#F59E0B", icon: "🚗" },
      { id: "utilities", name: "Utilities", amount: 5000, color: "#EF4444", icon: "⚡" },
      { id: "entertainment", name: "Entertainment", amount: 4000, color: "#8B5CF6", icon: "🎬" },
      { id: "healthcare", name: "Healthcare", amount: 3000, color: "#EC4899", icon: "🏥" },
      { id: "shopping", name: "Shopping", amount: 3000, color: "#06B6D4", icon: "🛍️" },
      { id: "other", name: "Other", amount: 2000, color: "#6B7280", icon: "📦" },
    ],
    savingsGoal: 10000,
    emergencyFund: 5000,
  });

  const [analysis, setAnalysis] = useState<BudgetAnalysis>({
    totalExpenses: 0,
    totalSavings: 0,
    remainingAmount: 0,
    savingsRate: 0,
    expenseBreakdown: [],
  });

  const [copied, setCopied] = useState<null | "summary">(null);
  const [activeChart, setActiveChart] = useState<'expenses' | 'savings'>('expenses');
  const [showAddCategory, setShowAddCategory] = useState(false);
  const [newCategory, setNewCategory] = useState({ name: "", amount: 0 });

  const calculateBudget = () => {
    const totalExpenses = budgetData.expenses.reduce((sum, expense) => sum + expense.amount, 0);
    const totalSavings = budgetData.savingsGoal + budgetData.emergencyFund;
    const remainingAmount = budgetData.monthlyIncome - totalExpenses - totalSavings;
    const savingsRate = ((totalSavings / budgetData.monthlyIncome) * 100);

    const expenseBreakdown = budgetData.expenses
      .filter(expense => expense.amount > 0)
      .map(expense => ({
        category: expense.name,
        percentage: (expense.amount / budgetData.monthlyIncome) * 100,
        amount: expense.amount,
      }))
      .sort((a, b) => b.amount - a.amount);

    setAnalysis({
      totalExpenses,
      totalSavings,
      remainingAmount,
      savingsRate,
      expenseBreakdown,
    });
  };

  useEffect(() => {
    calculateBudget();
  }, [budgetData]);

  const updateExpense = (id: string, amount: number) => {
    setBudgetData(prev => ({
      ...prev,
      expenses: prev.expenses.map(expense =>
        expense.id === id ? { ...expense, amount } : expense
      ),
    }));
  };

  const addCategory = () => {
    if (newCategory.name && newCategory.amount > 0) {
      const colors = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6", "#EC4899", "#06B6D4", "#6B7280"];
      const icons = ["🏠", "🍽️", "🚗", "⚡", "🎬", "🏥", "🛍️", "📦"];
      
      const newExpense: ExpenseCategory = {
        id: `custom-${Date.now()}`,
        name: newCategory.name,
        amount: newCategory.amount,
        color: colors[Math.floor(Math.random() * colors.length)],
        icon: icons[Math.floor(Math.random() * icons.length)],
      };

      setBudgetData(prev => ({
        ...prev,
        expenses: [...prev.expenses, newExpense],
      }));

      setNewCategory({ name: "", amount: 0 });
      setShowAddCategory(false);
    }
  };

  const removeCategory = (id: string) => {
    setBudgetData(prev => ({
      ...prev,
      expenses: prev.expenses.filter(expense => expense.id !== id),
    }));
  };

  const expenseChartData = {
    labels: analysis.expenseBreakdown.map(item => item.category),
    datasets: [
      {
        data: analysis.expenseBreakdown.map(item => item.amount),
        backgroundColor: budgetData.expenses
          .filter(expense => expense.amount > 0)
          .map(expense => expense.color + "80"),
        borderColor: budgetData.expenses
          .filter(expense => expense.amount > 0)
          .map(expense => expense.color),
        borderWidth: 2,
      },
    ],
  };

  const savingsChartData = {
    labels: ["Expenses", "Savings Goal", "Emergency Fund", "Remaining"],
    datasets: [
      {
        data: [
          analysis.totalExpenses,
          budgetData.savingsGoal,
          budgetData.emergencyFund,
          analysis.remainingAmount,
        ],
        backgroundColor: [
          "#EF4444",
          "#10B981",
          "#F59E0B",
          "#6B7280",
        ],
        borderColor: [
          "#DC2626",
          "#059669",
          "#D97706",
          "#4B5563",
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

  const copySummary = () => {
    const text = `Budget Calculator Summary

Monthly Income: ₹${budgetData.monthlyIncome.toLocaleString()}
Total Expenses: ₹${analysis.totalExpenses.toLocaleString()}
Total Savings: ₹${analysis.totalSavings.toLocaleString()}
Remaining Amount: ₹${analysis.remainingAmount.toLocaleString()}
Savings Rate: ${analysis.savingsRate.toFixed(1)}%

Top Expenses:
${analysis.expenseBreakdown.slice(0, 3).map(item => `- ${item.category}: ₹${item.amount.toLocaleString()} (${item.percentage.toFixed(1)}%)`).join('\n')}`;
    navigator.clipboard.writeText(text);
    setCopied("summary");
    setTimeout(() => setCopied(null), 1000);
  };

  const tool = getToolById("simple-budget-calculator-online");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Simple Budget Calculator
              </h2>
              <button
                onClick={copySummary}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {copied === "summary" ? "Copied!" : "Copy Summary"}
              </button>
            </div>
            <p className="text-sm text-base-content/70">
              Create and manage monthly income and expense tracking with categories
            </p>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Monthly Income (₹)</span>
              </label>
              <input
                type="number"
                value={budgetData.monthlyIncome}
                onChange={(e) => setBudgetData({ ...budgetData, monthlyIncome: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                step="1000"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Savings Goal (₹)</span>
              </label>
              <input
                type="number"
                value={budgetData.savingsGoal}
                onChange={(e) => setBudgetData({ ...budgetData, savingsGoal: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                step="1000"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Emergency Fund (₹)</span>
              </label>
              <input
                type="number"
                value={budgetData.emergencyFund}
                onChange={(e) => setBudgetData({ ...budgetData, emergencyFund: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                step="1000"
              />
            </div>

            <div className="divider">Expense Categories</div>

            {budgetData.expenses.map((expense) => (
              <div key={expense.id} className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">
                    {expense.icon} {expense.name}
                  </span>
                  {expense.id.startsWith('custom-') && (
                    <button
                      onClick={() => removeCategory(expense.id)}
                      className="btn btn-ghost btn-xs text-error"
                    >
                      ✕
                    </button>
                  )}
                </label>
                <input
                  type="number"
                  value={expense.amount}
                  onChange={(e) => updateExpense(expense.id, Number(e.target.value))}
                  className="input input-bordered w-full"
                  min="0"
                  step="100"
                />
              </div>
            ))}

            {showAddCategory ? (
              <div className="space-y-2 p-4 bg-base-200/50 rounded-lg">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Category Name</span>
                  </label>
                  <input
                    type="text"
                    value={newCategory.name}
                    onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
                    className="input input-bordered w-full"
                    placeholder="e.g., Gym, Pet Care"
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Amount (₹)</span>
                  </label>
                  <input
                    type="number"
                    value={newCategory.amount}
                    onChange={(e) => setNewCategory({ ...newCategory, amount: Number(e.target.value) })}
                    className="input input-bordered w-full"
                    min="0"
                    step="100"
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={addCategory}
                    className="btn btn-primary btn-sm"
                    disabled={!newCategory.name || newCategory.amount <= 0}
                  >
                    Add Category
                  </button>
                  <button
                    onClick={() => setShowAddCategory(false)}
                    className="btn btn-ghost btn-sm"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setShowAddCategory(true)}
                className="btn btn-outline btn-sm w-full"
              >
                + Add Custom Category
              </button>
            )}
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Budget Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Monthly Income:</span>
                  <span className="font-bold text-lg text-primary">₹{budgetData.monthlyIncome.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Total Expenses:</span>
                  <span className="font-semibold text-error">₹{analysis.totalExpenses.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Total Savings:</span>
                  <span className="font-semibold text-success">₹{analysis.totalSavings.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Remaining Amount:</span>
                  <span className="font-semibold text-warning">₹{analysis.remainingAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Savings Rate:</span>
                  <span className="font-semibold">{analysis.savingsRate.toFixed(1)}%</span>
                </div>
                <div className="divider"></div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Budget Status:</span>
                  <span className={`font-semibold ${analysis.remainingAmount >= 0 ? 'text-success' : 'text-error'}`}>
                    {analysis.remainingAmount >= 0 ? '✅ Balanced' : '❌ Over Budget'}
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
                    onClick={() => setActiveChart('expenses')}
                    className={`btn btn-xs ${activeChart === 'expenses' ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    Expenses
                  </button>
                  <button
                    onClick={() => setActiveChart('savings')}
                    className={`btn btn-xs ${activeChart === 'savings' ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    Budget
                  </button>
                </div>
              </div>
              <div className="h-64">
                {activeChart === 'expenses' && <Doughnut data={expenseChartData} options={chartOptions} />}
                {activeChart === 'savings' && <Doughnut data={savingsChartData} options={chartOptions} />}
              </div>
            </div>
          </div>
          
          {/* Expense Breakdown Table */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Expense Breakdown</h3>
              <div className="overflow-x-auto">
                <table className="table table-zebra w-full">
                  <thead>
                    <tr>
                      <th>Category</th>
                      <th>Amount (₹)</th>
                      <th>Percentage</th>
                    </tr>
                  </thead>
                  <tbody>
                    {analysis.expenseBreakdown.map((item) => (
                      <tr key={item.category}>
                        <td className="font-mono">{item.category}</td>
                        <td className="font-mono">{item.amount.toLocaleString()}</td>
                        <td className="font-mono">{item.percentage.toFixed(1)}%</td>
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
          <h3 className="card-title text-base">About Budgeting</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              A budget helps you track income and expenses to achieve financial goals. The 50/30/20 rule suggests allocating 50% to needs, 30% to wants, and 20% to savings and debt repayment.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Budgeting Tips:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Track all expenses, even small ones</li>
                  <li>• Set realistic savings goals</li>
                  <li>• Review and adjust monthly</li>
                  <li>• Use the envelope method for cash</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Common Categories:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Housing (25-35% of income)</li>
                  <li>• Food (10-15% of income)</li>
                  <li>• Transportation (10-15% of income)</li>
                  <li>• Utilities (5-10% of income)</li>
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