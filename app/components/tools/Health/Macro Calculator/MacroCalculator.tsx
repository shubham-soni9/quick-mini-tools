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

interface MacroDetails {
  age: number;
  gender: 'male' | 'female';
  weight: number;
  height: number;
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very-active';
  goal: 'lose' | 'maintain' | 'gain';
  bodyFatPercentage?: number;
  proteinRatio: number;
  carbRatio: number;
  fatRatio: number;
  totalCalories: number;
  proteinGrams: number;
  carbGrams: number;
  fatGrams: number;
  proteinCalories: number;
  carbCalories: number;
  fatCalories: number;
}

interface MacroBreakdown {
  name: string;
  grams: number;
  calories: number;
  percentage: number;
}

export default function MacroCalculator() {
  const [macroDetails, setMacroDetails] = useState<MacroDetails>({
    age: 30,
    gender: 'male',
    weight: 70,
    height: 170,
    activityLevel: 'moderate',
    goal: 'maintain',
    bodyFatPercentage: 20,
    proteinRatio: 30,
    carbRatio: 40,
    fatRatio: 30,
    totalCalories: 0,
    proteinGrams: 0,
    carbGrams: 0,
    fatGrams: 0,
    proteinCalories: 0,
    carbCalories: 0,
    fatCalories: 0
  });

  const [copied, setCopied] = useState<null | 'summary' | 'breakdown'>(null);
  const [activeChart, setActiveChart] = useState<'pie' | 'bar' | 'radar' | 'area'>('pie');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState('INR');

  // Calculate BMR using Mifflin-St Jeor Equation
  const calculateBMR = (weight: number, height: number, age: number, gender: 'male' | 'female'): number => {
    if (gender === 'male') {
      return 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
      return 10 * weight + 6.25 * height - 5 * age - 161;
    }
  };

  // Activity multipliers
  const activityMultipliers: Record<string, number> = {
    sedentary: 1.2,      // Little or no exercise
    light: 1.375,        // Light exercise 1-3 days/week
    moderate: 1.55,      // Moderate exercise 3-5 days/week
    active: 1.725,       // Hard exercise 6-7 days/week
    'very-active': 1.9   // Very hard exercise, physical job
  };

  // Goal adjustments
  const goalAdjustments: Record<string, number> = {
    lose: 0.85,          // 15% calorie deficit for weight loss
    maintain: 1.0,       // No adjustment for maintenance
    gain: 1.15           // 15% calorie surplus for weight gain
  };

  // Calculate total daily calories
  const calculateTotalCalories = (): number => {
    const bmr = calculateBMR(macroDetails.weight, macroDetails.height, macroDetails.age, macroDetails.gender);
    const tdee = bmr * activityMultipliers[macroDetails.activityLevel];
    const adjustedCalories = tdee * goalAdjustments[macroDetails.goal];
    return Math.round(adjustedCalories);
  };

  // Calculate macronutrients
  const calculateMacros = () => {
    const totalCalories = calculateTotalCalories();
    const proteinCalories = (totalCalories * macroDetails.proteinRatio) / 100;
    const carbCalories = (totalCalories * macroDetails.carbRatio) / 100;
    const fatCalories = (totalCalories * macroDetails.fatRatio) / 100;

    const proteinGrams = Math.round(proteinCalories / 4);
    const carbGrams = Math.round(carbCalories / 4);
    const fatGrams = Math.round(fatCalories / 9);

    setMacroDetails(prev => ({
      ...prev,
      totalCalories,
      proteinGrams,
      carbGrams,
      fatGrams,
      proteinCalories: Math.round(proteinCalories),
      carbCalories: Math.round(carbCalories),
      fatCalories: Math.round(fatCalories)
    }));

    setIsCalculated(true);
  };

  // Auto-calculate when inputs change
  useEffect(() => {
    if (macroDetails.age > 0 && macroDetails.weight > 0 && macroDetails.height > 0) {
      calculateMacros();
    }
  }, [macroDetails.age, macroDetails.gender, macroDetails.weight, macroDetails.height, macroDetails.activityLevel, macroDetails.goal, macroDetails.proteinRatio, macroDetails.carbRatio, macroDetails.fatRatio]);

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'breakdown') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Clear all
  const clearAll = () => {
    setMacroDetails({
      age: 30,
      gender: 'male',
      weight: 70,
      height: 170,
      activityLevel: 'moderate',
      goal: 'maintain',
      bodyFatPercentage: 20,
      proteinRatio: 30,
      carbRatio: 40,
      fatRatio: 30,
      totalCalories: 0,
      proteinGrams: 0,
      carbGrams: 0,
      fatGrams: 0,
      proteinCalories: 0,
      carbCalories: 0,
      fatCalories: 0
    });
    setIsCalculated(false);
  };

  // Prepare data for charts
  const pieData = [
    { name: 'Protein', value: macroDetails.proteinCalories, grams: macroDetails.proteinGrams, color: '#0088FE' },
    { name: 'Carbs', value: macroDetails.carbCalories, grams: macroDetails.carbGrams, color: '#00C49F' },
    { name: 'Fat', value: macroDetails.fatCalories, grams: macroDetails.fatGrams, color: '#FFBB28' }
  ];

  const barData = [
    { name: 'Protein', grams: macroDetails.proteinGrams, calories: macroDetails.proteinCalories },
    { name: 'Carbs', grams: macroDetails.carbGrams, calories: macroDetails.carbCalories },
    { name: 'Fat', grams: macroDetails.fatGrams, calories: macroDetails.fatCalories }
  ];

  const radarData = [
    { macro: 'Protein', percentage: macroDetails.proteinRatio, fullMark: 50 },
    { macro: 'Carbs', percentage: macroDetails.carbRatio, fullMark: 50 },
    { macro: 'Fat', percentage: macroDetails.fatRatio, fullMark: 50 }
  ];

  const areaData = [
    { meal: 'Breakfast', protein: macroDetails.proteinGrams * 0.25, carbs: macroDetails.carbGrams * 0.25, fat: macroDetails.fatGrams * 0.25 },
    { meal: 'Lunch', protein: macroDetails.proteinGrams * 0.3, carbs: macroDetails.carbGrams * 0.3, fat: macroDetails.fatGrams * 0.3 },
    { meal: 'Dinner', protein: macroDetails.proteinGrams * 0.3, carbs: macroDetails.carbGrams * 0.3, fat: macroDetails.fatGrams * 0.3 },
    { meal: 'Snacks', protein: macroDetails.proteinGrams * 0.15, carbs: macroDetails.carbGrams * 0.15, fat: macroDetails.fatGrams * 0.15 }
  ];

  // Custom tooltip for pie chart
  const PieTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{data.name}</p>
          <p className="text-sm">Calories: {data.value}</p>
          <p className="text-sm">Grams: {data.grams}g</p>
        </div>
      );
    }
    return null;
  };

  // Custom tooltip for bar chart
  const BarTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">Grams: {payload[0].value}g</p>
          <p className="text-sm">Calories: {payload[1].value}</p>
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
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Age</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="number"
                  value={macroDetails.age}
                  onChange={(e) => setMacroDetails({ ...macroDetails, age: Number(e.target.value) })}
                  placeholder="Enter age"
                  className="input input-bordered w-full"
                  min="15"
                  max="100"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Gender</span>
                </label>
                <select
                  value={macroDetails.gender}
                  onChange={(e) => setMacroDetails({ ...macroDetails, gender: e.target.value as 'male' | 'female' })}
                  className="select select-bordered w-full"
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Weight (kg)</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="number"
                  value={macroDetails.weight}
                  onChange={(e) => setMacroDetails({ ...macroDetails, weight: Number(e.target.value) })}
                  placeholder="Enter weight"
                  className="input input-bordered w-full"
                  min="30"
                  max="300"
                  step="0.1"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Height (cm)</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="number"
                  value={macroDetails.height}
                  onChange={(e) => setMacroDetails({ ...macroDetails, height: Number(e.target.value) })}
                  placeholder="Enter height"
                  className="input input-bordered w-full"
                  min="100"
                  max="250"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Activity Level</span>
                </label>
                <select
                  value={macroDetails.activityLevel}
                  onChange={(e) => setMacroDetails({ ...macroDetails, activityLevel: e.target.value as any })}
                  className="select select-bordered w-full"
                >
                  <option value="sedentary">Sedentary (Little/no exercise)</option>
                  <option value="light">Light (1-3 days/week)</option>
                  <option value="moderate">Moderate (3-5 days/week)</option>
                  <option value="active">Active (6-7 days/week)</option>
                  <option value="very-active">Very Active (Physical job)</option>
                </select>
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Goal</span>
                </label>
                <select
                  value={macroDetails.goal}
                  onChange={(e) => setMacroDetails({ ...macroDetails, goal: e.target.value as any })}
                  className="select select-bordered w-full"
                >
                  <option value="lose">Lose Weight</option>
                  <option value="maintain">Maintain Weight</option>
                  <option value="gain">Gain Weight</option>
                </select>
              </div>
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
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Body Fat Percentage (%)</span>
                  </label>
                  <input
                    type="number"
                    value={macroDetails.bodyFatPercentage}
                    onChange={(e) => setMacroDetails({ ...macroDetails, bodyFatPercentage: Number(e.target.value) })}
                    placeholder="Enter body fat %"
                    className="input input-bordered w-full"
                    min="5"
                    max="50"
                    step="0.1"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Protein (%)</span>
                    </label>
                    <input
                      type="number"
                      value={macroDetails.proteinRatio}
                      onChange={(e) => {
                        const protein = Number(e.target.value);
                        const remaining = 100 - protein;
                        const carbRatio = Math.round(remaining * 0.6);
                        const fatRatio = remaining - carbRatio;
                        setMacroDetails({
                          ...macroDetails,
                          proteinRatio: protein,
                          carbRatio: carbRatio,
                          fatRatio: fatRatio
                        });
                      }}
                      className="input input-bordered w-full"
                      min="10"
                      max="50"
                      step="1"
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Carbs (%)</span>
                    </label>
                    <input
                      type="number"
                      value={macroDetails.carbRatio}
                      onChange={(e) => {
                        const carbs = Number(e.target.value);
                        const remaining = 100 - carbs;
                        const proteinRatio = Math.round(remaining * 0.4);
                        const fatRatio = remaining - proteinRatio;
                        setMacroDetails({
                          ...macroDetails,
                          carbRatio: carbs,
                          proteinRatio: proteinRatio,
                          fatRatio: fatRatio
                        });
                      }}
                      className="input input-bordered w-full"
                      min="20"
                      max="70"
                      step="1"
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Fat (%)</span>
                    </label>
                    <input
                      type="number"
                      value={macroDetails.fatRatio}
                      onChange={(e) => {
                        const fat = Number(e.target.value);
                        const remaining = 100 - fat;
                        const proteinRatio = Math.round(remaining * 0.4);
                        const carbRatio = remaining - proteinRatio;
                        setMacroDetails({
                          ...macroDetails,
                          fatRatio: fat,
                          proteinRatio: proteinRatio,
                          carbRatio: carbRatio
                        });
                      }}
                      className="input input-bordered w-full"
                      min="15"
                      max="50"
                      step="1"
                    />
                  </div>
                </div>

                <div className="alert alert-info">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  <span>Percentages automatically adjust to total 100%. Protein: 4 cal/g, Carbs: 4 cal/g, Fat: 9 cal/g</span>
                </div>
              </div>
            )}

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Daily Calories: ${macroDetails.totalCalories}\nProtein: ${macroDetails.proteinGrams}g (${macroDetails.proteinCalories} cal)\nCarbs: ${macroDetails.carbGrams}g (${macroDetails.carbCalories} cal)\nFat: ${macroDetails.fatGrams}g (${macroDetails.fatCalories} cal)`,
                  'summary'
                )}
                disabled={!isCalculated}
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
          {/* Macro Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Macro Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Daily Calories:</span>
                    <span className="font-bold text-lg text-primary">{macroDetails.totalCalories.toLocaleString()}</span>
                  </div>
                  <div className="divider"></div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Protein:</span>
                      <span className="font-semibold">{macroDetails.proteinGrams}g ({macroDetails.proteinCalories} cal)</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Carbohydrates:</span>
                      <span className="font-semibold">{macroDetails.carbGrams}g ({macroDetails.carbCalories} cal)</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Fat:</span>
                      <span className="font-semibold">{macroDetails.fatGrams}g ({macroDetails.fatCalories} cal)</span>
                    </div>
                  </div>
                  <div className="divider"></div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Protein Ratio:</span>
                      <span className="font-semibold text-info">{macroDetails.proteinRatio}%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Carb Ratio:</span>
                      <span className="font-semibold text-success">{macroDetails.carbRatio}%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Fat Ratio:</span>
                      <span className="font-semibold text-warning">{macroDetails.fatRatio}%</span>
                    </div>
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
                      onClick={() => setActiveChart('pie')}
                      className={`btn btn-xs ${activeChart === 'pie' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Pie
                    </button>
                    <button
                      onClick={() => setActiveChart('bar')}
                      className={`btn btn-xs ${activeChart === 'bar' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Bar
                    </button>
                    <button
                      onClick={() => setActiveChart('radar')}
                      className={`btn btn-xs ${activeChart === 'radar' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Radar
                    </button>
                    <button
                      onClick={() => setActiveChart('area')}
                      className={`btn btn-xs ${activeChart === 'area' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Meals
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {activeChart === 'pie' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={pieData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, percentage }) => `${name}: ${percentage}%`}
                        >
                          {pieData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip content={<PieTooltip />} />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'bar' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={barData}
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
                        <Tooltip content={<BarTooltip />} />
                        <Legend />
                        <Bar dataKey="grams" fill="#0088FE" name="Grams" />
                        <Bar dataKey="calories" fill="#00C49F" name="Calories" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'radar' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart data={radarData}>
                        <PolarGrid />
                        <PolarAngleAxis dataKey="macro" />
                        <PolarRadiusAxis angle={90} domain={[0, 50]} />
                        <Radar name="Macro Ratio" dataKey="percentage" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                        <Legend />
                      </RadarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'area' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={areaData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="meal" />
                        <YAxis />
                        <Tooltip />
                        <Area type="monotone" dataKey="protein" stackId="1" stroke="#0088FE" fill="#0088FE" name="Protein" />
                        <Area type="monotone" dataKey="carbs" stackId="1" stroke="#00C49F" fill="#00C49F" name="Carbs" />
                        <Area type="monotone" dataKey="fat" stackId="1" stroke="#FFBB28" fill="#FFBB28" name="Fat" />
                        <Legend />
                      </AreaChart>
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
                  <button
                    onClick={() => copyToClipboard(
                      `Macro Breakdown:\nProtein: ${macroDetails.proteinGrams}g (${macroDetails.proteinRatio}%)\nCarbs: ${macroDetails.carbGrams}g (${macroDetails.carbRatio}%)\nFat: ${macroDetails.fatGrams}g (${macroDetails.fatRatio}%)\n\nDaily Target: ${macroDetails.totalCalories} calories`,
                      'breakdown'
                    )}
                    className="btn btn-outline btn-sm w-full"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    Copy Macro Breakdown
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Macro Guidelines */}
      {isCalculated && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Macro Guidelines</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-info/10 p-4 rounded-lg">
                <h4 className="font-semibold text-info mb-2">Protein Guidelines</h4>
                <ul className="text-sm space-y-1">
                  <li>• General: 0.8-1.2g per kg body weight</li>
                  <li>• Athletes: 1.2-2.0g per kg body weight</li>
                  <li>• Weight loss: 1.6-2.2g per kg body weight</li>
                  <li>• Builds and repairs muscle tissue</li>
                </ul>
              </div>
              <div className="bg-success/10 p-4 rounded-lg">
                <h4 className="font-semibold text-success mb-2">Carb Guidelines</h4>
                <ul className="text-sm space-y-1">
                  <li>• General: 45-65% of total calories</li>
                  <li>• Low-carb: 20-50g per day</li>
                  <li>• Moderate: 100-150g per day</li>
                  <li>• Primary energy source</li>
                </ul>
              </div>
              <div className="bg-warning/10 p-4 rounded-lg">
                <h4 className="font-semibold text-warning mb-2">Fat Guidelines</h4>
                <ul className="text-sm space-y-1">
                  <li>• General: 20-35% of total calories</li>
                  <li>• Low-fat: 10-20% of total calories</li>
                  <li>• Keto: 70-80% of total calories</li>
                  <li>• Essential for hormone production</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
