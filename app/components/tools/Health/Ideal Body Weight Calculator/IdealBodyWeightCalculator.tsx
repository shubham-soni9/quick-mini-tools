"use client";

import React, { useState, useEffect } from 'react';
import { getToolById } from "@/app/components/tools-categories";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface IdealWeightResult {
  method: string;
  minWeight: number;
  maxWeight: number;
  recommendedWeight: number;
  bmiRange: string;
  timestamp: Date;
}

const IdealBodyWeightCalculator: React.FC = () => {
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [height, setHeight] = useState<number>(170);
  const [frameSize, setFrameSize] = useState<'small' | 'medium' | 'large'>('medium');
  const [age, setAge] = useState<number>(30);
  const [method, setMethod] = useState<'devine' | 'robinson' | 'miller' | 'hamwi'>('devine');
  const [results, setResults] = useState<IdealWeightResult[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  // Calculate ideal body weight using different formulas
  const calculateIdealWeight = () => {
    const heightInInches = height / 2.54;
    let baseWeight = 0;
    let methodName = '';

    switch (method) {
      case 'devine':
        if (gender === 'male') {
          baseWeight = 50 + (2.3 * (heightInInches - 60));
        } else {
          baseWeight = 45.5 + (2.3 * (heightInInches - 60));
        }
        methodName = 'Devine Formula';
        break;
      case 'robinson':
        if (gender === 'male') {
          baseWeight = 52 + (1.9 * (heightInInches - 60));
        } else {
          baseWeight = 49 + (1.7 * (heightInInches - 60));
        }
        methodName = 'Robinson Formula';
        break;
      case 'miller':
        if (gender === 'male') {
          baseWeight = 56.2 + (1.41 * (heightInInches - 60));
        } else {
          baseWeight = 53.1 + (1.36 * (heightInInches - 60));
        }
        methodName = 'Miller Formula';
        break;
      case 'hamwi':
        if (gender === 'male') {
          baseWeight = 48 + (2.7 * (heightInInches - 60));
        } else {
          baseWeight = 45.5 + (2.2 * (heightInInches - 60));
        }
        methodName = 'Hamwi Formula';
        break;
    }

    // Apply frame size adjustments
    let frameAdjustment = 0;
    switch (frameSize) {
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
    const heightInMeters = height / 100;
    const minBMI = (minWeight * 0.453592) / (heightInMeters * heightInMeters);
    const maxBMI = (maxWeight * 0.453592) / (heightInMeters * heightInMeters);

    return {
      method: methodName,
      minWeight,
      maxWeight,
      recommendedWeight,
      bmiRange: `${minBMI.toFixed(1)} - ${maxBMI.toFixed(1)}`,
      timestamp: new Date()
    };
  };

  // Handle calculation
  const handleCalculate = () => {
    if (height > 0) {
      const result = calculateIdealWeight();
      const newResults = [result, ...results.slice(0, 4)];
      setResults(newResults);
      localStorage.setItem('idealBodyWeightHistory', JSON.stringify(newResults));
    }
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

  // Auto-calculate when inputs change
  useEffect(() => {
    if (height > 0) {
      handleCalculate();
    }
  }, [height, gender, frameSize, method]);

  // Clear history
  const clearHistory = () => {
    setResults([]);
    localStorage.removeItem('idealBodyWeightHistory');
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    const currentResult = results[0];
    if (currentResult) {
      const text = `Ideal Weight: ${currentResult.recommendedWeight} lbs (${currentResult.minWeight}-${currentResult.maxWeight} lbs) - ${currentResult.method}`;
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1000);
    }
  };

  // Chart data for weight range visualization
  const chartData = results.length > 0 ? [
    { category: 'Minimum', weight: results[0].minWeight, color: '#10b981' },
    { category: 'Recommended', weight: results[0].recommendedWeight, color: '#3b82f6' },
    { category: 'Maximum', weight: results[0].maxWeight, color: '#f59e0b' }
  ] : [];

  const tool = getToolById("ideal-body-weight-calculator");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Ideal Body Weight Calculator
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Calculate suggested healthy weight range based on height, gender, and body frame size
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

              {/* Frame Size */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Body Frame Size</span>
                </label>
                <select
                  value={frameSize}
                  onChange={(e) => setFrameSize(e.target.value as 'small' | 'medium' | 'large')}
                  className="select select-bordered w-full"
                >
                  <option value="small">Small Frame</option>
                  <option value="medium">Medium Frame</option>
                  <option value="large">Large Frame</option>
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

              {/* Method */}
              <div className="form-control md:col-span-2">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Calculation Method</span>
                </label>
                <select
                  value={method}
                  onChange={(e) => setMethod(e.target.value as 'devine' | 'robinson' | 'miller' | 'hamwi')}
                  className="select select-bordered w-full"
                >
                  <option value="devine">Devine Formula (Most Common)</option>
                  <option value="robinson">Robinson Formula</option>
                  <option value="miller">Miller Formula</option>
                  <option value="hamwi">Hamwi Formula</option>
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
                    {results[0].recommendedWeight} lbs
                  </div>
                  <div className="text-sm text-base-content/70 mt-1">
                    Range: {results[0].minWeight} - {results[0].maxWeight} lbs
                  </div>
                  <div className="text-xs text-base-content/60 mt-1">
                    BMI Range: {results[0].bmiRange} • {results[0].method}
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
          {results.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Weight Range Visualization</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="category" />
                      <YAxis />
                      <Tooltip formatter={(value) => [`${value} lbs`, 'Weight']} />
                      <Bar dataKey="weight" fill="#3b82f6" />
                    </BarChart>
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
                              {result.recommendedWeight} lbs
                            </div>
                            <div className="text-base-content/50 text-xs mt-1">
                              {result.minWeight}-{result.maxWeight} lbs • {result.method}
                            </div>
                            <div className="text-base-content/40 text-xs">
                              {result.timestamp.toLocaleString()}
                            </div>
                          </div>
                          <div className="badge badge-info">
                            {result.bmiRange}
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