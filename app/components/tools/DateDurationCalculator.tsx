'use client';

import React, { useState, useEffect } from 'react';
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

  return (
    <div className="space-y-6">
      {/* Main Calculator */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Date Duration Calculator
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {/* Start Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Start Date
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            />
          </div>

          {/* End Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              End Date
            </label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            />
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md">
            <p className="text-red-800 dark:text-red-200 text-sm">{error}</p>
          </div>
        )}

        {/* Result Display */}
        {result && (
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-md">
            <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">
              Duration Result
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-medium text-blue-800 dark:text-blue-200">From:</span>
                <br />
                <span className="text-blue-700 dark:text-blue-300">
                  {formatDate(result.startDate)}
                </span>
              </div>
              <div>
                <span className="font-medium text-blue-800 dark:text-blue-200">To:</span>
                <br />
                <span className="text-blue-700 dark:text-blue-300">
                  {formatDate(result.endDate)}
                </span>
              </div>
            </div>
            
            <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-3 bg-white dark:bg-gray-700 rounded-md">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {result.years}
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  Years
                </div>
              </div>
              <div className="text-center p-3 bg-white dark:bg-gray-700 rounded-md">
                <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                  {result.months}
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  Months
                </div>
              </div>
              <div className="text-center p-3 bg-white dark:bg-gray-700 rounded-md">
                <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                  {result.weeks}
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  Weeks
                </div>
              </div>
              <div className="text-center p-3 bg-white dark:bg-gray-700 rounded-md">
                <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                  {result.days}
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  Days
                </div>
              </div>
            </div>
            
            <div className="mt-4 p-3 bg-white dark:bg-gray-700 rounded-md">
              <div className="text-sm text-gray-600 dark:text-gray-300">
                <span className="font-medium">Total Duration:</span> {formatDuration(result)}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {result.hours} hours, {result.minutes} minutes, {result.seconds} seconds
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Quick Examples */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
          Quick Examples
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {quickExamples.map((example, index) => (
            <button
              key={index}
              onClick={() => handleQuickExample(example)}
              className="p-3 text-sm bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-md transition duration-200 text-gray-700 dark:text-gray-300 text-left"
            >
              <div className="font-medium">{example.description}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {example.startDate} to {example.endDate}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Duration Visualization Chart */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
          Duration from Start of 2024
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis 
                dataKey="month" 
                stroke="#6B7280"
                tick={{ fill: '#6B7280', fontSize: 12 }}
              />
              <YAxis 
                stroke="#6B7280"
                tick={{ fill: '#6B7280', fontSize: 12 }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  color: '#F9FAFB'
                }}
              />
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

      {/* Common Duration Reference */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
          Common Duration Reference
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-md">
            <div className="text-sm font-medium text-gray-900 dark:text-white">1 Week</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">7 days, 168 hours</div>
          </div>
          <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-md">
            <div className="text-sm font-medium text-gray-900 dark:text-white">1 Month</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">~30.44 days, ~730 hours</div>
          </div>
          <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-md">
            <div className="text-sm font-medium text-gray-900 dark:text-white">1 Quarter</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">~91.31 days, ~2,191 hours</div>
          </div>
          <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-md">
            <div className="text-sm font-medium text-gray-900 dark:text-white">1 Year</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">365.25 days, 8,766 hours</div>
          </div>
          <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-md">
            <div className="text-sm font-medium text-gray-900 dark:text-white">1 Decade</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">3,652.5 days, 87,660 hours</div>
          </div>
          <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-md">
            <div className="text-sm font-medium text-gray-900 dark:text-white">1 Century</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">36,525 days, 876,600 hours</div>
          </div>
        </div>
      </div>

      {/* History */}
      {history.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
              Recent Calculations
            </h3>
            <button
              onClick={clearHistory}
              className="text-sm text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
            >
              Clear History
            </button>
          </div>
          <div className="space-y-2">
            {history.slice(0, 5).map((item, index) => (
              <div key={index} className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-md">
                <div className="text-sm">
                  <span className="font-medium text-gray-900 dark:text-white">
                    {formatDate(item.startDate)}
                  </span>
                  <span className="text-gray-500 dark:text-gray-400 mx-2">to</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {formatDate(item.endDate)}
                  </span>
                </div>
                <span className="text-sm text-blue-600 dark:text-blue-400">
                  {formatDuration(item)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DateDurationCalculator; 