'use client';

import React, { useState, useEffect } from 'react';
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
      totalSeconds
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

  return (
    <div className="space-y-6">
      {/* Main Calculator */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Age in Days/Seconds Calculator
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {/* Birth Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Birth Date
            </label>
            <input
              type="date"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              max={new Date().toISOString().split('T')[0]}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            />
          </div>

          {/* Current Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Current Date
            </label>
            <input
              type="date"
              value={currentDate}
              onChange={(e) => setCurrentDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            />
          </div>
        </div>

        {/* Live Update Toggle */}
        <div className="mb-4">
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={liveUpdate}
              onChange={(e) => setLiveUpdate(e.target.checked)}
              className="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
            />
            <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">
              Live update (updates every second)
            </span>
          </label>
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
              Age Calculation Result
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm mb-4">
              <div>
                <span className="font-medium text-blue-800 dark:text-blue-200">Birth Date:</span>
                <br />
                <span className="text-blue-700 dark:text-blue-300">
                  {formatDate(result.birthDate)}
                </span>
              </div>
              <div>
                <span className="font-medium text-blue-800 dark:text-blue-200">Current Date:</span>
                <br />
                <span className="text-blue-700 dark:text-blue-300">
                  {formatDate(result.currentDate)}
                </span>
              </div>
            </div>
            
            {/* Age Breakdown */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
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
                  {result.days}
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  Days
                </div>
              </div>
              <div className="text-center p-3 bg-white dark:bg-gray-700 rounded-md">
                <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                  {result.hours}
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  Hours
                </div>
              </div>
            </div>
            
            {/* Total Units */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-3 bg-white dark:bg-gray-700 rounded-md">
                <div className="text-sm font-medium text-gray-900 dark:text-white">
                  Total Days
                </div>
                <div className="text-lg font-bold text-blue-600 dark:text-blue-400">
                  {formatNumber(result.totalDays)}
                </div>
              </div>
              <div className="p-3 bg-white dark:bg-gray-700 rounded-md">
                <div className="text-sm font-medium text-gray-900 dark:text-white">
                  Total Hours
                </div>
                <div className="text-lg font-bold text-green-600 dark:text-green-400">
                  {formatNumber(result.totalHours)}
                </div>
              </div>
              <div className="p-3 bg-white dark:bg-gray-700 rounded-md">
                <div className="text-sm font-medium text-gray-900 dark:text-white">
                  Total Seconds
                </div>
                <div className="text-lg font-bold text-purple-600 dark:text-purple-400">
                  {formatNumber(result.totalSeconds)}
                </div>
              </div>
            </div>
            
            <div className="mt-4 p-3 bg-white dark:bg-gray-700 rounded-md">
              <div className="text-sm text-gray-600 dark:text-gray-300">
                <span className="font-medium">Age:</span> {formatAge(result)}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {result.hours}h {result.minutes}m {result.seconds}s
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
                {example.birthDate}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Age Visualization Chart */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
          Age vs Time Units
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis 
                dataKey="age" 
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

      {/* Age Milestones */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
          Age Milestones
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-md">
            <div className="text-sm font-medium text-gray-900 dark:text-white">1 Day</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">24 hours, 1,440 minutes</div>
          </div>
          <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-md">
            <div className="text-sm font-medium text-gray-900 dark:text-white">1 Week</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">7 days, 168 hours</div>
          </div>
          <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-md">
            <div className="text-sm font-medium text-gray-900 dark:text-white">1 Month</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">~30.44 days, ~730 hours</div>
          </div>
          <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-md">
            <div className="text-sm font-medium text-gray-900 dark:text-white">1 Year</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">365.25 days, 8,766 hours</div>
          </div>
          <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-md">
            <div className="text-sm font-medium text-gray-900 dark:text-white">10 Years</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">3,652.5 days, 87,660 hours</div>
          </div>
          <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-md">
            <div className="text-sm font-medium text-gray-900 dark:text-white">25 Years</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">9,131.25 days, 219,150 hours</div>
          </div>
          <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-md">
            <div className="text-sm font-medium text-gray-900 dark:text-white">50 Years</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">18,262.5 days, 438,300 hours</div>
          </div>
          <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-md">
            <div className="text-sm font-medium text-gray-900 dark:text-white">100 Years</div>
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
                    {formatDate(item.birthDate)}
                  </span>
                </div>
                <span className="text-sm text-blue-600 dark:text-blue-400">
                  {formatAge(item)} ({formatNumber(item.totalDays)} days)
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AgeInDaysSecondsCalculator; 