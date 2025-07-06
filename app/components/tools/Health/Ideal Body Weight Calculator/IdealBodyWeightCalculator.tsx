"use client";

import React, { useState, useEffect } from 'react';
import { getToolById } from "@/app/components/tools-categories";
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

interface IdealWeightResult {
  method: string;
  minWeight: number;
  maxWeight: number;
  recommendedWeight: number;
  bmiRange: string;
  timestamp: Date;
}

interface IBWDetails {
  gender: 'male' | 'female';
  height: number;
  frameSize: 'small' | 'medium' | 'large';
  age: number;
  method: 'devine' | 'robinson' | 'miller' | 'hamwi';
  minWeight: number;
  maxWeight: number;
  recommendedWeight: number;
  bmiRange: string;
  methodName: string;
  frameAdjustment: number;
  baseWeight: number;
}

const IdealBodyWeightCalculator: React.FC = () => {
  const [ibwDetails, setIbwDetails] = useState<IBWDetails>({
    gender: 'male',
    height: 170,
    frameSize: 'medium',
    age: 30,
    method: 'devine',
    minWeight: 0,
    maxWeight: 0,
    recommendedWeight: 0,
    bmiRange: '',
    methodName: 'Devine Formula',
    frameAdjustment: 0,
    baseWeight: 0
  });

  const [results, setResults] = useState<IdealWeightResult[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'details'>(null);
  const [activeChart, setActiveChart] = useState<'range' | 'comparison' | 'methods' | 'trend'>('range');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState('INR');

  // Calculate ideal body weight using different formulas
  const calculateIdealWeightDetails = (): IBWDetails => {
    const heightInInches = ibwDetails.height / 2.54;
    let baseWeight = 0;
    let methodName = '';

    switch (ibwDetails.method) {
      case 'devine':
        if (ibwDetails.gender === 'male') {
          baseWeight = 50 + (2.3 * (heightInInches - 60));
        } else {
          baseWeight = 45.5 + (2.3 * (heightInInches - 60));
        }
        methodName = 'Devine Formula';
        break;
      case 'robinson':
        if (ibwDetails.gender === 'male') {
          baseWeight = 52 + (1.9 * (heightInInches - 60));
        } else {
          baseWeight = 49 + (1.7 * (heightInInches - 60));
        }
        methodName = 'Robinson Formula';
        break;
      case 'miller':
        if (ibwDetails.gender === 'male') {
          baseWeight = 56.2 + (1.41 * (heightInInches - 60));
        } else {
          baseWeight = 53.1 + (1.36 * (heightInInches - 60));
        }
        methodName = 'Miller Formula';
        break;
      case 'hamwi':
        if (ibwDetails.gender === 'male') {
          baseWeight = 48 + (2.7 * (heightInInches - 60));
        } else {
          baseWeight = 45.5 + (2.2 * (heightInInches - 60));
        }
        methodName = 'Hamwi Formula';
        break;
    }

    // Apply frame size adjustments
    let frameAdjustment = 0;
    switch (ibwDetails.frameSize) {
      case 'small':
        frameAdjustment = -0.1;
        break;
      case 'large':
        frameAdjustment = 0.1;
        break;
      default:
        frameAdjustment = 0;
    }

    const adjustedWeight = baseWeight * (1 + frameAdjustment);
    const minWeight = Math.round(adjustedWeight * 0.9);
    const maxWeight = Math.round(adjustedWeight * 1.1);
    const recommendedWeight = Math.round(adjustedWeight);

    // Calculate BMI range
    const heightInMeters = ibwDetails.height / 100;
    const minBMI = (minWeight * 0.453592) / (heightInMeters * heightInMeters);
    const maxBMI = (maxWeight * 0.453592) / (heightInMeters * heightInMeters);

    return {
      ...ibwDetails,
      minWeight,
      maxWeight,
      recommendedWeight,
      bmiRange: `${minBMI.toFixed(1)} - ${maxBMI.toFixed(1)}`,
      methodName,
      frameAdjustment,
      baseWeight
    };
  };

  // Process IBW calculation
  const calculateIBW = () => {
    if (ibwDetails.height > 0) {
      const result = calculateIdealWeightDetails();
      setIbwDetails(result);
      
      const ibwResult: IdealWeightResult = {
        method: result.methodName,
        minWeight: result.minWeight,
        maxWeight: result.maxWeight,
        recommendedWeight: result.recommendedWeight,
        bmiRange: result.bmiRange,
        timestamp: new Date()
      };
      
      const newResults = [ibwResult, ...results.slice(0, 4)];
      setResults(newResults);
      localStorage.setItem('idealBodyWeightHistory', JSON.stringify(newResults));
      setIsCalculated(true);
    }
  };

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'details') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Clear all
  const clearAll = () => {
    setIbwDetails({
      gender: 'male',
      height: 170,
      frameSize: 'medium',
      age: 30,
      method: 'devine',
      minWeight: 0,
      maxWeight: 0,
      recommendedWeight: 0,
      bmiRange: '',
      methodName: 'Devine Formula',
      frameAdjustment: 0,
      baseWeight: 0
    });
    setResults([]);
    setIsCalculated(false);
  };

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('idealBodyWeightHistory');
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

  // Helper function to calculate weight for different methods
  const calculateMethodWeight = (method: 'devine' | 'robinson' | 'miller' | 'hamwi') => {
    const heightInInches = ibwDetails.height / 2.54;
    let baseWeight = 0;

    switch (method) {
      case 'devine':
        if (ibwDetails.gender === 'male') {
          baseWeight = 50 + (2.3 * (heightInInches - 60));
        } else {
          baseWeight = 45.5 + (2.3 * (heightInInches - 60));
        }
        break;
      case 'robinson':
        if (ibwDetails.gender === 'male') {
          baseWeight = 52 + (1.9 * (heightInInches - 60));
        } else {
          baseWeight = 49 + (1.7 * (heightInInches - 60));
        }
        break;
      case 'miller':
        if (ibwDetails.gender === 'male') {
          baseWeight = 56.2 + (1.41 * (heightInInches - 60));
        } else {
          baseWeight = 53.1 + (1.36 * (heightInInches - 60));
        }
        break;
      case 'hamwi':
        if (ibwDetails.gender === 'male') {
          baseWeight = 48 + (2.7 * (heightInInches - 60));
        } else {
          baseWeight = 45.5 + (2.2 * (heightInInches - 60));
        }
        break;
    }

    const adjustedWeight = baseWeight * (1 + ibwDetails.frameAdjustment);
    return Math.round(adjustedWeight);
  };

  // Prepare data for charts
  const weightRangeData = isCalculated ? [
    { category: 'Minimum', weight: ibwDetails.minWeight, color: '#10b981' },
    { category: 'Recommended', weight: ibwDetails.recommendedWeight, color: '#3b82f6' },
    { category: 'Maximum', weight: ibwDetails.maxWeight, color: '#f59e0b' }
  ] : [];

  const COLORS = ['#10b981', '#3b82f6', '#f59e0b'];

  // Method comparison data
  const methodComparisonData = isCalculated ? [
    { method: 'Devine', weight: calculateMethodWeight('devine'), color: '#3b82f6' },
    { method: 'Robinson', weight: calculateMethodWeight('robinson'), color: '#10b981' },
    { method: 'Miller', weight: calculateMethodWeight('miller'), color: '#f59e0b' },
    { method: 'Hamwi', weight: calculateMethodWeight('hamwi'), color: '#ef4444' }
  ] : [];

  // Frame size breakdown data
  const frameBreakdownData = isCalculated ? [
    { frame: 'Small Frame', weight: Math.round(ibwDetails.baseWeight * 0.9), color: '#10b981' },
    { frame: 'Medium Frame', weight: Math.round(ibwDetails.baseWeight), color: '#3b82f6' },
    { frame: 'Large Frame', weight: Math.round(ibwDetails.baseWeight * 1.1), color: '#f59e0b' }
  ] : [];

  // Trend data (if history exists)
  const trendData = results.slice(0, 5).reverse().map((result, index) => ({
    measurement: `#${index + 1}`,
    weight: result.recommendedWeight,
    method: result.method
  }));

  // Custom tooltip for weight range
  const WeightRangeTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">
            Weight: <span className="font-medium">{payload[0].value} lbs</span>
          </p>
        </div>
      );
    }
    return null;
  };

  // Custom tooltip for method comparison
  const MethodTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">
            Weight: <span className="font-medium">{payload[0].value} lbs</span>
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
            {/* Gender and Height - Side by side */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Gender */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Gender</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <select
                    value={ibwDetails.gender}
                    onChange={(e) => setIbwDetails({ ...ibwDetails, gender: e.target.value as 'male' | 'female' })}
                    className="select select-bordered w-full"
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Select your biological gender for accurate calculation
                    </span>
                  </div>
                </div>
              </div>

              {/* Height */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Height (cm)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={ibwDetails.height}
                    onChange={(e) => setIbwDetails({ ...ibwDetails, height: Number(e.target.value) })}
                    placeholder="170"
                    className="input input-bordered w-full"
                    min="100"
                    max="250"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Your height in centimeters
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Frame Size and Age - Side by side */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Frame Size */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Body Frame Size</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <select
                    value={ibwDetails.frameSize}
                    onChange={(e) => setIbwDetails({ ...ibwDetails, frameSize: e.target.value as 'small' | 'medium' | 'large' })}
                    className="select select-bordered w-full"
                  >
                    <option value="small">Small Frame</option>
                    <option value="medium">Medium Frame</option>
                    <option value="large">Large Frame</option>
                  </select>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Your body frame size affects weight range
                    </span>
                  </div>
                </div>
              </div>

              {/* Age */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Age (years)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={ibwDetails.age}
                    onChange={(e) => setIbwDetails({ ...ibwDetails, age: Number(e.target.value) })}
                    placeholder="30"
                    className="input input-bordered w-full"
                    min="1"
                    max="120"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Your current age for health assessment
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Method */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Calculation Method</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <select
                value={ibwDetails.method}
                onChange={(e) => setIbwDetails({ ...ibwDetails, method: e.target.value as 'devine' | 'robinson' | 'miller' | 'hamwi' })}
                className="select select-bordered w-full"
              >
                <option value="devine">Devine Formula (Most Common)</option>
                <option value="robinson">Robinson Formula</option>
                <option value="miller">Miller Formula</option>
                <option value="hamwi">Hamwi Formula</option>
              </select>
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Different formulas may give slightly different results
                </span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Ideal Weight: ${ibwDetails.recommendedWeight} lbs (${ibwDetails.minWeight}-${ibwDetails.maxWeight} lbs) - ${ibwDetails.methodName}`,
                  'summary'
                )}
                disabled={ibwDetails.recommendedWeight === 0}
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
                {/* Frame Size Reference */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Frame Size Reference</span>
                  </label>
                  <div className="bg-base-100 p-3 rounded-lg text-sm">
                    <div className="space-y-2">
                      <div>
                        <strong>Small Frame:</strong> 10% reduction from base calculation
                      </div>
                      <div>
                        <strong>Medium Frame:</strong> Standard calculation (no adjustment)
                      </div>
                      <div>
                        <strong>Large Frame:</strong> 10% increase from base calculation
                      </div>
                      <div>
                        <strong>Range:</strong> ±10% from recommended weight
                      </div>
                    </div>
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
                onClick={calculateIBW}
                className="btn btn-primary w-full btn-lg"
                disabled={ibwDetails.height <= 0 || ibwDetails.age <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Ideal Weight
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter measurements and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* IBW Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Ideal Weight Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Recommended Weight:</span>
                    <span className="font-bold text-lg text-primary">{ibwDetails.recommendedWeight} lbs</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Weight Range:</span>
                    <span className="font-semibold">{ibwDetails.minWeight} - {ibwDetails.maxWeight} lbs</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">BMI Range:</span>
                    <span className="font-semibold">{ibwDetails.bmiRange}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Method:</span>
                    <span className="font-semibold">{ibwDetails.methodName}</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Frame Size:</span>
                    <span className="font-semibold capitalize">{ibwDetails.frameSize} Frame</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Frame Adjustment:</span>
                    <span className="font-semibold">{ibwDetails.frameAdjustment > 0 ? '+' : ''}{Math.round(ibwDetails.frameAdjustment * 100)}%</span>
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
                      onClick={() => setActiveChart('range')}
                      className={`btn btn-xs ${activeChart === 'range' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Range
                    </button>
                    <button
                      onClick={() => setActiveChart('comparison')}
                      className={`btn btn-xs ${activeChart === 'comparison' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Methods
                    </button>
                    <button
                      onClick={() => setActiveChart('methods')}
                      className={`btn btn-xs ${activeChart === 'methods' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Frames
                    </button>
                    <button
                      onClick={() => setActiveChart('trend')}
                      className={`btn btn-xs ${activeChart === 'trend' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Trend
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {activeChart === 'range' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={weightRangeData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="category" />
                        <YAxis />
                        <Tooltip content={<WeightRangeTooltip />} />
                        <Bar dataKey="weight" fill="#3b82f6" />
                        <Legend />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'comparison' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={methodComparisonData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="method" />
                        <YAxis />
                        <Tooltip content={<MethodTooltip />} />
                        <Bar dataKey="weight" fill="#3b82f6" />
                        <Legend />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'methods' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={frameBreakdownData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="weight"
                          label={({ frame, weight }) => `${frame}: ${weight} lbs`}
                        >
                          {frameBreakdownData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip 
                          formatter={(value) => [`${value} lbs`, '']}
                        />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'trend' && results.length > 1 && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={trendData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="measurement" />
                        <YAxis />
                        <Tooltip formatter={(value) => [`${value} lbs`, 'Weight']} />
                        <Line type="monotone" dataKey="weight" stroke="#8884d8" strokeWidth={2} dot={true} name="Weight" />
                        <Legend />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'trend' && results.length <= 1 && (
                    <div className="flex items-center justify-center h-full">
                      <p className="text-base-content/50 text-sm">
                        Need more calculations to show trend
                      </p>
                    </div>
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
                        `Ideal Weight: ${ibwDetails.recommendedWeight} lbs\nWeight Range: ${ibwDetails.minWeight}-${ibwDetails.maxWeight} lbs\nBMI Range: ${ibwDetails.bmiRange}\nMethod: ${ibwDetails.methodName}\nFrame Size: ${ibwDetails.frameSize}`,
                        'details'
                      )}
                      className="btn btn-outline btn-sm"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      Copy Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About Ideal Body Weight</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Ideal body weight (IBW) is an estimate of the optimal weight for a person based on their height, gender, and body frame size. 
              It's used as a reference point for health assessments and weight management goals.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Calculation Methods:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Devine Formula:</strong> Most commonly used in medical settings</li>
                  <li>• <strong>Robinson Formula:</strong> Modified version of Devine formula</li>
                  <li>• <strong>Miller Formula:</strong> Alternative calculation method</li>
                  <li>• <strong>Hamwi Formula:</strong> Another variation for ideal weight</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Frame Size Considerations:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Small Frame:</strong> 10% reduction from base calculation</li>
                  <li>• <strong>Medium Frame:</strong> Standard calculation (no adjustment)</li>
                  <li>• <strong>Large Frame:</strong> 10% increase from base calculation</li>
                  <li>• <strong>Range:</strong> ±10% from recommended weight</li>
                </ul>
              </div>
            </div>
            <div className="bg-base-200 p-3 rounded-lg">
              <h4 className="font-medium mb-2">Important Notes:</h4>
              <ul className="space-y-1 text-xs">
                <li>• These calculations provide estimates and may not apply to all individuals</li>
                <li>• Factors like muscle mass, age, and health conditions can affect ideal weight</li>
                <li>• Consult healthcare professionals for personalized weight recommendations</li>
                <li>• Focus on overall health and body composition rather than just weight</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IdealBodyWeightCalculator; 