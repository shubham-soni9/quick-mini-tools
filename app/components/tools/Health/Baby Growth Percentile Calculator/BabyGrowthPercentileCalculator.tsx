"use client";

import React, { useState, useEffect } from 'react';
import { getToolById } from "@/app/components/tools-categories";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface GrowthResult {
  age: number;
  weight: number;
  height: number;
  headCircumference: number;
  weightPercentile: number;
  heightPercentile: number;
  headPercentile: number;
  bmi: number;
  bmiPercentile: number;
  growthStatus: string;
  recommendations: string[];
  timestamp: Date;
}

const BabyGrowthPercentileCalculator: React.FC = () => {
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [age, setAge] = useState<number>(12);
  const [weight, setWeight] = useState<number>(8.5);
  const [height, setHeight] = useState<number>(75);
  const [headCircumference, setHeadCircumference] = useState<number>(45);
  const [result, setResult] = useState<GrowthResult | null>(null);
  const [history, setHistory] = useState<GrowthResult[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [copied, setCopied] = useState<null | "summary" | "percentiles">(null);

  // Simplified percentile calculation (in real app, would use WHO growth charts)
  const calculatePercentile = (value: number, age: number, gender: 'male' | 'female', type: 'weight' | 'height' | 'head'): number => {
    // Simplified growth curves based on WHO standards
    const curves = {
      male: {
        weight: { mean: 8.5 + (age * 0.5), sd: 1.2 },
        height: { mean: 75 + (age * 0.8), sd: 3.0 },
        head: { mean: 45 + (age * 0.2), sd: 1.5 }
      },
      female: {
        weight: { mean: 8.0 + (age * 0.45), sd: 1.1 },
        height: { mean: 73 + (age * 0.75), sd: 2.8 },
        head: { mean: 44 + (age * 0.18), sd: 1.4 }
      }
    };

    const curve = curves[gender][type];
    const zScore = (value - curve.mean) / curve.sd;
    
    // Convert Z-score to percentile (simplified)
    const percentile = 50 + (zScore * 34.13);
    return Math.max(1, Math.min(99, Math.round(percentile)));
  };

  const calculateGrowth = (): GrowthResult => {
    const weightPercentile = calculatePercentile(weight, age, gender, 'weight');
    const heightPercentile = calculatePercentile(height, age, gender, 'height');
    const headPercentile = calculatePercentile(headCircumference, age, gender, 'head');
    
    const bmi = weight / Math.pow(height / 100, 2);
    const bmiPercentile = calculatePercentile(bmi, age, gender, 'weight'); // Simplified

    let growthStatus = 'Normal';
    let recommendations: string[] = [];

    // Determine growth status
    if (weightPercentile < 5 || heightPercentile < 5) {
      growthStatus = 'Underweight/Short';
      recommendations.push('Consult pediatrician for growth assessment');
      recommendations.push('Monitor feeding and nutrition intake');
      recommendations.push('Consider nutritional supplements if advised');
    } else if (weightPercentile > 95 || bmiPercentile > 95) {
      growthStatus = 'Overweight';
      recommendations.push('Consult pediatrician for weight management');
      recommendations.push('Focus on healthy feeding practices');
      recommendations.push('Encourage physical activity appropriate for age');
    } else if (weightPercentile < 10 || heightPercentile < 10) {
      growthStatus = 'Below Average';
      recommendations.push('Monitor growth patterns closely');
      recommendations.push('Ensure adequate nutrition and feeding');
      recommendations.push('Regular pediatric check-ups recommended');
    } else if (weightPercentile > 90 || heightPercentile > 90) {
      growthStatus = 'Above Average';
      recommendations.push('Monitor for rapid growth patterns');
      recommendations.push('Ensure balanced nutrition');
      recommendations.push('Regular pediatric monitoring');
    } else {
      growthStatus = 'Normal';
      recommendations.push('Continue current feeding and care routine');
      recommendations.push('Maintain regular pediatric check-ups');
      recommendations.push('Monitor for consistent growth patterns');
    }

    return {
      age,
      weight,
      height,
      headCircumference,
      weightPercentile,
      heightPercentile,
      headPercentile,
      bmi: Math.round(bmi * 100) / 100,
      bmiPercentile,
      growthStatus,
      recommendations,
      timestamp: new Date()
    };
  };

  useEffect(() => {
    const newResult = calculateGrowth();
    setResult(newResult);
  }, [gender, age, weight, height, headCircumference]);

  useEffect(() => {
    const savedHistory = localStorage.getItem('babyGrowthHistory');
    if (savedHistory) {
      try {
        const parsed = JSON.parse(savedHistory);
        setHistory(parsed.map((item: any) => ({
          ...item,
          timestamp: new Date(item.timestamp)
        })));
      } catch (error) {
        console.error('Failed to load history');
      }
    }
  }, []);

  const addToHistory = () => {
    if (result) {
      const newHistory = [result, ...history.slice(0, 9)];
      setHistory(newHistory);
      localStorage.setItem('babyGrowthHistory', JSON.stringify(newHistory));
    }
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('babyGrowthHistory');
  };

  const copyToClipboard = (type: "summary" | "percentiles") => {
    if (!result) return;
    
    let text = '';
    if (type === "summary") {
      text = `Baby Growth Percentile Calculator Summary\n\nAge: ${result.age} months\nGender: ${gender}\nWeight: ${result.weight} kg (${result.weightPercentile}th percentile)\nHeight: ${result.height} cm (${result.heightPercentile}th percentile)\nHead Circumference: ${result.headCircumference} cm (${result.headPercentile}th percentile)\nBMI: ${result.bmi} (${result.bmiPercentile}th percentile)\n\nGrowth Status: ${result.growthStatus}`;
    } else {
      text = `Weight: ${result.weightPercentile}th percentile\nHeight: ${result.heightPercentile}th percentile\nHead: ${result.headPercentile}th percentile`;
    }
    
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  const quickExamples = [
    { age: 6, weight: 7.2, height: 67, head: 43, description: '6 months' },
    { age: 12, weight: 9.5, height: 75, head: 46, description: '12 months' },
    { age: 18, weight: 11.2, height: 82, head: 47, description: '18 months' },
    { age: 24, weight: 12.5, height: 87, head: 48, description: '24 months' }
  ];

  const handleQuickExample = (example: typeof quickExamples[0]) => {
    setAge(example.age);
    setWeight(example.weight);
    setHeight(example.height);
    setHeadCircumference(example.head);
  };

  const chartData = result ? [
    { name: 'Weight', value: result.weightPercentile, target: 50 },
    { name: 'Height', value: result.heightPercentile, target: 50 },
    { name: 'Head', value: result.headPercentile, target: 50 }
  ] : [];

  const tool = getToolById("baby-growth-percentile-calculator");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Baby Growth Percentile Calculator
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Track baby's height and weight percentiles using manual data input
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Age (months)</span>
                </label>
                <input
                  type="number"
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="input input-bordered w-full"
                  min="0"
                  max="60"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Weight (kg)</span>
                </label>
                <input
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                  className="input input-bordered w-full"
                  min="1"
                  max="30"
                  step="0.1"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Height (cm)</span>
                </label>
                <input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="input input-bordered w-full"
                  min="30"
                  max="120"
                  step="0.5"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Head Circumference (cm)</span>
                </label>
                <input
                  type="number"
                  value={headCircumference}
                  onChange={(e) => setHeadCircumference(Number(e.target.value))}
                  className="input input-bordered w-full"
                  min="30"
                  max="60"
                  step="0.1"
                />
              </div>
            </div>

            <div className="divider"></div>
            
            {result && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-base-200 p-3 rounded-lg text-center">
                    <div className="text-sm font-medium text-base-content/70">Weight Percentile</div>
                    <div className="text-2xl font-bold text-base-content">{result.weightPercentile}th</div>
                    <div className="text-xs text-base-content/50">{result.weight} kg</div>
                  </div>
                  <div className="bg-base-200 p-3 rounded-lg text-center">
                    <div className="text-sm font-medium text-base-content/70">Height Percentile</div>
                    <div className="text-2xl font-bold text-base-content">{result.heightPercentile}th</div>
                    <div className="text-xs text-base-content/50">{result.height} cm</div>
                  </div>
                  <div className="bg-base-200 p-3 rounded-lg text-center">
                    <div className="text-sm font-medium text-base-content/70">Head Percentile</div>
                    <div className="text-2xl font-bold text-base-content">{result.headPercentile}th</div>
                    <div className="text-xs text-base-content/50">{result.headCircumference} cm</div>
                  </div>
                </div>

                <div className="bg-base-200 p-4 rounded-lg">
                  <div className="text-center">
                    <div className="text-lg font-semibold text-base-content">Growth Status: {result.growthStatus}</div>
                    <div className="text-sm text-base-content/70 mt-1">BMI: {result.bmi} ({result.bmiPercentile}th percentile)</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-medium text-base-content">Recommendations:</h4>
                  <ul className="space-y-1">
                    {result.recommendations.map((rec, index) => (
                      <li key={index} className="text-sm text-base-content/80">• {rec}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => copyToClipboard("summary")}
                    className="btn btn-outline btn-sm flex-1"
                  >
                    {copied === "summary" ? "Copied!" : "Copy Summary"}
                  </button>
                  <button
                    onClick={() => copyToClipboard("percentiles")}
                    className="btn btn-outline btn-sm flex-1"
                  >
                    {copied === "percentiles" ? "Copied!" : "Copy Percentiles"}
                  </button>
                </div>
              </div>
            )}

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Quick Examples</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {quickExamples.map((example, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickExample(example)}
                    className="btn btn-outline btn-xs"
                  >
                    {example.description}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        <div className="space-y-3 flex-1">
          {result && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Percentile Comparison</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="target" fill="#10b981" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <div className="flex justify-between items-center mb-4">
                <h3 className="card-title text-base">Growth History</h3>
                <div className="space-x-2">
                  <button
                    onClick={() => setShowHistory(!showHistory)}
                    className="btn btn-xs btn-outline"
                  >
                    {showHistory ? 'Hide' : 'Show'} History
                  </button>
                  {history.length > 0 && (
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
                  {history.length === 0 ? (
                    <p className="text-base-content/50 text-sm">No growth history yet.</p>
                  ) : (
                    history.map((item, index) => (
                      <div key={index} className="bg-base-200 p-3 rounded-lg text-sm">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="font-medium">{item.age} months: {item.growthStatus}</div>
                            <div className="text-base-content/70 text-xs mt-1">
                              W: {item.weightPercentile}th • H: {item.heightPercentile}th • {item.timestamp.toLocaleString()}
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              setGender(gender);
                              setAge(item.age);
                              setWeight(item.weight);
                              setHeight(item.height);
                              setHeadCircumference(item.headCircumference);
                            }}
                            className="ml-2 btn btn-xs btn-ghost"
                          >
                            Use
                          </button>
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

      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About Baby Growth Percentiles</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Growth percentiles compare your baby's measurements to other children of the same age and gender. 
              They help track development and identify potential growth concerns.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Percentile Ranges:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>1-5th:</strong> Very low (consult pediatrician)</li>
                  <li>• <strong>5-10th:</strong> Low (monitor closely)</li>
                  <li>• <strong>10-25th:</strong> Below average</li>
                  <li>• <strong>25-75th:</strong> Average (normal range)</li>
                  <li>• <strong>75-90th:</strong> Above average</li>
                  <li>• <strong>90-95th:</strong> High (monitor)</li>
                  <li>• <strong>95-99th:</strong> Very high (consult pediatrician)</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Growth Monitoring:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Track consistent growth patterns over time</li>
                  <li>• Sudden changes may indicate health issues</li>
                  <li>• Consider genetic and environmental factors</li>
                  <li>• Regular pediatric check-ups are essential</li>
                </ul>
              </div>
            </div>
            <div className="bg-base-200 p-3 rounded-lg">
              <h4 className="font-medium mb-2">Medical Disclaimer:</h4>
              <ul className="space-y-1 text-xs">
                <li>• This calculator provides estimates for educational purposes only</li>
                <li>• Always consult pediatricians for medical advice</li>
                <li>• Individual growth patterns may vary significantly</li>
                <li>• Use WHO or CDC growth charts for clinical assessment</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BabyGrowthPercentileCalculator; 