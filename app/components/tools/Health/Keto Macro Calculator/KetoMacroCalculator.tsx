"use client";

import React, { useState, useEffect } from 'react';
import { getToolById } from "@/app/components/tools-categories";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

interface KetoMacroSplit {
  name: string;
  fat: number;    // percent
  protein: number; // percent
  carbs: number;   // percent
  description: string;
}

interface KetoMacroResult {
  calories: number;
  split: KetoMacroSplit;
  fatGrams: number;
  proteinGrams: number;
  carbsGrams: number;
  timestamp: Date;
}

const ketoMacroSplits: KetoMacroSplit[] = [
  {
    name: 'Standard Keto',
    fat: 70,
    protein: 25,
    carbs: 5,
    description: 'Classic ketogenic diet ratio for weight loss and ketosis.'
  },
  {
    name: 'Moderate Keto',
    fat: 65,
    protein: 30,
    carbs: 5,
    description: 'Slightly higher protein for muscle preservation.'
  },
  {
    name: 'Strict Keto',
    fat: 75,
    protein: 20,
    carbs: 5,
    description: 'Very high fat for maximum ketone production.'
  },
  {
    name: 'Custom Keto',
    fat: 70,
    protein: 25,
    carbs: 5,
    description: 'Set your own keto macro percentages.'
  }
];

const KetoMacroCalculator: React.FC = () => {
  const [calories, setCalories] = useState<number>(2000);
  const [selectedSplit, setSelectedSplit] = useState<KetoMacroSplit>(ketoMacroSplits[0]);
  const [customSplit, setCustomSplit] = useState({ fat: 70, protein: 25, carbs: 5 });
  const [results, setResults] = useState<KetoMacroResult[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  // Calculate keto macro grams
  const calculateKetoMacros = (calories: number, split: KetoMacroSplit) => {
    const fatGrams = Math.round((calories * split.fat / 100) / 9);
    const proteinGrams = Math.round((calories * split.protein / 100) / 4);
    const carbsGrams = Math.round((calories * split.carbs / 100) / 4);
    return { fatGrams, proteinGrams, carbsGrams };
  };

  // Handle calculation
  const handleCalculate = () => {
    if (calories > 0) {
      let split = selectedSplit;
      if (selectedSplit.name === 'Custom Keto') {
        split = { ...selectedSplit, ...customSplit };
      }
      const { fatGrams, proteinGrams, carbsGrams } = calculateKetoMacros(calories, split);
      const result: KetoMacroResult = {
        calories,
        split,
        fatGrams,
        proteinGrams,
        carbsGrams,
        timestamp: new Date()
      };
      const newResults = [result, ...results.slice(0, 4)];
      setResults(newResults);
      localStorage.setItem('ketoMacroHistory', JSON.stringify(newResults));
    }
  };

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('ketoMacroHistory');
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
    localStorage.removeItem('ketoMacroHistory');
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    const currentResult = results[0];
    if (currentResult) {
      const text = `Keto Macros for ${currentResult.calories} kcal: Fat ${currentResult.fatGrams}g, Protein ${currentResult.proteinGrams}g, Carbs ${currentResult.carbsGrams}g (${currentResult.split.fat}%/${currentResult.split.protein}%/${currentResult.split.carbs}%)`;
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1000);
    }
  };

  // Pie chart data
  const pieData = results.length > 0 ? [
    { name: 'Fat', value: results[0].split.fat, color: '#f59e0b' },
    { name: 'Protein', value: results[0].split.protein, color: '#3b82f6' },
    { name: 'Carbs', value: results[0].split.carbs, color: '#10b981' }
  ] : [];

  // Bar chart data for grams
  const barData = results.length > 0 ? [
    { name: 'Fat', grams: results[0].fatGrams },
    { name: 'Protein', grams: results[0].proteinGrams },
    { name: 'Carbs', grams: results[0].carbsGrams }
  ] : [];

  const tool = getToolById("keto-macro-calculator");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Keto Macro Calculator
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Calculate macronutrient ratios for ketogenic diet with fat, protein, and carb targets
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

              {/* Keto Macro Split */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Keto Macro Split</span>
                </label>
                <select
                  value={selectedSplit.name}
                  onChange={(e) => {
                    const split = ketoMacroSplits.find(s => s.name === e.target.value) || ketoMacroSplits[0];
                    setSelectedSplit(split);
                  }}
                  className="select select-bordered w-full"
                >
                  {ketoMacroSplits.map((split, i) => (
                    <option key={i} value={split.name}>{split.name}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Custom Keto Macro Split */}
            {selectedSplit.name === 'Custom Keto' && (
              <div className="grid grid-cols-3 gap-2">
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
                <div className="col-span-3 text-xs text-base-content/60 mt-1">
                  Total: {customSplit.fat + customSplit.protein + customSplit.carbs}% (should be 100%)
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
                    {results[0].fatGrams}g Fat • {results[0].proteinGrams}g Protein • {results[0].carbsGrams}g Carbs
                  </div>
                  <div className="text-sm text-base-content/70 mt-1">
                    {results[0].split.fat}% / {results[0].split.protein}% / {results[0].split.carbs}%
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
                <h3 className="card-title text-base">Keto Macro Breakdown (%)</h3>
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
                <h3 className="card-title text-base">Keto Macro Grams</h3>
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
                              {result.calories} kcal: {result.fatGrams}g F / {result.proteinGrams}g P / {result.carbsGrams}g C
                            </div>
                            <div className="text-base-content/50 text-xs mt-1">
                              {result.split.name} ({result.split.fat}%/{result.split.protein}%/{result.split.carbs}%)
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
          <h3 className="card-title text-base">About Keto Macro Calculation</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              The ketogenic diet is a high-fat, moderate-protein, low-carbohydrate diet that aims to put your body into ketosis, where it burns fat for fuel instead of glucose.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Keto Macro Ratios:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Standard Keto:</strong> 70% fat, 25% protein, 5% carbs</li>
                  <li>• <strong>Moderate Keto:</strong> 65% fat, 30% protein, 5% carbs</li>
                  <li>• <strong>Strict Keto:</strong> 75% fat, 20% protein, 5% carbs</li>
                  <li>• <strong>Custom:</strong> Set your own percentages</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Keto Guidelines:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Keep carbs under 50g per day (typically 20-30g)</li>
                  <li>• Protein should be moderate (0.8-1.2g per kg body weight)</li>
                  <li>• Fat fills the remaining calories</li>
                  <li>• Monitor ketone levels for ketosis</li>
                </ul>
              </div>
            </div>
            <div className="bg-base-200 p-3 rounded-lg">
              <h4 className="font-medium mb-2">Important Notes:</h4>
              <ul className="space-y-1 text-xs">
                <li>• Consult healthcare professionals before starting keto</li>
                <li>• Monitor electrolytes and hydration</li>
                <li>• Gradually transition to avoid "keto flu"</li>
                <li>• Individual needs may vary</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KetoMacroCalculator; 