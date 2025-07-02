"use client";

import React, { useState, useEffect } from 'react';
import { getToolById } from "@/app/components/tools-categories";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

interface HeartRateZone {
  name: string;
  minPercent: number;
  maxPercent: number;
  minBPM: number;
  maxBPM: number;
  color: string;
  description: string;
}

interface HeartRateResult {
  maxHR: number;
  zones: HeartRateZone[];
  timestamp: Date;
}

const TargetHeartRateCalculator: React.FC = () => {
  const [age, setAge] = useState<number>(30);
  const [results, setResults] = useState<HeartRateResult[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  // Calculate max heart rate using age-based formula
  const calculateMaxHR = (age: number): number => {
    return 220 - age;
  };

  // Define heart rate zones
  const getHeartRateZones = (maxHR: number): HeartRateZone[] => [
    {
      name: 'Rest',
      minPercent: 50,
      maxPercent: 60,
      minBPM: Math.round(maxHR * 0.5),
      maxBPM: Math.round(maxHR * 0.6),
      color: '#10b981',
      description: 'Warm-up, cool-down'
    },
    {
      name: 'Fat Burn',
      minPercent: 60,
      maxPercent: 70,
      minBPM: Math.round(maxHR * 0.6),
      maxBPM: Math.round(maxHR * 0.7),
      color: '#3b82f6',
      description: 'Endurance, fat burning'
    },
    {
      name: 'Aerobic',
      minPercent: 70,
      maxPercent: 80,
      minBPM: Math.round(maxHR * 0.7),
      maxBPM: Math.round(maxHR * 0.8),
      color: '#f59e0b',
      description: 'Cardiovascular fitness'
    },
    {
      name: 'Anaerobic',
      minPercent: 80,
      maxPercent: 90,
      minBPM: Math.round(maxHR * 0.8),
      maxBPM: Math.round(maxHR * 0.9),
      color: '#ef4444',
      description: 'Speed, power training'
    },
    {
      name: 'Peak',
      minPercent: 90,
      maxPercent: 100,
      minBPM: Math.round(maxHR * 0.9),
      maxBPM: maxHR,
      color: '#dc2626',
      description: 'Maximum effort, short bursts'
    }
  ];

  // Handle calculation
  const handleCalculate = () => {
    if (age > 0) {
      const maxHR = calculateMaxHR(age);
      const zones = getHeartRateZones(maxHR);
      const result: HeartRateResult = {
        maxHR,
        zones,
        timestamp: new Date()
      };
      const newResults = [result, ...results.slice(0, 4)];
      setResults(newResults);
      localStorage.setItem('targetHeartRateHistory', JSON.stringify(newResults));
    }
  };

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('targetHeartRateHistory');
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
    if (age > 0) {
      handleCalculate();
    }
  }, [age]);

  // Clear history
  const clearHistory = () => {
    setResults([]);
    localStorage.removeItem('targetHeartRateHistory');
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    const currentResult = results[0];
    if (currentResult) {
      const text = `Max HR: ${currentResult.maxHR} BPM, Target Zones: ${currentResult.zones.map(z => `${z.name} ${z.minBPM}-${z.maxBPM}`).join(', ')}`;
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1000);
    }
  };

  // Chart data for heart rate zones
  const chartData = results.length > 0 ? results[0].zones.map(zone => ({
    zone: zone.name,
    minBPM: zone.minBPM,
    maxBPM: zone.maxBPM,
    range: `${zone.minBPM}-${zone.maxBPM}`,
    color: zone.color
  })) : [];

  const tool = getToolById("target-heart-rate-calculator");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Target Heart Rate Calculator
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Calculate optimal heart rate zones for different types of exercise and fitness goals
            </p>
            
            <div className="grid grid-cols-1 gap-4">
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
                    {results[0].maxHR} BPM
                  </div>
                  <div className="text-sm text-base-content/70 mt-1">
                    Maximum Heart Rate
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

            {/* Heart Rate Zones */}
            {results.length > 0 && (
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Heart Rate Zones</span>
                </label>
                <div className="space-y-2">
                  {results[0].zones.map((zone, index) => (
                    <div key={index} className="bg-base-200 p-3 rounded-lg">
                      <div className="flex justify-between items-center">
                        <div>
                          <div className="font-medium text-base-content">
                            {zone.name} Zone
                          </div>
                          <div className="text-sm text-base-content/70">
                            {zone.minBPM} - {zone.maxBPM} BPM ({zone.minPercent}-{zone.maxPercent}%)
                          </div>
                          <div className="text-xs text-base-content/60">
                            {zone.description}
                          </div>
                        </div>
                        <div 
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: zone.color }}
                        ></div>
                      </div>
                    </div>
                  ))}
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
                <h3 className="card-title text-base">Heart Rate Zones</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="zone" />
                      <YAxis />
                      <Tooltip formatter={(value) => [`${value} BPM`, 'Heart Rate']} />
                      <Bar dataKey="maxBPM" fill="#3b82f6" />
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
                              {result.maxHR} BPM
                            </div>
                            <div className="text-base-content/50 text-xs mt-1">
                              Age: {age} • {result.zones.length} zones calculated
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
          <h3 className="card-title text-base">About Target Heart Rate</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Target heart rate zones help you exercise at the right intensity for your fitness goals. 
              Each zone corresponds to different training benefits and energy systems.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Max Heart Rate Formula:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Standard Formula:</strong> 220 - Age</li>
                  <li>• <strong>Alternative (Tanaka):</strong> 208 - (0.7 × Age)</li>
                  <li>• <strong>Alternative (Gellish):</strong> 207 - (0.7 × Age)</li>
                  <li>• <strong>Note:</strong> These are estimates; individual variation exists</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Zone Benefits:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Rest (50-60%):</strong> Recovery, warm-up, cool-down</li>
                  <li>• <strong>Fat Burn (60-70%):</strong> Endurance, fat burning</li>
                  <li>• <strong>Aerobic (70-80%):</strong> Cardiovascular fitness</li>
                  <li>• <strong>Anaerobic (80-90%):</strong> Speed, power training</li>
                  <li>• <strong>Peak (90-100%):</strong> Maximum effort, short bursts</li>
                </ul>
              </div>
            </div>
            <div className="bg-base-200 p-3 rounded-lg">
              <h4 className="font-medium mb-2">Training Tips:</h4>
              <ul className="space-y-1 text-xs">
                <li>• Start with lower intensity zones and gradually increase</li>
                <li>• Use a heart rate monitor for accurate tracking</li>
                <li>• Listen to your body and adjust intensity as needed</li>
                <li>• Consult healthcare professionals before starting intense exercise</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TargetHeartRateCalculator; 