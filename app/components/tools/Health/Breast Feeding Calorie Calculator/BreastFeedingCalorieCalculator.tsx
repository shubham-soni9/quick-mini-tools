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

interface BreastfeedingDetails {
  age: number;
  weight: number;
  height: number;
  activityLevel: 'sedentary' | 'lightly_active' | 'moderately_active' | 'very_active' | 'extremely_active';
  breastfeedingMonths: number;
  exclusiveBreastfeeding: boolean;
  partialBreastfeeding: boolean;
  pumpingFrequency: number;
  babyAge: number;
  babyWeight: number;
  bmr: number;
  tdee: number;
  breastfeedingCalories: number;
  totalCaloriesNeeded: number;
  proteinNeeded: number;
  carbsNeeded: number;
  fatNeeded: number;
  waterNeeded: number;
}

interface WeeklyCalorieData {
  week: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export default function BreastFeedingCalorieCalculator() {
  const [breastfeedingDetails, setBreastfeedingDetails] = useState<BreastfeedingDetails>({
    age: 30,
    weight: 65,
    height: 165,
    activityLevel: 'moderately_active',
    breastfeedingMonths: 6,
    exclusiveBreastfeeding: true,
    partialBreastfeeding: false,
    pumpingFrequency: 8,
    babyAge: 6,
    babyWeight: 7.5,
    bmr: 0,
    tdee: 0,
    breastfeedingCalories: 0,
    totalCaloriesNeeded: 0,
    proteinNeeded: 0,
    carbsNeeded: 0,
    fatNeeded: 0,
    waterNeeded: 0
  });

  const [weeklyData, setWeeklyData] = useState<WeeklyCalorieData[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'weekly'>('summary');
  const [activeChart, setActiveChart] = useState<'breakdown' | 'weekly' | 'nutrients' | 'comparison'>('breakdown');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState('INR');

  // Calculate BMR using Mifflin-St Jeor Equation
  const calculateBMR = (weight: number, height: number, age: number): number => {
    // BMR = 10 × weight(kg) + 6.25 × height(cm) - 5 × age(years) + 5 (for women)
    const bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    return Math.round(bmr);
  };

  // Calculate TDEE based on activity level
  const calculateTDEE = (bmr: number, activityLevel: string): number => {
    const activityMultipliers = {
      sedentary: 1.2,
      lightly_active: 1.375,
      moderately_active: 1.55,
      very_active: 1.725,
      extremely_active: 1.9
    };
    return Math.round(bmr * activityMultipliers[activityLevel as keyof typeof activityMultipliers]);
  };

  // Calculate breastfeeding calorie needs
  const calculateBreastfeedingCalories = (
    exclusiveBreastfeeding: boolean,
    partialBreastfeeding: boolean,
    pumpingFrequency: number,
    babyAge: number,
    babyWeight: number
  ): number => {
    let baseCalories = 0;
    
    if (exclusiveBreastfeeding) {
      // Exclusive breastfeeding: 330-400 calories per day for first 6 months
      baseCalories = babyAge <= 6 ? 350 : 300;
    } else if (partialBreastfeeding) {
      // Partial breastfeeding: 200-300 calories per day
      baseCalories = 250;
    }
    
    // Adjust for pumping frequency (more pumping = more calories needed)
    const pumpingAdjustment = (pumpingFrequency - 8) * 25; // 25 calories per additional pumping session
    
    // Adjust for baby weight (heavier baby = more milk needed)
    const weightAdjustment = (babyWeight - 7) * 50; // 50 calories per kg above 7kg
    
    return Math.max(0, baseCalories + pumpingAdjustment + weightAdjustment);
  };

  // Calculate macronutrient needs
  const calculateMacronutrients = (totalCalories: number) => {
    // Protein: 1.1-1.3g per kg body weight for breastfeeding women
    const proteinGrams = Math.round(breastfeedingDetails.weight * 1.2);
    const proteinCalories = proteinGrams * 4;
    
    // Fat: 20-35% of total calories
    const fatCalories = Math.round(totalCalories * 0.25); // 25%
    const fatGrams = Math.round(fatCalories / 9);
    
    // Carbs: remaining calories
    const carbsCalories = totalCalories - proteinCalories - fatCalories;
    const carbsGrams = Math.round(carbsCalories / 4);
    
    return {
      protein: proteinGrams,
      carbs: carbsGrams,
      fat: fatGrams,
      proteinCalories,
      carbsCalories,
      fatCalories
    };
  };

  // Calculate water needs
  const calculateWaterNeeds = (weight: number, breastfeedingCalories: number): number => {
    // Base water: 30ml per kg body weight
    const baseWater = weight * 30;
    
    // Additional water for breastfeeding: 700-1000ml per day
    const breastfeedingWater = 850;
    
    // Additional water for activity level
    const activityWater = breastfeedingDetails.activityLevel === 'very_active' || breastfeedingDetails.activityLevel === 'extremely_active' ? 500 : 0;
    
    return Math.round(baseWater + breastfeedingWater + activityWater);
  };

  // Generate weekly data
  const generateWeeklyData = (totalCalories: number, protein: number, carbs: number, fat: number): WeeklyCalorieData[] => {
    const data = [];
    for (let week = 1; week <= 52; week++) {
      // Calorie needs decrease slightly over time as baby starts solids
      const weekAdjustment = week > 26 ? 0.95 : 1; // 5% reduction after 6 months
      data.push({
        week,
        calories: Math.round(totalCalories * weekAdjustment),
        protein: Math.round(protein * weekAdjustment),
        carbs: Math.round(carbs * weekAdjustment),
        fat: Math.round(fat * weekAdjustment)
      });
    }
    return data;
  };

  // Calculate all values
  const calculateBreastfeedingNeeds = () => {
    const bmr = calculateBMR(breastfeedingDetails.weight, breastfeedingDetails.height, breastfeedingDetails.age);
    const tdee = calculateTDEE(bmr, breastfeedingDetails.activityLevel);
    const breastfeedingCalories = calculateBreastfeedingCalories(
      breastfeedingDetails.exclusiveBreastfeeding,
      breastfeedingDetails.partialBreastfeeding,
      breastfeedingDetails.pumpingFrequency,
      breastfeedingDetails.babyAge,
      breastfeedingDetails.babyWeight
    );
    
    const totalCaloriesNeeded = tdee + breastfeedingCalories;
    const macros = calculateMacronutrients(totalCaloriesNeeded);
    const waterNeeded = calculateWaterNeeds(breastfeedingDetails.weight, breastfeedingCalories);
    
    const weeklyData = generateWeeklyData(totalCaloriesNeeded, macros.protein, macros.carbs, macros.fat);
    
    setBreastfeedingDetails(prev => ({
      ...prev,
      bmr,
      tdee,
      breastfeedingCalories,
      totalCaloriesNeeded,
      proteinNeeded: macros.protein,
      carbsNeeded: macros.carbs,
      fatNeeded: macros.fat,
      waterNeeded
    }));
    
    setWeeklyData(weeklyData);
    setIsCalculated(true);
  };

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'weekly') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Clear all
  const clearAll = () => {
    setBreastfeedingDetails({
      age: 30,
      weight: 65,
      height: 165,
      activityLevel: 'moderately_active',
      breastfeedingMonths: 6,
      exclusiveBreastfeeding: true,
      partialBreastfeeding: false,
      pumpingFrequency: 8,
      babyAge: 6,
      babyWeight: 7.5,
      bmr: 0,
      tdee: 0,
      breastfeedingCalories: 0,
      totalCaloriesNeeded: 0,
      proteinNeeded: 0,
      carbsNeeded: 0,
      fatNeeded: 0,
      waterNeeded: 0
    });
    setWeeklyData([]);
    setIsCalculated(false);
  };

  // Prepare data for charts
  const breakdownData = [
    { name: 'Base Calories (TDEE)', value: breastfeedingDetails.tdee },
    { name: 'Breastfeeding Calories', value: breastfeedingDetails.breastfeedingCalories }
  ];

  const nutrientData = [
    { name: 'Protein', value: breastfeedingDetails.proteinNeeded * 4, grams: breastfeedingDetails.proteinNeeded },
    { name: 'Carbs', value: breastfeedingDetails.carbsNeeded * 4, grams: breastfeedingDetails.carbsNeeded },
    { name: 'Fat', value: breastfeedingDetails.fatNeeded * 9, grams: breastfeedingDetails.fatNeeded }
  ];

  const COLORS = ['#0088FE', '#FF8042', '#FFBB28', '#00C49F'];

  // Custom tooltips
  const NutrientTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{data.name}</p>
          <p className="text-sm">
            Calories: <span className="font-medium">{data.value.toLocaleString()}</span>
          </p>
          <p className="text-sm">
            Grams: <span className="font-medium">{data.grams}g</span>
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
          <p className="font-semibold">Week {label}</p>
          <p className="text-sm">
            Calories: <span className="font-medium">{payload[0].value.toLocaleString()}</span>
          </p>
          <p className="text-sm">
            Protein: <span className="font-medium">{payload[1].value}g</span>
          </p>
          <p className="text-sm">
            Carbs: <span className="font-medium">{payload[2].value}g</span>
          </p>
          <p className="text-sm">
            Fat: <span className="font-medium">{payload[3].value}g</span>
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
            {/* Personal Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-base-content">Personal Information</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Age (years)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={breastfeedingDetails.age}
                    onChange={(e) => setBreastfeedingDetails({ ...breastfeedingDetails, age: Number(e.target.value) })}
                    placeholder="Enter age"
                    className="input input-bordered w-full"
                    min="18"
                    max="65"
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Weight (kg)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={breastfeedingDetails.weight}
                    onChange={(e) => setBreastfeedingDetails({ ...breastfeedingDetails, weight: Number(e.target.value) })}
                    placeholder="Enter weight"
                    className="input input-bordered w-full"
                    min="30"
                    max="200"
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
                    value={breastfeedingDetails.height}
                    onChange={(e) => setBreastfeedingDetails({ ...breastfeedingDetails, height: Number(e.target.value) })}
                    placeholder="Enter height"
                    className="input input-bordered w-full"
                    min="120"
                    max="220"
                  />
                </div>
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Activity Level</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <select
                  value={breastfeedingDetails.activityLevel}
                  onChange={(e) => setBreastfeedingDetails({ ...breastfeedingDetails, activityLevel: e.target.value as any })}
                  className="select select-bordered w-full"
                >
                  <option value="sedentary">Sedentary (little or no exercise)</option>
                  <option value="lightly_active">Lightly Active (light exercise 1-3 days/week)</option>
                  <option value="moderately_active">Moderately Active (moderate exercise 3-5 days/week)</option>
                  <option value="very_active">Very Active (hard exercise 6-7 days/week)</option>
                  <option value="extremely_active">Extremely Active (very hard exercise, physical job)</option>
                </select>
              </div>
            </div>

            {/* Breastfeeding Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-base-content">Breastfeeding Information</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Baby's Age (months)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={breastfeedingDetails.babyAge}
                    onChange={(e) => setBreastfeedingDetails({ ...breastfeedingDetails, babyAge: Number(e.target.value) })}
                    placeholder="Enter baby's age"
                    className="input input-bordered w-full"
                    min="0"
                    max="24"
                    step="0.5"
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Baby's Weight (kg)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={breastfeedingDetails.babyWeight}
                    onChange={(e) => setBreastfeedingDetails({ ...breastfeedingDetails, babyWeight: Number(e.target.value) })}
                    placeholder="Enter baby's weight"
                    className="input input-bordered w-full"
                    min="2"
                    max="20"
                    step="0.1"
                  />
                </div>
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Breastfeeding Type</span>
                </label>
                <div className="space-y-2">
                  <label className="label cursor-pointer justify-start gap-3 mr-4">
                    <input
                      type="checkbox"
                      checked={breastfeedingDetails.exclusiveBreastfeeding}
                      onChange={(e) => {
                        setBreastfeedingDetails({
                          ...breastfeedingDetails,
                          exclusiveBreastfeeding: e.target.checked,
                          partialBreastfeeding: !e.target.checked
                        });
                      }}
                      className="checkbox checkbox-primary"
                    />
                    <span className="label-text">Exclusive Breastfeeding</span>
                  </label>
                  <label className="label cursor-pointer justify-start gap-3">
                    <input
                      type="checkbox"
                      checked={breastfeedingDetails.partialBreastfeeding}
                      onChange={(e) => {
                        setBreastfeedingDetails({
                          ...breastfeedingDetails,
                          partialBreastfeeding: e.target.checked,
                          exclusiveBreastfeeding: !e.target.checked
                        });
                      }}
                      className="checkbox checkbox-primary"
                    />
                    <span className="label-text">Partial Breastfeeding (with formula/solids)</span>
                  </label>
                </div>
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Daily Pumping Sessions</span>
                  <span className="label-text-alt text-base-content/60">Optional</span>
                </label>
                <input
                  type="number"
                  value={breastfeedingDetails.pumpingFrequency}
                  onChange={(e) => setBreastfeedingDetails({ ...breastfeedingDetails, pumpingFrequency: Number(e.target.value) })}
                  placeholder="Enter pumping sessions per day"
                  className="input input-bordered w-full"
                  min="0"
                  max="20"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  Number of times you pump breast milk per day (0 if not pumping)
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Daily Calorie Needs: ${breastfeedingDetails.totalCaloriesNeeded.toLocaleString()} calories\nProtein: ${breastfeedingDetails.proteinNeeded}g\nCarbs: ${breastfeedingDetails.carbsNeeded}g\nFat: ${breastfeedingDetails.fatNeeded}g\nWater: ${breastfeedingDetails.waterNeeded}ml`,
                  'summary'
                )}
                disabled={breastfeedingDetails.totalCaloriesNeeded === 0}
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
                onClick={calculateBreastfeedingNeeds}
                className="btn btn-primary w-full btn-lg"
                disabled={breastfeedingDetails.weight <= 0 || breastfeedingDetails.height <= 0 || breastfeedingDetails.age <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Calorie Needs
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter your details and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Results Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Daily Calorie Needs</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Calories:</span>
                    <span className="font-bold text-lg text-primary">{breastfeedingDetails.totalCaloriesNeeded.toLocaleString()} cal</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Base Calories (TDEE):</span>
                    <span className="font-semibold">{breastfeedingDetails.tdee.toLocaleString()} cal</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Breastfeeding Calories:</span>
                    <span className="font-semibold text-success">+{breastfeedingDetails.breastfeedingCalories.toLocaleString()} cal</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Protein:</span>
                    <span className="font-semibold">{breastfeedingDetails.proteinNeeded}g</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Carbohydrates:</span>
                    <span className="font-semibold">{breastfeedingDetails.carbsNeeded}g</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Fat:</span>
                    <span className="font-semibold">{breastfeedingDetails.fatNeeded}g</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Water:</span>
                    <span className="font-semibold text-info">{breastfeedingDetails.waterNeeded.toLocaleString()} ml</span>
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
                      Breakdown
                    </button>
                    <button
                      onClick={() => setActiveChart('nutrients')}
                      className={`btn btn-xs ${activeChart === 'nutrients' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Nutrients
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
                          data={breakdownData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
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
                  
                  {activeChart === 'nutrients' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={nutrientData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis 
                          tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
                        />
                        <Tooltip content={<NutrientTooltip />} />
                        <Bar dataKey="value" fill="#8884d8" />
                        <Legend />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'weekly' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={weeklyData.slice(0, 26)} // Show first 6 months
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
                        <Line type="monotone" dataKey="calories" stroke="#8884d8" strokeWidth={2} dot={false} />
                        <Line type="monotone" dataKey="protein" stroke="#82ca9d" strokeWidth={2} dot={false} />
                        <Line type="monotone" dataKey="carbs" stroke="#ffc658" strokeWidth={2} dot={false} />
                        <Line type="monotone" dataKey="fat" stroke="#ff7300" strokeWidth={2} dot={false} />
                        <Legend />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'comparison' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={[
                          {
                            name: 'Non-Breastfeeding',
                            calories: breastfeedingDetails.tdee,
                            protein: Math.round(breastfeedingDetails.weight * 0.8),
                            carbs: Math.round((breastfeedingDetails.tdee * 0.5) / 4),
                            fat: Math.round((breastfeedingDetails.tdee * 0.25) / 9)
                          },
                          {
                            name: 'Breastfeeding',
                            calories: breastfeedingDetails.totalCaloriesNeeded,
                            protein: breastfeedingDetails.proteinNeeded,
                            carbs: breastfeedingDetails.carbsNeeded,
                            fat: breastfeedingDetails.fatNeeded
                          }
                        ]}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis 
                          tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
                        />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="calories" fill="#8884d8" name="Calories" />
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
                        weeklyData.slice(0, 12).map(week => 
                          `Week ${week.week}: ${week.calories} cal, Protein: ${week.protein}g, Carbs: ${week.carbs}g, Fat: ${week.fat}g`
                        ).join('\n'),
                        'weekly'
                      )}
                      disabled={weeklyData.length === 0}
                      className="btn btn-outline btn-sm"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      Copy Weekly Plan
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Weekly Breakdown */}
      {isCalculated && weeklyData.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Weekly Calorie Breakdown (First 12 Weeks)</h3>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Week</th>
                    <th>Calories</th>
                    <th>Protein (g)</th>
                    <th>Carbs (g)</th>
                    <th>Fat (g)</th>
                  </tr>
                </thead>
                <tbody>
                  {weeklyData.slice(0, 12).map((week) => (
                    <tr key={week.week}>
                      <td className="font-mono">{week.week}</td>
                      <td className="font-mono">{week.calories.toLocaleString()}</td>
                      <td className="font-mono">{week.protein}</td>
                      <td className="font-mono">{week.carbs}</td>
                      <td className="font-mono">{week.fat}</td>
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
