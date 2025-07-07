"use client";

import { useState, useEffect } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

interface HeartRateData {
  age: number;
  maxHeartRate: number;
  targetZones: {
    zone: string;
    min: number;
    max: number;
    percentage: string;
    description: string;
    color: string;
  }[];
}

interface CalculationMethod {
  name: string;
  formula: string;
  description: string;
}

export default function MaxHeartRateCalculator() {
  const [age, setAge] = useState<number>(30);
  const [selectedMethod, setSelectedMethod] = useState<string>('fox');
  const [heartRateData, setHeartRateData] = useState<HeartRateData | null>(null);
  const [copied, setCopied] = useState<boolean>(false);
  const [activeChart, setActiveChart] = useState<'zones' | 'comparison' | 'age-impact'>('zones');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);

  const calculationMethods: CalculationMethod[] = [
    {
      name: 'Fox Formula (220 - Age)',
      formula: '220 - Age',
      description: 'Most commonly used formula, simple and widely accepted'
    },
    {
      name: 'Tanaka Formula (208 - 0.7 × Age)',
      formula: '208 - 0.7 × Age',
      description: 'More accurate for older adults, based on research studies'
    },
    {
      name: 'Gellish Formula (207 - 0.7 × Age)',
      formula: '207 - 0.7 × Age',
      description: 'Similar to Tanaka but slightly different coefficient'
    },
    {
      name: 'HUNT Formula (211 - 0.64 × Age)',
      formula: '211 - 0.64 × Age',
      description: 'Based on Norwegian population study, good for general use'
    },
    {
      name: 'Gulati Formula (206 - 0.88 × Age)',
      formula: '206 - 0.88 × Age',
      description: 'Specifically developed for women, more accurate for females'
    }
  ];

  const calculateMaxHeartRate = (age: number, method: string): number => {
    switch (method) {
      case 'fox':
        return 220 - age;
      case 'tanaka':
        return Math.round(208 - 0.7 * age);
      case 'gellish':
        return Math.round(207 - 0.7 * age);
      case 'hunt':
        return Math.round(211 - 0.64 * age);
      case 'gulati':
        return Math.round(206 - 0.88 * age);
      default:
        return 220 - age;
    }
  };

  const calculateTargetZones = (maxHeartRate: number) => {
    return [
      {
        zone: 'Resting',
        min: Math.round(maxHeartRate * 0.5),
        max: Math.round(maxHeartRate * 0.6),
        percentage: '50-60%',
        description: 'Light activity, warm-up, cool-down',
        color: '#10B981'
      },
      {
        zone: 'Fat Burn',
        min: Math.round(maxHeartRate * 0.6),
        max: Math.round(maxHeartRate * 0.7),
        percentage: '60-70%',
        description: 'Fat burning, endurance training',
        color: '#3B82F6'
      },
      {
        zone: 'Aerobic',
        min: Math.round(maxHeartRate * 0.7),
        max: Math.round(maxHeartRate * 0.8),
        percentage: '70-80%',
        description: 'Cardiovascular fitness, aerobic training',
        color: '#F59E0B'
      },
      {
        zone: 'Anaerobic',
        min: Math.round(maxHeartRate * 0.8),
        max: Math.round(maxHeartRate * 0.9),
        percentage: '80-90%',
        description: 'High-intensity training, performance',
        color: '#EF4444'
      },
      {
        zone: 'Maximum',
        min: Math.round(maxHeartRate * 0.9),
        max: maxHeartRate,
        percentage: '90-100%',
        description: 'Maximum effort, short bursts',
        color: '#8B5CF6'
      }
    ];
  };

  const calculateHeartRate = () => {
    const maxHeartRate = calculateMaxHeartRate(age, selectedMethod);
    const targetZones = calculateTargetZones(maxHeartRate);
    
    setHeartRateData({
      age,
      maxHeartRate,
      targetZones
    });
    setIsCalculated(true);
  };

  // Auto-calculate when inputs change
  useEffect(() => {
    if (age > 0 && age <= 120) {
      calculateHeartRate();
    }
  }, [age, selectedMethod]);

  const copyToClipboard = (content: string) => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };

  const clearAll = () => {
    setAge(30);
    setSelectedMethod('fox');
    setHeartRateData(null);
    setIsCalculated(false);
  };

  // Prepare data for charts
  const zonesData = heartRateData?.targetZones.map(zone => ({
    zone: zone.zone,
    min: zone.min,
    max: zone.max,
    range: zone.max - zone.min,
    percentage: zone.percentage
  })) || [];

  const comparisonData = calculationMethods.map(method => ({
    method: method.name.split(' ')[0],
    maxHeartRate: calculateMaxHeartRate(age, method.name.toLowerCase().includes('fox') ? 'fox' : 
                                       method.name.toLowerCase().includes('tanaka') ? 'tanaka' :
                                       method.name.toLowerCase().includes('gellish') ? 'gellish' :
                                       method.name.toLowerCase().includes('hunt') ? 'hunt' : 'gulati')
  }));

  const ageImpactData = Array.from({ length: 20 }, (_, i) => {
    const testAge = 20 + i * 5;
    return {
      age: testAge,
      fox: calculateMaxHeartRate(testAge, 'fox'),
      tanaka: calculateMaxHeartRate(testAge, 'tanaka'),
      gellish: calculateMaxHeartRate(testAge, 'gellish'),
      hunt: calculateMaxHeartRate(testAge, 'hunt'),
      gulati: calculateMaxHeartRate(testAge, 'gulati')
    };
  });

  const COLORS = ['#10B981', '#3B82F6', '#F59E0B', '#EF4444', '#8B5CF6'];

  // Custom tooltip for zones chart
  const ZonesTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">
            Range: <span className="font-medium">{payload[0].payload.min}-{payload[0].payload.max} BPM</span>
          </p>
          <p className="text-sm">
            Percentage: <span className="font-medium">{payload[0].payload.percentage}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  // Custom tooltip for comparison chart
  const ComparisonTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{label}</p>
          <p className="text-sm">
            Max Heart Rate: <span className="font-medium">{payload[0].value} BPM</span>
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
            {/* Age Input */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Age</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                placeholder="Enter your age"
                className="input input-bordered w-full"
                min="1"
                max="120"
              />
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Enter your current age in years
                </span>
              </div>
            </div>

            {/* Calculation Method */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Calculation Method</span>
                <span className="label-text-alt text-base-content/60">Choose formula</span>
              </label>
              <select
                value={selectedMethod}
                onChange={(e) => setSelectedMethod(e.target.value)}
                className="select select-bordered w-full"
              >
                {calculationMethods.map((method, index) => (
                  <option key={index} value={method.name.toLowerCase().includes('fox') ? 'fox' : 
                                           method.name.toLowerCase().includes('tanaka') ? 'tanaka' :
                                           method.name.toLowerCase().includes('gellish') ? 'gellish' :
                                           method.name.toLowerCase().includes('hunt') ? 'hunt' : 'gulati'}>
                    {method.name}
                  </option>
                ))}
              </select>
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  {calculationMethods.find(m => m.name.toLowerCase().includes(selectedMethod === 'fox' ? 'fox' : 
                                                                              selectedMethod === 'tanaka' ? 'tanaka' :
                                                                              selectedMethod === 'gellish' ? 'gellish' :
                                                                              selectedMethod === 'hunt' ? 'hunt' : 'gulati'))?.description}
                </span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Age: ${age} years\nMax Heart Rate: ${heartRateData?.maxHeartRate} BPM\nMethod: ${calculationMethods.find(m => m.name.toLowerCase().includes(selectedMethod === 'fox' ? 'fox' : 
                                                                                                                                                    selectedMethod === 'tanaka' ? 'tanaka' :
                                                                                                                                                    selectedMethod === 'gellish' ? 'gellish' :
                                                                                                                                                    selectedMethod === 'hunt' ? 'hunt' : 'gulati'))?.name}`
                )}
                disabled={!isCalculated}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>Copy Results</span>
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
                <div className="text-sm text-base-content/70">
                  <h5 className="font-medium mb-2">Formula Details:</h5>
                  <ul className="space-y-1">
                    {calculationMethods.map((method, index) => (
                      <li key={index}>
                        <strong>{method.name.split(' ')[0]}:</strong> {method.formula}
                      </li>
                    ))}
                  </ul>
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
                onClick={calculateHeartRate}
                className="btn btn-primary w-full btn-lg"
                disabled={age <= 0 || age > 120}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                Calculate Max Heart Rate
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter your age and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Results Summary - Only show when calculated */}
          {isCalculated && heartRateData && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Heart Rate Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Max Heart Rate:</span>
                    <span className="font-bold text-lg text-primary">{heartRateData.maxHeartRate} BPM</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Age:</span>
                    <span className="font-semibold">{heartRateData.age} years</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Method:</span>
                    <span className="font-semibold">
                      {calculationMethods.find(m => m.name.toLowerCase().includes(selectedMethod === 'fox' ? 'fox' : 
                                                                                  selectedMethod === 'tanaka' ? 'tanaka' :
                                                                                  selectedMethod === 'gellish' ? 'gellish' :
                                                                                  selectedMethod === 'hunt' ? 'hunt' : 'gulati'))?.name}
                    </span>
                  </div>
                  <div className="divider"></div>
                  <div className="text-sm text-base-content/70">
                    <p className="mb-2">Target Heart Rate Zones:</p>
                    <div className="space-y-1">
                      {heartRateData.targetZones.map((zone, index) => (
                        <div key={index} className="flex justify-between items-center">
                          <span className="flex items-center">
                            <div 
                              className="w-3 h-3 rounded-full mr-2" 
                              style={{ backgroundColor: zone.color }}
                            ></div>
                            {zone.zone} ({zone.percentage}):
                          </span>
                          <span className="font-mono text-xs">
                            {zone.min}-{zone.max} BPM
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section - Only show when calculated */}
          {isCalculated && heartRateData && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="card-title text-base">Visual Analysis</h3>
                  <div className="flex gap-1">
                    <button
                      onClick={() => setActiveChart('zones')}
                      className={`btn btn-xs ${activeChart === 'zones' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Zones
                    </button>
                    <button
                      onClick={() => setActiveChart('comparison')}
                      className={`btn btn-xs ${activeChart === 'comparison' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Methods
                    </button>
                    <button
                      onClick={() => setActiveChart('age-impact')}
                      className={`btn btn-xs ${activeChart === 'age-impact' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Age Impact
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {activeChart === 'zones' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={zonesData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="zone" />
                        <YAxis />
                        <Tooltip content={<ZonesTooltip />} />
                        <Bar dataKey="range" fill="#8884d8" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'comparison' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={comparisonData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="method" />
                        <YAxis />
                        <Tooltip content={<ComparisonTooltip />} />
                        <Bar dataKey="maxHeartRate" fill="#82ca9d" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'age-impact' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={ageImpactData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="age" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="fox" stroke="#8884d8" name="Fox" />
                        <Line type="monotone" dataKey="tanaka" stroke="#82ca9d" name="Tanaka" />
                        <Line type="monotone" dataKey="gellish" stroke="#ffc658" name="Gellish" />
                        <Line type="monotone" dataKey="hunt" stroke="#ff7300" name="HUNT" />
                        <Line type="monotone" dataKey="gulati" stroke="#8dd1e1" name="Gulati" />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Target Zones Details */}
      {isCalculated && heartRateData && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Target Heart Rate Zones</h3>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Zone</th>
                    <th>Percentage</th>
                    <th>Heart Rate Range</th>
                    <th>Description</th>
                    <th>Training Effect</th>
                  </tr>
                </thead>
                <tbody>
                  {heartRateData.targetZones.map((zone, index) => (
                    <tr key={index}>
                      <td>
                        <div className="flex items-center">
                          <div 
                            className="w-4 h-4 rounded-full mr-2" 
                            style={{ backgroundColor: zone.color }}
                          ></div>
                          {zone.zone}
                        </div>
                      </td>
                      <td className="font-mono">{zone.percentage}</td>
                      <td className="font-mono">{zone.min}-{zone.max} BPM</td>
                      <td className="text-sm">{zone.description}</td>
                      <td className="text-sm">
                        {zone.zone === 'Resting' && 'Recovery, warm-up'}
                        {zone.zone === 'Fat Burn' && 'Fat burning, endurance'}
                        {zone.zone === 'Aerobic' && 'Cardiovascular fitness'}
                        {zone.zone === 'Anaerobic' && 'Performance, speed'}
                        {zone.zone === 'Maximum' && 'Peak performance'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Copy Success Message */}
      {copied && (
        <div className="toast toast-end">
          <div className="alert alert-success">
            <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Results copied to clipboard!</span>
          </div>
        </div>
      )}
    </div>
  );
}
