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
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts';

interface HeartRateZones {
  resting: number;
  max: number;
  zones: {
    name: string;
    min: number;
    max: number;
    percentage: string;
    description: string;
    color: string;
  }[];
}

interface HeartRateData {
  age: number;
  restingHR: number;
  maxHR: number;
  zones: HeartRateZones;
  targetHR: {
    moderate: { min: number; max: number };
    vigorous: { min: number; max: number };
  };
}

export default function TargetHeartRateCalculator() {
  const [heartRateData, setHeartRateData] = useState<HeartRateData>({
    age: 30,
    restingHR: 70,
    maxHR: 190,
    zones: {
      resting: 70,
      max: 190,
      zones: []
    },
    targetHR: {
      moderate: { min: 0, max: 0 },
      vigorous: { min: 0, max: 0 }
    }
  });

  const [calculationMethod, setCalculationMethod] = useState<'fox' | 'haskell' | 'tanaka' | 'gellish'>('fox');
  const [activityLevel, setActivityLevel] = useState<'sedentary' | 'light' | 'moderate' | 'active' | 'very_active'>('moderate');
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'zones' | 'target' | 'comparison' | 'age'>('zones');

  // Calculate maximum heart rate using different formulas
  const calculateMaxHR = (age: number, method: string): number => {
    switch (method) {
      case 'fox':
        return 220 - age;
      case 'haskell':
        return 206.9 - (0.67 * age);
      case 'tanaka':
        return 208 - (0.7 * age);
      case 'gellish':
        return 207 - (0.7 * age);
      default:
        return 220 - age;
    }
  };

  // Calculate heart rate reserve (HRR)
  const calculateHRR = (maxHR: number, restingHR: number): number => {
    return maxHR - restingHR;
  };

  // Calculate heart rate zones using Karvonen formula
  const calculateZones = (maxHR: number, restingHR: number): HeartRateZones['zones'] => {
    const hrr = calculateHRR(maxHR, restingHR);
    
    return [
      {
        name: 'Rest',
        min: restingHR,
        max: Math.round(restingHR + (hrr * 0.5)),
        percentage: '50%',
        description: 'Recovery and light activity',
        color: '#10B981'
      },
      {
        name: 'Fat Burn',
        min: Math.round(restingHR + (hrr * 0.5)),
        max: Math.round(restingHR + (hrr * 0.6)),
        percentage: '50-60%',
        description: 'Light exercise, fat burning',
        color: '#3B82F6'
      },
      {
        name: 'Aerobic',
        min: Math.round(restingHR + (hrr * 0.6)),
        max: Math.round(restingHR + (hrr * 0.7)),
        percentage: '60-70%',
        description: 'Cardiovascular fitness',
        color: '#F59E0B'
      },
      {
        name: 'Anaerobic',
        min: Math.round(restingHR + (hrr * 0.7)),
        max: Math.round(restingHR + (hrr * 0.8)),
        percentage: '70-80%',
        description: 'Endurance training',
        color: '#EF4444'
      },
      {
        name: 'VO2 Max',
        min: Math.round(restingHR + (hrr * 0.8)),
        max: Math.round(restingHR + (hrr * 0.9)),
        percentage: '80-90%',
        description: 'Maximum performance',
        color: '#8B5CF6'
      },
      {
        name: 'Peak',
        min: Math.round(restingHR + (hrr * 0.9)),
        max: maxHR,
        percentage: '90-100%',
        description: 'Sprint training',
        color: '#DC2626'
      }
    ];
  };

  // Calculate target heart rate ranges
  const calculateTargetHR = (maxHR: number): { moderate: { min: number; max: number }; vigorous: { min: number; max: number } } => {
    return {
      moderate: {
        min: Math.round(maxHR * 0.64),
        max: Math.round(maxHR * 0.76)
      },
      vigorous: {
        min: Math.round(maxHR * 0.77),
        max: Math.round(maxHR * 0.93)
      }
    };
  };

  // Calculate heart rate
  const calculateHeartRate = () => {
    const maxHR = calculateMaxHR(heartRateData.age, calculationMethod);
    const zones = calculateZones(maxHR, heartRateData.restingHR);
    const targetHR = calculateTargetHR(maxHR);

    setHeartRateData(prev => ({
      ...prev,
      maxHR,
      zones: {
        resting: heartRateData.restingHR,
        max: maxHR,
        zones
      },
      targetHR
    }));

    setIsCalculated(true);
  };

  // Auto-calculate when inputs change
  useEffect(() => {
    if (heartRateData.age > 0 && heartRateData.restingHR > 0) {
      calculateHeartRate();
    }
  }, [heartRateData.age, heartRateData.restingHR, calculationMethod]);

  // Prepare data for charts
  const zonesChartData = heartRateData.zones.zones.map(zone => ({
    name: zone.name,
    min: zone.min,
    max: zone.max,
    range: zone.max - zone.min,
    color: zone.color
  }));

  const targetHRData = [
    {
      name: 'Resting HR',
      value: heartRateData.restingHR,
      color: '#10B981'
    },
    {
      name: 'Moderate Min',
      value: heartRateData.targetHR.moderate.min,
      color: '#3B82F6'
    },
    {
      name: 'Moderate Max',
      value: heartRateData.targetHR.moderate.max,
      color: '#F59E0B'
    },
    {
      name: 'Vigorous Min',
      value: heartRateData.targetHR.vigorous.min,
      color: '#EF4444'
    },
    {
      name: 'Vigorous Max',
      value: heartRateData.targetHR.vigorous.max,
      color: '#8B5CF6'
    },
    {
      name: 'Max HR',
      value: heartRateData.maxHR,
      color: '#DC2626'
    }
  ];

  // Age comparison data
  const ageComparisonData = [];
  for (let age = 20; age <= 80; age += 5) {
    const maxHR = calculateMaxHR(age, calculationMethod);
    ageComparisonData.push({
      age,
      maxHR,
      moderateMin: Math.round(maxHR * 0.64),
      moderateMax: Math.round(maxHR * 0.76),
      vigorousMin: Math.round(maxHR * 0.77),
      vigorousMax: Math.round(maxHR * 0.93)
    });
  }

  // Method comparison data
  const methodComparisonData: {
    method: string;
    maxHR: number;
    moderateMin: number;
    moderateMax: number;
    vigorousMin: number;
    vigorousMax: number;
  }[] = [];
  const methods = [
    { name: 'Fox', key: 'fox' },
    { name: 'Haskell', key: 'haskell' },
    { name: 'Tanaka', key: 'tanaka' },
    { name: 'Gellish', key: 'gellish' }
  ];

  methods.forEach(method => {
    const maxHR = calculateMaxHR(heartRateData.age, method.key);
    methodComparisonData.push({
      method: method.name,
      maxHR,
      moderateMin: Math.round(maxHR * 0.64),
      moderateMax: Math.round(maxHR * 0.76),
      vigorousMin: Math.round(maxHR * 0.77),
      vigorousMax: Math.round(maxHR * 0.93)
    });
  });

  // Custom tooltips
  const ZoneTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{data.name}</p>
          <p className="text-sm">Range: {data.min} - {data.max} BPM</p>
          <p className="text-sm">Width: {data.range} BPM</p>
        </div>
      );
    }
    return null;
  };

  const AgeTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Age: {label}</p>
          <p className="text-sm">Max HR: {payload[0].value} BPM</p>
          <p className="text-sm">Moderate: {payload[1].value} - {payload[2].value} BPM</p>
          <p className="text-sm">Vigorous: {payload[3].value} - {payload[4].value} BPM</p>
        </div>
      );
    }
    return null;
  };

  // Clear all
  const clearAll = () => {
    setHeartRateData({
      age: 30,
      restingHR: 70,
      maxHR: 190,
      zones: {
        resting: 70,
        max: 190,
        zones: []
      },
      targetHR: {
        moderate: { min: 0, max: 0 },
        vigorous: { min: 0, max: 0 }
      }
    });
    setCalculationMethod('fox');
    setActivityLevel('moderate');
    setGender('male');
    setIsCalculated(false);
  };

  return (
    <div className="space-y-3">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            {/* Age and Resting Heart Rate */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Age</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={heartRateData.age}
                    onChange={(e) => setHeartRateData({ ...heartRateData, age: Number(e.target.value) })}
                    placeholder="Enter your age"
                    className="input input-bordered w-full"
                    min="10"
                    max="100"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    Your current age in years
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Resting Heart Rate (BPM)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={heartRateData.restingHR}
                    onChange={(e) => setHeartRateData({ ...heartRateData, restingHR: Number(e.target.value) })}
                    placeholder="Enter resting HR"
                    className="input input-bordered w-full"
                    min="40"
                    max="120"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    Your resting heart rate in beats per minute
                  </div>
                </div>
              </div>
            </div>

            {/* Gender and Activity Level */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="w-full lg:w-1/2">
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
                  <div className="mt-2 text-sm text-base-content/50">
                    Used for more accurate calculations
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Activity Level</span>
                  </label>
                  <select
                    value={activityLevel}
                    onChange={(e) => setActivityLevel(e.target.value as any)}
                    className="select select-bordered w-full"
                  >
                    <option value="sedentary">Sedentary</option>
                    <option value="light">Light Activity</option>
                    <option value="moderate">Moderate Activity</option>
                    <option value="active">Active</option>
                    <option value="very_active">Very Active</option>
                  </select>
                  <div className="mt-2 text-sm text-base-content/50">
                    Your current activity level
                  </div>
                </div>
              </div>
            </div>

            {/* Calculation Method */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Max HR Calculation Method</span>
              </label>
              <select
                value={calculationMethod}
                onChange={(e) => setCalculationMethod(e.target.value as any)}
                className="select select-bordered w-full"
              >
                <option value="fox">Fox (220 - age)</option>
                <option value="haskell">Haskell (206.9 - 0.67 × age)</option>
                <option value="tanaka">Tanaka (208 - 0.7 × age)</option>
                <option value="gellish">Gellish (207 - 0.7 × age)</option>
              </select>
              <div className="mt-2 text-sm text-base-content/50">
                Different formulas for calculating maximum heart rate
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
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
          {/* Heart Rate Summary */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Heart Rate Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Resting HR:</span>
                    <span className="font-bold text-lg text-success">{heartRateData.restingHR} BPM</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Max HR:</span>
                    <span className="font-bold text-lg text-error">{heartRateData.maxHR} BPM</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Heart Rate Reserve:</span>
                    <span className="font-semibold">{heartRateData.maxHR - heartRateData.restingHR} BPM</span>
                  </div>
                  <div className="divider"></div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Moderate Exercise:</span>
                      <span className="font-semibold text-primary">
                        {heartRateData.targetHR.moderate.min} - {heartRateData.targetHR.moderate.max} BPM
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Vigorous Exercise:</span>
                      <span className="font-semibold text-warning">
                        {heartRateData.targetHR.vigorous.min} - {heartRateData.targetHR.vigorous.max} BPM
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section */}
          {isCalculated && (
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
                      onClick={() => setActiveChart('target')}
                      className={`btn btn-xs ${activeChart === 'target' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Target
                    </button>
                    <button
                      onClick={() => setActiveChart('comparison')}
                      className={`btn btn-xs ${activeChart === 'comparison' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Methods
                    </button>
                    <button
                      onClick={() => setActiveChart('age')}
                      className={`btn btn-xs ${activeChart === 'age' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Age
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {activeChart === 'zones' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={zonesChartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip content={<ZoneTooltip />} />
                        <Bar dataKey="range" fill="#8884d8" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'target' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={targetHRData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Line type="monotone" dataKey="value" stroke="#8884d8" strokeWidth={2} />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'comparison' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={methodComparisonData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="method" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="moderateMin" stackId="a" fill="#3B82F6" name="Moderate Min" />
                        <Bar dataKey="moderateMax" stackId="a" fill="#F59E0B" name="Moderate Max" />
                        <Bar dataKey="vigorousMin" stackId="b" fill="#EF4444" name="Vigorous Min" />
                        <Bar dataKey="vigorousMax" stackId="b" fill="#8B5CF6" name="Vigorous Max" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'age' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={ageComparisonData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="age" />
                        <YAxis />
                        <Tooltip content={<AgeTooltip />} />
                        <Area type="monotone" dataKey="moderateMin" stackId="1" stroke="#3B82F6" fill="#3B82F6" />
                        <Area type="monotone" dataKey="moderateMax" stackId="1" stroke="#F59E0B" fill="#F59E0B" />
                        <Area type="monotone" dataKey="vigorousMin" stackId="2" stroke="#EF4444" fill="#EF4444" />
                        <Area type="monotone" dataKey="vigorousMax" stackId="2" stroke="#8B5CF6" fill="#8B5CF6" />
                        <Legend />
                      </AreaChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Heart Rate Zones Table */}
      {isCalculated && heartRateData.zones.zones.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Heart Rate Zones</h3>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Zone</th>
                    <th>Range (BPM)</th>
                    <th>Percentage</th>
                    <th>Description</th>
                    <th>Training Effect</th>
                  </tr>
                </thead>
                <tbody>
                  {heartRateData.zones.zones.map((zone, index) => (
                    <tr key={index}>
                      <td>
                        <div className="flex items-center gap-2">
                          <div 
                            className="w-4 h-4 rounded"
                            style={{ backgroundColor: zone.color }}
                          ></div>
                          {zone.name}
                        </div>
                      </td>
                      <td className="font-mono">{zone.min} - {zone.max}</td>
                      <td className="font-mono">{zone.percentage}</td>
                      <td className="text-sm">{zone.description}</td>
                      <td className="text-sm">
                        {zone.name === 'Rest' && 'Recovery and light activity'}
                        {zone.name === 'Fat Burn' && 'Fat burning and endurance'}
                        {zone.name === 'Aerobic' && 'Cardiovascular fitness'}
                        {zone.name === 'Anaerobic' && 'Endurance and stamina'}
                        {zone.name === 'VO2 Max' && 'Maximum performance'}
                        {zone.name === 'Peak' && 'Sprint and power training'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Training Recommendations */}
      {isCalculated && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Training Recommendations</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <h4 className="font-semibold text-primary">Moderate Exercise ({heartRateData.targetHR.moderate.min}-{heartRateData.targetHR.moderate.max} BPM)</h4>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Brisk walking or light jogging</li>
                  <li>• Swimming at a comfortable pace</li>
                  <li>• Cycling on flat terrain</li>
                  <li>• Dancing or aerobics</li>
                  <li>• 150 minutes per week recommended</li>
                </ul>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-warning">Vigorous Exercise ({heartRateData.targetHR.vigorous.min}-{heartRateData.targetHR.vigorous.max} BPM)</h4>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Running or sprinting</li>
                  <li>• High-intensity interval training</li>
                  <li>• Competitive sports</li>
                  <li>• Hill climbing or stairs</li>
                  <li>• 75 minutes per week recommended</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
