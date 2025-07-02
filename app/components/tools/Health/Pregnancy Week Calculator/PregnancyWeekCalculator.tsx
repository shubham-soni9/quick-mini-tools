"use client";

import React, { useState, useEffect } from 'react';
import { getToolById } from "@/app/components/tools-categories";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface PregnancyResult {
  lmpDate: Date;
  conceptionDate: Date;
  dueDate: Date;
  currentWeek: number;
  currentDay: number;
  trimester: string;
  weeksRemaining: number;
  daysRemaining: number;
  fetalDevelopment: string;
  maternalChanges: string;
  recommendations: string[];
  timestamp: Date;
}

const PregnancyWeekCalculator: React.FC = () => {
  const [lmpDate, setLmpDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [cycleLength, setCycleLength] = useState<number>(28);
  const [result, setResult] = useState<PregnancyResult | null>(null);
  const [history, setHistory] = useState<PregnancyResult[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [copied, setCopied] = useState<null | "summary" | "week">(null);

  const calculatePregnancy = (): PregnancyResult => {
    const lmp = new Date(lmpDate);
    const today = new Date();
    const conceptionDate = new Date(lmp.getTime() + 14 * 24 * 60 * 60 * 1000);
    const dueDate = new Date(lmp.getTime() + 280 * 24 * 60 * 60 * 1000);
    
    const daysSinceLMP = Math.floor((today.getTime() - lmp.getTime()) / (24 * 60 * 60 * 1000));
    const currentWeek = Math.floor(daysSinceLMP / 7);
    const currentDay = daysSinceLMP % 7;
    
    const daysRemaining = Math.floor((dueDate.getTime() - today.getTime()) / (24 * 60 * 60 * 1000));
    const weeksRemaining = Math.floor(daysRemaining / 7);

    let trimester = 'First';
    let fetalDevelopment = '';
    let maternalChanges = '';
    let recommendations: string[] = [];

    if (currentWeek <= 12) {
      trimester = 'First';
      fetalDevelopment = 'Major organs forming, heartbeat begins';
      maternalChanges = 'Morning sickness, fatigue, breast tenderness';
      recommendations.push('Start prenatal vitamins if not already taking');
      recommendations.push('Schedule first prenatal appointment');
      recommendations.push('Avoid alcohol, smoking, and certain medications');
    } else if (currentWeek <= 26) {
      trimester = 'Second';
      fetalDevelopment = 'Rapid growth, gender can be determined';
      maternalChanges = 'Energy returns, baby movements felt';
      recommendations.push('Continue regular prenatal care');
      recommendations.push('Start planning for baby arrival');
      recommendations.push('Consider childbirth education classes');
    } else {
      trimester = 'Third';
      fetalDevelopment = 'Final growth and development';
      maternalChanges = 'Increased discomfort, frequent urination';
      recommendations.push('Prepare for labor and delivery');
      recommendations.push('Pack hospital bag');
      recommendations.push('Finalize birth plan');
    }

    if (currentWeek < 0) {
      recommendations = ['Pregnancy has not started yet'];
      fetalDevelopment = 'Not applicable';
      maternalChanges = 'Not applicable';
    } else if (currentWeek > 42) {
      recommendations = ['Consult healthcare provider about overdue pregnancy'];
      fetalDevelopment = 'Full-term baby ready for birth';
      maternalChanges = 'Overdue pregnancy symptoms';
    }

    return {
      lmpDate: lmp,
      conceptionDate,
      dueDate,
      currentWeek: Math.max(0, currentWeek),
      currentDay,
      trimester,
      weeksRemaining: Math.max(0, weeksRemaining),
      daysRemaining: Math.max(0, daysRemaining),
      fetalDevelopment,
      maternalChanges,
      recommendations,
      timestamp: new Date()
    };
  };

  useEffect(() => {
    const newResult = calculatePregnancy();
    setResult(newResult);
  }, [lmpDate, cycleLength]);

  useEffect(() => {
    const savedHistory = localStorage.getItem('pregnancyWeekHistory');
    if (savedHistory) {
      try {
        const parsed = JSON.parse(savedHistory);
        setHistory(parsed.map((item: any) => ({
          ...item,
          lmpDate: new Date(item.lmpDate),
          conceptionDate: new Date(item.conceptionDate),
          dueDate: new Date(item.dueDate),
          timestamp: new Date(item.timestamp)
        })));
      } catch (error) {
        console.error('Failed to load history');
      }
    }
  }, []);

  const addToHistory = () => {
    if (result) {
      const newHistory = [result, ...history.slice(0, 9)];
      setHistory(newHistory);
      localStorage.setItem('pregnancyWeekHistory', JSON.stringify(newHistory));
    }
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('pregnancyWeekHistory');
  };

  const copyToClipboard = (type: "summary" | "week") => {
    if (!result) return;
    
    let text = '';
    if (type === "summary") {
      text = `Pregnancy Week Calculator Summary\n\nLMP Date: ${result.lmpDate.toLocaleDateString()}\nCurrent Week: ${result.currentWeek} weeks, ${result.currentDay} days\nTrimester: ${result.trimester}\nDue Date: ${result.dueDate.toLocaleDateString()}\nWeeks Remaining: ${result.weeksRemaining}\nDays Remaining: ${result.daysRemaining}\n\nFetal Development: ${result.fetalDevelopment}\nMaternal Changes: ${result.maternalChanges}`;
    } else {
      text = `Week ${result.currentWeek} (Day ${result.currentDay}) - ${result.trimester} Trimester`;
    }
    
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  const quickExamples = [
    { lmp: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], description: '4 weeks ago' },
    { lmp: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], description: '8 weeks ago' },
    { lmp: new Date(Date.now() - 120 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], description: '17 weeks ago' },
    { lmp: new Date(Date.now() - 200 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], description: '28 weeks ago' }
  ];

  const handleQuickExample = (example: typeof quickExamples[0]) => {
    setLmpDate(example.lmp);
  };

  const chartData = result ? [
    { week: 'Current', value: result.currentWeek, max: 40 },
    { week: 'Remaining', value: result.weeksRemaining, max: 40 }
  ] : [];

  const tool = getToolById("pregnancy-week-calculator");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Pregnancy Week Calculator
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Calculate current week of pregnancy and track fetal development milestones
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Cycle Length (days)</span>
                </label>
                <input
                  type="number"
                  value={cycleLength}
                  onChange={(e) => setCycleLength(Number(e.target.value))}
                  className="input input-bordered w-full"
                  min="21"
                  max="45"
                />
              </div>
            </div>

            <div className="divider"></div>
            
            {result && (
              <div className="space-y-4">
                <div className="bg-base-200 p-4 rounded-lg text-center">
                  <div className="text-sm font-medium text-base-content/70">Current Pregnancy Week</div>
                  <div className="text-3xl font-bold text-base-content">Week {result.currentWeek}</div>
                  <div className="text-sm text-base-content/70 mt-1">
                    Day {result.currentDay} of week {result.currentWeek + 1}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-base-200 p-3 rounded-lg text-center">
                    <div className="text-sm font-medium text-base-content/70">Trimester</div>
                    <div className="text-lg font-semibold text-base-content">{result.trimester}</div>
                  </div>
                  <div className="bg-base-200 p-3 rounded-lg text-center">
                    <div className="text-sm font-medium text-base-content/70">Due Date</div>
                    <div className="text-lg font-semibold text-base-content">{result.dueDate.toLocaleDateString()}</div>
                  </div>
                  <div className="bg-base-200 p-3 rounded-lg text-center">
                    <div className="text-sm font-medium text-base-content/70">Weeks Remaining</div>
                    <div className="text-lg font-semibold text-base-content">{result.weeksRemaining}</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-medium text-base-content">Fetal Development:</h4>
                  <p className="text-sm text-base-content/80">{result.fetalDevelopment}</p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-medium text-base-content">Maternal Changes:</h4>
                  <p className="text-sm text-base-content/80">{result.maternalChanges}</p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-medium text-base-content">Recommendations:</h4>
                  <ul className="space-y-1">
                    {result.recommendations.map((rec, index) => (
                      <li key={index} className="text-sm text-base-content/80">• {rec}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => copyToClipboard("summary")}
                    className="btn btn-outline btn-sm flex-1"
                  >
                    {copied === "summary" ? "Copied!" : "Copy Summary"}
                  </button>
                  <button
                    onClick={() => copyToClipboard("week")}
                    className="btn btn-outline btn-sm flex-1"
                  >
                    {copied === "week" ? "Copied!" : "Copy Week"}
                  </button>
                </div>
              </div>
            )}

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
        
        <div className="space-y-3 flex-1">
          {result && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Pregnancy Progress</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="week" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="max" fill="#10b981" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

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
                    <p className="text-base-content/50 text-sm">No calculation history yet.</p>
                  ) : (
                    history.map((item, index) => (
                      <div key={index} className="bg-base-200 p-3 rounded-lg text-sm">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="font-medium">Week {item.currentWeek} - {item.trimester} Trimester</div>
                            <div className="text-base-content/70 text-xs mt-1">
                              LMP: {item.lmpDate.toLocaleDateString()} • Due: {item.dueDate.toLocaleDateString()} • {item.timestamp.toLocaleString()}
                            </div>
                          </div>
                          <button
                            onClick={() => setLmpDate(item.lmpDate.toISOString().split('T')[0])}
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

      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About Pregnancy Week Calculation</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Pregnancy is calculated from the first day of the last menstrual period (LMP), not from conception. 
              This is because LMP is easier to determine than the exact conception date.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Pregnancy Timeline:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>First Trimester:</strong> Weeks 1-12 (months 1-3)</li>
                  <li>• <strong>Second Trimester:</strong> Weeks 13-26 (months 4-6)</li>
                  <li>• <strong>Third Trimester:</strong> Weeks 27-40 (months 7-9)</li>
                  <li>• <strong>Full Term:</strong> 37-42 weeks</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Key Milestones:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Week 4:</strong> Missed period, pregnancy test positive</li>
                  <li>• <strong>Week 8:</strong> Major organs forming</li>
                  <li>• <strong>Week 12:</strong> End of first trimester</li>
                  <li>• <strong>Week 20:</strong> Anatomy scan</li>
                  <li>• <strong>Week 28:</strong> Third trimester begins</li>
                </ul>
              </div>
            </div>
            <div className="bg-base-200 p-3 rounded-lg">
              <h4 className="font-medium mb-2">Medical Disclaimer:</h4>
              <ul className="space-y-1 text-xs">
                <li>• This calculator provides estimates for educational purposes only</li>
                <li>• Always consult healthcare providers for medical advice</li>
                <li>• Individual pregnancies may vary significantly</li>
                <li>• Regular prenatal care is essential throughout pregnancy</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PregnancyWeekCalculator; 