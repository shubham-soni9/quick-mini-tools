"use client";

import React, { useState, useEffect } from 'react';
import { getToolById } from "@/app/components/tools-categories";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface WaterResult {
  weight: number;
  activity: string;
  climate: string;
  waterLiters: number;
  timestamp: Date;
}

const activityLevels = [
  { name: 'Sedentary', multiplier: 1 },
  { name: 'Active', multiplier: 1.2 },
  { name: 'Very Active', multiplier: 1.4 }
];

const climates = [
  { name: 'Temperate', multiplier: 1 },
  { name: 'Hot', multiplier: 1.2 },
  { name: 'Very Hot', multiplier: 1.4 }
];

const WaterIntakeCalculator: React.FC = () => {
  const [weight, setWeight] = useState<number>(70);
  const [activity, setActivity] = useState(activityLevels[0]);
  const [climate, setClimate] = useState(climates[0]);
  const [results, setResults] = useState<WaterResult[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  // Calculate water intake (simple formula: 35ml per kg, adjusted for activity and climate)
  const calculateWater = (weight: number, activity: typeof activityLevels[0], climate: typeof climates[0]) => {
    const base = weight * 0.035; // liters
    return Math.round(base * activity.multiplier * climate.multiplier * 100) / 100;
  };

  // Handle calculation
  const handleCalculate = () => {
    if (weight > 0) {
      const waterLiters = calculateWater(weight, activity, climate);
      const result: WaterResult = {
        weight,
        activity: activity.name,
        climate: climate.name,
        waterLiters,
        timestamp: new Date()
      };
      const newResults = [result, ...results.slice(0, 4)];
      setResults(newResults);
      localStorage.setItem('waterIntakeHistory', JSON.stringify(newResults));
    }
  };

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('waterIntakeHistory');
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
    if (weight > 0) {
      handleCalculate();
    }
  }, [weight, activity, climate]);

  // Clear history
  const clearHistory = () => {
    setResults([]);
    localStorage.removeItem('waterIntakeHistory');
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    const currentResult = results[0];
    if (currentResult) {
      const text = `Recommended water intake: ${currentResult.waterLiters} liters/day (Weight: ${currentResult.weight}kg, Activity: ${currentResult.activity}, Climate: ${currentResult.climate})`;
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1000);
    }
  };

  // Chart data for different scenarios
  const chartData = activityLevels.map(a => ({
    activity: a.name,
    water: calculateWater(weight, a, climate)
  }));

  const tool = getToolById("water-intake-calculator-daily");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Water Intake Calculator
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Calculate daily water needs based on body weight, activity level, and climate
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Activity Level</span>
                </label>
                <select
                  value={activity.name}
                  onChange={e => setActivity(activityLevels.find(a => a.name === e.target.value) || activityLevels[0])}
                  className="select select-bordered w-full"
                >
                  {activityLevels.map((a, i) => (
                    <option key={i} value={a.name}>{a.name}</option>
                  ))}
                </select>
              </div>
              {/* Climate */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Climate</span>
                </label>
                <select
                  value={climate.name}
                  onChange={e => setClimate(climates.find(c => c.name === e.target.value) || climates[0])}
                  className="select select-bordered w-full"
                >
                  {climates.map((c, i) => (
                    <option key={i} value={c.name}>{c.name}</option>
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
                    {results[0].waterLiters} liters/day
                  </div>
                  <div className="text-sm text-base-content/70 mt-1">
                    Weight: {results[0].weight}kg • Activity: {results[0].activity} • Climate: {results[0].climate}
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
              <h3 className="card-title text-base">Water Needs by Activity</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="activity" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`${value} L`, 'Liters']} />
                    <Bar dataKey="water" fill="#3b82f6" />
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
                              {result.waterLiters} L/day
                            </div>
                            <div className="text-base-content/50 text-xs mt-1">
                              {result.weight}kg • {result.activity} • {result.climate}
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
          <h3 className="card-title text-base">About Water Intake</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Proper hydration is essential for health, energy, and performance. Water needs depend on body weight, activity, and climate.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">General Guidelines:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>35ml per kg</strong> of body weight per day</li>
                  <li>• Increase intake for higher activity or hot climates</li>
                  <li>• Listen to thirst and monitor urine color</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Signs of Dehydration:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Dark urine</li>
                  <li>• Fatigue, headache</li>
                  <li>• Dry mouth, dizziness</li>
                </ul>
              </div>
            </div>
            <div className="bg-base-200 p-3 rounded-lg">
              <h4 className="font-medium mb-2">Tips:</h4>
              <ul className="space-y-1 text-xs">
                <li>• Carry a water bottle and sip throughout the day</li>
                <li>• Adjust intake for exercise and weather</li>
                <li>• Consult a doctor for special health conditions</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WaterIntakeCalculator; 