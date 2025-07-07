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

interface FiberIntakeDetails {
  age: number;
  gender: 'male' | 'female';
  weight: number;
  height: number;
  activityLevel: 'sedentary' | 'lightly_active' | 'moderately_active' | 'very_active' | 'extremely_active';
  pregnancyStatus: 'not_pregnant' | 'pregnant' | 'breastfeeding';
  healthConditions: string[];
  recommendedFiber: number;
  solubleFiber: number;
  insolubleFiber: number;
  currentIntake: number;
  fiberDeficit: number;
  fiberSurplus: number;
}

interface WeeklyIntake {
  day: string;
  recommended: number;
  actual: number;
  deficit: number;
}

export default function FiberIntakeCalculator() {
  const [fiberDetails, setFiberDetails] = useState<FiberIntakeDetails>({
    age: 30,
    gender: 'male',
    weight: 70,
    height: 170,
    activityLevel: 'moderately_active',
    pregnancyStatus: 'not_pregnant',
    healthConditions: [],
    recommendedFiber: 0,
    solubleFiber: 0,
    insolubleFiber: 0,
    currentIntake: 15,
    fiberDeficit: 0,
    fiberSurplus: 0
  });

  const [weeklyIntake, setWeeklyIntake] = useState<WeeklyIntake[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'weekly'>(null);
  const [activeChart, setActiveChart] = useState<'breakdown' | 'weekly' | 'comparison' | 'trends'>('breakdown');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);
  const [selectedHealthConditions, setSelectedHealthConditions] = useState<string[]>([]);

  // Calculate recommended fiber intake based on various factors
  const calculateRecommendedFiber = (age: number, gender: string, weight: number, activityLevel: string, pregnancyStatus: string): number => {
    let baseFiber = 0;
    
    // Base fiber recommendation by age and gender
    if (age < 50) {
      baseFiber = gender === 'male' ? 38 : 25;
    } else {
      baseFiber = gender === 'male' ? 30 : 21;
    }
    
    // Adjust for activity level
    const activityMultipliers = {
      sedentary: 1.0,
      lightly_active: 1.05,
      moderately_active: 1.1,
      very_active: 1.15,
      extremely_active: 1.2
    };
    
    baseFiber *= activityMultipliers[activityLevel as keyof typeof activityMultipliers];
    
    // Adjust for pregnancy/breastfeeding
    if (pregnancyStatus === 'pregnant') {
      baseFiber += 5;
    } else if (pregnancyStatus === 'breastfeeding') {
      baseFiber += 8;
    }
    
    // Adjust for weight (higher weight = slightly higher fiber needs)
    const weightAdjustment = (weight - 70) * 0.1;
    baseFiber += weightAdjustment;
    
    return Math.round(baseFiber);
  };

  // Calculate soluble and insoluble fiber breakdown
  const calculateFiberBreakdown = (totalFiber: number) => {
    const solubleFiber = Math.round(totalFiber * 0.3); // 30% soluble
    const insolubleFiber = totalFiber - solubleFiber; // 70% insoluble
    return { solubleFiber, insolubleFiber };
  };

  // Generate weekly intake data
  const generateWeeklyIntake = (recommended: number, current: number): WeeklyIntake[] => {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    return days.map(day => {
      // Simulate some variation in daily intake
      const variation = (Math.random() - 0.5) * 0.4; // ±20% variation
      const actualIntake = Math.max(0, current * (1 + variation));
      const deficit = Math.max(0, recommended - actualIntake);
      
      return {
        day,
        recommended: Math.round(recommended * 100) / 100,
        actual: Math.round(actualIntake * 100) / 100,
        deficit: Math.round(deficit * 100) / 100
      };
    });
  };

  // Calculate fiber intake
  const calculateFiberIntake = () => {
    const recommendedFiber = calculateRecommendedFiber(
      fiberDetails.age,
      fiberDetails.gender,
      fiberDetails.weight,
      fiberDetails.activityLevel,
      fiberDetails.pregnancyStatus
    );
    
    const { solubleFiber, insolubleFiber } = calculateFiberBreakdown(recommendedFiber);
    const fiberDeficit = Math.max(0, recommendedFiber - fiberDetails.currentIntake);
    const fiberSurplus = Math.max(0, fiberDetails.currentIntake - recommendedFiber);
    
    const weekly = generateWeeklyIntake(recommendedFiber, fiberDetails.currentIntake);
    
    setFiberDetails(prev => ({
      ...prev,
      recommendedFiber,
      solubleFiber,
      insolubleFiber,
      fiberDeficit,
      fiberSurplus
    }));
    
    setWeeklyIntake(weekly);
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
    setFiberDetails({
      age: 30,
      gender: 'male',
      weight: 70,
      height: 170,
      activityLevel: 'moderately_active',
      pregnancyStatus: 'not_pregnant',
      healthConditions: [],
      recommendedFiber: 0,
      solubleFiber: 0,
      insolubleFiber: 0,
      currentIntake: 15,
      fiberDeficit: 0,
      fiberSurplus: 0
    });
    setWeeklyIntake([]);
    setIsCalculated(false);
    setSelectedHealthConditions([]);
  };

  // Prepare data for charts
  const breakdownData = [
    { name: 'Soluble Fiber', value: fiberDetails.solubleFiber },
    { name: 'Insoluble Fiber', value: fiberDetails.insolubleFiber }
  ];

  const COLORS = ['#0088FE', '#FF8042'];

  // Prepare comparison data
  const comparisonData = [
    { name: 'Recommended', value: fiberDetails.recommendedFiber },
    { name: 'Current Intake', value: fiberDetails.currentIntake }
  ];

  // Prepare trends data (simulated monthly data)
  const trendsData = Array.from({ length: 12 }, (_, i) => ({
    month: new Date(2024, i, 1).toLocaleDateString('en-US', { month: 'short' }),
    recommended: fiberDetails.recommendedFiber,
    actual: fiberDetails.currentIntake + (Math.random() - 0.5) * 10
  }));

  // Custom tooltip for weekly chart
  const WeeklyTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const recommended = payload.find((item: any) => item.dataKey === 'recommended')?.value;
      const actual = payload.find((item: any) => item.dataKey === 'actual')?.value;
      const deficit = recommended - actual;
      
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-blue-500 mr-1"></span>
            Recommended: <span className="font-medium">{recommended}g</span>
          </p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-orange-500 mr-1"></span>
            Actual: <span className="font-medium">{actual}g</span>
          </p>
          <p className="text-sm mt-1">
            Deficit: <span className="font-medium">{Math.max(0, deficit).toFixed(1)}g</span>
          </p>
        </div>
      );
    }
    return null;
  };

  // Health conditions options
  const healthConditionsOptions = [
    'Diabetes',
    'Heart Disease',
    'High Cholesterol',
    'Constipation',
    'IBS',
    'Diverticulosis',
    'Obesity',
    'Hypertension'
  ];

  return (
    <div className="space-y-3">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            {/* Basic Information */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Age and Gender */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Age</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={fiberDetails.age}
                    onChange={(e) => setFiberDetails({ ...fiberDetails, age: Number(e.target.value) })}
                    placeholder="Enter age"
                    className="input input-bordered w-full"
                    min="1"
                    max="120"
                  />
                </div>
              </div>

              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Gender</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <select
                    value={fiberDetails.gender}
                    onChange={(e) => setFiberDetails({ ...fiberDetails, gender: e.target.value as 'male' | 'female' })}
                    className="select select-bordered w-full"
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Weight and Height */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Weight (kg)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={fiberDetails.weight}
                    onChange={(e) => setFiberDetails({ ...fiberDetails, weight: Number(e.target.value) })}
                    placeholder="Enter weight"
                    className="input input-bordered w-full"
                    min="20"
                    max="300"
                    step="0.1"
                  />
                </div>
              </div>

              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Height (cm)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={fiberDetails.height}
                    onChange={(e) => setFiberDetails({ ...fiberDetails, height: Number(e.target.value) })}
                    placeholder="Enter height"
                    className="input input-bordered w-full"
                    min="100"
                    max="250"
                    step="0.1"
                  />
                </div>
              </div>
            </div>

            {/* Activity Level and Pregnancy Status */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Activity Level</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <select
                    value={fiberDetails.activityLevel}
                    onChange={(e) => setFiberDetails({ ...fiberDetails, activityLevel: e.target.value as any })}
                    className="select select-bordered w-full"
                  >
                    <option value="sedentary">Sedentary (Little to no exercise)</option>
                    <option value="lightly_active">Lightly Active (Light exercise 1-3 days/week)</option>
                    <option value="moderately_active">Moderately Active (Moderate exercise 3-5 days/week)</option>
                    <option value="very_active">Very Active (Hard exercise 6-7 days/week)</option>
                    <option value="extremely_active">Extremely Active (Very hard exercise, physical job)</option>
                  </select>
                </div>
              </div>

              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Pregnancy Status</span>
                  </label>
                  <select
                    value={fiberDetails.pregnancyStatus}
                    onChange={(e) => setFiberDetails({ ...fiberDetails, pregnancyStatus: e.target.value as any })}
                    className="select select-bordered w-full"
                  >
                    <option value="not_pregnant">Not Pregnant</option>
                    <option value="pregnant">Pregnant</option>
                    <option value="breastfeeding">Breastfeeding</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Current Fiber Intake */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Current Daily Fiber Intake (grams)</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={fiberDetails.currentIntake}
                onChange={(e) => setFiberDetails({ ...fiberDetails, currentIntake: Number(e.target.value) })}
                placeholder="Enter current fiber intake"
                className="input input-bordered w-full"
                min="0"
                max="100"
                step="0.1"
              />
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Estimate your current daily fiber consumption
                </span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Recommended Fiber: ${fiberDetails.recommendedFiber}g\nCurrent Intake: ${fiberDetails.currentIntake}g\nDeficit: ${fiberDetails.fiberDeficit}g\nSurplus: ${fiberDetails.fiberSurplus}g`,
                  'summary'
                )}
                disabled={fiberDetails.recommendedFiber === 0}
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
                {/* Health Conditions */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Health Conditions (Optional)</span>
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {healthConditionsOptions.map(condition => (
                      <label key={condition} className="label cursor-pointer justify-start gap-2">
                        <input
                          type="checkbox"
                          className="checkbox checkbox-sm"
                          checked={selectedHealthConditions.includes(condition)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedHealthConditions([...selectedHealthConditions, condition]);
                            } else {
                              setSelectedHealthConditions(selectedHealthConditions.filter(c => c !== condition));
                            }
                          }}
                        />
                        <span className="label-text text-sm">{condition}</span>
                      </label>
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
                onClick={calculateFiberIntake}
                className="btn btn-primary w-full btn-lg"
                disabled={fiberDetails.age <= 0 || fiberDetails.weight <= 0 || fiberDetails.height <= 0 || fiberDetails.currentIntake < 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Fiber Intake
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter your details and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Fiber Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Fiber Intake Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Recommended Daily Fiber:</span>
                    <span className="font-bold text-lg text-primary">{fiberDetails.recommendedFiber}g</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Current Daily Intake:</span>
                    <span className="font-semibold">{fiberDetails.currentIntake}g</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Soluble Fiber:</span>
                    <span className="font-semibold">{fiberDetails.solubleFiber}g</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Insoluble Fiber:</span>
                    <span className="font-semibold">{fiberDetails.insolubleFiber}g</span>
                  </div>
                  <div className="divider"></div>
                  {fiberDetails.fiberDeficit > 0 ? (
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Fiber Deficit:</span>
                      <span className="font-semibold text-warning">{fiberDetails.fiberDeficit}g</span>
                    </div>
                  ) : (
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Fiber Surplus:</span>
                      <span className="font-semibold text-success">{fiberDetails.fiberSurplus}g</span>
                    </div>
                  )}
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Status:</span>
                    <span className={`font-semibold ${fiberDetails.fiberDeficit > 0 ? 'text-warning' : 'text-success'}`}>
                      {fiberDetails.fiberDeficit > 0 ? 'Below Recommended' : 'Meeting Recommendations'}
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
                    <button
                      onClick={() => setActiveChart('trends')}
                      className={`btn btn-xs ${activeChart === 'trends' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Trends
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
                          formatter={(value) => [`${Number(value).toFixed(1)}g`, '']}
                        />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'weekly' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={weeklyIntake}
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
                        <Bar dataKey="recommended" fill="#0088FE" name="Recommended" />
                        <Bar dataKey="actual" fill="#FF8042" name="Actual" />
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
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip 
                          formatter={(value) => [`${Number(value).toFixed(1)}g`, '']}
                        />
                        <Bar dataKey="value" fill="#8884d8" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'trends' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={trendsData}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip 
                          formatter={(value) => [`${Number(value).toFixed(1)}g`, '']}
                        />
                        <Legend />
                        <Line type="monotone" dataKey="recommended" stroke="#0088FE" strokeWidth={2} dot={false} />
                        <Line type="monotone" dataKey="actual" stroke="#FF8042" strokeWidth={2} dot={false} />
                      </LineChart>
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
                        weeklyIntake.map(day => 
                          `${day.day}: Recommended ${day.recommended}g, Actual ${day.actual}g, Deficit ${day.deficit}g`
                        ).join('\n'),
                        'weekly'
                      )}
                      disabled={weeklyIntake.length === 0}
                      className="btn btn-outline btn-sm"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      Copy Weekly Data
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Weekly Intake Table */}
      {isCalculated && weeklyIntake.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Weekly Fiber Intake Analysis</h3>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Day</th>
                    <th>Recommended (g)</th>
                    <th>Actual (g)</th>
                    <th>Deficit (g)</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {weeklyIntake.map((day) => (
                    <tr key={day.day}>
                      <td className="font-medium">{day.day}</td>
                      <td className="font-mono">{day.recommended}</td>
                      <td className="font-mono">{day.actual}</td>
                      <td className="font-mono">{day.deficit}</td>
                      <td>
                        <span className={`badge ${day.deficit > 0 ? 'badge-warning' : 'badge-success'}`}>
                          {day.deficit > 0 ? 'Below Target' : 'On Target'}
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
