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

interface WaterIntakeDetails {
  weight: number;
  weightUnit: 'kg' | 'lbs';
  age: number;
  gender: 'male' | 'female';
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
  climate: 'temperate' | 'hot' | 'very_hot';
  pregnancy: boolean;
  breastfeeding: boolean;
  dailyWaterIntake: number;
  hourlyIntake: number;
  weeklyIntake: number;
  monthlyIntake: number;
  yearlyIntake: number;
}

interface HourlyBreakdown {
  hour: number;
  intake: number;
  cumulative: number;
}

interface WeeklyBreakdown {
  day: string;
  intake: number;
  target: number;
}

export default function WaterIntakeCalculator() {
  const [waterIntake, setWaterIntake] = useState<WaterIntakeDetails>({
    weight: 70,
    weightUnit: 'kg',
    age: 30,
    gender: 'male',
    activityLevel: 'moderate',
    climate: 'temperate',
    pregnancy: false,
    breastfeeding: false,
    dailyWaterIntake: 0,
    hourlyIntake: 0,
    weeklyIntake: 0,
    monthlyIntake: 0,
    yearlyIntake: 0
  });

  const [hourlyBreakdown, setHourlyBreakdown] = useState<HourlyBreakdown[]>([]);
  const [weeklyBreakdown, setWeeklyBreakdown] = useState<WeeklyBreakdown[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'schedule'>(null);
  const [activeChart, setActiveChart] = useState<'daily' | 'hourly' | 'weekly' | 'comparison'>('daily');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);

  // Calculate water intake based on various factors
  const calculateWaterIntake = () => {
    let baseIntake = 0;
    
    // Base calculation: 30-35 ml per kg of body weight
    const weightInKg = waterIntake.weightUnit === 'lbs' ? waterIntake.weight * 0.453592 : waterIntake.weight;
    baseIntake = weightInKg * 33; // Average of 30-35 ml per kg
    
    // Age adjustment
    if (waterIntake.age < 18) {
      baseIntake *= 0.9; // Children need slightly less
    } else if (waterIntake.age > 65) {
      baseIntake *= 0.85; // Elderly may need less
    }
    
    // Gender adjustment
    if (waterIntake.gender === 'female') {
      baseIntake *= 0.9; // Women typically need slightly less
    }
    
    // Activity level multiplier
    const activityMultipliers = {
      sedentary: 1.0,
      light: 1.1,
      moderate: 1.2,
      active: 1.3,
      very_active: 1.4
    };
    baseIntake *= activityMultipliers[waterIntake.activityLevel];
    
    // Climate adjustment
    const climateMultipliers = {
      temperate: 1.0,
      hot: 1.15,
      very_hot: 1.3
    };
    baseIntake *= climateMultipliers[waterIntake.climate];
    
    // Pregnancy adjustment
    if (waterIntake.pregnancy) {
      baseIntake += 300; // Additional 300ml during pregnancy
    }
    
    // Breastfeeding adjustment
    if (waterIntake.breastfeeding) {
      baseIntake += 700; // Additional 700ml while breastfeeding
    }
    
    const dailyIntake = Math.round(baseIntake);
    const hourlyIntake = Math.round(dailyIntake / 16); // Assuming 16 waking hours
    const weeklyIntake = dailyIntake * 7;
    const monthlyIntake = dailyIntake * 30;
    const yearlyIntake = dailyIntake * 365;
    
    setWaterIntake(prev => ({
      ...prev,
      dailyWaterIntake: dailyIntake,
      hourlyIntake,
      weeklyIntake,
      monthlyIntake,
      yearlyIntake
    }));
    
    // Generate hourly breakdown
    const hourlyData: HourlyBreakdown[] = [];
    let cumulative = 0;
    for (let hour = 6; hour <= 22; hour++) { // 6 AM to 10 PM
      const intake = hour === 6 ? hourlyIntake * 1.5 : hourlyIntake; // More water in morning
      cumulative += intake;
      hourlyData.push({
        hour,
        intake: Math.round(intake),
        cumulative: Math.round(cumulative)
      });
    }
    setHourlyBreakdown(hourlyData);
    
    // Generate weekly breakdown
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const weeklyData: WeeklyBreakdown[] = days.map(day => ({
      day,
      intake: dailyIntake,
      target: dailyIntake
    }));
    setWeeklyBreakdown(weeklyData);
    
    setIsCalculated(true);
  };

  // Auto-calculate when inputs change
  useEffect(() => {
    if (waterIntake.weight > 0 && waterIntake.age > 0) {
      calculateWaterIntake();
    }
  }, [waterIntake.weight, waterIntake.weightUnit, waterIntake.age, waterIntake.gender, 
      waterIntake.activityLevel, waterIntake.climate, waterIntake.pregnancy, waterIntake.breastfeeding]);

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'schedule') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Clear all
  const clearAll = () => {
    setWaterIntake({
      weight: 0,
      weightUnit: 'kg',
      age: 0,
      gender: 'male',
      activityLevel: 'moderate',
      climate: 'temperate',
      pregnancy: false,
      breastfeeding: false,
      dailyWaterIntake: 0,
      hourlyIntake: 0,
      weeklyIntake: 0,
      monthlyIntake: 0,
      yearlyIntake: 0
    });
    setHourlyBreakdown([]);
    setWeeklyBreakdown([]);
    setIsCalculated(false);
  };

  // Prepare data for charts
  const dailyBreakdownData = [
    { name: 'Water Intake', value: waterIntake.dailyWaterIntake, color: '#0088FE' }
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  // Activity level descriptions
  const activityDescriptions = {
    sedentary: 'Little to no exercise',
    light: 'Light exercise 1-3 days/week',
    moderate: 'Moderate exercise 3-5 days/week',
    active: 'Hard exercise 6-7 days/week',
    very_active: 'Very hard exercise, physical job'
  };

  // Climate descriptions
  const climateDescriptions = {
    temperate: 'Mild temperatures (15-25°C)',
    hot: 'Hot temperatures (25-35°C)',
    very_hot: 'Very hot temperatures (35°C+)'
  };

  // Custom tooltip for hourly chart
  const HourlyTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const time = label < 12 ? `${label} AM` : label === 12 ? '12 PM' : `${label - 12} PM`;
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{time}</p>
          <p className="text-sm">
            Intake: <span className="font-medium">{payload[0].value} ml</span>
          </p>
          <p className="text-sm">
            Cumulative: <span className="font-medium">{payload[1]?.value || payload[0].payload.cumulative} ml</span>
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
            Daily Target: <span className="font-medium">{payload[0].payload.target} ml</span>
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
            {/* Weight and Age - Side by side */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Weight */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Weight</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={waterIntake.weight}
                      onChange={(e) => setWaterIntake({ ...waterIntake, weight: Number(e.target.value) })}
                      placeholder="Enter weight"
                      className="input input-bordered flex-1"
                      min="0"
                      step="0.1"
                    />
                    <select
                      value={waterIntake.weightUnit}
                      onChange={(e) => setWaterIntake({ ...waterIntake, weightUnit: e.target.value as 'kg' | 'lbs' })}
                      className="select select-bordered"
                    >
                      <option value="kg">kg</option>
                      <option value="lbs">lbs</option>
                    </select>
                  </div>
                  <div className="mt-2 text-sm text-base-content/50">
                    Your current body weight
                  </div>
                </div>
              </div>

              {/* Age */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Age</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={waterIntake.age}
                    onChange={(e) => setWaterIntake({ ...waterIntake, age: Number(e.target.value) })}
                    placeholder="Enter age"
                    className="input input-bordered w-full"
                    min="0"
                    max="120"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    Your current age in years
                  </div>
                </div>
              </div>
            </div>

            {/* Gender and Activity Level */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Gender */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Gender</span>
                  </label>
                  <select
                    value={waterIntake.gender}
                    onChange={(e) => setWaterIntake({ ...waterIntake, gender: e.target.value as 'male' | 'female' })}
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

              {/* Activity Level */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Activity Level</span>
                  </label>
                  <select
                    value={waterIntake.activityLevel}
                    onChange={(e) => setWaterIntake({ ...waterIntake, activityLevel: e.target.value as any })}
                    className="select select-bordered w-full"
                  >
                    <option value="sedentary">Sedentary</option>
                    <option value="light">Light Activity</option>
                    <option value="moderate">Moderate Activity</option>
                    <option value="active">Active</option>
                    <option value="very_active">Very Active</option>
                  </select>
                  <div className="mt-2 text-sm text-base-content/50">
                    {activityDescriptions[waterIntake.activityLevel]}
                  </div>
                </div>
              </div>
            </div>

            {/* Climate */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Climate</span>
              </label>
              <select
                value={waterIntake.climate}
                onChange={(e) => setWaterIntake({ ...waterIntake, climate: e.target.value as any })}
                className="select select-bordered w-full"
              >
                <option value="temperate">Temperate</option>
                <option value="hot">Hot</option>
                <option value="very_hot">Very Hot</option>
              </select>
              <div className="mt-2 text-sm text-base-content/50">
                {climateDescriptions[waterIntake.climate]}
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Daily Water Intake: ${waterIntake.dailyWaterIntake} ml\nHourly Intake: ${waterIntake.hourlyIntake} ml\nWeekly Intake: ${waterIntake.weeklyIntake} ml\nMonthly Intake: ${waterIntake.monthlyIntake} ml`,
                  'summary'
                )}
                disabled={waterIntake.dailyWaterIntake === 0}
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
                Special Conditions
              </button>
            </div>

            {showAdvanced && (
              <div className="space-y-4 p-4 bg-base-200/50 rounded-lg">
                {/* Pregnancy */}
                <div className="form-control">
                  <label className="label cursor-pointer">
                    <span className="label-text font-medium text-base-content">Pregnancy</span>
                    <input
                      type="checkbox"
                      checked={waterIntake.pregnancy}
                      onChange={(e) => setWaterIntake({ ...waterIntake, pregnancy: e.target.checked })}
                      className="checkbox checkbox-primary"
                    />
                  </label>
                  <div className="mt-2 text-sm text-base-content/50">
                    Check if you are currently pregnant
                  </div>
                </div>

                {/* Breastfeeding */}
                <div className="form-control">
                  <label className="label cursor-pointer">
                    <span className="label-text font-medium text-base-content">Breastfeeding</span>
                    <input
                      type="checkbox"
                      checked={waterIntake.breastfeeding}
                      onChange={(e) => setWaterIntake({ ...waterIntake, breastfeeding: e.target.checked })}
                      className="checkbox checkbox-primary"
                    />
                  </label>
                  <div className="mt-2 text-sm text-base-content/50">
                    Check if you are currently breastfeeding
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Results Section - Right Side */}
        <div className="space-y-3">
          {/* Water Intake Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Water Intake Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Daily Intake:</span>
                    <span className="font-bold text-lg text-primary">{waterIntake.dailyWaterIntake} ml</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Hourly Intake:</span>
                    <span className="font-semibold">{waterIntake.hourlyIntake} ml</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Weekly Intake:</span>
                    <span className="font-semibold">{waterIntake.weeklyIntake.toLocaleString()} ml</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Monthly Intake:</span>
                    <span className="font-semibold">{waterIntake.monthlyIntake.toLocaleString()} ml</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Yearly Intake:</span>
                    <span className="font-semibold">{waterIntake.yearlyIntake.toLocaleString()} ml</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Daily Glasses (250ml):</span>
                    <span className="font-semibold">{Math.ceil(waterIntake.dailyWaterIntake / 250)} glasses</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Daily Bottles (500ml):</span>
                    <span className="font-semibold">{Math.ceil(waterIntake.dailyWaterIntake / 500)} bottles</span>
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
                      onClick={() => setActiveChart('daily')}
                      className={`btn btn-xs ${activeChart === 'daily' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Daily
                    </button>
                    <button
                      onClick={() => setActiveChart('hourly')}
                      className={`btn btn-xs ${activeChart === 'hourly' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Hourly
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
                  {activeChart === 'daily' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={dailyBreakdownData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ value }) => `${value} ml`}
                        >
                          {dailyBreakdownData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip 
                          formatter={(value) => [`${value} ml`, 'Daily Intake']}
                        />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'hourly' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={hourlyBreakdown}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="hour" />
                        <YAxis 
                          tickFormatter={(value) => `${value} ml`}
                        />
                        <Tooltip content={<HourlyTooltip />} />
                        <Area type="monotone" dataKey="intake" stroke="#0088FE" fill="#0088FE" />
                        <Area type="monotone" dataKey="cumulative" stroke="#00C49F" fill="#00C49F" />
                        <Legend />
                      </AreaChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'weekly' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={weeklyBreakdown}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="day" />
                        <YAxis 
                          tickFormatter={(value) => `${value} ml`}
                        />
                        <Tooltip content={<WeeklyTooltip />} />
                        <Bar dataKey="intake" fill="#0088FE" name="Daily Intake" />
                        <Bar dataKey="target" fill="#00C49F" name="Target" />
                        <Legend />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'comparison' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={[
                          { period: 'Daily', intake: waterIntake.dailyWaterIntake },
                          { period: 'Weekly', intake: waterIntake.weeklyIntake },
                          { period: 'Monthly', intake: waterIntake.monthlyIntake },
                          { period: 'Yearly', intake: waterIntake.yearlyIntake }
                        ]}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="period" />
                        <YAxis 
                          tickFormatter={(value) => `${(value / 1000).toFixed(0)}L`}
                        />
                        <Tooltip 
                          formatter={(value) => [`${value.toLocaleString()} ml`, 'Intake']}
                        />
                        <Bar dataKey="intake" fill="#0088FE" />
                        <Legend />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Tips Section - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Hydration Tips</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>Drink water first thing in the morning</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>Carry a water bottle with you</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>Set reminders on your phone</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>Drink before, during, and after exercise</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>Monitor your urine color (should be light yellow)</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Hourly Schedule */}
      {isCalculated && hourlyBreakdown.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Hourly Water Intake Schedule</h3>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Time</th>
                    <th>Intake (ml)</th>
                    <th>Cumulative (ml)</th>
                    <th>Glasses (250ml)</th>
                  </tr>
                </thead>
                <tbody>
                  {hourlyBreakdown.map((row) => (
                    <tr key={row.hour}>
                      <td className="font-mono">
                        {row.hour < 12 ? `${row.hour} AM` : row.hour === 12 ? '12 PM' : `${row.hour - 12} PM`}
                      </td>
                      <td className="font-mono">{row.intake}</td>
                      <td className="font-mono">{row.cumulative}</td>
                      <td className="font-mono">{Math.ceil(row.cumulative / 250)}</td>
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
