"use client";

import React, { useState, useEffect } from 'react';
import { getToolById } from "../tools-categories";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface TimezoneConversion {
  fromTimezone: string;
  toTimezone: string;
  fromTime: string;
  toTime: string;
  offset: number;
  timestamp: Date;
}

const TimezoneOffsetConverter: React.FC = () => {
  const [fromTimezone, setFromTimezone] = useState<string>('UTC');
  const [toTimezone, setToTimezone] = useState<string>('America/New_York');
  const [fromTime, setFromTime] = useState<string>('');
  const [result, setResult] = useState<TimezoneConversion | null>(null);
  const [error, setError] = useState<string>('');
  const [history, setHistory] = useState<TimezoneConversion[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [copied, setCopied] = useState<null | "from" | "to">(null);

  const timezones = [
    { value: 'UTC', name: 'UTC (Coordinated Universal Time)', offset: 0 },
    { value: 'America/New_York', name: 'EST/EDT (Eastern Time)', offset: -5 },
    { value: 'America/Chicago', name: 'CST/CDT (Central Time)', offset: -6 },
    { value: 'America/Denver', name: 'MST/MDT (Mountain Time)', offset: -7 },
    { value: 'America/Los_Angeles', name: 'PST/PDT (Pacific Time)', offset: -8 },
    { value: 'Europe/London', name: 'GMT/BST (London)', offset: 0 },
    { value: 'Europe/Paris', name: 'CET/CEST (Paris)', offset: 1 },
    { value: 'Europe/Berlin', name: 'CET/CEST (Berlin)', offset: 1 },
    { value: 'Europe/Rome', name: 'CET/CEST (Rome)', offset: 1 },
    { value: 'Europe/Moscow', name: 'MSK (Moscow)', offset: 3 },
    { value: 'Asia/Tokyo', name: 'JST (Tokyo)', offset: 9 },
    { value: 'Asia/Shanghai', name: 'CST (Shanghai)', offset: 8 },
    { value: 'Asia/Hong_Kong', name: 'HKT (Hong Kong)', offset: 8 },
    { value: 'Asia/Singapore', name: 'SGT (Singapore)', offset: 8 },
    { value: 'Asia/Kolkata', name: 'IST (India)', offset: 5.5 },
    { value: 'Asia/Dubai', name: 'GST (Dubai)', offset: 4 },
    { value: 'Australia/Sydney', name: 'AEST/AEDT (Sydney)', offset: 10 },
    { value: 'Australia/Melbourne', name: 'AEST/AEDT (Melbourne)', offset: 10 },
    { value: 'Pacific/Auckland', name: 'NZST/NZDT (Auckland)', offset: 12 },
    { value: 'America/Toronto', name: 'EST/EDT (Toronto)', offset: -5 },
    { value: 'America/Vancouver', name: 'PST/PDT (Vancouver)', offset: -8 },
    { value: 'Europe/Amsterdam', name: 'CET/CEST (Amsterdam)', offset: 1 },
    { value: 'Europe/Madrid', name: 'CET/CEST (Madrid)', offset: 1 },
    { value: 'Europe/Stockholm', name: 'CET/CEST (Stockholm)', offset: 1 },
    { value: 'Europe/Zurich', name: 'CET/CEST (Zurich)', offset: 1 },
    { value: 'Asia/Seoul', name: 'KST (Seoul)', offset: 9 },
    { value: 'Asia/Bangkok', name: 'ICT (Bangkok)', offset: 7 },
    { value: 'Asia/Jakarta', name: 'WIB (Jakarta)', offset: 7 },
    { value: 'Asia/Manila', name: 'PHT (Manila)', offset: 8 },
    { value: 'America/Mexico_City', name: 'CST/CDT (Mexico City)', offset: -6 },
    { value: 'America/Sao_Paulo', name: 'BRT/BRST (São Paulo)', offset: -3 },
    { value: 'America/Buenos_Aires', name: 'ART (Buenos Aires)', offset: -3 },
    { value: 'Africa/Cairo', name: 'EET/EEST (Cairo)', offset: 2 },
    { value: 'Africa/Johannesburg', name: 'SAST (Johannesburg)', offset: 2 },
    { value: 'Africa/Lagos', name: 'WAT (Lagos)', offset: 1 }
  ];

  // Get current time in a timezone
  const getTimeInTimezone = (timezone: string, date?: Date): Date => {
    const targetDate = date || new Date();
    const utc = targetDate.getTime() + (targetDate.getTimezoneOffset() * 60000);
    const targetTimezone = timezones.find(tz => tz.value === timezone);
    
    if (!targetTimezone) {
      return targetDate;
    }

    // Simple offset calculation (doesn't account for DST)
    const offsetHours = targetTimezone.offset;
    return new Date(utc + (offsetHours * 3600000));
  };

  // Convert time between timezones
  const convertTimezone = (time: string, fromTz: string, toTz: string): string => {
    if (!time) return '';

    try {
      // Parse the input time
      const [hours, minutes] = time.split(':').map(Number);
      const date = new Date();
      date.setHours(hours, minutes, 0, 0);

      // Get time in from timezone
      const fromTime = getTimeInTimezone(fromTz, date);
      
      // Convert to target timezone
      const toTime = getTimeInTimezone(toTz, fromTime);
      
      return toTime.toTimeString().slice(0, 5);
    } catch (error) {
      throw new Error('Invalid time format');
    }
  };

  // Get timezone offset in hours
  const getTimezoneOffset = (fromTz: string, toTz: string): number => {
    const fromTimezone = timezones.find(tz => tz.value === fromTz);
    const toTimezone = timezones.find(tz => tz.value === toTz);
    
    if (!fromTimezone || !toTimezone) return 0;
    
    return toTimezone.offset - fromTimezone.offset;
  };

  // Handle conversion
  const handleConvert = () => {
    setError('');
    
    if (!fromTime) {
      setError('Please enter a time');
      return;
    }

    if (fromTimezone === toTimezone) {
      setResult({
        fromTimezone,
        toTimezone,
        fromTime,
        toTime: fromTime,
        offset: 0,
        timestamp: new Date()
      });
      return;
    }

    try {
      const convertedTime = convertTimezone(fromTime, fromTimezone, toTimezone);
      const offset = getTimezoneOffset(fromTimezone, toTimezone);
      
      const result: TimezoneConversion = {
        fromTimezone,
        toTimezone,
        fromTime,
        toTime: convertedTime,
        offset,
        timestamp: new Date()
      };

      setResult(result);
      
      // Add to history
      const newHistory = [result, ...history.slice(0, 9)];
      setHistory(newHistory);
      localStorage.setItem('timezoneConverterHistory', JSON.stringify(newHistory));
    } catch (error) {
      setError('Conversion failed. Please check your input.');
    }
  };

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('timezoneConverterHistory');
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

  // Auto-convert when inputs change
  useEffect(() => {
    if (fromTime) {
      handleConvert();
    }
  }, [fromTime, fromTimezone, toTimezone]);

  // Clear history
  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('timezoneConverterHistory');
  };

  // Copy to clipboard
  const copyToClipboard = (type: "from" | "to") => {
    const text = type === "from" 
      ? `${formatTimezoneName(result?.fromTimezone || '')} ${result?.fromTime || ''}`
      : `${formatTimezoneName(result?.toTimezone || '')} ${result?.toTime || ''}`;
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Quick examples
  const quickExamples = [
    { fromTime: '09:00', fromTimezone: 'UTC', toTimezone: 'America/New_York', description: '9 AM UTC to EST' },
    { fromTime: '14:00', fromTimezone: 'America/New_York', toTimezone: 'Asia/Tokyo', description: '2 PM EST to JST' },
    { fromTime: '18:00', fromTimezone: 'Europe/London', toTimezone: 'Asia/Kolkata', description: '6 PM GMT to IST' },
    { fromTime: '12:00', fromTimezone: 'Asia/Tokyo', toTimezone: 'America/Los_Angeles', description: '12 PM JST to PST' }
  ];

  const handleQuickExample = (example: any) => {
    setFromTime(example.fromTime);
    setFromTimezone(example.fromTimezone);
    setToTimezone(example.toTimezone);
  };

  // Chart data for timezone visualization
  const chartData = timezones.slice(0, 10).map(tz => ({
    timezone: tz.name.split(' ')[0],
    offset: tz.offset,
    currentTime: getTimeInTimezone(tz.value).toTimeString().slice(0, 5)
  }));

  const getCurrentTimeInTimezone = (timezone: string): string => {
    return getTimeInTimezone(timezone).toTimeString().slice(0, 5);
  };

  const formatTimezoneName = (timezone: string): string => {
    const tz = timezones.find(t => t.value === timezone);
    return tz ? tz.name.split(' ')[0] : timezone;
  };

  const tool = getToolById("timezone-offset-converter-utc-ist-est");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Timezone Offset Converter
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Convert between timezones including UTC, IST, EST, and other global time zones
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* From Timezone */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">From Timezone</span>
                </label>
                <select
                  value={fromTimezone}
                  onChange={(e) => setFromTimezone(e.target.value)}
                  className="select select-bordered w-full"
                >
                  {timezones.map(tz => (
                    <option key={tz.value} value={tz.value}>
                      {tz.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Input Time */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Time (24h format)</span>
                </label>
                <input
                  type="time"
                  value={fromTime}
                  onChange={(e) => setFromTime(e.target.value)}
                  className="input input-bordered w-full"
                />
              </div>

              {/* To Timezone */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">To Timezone</span>
                </label>
                <select
                  value={toTimezone}
                  onChange={(e) => setToTimezone(e.target.value)}
                  className="select select-bordered w-full"
                >
                  {timezones.map(tz => (
                    <option key={tz.value} value={tz.value}>
                      {tz.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Current Time Display */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Current Time</span>
                </label>
                <div className="input input-bordered bg-base-200 text-base-content">
                  {getCurrentTimeInTimezone(toTimezone)}
                </div>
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
                    {formatTimezoneName(result.fromTimezone)} {result.fromTime} → {formatTimezoneName(result.toTimezone)} {result.toTime}
                  </div>
                  <div className="text-sm text-base-content/70 mt-1">
                    Offset: {result.offset > 0 ? '+' : ''}{result.offset} hours
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-2">
                  <div className="text-center p-2 bg-base-200 rounded">
                    <div className="text-sm text-base-content/70">From</div>
                    <div className="text-lg font-bold">
                      {formatTimezoneName(result.fromTimezone)} {result.fromTime}
                    </div>
                    <button
                      onClick={() => copyToClipboard("from")}
                      className="btn btn-xs btn-ghost mt-1"
                    >
                      {copied === "from" ? "Copied!" : "Copy"}
                    </button>
                  </div>
                  <div className="text-center p-2 bg-base-200 rounded">
                    <div className="text-sm text-base-content/70">To</div>
                    <div className="text-lg font-bold">
                      {formatTimezoneName(result.toTimezone)} {result.toTime}
                    </div>
                    <button
                      onClick={() => copyToClipboard("to")}
                      className="btn btn-xs btn-ghost mt-1"
                    >
                      {copied === "to" ? "Copied!" : "Copy"}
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
                      {example.fromTime} {formatTimezoneName(example.fromTimezone)} → {formatTimezoneName(example.toTimezone)}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          {/* Timezone Offset Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Timezone Offsets (vs UTC)</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis 
                      dataKey="timezone" 
                      angle={-45}
                      textAnchor="end"
                      height={80}
                    />
                    <YAxis />
                    <Tooltip />
                    <Line 
                      type="monotone" 
                      dataKey="offset" 
                      stroke="#3B82F6" 
                      strokeWidth={2}
                      name="Offset (hours)"
                      dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Current Times Around the World */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Current Times Around the World</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {timezones.slice(0, 12).map(tz => (
                  <div key={tz.value} className="p-3 bg-base-200 rounded-lg">
                    <div className="text-sm font-medium text-base-content">
                      {tz.name.split(' ')[0]}
                    </div>
                    <div className="text-lg font-bold text-primary">
                      {getCurrentTimeInTimezone(tz.value)}
                    </div>
                    <div className="text-xs text-base-content/50">
                      UTC{tz.offset > 0 ? '+' : ''}{tz.offset}
                    </div>
                  </div>
                ))}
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
                          {formatTimezoneName(item.fromTimezone)} {item.fromTime}
                        </span>
                        <span className="text-base-content/50 mx-2">→</span>
                        <span className="font-medium text-base-content">
                          {formatTimezoneName(item.toTimezone)} {item.toTime}
                        </span>
                      </div>
                      <span className="text-sm text-primary">
                        {item.offset > 0 ? '+' : ''}{item.offset}h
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

export default TimezoneOffsetConverter; 