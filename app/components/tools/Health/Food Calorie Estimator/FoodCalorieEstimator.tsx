"use client";

import React, { useState, useEffect } from 'react';
import { getToolById } from "@/app/components/tools-categories";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

interface FoodItem {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  serving: string;
  count: number;
}

interface FoodCalorieResult {
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFat: number;
  items: FoodItem[];
  timestamp: Date;
}

const FoodCalorieEstimator: React.FC = () => {
  const [foodItems, setFoodItems] = useState<FoodItem[]>([
    { name: 'Chicken Breast', calories: 165, protein: 31, carbs: 0, fat: 3.6, serving: '100g', count: 0 },
    { name: 'Brown Rice', calories: 111, protein: 2.6, carbs: 23, fat: 0.9, serving: '100g', count: 0 },
    { name: 'Broccoli', calories: 34, protein: 2.8, carbs: 7, fat: 0.4, serving: '100g', count: 0 },
    { name: 'Salmon', calories: 208, protein: 25, carbs: 0, fat: 12, serving: '100g', count: 0 },
    { name: 'Sweet Potato', calories: 86, protein: 1.6, carbs: 20, fat: 0.1, serving: '100g', count: 0 },
    { name: 'Eggs', calories: 155, protein: 13, carbs: 1.1, fat: 11, serving: '2 large', count: 0 },
    { name: 'Avocado', calories: 160, protein: 2, carbs: 9, fat: 15, serving: '100g', count: 0 },
    { name: 'Greek Yogurt', calories: 59, protein: 10, carbs: 3.6, fat: 0.4, serving: '100g', count: 0 },
    { name: 'Banana', calories: 89, protein: 1.1, carbs: 23, fat: 0.3, serving: '1 medium', count: 0 },
    { name: 'Almonds', calories: 164, protein: 6, carbs: 6, fat: 14, serving: '28g (1 oz)', count: 0 }
  ]);
  const [result, setResult] = useState<FoodCalorieResult | null>(null);
  const [history, setHistory] = useState<FoodCalorieResult[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  // Calculate total nutrition
  const calculateNutrition = (): FoodCalorieResult => {
    const totalCalories = foodItems.reduce((sum, item) => sum + (item.calories * item.count), 0);
    const totalProtein = foodItems.reduce((sum, item) => sum + (item.protein * item.count), 0);
    const totalCarbs = foodItems.reduce((sum, item) => sum + (item.carbs * item.count), 0);
    const totalFat = foodItems.reduce((sum, item) => sum + (item.fat * item.count), 0);

    return {
      totalCalories,
      totalProtein,
      totalCarbs,
      totalFat,
      items: foodItems.filter(item => item.count > 0),
      timestamp: new Date()
    };
  };

  // Handle calculation
  const handleCalculate = () => {
    const calculatedResult = calculateNutrition();
    setResult(calculatedResult);
    
    const newHistory = [calculatedResult, ...history.slice(0, 9)];
    setHistory(newHistory);
    localStorage.setItem('foodCalorieEstimatorHistory', JSON.stringify(newHistory));
  };

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('foodCalorieEstimatorHistory');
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
  }, [foodItems]);

  // Update food item count
  const updateFoodCount = (index: number, count: number) => {
    const newFoodItems = [...foodItems];
    newFoodItems[index].count = Math.max(0, count);
    setFoodItems(newFoodItems);
  };

  // Clear history
  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('foodCalorieEstimatorHistory');
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    if (!result) return;
    
    const text = `Food Calorie Analysis:
Total Calories: ${result.totalCalories.toFixed(0)} kcal
Total Protein: ${result.totalProtein.toFixed(1)}g
Total Carbs: ${result.totalCarbs.toFixed(1)}g
Total Fat: ${result.totalFat.toFixed(1)}g

Food Items:
${result.items.map(item => `- ${item.name}: ${item.count} x ${item.calories} kcal = ${(item.count * item.calories).toFixed(0)} kcal`).join('\n')}`;
    
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };

  // Quick examples
  const quickExamples = [
    { 
      items: [
        { name: 'Chicken Breast', count: 2 },
        { name: 'Brown Rice', count: 1 },
        { name: 'Broccoli', count: 1 }
      ],
      description: 'Healthy Lunch' 
    },
    { 
      items: [
        { name: 'Salmon', count: 1 },
        { name: 'Sweet Potato', count: 1 },
        { name: 'Avocado', count: 0.5 }
      ],
      description: 'Omega-3 Meal' 
    },
    { 
      items: [
        { name: 'Eggs', count: 2 },
        { name: 'Greek Yogurt', count: 1 },
        { name: 'Banana', count: 1 },
        { name: 'Almonds', count: 1 }
      ],
      description: 'Protein Breakfast' 
    },
    { 
      items: [
        { name: 'Chicken Breast', count: 3 },
        { name: 'Brown Rice', count: 2 },
        { name: 'Broccoli', count: 2 },
        { name: 'Avocado', count: 1 }
      ],
      description: 'High Calorie' 
    }
  ];

  const handleQuickExample = (example: typeof quickExamples[0]) => {
    const newFoodItems = foodItems.map(item => {
      const exampleItem = example.items.find(e => e.name === item.name);
      return { ...item, count: exampleItem?.count || 0 };
    });
    setFoodItems(newFoodItems);
  };

  // Chart data for calorie breakdown
  const calorieBreakdownData = result ? result.items.map(item => ({
    name: item.name,
    calories: item.calories * item.count
  })) : [];

  // Chart data for macronutrients
  const macroData = result ? [
    { nutrient: 'Protein', grams: result.totalProtein, calories: result.totalProtein * 4 },
    { nutrient: 'Carbs', grams: result.totalCarbs, calories: result.totalCarbs * 4 },
    { nutrient: 'Fat', grams: result.totalFat, calories: result.totalFat * 9 }
  ] : [];

  // Chart data for macronutrient pie chart
  const macroPieData = result ? [
    { name: 'Protein', value: result.totalProtein * 4, fill: '#3b82f6' },
    { name: 'Carbs', value: result.totalCarbs * 4, fill: '#10b981' },
    { name: 'Fat', value: result.totalFat * 9, fill: '#f59e0b' }
  ].filter(item => item.value > 0) : [];

  const tool = getToolById("food-calorie-estimator");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Food Calorie Estimator
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Estimate total meal calories using common food items and portion sizes
            </p>
            
            {/* Food Items */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Food Items</span>
              </label>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {foodItems.map((item, index) => (
                  <div key={index} className="flex items-center gap-2 p-2 bg-base-200 rounded-lg">
                    <div className="flex-1">
                      <div className="font-medium text-sm">{item.name}</div>
                      <div className="text-xs text-base-content/70">
                        {item.calories} kcal per {item.serving} | P: {item.protein}g C: {item.carbs}g F: {item.fat}g
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateFoodCount(index, item.count - 0.5)}
                        className="btn btn-xs btn-circle btn-outline"
                        disabled={item.count <= 0}
                      >
                        -
                      </button>
                      <span className="w-12 text-center font-medium">{item.count}</span>
                      <button
                        onClick={() => updateFoodCount(index, item.count + 0.5)}
                        className="btn btn-xs btn-circle btn-outline"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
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
                <h3 className="card-title text-base">Nutrition Analysis</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="stat bg-base-200 rounded-lg p-4">
                    <div className="stat-title text-xs">Total Calories</div>
                    <div className="stat-value text-lg">{result.totalCalories.toFixed(0)}</div>
                  </div>
                  <div className="stat bg-base-200 rounded-lg p-4">
                    <div className="stat-title text-xs">Protein</div>
                    <div className="stat-value text-lg">{result.totalProtein.toFixed(1)}g</div>
                  </div>
                  <div className="stat bg-base-200 rounded-lg p-4">
                    <div className="stat-title text-xs">Carbs</div>
                    <div className="stat-value text-lg">{result.totalCarbs.toFixed(1)}g</div>
                  </div>
                  <div className="stat bg-base-200 rounded-lg p-4">
                    <div className="stat-title text-xs">Fat</div>
                    <div className="stat-value text-lg">{result.totalFat.toFixed(1)}g</div>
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
          {result && calorieBreakdownData.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calorie Breakdown</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={calorieBreakdownData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                      <YAxis />
                      <Tooltip formatter={(value: number) => [`${value.toFixed(0)} kcal`, 'Calories']} />
                      <Bar dataKey="calories" fill="#3b82f6" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {/* Macronutrient Pie Chart */}
          {result && macroPieData.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calorie Distribution</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={macroPieData}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value.toFixed(0)} kcal`}
                      >
                        {macroPieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value: number) => [`${value.toFixed(0)} kcal`, 'Calories']} />
                    </PieChart>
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
                              P: {item.totalProtein.toFixed(1)}g C: {item.totalCarbs.toFixed(1)}g F: {item.totalFat.toFixed(1)}g
                            </div>
                            <div className="text-base-content/50 text-xs mt-1">
                              {item.timestamp.toLocaleString()}
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              setFoodItems(foodItems.map(food => {
                                const historyItem = item.items.find(i => i.name === food.name);
                                return { ...food, count: historyItem?.count || 0 };
                              }));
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
          <h3 className="card-title text-base">About Food Calorie Estimator</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              This calculator helps you estimate the total calories and macronutrients in your meals using common food items. 
              It provides a quick way to track your daily nutrition intake.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Calorie Content:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Protein:</strong> 4 calories per gram</li>
                  <li>• <strong>Carbohydrates:</strong> 4 calories per gram</li>
                  <li>• <strong>Fat:</strong> 9 calories per gram</li>
                  <li>• <strong>Alcohol:</strong> 7 calories per gram</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Portion Sizes:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Grains:</strong> 100g cooked weight</li>
                  <li>• <strong>Proteins:</strong> 100g raw weight</li>
                  <li>• <strong>Vegetables:</strong> 100g raw weight</li>
                  <li>• <strong>Fruits:</strong> 1 medium piece or 100g</li>
                </ul>
              </div>
            </div>
            <div className="bg-base-200 p-3 rounded-lg">
              <h4 className="font-medium mb-2">Tips for Accurate Estimation:</h4>
              <ul className="space-y-1 text-xs">
                <li>• Use a food scale for precise measurements</li>
                <li>• Consider cooking methods (grilled vs fried)</li>
                <li>• Account for added oils, sauces, and seasonings</li>
                <li>• Remember that calorie needs vary by individual</li>
                <li>• This is an estimate - actual values may vary</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodCalorieEstimator; 