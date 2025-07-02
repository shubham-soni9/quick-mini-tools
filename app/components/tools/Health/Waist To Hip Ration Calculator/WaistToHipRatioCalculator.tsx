"use client";

import React, { useState, useEffect } from 'react';
import { getToolById } from "@/app/components/tools-categories";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface WHRResult {
  ratio: number;
  category: string;
  risk: string;
  healthStatus: string;
  bodyShape: string;
  timestamp: Date;
}

const WaistToHipRatioCalculator: React.FC = () => {
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [age, setAge] = useState<number>(30);
  const [waist, setWaist] = useState<number>(80);
  const [hip, setHip] = useState<number>(95);
  const [results, setResults] = useState<WHRResult[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  // WHR categories and risk levels
  const whrCategories = {
    male: [
      { range: [0, 0.85], category: 'Very Low', risk: 'Low', color: '#10b981' },
      { range: [0.85, 0.9], category: 'Low', risk: 'Low', color: '#3b82f6' },
      { range: [0.9, 0.95], category: 'Moderate', risk: 'Moderate', color: '#f59e0b' },
      { range: [0.95, 1], category: 'High', risk: 'High', color: '#ef4444' },
      { range: [1, 2], category: 'Very High', risk: 'Very High', color: '#dc2626' }
    ],
    female: [
      { range: [0, 0.75], category: 'Very Low', risk: 'Low', color: '#10b981' },
      { range: [0.75, 0.8], category: 'Low', risk: 'Low', color: '#3b82f6' },
      { range: [0.8, 0.85], category: 'Moderate', risk: 'Moderate', color: '#f59e0b' },
      { range: [0.85, 0.9], category: 'High', risk: 'High', color: '#ef4444' },
      { range: [0.9, 2], category: 'Very High', risk: 'Very High', color: '#dc2626' }
    ]
  };

  // Calculate WHR and get category
  const calculateWHR = (): WHRResult => {
    const ratio = waist / hip;
    const categories = whrCategories[gender];
    const category = categories.find(cat => ratio >= cat.range[0] && ratio <= cat.range[1]);
    
    let healthStatus = 'Excellent';
    let bodyShape = '';
    
    if (gender === 'male') {
      if (ratio > 1) {
        healthStatus = 'Poor';
        bodyShape = 'Apple Shape (High Risk)';
      } else if (ratio > 0.95) {
        healthStatus = 'Fair';
        bodyShape = 'Apple Shape (Moderate Risk)';
      } else if (ratio > 0.9) {
        healthStatus = 'Good';
        bodyShape = 'Apple Shape (Low Risk)';
      } else {
        healthStatus = 'Excellent';
        bodyShape = 'Pear Shape (Healthy)';
      }
    } else {
      if (ratio > 0.9) {
        healthStatus = 'Poor';
        bodyShape = 'Apple Shape (High Risk)';
      } else if (ratio > 0.85) {
        healthStatus = 'Fair';
        bodyShape = 'Apple Shape (Moderate Risk)';
      } else if (ratio > 0.8) {
        healthStatus = 'Good';
        bodyShape = 'Apple Shape (Low Risk)';
      } else {
        healthStatus = 'Excellent';
        bodyShape = 'Pear Shape (Healthy)';
      }
    }
    
    return {
      ratio: Math.round(ratio * 1000) / 1000,
      category: category?.category || 'Unknown',
      risk: category?.risk || 'Unknown',
      healthStatus,
      bodyShape,
      timestamp: new Date()
    };
  };

  // Handle calculation
  const handleCalculate = () => {
    if (waist > 0 && hip > 0) {
      const result = calculateWHR();
      const newResults = [result, ...results.slice(0, 4)];
      setResults(newResults);
      localStorage.setItem('waistToHipRatioHistory', JSON.stringify(newResults));
    }
  };

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('waistToHipRatioHistory');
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
    if (waist > 0 && hip > 0) {
      handleCalculate();
    }
  }, [waist, hip, gender, age]);

  // Clear history
  const clearHistory = () => {
    setResults([]);
    localStorage.removeItem('waistToHipRatioHistory');
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    const currentResult = results[0];
    if (currentResult) {
      const text = `WHR: ${currentResult.ratio} (${currentResult.category} risk) - ${currentResult.bodyShape}`;
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1000);
    }
  };

  // Chart data for WHR categories
  const chartData = whrCategories[gender].map(cat => ({
    category: cat.category,
    range: `${cat.range[0]}-${cat.range[1]}`,
    color: cat.color
  }));

  // Risk level data for visualization
  const riskData = results.length > 0 ? [
    { level: 'Current WHR', value: results[0].ratio, color: '#3b82f6' },
    { level: 'Healthy Limit', value: gender === 'male' ? 0.9 : 0.8, color: '#10b981' }
  ] : [];

  const tool = getToolById("waist-to-hip-ratio-calculator");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Waist-to-Hip Ratio Calculator
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Evaluate abdominal fat distribution and cardiovascular health risk assessment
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
                    {results[0].ratio}
                  </div>
                  <div className="text-sm text-base-content/70 mt-1">
                    {results[0].bodyShape} • {results[0].healthStatus} Health
                  </div>
                  <div className={`badge badge-${results[0].risk === 'Very High' || results[0].risk === 'High' ? 'error' : results[0].risk === 'Moderate' ? 'warning' : 'success'} mt-2`}>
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

            {/* Quick Reference */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Healthy Limits</span>
              </label>
              <div className="bg-base-200 p-3 rounded-lg text-xs">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <strong>Men:</strong> &lt; 0.9 (Apple shape risk above 0.9)
                  </div>
                  <div>
                    <strong>Women:</strong> &lt; 0.8 (Apple shape risk above 0.8)
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          {/* Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">WHR Risk Categories</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="category" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="range" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Risk Comparison */}
          {results.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Risk Comparison</h3>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={riskData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="level" />
                      <YAxis />
                      <Tooltip formatter={(value) => [
                        typeof value === 'number' ? value.toFixed(3) : String(value),
                        'WHR']}
                      />
                      <Bar dataKey="value" fill="#3b82f6" />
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
                              {result.ratio}
                            </div>
                            <div className="text-base-content/50 text-xs mt-1">
                              {result.bodyShape} • {result.healthStatus}
                            </div>
                            <div className="text-base-content/40 text-xs">
                              {result.timestamp.toLocaleString()}
                            </div>
                          </div>
                          <div className={`badge badge-${result.risk === 'Very High' || result.risk === 'High' ? 'error' : result.risk === 'Moderate' ? 'warning' : 'success'}`}>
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
          <h3 className="card-title text-base">About Waist-to-Hip Ratio</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Waist-to-Hip Ratio (WHR) measures the proportion of fat stored around your waist compared to your hips. 
              It's a key indicator of body fat distribution and cardiovascular health risk.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Body Shape Types:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Apple Shape:</strong> Fat stored around waist (higher WHR)</li>
                  <li>• <strong>Pear Shape:</strong> Fat stored around hips (lower WHR)</li>
                  <li>• <strong>Health Risk:</strong> Apple shape associated with higher risk</li>
                  <li>• <strong>Metabolic Health:</strong> WHR predicts metabolic syndrome</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Measurement Guidelines:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Waist:</strong> Measure at narrowest point or navel level</li>
                  <li>• <strong>Hip:</strong> Measure at widest point of buttocks</li>
                  <li>• <strong>Healthy Limits:</strong> Men &lt; 0.9, Women &lt; 0.8</li>
                  <li>• <strong>Accuracy:</strong> More reliable than BMI for health risk</li>
                </ul>
              </div>
            </div>
            <div className="bg-base-200 p-3 rounded-lg">
              <h4 className="font-medium mb-2">Health Implications:</h4>
              <ul className="space-y-1 text-xs">
                <li>• Higher WHR linked to increased cardiovascular disease risk</li>
                <li>• Associated with type 2 diabetes and metabolic syndrome</li>
                <li>• Better predictor of health outcomes than total body weight</li>
                <li>• Used in clinical settings for health risk assessment</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WaistToHipRatioCalculator; 