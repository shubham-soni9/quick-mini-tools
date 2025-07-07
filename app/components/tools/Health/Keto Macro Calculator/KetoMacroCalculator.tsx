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
import CurrencySelector from '@/app/components/CurrencySelector';
import { getCurrencySymbol } from '@/app/components/utils/currencyUtils';

interface KetoMacros {
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
  fiber: number;
  netCarbs: number;
}

interface UserProfile {
  age: number;
  gender: 'male' | 'female';
  weight: number;
  height: number;
  activityLevel: 'sedentary' | 'lightly_active' | 'moderately_active' | 'very_active' | 'extremely_active';
  goal: 'lose' | 'maintain' | 'gain';
  bodyFatPercentage: number;
  ketoExperience: 'beginner' | 'intermediate' | 'advanced';
}

interface MacroBreakdown {
  name: string;
  value: number;
  percentage: number;
  color: string;
}

export default function KetoMacroCalculator() {
  const [userProfile, setUserProfile] = useState<UserProfile>({
    age: 30,
    gender: 'male',
    weight: 70,
    height: 170,
    activityLevel: 'moderately_active',
    goal: 'lose',
    bodyFatPercentage: 20,
    ketoExperience: 'beginner'
  });

  const [ketoMacros, setKetoMacros] = useState<KetoMacros>({
    calories: 0,
    protein: 0,
    fat: 0,
    carbs: 0,
    fiber: 25,
    netCarbs: 0
  });

  const [isCalculated, setIsCalculated] = useState(false);
  const [copied, setCopied] = useState<null | 'summary' | 'meal_plan'>(null);
  const [activeChart, setActiveChart] = useState<'breakdown' | 'calories' | 'weekly' | 'comparison'>('breakdown');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState('INR');

  // Calculate BMR using Mifflin-St Jeor Equation
  const calculateBMR = (weight: number, height: number, age: number, gender: string): number => {
    if (gender === 'male') {
      return 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
      return 10 * weight + 6.25 * height - 5 * age - 161;
    }
  };

  // Activity multipliers
  const activityMultipliers = {
    sedentary: 1.2,
    lightly_active: 1.375,
    moderately_active: 1.55,
    very_active: 1.725,
    extremely_active: 1.9
  };

  // Calculate TDEE (Total Daily Energy Expenditure)
  const calculateTDEE = (bmr: number, activityLevel: string): number => {
    return bmr * activityMultipliers[activityLevel as keyof typeof activityMultipliers];
  };

  // Calculate lean body mass
  const calculateLeanBodyMass = (weight: number, bodyFatPercentage: number): number => {
    return weight * (1 - bodyFatPercentage / 100);
  };

  // Calculate keto macros
  const calculateKetoMacros = () => {
    const bmr = calculateBMR(userProfile.weight, userProfile.height, userProfile.age, userProfile.gender);
    const tdee = calculateTDEE(bmr, userProfile.activityLevel);
    const leanBodyMass = calculateLeanBodyMass(userProfile.weight, userProfile.bodyFatPercentage);

    // Adjust calories based on goal
    let targetCalories = tdee;
    if (userProfile.goal === 'lose') {
      targetCalories = tdee * 0.85; // 15% deficit
    } else if (userProfile.goal === 'gain') {
      targetCalories = tdee * 1.1; // 10% surplus
    }

    // Calculate protein (1.2-2.0g per kg of lean body mass based on experience)
    let proteinMultiplier = 1.2;
    if (userProfile.ketoExperience === 'intermediate') proteinMultiplier = 1.6;
    if (userProfile.ketoExperience === 'advanced') proteinMultiplier = 2.0;

    const protein = leanBodyMass * proteinMultiplier;

    // Calculate net carbs (20-50g based on experience)
    let netCarbs = 30;
    if (userProfile.ketoExperience === 'beginner') netCarbs = 30;
    if (userProfile.ketoExperience === 'intermediate') netCarbs = 25;
    if (userProfile.ketoExperience === 'advanced') netCarbs = 20;

    // Calculate total carbs (net carbs + fiber)
    const totalCarbs = netCarbs + userProfile.bodyFatPercentage >= 25 ? 30 : 25; // More fiber for higher body fat

    // Calculate fat (remaining calories)
    const proteinCalories = protein * 4;
    const carbCalories = totalCarbs * 4;
    const fatCalories = targetCalories - proteinCalories - carbCalories;
    const fat = fatCalories / 9;

    setKetoMacros({
      calories: Math.round(targetCalories),
      protein: Math.round(protein),
      fat: Math.round(fat),
      carbs: Math.round(totalCarbs),
      fiber: userProfile.bodyFatPercentage >= 25 ? 30 : 25,
      netCarbs: netCarbs
    });

    setIsCalculated(true);
  };

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'meal_plan') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Clear all
  const clearAll = () => {
    setUserProfile({
      age: 30,
      gender: 'male',
      weight: 70,
      height: 170,
      activityLevel: 'moderately_active',
      goal: 'lose',
      bodyFatPercentage: 20,
      ketoExperience: 'beginner'
    });
    setKetoMacros({
      calories: 0,
      protein: 0,
      fat: 0,
      carbs: 0,
      fiber: 25,
      netCarbs: 0
    });
    setIsCalculated(false);
  };

  // Prepare data for charts
  const macroBreakdownData: MacroBreakdown[] = [
    { name: 'Protein', value: ketoMacros.protein, percentage: (ketoMacros.protein * 4 / ketoMacros.calories) * 100, color: '#0088FE' },
    { name: 'Fat', value: ketoMacros.fat, percentage: (ketoMacros.fat * 9 / ketoMacros.calories) * 100, color: '#FF8042' },
    { name: 'Net Carbs', value: ketoMacros.netCarbs, percentage: (ketoMacros.netCarbs * 4 / ketoMacros.calories) * 100, color: '#FFBB28' }
  ];

  const COLORS = ['#0088FE', '#FF8042', '#FFBB28'];

  // Weekly calorie data
  const weeklyCaloriesData = [
    { day: 'Mon', calories: ketoMacros.calories, protein: ketoMacros.protein, fat: ketoMacros.fat, carbs: ketoMacros.carbs },
    { day: 'Tue', calories: ketoMacros.calories, protein: ketoMacros.protein, fat: ketoMacros.fat, carbs: ketoMacros.carbs },
    { day: 'Wed', calories: ketoMacros.calories, protein: ketoMacros.protein, fat: ketoMacros.fat, carbs: ketoMacros.carbs },
    { day: 'Thu', calories: ketoMacros.calories, protein: ketoMacros.protein, fat: ketoMacros.fat, carbs: ketoMacros.carbs },
    { day: 'Fri', calories: ketoMacros.calories, protein: ketoMacros.protein, fat: ketoMacros.fat, carbs: ketoMacros.carbs },
    { day: 'Sat', calories: ketoMacros.calories, protein: ketoMacros.protein, fat: ketoMacros.fat, carbs: ketoMacros.carbs },
    { day: 'Sun', calories: ketoMacros.calories, protein: ketoMacros.protein, fat: ketoMacros.fat, carbs: ketoMacros.carbs }
  ];

  // Comparison data (keto vs standard diet)
  const comparisonData = [
    { macro: 'Protein', keto: ketoMacros.protein, standard: userProfile.weight * 0.8, unit: 'g' },
    { macro: 'Fat', keto: ketoMacros.fat, standard: userProfile.weight * 0.8, unit: 'g' },
    { macro: 'Carbs', keto: ketoMacros.netCarbs, standard: userProfile.weight * 3, unit: 'g' }
  ];

  // Custom tooltips
  const MacroTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">
            Amount: <span className="font-medium">{payload[0].value}g</span>
          </p>
          <p className="text-sm">
            Percentage: <span className="font-medium">{payload[0].payload.percentage.toFixed(1)}%</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const WeeklyTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm">
              <span className="inline-block w-3 h-3 mr-1" style={{ backgroundColor: entry.color }}></span>
              {entry.name}: <span className="font-medium">{entry.value}g</span>
            </p>
          ))}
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
                  <span className="label-text font-medium text-base-content">Age</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="number"
                  value={userProfile.age}
                  onChange={(e) => setUserProfile({ ...userProfile, age: Number(e.target.value) })}
                  placeholder="Enter age"
                  className="input input-bordered w-full"
                  min="18"
                  max="100"
                />
              </div>

              {/* Gender */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Gender</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <select
                  value={userProfile.gender}
                  onChange={(e) => setUserProfile({ ...userProfile, gender: e.target.value as 'male' | 'female' })}
                  className="select select-bordered w-full"
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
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
                  value={userProfile.weight}
                  onChange={(e) => setUserProfile({ ...userProfile, weight: Number(e.target.value) })}
                  placeholder="Enter weight"
                  className="input input-bordered w-full"
                  min="30"
                  max="300"
                  step="0.1"
                />
              </div>

              {/* Height */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Height (cm)</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="number"
                  value={userProfile.height}
                  onChange={(e) => setUserProfile({ ...userProfile, height: Number(e.target.value) })}
                  placeholder="Enter height"
                  className="input input-bordered w-full"
                  min="100"
                  max="250"
                />
              </div>
            </div>

            {/* Activity Level and Goal */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Activity Level */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Activity Level</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <select
                  value={userProfile.activityLevel}
                  onChange={(e) => setUserProfile({ ...userProfile, activityLevel: e.target.value as any })}
                  className="select select-bordered w-full"
                >
                  <option value="sedentary">Sedentary (Office job)</option>
                  <option value="lightly_active">Lightly Active (Light exercise)</option>
                  <option value="moderately_active">Moderately Active (Moderate exercise)</option>
                  <option value="very_active">Very Active (Heavy exercise)</option>
                  <option value="extremely_active">Extremely Active (Very heavy exercise)</option>
                </select>
              </div>

              {/* Goal */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Goal</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <select
                  value={userProfile.goal}
                  onChange={(e) => setUserProfile({ ...userProfile, goal: e.target.value as any })}
                  className="select select-bordered w-full"
                >
                  <option value="lose">Lose Weight</option>
                  <option value="maintain">Maintain Weight</option>
                  <option value="gain">Gain Weight</option>
                </select>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Keto Macros:\nCalories: ${ketoMacros.calories}\nProtein: ${ketoMacros.protein}g\nFat: ${ketoMacros.fat}g\nNet Carbs: ${ketoMacros.netCarbs}g\nFiber: ${ketoMacros.fiber}g`,
                  'summary'
                )}
                disabled={ketoMacros.calories === 0}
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

            {/* Advanced Options */}
            <div className="form-control">
              <button
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="btn btn-ghost btn-sm justify-start"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
                Advanced Options
              </button>
            </div>

            {showAdvanced && (
              <div className="space-y-4 p-4 bg-base-200/50 rounded-lg">
                {/* Body Fat Percentage */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Body Fat Percentage (%)</span>
                  </label>
                  <input
                    type="number"
                    value={userProfile.bodyFatPercentage}
                    onChange={(e) => setUserProfile({ ...userProfile, bodyFatPercentage: Number(e.target.value) })}
                    placeholder="Enter body fat percentage"
                    className="input input-bordered w-full"
                    min="5"
                    max="50"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Used to calculate lean body mass for protein requirements
                    </span>
                  </div>
                </div>

                {/* Keto Experience Level */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Keto Experience Level</span>
                  </label>
                  <select
                    value={userProfile.ketoExperience}
                    onChange={(e) => setUserProfile({ ...userProfile, ketoExperience: e.target.value as any })}
                    className="select select-bordered w-full"
                  >
                    <option value="beginner">Beginner (0-6 months)</option>
                    <option value="intermediate">Intermediate (6-12 months)</option>
                    <option value="advanced">Advanced (1+ years)</option>
                  </select>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Affects protein requirements and carb tolerance
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Results Section - Right Side */}
        <div className="space-y-3">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button
                onClick={calculateKetoMacros}
                className="btn btn-primary w-full btn-lg"
                disabled={userProfile.age <= 0 || userProfile.weight <= 0 || userProfile.height <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Keto Macros
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter your details and click Calculate to see your keto macros
                </p>
              )}
            </div>
          </div>

          {/* Keto Macros Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Your Keto Macros</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Daily Calories:</span>
                    <span className="font-bold text-lg text-primary">{ketoMacros.calories.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Protein:</span>
                    <span className="font-semibold">{ketoMacros.protein}g</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Fat:</span>
                    <span className="font-semibold">{ketoMacros.fat}g</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Carbs:</span>
                    <span className="font-semibold">{ketoMacros.carbs}g</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Fiber:</span>
                    <span className="font-semibold">{ketoMacros.fiber}g</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Net Carbs:</span>
                    <span className="font-semibold text-warning">{ketoMacros.netCarbs}g</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Macro Ratios:</span>
                    <span className="font-semibold">
                      {((ketoMacros.fat * 9 / ketoMacros.calories) * 100).toFixed(0)}% Fat, 
                      {((ketoMacros.protein * 4 / ketoMacros.calories) * 100).toFixed(0)}% Protein, 
                      {((ketoMacros.netCarbs * 4 / ketoMacros.calories) * 100).toFixed(0)}% Net Carbs
                    </span>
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
                      onClick={() => setActiveChart('breakdown')}
                      className={`btn btn-xs ${activeChart === 'breakdown' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Breakdown
                    </button>
                    <button
                      onClick={() => setActiveChart('calories')}
                      className={`btn btn-xs ${activeChart === 'calories' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Calories
                    </button>
                    <button
                      onClick={() => setActiveChart('weekly')}
                      className={`btn btn-xs ${activeChart === 'weekly' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Weekly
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
                  {activeChart === 'breakdown' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={macroBreakdownData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, percentage }) => `${name}: ${percentage.toFixed(1)}%`}
                        >
                          {macroBreakdownData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip content={<MacroTooltip />} />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'calories' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={macroBreakdownData}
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
                        <Tooltip formatter={(value) => [`${value}g`, '']} />
                        <Bar dataKey="value" fill="#8884d8" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'weekly' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={weeklyCaloriesData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="day" />
                        <YAxis />
                        <Tooltip content={<WeeklyTooltip />} />
                        <Area type="monotone" dataKey="protein" stackId="1" stroke="#0088FE" fill="#0088FE" />
                        <Area type="monotone" dataKey="fat" stackId="1" stroke="#FF8042" fill="#FF8042" />
                        <Area type="monotone" dataKey="carbs" stackId="1" stroke="#FFBB28" fill="#FFBB28" />
                        <Legend />
                      </AreaChart>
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
                        <XAxis dataKey="macro" />
                        <YAxis />
                        <Tooltip formatter={(value) => [`${value}g`, '']} />
                        <Legend />
                        <Bar dataKey="keto" fill="#0088FE" name="Keto" />
                        <Bar dataKey="standard" fill="#FF8042" name="Standard" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Quick Actions - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Quick Actions</h3>
                <div className="space-y-2">
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => copyToClipboard(
                        `Sample Keto Meal Plan:\n\nBreakfast:\n- 3 eggs (18g protein, 15g fat)\n- 1/2 avocado (10g fat)\n- 1 cup spinach (2g net carbs)\n\nLunch:\n- 6oz chicken breast (36g protein, 6g fat)\n- 2 cups mixed greens (4g net carbs)\n- 2 tbsp olive oil (28g fat)\n\nDinner:\n- 6oz salmon (34g protein, 18g fat)\n- 1 cup broccoli (4g net carbs)\n- 1 tbsp butter (11g fat)\n\nSnacks:\n- 1oz almonds (6g protein, 14g fat, 3g net carbs)\n- 1/2 cup full-fat yogurt (8g protein, 8g fat, 4g net carbs)`,
                        'meal_plan'
                      )}
                      className="btn btn-outline btn-sm"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      Copy Meal Plan
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Keto Guidelines */}
      {isCalculated && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Keto Guidelines</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Macro Targets</h4>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Protein: {ketoMacros.protein}g ({(ketoMacros.protein * 4 / ketoMacros.calories * 100).toFixed(0)}% of calories)</li>
                  <li>• Fat: {ketoMacros.fat}g ({(ketoMacros.fat * 9 / ketoMacros.calories * 100).toFixed(0)}% of calories)</li>
                  <li>• Net Carbs: {ketoMacros.netCarbs}g ({(ketoMacros.netCarbs * 4 / ketoMacros.calories * 100).toFixed(0)}% of calories)</li>
                  <li>• Fiber: {ketoMacros.fiber}g (aim for 25-30g daily)</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Tips for Success</h4>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Track your macros daily</li>
                  <li>• Stay hydrated (2-3L water)</li>
                  <li>• Get adequate electrolytes</li>
                  <li>• Be patient with adaptation</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
