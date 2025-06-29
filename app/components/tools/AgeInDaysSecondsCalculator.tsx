"use client";

import React, { useState, useEffect } from 'react';
import { getToolById } from "../tools-categories";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface AgeResult {
  birthDate: Date;
  currentDate: Date;
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalDays: number;
  totalHours: number;
  totalMinutes: number;
  totalSeconds: number;
  timestamp: Date;
}

const AgeInDaysSecondsCalculator: React.FC = () => {
  const [birthDate, setBirthDate] = useState<string>('');
  const [currentDate, setCurrentDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [result, setResult] = useState<AgeResult | null>(null);
  const [error, setError] = useState<string>('');
  const [history, setHistory] = useState<AgeResult[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [liveUpdate, setLiveUpdate] = useState<boolean>(true);
  const [copied, setCopied] = useState<null | "age" | "totalDays" | "totalSeconds">(null);

  // Calculate age from birth date
  const calculateAge = (birth: Date, current: Date): AgeResult => {
    const timeDiff = current.getTime() - birth.getTime();
    
    if (timeDiff < 0) {
      throw new Error('Birth date cannot be in the future');
    }
    
    // Calculate total units
    const totalSeconds = Math.floor(timeDiff / 1000);
    const totalMinutes = Math.floor(totalSeconds / 60);
    const totalHours = Math.floor(totalMinutes / 60);
    const totalDays = Math.floor(totalHours / 24);
    
    // Calculate years, months, days
    let years = current.getFullYear() - birth.getFullYear();
    let months = current.getMonth() - birth.getMonth();
    let days = current.getDate() - birth.getDate();
    
    // Adjust for negative months
    if (months < 0) {
      years--;
      months += 12;
    }
    
    // Adjust for negative days
    if (days < 0) {
      months--;
      if (months < 0) {
        years--;
        months = 11;
      }
      
      // Get days in previous month
      const prevMonth = new Date(current.getFullYear(), current.getMonth() - 1, birth.getDate());
      const daysInPrevMonth = new Date(current.getFullYear(), current.getMonth(), 0).getDate();
      days = daysInPrevMonth + days;
    }
    
    // Calculate remaining time units
    const hours = totalHours % 24;
    const minutes = totalMinutes % 60;
    const seconds = totalSeconds % 60;

    return {
      birthDate: birth,
      currentDate: current,
      years,
      months,
      days,
      hours,
      minutes,
      seconds,
      totalDays,
      totalHours,
      totalMinutes,
      totalSeconds,
      timestamp: new Date()
    };
  };

  // Handle calculation
  const handleCalculate = () => {
    setError('');
    
    if (!birthDate) {
      setError('Please enter your birth date');
      return;
    }

    try {
      const birth = new Date(birthDate);
      const current = new Date(currentDate);
      
      if (isNaN(birth.getTime()) || isNaN(current.getTime())) {
        setError('Please enter valid dates');
        return;
      }

      const age = calculateAge(birth, current);
      age.timestamp = new Date();
      
      setResult(age);
      
      // Add to history
      const newHistory = [age, ...history.slice(0, 9)];
      setHistory(newHistory);
      localStorage.setItem('ageCalculatorHistory', JSON.stringify(newHistory));
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Calculation failed. Please check your input.');
    }
  };

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('ageCalculatorHistory');
    if (savedHistory) {
      try {
        const parsed = JSON.parse(savedHistory);
        setHistory(parsed.map((item: any) => ({
          ...item,
          birthDate: new Date(item.birthDate),
          currentDate: new Date(item.currentDate),
          timestamp: new Date(item.timestamp)
        })));
      } catch (error) {
        console.error('Failed to load history');
      }
    }
  }, []);

  // Auto-calculate when birth date is entered
  useEffect(() => {
    if (birthDate) {
      handleCalculate();
    }
  }, [birthDate, currentDate]);

  // Live update timer
  useEffect(() => {
    if (liveUpdate && birthDate) {
      const timer = setInterval(() => {
        setCurrentDate(new Date().toISOString().split('T')[0]);
      }, 1000);
      
      return () => clearInterval(timer);
    }
  }, [liveUpdate, birthDate]);

  // Clear history
  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('ageCalculatorHistory');
  };

  // Copy to clipboard
  const copyToClipboard = (type: "age" | "totalDays" | "totalSeconds") => {
    if (!result) return;
    
    let text = '';
    switch (type) {
      case "age":
        text = formatAge(result);
        break;
      case "totalDays":
        text = formatNumber(result.totalDays);
        break;
      case "totalSeconds":
        text = formatNumber(result.totalSeconds);
        break;
    }
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Quick examples
  const quickExamples = [
    { 
      birthDate: '1990-01-01', 
      description: 'Born in 1990' 
    },
    { 
      birthDate: '2000-06-15', 
      description: 'Born in 2000' 
    },
    { 
      birthDate: '1985-12-25', 
      description: 'Born in 1985' 
    },
    { 
      birthDate: '1995-03-10', 
      description: 'Born in 1995' 
    }
  ];

  const handleQuickExample = (example: any) => {
    setBirthDate(example.birthDate);
  };

  // Chart data for age visualization
  const chartData = Array.from({ length: 10 }, (_, i) => {
    const age = i * 10; // 0, 10, 20, 30, 40, 50, 60, 70, 80, 90
    const birthYear = new Date().getFullYear() - age;
    const birth = new Date(birthYear, 0, 1);
    const current = new Date();
    const ageResult = calculateAge(birth, current);
    
    return {
      age,
      totalDays: ageResult.totalDays,
      totalHours: ageResult.totalHours,
      totalMinutes: ageResult.totalMinutes
    };
  });

  const formatDate = (date: Date): string => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatAge = (age: AgeResult): string => {
    const parts = [];
    
    if (age.years > 0) {
      parts.push(`${age.years} year${age.years !== 1 ? 's' : ''}`);
    }
    if (age.months > 0) {
      parts.push(`${age.months} month${age.months !== 1 ? 's' : ''}`);
    }
    if (age.days > 0) {
      parts.push(`${age.days} day${age.days !== 1 ? 's' : ''}`);
    }
    
    return parts.join(', ');
  };

  const formatNumber = (num: number): string => {
    return num.toLocaleString();
  };

  const tool = getToolById("age-in-days-seconds-calculator");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Age in Days/Seconds Calculator
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Calculate exact age in days, hours, minutes, and seconds from birth date
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Birth Date */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Birth Date</span>
                </label>
                <input
                  type="date"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  max={new Date().toISOString().split('T')[0]}
                  className="input input-bordered w-full"
                />
              </div>

              {/* Current Date */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Current Date</span>
                </label>
                <input
                  type="date"
                  value={currentDate}
                  onChange={(e) => setCurrentDate(e.target.value)}
                  className="input input-bordered w-full"
                />
              </div>
            </div>

            {/* Live Update Toggle */}
            <div className="form-control">
              <label className="label cursor-pointer">
                <span className="label-text">Live update (updates every second)</span>
                <input
                  type="checkbox"
                  checked={liveUpdate}
                  onChange={(e) => setLiveUpdate(e.target.checked)}
                  className="checkbox checkbox-primary"
                />
              </label>
            </div>

            {error && (
              <div className="alert alert-error">
                <span>{error}</span>
              </div>
            )}
            
            <div className="divider"></div>
            
            {/* Result Display */}
            {result && (
              <div className="space-y-3">
                <div className="text-center p-4 bg-primary/10 rounded-lg">
                  <div className="text-2xl font-bold text-primary">
                    {formatAge(result)}
                  </div>
                  <div className="text-sm text-base-content/70 mt-1">
                    {result.hours}h {result.minutes}m {result.seconds}s
                  </div>
                  <button
                    onClick={() => copyToClipboard("age")}
                    className="btn btn-xs btn-ghost mt-2"
                  >
                    {copied === "age" ? "Copied!" : "Copy Age"}
                  </button>
                </div>
                
                {/* Age Breakdown */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-3 bg-base-200 rounded-lg">
                    <div className="text-2xl font-bold text-primary">
                      {result.years}
                    </div>
                    <div className="text-xs text-base-content/50">
                      Years
                    </div>
                  </div>
                  <div className="text-center p-3 bg-base-200 rounded-lg">
                    <div className="text-2xl font-bold text-success">
                      {result.months}
                    </div>
                    <div className="text-xs text-base-content/50">
                      Months
                    </div>
                  </div>
                  <div className="text-center p-3 bg-base-200 rounded-lg">
                    <div className="text-2xl font-bold text-warning">
                      {result.days}
                    </div>
                    <div className="text-xs text-base-content/50">
                      Days
                    </div>
                  </div>
                  <div className="text-center p-3 bg-base-200 rounded-lg">
                    <div className="text-2xl font-bold text-info">
                      {result.hours}
                    </div>
                    <div className="text-xs text-base-content/50">
                      Hours
                    </div>
                  </div>
                </div>
                
                {/* Total Units */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-3 bg-base-200 rounded-lg">
                    <div className="text-sm font-medium text-base-content">
                      Total Days
                    </div>
                    <div className="text-lg font-bold text-primary">
                      {formatNumber(result.totalDays)}
                    </div>
                    <button
                      onClick={() => copyToClipboard("totalDays")}
                      className="btn btn-xs btn-ghost mt-1"
                    >
                      {copied === "totalDays" ? "Copied!" : "Copy"}
                    </button>
                  </div>
                  <div className="p-3 bg-base-200 rounded-lg">
                    <div className="text-sm font-medium text-base-content">
                      Total Hours
                    </div>
                    <div className="text-lg font-bold text-success">
                      {formatNumber(result.totalHours)}
                    </div>
                  </div>
                  <div className="p-3 bg-base-200 rounded-lg">
                    <div className="text-sm font-medium text-base-content">
                      Total Seconds
                    </div>
                    <div className="text-lg font-bold text-warning">
                      {formatNumber(result.totalSeconds)}
                    </div>
                    <button
                      onClick={() => copyToClipboard("totalSeconds")}
                      className="btn btn-xs btn-ghost mt-1"
                    >
                      {copied === "totalSeconds" ? "Copied!" : "Copy"}
                    </button>
                  </div>
                </div>
              </div>
            )}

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
                    className="btn btn-outline btn-xs text-left"
                  >
                    <div className="text-xs">{example.description}</div>
                    <div className="text-xs text-base-content/50">
                      {example.birthDate}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          {/* Age Visualization Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Age vs Time Units</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis 
                      dataKey="age" 
                    />
                    <YAxis />
                    <Tooltip />
                    <Line 
                      type="monotone" 
                      dataKey="totalDays" 
                      stroke="#3B82F6" 
                      strokeWidth={2}
                      name="Total Days"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="totalHours" 
                      stroke="#10B981" 
                      strokeWidth={2}
                      name="Total Hours"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="totalMinutes" 
                      stroke="#F59E0B" 
                      strokeWidth={2}
                      name="Total Minutes"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Age Milestones */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Age Milestones</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-3 bg-base-200 rounded-lg">
                  <div className="text-sm font-medium text-base-content">1 Day</div>
                  <div className="text-xs text-base-content/50">24 hours, 1,440 minutes</div>
                </div>
                <div className="p-3 bg-base-200 rounded-lg">
                  <div className="text-sm font-medium text-base-content">1 Week</div>
                  <div className="text-xs text-base-content/50">7 days, 168 hours</div>
                </div>
                <div className="p-3 bg-base-200 rounded-lg">
                  <div className="text-sm font-medium text-base-content">1 Month</div>
                  <div className="text-xs text-base-content/50">~30.44 days, ~730 hours</div>
                </div>
                <div className="p-3 bg-base-200 rounded-lg">
                  <div className="text-sm font-medium text-base-content">1 Year</div>
                  <div className="text-xs text-base-content/50">365.25 days, 8,766 hours</div>
                </div>
                <div className="p-3 bg-base-200 rounded-lg">
                  <div className="text-sm font-medium text-base-content">10 Years</div>
                  <div className="text-xs text-base-content/50">3,652.5 days, 87,660 hours</div>
                </div>
                <div className="p-3 bg-base-200 rounded-lg">
                  <div className="text-sm font-medium text-base-content">25 Years</div>
                  <div className="text-xs text-base-content/50">9,131.25 days, 219,150 hours</div>
                </div>
                <div className="p-3 bg-base-200 rounded-lg">
                  <div className="text-sm font-medium text-base-content">50 Years</div>
                  <div className="text-xs text-base-content/50">18,262.5 days, 438,300 hours</div>
                </div>
                <div className="p-3 bg-base-200 rounded-lg">
                  <div className="text-sm font-medium text-base-content">100 Years</div>
                  <div className="text-xs text-base-content/50">36,525 days, 876,600 hours</div>
                </div>
              </div>
            </div>
          </div>

          {/* History */}
          {history.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="card-title text-base">Recent Calculations</h3>
                  <button
                    onClick={clearHistory}
                    className="btn btn-xs btn-error"
                  >
                    Clear History
                  </button>
                </div>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {history.slice(0, 5).map((item, index) => (
                    <div key={index} className="flex justify-between items-center p-3 bg-base-200 rounded-lg">
                      <div className="text-sm">
                        <span className="font-medium text-base-content">
                          {formatDate(item.birthDate)}
                        </span>
                      </div>
                      <span className="text-sm text-primary">
                        {formatAge(item)} ({formatNumber(item.totalDays)} days)
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AgeInDaysSecondsCalculator; 