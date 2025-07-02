"use client";

import React, { useState, useEffect } from 'react';
import { getToolById } from "@/app/components/tools-categories";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface SleepData {
  wakeTime: string;
  sleepCycles: number;
  bedTime: string;
  totalSleep: number;
  recommendations: string[];
  timestamp: Date;
}

const SleepCycleCalculator: React.FC = () => {
  const [wakeTime, setWakeTime] = useState<string>('');
  const [sleepCycles, setSleepCycles] = useState<number>(5);
  const [bedTime, setBedTime] = useState<string>('');
  const [totalSleep, setTotalSleep] = useState<number>(0);
  const [recommendations, setRecommendations] = useState<string[]>([]);
  const [history, setHistory] = useState<SleepData[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  // Calculate bed time based on wake time and sleep cycles
  const calculateBedTime = (wake: string, cycles: number): string => {
    if (!wake) return '';
    
    const wakeDate = new Date(`2000-01-01T${wake}`);
    const cycleMinutes = cycles * 90; // 90 minutes per sleep cycle
    const fallAsleepMinutes = 15; // Average time to fall asleep
    const totalMinutes = cycleMinutes + fallAsleepMinutes;
    
    const bedDate = new Date(wakeDate.getTime() - totalMinutes * 60000);
    return bedDate.toTimeString().slice(0, 5);
  };

  // Calculate total sleep hours
  const calculateTotalSleep = (wake: string, bed: string): number => {
    if (!wake || !bed) return 0;
    
    const wakeDate = new Date(`2000-01-01T${wake}`);
    const bedDate = new Date(`2000-01-01T${bed}`);
    
    // Handle overnight sleep (bed time before wake time)
    if (bedDate > wakeDate) {
      bedDate.setDate(bedDate.getDate() - 1);
    }
    
    const diffMs = wakeDate.getTime() - bedDate.getTime();
    return diffMs / (1000 * 60 * 60); // Convert to hours
  };

  // Generate recommendations based on sleep duration
  const generateRecommendations = (hours: number, cycles: number): string[] => {
    const recs: string[] = [];
    
    if (hours < 6) {
      recs.push('Consider increasing sleep duration for better health');
      recs.push('Aim for 7-9 hours of sleep per night');
    } else if (hours > 10) {
      recs.push('This may be too much sleep for most adults');
      recs.push('Consider reducing to 7-9 hours');
    } else {
      recs.push('Good sleep duration for most adults');
    }
    
    if (cycles < 4) {
      recs.push('Consider increasing sleep cycles for better rest');
    } else if (cycles > 6) {
      recs.push('This may be too many sleep cycles');
    } else {
      recs.push('Optimal number of sleep cycles');
    }
    
    recs.push('Maintain consistent sleep schedule');
    recs.push('Create a relaxing bedtime routine');
    
    return recs;
  };

  // Handle calculation
  const handleCalculate = () => {
    if (!wakeTime) return;

    const bed = calculateBedTime(wakeTime, sleepCycles);
    const total = calculateTotalSleep(wakeTime, bed);
    const recs = generateRecommendations(total, sleepCycles);

    setBedTime(bed);
    setTotalSleep(total);
    setRecommendations(recs);

    // Add to history
    const newData: SleepData = {
      wakeTime,
      sleepCycles,
      bedTime: bed,
      totalSleep: total,
      recommendations: recs,
      timestamp: new Date()
    };

    const newHistory = [newData, ...history.slice(0, 9)];
    setHistory(newHistory);
    localStorage.setItem('sleepCycleCalculatorHistory', JSON.stringify(newHistory));
  };

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('sleepCycleCalculatorHistory');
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

  // Auto-calculate when inputs change
  useEffect(() => {
    if (wakeTime) {
      handleCalculate();
    }
  }, [wakeTime, sleepCycles]);

  // Clear history
  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('sleepCycleCalculatorHistory');
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    if (bedTime) {
      const text = `Sleep Schedule:\nWake Time: ${wakeTime}\nBed Time: ${bedTime}\nSleep Cycles: ${sleepCycles}\nTotal Sleep: ${totalSleep.toFixed(1)} hours`;
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1000);
    }
  };

  // Quick examples
  const quickExamples = [
    { wakeTime: '06:00', sleepCycles: 5, description: 'Early Bird (6 AM)' },
    { wakeTime: '07:00', sleepCycles: 5, description: 'Standard (7 AM)' },
    { wakeTime: '08:00', sleepCycles: 6, description: 'Late Riser (8 AM)' },
    { wakeTime: '05:30', sleepCycles: 4, description: 'Early Riser (5:30 AM)' }
  ];

  const handleQuickExample = (example: typeof quickExamples[0]) => {
    setWakeTime(example.wakeTime);
    setSleepCycles(example.sleepCycles);
  };

  // Chart data for sleep cycle visualization
  const cycleData = Array.from({ length: sleepCycles }, (_, i) => ({
    cycle: i + 1,
    stage: i === 0 ? 'Light Sleep' : 
           i === sleepCycles - 1 ? 'REM Sleep' : 
           i % 2 === 0 ? 'Deep Sleep' : 'Light Sleep',
    duration: 90
  }));

  // Chart data for sleep quality comparison
  const qualityData = [
    { hours: 6, quality: 60, label: '6 hours' },
    { hours: 7, quality: 80, label: '7 hours' },
    { hours: 8, quality: 90, label: '8 hours' },
    { hours: 9, quality: 85, label: '9 hours' },
    { hours: 10, quality: 70, label: '10 hours' }
  ];

  const tool = getToolById("sleep-cycle-calculator");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Sleep Cycle Calculator
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Calculate optimal bed time based on wake time and sleep cycles
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Wake Time */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Wake Time</span>
                </label>
                <input
                  type="time"
                  value={wakeTime}
                  onChange={(e) => setWakeTime(e.target.value)}
                  className="input input-bordered w-full"
                />
              </div>

              {/* Sleep Cycles */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Sleep Cycles</span>
                </label>
                <select
                  value={sleepCycles}
                  onChange={(e) => setSleepCycles(Number(e.target.value))}
                  className="select select-bordered w-full"
                >
                  <option value={4}>4 cycles (6 hours)</option>
                  <option value={5}>5 cycles (7.5 hours)</option>
                  <option value={6}>6 cycles (9 hours)</option>
                  <option value={7}>7 cycles (10.5 hours)</option>
                </select>
              </div>
            </div>

            {/* Quick Examples */}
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
            
            <div className="divider"></div>
            
            {/* Results */}
            {bedTime && (
              <div className="space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="bg-base-200 rounded-lg p-3 text-center">
                    <div className="text-sm text-base-content/70">Bed Time</div>
                    <div className="text-lg font-bold text-primary">
                      {bedTime}
                    </div>
                  </div>
                  <div className="bg-base-200 rounded-lg p-3 text-center">
                    <div className="text-sm text-base-content/70">Total Sleep</div>
                    <div className="text-lg font-bold text-secondary">
                      {totalSleep.toFixed(1)} hours
                    </div>
                  </div>
                </div>
                <div className="bg-base-200 rounded-lg p-3 text-center">
                  <div className="text-sm text-base-content/70">Sleep Cycles</div>
                  <div className="text-lg font-bold text-accent">
                    {sleepCycles} cycles ({sleepCycles * 90} minutes)
                  </div>
                </div>
                <button
                  onClick={copyToClipboard}
                  className="btn btn-sm btn-outline w-full"
                >
                  {copied ? "Copied!" : "Copy Results"}
                </button>
              </div>
            )}
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          {/* Sleep Cycle Visualization */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Sleep Cycle Breakdown</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={cycleData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="cycle" />
                    <YAxis />
                    <Tooltip 
                      formatter={(value: number) => [value, 'Minutes']}
                      labelFormatter={(label) => `Cycle ${label}`}
                    />
                    <Bar 
                      dataKey="duration" 
                      fill="#3b82f6" 
                      opacity={0.7}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Sleep Quality Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Sleep Quality by Duration</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={qualityData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis 
                      dataKey="hours" 
                      label={{ value: 'Hours of Sleep', position: 'insideBottom', offset: -5 }}
                    />
                    <YAxis 
                      label={{ value: 'Quality Score', angle: -90, position: 'insideLeft' }}
                    />
                    <Tooltip 
                      formatter={(value: number) => [value, 'Quality']}
                      labelFormatter={(label) => `${label} hours`}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="quality" 
                      stroke="#10b981" 
                      strokeWidth={2}
                      dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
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
                    <p className="text-base-content/50 text-sm">
                      No calculation history yet.
                    </p>
                  ) : (
                    history.map((item, index) => (
                      <div
                        key={index}
                        className="bg-base-200 p-3 rounded-lg text-sm"
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="font-medium">
                              {item.wakeTime} → {item.bedTime}
                            </div>
                            <div className="text-base-content/70 text-xs mt-1">
                              {item.totalSleep.toFixed(1)} hours | {item.sleepCycles} cycles
                            </div>
                            <div className="text-base-content/50 text-xs mt-1">
                              {item.timestamp.toLocaleString()}
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              setWakeTime(item.wakeTime);
                              setSleepCycles(item.sleepCycles);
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

      {/* Recommendations Section */}
      {recommendations.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Sleep Recommendations</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">General Tips:</h4>
                <ul className="space-y-1 text-sm">
                  {recommendations.slice(0, Math.ceil(recommendations.length / 2)).map((rec, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Additional Tips:</h4>
                <ul className="space-y-1 text-sm">
                  {recommendations.slice(Math.ceil(recommendations.length / 2)).map((rec, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About Sleep Cycles</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Sleep cycles consist of different stages that repeat throughout the night. Each cycle lasts approximately 90 minutes.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Sleep Stages:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Stage 1:</strong> Light sleep, easy to wake</li>
                  <li>• <strong>Stage 2:</strong> Deeper sleep, body temperature drops</li>
                  <li>• <strong>Stage 3:</strong> Deep sleep, restorative</li>
                  <li>• <strong>REM:</strong> Dream sleep, memory consolidation</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Optimal Sleep:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Adults:</strong> 7-9 hours per night</li>
                  <li>• <strong>Cycles:</strong> 4-6 complete cycles</li>
                  <li>• <strong>Timing:</strong> Consistent schedule</li>
                  <li>• <strong>Quality:</strong> Uninterrupted sleep</li>
                </ul>
              </div>
            </div>
            <div className="bg-base-200 p-3 rounded-lg">
              <h4 className="font-medium mb-2">Sleep Hygiene Tips:</h4>
              <ul className="space-y-1 text-xs">
                <li>• Keep bedroom cool, dark, and quiet</li>
                <li>• Avoid screens 1 hour before bedtime</li>
                <li>• Establish a relaxing bedtime routine</li>
                <li>• Avoid caffeine and large meals before sleep</li>
                <li>• Exercise regularly but not close to bedtime</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SleepCycleCalculator; 