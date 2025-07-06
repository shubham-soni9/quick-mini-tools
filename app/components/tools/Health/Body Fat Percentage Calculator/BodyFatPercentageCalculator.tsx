"use client";

import { useState, useEffect } from 'react';
import { getToolById } from '@/app/components/tools-categories';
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

interface BodyFatResult {
  method: string;
  percentage: number;
  category: string;
  risk: string;
  timestamp: Date;
}

interface BodyFatDetails {
  gender: 'male' | 'female';
  age: number;
  height: number;
  weight: number;
  waist: number;
  hip: number;
  neck: number;
  method: 'navy' | 'bmi' | 'waist-hip';
  bodyFatPercentage: number;
  category: string;
  risk: string;
  leanMass: number;
  bodyFatMass: number;
  bmi: number;
  whr: number;
}

export default function BodyFatPercentageCalculator() {
  const [bodyFatDetails, setBodyFatDetails] = useState<BodyFatDetails>({
    gender: 'male',
    age: 30,
    height: 170,
    weight: 70,
    waist: 80,
    hip: 95,
    neck: 35,
    method: 'navy',
    bodyFatPercentage: 0,
    category: '',
    risk: '',
    leanMass: 0,
    bodyFatMass: 0,
    bmi: 0,
    whr: 0
  });

  const [results, setResults] = useState<BodyFatResult[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'history'>(null);
  const [activeChart, setActiveChart] = useState<'breakdown' | 'composition' | 'progress' | 'categories'>('breakdown');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState('INR');

  // Body fat categories with detailed information
  const bodyFatCategories = {
    male: [
      { range: [2, 5], category: 'Essential Fat', color: '#3b82f6', description: 'Minimum required for survival', healthRisk: 'Very Low' },
      { range: [6, 13], category: 'Athletes', color: '#10b981', description: 'Optimal for performance', healthRisk: 'Very Low' },
      { range: [14, 17], category: 'Fitness', color: '#f59e0b', description: 'Good for health and fitness', healthRisk: 'Low' },
      { range: [18, 24], category: 'Average', color: '#ef4444', description: 'Typical for general population', healthRisk: 'Moderate' },
      { range: [25, 100], category: 'Obese', color: '#dc2626', description: 'Associated with health risks', healthRisk: 'High' }
    ],
    female: [
      { range: [10, 13], category: 'Essential Fat', color: '#3b82f6', description: 'Minimum required for survival', healthRisk: 'Very Low' },
      { range: [14, 20], category: 'Athletes', color: '#10b981', description: 'Optimal for performance', healthRisk: 'Very Low' },
      { range: [21, 24], category: 'Fitness', color: '#f59e0b', description: 'Good for health and fitness', healthRisk: 'Low' },
      { range: [25, 31], category: 'Average', color: '#ef4444', description: 'Typical for general population', healthRisk: 'Moderate' },
      { range: [32, 100], category: 'Obese', color: '#dc2626', description: 'Associated with health risks', healthRisk: 'High' }
    ]
  };

  // Calculate body fat percentage using Navy method
  const calculateNavyBodyFat = (): number => {
    if (bodyFatDetails.gender === 'male') {
      return 495 / (1.0324 - 0.19077 * Math.log10(bodyFatDetails.waist - bodyFatDetails.neck) + 0.15456 * Math.log10(bodyFatDetails.height)) - 450;
    } else {
      return 495 / (1.29579 - 0.35004 * Math.log10(bodyFatDetails.waist + bodyFatDetails.hip - bodyFatDetails.neck) + 0.22100 * Math.log10(bodyFatDetails.height)) - 450;
    }
  };

  // Calculate body fat percentage using BMI method
  const calculateBMIBodyFat = (): number => {
    const bmi = bodyFatDetails.weight / Math.pow(bodyFatDetails.height / 100, 2);
    if (bodyFatDetails.gender === 'male') {
      return (1.20 * bmi) + (0.23 * bodyFatDetails.age) - 16.2;
    } else {
      return (1.20 * bmi) + (0.23 * bodyFatDetails.age) - 5.4;
    }
  };

  // Calculate body fat percentage using Waist-to-Hip ratio
  const calculateWaistHipBodyFat = (): number => {
    const whr = bodyFatDetails.waist / bodyFatDetails.hip;
    if (bodyFatDetails.gender === 'male') {
      return whr > 0.9 ? 25 + (whr - 0.9) * 100 : 20 + (whr - 0.8) * 50;
    } else {
      return whr > 0.85 ? 30 + (whr - 0.85) * 100 : 25 + (whr - 0.75) * 50;
    }
  };

  // Get category and risk level
  const getCategoryAndRisk = (percentage: number) => {
    const categories = bodyFatCategories[bodyFatDetails.gender];
    const category = categories.find(cat => percentage >= cat.range[0] && percentage <= cat.range[1]);
    
    let risk = 'Low';
    if (percentage > (bodyFatDetails.gender === 'male' ? 25 : 32)) risk = 'High';
    else if (percentage > (bodyFatDetails.gender === 'male' ? 18 : 25)) risk = 'Moderate';
    
    return { category: category?.category || 'Unknown', risk };
  };

  // Calculate body fat
  const calculateBodyFat = () => {
    let percentage = 0;
    let methodName = '';

    switch (bodyFatDetails.method) {
      case 'navy':
        percentage = calculateNavyBodyFat();
        methodName = 'Navy Method';
        break;
      case 'bmi':
        percentage = calculateBMIBodyFat();
        methodName = 'BMI Method';
        break;
      case 'waist-hip':
        percentage = calculateWaistHipBodyFat();
        methodName = 'Waist-to-Hip Ratio';
        break;
    }

    const { category, risk } = getCategoryAndRisk(percentage);
    const bmi = bodyFatDetails.weight / Math.pow(bodyFatDetails.height / 100, 2);
    const whr = bodyFatDetails.waist / bodyFatDetails.hip;
    const bodyFatMass = (percentage * bodyFatDetails.weight) / 100;
    const leanMass = bodyFatDetails.weight - bodyFatMass;
    
    const result: BodyFatResult = {
      method: methodName,
      percentage: Math.round(percentage * 10) / 10,
      category,
      risk,
      timestamp: new Date()
    };

    setBodyFatDetails(prev => ({
      ...prev,
      bodyFatPercentage: Math.round(percentage * 10) / 10,
      category,
      risk,
      leanMass: Math.round(leanMass * 10) / 10,
      bodyFatMass: Math.round(bodyFatMass * 10) / 10,
      bmi: Math.round(bmi * 10) / 10,
      whr: Math.round(whr * 100) / 100
    }));

    const newResults = [result, ...results.slice(0, 4)];
    setResults(newResults);
    localStorage.setItem('bodyFatCalculatorHistory', JSON.stringify(newResults));
    setIsCalculated(true);
  };

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('bodyFatCalculatorHistory');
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

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'history') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Clear all
  const clearAll = () => {
    setBodyFatDetails({
      gender: 'male',
      age: 30,
      height: 170,
      weight: 70,
      waist: 80,
      hip: 95,
      neck: 35,
      method: 'navy',
      bodyFatPercentage: 0,
      category: '',
      risk: '',
      leanMass: 0,
      bodyFatMass: 0,
      bmi: 0,
      whr: 0
    });
    setResults([]);
    setIsCalculated(false);
    localStorage.removeItem('bodyFatCalculatorHistory');
  };

  // Prepare data for charts
  const breakdownData = [
    { name: 'Lean Mass', value: bodyFatDetails.leanMass },
    { name: 'Body Fat', value: bodyFatDetails.bodyFatMass }
  ];

  const COLORS = ['#10b981', '#ef4444'];

  // Body composition data for pie chart
  const compositionData = [
    { name: 'Body Fat', value: bodyFatDetails.bodyFatPercentage, color: '#ef4444' },
    { name: 'Lean Mass', value: 100 - bodyFatDetails.bodyFatPercentage, color: '#10b981' }
  ];

  // Progress tracking data
  const progressData = results.slice().reverse().map((result, index) => ({
    date: result.timestamp.toLocaleDateString(),
    percentage: result.percentage,
    method: result.method
  }));

  // Categories data
  const categoriesData = bodyFatCategories[bodyFatDetails.gender].map(cat => ({
    category: cat.category,
    range: `${cat.range[0]}-${cat.range[1]}%`,
    color: cat.color,
    description: cat.description,
    healthRisk: cat.healthRisk
  }));

  // Custom tooltip for composition chart
  const CompositionTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{data.name}</p>
          <p className="text-sm">
            Percentage: <span className="font-medium">{data.value.toFixed(1)}%</span>
          </p>
          <p className="text-sm">
            Mass: <span className="font-medium">{(data.value * bodyFatDetails.weight / 100).toFixed(1)} kg</span>
          </p>
        </div>
      );
    }
    return null;
  };

  // Custom tooltip for progress chart
  const ProgressTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{data.date}</p>
          <p className="text-sm">
            Body Fat: <span className="font-medium">{data.percentage}%</span>
          </p>
          <p className="text-sm">
            Method: <span className="font-medium">{data.method}</span>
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
            {/* Gender and Age - Side by side on larger screens */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Gender - Takes more space on large screens */}
              <div className="w-full lg:w-3/4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Gender</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <select
                    value={bodyFatDetails.gender}
                    onChange={(e) => setBodyFatDetails({ ...bodyFatDetails, gender: e.target.value as 'male' | 'female' })}
                    className="select select-bordered w-full"
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Select your biological gender for accurate calculations
                    </span>
                  </div>
                </div>
              </div>

              {/* Age - Takes less space on large screens */}
              <div className="w-full lg:w-1/4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Age (years)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={bodyFatDetails.age}
                    onChange={(e) => setBodyFatDetails({ ...bodyFatDetails, age: Number(e.target.value) })}
                    placeholder="30"
                    className="input input-bordered w-full"
                    min="1"
                    max="120"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Your current age in years
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Height and Weight - Side by side */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Height */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Height (cm)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={bodyFatDetails.height}
                    onChange={(e) => setBodyFatDetails({ ...bodyFatDetails, height: Number(e.target.value) })}
                    placeholder="170"
                    className="input input-bordered w-full"
                    min="50"
                    max="300"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Your height in centimeters
                    </span>
                  </div>
                </div>
              </div>

              {/* Weight */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Weight (kg)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={bodyFatDetails.weight}
                    onChange={(e) => setBodyFatDetails({ ...bodyFatDetails, weight: Number(e.target.value) })}
                    placeholder="70"
                    className="input input-bordered w-full"
                    min="20"
                    max="500"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Your weight in kilograms
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Waist, Hip, and Neck measurements */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Waist */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Waist (cm)</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="number"
                  value={bodyFatDetails.waist}
                  onChange={(e) => setBodyFatDetails({ ...bodyFatDetails, waist: Number(e.target.value) })}
                  placeholder="80"
                  className="input input-bordered w-full"
                  min="30"
                  max="200"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Waist circumference at narrowest point
                  </span>
                </div>
              </div>

              {/* Hip */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Hip (cm)</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="number"
                  value={bodyFatDetails.hip}
                  onChange={(e) => setBodyFatDetails({ ...bodyFatDetails, hip: Number(e.target.value) })}
                  placeholder="95"
                  className="input input-bordered w-full"
                  min="40"
                  max="200"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Hip circumference at widest point
                  </span>
                </div>
              </div>

              {/* Neck */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Neck (cm)</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="number"
                  value={bodyFatDetails.neck}
                  onChange={(e) => setBodyFatDetails({ ...bodyFatDetails, neck: Number(e.target.value) })}
                  placeholder="35"
                  className="input input-bordered w-full"
                  min="20"
                  max="80"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Neck circumference at narrowest point
                  </span>
                </div>
              </div>
            </div>

            {/* Method Selection */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Calculation Method</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <select
                value={bodyFatDetails.method}
                onChange={(e) => setBodyFatDetails({ ...bodyFatDetails, method: e.target.value as 'navy' | 'bmi' | 'waist-hip' })}
                className="select select-bordered w-full"
              >
                <option value="navy">Navy Method (Most Accurate)</option>
                <option value="bmi">BMI Method</option>
                <option value="waist-hip">Waist-to-Hip Ratio</option>
              </select>
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Choose the calculation method based on available measurements
                </span>
              </div>
            </div>

            {/* Action buttons - positioned above Advanced Options */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Body Fat: ${bodyFatDetails.bodyFatPercentage}% (${bodyFatDetails.category})\nLean Mass: ${bodyFatDetails.leanMass} kg\nBody Fat Mass: ${bodyFatDetails.bodyFatMass} kg\nBMI: ${bodyFatDetails.bmi}\nWHR: ${bodyFatDetails.whr}`,
                  'summary'
                )}
                disabled={bodyFatDetails.bodyFatPercentage === 0}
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
                {/* Additional measurements or options can be added here */}
                <div className="text-sm text-base-content/70">
                  <p>Advanced measurement techniques and additional body composition metrics can be added here for more detailed analysis.</p>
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
                onClick={calculateBodyFat}
                className="btn btn-primary w-full btn-lg"
                disabled={bodyFatDetails.age <= 0 || bodyFatDetails.height <= 0 || bodyFatDetails.weight <= 0 || bodyFatDetails.waist <= 0 || bodyFatDetails.hip <= 0 || bodyFatDetails.neck <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Body Fat
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter your measurements and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Body Fat Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Body Fat Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Body Fat Percentage:</span>
                    <span className="font-bold text-lg text-primary">{bodyFatDetails.bodyFatPercentage}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Category:</span>
                    <span className="font-semibold">{bodyFatDetails.category}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Health Risk:</span>
                    <span className={`badge badge-${bodyFatDetails.risk === 'High' ? 'error' : bodyFatDetails.risk === 'Moderate' ? 'warning' : 'success'}`}>
                      {bodyFatDetails.risk}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Lean Mass:</span>
                    <span className="font-semibold">{bodyFatDetails.leanMass} kg</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Body Fat Mass:</span>
                    <span className="font-semibold">{bodyFatDetails.bodyFatMass} kg</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">BMI:</span>
                    <span className="font-semibold">{bodyFatDetails.bmi}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Waist-to-Hip Ratio:</span>
                    <span className="font-semibold">{bodyFatDetails.whr}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Method Used:</span>
                    <span className="font-semibold text-info">{results[0]?.method}</span>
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
                      onClick={() => setActiveChart('composition')}
                      className={`btn btn-xs ${activeChart === 'composition' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Composition
                    </button>
                    <button
                      onClick={() => setActiveChart('progress')}
                      className={`btn btn-xs ${activeChart === 'progress' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Progress
                    </button>
                    <button
                      onClick={() => setActiveChart('categories')}
                      className={`btn btn-xs ${activeChart === 'categories' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Categories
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
                          formatter={(value) => [`${Number(value).toFixed(1)} kg`, '']}
                        />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'composition' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={compositionData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={100}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {compositionData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip content={<CompositionTooltip />} />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'progress' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={progressData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <Tooltip content={<ProgressTooltip />} />
                        <Line type="monotone" dataKey="percentage" stroke="#8884d8" strokeWidth={2} dot={false} />
                        <Legend />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'categories' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={categoriesData}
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
                        <Tooltip 
                          content={({ active, payload, label }) => {
                            if (active && payload && payload.length) {
                              const data = payload[0].payload;
                              return (
                                <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
                                  <p className="font-semibold">{data.category}</p>
                                  <p className="text-sm">Range: {data.range}</p>
                                  <p className="text-sm">{data.description}</p>
                                  <p className="text-sm">Health Risk: {data.healthRisk}</p>
                                </div>
                              );
                            }
                            return null;
                          }}
                        />
                        <Legend />
                        <Bar dataKey="range" fill="#3b82f6" />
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
                        results.map(result => 
                          `${result.timestamp.toLocaleDateString()}: ${result.percentage}% (${result.category}) - ${result.method}`
                        ).join('\n'),
                        'history'
                      )}
                      disabled={results.length === 0}
                      className="btn btn-outline btn-sm"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      Copy History
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Calculation History */}
      {results.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Calculation History</h3>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Body Fat %</th>
                    <th>Category</th>
                    <th>Method</th>
                    <th>Risk</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((result, index) => (
                    <tr key={index}>
                      <td className="font-mono">{result.timestamp.toLocaleDateString()}</td>
                      <td className="font-mono">{result.percentage}%</td>
                      <td className="font-mono">{result.category}</td>
                      <td className="font-mono">{result.method}</td>
                      <td>
                        <span className={`badge badge-${result.risk === 'High' ? 'error' : result.risk === 'Moderate' ? 'warning' : 'success'}`}>
                          {result.risk}
                        </span>
                      </td>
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