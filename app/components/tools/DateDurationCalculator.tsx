"use client";

import React, { useState, useEffect } from 'react';
import { getToolById } from "../tools-categories";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface DurationResult {
  startDate: Date;
  endDate: Date;
  days: number;
  weeks: number;
  months: number;
  years: number;
  hours: number;
  minutes: number;
  seconds: number;
  timestamp: Date;
}

const DateDurationCalculator: React.FC = () => {
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');
  const [result, setResult] = useState<DurationResult | null>(null);
  const [error, setError] = useState<string>('');
  const [history, setHistory] = useState<DurationResult[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [copied, setCopied] = useState<null | "duration" | "days" | "weeks">(null);

  // Calculate duration between two dates
  const calculateDuration = (start: Date, end: Date): DurationResult => {
    const timeDiff = Math.abs(end.getTime() - start.getTime());
    
    // Calculate different units
    const seconds = Math.floor(timeDiff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    const weeks = Math.floor(days / 7);
    
    // Calculate months and years (approximate)
    const startYear = start.getFullYear();
    const endYear = end.getFullYear();
    const startMonth = start.getMonth();
    const endMonth = end.getMonth();
    
    let years = endYear - startYear;
    let months = endMonth - startMonth;
    
    if (months < 0) {
      years--;
      months += 12;
    }
    
    // Adjust for day of month
    const startDay = start.getDate();
    const endDay = end.getDate();
    if (endDay < startDay) {
      months--;
      if (months < 0) {
        years--;
        months = 11;
      }
    }

    return {
      startDate: start,
      endDate: end,
      days,
      weeks,
      months,
      years,
      hours,
      minutes,
      seconds
    };
  };

  // Handle calculation
  const handleCalculate = () => {
    setError('');
    
    if (!startDate || !endDate) {
      setError('Please select both start and end dates');
      return;
    }

    try {
      const start = new Date(startDate);
      const end = new Date(endDate);
      
      if (isNaN(start.getTime()) || isNaN(end.getTime())) {
        setError('Please enter valid dates');
        return;
      }

      const duration = calculateDuration(start, end);
      duration.timestamp = new Date();
      
      setResult(duration);
      
      // Add to history
      const newHistory = [duration, ...history.slice(0, 9)];
      setHistory(newHistory);
      localStorage.setItem('dateDurationCalculatorHistory', JSON.stringify(newHistory));
    } catch (error) {
      setError('Calculation failed. Please check your input.');
    }
  };

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('dateDurationCalculatorHistory');
    if (savedHistory) {
      try {
        const parsed = JSON.parse(savedHistory);
        setHistory(parsed.map((item: any) => ({
          ...item,
          startDate: new Date(item.startDate),
          endDate: new Date(item.endDate),
          timestamp: new Date(item.timestamp)
        })));
      } catch (error) {
        console.error('Failed to load history');
      }
    }
  }, []);

  // Auto-calculate when both dates are selected
  useEffect(() => {
    if (startDate && endDate) {
      handleCalculate();
    }
  }, [startDate, endDate]);

  // Clear history
  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('dateDurationCalculatorHistory');
  };

  // Copy to clipboard
  const copyToClipboard = (type: "duration" | "days" | "weeks") => {
    if (!result) return;
    
    let text = '';
    switch (type) {
      case "duration":
        text = formatDuration(result);
        break;
      case "days":
        text = result.days.toString();
        break;
      case "weeks":
        text = result.weeks.toString();
        break;
    }
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Quick examples
  const quickExamples = [
    { 
      startDate: new Date().toISOString().split('T')[0], 
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      description: 'Next 30 Days' 
    },
    { 
      startDate: '2024-01-01', 
      endDate: '2024-12-31', 
      description: 'Full Year 2024' 
    },
    { 
      startDate: '2024-06-01', 
      endDate: '2024-08-31', 
      description: 'Summer 2024' 
    },
    { 
      startDate: '2020-01-01', 
      endDate: new Date().toISOString().split('T')[0],
      description: 'Since 2020' 
    }
  ];

  const handleQuickExample = (example: any) => {
    setStartDate(example.startDate);
    setEndDate(example.endDate);
  };

  // Chart data for duration visualization
  const chartData = Array.from({ length: 12 }, (_, i) => {
    const start = new Date(2024, 0, 1);
    const end = new Date(2024, i, 1);
    const duration = calculateDuration(start, end);
    
    return {
      month: end.toLocaleDateString('en-US', { month: 'short' }),
      days: duration.days,
      weeks: duration.weeks,
      months: duration.months
    };
  });

  const formatDate = (date: Date): string => {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatDuration = (duration: DurationResult): string => {
    const parts = [];
    
    if (duration.years > 0) {
      parts.push(`${duration.years} year${duration.years !== 1 ? 's' : ''}`);
    }
    if (duration.months > 0) {
      parts.push(`${duration.months} month${duration.months !== 1 ? 's' : ''}`);
    }
    if (duration.weeks > 0) {
      parts.push(`${duration.weeks} week${duration.weeks !== 1 ? 's' : ''}`);
    }
    if (duration.days > 0) {
      parts.push(`${duration.days} day${duration.days !== 1 ? 's' : ''}`);
    }
    
    return parts.join(', ');
  };

  const tool = getToolById("date-duration-calculator");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Date Duration Calculator
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Calculate duration between two dates in days, weeks, months, and years
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Start Date */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Start Date</span>
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="input input-bordered w-full"
                />
              </div>

              {/* End Date */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">End Date</span>
                </label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="input input-bordered w-full"
                />
              </div>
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
                    {formatDuration(result)}
                  </div>
                  <div className="text-sm text-base-content/70 mt-1">
                    {result.hours} hours, {result.minutes} minutes, {result.seconds} seconds
                  </div>
                  <button
                    onClick={() => copyToClipboard("duration")}
                    className="btn btn-xs btn-ghost mt-2"
                  >
                    {copied === "duration" ? "Copied!" : "Copy Duration"}
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-base-content">From:</span>
                    <br />
                    <span className="text-base-content/70">
                      {formatDate(result.startDate)}
                    </span>
                  </div>
                  <div>
                    <span className="font-medium text-base-content">To:</span>
                    <br />
                    <span className="text-base-content/70">
                      {formatDate(result.endDate)}
                    </span>
                  </div>
                </div>
                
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
                      {result.weeks}
                    </div>
                    <div className="text-xs text-base-content/50">
                      Weeks
                    </div>
                    <button
                      onClick={() => copyToClipboard("weeks")}
                      className="btn btn-xs btn-ghost mt-1"
                    >
                      {copied === "weeks" ? "Copied!" : "Copy"}
                    </button>
                  </div>
                  <div className="text-center p-3 bg-base-200 rounded-lg">
                    <div className="text-2xl font-bold text-info">
                      {result.days}
                    </div>
                    <div className="text-xs text-base-content/50">
                      Days
                    </div>
                    <button
                      onClick={() => copyToClipboard("days")}
                      className="btn btn-xs btn-ghost mt-1"
                    >
                      {copied === "days" ? "Copied!" : "Copy"}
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
                      {example.startDate} to {example.endDate}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          {/* Duration Visualization Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Duration from Start of 2024</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis 
                      dataKey="month" 
                    />
                    <YAxis />
                    <Tooltip />
                    <Line 
                      type="monotone" 
                      dataKey="days" 
                      stroke="#3B82F6" 
                      strokeWidth={2}
                      name="Days"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="weeks" 
                      stroke="#10B981" 
                      strokeWidth={2}
                      name="Weeks"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="months" 
                      stroke="#F59E0B" 
                      strokeWidth={2}
                      name="Months"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Common Duration Reference */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Common Duration Reference</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="p-3 bg-base-200 rounded-lg">
                  <div className="text-sm font-medium text-base-content">1 Week</div>
                  <div className="text-xs text-base-content/50">7 days, 168 hours</div>
                </div>
                <div className="p-3 bg-base-200 rounded-lg">
                  <div className="text-sm font-medium text-base-content">1 Month</div>
                  <div className="text-xs text-base-content/50">~30.44 days, ~730 hours</div>
                </div>
                <div className="p-3 bg-base-200 rounded-lg">
                  <div className="text-sm font-medium text-base-content">1 Quarter</div>
                  <div className="text-xs text-base-content/50">~91.31 days, ~2,191 hours</div>
                </div>
                <div className="p-3 bg-base-200 rounded-lg">
                  <div className="text-sm font-medium text-base-content">1 Year</div>
                  <div className="text-xs text-base-content/50">365.25 days, 8,766 hours</div>
                </div>
                <div className="p-3 bg-base-200 rounded-lg">
                  <div className="text-sm font-medium text-base-content">1 Decade</div>
                  <div className="text-xs text-base-content/50">3,652.5 days, 87,660 hours</div>
                </div>
                <div className="p-3 bg-base-200 rounded-lg">
                  <div className="text-sm font-medium text-base-content">1 Century</div>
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
                          {formatDate(item.startDate)}
                        </span>
                        <span className="text-base-content/50 mx-2">to</span>
                        <span className="font-medium text-base-content">
                          {formatDate(item.endDate)}
                        </span>
                      </div>
                      <span className="text-sm text-primary">
                        {formatDuration(item)}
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

export default DateDurationCalculator; 