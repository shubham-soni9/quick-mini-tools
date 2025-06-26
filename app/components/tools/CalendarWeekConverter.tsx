'use client';

import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface WeekInfo {
  date: Date;
  weekNumber: number;
  year: number;
  system: string;
}

const CalendarWeekConverter: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [weekNumber, setWeekNumber] = useState<string>('');
  const [year, setYear] = useState<string>(new Date().getFullYear().toString());
  const [system, setSystem] = useState<string>('ISO');
  const [result, setResult] = useState<WeekInfo | null>(null);
  const [error, setError] = useState<string>('');
  const [history, setHistory] = useState<WeekInfo[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);

  const weekSystems = [
    { value: 'ISO', name: 'ISO 8601 (International)', description: 'Weeks start on Monday, week 1 contains January 4th' },
    { value: 'US', name: 'US Standard', description: 'Weeks start on Sunday, week 1 contains January 1st' },
    { value: 'UK', name: 'UK Standard', description: 'Weeks start on Monday, week 1 contains January 1st' },
    { value: 'MiddleEast', name: 'Middle Eastern', description: 'Weeks start on Saturday, week 1 contains January 1st' }
  ];

  // Get ISO week number
  const getISOWeek = (date: Date): number => {
    const d = new Date(date.getTime());
    d.setHours(0, 0, 0, 0);
    // Thursday in current week decides the year
    d.setDate(d.getDate() + 3 - (d.getDay() + 6) % 7);
    // January 4 is always in week 1
    const week1 = new Date(d.getFullYear(), 0, 4);
    // Adjust to Thursday in week 1 and count number of weeks from date to week1
    const week1Thursday = new Date(week1.getTime() + 3 * 24 * 60 * 60 * 1000 - (week1.getDay() + 6) % 7 * 24 * 60 * 60 * 1000);
    const weekNum = 1 + Math.round(((d.getTime() - week1Thursday.getTime()) / 86400000 - 3 + (week1Thursday.getDay() + 6) % 7) / 7);
    return weekNum;
  };

  // Get US week number (weeks start on Sunday)
  const getUSWeek = (date: Date): number => {
    const startOfYear = new Date(date.getFullYear(), 0, 1);
    const days = Math.floor((date.getTime() - startOfYear.getTime()) / (24 * 60 * 60 * 1000));
    return Math.ceil((days + startOfYear.getDay() + 1) / 7);
  };

  // Get UK week number (weeks start on Monday)
  const getUKWeek = (date: Date): number => {
    const startOfYear = new Date(date.getFullYear(), 0, 1);
    const days = Math.floor((date.getTime() - startOfYear.getTime()) / (24 * 60 * 60 * 1000));
    const dayOfWeek = startOfYear.getDay() || 7; // Convert Sunday (0) to 7
    return Math.ceil((days + dayOfWeek) / 7);
  };

  // Get Middle Eastern week number (weeks start on Saturday)
  const getMiddleEastWeek = (date: Date): number => {
    const startOfYear = new Date(date.getFullYear(), 0, 1);
    const days = Math.floor((date.getTime() - startOfYear.getTime()) / (24 * 60 * 60 * 1000));
    const dayOfWeek = (startOfYear.getDay() + 1) % 7; // Convert to Saturday = 0
    return Math.ceil((days + dayOfWeek + 1) / 7);
  };

  // Get week number based on system
  const getWeekNumber = (date: Date, system: string): number => {
    switch (system) {
      case 'ISO':
        return getISOWeek(date);
      case 'US':
        return getUSWeek(date);
      case 'UK':
        return getUKWeek(date);
      case 'MiddleEast':
        return getMiddleEastWeek(date);
      default:
        return getISOWeek(date);
    }
  };

  // Get date from week number
  const getDateFromWeek = (weekNum: number, year: number, system: string): Date => {
    let startOfYear: Date;
    let dayOffset: number;

    switch (system) {
      case 'ISO':
        // Find the first Thursday of the year
        startOfYear = new Date(year, 0, 1);
        const firstThursday = new Date(startOfYear.getTime());
        while (firstThursday.getDay() !== 4) {
          firstThursday.setDate(firstThursday.getDate() + 1);
        }
        // Go back to Monday of that week
        dayOffset = (weekNum - 1) * 7 - 3;
        return new Date(firstThursday.getTime() + dayOffset * 24 * 60 * 60 * 1000);
      
      case 'US':
        startOfYear = new Date(year, 0, 1);
        dayOffset = (weekNum - 1) * 7 - startOfYear.getDay();
        return new Date(startOfYear.getTime() + dayOffset * 24 * 60 * 60 * 1000);
      
      case 'UK':
        startOfYear = new Date(year, 0, 1);
        const dayOfWeek = startOfYear.getDay() || 7;
        dayOffset = (weekNum - 1) * 7 - (dayOfWeek - 1);
        return new Date(startOfYear.getTime() + dayOffset * 24 * 60 * 60 * 1000);
      
      case 'MiddleEast':
        startOfYear = new Date(year, 0, 1);
        const saturdayOffset = (startOfYear.getDay() + 1) % 7;
        dayOffset = (weekNum - 1) * 7 - saturdayOffset;
        return new Date(startOfYear.getTime() + dayOffset * 24 * 60 * 60 * 1000);
      
      default:
        return new Date();
    }
  };

  // Handle date to week conversion
  const handleDateToWeek = () => {
    setError('');
    
    if (!selectedDate) {
      setError('Please select a date');
      return;
    }

    try {
      const date = new Date(selectedDate);
      if (isNaN(date.getTime())) {
        setError('Please enter a valid date');
        return;
      }

      const weekNum = getWeekNumber(date, system);
      const result: WeekInfo = {
        date,
        weekNumber: weekNum,
        year: date.getFullYear(),
        system
      };

      setResult(result);
      
      // Add to history
      const newHistory = [result, ...history.slice(0, 9)];
      setHistory(newHistory);
      localStorage.setItem('calendarWeekConverterHistory', JSON.stringify(newHistory));
    } catch (error) {
      setError('Conversion failed. Please check your input.');
    }
  };

  // Handle week to date conversion
  const handleWeekToDate = () => {
    setError('');
    
    if (!weekNumber || !year) {
      setError('Please enter both week number and year');
      return;
    }

    const weekNum = parseInt(weekNumber);
    const yearNum = parseInt(year);

    if (isNaN(weekNum) || isNaN(yearNum)) {
      setError('Please enter valid numbers');
      return;
    }

    if (weekNum < 1 || weekNum > 53) {
      setError('Week number must be between 1 and 53');
      return;
    }

    if (yearNum < 1900 || yearNum > 2100) {
      setError('Year must be between 1900 and 2100');
      return;
    }

    try {
      const date = getDateFromWeek(weekNum, yearNum, system);
      const result: WeekInfo = {
        date,
        weekNumber: weekNum,
        year: yearNum,
        system
      };

      setResult(result);
      
      // Add to history
      const newHistory = [result, ...history.slice(0, 9)];
      setHistory(newHistory);
      localStorage.setItem('calendarWeekConverterHistory', JSON.stringify(newHistory));
    } catch (error) {
      setError('Conversion failed. Please check your input.');
    }
  };

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('calendarWeekConverterHistory');
    if (savedHistory) {
      try {
        const parsed = JSON.parse(savedHistory);
        setHistory(parsed.map((item: any) => ({
          ...item,
          date: new Date(item.date)
        })));
      } catch (error) {
        console.error('Failed to load history');
      }
    }
  }, []);

  // Clear history
  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('calendarWeekConverterHistory');
  };

  // Quick examples
  const quickExamples = [
    { date: new Date().toISOString().split('T')[0], description: 'Today\'s Week Number' },
    { date: '2024-01-01', description: 'New Year 2024' },
    { date: '2024-12-31', description: 'End of Year 2024' },
    { week: 1, year: 2024, description: 'Week 1, 2024' }
  ];

  const handleQuickExample = (example: any) => {
    if (example.date) {
      setSelectedDate(example.date);
      setWeekNumber('');
    } else if (example.week) {
      setWeekNumber(example.week.toString());
      setYear(example.year.toString());
      setSelectedDate('');
    }
  };

  // Chart data for week visualization
  const chartData = Array.from({ length: 12 }, (_, i) => {
    const month = i;
    const date = new Date(2024, month, 15); // Middle of each month
    const isoWeek = getISOWeek(date);
    const usWeek = getUSWeek(date);
    
    return {
      month: date.toLocaleDateString('en-US', { month: 'short' }),
      isoWeek,
      usWeek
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

  return (
    <div className="space-y-6">
      {/* Main Converter */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Calendar Week Converter
        </h2>
        
        {/* Week System Selection */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Week System
          </label>
          <select
            value={system}
            onChange={(e) => setSystem(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
          >
            {weekSystems.map(sys => (
              <option key={sys.value} value={sys.value}>
                {sys.name}
              </option>
            ))}
          </select>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {weekSystems.find(s => s.value === system)?.description}
          </p>
        </div>

        {/* Conversion Tabs */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Date to Week */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
              Date to Week Number
            </h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Select Date
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              />
            </div>

            <button
              onClick={handleDateToWeek}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition duration-200"
            >
              Get Week Number
            </button>
          </div>

          {/* Week to Date */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
              Week Number to Date
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Week Number
                </label>
                <input
                  type="number"
                  value={weekNumber}
                  onChange={(e) => setWeekNumber(e.target.value)}
                  min="1"
                  max="53"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                  placeholder="1-53"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Year
                </label>
                <input
                  type="number"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  min="1900"
                  max="2100"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                  placeholder="2024"
                />
              </div>
            </div>

            <button
              onClick={handleWeekToDate}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-md transition duration-200"
            >
              Get Date
            </button>
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className="mt-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md">
            <p className="text-red-800 dark:text-red-200 text-sm">{error}</p>
          </div>
        )}

        {/* Result Display */}
        {result && (
          <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-md">
            <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">
              Result ({result.system} System)
            </h4>
            <div className="space-y-2 text-sm">
              <p className="text-blue-800 dark:text-blue-200">
                <span className="font-medium">Date:</span> {formatDate(result.date)}
              </p>
              <p className="text-blue-800 dark:text-blue-200">
                <span className="font-medium">Week Number:</span> {result.weekNumber}
              </p>
              <p className="text-blue-800 dark:text-blue-200">
                <span className="font-medium">Year:</span> {result.year}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Quick Examples */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
          Quick Examples
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {quickExamples.map((example, index) => (
            <button
              key={index}
              onClick={() => handleQuickExample(example)}
              className="p-3 text-sm bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-md transition duration-200 text-gray-700 dark:text-gray-300"
            >
              {example.description}
            </button>
          ))}
        </div>
      </div>

      {/* Week Visualization Chart */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
          Week Numbers by Month (2024)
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
                dataKey="isoWeek" 
                stroke="#3B82F6" 
                strokeWidth={2}
                name="ISO Week"
              />
              <Line 
                type="monotone" 
                dataKey="usWeek" 
                stroke="#10B981" 
                strokeWidth={2}
                name="US Week"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* History */}
      {history.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
              Recent Conversions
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
                    {formatDate(item.date)}
                  </span>
                  <span className="text-gray-500 dark:text-gray-400 ml-2">
                    ({item.system})
                  </span>
                </div>
                <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                  Week {item.weekNumber}, {item.year}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CalendarWeekConverter; 