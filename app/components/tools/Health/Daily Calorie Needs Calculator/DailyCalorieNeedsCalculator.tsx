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
  Area,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';
import CurrencySelector from '@/app/components/CurrencySelector';
import { getCurrencySymbol } from '@/app/components/utils/currencyUtils';

interface CalorieDetails {
  age: number;
  gender: 'male' | 'female';
  weight: number;
  height: number;
  activityLevel: 'sedentary' | 'lightly_active' | 'moderately_active' | 'very_active' | 'extremely_active';
  goal: 'maintain' | 'lose' | 'gain';
  weightGoal: number;
  bmr: number;
  tdee: number;
  dailyCalories: number;
  weeklyCalorieDeficit: number;
  weeklyCalorieSurplus: number;
  proteinNeeds: number;
  carbNeeds: number;
  fatNeeds: number;
}

interface MacroBreakdown {
  name: string;
  calories: number;
  grams: number;
  percentage: number;
}

export default function DailyCalorieNeedsCalculator() {
  const [calorieDetails, setCalorieDetails] = useState<CalorieDetails>({
    age: 30,
    gender: 'male',
    weight: 70,
    height: 170,
    activityLevel: 'moderately_active',
    goal: 'maintain',
    weightGoal: 70,
    bmr: 0,
    tdee: 0,
    dailyCalories: 0,
    weeklyCalorieDeficit: 0,
    weeklyCalorieSurplus: 0,
    proteinNeeds: 0,
    carbNeeds: 0,
    fatNeeds: 0
  });

  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'macros' | 'activity' | 'goals' | 'comparison'>('macros');
  const [selectedCurrency, setSelectedCurrency] = useState('INR');

  // Activity level multipliers
  const activityMultipliers = {
    sedentary: 1.2, // Little or no exercise
    lightly_active: 1.375, // Light exercise 1-3 days/week
    moderately_active: 1.55, // Moderate exercise 3-5 days/week
    very_active: 1.725, // Hard exercise 6-7 days/week
    extremely_active: 1.9 // Very hard exercise, physical job
  };

  // Calculate BMR using Mifflin-St Jeor Equation
  const calculateBMR = (weight: number, height: number, age: number, gender: 'male' | 'female'): number => {
    if (gender === 'male') {
      return 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
      return 10 * weight + 6.25 * height - 5 * age - 161;
    }
  };

  // Calculate TDEE (Total Daily Energy Expenditure)
  const calculateTDEE = (bmr: number, activityLevel: string): number => {
    return bmr * activityMultipliers[activityLevel as keyof typeof activityMultipliers];
  };

  // Calculate daily calorie needs based on goal
  const calculateDailyCalories = (tdee: number, goal: string, weightGoal: number, currentWeight: number): number => {
    let dailyCalories = tdee;
    
    if (goal === 'lose') {
      // Create a deficit of 500 calories per day (3500 calories = 1 pound)
      dailyCalories = tdee - 500;
    } else if (goal === 'gain') {
      // Create a surplus of 300-500 calories per day
      dailyCalories = tdee + 400;
    }
    
    return Math.round(dailyCalories);
  };

  // Calculate macronutrient needs
  const calculateMacros = (dailyCalories: number) => {
    // Protein: 1.6-2.2g per kg for active individuals
    const proteinGrams = Math.round(calorieDetails.weight * 1.8);
    const proteinCalories = proteinGrams * 4;
    
    // Fat: 20-35% of total calories
    const fatCalories = Math.round(dailyCalories * 0.25);
    const fatGrams = Math.round(fatCalories / 9);
    
    // Carbs: Remaining calories
    const carbCalories = dailyCalories - proteinCalories - fatCalories;
    const carbGrams = Math.round(carbCalories / 4);
    
    return {
      protein: { grams: proteinGrams, calories: proteinCalories },
      carbs: { grams: carbGrams, calories: carbCalories },
      fat: { grams: fatGrams, calories: fatCalories }
    };
  };

  // Process calorie calculation
  const calculateCalories = () => {
    const bmr = calculateBMR(calorieDetails.weight, calorieDetails.height, calorieDetails.age, calorieDetails.gender);
    const tdee = calculateTDEE(bmr, calorieDetails.activityLevel);
    const dailyCalories = calculateDailyCalories(tdee, calorieDetails.goal, calorieDetails.weightGoal, calorieDetails.weight);
    
    const macros = calculateMacros(dailyCalories);
    
    const weeklyDeficit = calorieDetails.goal === 'lose' ? 3500 : 0;
    const weeklySurplus = calorieDetails.goal === 'gain' ? 2800 : 0;
    
    setCalorieDetails(prev => ({
      ...prev,
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      dailyCalories,
      weeklyCalorieDeficit: weeklyDeficit,
      weeklyCalorieSurplus: weeklySurplus,
      proteinNeeds: macros.protein.grams,
      carbNeeds: macros.carbs.grams,
      fatNeeds: macros.fat.grams
    }));
    
    setIsCalculated(true);
  };

  // Prepare data for charts
  const macroData = [
    { name: 'Protein', calories: calorieDetails.proteinNeeds * 4, grams: calorieDetails.proteinNeeds, percentage: Math.round((calorieDetails.proteinNeeds * 4 / calorieDetails.dailyCalories) * 100) },
    { name: 'Carbs', calories: calorieDetails.carbNeeds * 4, grams: calorieDetails.carbNeeds, percentage: Math.round((calorieDetails.carbNeeds * 4 / calorieDetails.dailyCalories) * 100) },
    { name: 'Fat', calories: calorieDetails.fatNeeds * 9, grams: calorieDetails.fatNeeds, percentage: Math.round((calorieDetails.fatNeeds * 9 / calorieDetails.dailyCalories) * 100) }
  ];

  const activityData = [
    { level: 'Sedentary', multiplier: 1.2, calories: Math.round(calorieDetails.bmr * 1.2) },
    { level: 'Lightly Active', multiplier: 1.375, calories: Math.round(calorieDetails.bmr * 1.375) },
    { level: 'Moderately Active', multiplier: 1.55, calories: Math.round(calorieDetails.bmr * 1.55) },
    { level: 'Very Active', multiplier: 1.725, calories: Math.round(calorieDetails.bmr * 1.725) },
    { level: 'Extremely Active', multiplier: 1.9, calories: Math.round(calorieDetails.bmr * 1.9) }
  ];

  const goalData = [
    { goal: 'Weight Loss', calories: calorieDetails.tdee - 500, deficit: 500 },
    { goal: 'Maintain', calories: calorieDetails.tdee, deficit: 0 },
    { goal: 'Weight Gain', calories: calorieDetails.tdee + 400, surplus: 400 }
  ];

  const comparisonData = [
    { metric: 'BMR', calories: calorieDetails.bmr },
    { metric: 'TDEE', calories: calorieDetails.tdee },
    { metric: 'Daily Target', calories: calorieDetails.dailyCalories }
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  // Custom tooltips
  const MacroTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">Calories: {payload[0].value}</p>
          <p className="text-sm">Grams: {payload[0].payload.grams}g</p>
          <p className="text-sm">Percentage: {payload[0].payload.percentage}%</p>
        </div>
      );
    }
    return null;
  };

  const ActivityTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">Daily Calories: {payload[0].value}</p>
          <p className="text-sm">Multiplier: {payload[0].payload.multiplier}x</p>
        </div>
      );
    }
    return null;
  };

  const GoalTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">Daily Calories: {payload[0].value}</p>
          {payload[0].payload.deficit > 0 && (
            <p className="text-sm">Deficit: {payload[0].payload.deficit} calories</p>
          )}
          {payload[0].payload.surplus > 0 && (
            <p className="text-sm">Surplus: {payload[0].payload.surplus} calories</p>
          )}
        </div>
      );
    }
    return null;
  };

  // Clear all
  const clearAll = () => {
    setCalorieDetails({
      age: 30,
      gender: 'male',
      weight: 70,
      height: 170,
      activityLevel: 'moderately_active',
      goal: 'maintain',
      weightGoal: 70,
      bmr: 0,
      tdee: 0,
      dailyCalories: 0,
      weeklyCalorieDeficit: 0,
      weeklyCalorieSurplus: 0,
      proteinNeeds: 0,
      carbNeeds: 0,
      fatNeeds: 0
    });
    setIsCalculated(false);
  };

  return (
    <div className="space-y-3">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            {/* Basic Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Age */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Age</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="number"
                  value={calorieDetails.age}
                  onChange={(e) => setCalorieDetails({ ...calorieDetails, age: Number(e.target.value) })}
                  placeholder="Enter age"
                  className="input input-bordered w-full"
                  min="15"
                  max="100"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  Your current age in years
                </div>
              </div>

              {/* Gender */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Gender</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <select
                  value={calorieDetails.gender}
                  onChange={(e) => setCalorieDetails({ ...calorieDetails, gender: e.target.value as 'male' | 'female' })}
                  className="select select-bordered w-full"
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
                <div className="mt-2 text-sm text-base-content/50">
                  Your biological gender
                </div>
              </div>
            </div>

            {/* Weight and Height */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Weight */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Weight (kg)</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="number"
                  value={calorieDetails.weight}
                  onChange={(e) => setCalorieDetails({ ...calorieDetails, weight: Number(e.target.value) })}
                  placeholder="Enter weight"
                  className="input input-bordered w-full"
                  min="30"
                  max="300"
                  step="0.1"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  Your current weight in kilograms
                </div>
              </div>

              {/* Height */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Height (cm)</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="number"
                  value={calorieDetails.height}
                  onChange={(e) => setCalorieDetails({ ...calorieDetails, height: Number(e.target.value) })}
                  placeholder="Enter height"
                  className="input input-bordered w-full"
                  min="100"
                  max="250"
                  step="0.1"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  Your height in centimeters
                </div>
              </div>
            </div>

            {/* Activity Level */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Activity Level</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <select
                value={calorieDetails.activityLevel}
                onChange={(e) => setCalorieDetails({ ...calorieDetails, activityLevel: e.target.value as any })}
                className="select select-bordered w-full"
              >
                <option value="sedentary">Sedentary (Little or no exercise)</option>
                <option value="lightly_active">Lightly Active (Light exercise 1-3 days/week)</option>
                <option value="moderately_active">Moderately Active (Moderate exercise 3-5 days/week)</option>
                <option value="very_active">Very Active (Hard exercise 6-7 days/week)</option>
                <option value="extremely_active">Extremely Active (Very hard exercise, physical job)</option>
              </select>
              <div className="mt-2 text-sm text-base-content/50">
                Your typical daily activity level
              </div>
            </div>

            {/* Goal and Weight Goal */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Goal */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Goal</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <select
                  value={calorieDetails.goal}
                  onChange={(e) => setCalorieDetails({ ...calorieDetails, goal: e.target.value as any })}
                  className="select select-bordered w-full"
                >
                  <option value="maintain">Maintain Weight</option>
                  <option value="lose">Lose Weight</option>
                  <option value="gain">Gain Weight</option>
                </select>
                <div className="mt-2 text-sm text-base-content/50">
                  Your weight management goal
                </div>
              </div>

              {/* Target Weight */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Target Weight (kg)</span>
                  <span className="label-text-alt text-base-content/60">Optional</span>
                </label>
                <input
                  type="number"
                  value={calorieDetails.weightGoal}
                  onChange={(e) => setCalorieDetails({ ...calorieDetails, weightGoal: Number(e.target.value) })}
                  placeholder="Enter target weight"
                  className="input input-bordered w-full"
                  min="30"
                  max="300"
                  step="0.1"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  Your target weight (optional)
                </div>
              </div>
            </div>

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
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button
                onClick={calculateCalories}
                className="btn btn-primary w-full btn-lg"
                disabled={calorieDetails.age <= 0 || calorieDetails.weight <= 0 || calorieDetails.height <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Daily Calories
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter your details and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Calorie Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Daily Calorie Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">BMR (Basal Metabolic Rate):</span>
                    <span className="font-semibold">{calorieDetails.bmr.toLocaleString()} calories</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">TDEE (Total Daily Energy Expenditure):</span>
                    <span className="font-semibold">{calorieDetails.tdee.toLocaleString()} calories</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Daily Calorie Target:</span>
                    <span className="font-bold text-lg text-primary">{calorieDetails.dailyCalories.toLocaleString()} calories</span>
                  </div>
                  {calorieDetails.goal === 'lose' && (
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Weekly Calorie Deficit:</span>
                      <span className="font-semibold text-success">{calorieDetails.weeklyCalorieDeficit.toLocaleString()} calories</span>
                    </div>
                  )}
                  {calorieDetails.goal === 'gain' && (
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Weekly Calorie Surplus:</span>
                      <span className="font-semibold text-warning">{calorieDetails.weeklyCalorieSurplus.toLocaleString()} calories</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Macronutrient Breakdown - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Macronutrient Breakdown</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Protein:</span>
                    <span className="font-semibold">{calorieDetails.proteinNeeds}g ({Math.round(calorieDetails.proteinNeeds * 4)} calories)</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Carbohydrates:</span>
                    <span className="font-semibold">{calorieDetails.carbNeeds}g ({Math.round(calorieDetails.carbNeeds * 4)} calories)</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Fat:</span>
                    <span className="font-semibold">{calorieDetails.fatNeeds}g ({Math.round(calorieDetails.fatNeeds * 9)} calories)</span>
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
                      onClick={() => setActiveChart('macros')}
                      className={`btn btn-xs ${activeChart === 'macros' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Macros
                    </button>
                    <button
                      onClick={() => setActiveChart('activity')}
                      className={`btn btn-xs ${activeChart === 'activity' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Activity
                    </button>
                    <button
                      onClick={() => setActiveChart('goals')}
                      className={`btn btn-xs ${activeChart === 'goals' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Goals
                    </button>
                    <button
                      onClick={() => setActiveChart('comparison')}
                      className={`btn btn-xs ${activeChart === 'comparison' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Comparison
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {activeChart === 'macros' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={macroData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="calories"
                          label={({ name, percentage }) => `${name}: ${percentage}%`}
                        >
                          {macroData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip content={<MacroTooltip />} />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'activity' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={activityData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="level" />
                        <YAxis />
                        <Tooltip content={<ActivityTooltip />} />
                        <Bar dataKey="calories" fill="#8884d8" />
                        <Legend />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'goals' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={goalData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="goal" />
                        <YAxis />
                        <Tooltip content={<GoalTooltip />} />
                        <Bar dataKey="calories" fill="#00C49F" />
                        <Legend />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'comparison' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={comparisonData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="metric" />
                        <YAxis />
                        <Tooltip formatter={(value) => [`${value} calories`, '']} />
                        <Bar dataKey="calories" fill="#FF8042" />
                        <Legend />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Additional Information */}
      {isCalculated && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Nutrition Tips</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Protein Tips</h4>
                <ul className="text-sm text-base-content/70 space-y-1">
                  <li>• Aim for {calorieDetails.proteinNeeds}g of protein daily</li>
                  <li>• Good sources: lean meat, fish, eggs, dairy, legumes</li>
                  <li>• Distribute protein intake throughout the day</li>
                  <li>• Consider protein timing around workouts</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Carbohydrate Tips</h4>
                <ul className="text-sm text-base-content/70 space-y-1">
                  <li>• Focus on complex carbs: whole grains, fruits, vegetables</li>
                  <li>• Limit refined sugars and processed foods</li>
                  <li>• Time carbs around physical activity</li>
                  <li>• Include fiber-rich foods for satiety</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Fat Tips</h4>
                <ul className="text-sm text-base-content/70 space-y-1">
                  <li>• Choose healthy fats: nuts, avocados, olive oil</li>
                  <li>• Limit saturated and trans fats</li>
                  <li>• Include omega-3 fatty acids</li>
                  <li>• Fat helps with vitamin absorption</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">General Tips</h4>
                <ul className="text-sm text-base-content/70 space-y-1">
                  <li>• Stay hydrated with water</li>
                  <li>• Eat slowly and mindfully</li>
                  <li>• Plan meals ahead of time</li>
                  <li>• Monitor progress and adjust as needed</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
