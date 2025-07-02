"use client";

import React, { useState, useEffect } from 'react';
import { getToolById } from "@/app/components/tools-categories";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

interface MacroSplit {
  name: string;
  protein: number; // percent
  carbs: number;   // percent
  fat: number;     // percent
  description: string;
}

interface MacroResult {
  calories: number;
  split: MacroSplit;
  proteinGrams: number;
  carbsGrams: number;
  fatGrams: number;
  timestamp: Date;
}

const macroSplits: MacroSplit[] = [
  {
    name: 'Standard (Maintenance)',
    protein: 30,
    carbs: 40,
    fat: 30,
    description: 'Balanced for general health and maintenance.'
  },
  {
    name: 'Weight Loss',
    protein: 35,
    carbs: 35,
    fat: 30,
    description: 'Higher protein to preserve muscle during weight loss.'
  },
  {
    name: 'Muscle Gain',
    protein: 30,
    carbs: 50,
    fat: 20,
    description: 'Higher carbs to fuel muscle growth.'
  },
  {
    name: 'Custom',
    protein: 30,
    carbs: 40,
    fat: 30,
    description: 'Set your own macro percentages.'
  }
];

const MacroCalculator: React.FC = () => {
  const [calories, setCalories] = useState<number>(2000);
  const [selectedSplit, setSelectedSplit] = useState<MacroSplit>(macroSplits[0]);
  const [customSplit, setCustomSplit] = useState({ protein: 30, carbs: 40, fat: 30 });
  const [results, setResults] = useState<MacroResult[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  // Calculate macro grams
  const calculateMacros = (calories: number, split: MacroSplit) => {
    const proteinGrams = Math.round((calories * split.protein / 100) / 4);
    const carbsGrams = Math.round((calories * split.carbs / 100) / 4);
    const fatGrams = Math.round((calories * split.fat / 100) / 9);
    return { proteinGrams, carbsGrams, fatGrams };
  };

  // Handle calculation
  const handleCalculate = () => {
    if (calories > 0) {
      let split = selectedSplit;
      if (selectedSplit.name === 'Custom') {
        split = { ...selectedSplit, ...customSplit };
      }
      const { proteinGrams, carbsGrams, fatGrams } = calculateMacros(calories, split);
      const result: MacroResult = {
        calories,
        split,
        proteinGrams,
        carbsGrams,
        fatGrams,
        timestamp: new Date()
      };
      const newResults = [result, ...results.slice(0, 4)];
      setResults(newResults);
      localStorage.setItem('macroCalculatorHistory', JSON.stringify(newResults));
    }
  };

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('macroCalculatorHistory');
    if (savedHistory) {
      try {
        const parsed = JSON.parse(savedHistory);
        setResults(parsed.map((item: any) => ({
          ...item,
          timestamp: new Date(item.timestamp)
        })));
      } catch (error) {
        console.error('Failed to load history');
      }
    }
  }, []);

  // Auto-calculate when inputs change
  useEffect(() => {
    if (calories > 0) {
      handleCalculate();
    }
    // eslint-disable-next-line
  }, [calories, selectedSplit, customSplit]);

  // Clear history
  const clearHistory = () => {
    setResults([]);
    localStorage.removeItem('macroCalculatorHistory');
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    const currentResult = results[0];
    if (currentResult) {
      const text = `Macros for ${currentResult.calories} kcal: Protein ${currentResult.proteinGrams}g, Carbs ${currentResult.carbsGrams}g, Fat ${currentResult.fatGrams}g (${currentResult.split.protein}%/${currentResult.split.carbs}%/${currentResult.split.fat}%)`;
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1000);
    }
  };

  // Pie chart data
  const pieData = results.length > 0 ? [
    { name: 'Protein', value: results[0].split.protein, color: '#3b82f6' },
    { name: 'Carbs', value: results[0].split.carbs, color: '#10b981' },
    { name: 'Fat', value: results[0].split.fat, color: '#f59e0b' }
  ] : [];

  // Bar chart data for grams
  const barData = results.length > 0 ? [
    { name: 'Protein', grams: results[0].proteinGrams },
    { name: 'Carbs', grams: results[0].carbsGrams },
    { name: 'Fat', grams: results[0].fatGrams }
  ] : [];

  const tool = getToolById("macro-calculator-protein-carbs-fat");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Macro Calculator
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Calculate daily protein, carbohydrate, and fat intake based on your fitness goals
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Calories */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Calorie Goal (kcal)</span>
                </label>
                <input
                  type="number"
                  value={calories}
                  onChange={(e) => setCalories(Number(e.target.value))}
                  placeholder="2000"
                  className="input input-bordered w-full"
                  min="1000"
                  max="6000"
                />
              </div>

              {/* Macro Split */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Macro Split</span>
                </label>
                <select
                  value={selectedSplit.name}
                  onChange={(e) => {
                    const split = macroSplits.find(s => s.name === e.target.value) || macroSplits[0];
                    setSelectedSplit(split);
                  }}
                  className="select select-bordered w-full"
                >
                  {macroSplits.map((split, i) => (
                    <option key={i} value={split.name}>{split.name}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Custom Macro Split */}
            {selectedSplit.name === 'Custom' && (
              <div className="grid grid-cols-3 gap-2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Protein (%)</span>
                  </label>
                  <input
                    type="number"
                    value={customSplit.protein}
                    onChange={e => setCustomSplit({ ...customSplit, protein: Number(e.target.value) })}
                    className="input input-bordered w-full"
                    min="0"
                    max="100"
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Carbs (%)</span>
                  </label>
                  <input
                    type="number"
                    value={customSplit.carbs}
                    onChange={e => setCustomSplit({ ...customSplit, carbs: Number(e.target.value) })}
                    className="input input-bordered w-full"
                    min="0"
                    max="100"
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Fat (%)</span>
                  </label>
                  <input
                    type="number"
                    value={customSplit.fat}
                    onChange={e => setCustomSplit({ ...customSplit, fat: Number(e.target.value) })}
                    className="input input-bordered w-full"
                    min="0"
                    max="100"
                  />
                </div>
                <div className="col-span-3 text-xs text-base-content/60 mt-1">
                  Total: {customSplit.protein + customSplit.carbs + customSplit.fat}% (should be 100%)
                </div>
              </div>
            )}

            <div className="divider"></div>

            {/* Result */}
            {results.length > 0 && (
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Result</span>
                </label>
                <div className="bg-base-200 rounded-lg p-4">
                  <div className="text-lg font-bold text-base-content">
                    {results[0].proteinGrams}g Protein • {results[0].carbsGrams}g Carbs • {results[0].fatGrams}g Fat
                  </div>
                  <div className="text-sm text-base-content/70 mt-1">
                    {results[0].split.protein}% / {results[0].split.carbs}% / {results[0].split.fat}%
                  </div>
                  <button
                    onClick={copyToClipboard}
                    className="btn btn-xs btn-ghost mt-2"
                  >
                    {copied ? "Copied!" : "Copy Result"}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Results Section */}
        <div className="space-y-3 flex-1">
          {/* Pie Chart */}
          {results.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Macro Breakdown (%)</h3>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        outerRadius={60}
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}%`}
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => [`${value}%`, 'Percent']} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {/* Bar Chart for Grams */}
          {results.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Macro Grams</h3>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={barData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip formatter={(value) => [`${value}g`, 'Grams']} />
                      <Bar dataKey="grams" fill="#3b82f6" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {/* Calculation History */}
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
                  {results.length > 0 && (
                    <button
                      onClick={clearHistory}
                      className="btn btn-xs btn-error"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>
              {showHistory && (
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {results.length === 0 ? (
                    <p className="text-base-content/50 text-sm">
                      No calculation history yet.
                    </p>
                  ) : (
                    results.map((result, index) => (
                      <div
                        key={index}
                        className="bg-base-200 p-3 rounded-lg text-sm"
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="font-bold">
                              {result.calories} kcal: {result.proteinGrams}g P / {result.carbsGrams}g C / {result.fatGrams}g F
                            </div>
                            <div className="text-base-content/50 text-xs mt-1">
                              {result.split.name} ({result.split.protein}%/{result.split.carbs}%/{result.split.fat}%)
                            </div>
                            <div className="text-base-content/40 text-xs">
                              {result.timestamp.toLocaleString()}
                            </div>
                          </div>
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

      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About Macro Calculation</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Macronutrients (macros) are the nutrients your body needs in large amounts: protein, carbohydrates, and fat. The right macro split depends on your goals and preferences.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Macro Calorie Values:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Protein:</strong> 4 kcal per gram</li>
                  <li>• <strong>Carbohydrates:</strong> 4 kcal per gram</li>
                  <li>• <strong>Fat:</strong> 9 kcal per gram</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Common Macro Splits:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Standard:</strong> 30% protein, 40% carbs, 30% fat</li>
                  <li>• <strong>Weight Loss:</strong> 35% protein, 35% carbs, 30% fat</li>
                  <li>• <strong>Muscle Gain:</strong> 30% protein, 50% carbs, 20% fat</li>
                  <li>• <strong>Custom:</strong> Set your own percentages</li>
                </ul>
              </div>
            </div>
            <div className="bg-base-200 p-3 rounded-lg">
              <h4 className="font-medium mb-2">Tips:</h4>
              <ul className="space-y-1 text-xs">
                <li>• Adjust macros based on your progress and how you feel</li>
                <li>• Consult a nutritionist for personalized advice</li>
                <li>• Use a food scale for accurate tracking</li>
                <li>• Stay consistent for best results</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MacroCalculator; 