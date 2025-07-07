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

interface PregnancyCalorieDetails {
  age: number;
  weight: number;
  height: number;
  activityLevel: 'sedentary' | 'lightly_active' | 'moderately_active' | 'very_active' | 'extremely_active';
  trimester: 'first' | 'second' | 'third';
  prePregnancyWeight: number;
  weightUnit: 'kg' | 'lbs';
  heightUnit: 'cm' | 'ft_in';
  heightFeet?: number;
  heightInches?: number;
  bmr: number;
  tdee: number;
  pregnancyCalories: number;
  additionalCalories: number;
  proteinNeeds: number;
  carbNeeds: number;
  fatNeeds: number;
  fiberNeeds: number;
  waterNeeds: number;
}

interface WeeklyWeightGain {
  week: number;
  recommendedGain: number;
  minGain: number;
  maxGain: number;
  calories: number;
}

export default function PregnancyCalorieCalculator() {
  const [calorieDetails, setCalorieDetails] = useState<PregnancyCalorieDetails>({
    age: 28,
    weight: 65,
    height: 165,
    activityLevel: 'moderately_active',
    trimester: 'second',
    prePregnancyWeight: 60,
    weightUnit: 'kg',
    heightUnit: 'cm',
    bmr: 0,
    tdee: 0,
    pregnancyCalories: 0,
    additionalCalories: 0,
    proteinNeeds: 0,
    carbNeeds: 0,
    fatNeeds: 0,
    fiberNeeds: 0,
    waterNeeds: 0
  });

  const [weeklyWeightGain, setWeeklyWeightGain] = useState<WeeklyWeightGain[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'schedule'>(null);
  const [activeChart, setActiveChart] = useState<'breakdown' | 'weight' | 'nutrition' | 'weekly'>('breakdown');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState('INR');

  // Calculate BMR using Mifflin-St Jeor Equation
  const calculateBMR = (weight: number, height: number, age: number, isFemale: boolean = true): number => {
    // Convert weight to kg if in lbs
    const weightKg = calorieDetails.weightUnit === 'lbs' ? weight * 0.453592 : weight;
    // Convert height to cm if in ft/in
    const heightCm = calorieDetails.heightUnit === 'ft_in' 
      ? ((calorieDetails.heightFeet || 0) * 30.48) + ((calorieDetails.heightInches || 0) * 2.54)
      : height;
    
    const bmr = (10 * weightKg) + (6.25 * heightCm) - (5 * age) - 161;
    return Math.round(bmr);
  };

  // Calculate TDEE based on activity level
  const calculateTDEE = (bmr: number, activityLevel: string): number => {
    const activityMultipliers = {
      sedentary: 1.2,           // Little or no exercise
      lightly_active: 1.375,    // Light exercise 1-3 days/week
      moderately_active: 1.55,  // Moderate exercise 3-5 days/week
      very_active: 1.725,       // Hard exercise 6-7 days/week
      extremely_active: 1.9     // Very hard exercise, physical job
    };
    
    return Math.round(bmr * activityMultipliers[activityLevel as keyof typeof activityMultipliers]);
  };

  // Calculate pregnancy calorie needs
  const calculatePregnancyCalories = (tdee: number, trimester: string): number => {
    const trimesterAdditions = {
      first: 0,      // No additional calories needed in first trimester
      second: 340,   // Additional 340 calories in second trimester
      third: 452     // Additional 452 calories in third trimester
    };
    
    return Math.round(tdee + trimesterAdditions[trimester as keyof typeof trimesterAdditions]);
  };

  // Calculate macronutrient needs
  const calculateMacros = (pregnancyCalories: number) => {
    const protein = Math.round((pregnancyCalories * 0.25) / 4); // 25% of calories, 4 cal/g
    const carbs = Math.round((pregnancyCalories * 0.45) / 4);   // 45% of calories, 4 cal/g
    const fat = Math.round((pregnancyCalories * 0.30) / 9);     // 30% of calories, 9 cal/g
    const fiber = Math.round(28); // Recommended 28g during pregnancy
    const water = Math.round(3000); // 3 liters per day during pregnancy
    
    return { protein, carbs, fat, fiber, water };
  };

  // Generate weekly weight gain recommendations
  const generateWeeklyWeightGain = (prePregnancyWeight: number, trimester: string): WeeklyWeightGain[] => {
    const weeks = [];
    const startWeek = trimester === 'first' ? 1 : trimester === 'second' ? 13 : 27;
    const endWeek = trimester === 'first' ? 12 : trimester === 'second' ? 26 : 40;
    
    for (let week = startWeek; week <= endWeek; week++) {
      let recommendedGain = 0;
      let minGain = 0;
      let maxGain = 0;
      
      if (trimester === 'first') {
        recommendedGain = 0.5; // 0.5 kg total in first trimester
        minGain = 0;
        maxGain = 1;
      } else if (trimester === 'second') {
        recommendedGain = 0.4; // 0.4 kg per week
        minGain = 0.3;
        maxGain = 0.5;
      } else {
        recommendedGain = 0.5; // 0.5 kg per week
        minGain = 0.4;
        maxGain = 0.6;
      }
      
      const calories = calculatePregnancyCalories(
        calculateTDEE(
          calculateBMR(prePregnancyWeight, calorieDetails.height, calorieDetails.age),
          calorieDetails.activityLevel
        ),
        trimester
      );
      
      weeks.push({
        week,
        recommendedGain: Math.round(recommendedGain * 100) / 100,
        minGain: Math.round(minGain * 100) / 100,
        maxGain: Math.round(maxGain * 100) / 100,
        calories
      });
    }
    
    return weeks;
  };

  // Process calorie calculation
  const calculateCalories = () => {
    const bmr = calculateBMR(calorieDetails.weight, calorieDetails.height, calorieDetails.age);
    const tdee = calculateTDEE(bmr, calorieDetails.activityLevel);
    const pregnancyCalories = calculatePregnancyCalories(tdee, calorieDetails.trimester);
    const additionalCalories = pregnancyCalories - tdee;
    const macros = calculateMacros(pregnancyCalories);
    const weeklyGain = generateWeeklyWeightGain(calorieDetails.prePregnancyWeight, calorieDetails.trimester);
    
    setCalorieDetails(prev => ({
      ...prev,
      bmr,
      tdee,
      pregnancyCalories,
      additionalCalories,
      proteinNeeds: macros.protein,
      carbNeeds: macros.carbs,
      fatNeeds: macros.fat,
      fiberNeeds: macros.fiber,
      waterNeeds: macros.water
    }));
    
    setWeeklyWeightGain(weeklyGain);
    setIsCalculated(true);
  };

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'schedule') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Clear all
  const clearAll = () => {
    setCalorieDetails({
      age: 28,
      weight: 65,
      height: 165,
      activityLevel: 'moderately_active',
      trimester: 'second',
      prePregnancyWeight: 60,
      weightUnit: 'kg',
      heightUnit: 'cm',
      bmr: 0,
      tdee: 0,
      pregnancyCalories: 0,
      additionalCalories: 0,
      proteinNeeds: 0,
      carbNeeds: 0,
      fatNeeds: 0,
      fiberNeeds: 0,
      waterNeeds: 0
    });
    setWeeklyWeightGain([]);
    setIsCalculated(false);
  };

  // Prepare data for charts
  const breakdownData = [
    { name: 'Protein', value: calorieDetails.proteinNeeds, calories: calorieDetails.proteinNeeds * 4 },
    { name: 'Carbs', value: calorieDetails.carbNeeds, calories: calorieDetails.carbNeeds * 4 },
    { name: 'Fat', value: calorieDetails.fatNeeds, calories: calorieDetails.fatNeeds * 9 }
  ];

  const COLORS = ['#FF6B6B', '#4ECDC4', '#45B7D1'];

  // Prepare nutrition data
  const nutritionData = [
    { name: 'Protein', current: calorieDetails.proteinNeeds, recommended: 75, unit: 'g' },
    { name: 'Carbs', current: calorieDetails.carbNeeds, recommended: 175, unit: 'g' },
    { name: 'Fat', current: calorieDetails.fatNeeds, recommended: 44, unit: 'g' },
    { name: 'Fiber', current: calorieDetails.fiberNeeds, recommended: 28, unit: 'g' },
    { name: 'Water', current: calorieDetails.waterNeeds, recommended: 3000, unit: 'ml' }
  ];

  // Prepare weekly weight gain data
  const weeklyData = weeklyWeightGain.map(week => ({
    week: `Week ${week.week}`,
    recommended: week.recommendedGain,
    min: week.minGain,
    max: week.maxGain,
    calories: week.calories
  }));

  // Custom tooltip for nutrition chart
  const NutritionTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const current = payload[0].value;
      const recommended = payload[1].value;
      const unit = payload[0].payload.unit;
      
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">
            Current: <span className="font-medium">{current}{unit}</span>
          </p>
          <p className="text-sm">
            Recommended: <span className="font-medium">{recommended}{unit}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  // Custom tooltip for weekly chart
  const WeeklyTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">
            Recommended Gain: <span className="font-medium">{payload[0].value}kg</span>
          </p>
          <p className="text-sm">
            Calories: <span className="font-medium">{payload[1].value}</span>
          </p>
        </div>
      );
    }
    return null;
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
                  <span className="label-text font-medium text-base-content">Age (years)</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="number"
                  value={calorieDetails.age}
                  onChange={(e) => setCalorieDetails({ ...calorieDetails, age: Number(e.target.value) })}
                  placeholder="Enter your age"
                  className="input input-bordered w-full"
                  min="18"
                  max="50"
                />
              </div>

              {/* Pre-pregnancy Weight */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Pre-pregnancy Weight</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={calorieDetails.prePregnancyWeight}
                    onChange={(e) => setCalorieDetails({ ...calorieDetails, prePregnancyWeight: Number(e.target.value) })}
                    placeholder="Enter weight"
                    className="input input-bordered flex-1"
                    min="30"
                    max="200"
                    step="0.1"
                  />
                  <select
                    value={calorieDetails.weightUnit}
                    onChange={(e) => setCalorieDetails({ ...calorieDetails, weightUnit: e.target.value as 'kg' | 'lbs' })}
                    className="select select-bordered"
                  >
                    <option value="kg">kg</option>
                    <option value="lbs">lbs</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Current Weight and Height */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Current Weight */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Current Weight</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="number"
                  value={calorieDetails.weight}
                  onChange={(e) => setCalorieDetails({ ...calorieDetails, weight: Number(e.target.value) })}
                  placeholder="Enter current weight"
                  className="input input-bordered w-full"
                  min="30"
                  max="200"
                  step="0.1"
                />
              </div>

              {/* Height */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Height</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                {calorieDetails.heightUnit === 'cm' ? (
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={calorieDetails.height}
                      onChange={(e) => setCalorieDetails({ ...calorieDetails, height: Number(e.target.value) })}
                      placeholder="Enter height in cm"
                      className="input input-bordered flex-1"
                      min="100"
                      max="250"
                    />
                    <span className="flex items-center px-3 bg-base-200 rounded-lg">cm</span>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={calorieDetails.heightFeet || 0}
                      onChange={(e) => setCalorieDetails({ ...calorieDetails, heightFeet: Number(e.target.value) })}
                      placeholder="Feet"
                      className="input input-bordered flex-1"
                      min="3"
                      max="8"
                    />
                    <input
                      type="number"
                      value={calorieDetails.heightInches || 0}
                      onChange={(e) => setCalorieDetails({ ...calorieDetails, heightInches: Number(e.target.value) })}
                      placeholder="Inches"
                      className="input input-bordered flex-1"
                      min="0"
                      max="11"
                    />
                  </div>
                )}
                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => setCalorieDetails({ ...calorieDetails, heightUnit: 'cm' })}
                    className={`btn btn-xs ${calorieDetails.heightUnit === 'cm' ? 'btn-primary' : 'btn-outline'}`}
                  >
                    cm
                  </button>
                  <button
                    onClick={() => setCalorieDetails({ ...calorieDetails, heightUnit: 'ft_in' })}
                    className={`btn btn-xs ${calorieDetails.heightUnit === 'ft_in' ? 'btn-primary' : 'btn-outline'}`}
                  >
                    ft/in
                  </button>
                </div>
              </div>
            </div>

            {/* Activity Level and Trimester */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
              </div>

              {/* Trimester */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Trimester</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <select
                  value={calorieDetails.trimester}
                  onChange={(e) => setCalorieDetails({ ...calorieDetails, trimester: e.target.value as any })}
                  className="select select-bordered w-full"
                >
                  <option value="first">First Trimester (Weeks 1-12)</option>
                  <option value="second">Second Trimester (Weeks 13-26)</option>
                  <option value="third">Third Trimester (Weeks 27-40)</option>
                </select>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Pregnancy Calorie Needs: ${calorieDetails.pregnancyCalories} calories/day\nAdditional Calories: ${calorieDetails.additionalCalories} calories/day\nProtein: ${calorieDetails.proteinNeeds}g\nCarbs: ${calorieDetails.carbNeeds}g\nFat: ${calorieDetails.fatNeeds}g`,
                  'summary'
                )}
                disabled={calorieDetails.pregnancyCalories === 0}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>Copy Summary</span>
              </button>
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
                disabled={calorieDetails.age <= 0 || calorieDetails.weight <= 0 || calorieDetails.prePregnancyWeight <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Calories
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
                <h3 className="card-title text-base">Calorie Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Daily Calories:</span>
                    <span className="font-bold text-lg text-primary">{calorieDetails.pregnancyCalories.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Additional Calories:</span>
                    <span className="font-semibold text-success">+{calorieDetails.additionalCalories}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">BMR:</span>
                    <span className="font-semibold">{calorieDetails.bmr.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">TDEE:</span>
                    <span className="font-semibold">{calorieDetails.tdee.toLocaleString()}</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Protein:</span>
                    <span className="font-semibold">{calorieDetails.proteinNeeds}g</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Carbohydrates:</span>
                    <span className="font-semibold">{calorieDetails.carbNeeds}g</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Fat:</span>
                    <span className="font-semibold">{calorieDetails.fatNeeds}g</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Fiber:</span>
                    <span className="font-semibold">{calorieDetails.fiberNeeds}g</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Water:</span>
                    <span className="font-semibold">{calorieDetails.waterNeeds}ml</span>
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
                  <h3 className="card-title text-base">Nutrition Analysis</h3>
                  <div className="flex gap-1">
                    <button
                      onClick={() => setActiveChart('breakdown')}
                      className={`btn btn-xs ${activeChart === 'breakdown' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Macros
                    </button>
                    <button
                      onClick={() => setActiveChart('nutrition')}
                      className={`btn btn-xs ${activeChart === 'nutrition' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Nutrition
                    </button>
                    <button
                      onClick={() => setActiveChart('weight')}
                      className={`btn btn-xs ${activeChart === 'weight' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Weight
                    </button>
                    <button
                      onClick={() => setActiveChart('weekly')}
                      className={`btn btn-xs ${activeChart === 'weekly' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Weekly
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {activeChart === 'breakdown' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={breakdownData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="calories"
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                        >
                          {breakdownData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip 
                          formatter={(value) => [`${Number(value).toLocaleString()} cal`, '']}
                        />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'nutrition' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={nutritionData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip content={<NutritionTooltip />} />
                        <Legend />
                        <Bar dataKey="current" fill="#8884d8" name="Current" />
                        <Bar dataKey="recommended" fill="#82ca9d" name="Recommended" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'weight' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={weeklyData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="week" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="recommended" stroke="#8884d8" strokeWidth={2} />
                        <Line type="monotone" dataKey="min" stroke="#82ca9d" strokeWidth={2} />
                        <Line type="monotone" dataKey="max" stroke="#ffc658" strokeWidth={2} />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'weekly' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={weeklyData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="week" />
                        <YAxis 
                          tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
                        />
                        <Tooltip content={<WeeklyTooltip />} />
                        <Area type="monotone" dataKey="calories" stroke="#8884d8" fill="#8884d8" />
                        <Legend />
                      </AreaChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Weekly Weight Gain Schedule */}
      {isCalculated && weeklyWeightGain.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Weekly Weight Gain Recommendations</h3>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Week</th>
                    <th>Recommended Gain (kg)</th>
                    <th>Min Gain (kg)</th>
                    <th>Max Gain (kg)</th>
                    <th>Daily Calories</th>
                  </tr>
                </thead>
                <tbody>
                  {weeklyWeightGain.map((week) => (
                    <tr key={week.week}>
                      <td className="font-mono">{week.week}</td>
                      <td className="font-mono">{week.recommendedGain}</td>
                      <td className="font-mono">{week.minGain}</td>
                      <td className="font-mono">{week.maxGain}</td>
                      <td className="font-mono">{week.calories.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
