"use client";

import React, { useState, useEffect } from 'react';
import { getToolById } from "@/app/components/tools-categories";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface Activity {
  name: string;
  met: number;
}

interface BurnResult {
  activity: string;
  duration: number;
  weight: number;
  calories: number;
  timestamp: Date;
}

const activities: Activity[] = [
  { name: 'Walking (3 mph)', met: 3.3 },
  { name: 'Running (6 mph)', met: 9.8 },
  { name: 'Cycling (10-12 mph)', met: 6.8 },
  { name: 'Swimming (leisurely)', met: 6.0 },
  { name: 'Yoga', met: 2.5 },
  { name: 'Jump Rope', met: 12.3 },
  { name: 'Dancing', met: 5.0 },
  { name: 'Weightlifting', met: 3.5 },
  { name: 'Basketball', met: 8.0 },
  { name: 'Soccer', met: 7.0 }
];

const CaloriesBurnedCalculator: React.FC = () => {
  const [activity, setActivity] = useState<Activity>(activities[0]);
  const [duration, setDuration] = useState<number>(30);
  const [weight, setWeight] = useState<number>(70);
  const [results, setResults] = useState<BurnResult[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  // Calculate calories burned
  const calculateCalories = (met: number, weight: number, duration: number) => {
    // Calories = MET * weight (kg) * duration (hr)
    return Math.round(met * weight * (duration / 60));
  };

  // Handle calculation
  const handleCalculate = () => {
    if (weight > 0 && duration > 0) {
      const calories = calculateCalories(activity.met, weight, duration);
      const result: BurnResult = {
        activity: activity.name,
        duration,
        weight,
        calories,
        timestamp: new Date()
      };
      const newResults = [result, ...results.slice(0, 4)];
      setResults(newResults);
      localStorage.setItem('caloriesBurnedHistory', JSON.stringify(newResults));
    }
  };

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('caloriesBurnedHistory');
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
    handleCalculate();
    // eslint-disable-next-line
  }, [activity, duration, weight]);

  // Clear history
  const clearHistory = () => {
    setResults([]);
    localStorage.removeItem('caloriesBurnedHistory');
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    const currentResult = results[0];
    if (currentResult) {
      const text = `Calories burned: ${currentResult.calories} kcal (${currentResult.activity}, ${currentResult.duration} min, ${currentResult.weight} kg)`;
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1000);
    }
  };

  // Chart data for common activities
  const chartData = activities.map(act => ({
    activity: act.name,
    calories: calculateCalories(act.met, weight, duration)
  }));

  const tool = getToolById("calories-burned-calculator");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Calories Burned Calculator
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Estimate calories burned during various physical activities and exercises
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Activity */}
              <div className="form-control md:col-span-2">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Activity</span>
                </label>
                <select
                  value={activity.name}
                  onChange={e => setActivity(activities.find(a => a.name === e.target.value) || activities[0])}
                  className="select select-bordered w-full"
                >
                  {activities.map((a, i) => (
                    <option key={i} value={a.name}>{a.name}</option>
                  ))}
                </select>
              </div>
              {/* Duration */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Duration (minutes)</span>
                </label>
                <input
                  type="number"
                  value={duration}
                  onChange={e => setDuration(Number(e.target.value))}
                  placeholder="30"
                  className="input input-bordered w-full"
                  min="1"
                  max="300"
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
                  onChange={e => setWeight(Number(e.target.value))}
                  placeholder="70"
                  className="input input-bordered w-full"
                  min="20"
                  max="300"
                />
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
                    {results[0].calories} kcal
                  </div>
                  <div className="text-sm text-base-content/70 mt-1">
                    {results[0].activity} • {results[0].duration} min • {results[0].weight} kg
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
              <h3 className="card-title text-base">Calories Burned by Activity</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="activity" tick={{ fontSize: 10 }} interval={0} angle={-20} textAnchor="end" height={60} />
                    <YAxis />
                    <Tooltip formatter={v => [`${v} kcal`, 'Calories']} />
                    <Bar dataKey="calories" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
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
                              {result.calories} kcal
                            </div>
                            <div className="text-base-content/50 text-xs mt-1">
                              {result.activity} • {result.duration} min • {result.weight} kg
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
          <h3 className="card-title text-base">About Calories Burned</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Calories burned during exercise depend on the activity, your weight, and the duration. The MET (Metabolic Equivalent of Task) value is used to estimate energy expenditure for different activities.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Common Activities:</h4>
                <ul className="space-y-1 text-xs">
                  {activities.map((a, i) => (
                    <li key={i}>• <strong>{a.name}:</strong> MET {a.met}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Formula:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Calories = MET × Weight (kg) × Duration (hr)</strong></li>
                  <li>• 1 hour = 60 minutes</li>
                  <li>• MET values are standardized for each activity</li>
                </ul>
              </div>
            </div>
            <div className="bg-base-200 p-3 rounded-lg">
              <h4 className="font-medium mb-2">Tips:</h4>
              <ul className="space-y-1 text-xs">
                <li>• Actual calories burned may vary by age, fitness, and intensity</li>
                <li>• Use this tool for estimation and planning workouts</li>
                <li>• Consult a fitness professional for personalized advice</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaloriesBurnedCalculator; 