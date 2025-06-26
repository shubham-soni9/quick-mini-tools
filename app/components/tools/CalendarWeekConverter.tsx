"use client";

import React, { useState, useEffect } from 'react';
import { getToolById } from "../tools-categories";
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
  const [copied, setCopied] = useState<null | "date" | "week">(null);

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

  // Copy to clipboard
  const copyToClipboard = (type: "date" | "week") => {
    const text = type === "date" 
      ? formatDate(result?.date || new Date())
      : `Week ${result?.weekNumber}, ${result?.year}`;
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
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

  const tool = getToolById("calendar-week-converter");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Calendar Week Converter
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Find week number from date and convert between different calendar week systems
            </p>
            
            {/* Week System Selection */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Week System</span>
              </label>
              <select
                value={system}
                onChange={(e) => setSystem(e.target.value)}
                className="select select-bordered w-full"
              >
                {weekSystems.map(sys => (
                  <option key={sys.value} value={sys.value}>
                    {sys.name}
                  </option>
                ))}
              </select>
              <label className="label">
                <span className="label-text-alt text-base-content/60">
                  {weekSystems.find(s => s.value === system)?.description}
                </span>
              </label>
            </div>

            {/* Conversion Tabs */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Date to Week */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-base-content">
                  Date to Week Number
                </h3>
                
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Select Date</span>
                  </label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="input input-bordered w-full"
                  />
                </div>

                <button
                  onClick={handleDateToWeek}
                  className="btn btn-primary w-full"
                >
                  Get Week Number
                </button>
              </div>

              {/* Week to Date */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-base-content">
                  Week Number to Date
                </h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Week Number</span>
                    </label>
                    <input
                      type="number"
                      value={weekNumber}
                      onChange={(e) => setWeekNumber(e.target.value)}
                      min="1"
                      max="53"
                      className="input input-bordered w-full"
                      placeholder="1-53"
                    />
                  </div>
                  
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Year</span>
                    </label>
                    <input
                      type="number"
                      value={year}
                      onChange={(e) => setYear(e.target.value)}
                      min="1900"
                      max="2100"
                      className="input input-bordered w-full"
                      placeholder="2024"
                    />
                  </div>
                </div>

                <button
                  onClick={handleWeekToDate}
                  className="btn btn-success w-full"
                >
                  Get Date
                </button>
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
                    {result.system} System Result
                  </div>
                  <div className="text-sm text-base-content/70 mt-1">
                    {formatDate(result.date)} - Week {result.weekNumber}, {result.year}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-2">
                  <div className="text-center p-2 bg-base-200 rounded">
                    <div className="text-sm text-base-content/70">Date</div>
                    <div className="text-lg font-bold">
                      {formatDate(result.date)}
                    </div>
                    <button
                      onClick={() => copyToClipboard("date")}
                      className="btn btn-xs btn-ghost mt-1"
                    >
                      {copied === "date" ? "Copied!" : "Copy"}
                    </button>
                  </div>
                  <div className="text-center p-2 bg-base-200 rounded">
                    <div className="text-sm text-base-content/70">Week</div>
                    <div className="text-lg font-bold">
                      Week {result.weekNumber}, {result.year}
                    </div>
                    <button
                      onClick={() => copyToClipboard("week")}
                      className="btn btn-xs btn-ghost mt-1"
                    >
                      {copied === "week" ? "Copied!" : "Copy"}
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
                    className="btn btn-outline btn-xs"
                  >
                    {example.description}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          {/* Week Visualization Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Week Numbers by Month (2024)</h3>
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
          </div>

          {/* History */}
          {history.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="card-title text-base">Recent Conversions</h3>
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
                          {formatDate(item.date)}
                        </span>
                        <span className="text-base-content/50 ml-2">
                          ({item.system})
                        </span>
                      </div>
                      <span className="text-sm font-medium text-primary">
                        Week {item.weekNumber}, {item.year}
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

export default CalendarWeekConverter; 