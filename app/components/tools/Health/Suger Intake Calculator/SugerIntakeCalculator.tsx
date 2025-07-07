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

interface SugarIntakeData {
  age: number;
  gender: 'male' | 'female';
  weight: number;
  height: number;
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
  healthCondition: 'healthy' | 'diabetic' | 'prediabetic' | 'obese';
  dailySugarIntake: number;
  recommendedSugarIntake: number;
  maxSugarIntake: number;
  sugarPercentage: number;
  caloriesFromSugar: number;
  totalDailyCalories: number;
}

interface SugarSource {
  name: string;
  sugarContent: number;
  servingSize: string;
  calories: number;
}

interface WeeklyData {
  day: string;
  current: number;
  recommended: number;
  max: number;
}

export default function SugerIntakeCalculator() {
  const [sugarData, setSugarData] = useState<SugarIntakeData>({
    age: 30,
    gender: 'male',
    weight: 70,
    height: 170,
    activityLevel: 'moderate',
    healthCondition: 'healthy',
    dailySugarIntake: 50,
    recommendedSugarIntake: 0,
    maxSugarIntake: 0,
    sugarPercentage: 0,
    caloriesFromSugar: 0,
    totalDailyCalories: 0
  });

  const [commonSources, setCommonSources] = useState<SugarSource[]>([
    { name: 'Soft Drinks (330ml)', sugarContent: 35, servingSize: '330ml can', calories: 140 },
    { name: 'Chocolate Bar (100g)', sugarContent: 50, servingSize: '100g bar', calories: 545 },
    { name: 'Fruit Juice (250ml)', sugarContent: 25, servingSize: '250ml glass', calories: 120 },
    { name: 'Ice Cream (100g)', sugarContent: 20, servingSize: '100g scoop', calories: 207 },
    { name: 'Cereal (30g)', sugarContent: 12, servingSize: '30g bowl', calories: 120 },
    { name: 'Yogurt (150g)', sugarContent: 15, servingSize: '150g cup', calories: 90 },
    { name: 'Bread (2 slices)', sugarContent: 3, servingSize: '2 slices', calories: 160 },
    { name: 'Banana (1 medium)', sugarContent: 14, servingSize: '1 medium', calories: 105 }
  ]);

  const [customSource, setCustomSource] = useState<SugarSource>({
    name: '',
    sugarContent: 0,
    servingSize: '',
    calories: 0
  });

  const [copied, setCopied] = useState<null | 'summary' | 'sources'>(null);
  const [activeChart, setActiveChart] = useState<'breakdown' | 'weekly' | 'sources' | 'comparison'>('breakdown');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState('INR');

  // Calculate recommended sugar intake based on WHO guidelines
  const calculateRecommendedSugar = (totalCalories: number, healthCondition: string): number => {
    let percentage = 0.05; // 5% for healthy individuals (WHO recommendation)
    
    switch (healthCondition) {
      case 'diabetic':
        percentage = 0.03; // 3% for diabetics
        break;
      case 'prediabetic':
        percentage = 0.04; // 4% for prediabetics
        break;
      case 'obese':
        percentage = 0.03; // 3% for obese individuals
        break;
      default:
        percentage = 0.05; // 5% for healthy individuals
    }
    
    return Math.round((totalCalories * percentage) / 4); // 4 calories per gram of sugar
  };

  // Calculate total daily calories using Harris-Benedict equation
  const calculateTotalCalories = (weight: number, height: number, age: number, gender: string, activityLevel: string): number => {
    let bmr = 0;
    
    if (gender === 'male') {
      bmr = 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age);
    } else {
      bmr = 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age);
    }
    
    const activityMultipliers = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      very_active: 1.9
    };
    
    return Math.round(bmr * activityMultipliers[activityLevel as keyof typeof activityMultipliers]);
  };

  // Calculate sugar intake analysis
  const calculateSugarIntake = () => {
    const totalCalories = calculateTotalCalories(
      sugarData.weight, 
      sugarData.height, 
      sugarData.age, 
      sugarData.gender, 
      sugarData.activityLevel
    );
    
    const recommendedSugar = calculateRecommendedSugar(totalCalories, sugarData.healthCondition);
    const maxSugar = Math.round((totalCalories * 0.1) / 4); // 10% max (WHO upper limit)
    const caloriesFromSugar = sugarData.dailySugarIntake * 4;
    const sugarPercentage = (caloriesFromSugar / totalCalories) * 100;
    
    setSugarData(prev => ({
      ...prev,
      recommendedSugarIntake: recommendedSugar,
      maxSugarIntake: maxSugar,
      sugarPercentage: Math.round(sugarPercentage * 100) / 100,
      caloriesFromSugar,
      totalDailyCalories: totalCalories
    }));
    
    setIsCalculated(true);
  };

  // Add custom sugar source
  const addCustomSource = () => {
    if (customSource.name && customSource.sugarContent > 0) {
      setCommonSources(prev => [...prev, { ...customSource }]);
      setCustomSource({ name: '', sugarContent: 0, servingSize: '', calories: 0 });
    }
  };

  // Remove sugar source
  const removeSource = (index: number) => {
    setCommonSources(prev => prev.filter((_, i) => i !== index));
  };

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'sources') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Clear all
  const clearAll = () => {
    setSugarData({
      age: 30,
      gender: 'male',
      weight: 70,
      height: 170,
      activityLevel: 'moderate',
      healthCondition: 'healthy',
      dailySugarIntake: 50,
      recommendedSugarIntake: 0,
      maxSugarIntake: 0,
      sugarPercentage: 0,
      caloriesFromSugar: 0,
      totalDailyCalories: 0
    });
    setIsCalculated(false);
  };

  // Prepare data for charts
  const breakdownData = [
    { name: 'Current Intake', value: sugarData.dailySugarIntake, color: '#FF6B6B' },
    { name: 'Recommended', value: sugarData.recommendedSugarIntake, color: '#4ECDC4' },
    { name: 'Remaining Allowance', value: Math.max(0, sugarData.recommendedSugarIntake - sugarData.dailySugarIntake), color: '#45B7D1' }
  ];

  const weeklyData: WeeklyData[] = [
    { day: 'Mon', current: sugarData.dailySugarIntake, recommended: sugarData.recommendedSugarIntake, max: sugarData.maxSugarIntake },
    { day: 'Tue', current: sugarData.dailySugarIntake * 0.9, recommended: sugarData.recommendedSugarIntake, max: sugarData.maxSugarIntake },
    { day: 'Wed', current: sugarData.dailySugarIntake * 1.1, recommended: sugarData.recommendedSugarIntake, max: sugarData.maxSugarIntake },
    { day: 'Thu', current: sugarData.dailySugarIntake * 0.8, recommended: sugarData.recommendedSugarIntake, max: sugarData.maxSugarIntake },
    { day: 'Fri', current: sugarData.dailySugarIntake * 1.2, recommended: sugarData.recommendedSugarIntake, max: sugarData.maxSugarIntake },
    { day: 'Sat', current: sugarData.dailySugarIntake * 1.3, recommended: sugarData.recommendedSugarIntake, max: sugarData.maxSugarIntake },
    { day: 'Sun', current: sugarData.dailySugarIntake * 0.7, recommended: sugarData.recommendedSugarIntake, max: sugarData.maxSugarIntake }
  ];

  const sourcesData = commonSources.map(source => ({
    name: source.name,
    sugar: source.sugarContent,
    calories: source.calories
  }));

  const comparisonData = [
    { category: 'Your Intake', value: sugarData.dailySugarIntake, color: '#FF6B6B' },
    { category: 'WHO Recommended', value: sugarData.recommendedSugarIntake, color: '#4ECDC4' },
    { category: 'WHO Max Limit', value: sugarData.maxSugarIntake, color: '#FFA726' }
  ];

  const COLORS = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F'];

  // Custom tooltips
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.value}g sugar
            </p>
          ))}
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
          <p className="text-sm text-red-500">Current: {payload[0]?.value}g</p>
          <p className="text-sm text-green-500">Recommended: {payload[1]?.value}g</p>
          <p className="text-sm text-orange-500">Max: {payload[2]?.value}g</p>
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
            {/* Personal Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Age</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="number"
                  value={sugarData.age}
                  onChange={(e) => setSugarData({ ...sugarData, age: Number(e.target.value) })}
                  placeholder="Enter age"
                  className="input input-bordered w-full"
                  min="1"
                  max="120"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Gender</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <select
                  value={sugarData.gender}
                  onChange={(e) => setSugarData({ ...sugarData, gender: e.target.value as 'male' | 'female' })}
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
                  value={sugarData.weight}
                  onChange={(e) => setSugarData({ ...sugarData, weight: Number(e.target.value) })}
                  placeholder="Enter weight"
                  className="input input-bordered w-full"
                  min="20"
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
                  value={sugarData.height}
                  onChange={(e) => setSugarData({ ...sugarData, height: Number(e.target.value) })}
                  placeholder="Enter height"
                  className="input input-bordered w-full"
                  min="100"
                  max="250"
                  step="0.1"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Activity Level</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <select
                  value={sugarData.activityLevel}
                  onChange={(e) => setSugarData({ ...sugarData, activityLevel: e.target.value as any })}
                  className="select select-bordered w-full"
                >
                  <option value="sedentary">Sedentary (Little/No Exercise)</option>
                  <option value="light">Light (1-3 days/week)</option>
                  <option value="moderate">Moderate (3-5 days/week)</option>
                  <option value="active">Active (6-7 days/week)</option>
                  <option value="very_active">Very Active (Daily Exercise)</option>
                </select>
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Health Condition</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <select
                  value={sugarData.healthCondition}
                  onChange={(e) => setSugarData({ ...sugarData, healthCondition: e.target.value as any })}
                  className="select select-bordered w-full"
                >
                  <option value="healthy">Healthy</option>
                  <option value="prediabetic">Prediabetic</option>
                  <option value="diabetic">Diabetic</option>
                  <option value="obese">Obese</option>
                </select>
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Daily Sugar Intake (grams)</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={sugarData.dailySugarIntake}
                onChange={(e) => setSugarData({ ...sugarData, dailySugarIntake: Number(e.target.value) })}
                placeholder="Enter daily sugar intake"
                className="input input-bordered w-full"
                min="0"
                max="500"
                step="0.1"
              />
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Enter your current daily sugar consumption in grams
                </span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Age: ${sugarData.age} | Gender: ${sugarData.gender} | Weight: ${sugarData.weight}kg | Height: ${sugarData.height}cm\nDaily Sugar Intake: ${sugarData.dailySugarIntake}g | Recommended: ${sugarData.recommendedSugarIntake}g | Max: ${sugarData.maxSugarIntake}g`,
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

            {/* Advanced Options */}
            <div className="form-control">
              <button
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="btn btn-ghost btn-sm justify-start"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
                Sugar Sources
              </button>
            </div>

            {showAdvanced && (
              <div className="space-y-4 p-4 bg-base-200/50 rounded-lg">
                {/* Add Custom Sugar Source */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Add Custom Sugar Source</span>
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={customSource.name}
                      onChange={(e) => setCustomSource({ ...customSource, name: e.target.value })}
                      placeholder="Food/Drink name"
                      className="input input-bordered"
                    />
                    <input
                      type="number"
                      value={customSource.sugarContent}
                      onChange={(e) => setCustomSource({ ...customSource, sugarContent: Number(e.target.value) })}
                      placeholder="Sugar (g)"
                      className="input input-bordered"
                      min="0"
                      step="0.1"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
                    <input
                      type="text"
                      value={customSource.servingSize}
                      onChange={(e) => setCustomSource({ ...customSource, servingSize: e.target.value })}
                      placeholder="Serving size"
                      className="input input-bordered"
                    />
                    <input
                      type="number"
                      value={customSource.calories}
                      onChange={(e) => setCustomSource({ ...customSource, calories: Number(e.target.value) })}
                      placeholder="Calories"
                      className="input input-bordered"
                      min="0"
                    />
                  </div>
                  <button
                    onClick={addCustomSource}
                    className="btn btn-primary btn-sm mt-2"
                    disabled={!customSource.name || customSource.sugarContent <= 0}
                  >
                    Add Source
                  </button>
                </div>

                {/* Common Sugar Sources */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Common Sugar Sources</span>
                  </label>
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {commonSources.map((source, index) => (
                      <div key={index} className="flex justify-between items-center p-2 bg-base-100 rounded">
                        <div className="flex-1">
                          <div className="font-medium text-sm">{source.name}</div>
                          <div className="text-xs text-base-content/60">
                            {source.sugarContent}g sugar • {source.servingSize} • {source.calories} cal
                          </div>
                        </div>
                        <button
                          onClick={() => removeSource(index)}
                          className="btn btn-ghost btn-xs text-error"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                    ))}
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
                onClick={calculateSugarIntake}
                className="btn btn-primary w-full btn-lg"
                disabled={sugarData.age <= 0 || sugarData.weight <= 0 || sugarData.height <= 0 || sugarData.dailySugarIntake < 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Sugar Intake
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter your details and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Sugar Intake Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Sugar Intake Analysis</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Your Daily Intake:</span>
                    <span className={`font-bold text-lg ${sugarData.dailySugarIntake > sugarData.recommendedSugarIntake ? 'text-error' : 'text-success'}`}>
                      {sugarData.dailySugarIntake}g
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Recommended Intake:</span>
                    <span className="font-semibold text-success">{sugarData.recommendedSugarIntake}g</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Maximum Limit:</span>
                    <span className="font-semibold text-warning">{sugarData.maxSugarIntake}g</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Calories from Sugar:</span>
                    <span className="font-semibold">{sugarData.caloriesFromSugar} cal</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">% of Daily Calories:</span>
                    <span className={`font-semibold ${sugarData.sugarPercentage > 10 ? 'text-error' : sugarData.sugarPercentage > 5 ? 'text-warning' : 'text-success'}`}>
                      {sugarData.sugarPercentage}%
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Daily Calories:</span>
                    <span className="font-semibold">{sugarData.totalDailyCalories} cal</span>
                  </div>
                  
                  {/* Status Indicator */}
                  <div className="divider"></div>
                  <div className="text-center">
                    {sugarData.dailySugarIntake <= sugarData.recommendedSugarIntake ? (
                      <div className="badge badge-success gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        Excellent! Within recommended limits
                      </div>
                    ) : sugarData.dailySugarIntake <= sugarData.maxSugarIntake ? (
                      <div className="badge badge-warning gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                        </svg>
                        Above recommended, within max limit
                      </div>
                    ) : (
                      <div className="badge badge-error gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Exceeds maximum recommended limit
                      </div>
                    )}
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
                      onClick={() => setActiveChart('weekly')}
                      className={`btn btn-xs ${activeChart === 'weekly' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Weekly
                    </button>
                    <button
                      onClick={() => setActiveChart('sources')}
                      className={`btn btn-xs ${activeChart === 'sources' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Sources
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
                          data={breakdownData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, value }) => `${name}: ${value}g`}
                        >
                          {breakdownData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value) => [`${value}g sugar`, '']} />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'weekly' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={weeklyData}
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
                        <Legend />
                        <Bar dataKey="current" fill="#FF6B6B" name="Current" />
                        <Bar dataKey="recommended" fill="#4ECDC4" name="Recommended" />
                        <Bar dataKey="max" fill="#FFA726" name="Max Limit" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'sources' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={sourcesData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                        <YAxis />
                        <Tooltip content={<CustomTooltip />} />
                        <Legend />
                        <Bar dataKey="sugar" fill="#8884d8" name="Sugar (g)" />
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
                        <XAxis dataKey="category" />
                        <YAxis />
                        <Tooltip formatter={(value) => [`${value}g sugar`, '']} />
                        <Legend />
                        <Bar dataKey="value" fill="#8884d8" />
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
                        commonSources.map(source => 
                          `${source.name}: ${source.sugarContent}g sugar (${source.servingSize})`
                        ).join('\n'),
                        'sources'
                      )}
                      className="btn btn-outline btn-sm"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      Copy Sources
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Recommendations Section */}
      {isCalculated && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Recommendations</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <h4 className="font-semibold text-success">Healthy Choices</h4>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Choose whole fruits over fruit juices</li>
                  <li>• Opt for unsweetened beverages</li>
                  <li>• Read nutrition labels carefully</li>
                  <li>• Use natural sweeteners like honey sparingly</li>
                  <li>• Prepare meals at home to control sugar</li>
                </ul>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-warning">Foods to Limit</h4>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Sugary drinks and sodas</li>
                  <li>• Processed snacks and candies</li>
                  <li>• Sweetened cereals</li>
                  <li>• Desserts and pastries</li>
                  <li>• Condiments with added sugar</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
