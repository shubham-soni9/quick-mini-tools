"use client";

import React, { useState, useEffect } from 'react';
import { getToolById } from "@/app/components/tools-categories";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';

interface BodyFatResult {
  method: string;
  percentage: number;
  category: string;
  risk: string;
  timestamp: Date;
}

const BodyFatPercentageCalculator: React.FC = () => {
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [age, setAge] = useState<number>(30);
  const [height, setHeight] = useState<number>(170);
  const [weight, setWeight] = useState<number>(70);
  const [waist, setWaist] = useState<number>(80);
  const [hip, setHip] = useState<number>(95);
  const [neck, setNeck] = useState<number>(35);
  const [method, setMethod] = useState<'navy' | 'bmi' | 'waist-hip'>('navy');
  const [results, setResults] = useState<BodyFatResult[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [selectedChart, setSelectedChart] = useState<'categories' | 'composition' | 'progress'>('categories');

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
    if (gender === 'male') {
      return 495 / (1.0324 - 0.19077 * Math.log10(waist - neck) + 0.15456 * Math.log10(height)) - 450;
    } else {
      return 495 / (1.29579 - 0.35004 * Math.log10(waist + hip - neck) + 0.22100 * Math.log10(height)) - 450;
    }
  };

  // Calculate body fat percentage using BMI method
  const calculateBMIBodyFat = (): number => {
    const bmi = weight / Math.pow(height / 100, 2);
    if (gender === 'male') {
      return (1.20 * bmi) + (0.23 * age) - 16.2;
    } else {
      return (1.20 * bmi) + (0.23 * age) - 5.4;
    }
  };

  // Calculate body fat percentage using Waist-to-Hip ratio
  const calculateWaistHipBodyFat = (): number => {
    const whr = waist / hip;
    if (gender === 'male') {
      return whr > 0.9 ? 25 + (whr - 0.9) * 100 : 20 + (whr - 0.8) * 50;
    } else {
      return whr > 0.85 ? 30 + (whr - 0.85) * 100 : 25 + (whr - 0.75) * 50;
    }
  };

  // Get category and risk level
  const getCategoryAndRisk = (percentage: number) => {
    const categories = bodyFatCategories[gender];
    const category = categories.find(cat => percentage >= cat.range[0] && percentage <= cat.range[1]);
    
    let risk = 'Low';
    if (percentage > (gender === 'male' ? 25 : 32)) risk = 'High';
    else if (percentage > (gender === 'male' ? 18 : 25)) risk = 'Moderate';
    
    return { category: category?.category || 'Unknown', risk };
  };

  // Handle calculation
  const handleCalculate = () => {
    let percentage = 0;
    let methodName = '';

    switch (method) {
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
    
    const result: BodyFatResult = {
      method: methodName,
      percentage: Math.round(percentage * 10) / 10,
      category,
      risk,
      timestamp: new Date()
    };

    const newResults = [result, ...results.slice(0, 4)];
    setResults(newResults);
    localStorage.setItem('bodyFatCalculatorHistory', JSON.stringify(newResults));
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

  // Auto-calculate when inputs change
  useEffect(() => {
    if (age > 0 && height > 0 && weight > 0) {
      handleCalculate();
    }
  }, [age, height, weight, waist, hip, neck, gender, method]);

  // Clear history
  const clearHistory = () => {
    setResults([]);
    localStorage.removeItem('bodyFatCalculatorHistory');
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    const currentResult = results[0];
    if (currentResult) {
      const text = `Body Fat: ${currentResult.percentage}% (${currentResult.category}) - ${currentResult.method}`;
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1000);
    }
  };

  // Chart data for body fat categories
  const chartData = bodyFatCategories[gender].map(cat => ({
    category: cat.category,
    range: `${cat.range[0]}-${cat.range[1]}%`,
    color: cat.color,
    description: cat.description,
    healthRisk: cat.healthRisk
  }));

  // Body composition data for pie chart
  const getBodyCompositionData = () => {
    if (results.length === 0) return [];
    const bodyFatPercent = results[0].percentage;
    const leanMassPercent = 100 - bodyFatPercent;
    
    return [
      { name: 'Body Fat', value: bodyFatPercent, color: '#ef4444' },
      { name: 'Lean Mass', value: leanMassPercent, color: '#10b981' }
    ];
  };

  // Progress tracking data
  const getProgressData = () => {
    return results.slice().reverse().map((result, index) => ({
      date: result.timestamp.toLocaleDateString(),
      percentage: result.percentage,
      method: result.method
    }));
  };

  const tool = getToolById("body-fat-percentage-calculator");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Body Fat Percentage Calculator
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Estimate body fat percentage using circumference measurements or BMI-based methods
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
                  min="50"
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
                  onChange={(e) => setWeight(Number(e.target.value))}
                  placeholder="70"
                  className="input input-bordered w-full"
                  min="20"
                  max="500"
                />
              </div>

              {/* Waist */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Waist (cm)</span>
                </label>
                <input
                  type="number"
                  value={waist}
                  onChange={(e) => setWaist(Number(e.target.value))}
                  placeholder="80"
                  className="input input-bordered w-full"
                  min="30"
                  max="200"
                />
              </div>

              {/* Hip */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Hip (cm)</span>
                </label>
                <input
                  type="number"
                  value={hip}
                  onChange={(e) => setHip(Number(e.target.value))}
                  placeholder="95"
                  className="input input-bordered w-full"
                  min="40"
                  max="200"
                />
              </div>

              {/* Neck */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Neck (cm)</span>
                </label>
                <input
                  type="number"
                  value={neck}
                  onChange={(e) => setNeck(Number(e.target.value))}
                  placeholder="35"
                  className="input input-bordered w-full"
                  min="20"
                  max="80"
                />
              </div>

              {/* Method */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Calculation Method</span>
                </label>
                <select
                  value={method}
                  onChange={(e) => setMethod(e.target.value as 'navy' | 'bmi' | 'waist-hip')}
                  className="select select-bordered w-full"
                >
                  <option value="navy">Navy Method (Most Accurate)</option>
                  <option value="bmi">BMI Method</option>
                  <option value="waist-hip">Waist-to-Hip Ratio</option>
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
                    {results[0].percentage}%
                  </div>
                  <div className="text-sm text-base-content/70 mt-1">
                    {results[0].category} • {results[0].method}
                  </div>
                  <div className={`badge badge-${results[0].risk === 'High' ? 'error' : results[0].risk === 'Moderate' ? 'warning' : 'success'} mt-2`}>
                    {results[0].risk} Risk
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
          {/* Chart Selection */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <div className="flex justify-between items-center mb-4">
                <h3 className="card-title text-base">Body Fat Analysis</h3>
                <div className="tabs tabs-boxed">
                  <button
                    className={`tab ${selectedChart === 'categories' ? 'tab-active' : ''}`}
                    onClick={() => setSelectedChart('categories')}
                  >
                    Categories
                  </button>
                  <button
                    className={`tab ${selectedChart === 'composition' ? 'tab-active' : ''}`}
                    onClick={() => setSelectedChart('composition')}
                  >
                    Composition
                  </button>
                  <button
                    className={`tab ${selectedChart === 'progress' ? 'tab-active' : ''}`}
                    onClick={() => setSelectedChart('progress')}
                  >
                    Progress
                  </button>
                </div>
              </div>

              {/* Categories Chart */}
              {selectedChart === 'categories' && (
                <div className="space-y-4">
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="category" />
                        <YAxis />
                        <Tooltip 
                          content={({ active, payload, label }) => {
                            if (active && payload && payload.length) {
                              const data = payload[0].payload;
                              return (
                                <div className="bg-base-300 p-3 rounded-lg border">
                                  <p className="font-bold">{data.category}</p>
                                  <p className="text-sm">{data.range}</p>
                                  <p className="text-sm">{data.description}</p>
                                  <p className="text-sm">Health Risk: {data.healthRisk}</p>
                                </div>
                              );
                            }
                            return null;
                          }}
                        />
                        <Bar dataKey="range" fill="#3b82f6" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                    {chartData.map((cat, index) => (
                      <div key={index} className="flex items-center gap-2 p-2 bg-base-200 rounded">
                        <div className="w-3 h-3 rounded" style={{ backgroundColor: cat.color }}></div>
                        <span className="font-medium">{cat.category}:</span>
                        <span>{cat.range}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Composition Chart */}
              {selectedChart === 'composition' && (
                <div className="space-y-4">
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={getBodyCompositionData()}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={100}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {getBodyCompositionData().map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip 
                          content={({ active, payload }) => {
                            if (active && payload && payload.length) {
                              const data = payload[0].payload;
                              return (
                                <div className="bg-base-300 p-3 rounded-lg border">
                                  <p className="font-bold">{data.name}</p>
                                  <p className="text-sm">{data.value.toFixed(1)}%</p>
                                  <p className="text-sm">
                                    {data.name === 'Body Fat' 
                                      ? `${(data.value * weight / 100).toFixed(1)} kg`
                                      : `${(data.value * weight / 100).toFixed(1)} kg`
                                    }
                                  </p>
                                </div>
                              );
                            }
                            return null;
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  {results.length > 0 && (
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div className="bg-red-100 dark:bg-red-900/20 p-3 rounded">
                        <div className="text-lg font-bold text-red-600 dark:text-red-400">
                          {(results[0].percentage * weight / 100).toFixed(1)} kg
                        </div>
                        <div className="text-sm text-red-600 dark:text-red-400">Body Fat</div>
                      </div>
                      <div className="bg-green-100 dark:bg-green-900/20 p-3 rounded">
                        <div className="text-lg font-bold text-green-600 dark:text-green-400">
                          {((100 - results[0].percentage) * weight / 100).toFixed(1)} kg
                        </div>
                        <div className="text-sm text-green-600 dark:text-green-400">Lean Mass</div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Progress Chart */}
              {selectedChart === 'progress' && (
                <div className="space-y-4">
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={getProgressData()}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <Tooltip 
                          content={({ active, payload, label }) => {
                            if (active && payload && payload.length) {
                              const data = payload[0].payload;
                              return (
                                <div className="bg-base-300 p-3 rounded-lg border">
                                  <p className="font-bold">{data.date}</p>
                                  <p className="text-sm">{data.percentage}% body fat</p>
                                  <p className="text-sm">Method: {data.method}</p>
                                </div>
                              );
                            }
                            return null;
                          }}
                        />
                        <Area 
                          type="monotone" 
                          dataKey="percentage" 
                          stroke="#3b82f6" 
                          fill="#3b82f6" 
                          fillOpacity={0.3} 
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="text-center text-sm text-base-content/70">
                    Track your body fat percentage changes over time
                  </div>
                </div>
              )}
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
                              {result.percentage}% - {result.category}
                            </div>
                            <div className="text-base-content/50 text-xs mt-1">
                              {result.method} • {result.timestamp.toLocaleString()}
                            </div>
                          </div>
                          <div className={`badge badge-${result.risk === 'High' ? 'error' : result.risk === 'Moderate' ? 'warning' : 'success'}`}>
                            {result.risk}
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
          <h3 className="card-title text-base">About Body Fat Percentage</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Body fat percentage is a measure of the total amount of fat mass in your body relative to your total body weight. 
              It's an important health indicator that can help assess fitness levels and health risks.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Calculation Methods:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Navy Method:</strong> Uses body circumference measurements for accurate estimation</li>
                  <li>• <strong>BMI Method:</strong> Estimates body fat based on BMI and age</li>
                  <li>• <strong>Waist-to-Hip Ratio:</strong> Uses waist and hip measurements for estimation</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Health Implications:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Essential Fat:</strong> Minimum required for basic physiological functions</li>
                  <li>• <strong>Athletes:</strong> Optimal for athletic performance</li>
                  <li>• <strong>Fitness:</strong> Good for general health and fitness</li>
                  <li>• <strong>Average:</strong> Typical for general population</li>
                  <li>• <strong>Obese:</strong> Associated with health risks</li>
                </ul>
              </div>
            </div>
            <div className="bg-base-200 p-3 rounded-lg">
              <h4 className="font-medium mb-2">Important Notes:</h4>
              <ul className="space-y-1 text-xs">
                <li>• These calculations provide estimates and may not be 100% accurate</li>
                <li>• For precise measurements, consult with healthcare professionals</li>
                <li>• Body fat percentage varies by age, gender, and fitness level</li>
                <li>• Regular monitoring can help track fitness progress</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BodyFatPercentageCalculator; 