"use client";

import React, { useState, useEffect } from 'react';
import { getToolById } from "@/app/components/tools-categories";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface BreastfeedingResult {
  baseCalories: number;
  breastfeedingCalories: number;
  totalCalories: number;
  proteinNeeds: number;
  carbNeeds: number;
  fatNeeds: number;
  age: number;
  weight: number;
  height: number;
  activityLevel: string;
  monthsBreastfeeding: number;
  timestamp: Date;
}

const BreastfeedingCalorieCalculator: React.FC = () => {
  const [age, setAge] = useState<number>(30);
  const [weight, setWeight] = useState<number>(65);
  const [height, setHeight] = useState<number>(165);
  const [activityLevel, setActivityLevel] = useState<string>('moderate');
  const [monthsBreastfeeding, setMonthsBreastfeeding] = useState<number>(6);
  const [result, setResult] = useState<BreastfeedingResult | null>(null);
  const [history, setHistory] = useState<BreastfeedingResult[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  // Activity level multipliers
  const activityMultipliers = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    veryActive: 1.9
  };

  // Calculate BMR using Mifflin-St Jeor Equation
  const calculateBMR = (): number => {
    return (10 * weight) + (6.25 * height) - (5 * age) + 5;
  };

  // Calculate breastfeeding calories based on months
  const calculateBreastfeedingCalories = (): number => {
    if (monthsBreastfeeding <= 6) return 330; // First 6 months
    return 400; // 6+ months
  };

  // Calculate total calorie needs
  const calculateCalories = (): BreastfeedingResult => {
    const bmr = calculateBMR();
    const baseCalories = bmr * activityMultipliers[activityLevel as keyof typeof activityMultipliers];
    const breastfeedingCalories = calculateBreastfeedingCalories();
    const totalCalories = baseCalories + breastfeedingCalories;
    
    // Macronutrient breakdown (25% protein, 45% carbs, 30% fat)
    const proteinNeeds = (totalCalories * 0.25) / 4; // 4 calories per gram
    const carbNeeds = (totalCalories * 0.45) / 4; // 4 calories per gram
    const fatNeeds = (totalCalories * 0.30) / 9; // 9 calories per gram

    return {
      baseCalories,
      breastfeedingCalories,
      totalCalories,
      proteinNeeds,
      carbNeeds,
      fatNeeds,
      age,
      weight,
      height,
      activityLevel,
      monthsBreastfeeding,
      timestamp: new Date()
    };
  };

  // Handle calculation
  const handleCalculate = () => {
    const calculatedResult = calculateCalories();
    setResult(calculatedResult);
    
    const newHistory = [calculatedResult, ...history.slice(0, 9)];
    setHistory(newHistory);
    localStorage.setItem('breastfeedingCalorieCalculatorHistory', JSON.stringify(newHistory));
  };

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('breastfeedingCalorieCalculatorHistory');
    if (savedHistory) {
      try {
        const parsed = JSON.parse(savedHistory);
        setHistory(parsed.map((item: any) => ({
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
    handleCalculate();
  }, [age, weight, height, activityLevel, monthsBreastfeeding]);

  // Clear history
  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('breastfeedingCalorieCalculatorHistory');
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    if (!result) return;
    
    const text = `Breastfeeding Calorie Needs:
Base Calories: ${result.baseCalories.toFixed(0)} kcal
Breastfeeding Calories: ${result.breastfeedingCalories} kcal
Total Daily Calories: ${result.totalCalories.toFixed(0)} kcal

Macronutrients:
Protein: ${result.proteinNeeds.toFixed(0)}g
Carbohydrates: ${result.carbNeeds.toFixed(0)}g
Fat: ${result.fatNeeds.toFixed(0)}g

Activity Level: ${result.activityLevel}
Months Breastfeeding: ${result.monthsBreastfeeding}`;
    
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };

  // Quick examples
  const quickExamples = [
    { age: 25, weight: 60, height: 160, activityLevel: 'light', monthsBreastfeeding: 3, description: 'New Mother' },
    { age: 30, weight: 70, height: 170, activityLevel: 'moderate', monthsBreastfeeding: 6, description: 'Active Mother' },
    { age: 35, weight: 65, height: 165, activityLevel: 'sedentary', monthsBreastfeeding: 12, description: 'Older Mother' },
    { age: 28, weight: 75, height: 175, activityLevel: 'active', monthsBreastfeeding: 9, description: 'Very Active' }
  ];

  const handleQuickExample = (example: typeof quickExamples[0]) => {
    setAge(example.age);
    setWeight(example.weight);
    setHeight(example.height);
    setActivityLevel(example.activityLevel);
    setMonthsBreastfeeding(example.monthsBreastfeeding);
  };

  // Chart data for calorie breakdown
  const calorieBreakdownData = result ? [
    { category: 'Base Calories', calories: result.baseCalories },
    { category: 'Breastfeeding', calories: result.breastfeedingCalories }
  ] : [];

  // Chart data for macronutrients
  const macroData = result ? [
    { nutrient: 'Protein', grams: result.proteinNeeds, calories: result.proteinNeeds * 4 },
    { nutrient: 'Carbs', grams: result.carbNeeds, calories: result.carbNeeds * 4 },
    { nutrient: 'Fat', grams: result.fatNeeds, calories: result.fatNeeds * 9 }
  ] : [];

  const tool = getToolById("breastfeeding-calorie-calculator");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Breastfeeding Calorie Calculator
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Calculate additional calorie needs while breastfeeding to support milk production
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Age */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Age</span>
                </label>
                <input
                  type="number"
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  placeholder="30"
                  min="18"
                  max="60"
                  className="input input-bordered w-full"
                />
              </div>

              {/* Weight */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Weight (kg)</span>
                </label>
                <input
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                  placeholder="65"
                  min="40"
                  max="150"
                  className="input input-bordered w-full"
                />
              </div>

              {/* Height */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Height (cm)</span>
                </label>
                <input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  placeholder="165"
                  min="140"
                  max="200"
                  className="input input-bordered w-full"
                />
              </div>

              {/* Activity Level */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Activity Level</span>
                </label>
                <select
                  value={activityLevel}
                  onChange={(e) => setActivityLevel(e.target.value)}
                  className="select select-bordered w-full"
                >
                  <option value="sedentary">Sedentary (little/no exercise)</option>
                  <option value="light">Light (1-3 days/week)</option>
                  <option value="moderate">Moderate (3-5 days/week)</option>
                  <option value="active">Active (6-7 days/week)</option>
                  <option value="veryActive">Very Active (2x training)</option>
                </select>
              </div>

              {/* Months Breastfeeding */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Months Breastfeeding</span>
                </label>
                <input
                  type="number"
                  value={monthsBreastfeeding}
                  onChange={(e) => setMonthsBreastfeeding(Number(e.target.value))}
                  placeholder="6"
                  min="1"
                  max="24"
                  className="input input-bordered w-full"
                />
              </div>
            </div>

            {/* Quick Examples */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Quick Examples</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {quickExamples.map((example, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickExample(example)}
                    className="btn btn-outline btn-xs"
                  >
                    {example.description}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          {/* Results */}
          {result && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calorie Analysis</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="stat bg-base-200 rounded-lg p-4">
                    <div className="stat-title text-xs">Base Calories</div>
                    <div className="stat-value text-lg">{result.baseCalories.toFixed(0)}</div>
                  </div>
                  <div className="stat bg-base-200 rounded-lg p-4">
                    <div className="stat-title text-xs">Breastfeeding</div>
                    <div className="stat-value text-lg">+{result.breastfeedingCalories}</div>
                  </div>
                  <div className="stat bg-primary/10 rounded-lg p-4">
                    <div className="stat-title text-xs">Total Daily</div>
                    <div className="stat-value text-lg text-primary">{result.totalCalories.toFixed(0)}</div>
                  </div>
                  <div className="stat bg-base-200 rounded-lg p-4">
                    <div className="stat-title text-xs">Protein</div>
                    <div className="stat-value text-lg">{result.proteinNeeds.toFixed(0)}g</div>
                  </div>
                  <div className="stat bg-base-200 rounded-lg p-4">
                    <div className="stat-title text-xs">Carbs</div>
                    <div className="stat-value text-lg">{result.carbNeeds.toFixed(0)}g</div>
                  </div>
                  <div className="stat bg-base-200 rounded-lg p-4">
                    <div className="stat-title text-xs">Fat</div>
                    <div className="stat-value text-lg">{result.fatNeeds.toFixed(0)}g</div>
                  </div>
                </div>
                <button
                  onClick={copyToClipboard}
                  className="btn btn-sm btn-outline mt-4"
                >
                  {copied ? "Copied!" : "Copy Results"}
                </button>
              </div>
            </div>
          )}

          {/* Calorie Breakdown Chart */}
          {result && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calorie Breakdown</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={calorieBreakdownData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="category" />
                      <YAxis />
                      <Tooltip formatter={(value: number) => [`${value.toFixed(0)} kcal`, 'Calories']} />
                      <Bar dataKey="calories" fill="#3b82f6" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {/* Macronutrient Chart */}
          {result && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Macronutrient Distribution</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={macroData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="nutrient" />
                      <YAxis />
                      <Tooltip formatter={(value: number) => [`${value.toFixed(0)}g`, 'Grams']} />
                      <Bar dataKey="grams" fill="#10b981" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {/* History */}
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
                  {history.length === 0 ? (
                    <p className="text-base-content/50 text-sm">
                      No calculation history yet.
                    </p>
                  ) : (
                    history.map((item, index) => (
                      <div
                        key={index}
                        className="bg-base-200 p-3 rounded-lg text-sm"
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="font-medium">
                              {item.totalCalories.toFixed(0)} kcal total
                            </div>
                            <div className="text-base-content/70 text-xs mt-1">
                              {item.age}y, {item.weight}kg, {item.activityLevel}, {item.monthsBreastfeeding}mo
                            </div>
                            <div className="text-base-content/50 text-xs mt-1">
                              {item.timestamp.toLocaleString()}
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              setAge(item.age);
                              setWeight(item.weight);
                              setHeight(item.height);
                              setActivityLevel(item.activityLevel);
                              setMonthsBreastfeeding(item.monthsBreastfeeding);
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

      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About Breastfeeding Calorie Calculator</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              This calculator helps breastfeeding mothers determine their additional calorie needs to support milk production 
              while maintaining their own health and energy levels.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Additional Calorie Needs:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>First 6 months:</strong> +330 calories per day</li>
                  <li>• <strong>6+ months:</strong> +400 calories per day</li>
                  <li>• <strong>Exclusive breastfeeding:</strong> Higher needs</li>
                  <li>• <strong>Partial breastfeeding:</strong> Adjust accordingly</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Nutritional Requirements:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Protein:</strong> 25% of total calories</li>
                  <li>• <strong>Carbohydrates:</strong> 45% of total calories</li>
                  <li>• <strong>Fat:</strong> 30% of total calories</li>
                  <li>• <strong>Hydration:</strong> Extra 16-32 oz water daily</li>
                </ul>
              </div>
            </div>
            <div className="bg-base-200 p-3 rounded-lg">
              <h4 className="font-medium mb-2">Important Notes:</h4>
              <ul className="space-y-1 text-xs">
                <li>• Calorie needs vary based on milk production and baby's age</li>
                <li>• Listen to hunger cues and eat when hungry</li>
                <li>• Focus on nutrient-dense foods over empty calories</li>
                <li>• Consult healthcare provider for personalized advice</li>
                <li>• Weight loss should be gradual (1-2 lbs per month)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BreastfeedingCalorieCalculator; 