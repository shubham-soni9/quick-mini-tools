"use client";

import React, { useState, useEffect } from 'react';
import { getToolById } from "@/app/components/tools-categories";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface ActivityLevel {
  name: string;
  multiplier: number;
  description: string;
}

interface CalorieResult {
  bmr: number;
  tdee: number;
  activityLevel: string;
  timestamp: Date;
}

const activityLevels: ActivityLevel[] = [
  { name: 'Sedentary', multiplier: 1.2, description: 'Little or no exercise' },
  { name: 'Lightly Active', multiplier: 1.375, description: 'Light exercise 1-3 days/week' },
  { name: 'Moderately Active', multiplier: 1.55, description: 'Moderate exercise 3-5 days/week' },
  { name: 'Very Active', multiplier: 1.725, description: 'Hard exercise 6-7 days/week' },
  { name: 'Extremely Active', multiplier: 1.9, description: 'Very hard exercise, physical job' }
];

const DailyCalorieNeedsCalculator: React.FC = () => {
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [age, setAge] = useState<number>(30);
  const [height, setHeight] = useState<number>(170);
  const [weight, setWeight] = useState<number>(70);
  const [activityLevel, setActivityLevel] = useState<ActivityLevel>(activityLevels[1]);
  const [results, setResults] = useState<CalorieResult[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  // Calculate BMR using Mifflin-St Jeor Equation
  const calculateBMR = (): number => {
    if (gender === 'male') {
      return 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
      return 10 * weight + 6.25 * height - 5 * age - 161;
    }
  };

  // Calculate TDEE (Total Daily Energy Expenditure)
  const calculateTDEE = (bmr: number): number => {
    return Math.round(bmr * activityLevel.multiplier);
  };

  // Handle calculation
  const handleCalculate = () => {
    if (age > 0 && height > 0 && weight > 0) {
      const bmr = calculateBMR();
      const tdee = calculateTDEE(bmr);
      const result: CalorieResult = {
        bmr: Math.round(bmr),
        tdee,
        activityLevel: activityLevel.name,
        timestamp: new Date()
      };
      const newResults = [result, ...results.slice(0, 4)];
      setResults(newResults);
      localStorage.setItem('dailyCalorieNeedsHistory', JSON.stringify(newResults));
    }
  };

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('dailyCalorieNeedsHistory');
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

  // Auto-calculate when inputs change
  useEffect(() => {
    if (age > 0 && height > 0 && weight > 0) {
      handleCalculate();
    }
  }, [age, height, weight, gender, activityLevel]);

  // Clear history
  const clearHistory = () => {
    setResults([]);
    localStorage.removeItem('dailyCalorieNeedsHistory');
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    const currentResult = results[0];
    if (currentResult) {
      const text = `Daily Calorie Needs: ${currentResult.tdee} kcal (BMR: ${currentResult.bmr} kcal, Activity: ${currentResult.activityLevel})`;
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1000);
    }
  };

  // Chart data for activity levels
  const chartData = activityLevels.map(level => ({
    level: level.name,
    multiplier: level.multiplier,
    calories: results.length > 0 ? Math.round(results[0].bmr * level.multiplier) : 0
  }));

  // Pie chart data for calorie breakdown
  const pieData = results.length > 0 ? [
    { name: 'BMR', value: results[0].bmr, color: '#3b82f6' },
    { name: 'Activity', value: results[0].tdee - results[0].bmr, color: '#10b981' }
  ] : [];

  const tool = getToolById("daily-calorie-needs-calculator");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Daily Calorie Needs Calculator
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Calculate total daily calorie requirements based on BMR and activity level
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Gender */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Gender</span>
                </label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value as 'male' | 'female')}
                  className="select select-bordered w-full"
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>

              {/* Age */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Age (years)</span>
                </label>
                <input
                  type="number"
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  placeholder="30"
                  className="input input-bordered w-full"
                  min="1"
                  max="120"
                />
              </div>

              {/* Height */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Height (cm)</span>
                </label>
                <input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  placeholder="170"
                  className="input input-bordered w-full"
                  min="100"
                  max="250"
                />
              </div>

              {/* Weight */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Weight (kg)</span>
                </label>
                <input
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                  placeholder="70"
                  className="input input-bordered w-full"
                  min="20"
                  max="300"
                />
              </div>

              {/* Activity Level */}
              <div className="form-control md:col-span-2">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Activity Level</span>
                </label>
                <select
                  value={activityLevel.name}
                  onChange={(e) => setActivityLevel(activityLevels.find(a => a.name === e.target.value) || activityLevels[1])}
                  className="select select-bordered w-full"
                >
                  {activityLevels.map((level, i) => (
                    <option key={i} value={level.name}>
                      {level.name} ({level.multiplier}x) - {level.description}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            
            <div className="divider"></div>
            
            {/* Result */}
            {results.length > 0 && (
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Result</span>
                </label>
                <div className="bg-base-200 rounded-lg p-4">
                  <div className="text-2xl font-bold text-base-content">
                    {results[0].tdee} kcal/day
                  </div>
                  <div className="text-sm text-base-content/70 mt-1">
                    BMR: {results[0].bmr} kcal • Activity: {results[0].activityLevel}
                  </div>
                  <button
                    onClick={copyToClipboard}
                    className="btn btn-xs btn-ghost mt-2"
                  >
                    {copied ? "Copied!" : "Copy Result"}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          {/* Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Calories by Activity Level</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="level" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`${value} kcal`, 'Calories']} />
                    <Bar dataKey="calories" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Pie Chart */}
          {results.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calorie Breakdown</h3>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        outerRadius={60}
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value} kcal`}
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => [`${value} kcal`, 'Calories']} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {/* Calculation History */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <div className="flex justify-between items-center mb-4">
                <h3 className="card-title text-base">Calculation History</h3>
                <div className="space-x-2">
                  <button
                    onClick={() => setShowHistory(!showHistory)}
                    className="btn btn-xs btn-outline"
                  >
                    {showHistory ? 'Hide' : 'Show'} History
                  </button>
                  {results.length > 0 && (
                    <button
                      onClick={clearHistory}
                      className="btn btn-xs btn-error"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>
              
              {showHistory && (
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {results.length === 0 ? (
                    <p className="text-base-content/50 text-sm">
                      No calculation history yet.
                    </p>
                  ) : (
                    results.map((result, index) => (
                      <div
                        key={index}
                        className="bg-base-200 p-3 rounded-lg text-sm"
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="font-bold">
                              {result.tdee} kcal/day
                            </div>
                            <div className="text-base-content/50 text-xs mt-1">
                              BMR: {result.bmr} kcal • {result.activityLevel}
                            </div>
                            <div className="text-base-content/40 text-xs">
                              {result.timestamp.toLocaleString()}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About Daily Calorie Needs</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Daily calorie needs are calculated using your Basal Metabolic Rate (BMR) and activity level. 
              BMR represents the calories your body needs at rest, while the activity multiplier accounts for daily movement and exercise.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">BMR Formula (Mifflin-St Jeor):</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Men:</strong> 10 × weight + 6.25 × height - 5 × age + 5</li>
                  <li>• <strong>Women:</strong> 10 × weight + 6.25 × height - 5 × age - 161</li>
                  <li>• <strong>Weight:</strong> in kilograms</li>
                  <li>• <strong>Height:</strong> in centimeters</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Activity Multipliers:</h4>
                <ul className="space-y-1 text-xs">
                  {activityLevels.map((level, i) => (
                    <li key={i}>• <strong>{level.name}:</strong> {level.multiplier}x - {level.description}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="bg-base-200 p-3 rounded-lg">
              <h4 className="font-medium mb-2">Important Notes:</h4>
              <ul className="space-y-1 text-xs">
                <li>• These calculations provide estimates and may need adjustment based on individual factors</li>
                <li>• Muscle mass, body composition, and metabolism can affect actual calorie needs</li>
                <li>• For weight loss, create a calorie deficit; for weight gain, create a surplus</li>
                <li>• Consult with healthcare professionals for personalized nutrition advice</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DailyCalorieNeedsCalculator; 