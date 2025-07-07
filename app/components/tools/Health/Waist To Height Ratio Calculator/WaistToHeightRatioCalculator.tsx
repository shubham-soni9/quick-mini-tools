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
  Area,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';
import CurrencySelector from '@/app/components/CurrencySelector';
import { getCurrencySymbol } from '@/app/components/utils/currencyUtils';

interface WaistHeightRatio {
  waist: number;
  height: number;
  ratio: number;
  category: string;
  riskLevel: string;
  riskColor: string;
  healthStatus: string;
  recommendations: string[];
}

interface HealthMetrics {
  bmi: number;
  bmiCategory: string;
  idealWeight: number;
  weightRange: {
    min: number;
    max: number;
  };
}

export default function WaistToHeightRatioCalculator() {
  const [measurements, setMeasurements] = useState({
    waist: 80,
    height: 170,
    weight: 70,
    age: 30,
    gender: 'male' as 'male' | 'female'
  });

  const [ratio, setRatio] = useState<WaistHeightRatio>({
    waist: 80,
    height: 170,
    ratio: 0,
    category: '',
    riskLevel: '',
    riskColor: '',
    healthStatus: '',
    recommendations: []
  });

  const [healthMetrics, setHealthMetrics] = useState<HealthMetrics>({
    bmi: 0,
    bmiCategory: '',
    idealWeight: 0,
    weightRange: { min: 0, max: 0 }
  });

  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'ratio' | 'bmi' | 'risk' | 'comparison'>('ratio');
  const [selectedUnit, setSelectedUnit] = useState<'metric' | 'imperial'>('metric');
  const [copied, setCopied] = useState<null | 'summary' | 'details'>(null);

  // Convert units
  const convertToMetric = (value: number, unit: 'cm' | 'in' | 'kg' | 'lb' | 'm' | 'ft'): number => {
    if (unit === 'in') return value * 2.54;
    if (unit === 'lb') return value * 0.453592;
    if (unit === 'ft') return value * 0.3048;
    return value;
  };

  const convertFromMetric = (value: number, unit: 'cm' | 'in' | 'kg' | 'lb' | 'm' | 'ft'): number => {
    if (unit === 'in') return value / 2.54;
    if (unit === 'lb') return value / 0.453592;
    if (unit === 'ft') return value / 0.3048;
    return value;
  };

  // Calculate BMI
  const calculateBMI = (weight: number, height: number): number => {
    const heightInMeters = height / 100;
    return Math.round((weight / (heightInMeters * heightInMeters)) * 10) / 10;
  };

  // Get BMI category
  const getBMICategory = (bmi: number): string => {
    if (bmi < 18.5) return 'Underweight';
    if (bmi < 25) return 'Normal weight';
    if (bmi < 30) return 'Overweight';
    if (bmi < 35) return 'Obese Class I';
    if (bmi < 40) return 'Obese Class II';
    return 'Obese Class III';
  };

  // Calculate ideal weight range
  const calculateIdealWeight = (height: number, gender: 'male' | 'female'): { ideal: number; min: number; max: number } => {
    const heightInMeters = height / 100;
    const idealBMI = gender === 'male' ? 22 : 21;
    const idealWeight = idealBMI * heightInMeters * heightInMeters;
    const minWeight = 18.5 * heightInMeters * heightInMeters;
    const maxWeight = 24.9 * heightInMeters * heightInMeters;
    
    return {
      ideal: Math.round(idealWeight * 10) / 10,
      min: Math.round(minWeight * 10) / 10,
      max: Math.round(maxWeight * 10) / 10
    };
  };

  // Calculate Waist-to-Height Ratio and determine category
  const calculateRatio = (waist: number, height: number, gender: 'male' | 'female'): WaistHeightRatio => {
    const ratio = Math.round((waist / height) * 1000) / 1000;
    
    let category = '';
    let riskLevel = '';
    let riskColor = '';
    let healthStatus = '';
    let recommendations: string[] = [];

    if (gender === 'male') {
      if (ratio < 0.35) {
        category = 'Very Low';
        riskLevel = 'Very Low Risk';
        riskColor = 'success';
        healthStatus = 'Excellent';
        recommendations = [
          'Maintain your current healthy lifestyle',
          'Continue regular exercise routine',
          'Keep balanced diet habits'
        ];
      } else if (ratio < 0.43) {
        category = 'Low';
        riskLevel = 'Low Risk';
        riskColor = 'info';
        healthStatus = 'Good';
        recommendations = [
          'Maintain current weight',
          'Regular cardiovascular exercise',
          'Balanced diet with whole foods'
        ];
      } else if (ratio < 0.53) {
        category = 'Moderate';
        riskLevel = 'Moderate Risk';
        riskColor = 'warning';
        healthStatus = 'Fair';
        recommendations = [
          'Consider weight loss if overweight',
          'Increase physical activity',
          'Reduce refined carbohydrates',
          'Monitor waist circumference regularly'
        ];
      } else if (ratio < 0.58) {
        category = 'High';
        riskLevel = 'High Risk';
        riskColor = 'error';
        healthStatus = 'Poor';
        recommendations = [
          'Consult healthcare provider',
          'Implement weight loss plan',
          'Increase physical activity significantly',
          'Reduce calorie intake',
          'Monitor blood pressure and cholesterol'
        ];
      } else {
        category = 'Very High';
        riskLevel = 'Very High Risk';
        riskColor = 'error';
        healthStatus = 'Critical';
        recommendations = [
          'Immediate medical consultation required',
          'Structured weight loss program',
          'Regular health monitoring',
          'Lifestyle modification essential',
          'Consider professional nutritionist'
        ];
      }
    } else {
      if (ratio < 0.35) {
        category = 'Very Low';
        riskLevel = 'Very Low Risk';
        riskColor = 'success';
        healthStatus = 'Excellent';
        recommendations = [
          'Maintain your current healthy lifestyle',
          'Continue regular exercise routine',
          'Keep balanced diet habits'
        ];
      } else if (ratio < 0.42) {
        category = 'Low';
        riskLevel = 'Low Risk';
        riskColor = 'info';
        healthStatus = 'Good';
        recommendations = [
          'Maintain current weight',
          'Regular cardiovascular exercise',
          'Balanced diet with whole foods'
        ];
      } else if (ratio < 0.49) {
        category = 'Moderate';
        riskLevel = 'Moderate Risk';
        riskColor = 'warning';
        healthStatus = 'Fair';
        recommendations = [
          'Consider weight loss if overweight',
          'Increase physical activity',
          'Reduce refined carbohydrates',
          'Monitor waist circumference regularly'
        ];
      } else if (ratio < 0.54) {
        category = 'High';
        riskLevel = 'High Risk';
        riskColor = 'error';
        healthStatus = 'Poor';
        recommendations = [
          'Consult healthcare provider',
          'Implement weight loss plan',
          'Increase physical activity significantly',
          'Reduce calorie intake',
          'Monitor blood pressure and cholesterol'
        ];
      } else {
        category = 'Very High';
        riskLevel = 'Very High Risk';
        riskColor = 'error';
        healthStatus = 'Critical';
        recommendations = [
          'Immediate medical consultation required',
          'Structured weight loss program',
          'Regular health monitoring',
          'Lifestyle modification essential',
          'Consider professional nutritionist'
        ];
      }
    }

    return {
      waist,
      height,
      ratio,
      category,
      riskLevel,
      riskColor,
      healthStatus,
      recommendations
    };
  };

  // Calculate all metrics
  const calculateMetrics = () => {
    const ratioResult = calculateRatio(measurements.waist, measurements.height, measurements.gender);
    const bmi = calculateBMI(measurements.weight, measurements.height);
    const bmiCategory = getBMICategory(bmi);
    const idealWeightData = calculateIdealWeight(measurements.height, measurements.gender);

    setRatio(ratioResult);
    setHealthMetrics({
      bmi,
      bmiCategory,
      idealWeight: idealWeightData.ideal,
      weightRange: {
        min: idealWeightData.min,
        max: idealWeightData.max
      }
    });
    setIsCalculated(true);
  };

  // Auto-calculate when measurements change
  useEffect(() => {
    if (measurements.waist > 0 && measurements.height > 0 && measurements.weight > 0) {
      calculateMetrics();
    }
  }, [measurements]);

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'details') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Clear all
  const clearAll = () => {
    setMeasurements({
      waist: 80,
      height: 170,
      weight: 70,
      age: 30,
      gender: 'male'
    });
    setIsCalculated(false);
  };

  // Prepare data for charts
  const ratioData = [
    { name: 'Your Ratio', value: ratio.ratio, target: 0.5 },
    { name: 'Ideal Ratio', value: 0.5, target: 0.5 }
  ];

  const riskComparisonData = [
    { category: 'Very Low', male: 0.35, female: 0.35, yourRatio: ratio.ratio },
    { category: 'Low', male: 0.43, female: 0.42, yourRatio: ratio.ratio },
    { category: 'Moderate', male: 0.53, female: 0.49, yourRatio: ratio.ratio },
    { category: 'High', male: 0.58, female: 0.54, yourRatio: ratio.ratio },
    { category: 'Very High', male: 0.7, female: 0.7, yourRatio: ratio.ratio }
  ];

  const bmiData = [
    { name: 'Underweight', range: '< 18.5', value: healthMetrics.bmi < 18.5 ? healthMetrics.bmi : 0 },
    { name: 'Normal', range: '18.5 - 24.9', value: healthMetrics.bmi >= 18.5 && healthMetrics.bmi < 25 ? healthMetrics.bmi : 0 },
    { name: 'Overweight', range: '25 - 29.9', value: healthMetrics.bmi >= 25 && healthMetrics.bmi < 30 ? healthMetrics.bmi : 0 },
    { name: 'Obese', range: '≥ 30', value: healthMetrics.bmi >= 30 ? healthMetrics.bmi : 0 }
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#FF0000'];

  // Custom tooltip for ratio chart
  const RatioTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">
            Ratio: <span className="font-medium">{payload[0].value}</span>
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
            {/* Unit Selector */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Measurement Units</span>
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedUnit('metric')}
                  className={`btn btn-sm ${selectedUnit === 'metric' ? 'btn-primary' : 'btn-outline'}`}
                >
                  Metric (cm, kg)
                </button>
                <button
                  onClick={() => setSelectedUnit('imperial')}
                  className={`btn btn-sm ${selectedUnit === 'imperial' ? 'btn-primary' : 'btn-outline'}`}
                >
                  Imperial (in, lb)
                </button>
              </div>
            </div>

            {/* Gender Selection */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Gender</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => setMeasurements({ ...measurements, gender: 'male' })}
                  className={`btn ${measurements.gender === 'male' ? 'btn-primary' : 'btn-outline'}`}
                >
                  Male
                </button>
                <button
                  onClick={() => setMeasurements({ ...measurements, gender: 'female' })}
                  className={`btn ${measurements.gender === 'female' ? 'btn-primary' : 'btn-outline'}`}
                >
                  Female
                </button>
              </div>
            </div>

            {/* Measurements */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Waist Circumference */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">
                    Waist Circumference ({selectedUnit === 'metric' ? 'cm' : 'inches'})
                  </span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="number"
                  value={selectedUnit === 'metric' ? measurements.waist : convertFromMetric(measurements.waist, 'in')}
                  onChange={(e) => {
                    const value = selectedUnit === 'metric' 
                      ? Number(e.target.value) 
                      : convertToMetric(Number(e.target.value), 'in');
                    setMeasurements({ ...measurements, waist: value });
                  }}
                  placeholder={`Enter waist circumference in ${selectedUnit === 'metric' ? 'cm' : 'inches'}`}
                  className="input input-bordered w-full"
                  min="40"
                  max={selectedUnit === 'metric' ? '200' : '80'}
                  step="0.1"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  Measure at the narrowest point between ribs and hips
                </div>
              </div>

              {/* Height */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">
                    Height ({selectedUnit === 'metric' ? 'cm' : 'feet'})
                  </span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="number"
                  value={selectedUnit === 'metric' ? measurements.height : convertFromMetric(measurements.height, 'ft')}
                  onChange={(e) => {
                    const value = selectedUnit === 'metric' 
                      ? Number(e.target.value) 
                      : convertToMetric(Number(e.target.value), 'ft');
                    setMeasurements({ ...measurements, height: value });
                  }}
                  placeholder={`Enter height in ${selectedUnit === 'metric' ? 'cm' : 'feet'}`}
                  className="input input-bordered w-full"
                  min="100"
                  max={selectedUnit === 'metric' ? '250' : '8'}
                  step="0.1"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  {selectedUnit === 'metric' ? 'Centimeters' : 'Feet (e.g., 5.7 for 5\'7")'}
                </div>
              </div>

              {/* Weight */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">
                    Weight ({selectedUnit === 'metric' ? 'kg' : 'pounds'})
                  </span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="number"
                  value={selectedUnit === 'metric' ? measurements.weight : convertFromMetric(measurements.weight, 'lb')}
                  onChange={(e) => {
                    const value = selectedUnit === 'metric' 
                      ? Number(e.target.value) 
                      : convertToMetric(Number(e.target.value), 'lb');
                    setMeasurements({ ...measurements, weight: value });
                  }}
                  placeholder={`Enter weight in ${selectedUnit === 'metric' ? 'kg' : 'pounds'}`}
                  className="input input-bordered w-full"
                  min="20"
                  max={selectedUnit === 'metric' ? '300' : '660'}
                  step="0.1"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  Current body weight
                </div>
              </div>

              {/* Age */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Age (years)</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="number"
                  value={measurements.age}
                  onChange={(e) => setMeasurements({ ...measurements, age: Number(e.target.value) })}
                  placeholder="Enter your age"
                  className="input input-bordered w-full"
                  min="18"
                  max="120"
                  step="1"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  Your current age in years
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Waist-to-Height Ratio: ${ratio.ratio}\nCategory: ${ratio.category}\nRisk Level: ${ratio.riskLevel}\nBMI: ${healthMetrics.bmi} (${healthMetrics.bmiCategory})`,
                  'summary'
                )}
                disabled={!isCalculated}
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
          </div>
        </div>

        {/* Results Section - Right Side */}
        <div className="space-y-3">
          {/* Results Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Health Assessment</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Waist-to-Height Ratio:</span>
                    <span className="font-bold text-lg text-primary">{ratio.ratio}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Category:</span>
                    <span className={`badge badge-${ratio.riskColor} badge-lg`}>{ratio.category}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Risk Level:</span>
                    <span className="font-semibold">{ratio.riskLevel}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Health Status:</span>
                    <span className="font-semibold">{ratio.healthStatus}</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">BMI:</span>
                    <span className="font-semibold">{healthMetrics.bmi} ({healthMetrics.bmiCategory})</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Ideal Weight Range:</span>
                    <span className="font-semibold">
                      {healthMetrics.weightRange.min} - {healthMetrics.weightRange.max} kg
                    </span>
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
                      onClick={() => setActiveChart('ratio')}
                      className={`btn btn-xs ${activeChart === 'ratio' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Ratio
                    </button>
                    <button
                      onClick={() => setActiveChart('bmi')}
                      className={`btn btn-xs ${activeChart === 'bmi' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      BMI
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
                  </div>
                </div>
                
                <div className="h-64">
                  {activeChart === 'ratio' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={ratioData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip content={<RatioTooltip />} />
                        <Bar dataKey="value" fill="#8884d8" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'bmi' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={bmiData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, range }) => `${name}: ${range}`}
                        >
                          {bmiData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'risk' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart data={riskComparisonData}>
                        <PolarGrid />
                        <PolarAngleAxis dataKey="category" />
                        <PolarRadiusAxis />
                        <Radar name="Male" dataKey="male" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                        <Radar name="Female" dataKey="female" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.6} />
                        <Radar name="Your Ratio" dataKey="yourRatio" stroke="#ffc658" fill="#ffc658" fillOpacity={0.6} />
                        <Legend />
                      </RadarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'comparison' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={riskComparisonData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="category" />
                        <YAxis />
                        <Tooltip />
                        <Area type="monotone" dataKey="male" stackId="1" stroke="#8884d8" fill="#8884d8" />
                        <Area type="monotone" dataKey="female" stackId="1" stroke="#82ca9d" fill="#82ca9d" />
                        <Legend />
                      </AreaChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Recommendations - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Health Recommendations</h3>
                <div className="space-y-2">
                  {ratio.recommendations.map((recommendation, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-sm text-base-content/80">{recommendation}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Detailed Information */}
      {isCalculated && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Detailed Health Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3">Waist-to-Height Ratio Analysis</h4>
                <div className="space-y-2 text-sm text-base-content/70">
                  <p>Your waist-to-height ratio of <strong>{ratio.ratio}</strong> indicates a <strong>{ratio.category.toLowerCase()}</strong> risk level.</p>
                  <p>This ratio is considered a better indicator of health risk than BMI alone, as it accounts for body fat distribution.</p>
                  <p>Central obesity (excess fat around the waist) is more strongly associated with cardiovascular disease and diabetes than fat stored in other areas.</p>
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-3">BMI Analysis</h4>
                <div className="space-y-2 text-sm text-base-content/70">
                  <p>Your BMI of <strong>{healthMetrics.bmi}</strong> falls in the <strong>{healthMetrics.bmiCategory}</strong> category.</p>
                  <p>Your ideal weight range is <strong>{healthMetrics.weightRange.min} - {healthMetrics.weightRange.max} kg</strong>.</p>
                  <p>BMI is a useful screening tool but doesn't account for muscle mass, bone density, or fat distribution.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 