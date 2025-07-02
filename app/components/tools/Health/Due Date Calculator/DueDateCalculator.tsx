"use client";

import React, { useState, useEffect } from 'react';
import { getToolById } from "@/app/components/tools-categories";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface PregnancyData {
  lmpDate: Date;
  cycleLength: number;
  dueDate: Date;
  currentWeek: number;
  trimester: string;
  timestamp: Date;
}

const DueDateCalculator: React.FC = () => {
  const [lmpDate, setLmpDate] = useState<string>('');
  const [cycleLength, setCycleLength] = useState<number>(28);
  const [dueDate, setDueDate] = useState<Date | null>(null);
  const [currentWeek, setCurrentWeek] = useState<number>(0);
  const [trimester, setTrimester] = useState<string>('');
  const [history, setHistory] = useState<PregnancyData[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  // Calculate due date using Naegele's rule
  const calculateDueDate = (lmp: Date, cycle: number): Date => {
    const adjustedLMP = new Date(lmp);
    adjustedLMP.setDate(adjustedLMP.getDate() + (cycle - 28));
    const due = new Date(adjustedLMP);
    due.setDate(due.getDate() + 280); // 40 weeks = 280 days
    return due;
  };

  // Calculate current week of pregnancy
  const calculateCurrentWeek = (lmp: Date): number => {
    const today = new Date();
    const diffTime = today.getTime() - lmp.getTime();
    const diffWeeks = Math.floor(diffTime / (1000 * 60 * 60 * 24 * 7));
    return Math.max(0, diffWeeks);
  };

  // Determine trimester
  const getTrimester = (weeks: number): string => {
    if (weeks < 13) return 'First Trimester';
    if (weeks < 27) return 'Second Trimester';
    return 'Third Trimester';
  };

  // Handle calculation
  const handleCalculate = () => {
    if (!lmpDate) return;

    const lmp = new Date(lmpDate);
    const due = calculateDueDate(lmp, cycleLength);
    const currentW = calculateCurrentWeek(lmp);
    const trim = getTrimester(currentW);

    setDueDate(due);
    setCurrentWeek(currentW);
    setTrimester(trim);

    // Add to history
    const newData: PregnancyData = {
      lmpDate: lmp,
      cycleLength,
      dueDate: due,
      currentWeek: currentW,
      trimester: trim,
      timestamp: new Date()
    };

    const newHistory = [newData, ...history.slice(0, 9)];
    setHistory(newHistory);
    localStorage.setItem('dueDateCalculatorHistory', JSON.stringify(newHistory));
  };

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('dueDateCalculatorHistory');
    if (savedHistory) {
      try {
        const parsed = JSON.parse(savedHistory);
        setHistory(parsed.map((item: any) => ({
          ...item,
          lmpDate: new Date(item.lmpDate),
          dueDate: new Date(item.dueDate),
          timestamp: new Date(item.timestamp)
        })));
      } catch (error) {
        console.error('Failed to load history');
      }
    }
  }, []);

  // Auto-calculate when inputs change
  useEffect(() => {
    if (lmpDate) {
      handleCalculate();
    }
  }, [lmpDate, cycleLength]);

  // Clear history
  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('dueDateCalculatorHistory');
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    if (dueDate) {
      const text = `Due Date: ${dueDate.toLocaleDateString()}\nCurrent Week: ${currentWeek}\nTrimester: ${trimester}`;
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1000);
    }
  };

  // Quick examples
  const quickExamples = [
    { lmpDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], cycleLength: 28, description: '1 Week Ago' },
    { lmpDate: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], cycleLength: 30, description: '2 Weeks Ago (30-day cycle)' },
    { lmpDate: new Date(Date.now() - 28 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], cycleLength: 28, description: '4 Weeks Ago' },
    { lmpDate: new Date(Date.now() - 84 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], cycleLength: 28, description: '12 Weeks Ago' }
  ];

  const handleQuickExample = (example: typeof quickExamples[0]) => {
    setLmpDate(example.lmpDate);
    setCycleLength(example.cycleLength);
  };

  // Chart data for pregnancy timeline
  const timelineData = Array.from({ length: 40 }, (_, i) => ({
    week: i + 1,
    trimester: i < 13 ? 'First' : i < 27 ? 'Second' : 'Third',
    milestone: i === 0 ? 'Conception' : 
               i === 4 ? 'Missed Period' :
               i === 8 ? 'Heartbeat' :
               i === 12 ? 'End 1st Trimester' :
               i === 20 ? 'Anatomy Scan' :
               i === 27 ? 'End 2nd Trimester' :
               i === 37 ? 'Full Term' :
               i === 40 ? 'Due Date' : ''
  }));

  const tool = getToolById("due-date-calculator-pregnancy");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Due Date Calculator
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Calculate your pregnancy due date using the last menstrual period and cycle length
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* LMP Date */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Last Menstrual Period</span>
                </label>
                <input
                  type="date"
                  value={lmpDate}
                  onChange={(e) => setLmpDate(e.target.value)}
                  className="input input-bordered w-full"
                />
              </div>

              {/* Cycle Length */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Cycle Length (days)</span>
                </label>
                <select
                  value={cycleLength}
                  onChange={(e) => setCycleLength(Number(e.target.value))}
                  className="select select-bordered w-full"
                >
                  <option value={21}>21 days</option>
                  <option value={22}>22 days</option>
                  <option value={23}>23 days</option>
                  <option value={24}>24 days</option>
                  <option value={25}>25 days</option>
                  <option value={26}>26 days</option>
                  <option value={27}>27 days</option>
                  <option value={28}>28 days (average)</option>
                  <option value={29}>29 days</option>
                  <option value={30}>30 days</option>
                  <option value={31}>31 days</option>
                  <option value={32}>32 days</option>
                  <option value={33}>33 days</option>
                  <option value={34}>34 days</option>
                  <option value={35}>35 days</option>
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
            {dueDate && (
              <div className="space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="bg-base-200 rounded-lg p-3 text-center">
                    <div className="text-sm text-base-content/70">Due Date</div>
                    <div className="text-lg font-bold text-primary">
                      {dueDate.toLocaleDateString()}
                    </div>
                  </div>
                  <div className="bg-base-200 rounded-lg p-3 text-center">
                    <div className="text-sm text-base-content/70">Current Week</div>
                    <div className="text-lg font-bold text-secondary">
                      {currentWeek}
                    </div>
                  </div>
                  <div className="bg-base-200 rounded-lg p-3 text-center">
                    <div className="text-sm text-base-content/70">Trimester</div>
                    <div className="text-lg font-bold text-accent">
                      {trimester}
                    </div>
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
          {/* Pregnancy Timeline Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Pregnancy Timeline</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={timelineData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis 
                      dataKey="week" 
                      label={{ value: 'Week', position: 'insideBottom', offset: -5 }}
                    />
                    <YAxis 
                      label={{ value: 'Trimester', angle: -90, position: 'insideLeft' }}
                    />
                    <Tooltip 
                      formatter={(value: string) => [value, 'Trimester']}
                      labelFormatter={(label) => `Week ${label}`}
                    />
                    <Bar 
                      dataKey="trimester" 
                      fill="#3b82f6" 
                      opacity={0.7}
                    />
                  </BarChart>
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
                              Due: {item.dueDate.toLocaleDateString()}
                            </div>
                            <div className="text-base-content/70 text-xs mt-1">
                              LMP: {item.lmpDate.toLocaleDateString()} | Week {item.currentWeek} | {item.trimester}
                            </div>
                            <div className="text-base-content/50 text-xs mt-1">
                              {item.timestamp.toLocaleString()}
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              setLmpDate(item.lmpDate.toISOString().split('T')[0]);
                              setCycleLength(item.cycleLength);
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

      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About Due Date Calculation</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              The due date calculator uses Naegele's rule, which estimates the expected date of delivery (EDD) 
              by adding 280 days (40 weeks) to the first day of the last menstrual period (LMP).
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Calculation Method:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Naegele's Rule:</strong> LMP + 7 days + 9 months</li>
                  <li>• <strong>Cycle Adjustment:</strong> Accounts for different cycle lengths</li>
                  <li>• <strong>Gestation Period:</strong> 40 weeks (280 days) from LMP</li>
                  <li>• <strong>Accuracy:</strong> ±2 weeks (only 5% deliver on exact due date)</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Pregnancy Trimesters:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>First Trimester:</strong> Weeks 1-12 (months 1-3)</li>
                  <li>• <strong>Second Trimester:</strong> Weeks 13-26 (months 4-6)</li>
                  <li>• <strong>Third Trimester:</strong> Weeks 27-40 (months 7-9)</li>
                  <li>• <strong>Full Term:</strong> 37-42 weeks gestation</li>
                </ul>
              </div>
            </div>
            <div className="bg-base-200 p-3 rounded-lg">
              <h4 className="font-medium mb-2">Important Notes:</h4>
              <ul className="space-y-1 text-xs">
                <li>• This calculator provides an estimate only - actual delivery dates vary</li>
                <li>• Ultrasound dating is more accurate than LMP dating</li>
                <li>• Consult with healthcare provider for personalized information</li>
                <li>• Only 5% of babies are born on their exact due date</li>
                <li>• Most babies are born within 2 weeks of the estimated due date</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DueDateCalculator; 