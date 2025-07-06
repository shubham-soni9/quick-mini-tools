"use client";

import React, { useState, useEffect } from 'react';
import { getToolById } from "@/app/components/tools-categories";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface WHRResult {
  ratio: number;
  category: string;
  risk: string;
  healthStatus: string;
  timestamp: Date;
}

const WaistToHeightRatioCalculator: React.FC = () => {
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [age, setAge] = useState<number>(30);
  const [height, setHeight] = useState<number>(170);
  const [waist, setWaist] = useState<number>(80);
  const [results, setResults] = useState<WHRResult[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  // WHR categories and risk levels
  const whrCategories = {
    male: [
      { range: [0, 0.35], category: 'Very Low', risk: 'Low', color: '#10b981' },
      { range: [0.35, 0.43], category: 'Low', risk: 'Low', color: '#3b82f6' },
      { range: [0.43, 0.52], category: 'Moderate', risk: 'Moderate', color: '#f59e0b' },
      { range: [0.52, 0.57], category: 'High', risk: 'High', color: '#ef4444' },
      { range: [0.57, 1], category: 'Very High', risk: 'Very High', color: '#dc2626' }
    ],
    female: [
      { range: [0, 0.35], category: 'Very Low', risk: 'Low', color: '#10b981' },
      { range: [0.35, 0.42], category: 'Low', risk: 'Low', color: '#3b82f6' },
      { range: [0.42, 0.48], category: 'Moderate', risk: 'Moderate', color: '#f59e0b' },
      { range: [0.48, 0.53], category: 'High', risk: 'High', color: '#ef4444' },
      { range: [0.53, 1], category: 'Very High', risk: 'Very High', color: '#dc2626' }
    ]
  };

  // Calculate WHR and get category
  const calculateWHR = (): WHRResult => {
    const ratio = waist / height;
    const categories = whrCategories[gender];
    const category = categories.find(cat => ratio >= cat.range[0] && ratio <= cat.range[1]);
    
    let healthStatus = 'Excellent';
    if (ratio > (gender === 'male' ? 0.57 : 0.53)) healthStatus = 'Poor';
    else if (ratio > (gender === 'male' ? 0.52 : 0.48)) healthStatus = 'Fair';
    else if (ratio > (gender === 'male' ? 0.43 : 0.42)) healthStatus = 'Good';
    else if (ratio > 0.35) healthStatus = 'Very Good';
    
    return {
      ratio: Math.round(ratio * 1000) / 1000,
      category: category?.category || 'Unknown',
      risk: category?.risk || 'Unknown',
      healthStatus,
      timestamp: new Date()
    };
  };

  // Handle calculation
  const handleCalculate = () => {
    if (height > 0 && waist > 0) {
      const result = calculateWHR();
      const newResults = [result, ...results.slice(0, 4)];
      setResults(newResults);
      localStorage.setItem('waistToHeightRatioHistory', JSON.stringify(newResults));
    }
  };

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('waistToHeightRatioHistory');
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
    if (height > 0 && waist > 0) {
      handleCalculate();
    }
  }, [height, waist, gender, age]);

  // Clear history
  const clearHistory = () => {
    setResults([]);
    localStorage.removeItem('waistToHeightRatioHistory');
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    const currentResult = results[0];
    if (currentResult) {
      const text = `WHR: ${currentResult.ratio} (${currentResult.category} risk) - ${currentResult.healthStatus} health`;
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1000);
    }
  };

  // Chart data for WHR categories
  const chartData = whrCategories[gender].map(cat => ({
    category: cat.category,
    range: `${(cat.range[0] * 100).toFixed(0)}-${(cat.range[1] * 100).toFixed(0)}%`,
    color: cat.color
  }));

  // Risk level data for visualization
  const riskData = results.length > 0 ? [
    { level: 'Current WHR', value: results[0].ratio * 100, color: '#3b82f6' },
    { level: 'Healthy Limit', value: (gender === 'male' ? 0.52 : 0.48) * 100, color: '#10b981' }
  ] : [];

  const tool = getToolById("waist-to-height-ratio-calculator");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Waist-to-Height Ratio Calculator
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Assess fat distribution and health risk using waist circumference relative to height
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
                    {(results[0].ratio * 100).toFixed(1)}%
                  </div>
                  <div className="text-sm text-base-content/70 mt-1">
                    {results[0].category} Risk • {results[0].healthStatus} Health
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
                    <strong>Men:</strong> &lt; 52% (0.52)
                  </div>
                  <div>
                    <strong>Women:</strong> &lt; 48% (0.48)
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
                        typeof value === 'number' ? `${value.toFixed(1)}%` : `${value}%`,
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
                              {(result.ratio * 100).toFixed(1)}%
                            </div>
                            <div className="text-base-content/50 text-xs mt-1">
                              {result.category} • {result.healthStatus}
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
          <h3 className="card-title text-base">About Waist-to-Height Ratio</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Waist-to-Height Ratio (WHR) is a simple measure that compares your waist circumference to your height. 
              It's considered a better indicator of health risk than BMI because it accounts for fat distribution.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Health Implications:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Abdominal Fat:</strong> WHR specifically measures central obesity</li>
                  <li>• <strong>Cardiovascular Risk:</strong> Higher WHR linked to heart disease</li>
                  <li>• <strong>Diabetes Risk:</strong> Associated with insulin resistance</li>
                  <li>• <strong>Metabolic Syndrome:</strong> Indicator of metabolic health</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Measurement Guidelines:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Waist:</strong> Measure at narrowest point or at navel level</li>
                  <li>• <strong>Height:</strong> Use barefoot standing height</li>
                  <li>• <strong>Healthy Limits:</strong> Men &lt; 0.52, Women &lt; 0.48</li>
                  <li>• <strong>Accuracy:</strong> More reliable than BMI for health assessment</li>
                </ul>
              </div>
            </div>
            <div className="bg-base-200 p-3 rounded-lg">
              <h4 className="font-medium mb-2">Advantages over BMI:</h4>
              <ul className="space-y-1 text-xs">
                <li>• Accounts for fat distribution (not just total weight)</li>
                <li>• Better predictor of cardiovascular disease risk</li>
                <li>• Applicable across different ethnicities and ages</li>
                <li>• Simple to measure and calculate</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WaistToHeightRatioCalculator; 