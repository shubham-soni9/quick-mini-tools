"use client";

import React, { useState, useEffect } from 'react';
import { getToolById } from "@/app/components/tools-categories";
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
import CurrencySelector from '@/app/components/CurrencySelector';
import { getCurrencySymbol } from '@/app/components/utils/currencyUtils';

interface WHRResult {
  ratio: number;
  category: string;
  risk: string;
  healthStatus: string;
  bodyShape: string;
  timestamp: Date;
}

interface WHRDetails {
  gender: 'male' | 'female';
  age: number;
  waist: number;
  hip: number;
  ratio: number;
  category: string;
  risk: string;
  healthStatus: string;
  bodyShape: string;
  riskScore: number;
  healthyLimit: number;
}

const WaistToHipRatioCalculator: React.FC = () => {
  const [whrDetails, setWhrDetails] = useState<WHRDetails>({
    gender: 'male',
    age: 30,
    waist: 80,
    hip: 95,
    ratio: 0,
    category: '',
    risk: '',
    healthStatus: '',
    bodyShape: '',
    riskScore: 0,
    healthyLimit: 0.9
  });

  const [results, setResults] = useState<WHRResult[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'details'>(null);
  const [activeChart, setActiveChart] = useState<'breakdown' | 'risk' | 'comparison' | 'trend'>('breakdown');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState('INR');

  // WHR categories and risk levels
  const whrCategories = {
    male: [
      { range: [0, 0.85], category: 'Very Low', risk: 'Low', color: '#10b981', score: 1 },
      { range: [0.85, 0.9], category: 'Low', risk: 'Low', color: '#3b82f6', score: 2 },
      { range: [0.9, 0.95], category: 'Moderate', risk: 'Moderate', color: '#f59e0b', score: 3 },
      { range: [0.95, 1], category: 'High', risk: 'High', color: '#ef4444', score: 4 },
      { range: [1, 2], category: 'Very High', risk: 'Very High', color: '#dc2626', score: 5 }
    ],
    female: [
      { range: [0, 0.75], category: 'Very Low', risk: 'Low', color: '#10b981', score: 1 },
      { range: [0.75, 0.8], category: 'Low', risk: 'Low', color: '#3b82f6', score: 2 },
      { range: [0.8, 0.85], category: 'Moderate', risk: 'Moderate', color: '#f59e0b', score: 3 },
      { range: [0.85, 0.9], category: 'High', risk: 'High', color: '#ef4444', score: 4 },
      { range: [0.9, 2], category: 'Very High', risk: 'Very High', color: '#dc2626', score: 5 }
    ]
  };

  // Calculate WHR and get category
  const calculateWHRDetails = (): WHRDetails => {
    const ratio = whrDetails.waist / whrDetails.hip;
    const categories = whrCategories[whrDetails.gender];
    const category = categories.find(cat => ratio >= cat.range[0] && ratio <= cat.range[1]);
    const healthyLimit = whrDetails.gender === 'male' ? 0.9 : 0.8;
    
    let healthStatus = 'Excellent';
    let bodyShape = '';
    let riskScore = 1;
    
    if (whrDetails.gender === 'male') {
      if (ratio > 1) {
        healthStatus = 'Poor';
        bodyShape = 'Apple Shape (High Risk)';
        riskScore = 5;
      } else if (ratio > 0.95) {
        healthStatus = 'Fair';
        bodyShape = 'Apple Shape (Moderate Risk)';
        riskScore = 4;
      } else if (ratio > 0.9) {
        healthStatus = 'Good';
        bodyShape = 'Apple Shape (Low Risk)';
        riskScore = 3;
      } else {
        healthStatus = 'Excellent';
        bodyShape = 'Pear Shape (Healthy)';
        riskScore = ratio > 0.85 ? 2 : 1;
      }
    } else {
      if (ratio > 0.9) {
        healthStatus = 'Poor';
        bodyShape = 'Apple Shape (High Risk)';
        riskScore = 5;
      } else if (ratio > 0.85) {
        healthStatus = 'Fair';
        bodyShape = 'Apple Shape (Moderate Risk)';
        riskScore = 4;
      } else if (ratio > 0.8) {
        healthStatus = 'Good';
        bodyShape = 'Apple Shape (Low Risk)';
        riskScore = 3;
      } else {
        healthStatus = 'Excellent';
        bodyShape = 'Pear Shape (Healthy)';
        riskScore = ratio > 0.75 ? 2 : 1;
      }
    }
    
    return {
      ...whrDetails,
      ratio: Math.round(ratio * 1000) / 1000,
      category: category?.category || 'Unknown',
      risk: category?.risk || 'Unknown',
      healthStatus,
      bodyShape,
      riskScore,
      healthyLimit
    };
  };

  // Process WHR calculation
  const calculateWHR = () => {
    if (whrDetails.waist > 0 && whrDetails.hip > 0) {
      const result = calculateWHRDetails();
      setWhrDetails(result);
      
      const whrResult: WHRResult = {
        ratio: result.ratio,
        category: result.category,
        risk: result.risk,
        healthStatus: result.healthStatus,
        bodyShape: result.bodyShape,
        timestamp: new Date()
      };
      
      const newResults = [whrResult, ...results.slice(0, 4)];
      setResults(newResults);
      localStorage.setItem('waistToHipRatioHistory', JSON.stringify(newResults));
      setIsCalculated(true);
    }
  };

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'details') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Clear all
  const clearAll = () => {
    setWhrDetails({
      gender: 'male',
      age: 30,
      waist: 80,
      hip: 95,
      ratio: 0,
      category: '',
      risk: '',
      healthStatus: '',
      bodyShape: '',
      riskScore: 0,
      healthyLimit: 0.9
    });
    setResults([]);
    setIsCalculated(false);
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

  // Prepare data for charts
  const breakdownData = [
    { name: 'Waist', value: whrDetails.waist, color: '#ef4444' },
    { name: 'Hip', value: whrDetails.hip, color: '#3b82f6' }
  ];

  const COLORS = ['#ef4444', '#3b82f6'];

  // Risk comparison data
  const riskComparisonData = isCalculated ? [
    { name: 'Your WHR', value: whrDetails.ratio, color: '#3b82f6' },
    { name: 'Healthy Limit', value: whrDetails.healthyLimit, color: '#10b981' }
  ] : [];

  // Category distribution data
  const categoryData = whrCategories[whrDetails.gender].map(cat => ({
    category: cat.category,
    range: `${cat.range[0]}-${cat.range[1]}`,
    color: cat.color,
    risk: cat.risk
  }));

  // Risk trend data (if history exists)
  const trendData = results.slice(0, 5).reverse().map((result, index) => ({
    measurement: `#${index + 1}`,
    whr: result.ratio,
    risk: result.risk === 'Very High' ? 5 : result.risk === 'High' ? 4 : result.risk === 'Moderate' ? 3 : result.risk === 'Low' ? 2 : 1
  }));

  // Custom tooltip for risk comparison
  const RiskTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">
            WHR: <span className="font-medium">{payload[0].value}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  // Custom tooltip for trend chart
  const TrendTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const whr = payload.find((item: any) => item.dataKey === 'whr')?.value;
      const risk = payload.find((item: any) => item.dataKey === 'risk')?.value;
      const riskLevel = risk === 5 ? 'Very High' : risk === 4 ? 'High' : risk === 3 ? 'Moderate' : risk === 2 ? 'Low' : 'Very Low';
      
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">
            WHR: <span className="font-medium">{whr}</span>
          </p>
          <p className="text-sm">
            Risk: <span className="font-medium">{riskLevel}</span>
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
            {/* Gender and Age - Side by side */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Gender */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Gender</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <select
                    value={whrDetails.gender}
                    onChange={(e) => setWhrDetails({ ...whrDetails, gender: e.target.value as 'male' | 'female' })}
                    className="select select-bordered w-full"
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Select your biological gender for accurate assessment
                    </span>
                  </div>
                </div>
              </div>

              {/* Age */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Age (years)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={whrDetails.age}
                    onChange={(e) => setWhrDetails({ ...whrDetails, age: Number(e.target.value) })}
                    placeholder="30"
                    className="input input-bordered w-full"
                    min="1"
                    max="120"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Your current age for health assessment
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Waist and Hip Measurements - Side by side */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Waist */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Waist (cm)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={whrDetails.waist}
                    onChange={(e) => setWhrDetails({ ...whrDetails, waist: Number(e.target.value) })}
                    placeholder="80"
                    className="input input-bordered w-full"
                    min="30"
                    max="200"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Measure at narrowest point or navel level
                    </span>
                  </div>
                </div>
              </div>

              {/* Hip */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Hip (cm)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={whrDetails.hip}
                    onChange={(e) => setWhrDetails({ ...whrDetails, hip: Number(e.target.value) })}
                    placeholder="95"
                    className="input input-bordered w-full"
                    min="40"
                    max="200"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Measure at widest point of buttocks
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `WHR: ${whrDetails.ratio} (${whrDetails.category} risk) - ${whrDetails.bodyShape}`,
                  'summary'
                )}
                disabled={whrDetails.ratio === 0}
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
                {/* Healthy Limits Reference */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Healthy Limits Reference</span>
                  </label>
                  <div className="bg-base-100 p-3 rounded-lg text-sm">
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
            )}
          </div>
        </div>

        {/* Results Section - Right Side */}
        <div className="space-y-3">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button
                onClick={calculateWHR}
                className="btn btn-primary w-full btn-lg"
                disabled={whrDetails.waist <= 0 || whrDetails.hip <= 0 || whrDetails.age <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate WHR
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter measurements and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* WHR Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">WHR Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">WHR Ratio:</span>
                    <span className="font-bold text-lg text-primary">{whrDetails.ratio}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Body Shape:</span>
                    <span className="font-semibold">{whrDetails.bodyShape}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Health Status:</span>
                    <span className="font-semibold">{whrDetails.healthStatus}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Risk Level:</span>
                    <span className={`badge badge-${whrDetails.risk === 'Very High' || whrDetails.risk === 'High' ? 'error' : whrDetails.risk === 'Moderate' ? 'warning' : 'success'}`}>
                      {whrDetails.risk}
                    </span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Healthy Limit:</span>
                    <span className="font-semibold text-success">{whrDetails.healthyLimit}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Risk Score:</span>
                    <span className="font-semibold">{whrDetails.riskScore}/5</span>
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
                      onClick={() => setActiveChart('risk')}
                      className={`btn btn-xs ${activeChart === 'risk' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Risk
                    </button>
                    <button
                      onClick={() => setActiveChart('comparison')}
                      className={`btn btn-xs ${activeChart === 'comparison' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Comparison
                    </button>
                    <button
                      onClick={() => setActiveChart('trend')}
                      className={`btn btn-xs ${activeChart === 'trend' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Trend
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
                          label={({ name, value }) => `${name}: ${value}cm`}
                        >
                          {breakdownData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip 
                          formatter={(value) => [`${value}cm`, '']}
                        />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'risk' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={categoryData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="category" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="range" fill="#3b82f6" />
                        <Legend />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'comparison' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={riskComparisonData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip content={<RiskTooltip />} />
                        <Bar dataKey="value" fill="#3b82f6" />
                        <Legend />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'trend' && results.length > 1 && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={trendData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="measurement" />
                        <YAxis />
                        <Tooltip content={<TrendTooltip />} />
                        <Line type="monotone" dataKey="whr" stroke="#8884d8" strokeWidth={2} dot={true} name="WHR" />
                        <Legend />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'trend' && results.length <= 1 && (
                    <div className="flex items-center justify-center h-full">
                      <p className="text-base-content/50 text-sm">
                        Need more measurements to show trend
                      </p>
                    </div>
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
                        `WHR: ${whrDetails.ratio}\nBody Shape: ${whrDetails.bodyShape}\nHealth Status: ${whrDetails.healthStatus}\nRisk Level: ${whrDetails.risk}\nHealthy Limit: ${whrDetails.healthyLimit}`,
                        'details'
                      )}
                      className="btn btn-outline btn-sm"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      Copy Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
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