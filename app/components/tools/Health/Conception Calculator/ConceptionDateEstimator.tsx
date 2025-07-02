"use client";

import React, { useState, useEffect } from 'react';
import { getToolById } from "@/app/components/tools-categories";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface ConceptionResult {
  dueDate: Date;
  conceptionDate: Date;
  lmpDate: Date;
  gestationalAge: number;
  fetalAge: number;
  trimester: string;
  method: string;
  timestamp: Date;
}

interface PregnancyTimeline {
  week: number;
  event: string;
  description: string;
  date: Date;
}

const ConceptionDateEstimator: React.FC = () => {
  const [method, setMethod] = useState<'dueDate' | 'lmp' | 'ultrasound'>('dueDate');
  const [dueDate, setDueDate] = useState<string>('');
  const [lmpDate, setLmpDate] = useState<string>('');
  const [cycleLength, setCycleLength] = useState<number>(28);
  const [ultrasoundDate, setUltrasoundDate] = useState<string>('');
  const [gestationalAge, setGestationalAge] = useState<number>(12);
  const [result, setResult] = useState<ConceptionResult | null>(null);
  const [error, setError] = useState<string>('');
  const [history, setHistory] = useState<ConceptionResult[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [copied, setCopied] = useState<null | "conception" | "summary">(null);
  const [pregnancyTimeline, setPregnancyTimeline] = useState<PregnancyTimeline[]>([]);

  const calculateFromDueDate = (dueDate: Date): ConceptionResult => {
    const lmpDate = new Date(dueDate.getTime() - (280 * 24 * 60 * 60 * 1000));
    const conceptionDate = new Date(lmpDate.getTime() + (14 * 24 * 60 * 60 * 1000));
    
    return {
      dueDate,
      conceptionDate,
      lmpDate,
      gestationalAge: 40,
      fetalAge: 38,
      trimester: 'Third',
      method: 'Due Date Method',
      timestamp: new Date()
    };
  };

  const calculateFromLMP = (lmpDate: Date, cycleLength: number): ConceptionResult => {
    const conceptionDate = new Date(lmpDate.getTime() + (14 * 24 * 60 * 60 * 1000));
    const dueDate = new Date(lmpDate.getTime() + (280 * 24 * 60 * 60 * 1000));
    
    return {
      dueDate,
      conceptionDate,
      lmpDate,
      gestationalAge: 40,
      fetalAge: 38,
      trimester: 'Third',
      method: 'LMP Method',
      timestamp: new Date()
    };
  };

  const calculateFromUltrasound = (ultrasoundDate: Date, gestationalAge: number): ConceptionResult => {
    const lmpDate = new Date(ultrasoundDate.getTime() - (gestationalAge * 7 * 24 * 60 * 60 * 1000));
    const conceptionDate = new Date(lmpDate.getTime() + (14 * 24 * 60 * 60 * 1000));
    const dueDate = new Date(lmpDate.getTime() + (280 * 24 * 60 * 60 * 1000));
    
    return {
      dueDate,
      conceptionDate,
      lmpDate,
      gestationalAge,
      fetalAge: Math.max(0, gestationalAge - 2),
      trimester: gestationalAge <= 12 ? 'First' : gestationalAge <= 26 ? 'Second' : 'Third',
      method: 'Ultrasound Method',
      timestamp: new Date()
    };
  };

  const generatePregnancyTimeline = (conceptionDate: Date, dueDate: Date): PregnancyTimeline[] => {
    const timeline: PregnancyTimeline[] = [];
    const milestones = [
      { week: 4, event: 'Missed Period', description: 'First sign of pregnancy' },
      { week: 6, event: 'Heartbeat Begins', description: 'Fetal heartbeat can be detected' },
      { week: 8, event: 'Major Organs Form', description: 'Critical development period' },
      { week: 12, event: 'End of First Trimester', description: 'Risk of miscarriage decreases' },
      { week: 16, event: 'Gender Determination', description: 'Can determine baby\'s sex' },
      { week: 20, event: 'Anatomy Scan', description: 'Detailed ultrasound examination' },
      { week: 24, event: 'Viability Milestone', description: 'Baby can survive outside womb' },
      { week: 28, event: 'Third Trimester Begins', description: 'Final growth phase' },
      { week: 32, event: 'Rapid Brain Development', description: 'Brain growth accelerates' },
      { week: 36, event: 'Baby is Full-Term Soon', description: 'Almost ready for birth' },
      { week: 40, event: 'Due Date', description: 'Expected delivery date' }
    ];

    milestones.forEach(milestone => {
      const milestoneDate = new Date(conceptionDate.getTime() + (milestone.week * 7 * 24 * 60 * 60 * 1000));
      timeline.push({
        week: milestone.week,
        event: milestone.event,
        description: milestone.description,
        date: milestoneDate
      });
    });

    return timeline;
  };

  const handleCalculate = () => {
    setError('');
    
    try {
      let result: ConceptionResult;
      
      switch (method) {
        case 'dueDate':
          if (!dueDate) {
            setError('Please enter a due date');
            return;
          }
          result = calculateFromDueDate(new Date(dueDate));
          break;
          
        case 'lmp':
          if (!lmpDate) {
            setError('Please enter LMP date');
            return;
          }
          result = calculateFromLMP(new Date(lmpDate), cycleLength);
          break;
          
        case 'ultrasound':
          if (!ultrasoundDate) {
            setError('Please enter ultrasound date');
            return;
          }
          if (gestationalAge < 4 || gestationalAge > 42) {
            setError('Gestational age must be between 4 and 42 weeks');
            return;
          }
          result = calculateFromUltrasound(new Date(ultrasoundDate), gestationalAge);
          break;
          
        default:
          setError('Invalid method selected');
          return;
      }
      
      setResult(result);
      
      const timeline = generatePregnancyTimeline(result.conceptionDate, result.dueDate);
      setPregnancyTimeline(timeline);
      
      const newHistory = [result, ...history.slice(0, 9)];
      setHistory(newHistory);
      localStorage.setItem('conceptionDateEstimatorHistory', JSON.stringify(newHistory));
    } catch (error) {
      setError('Calculation failed. Please check your input.');
    }
  };

  useEffect(() => {
    const savedHistory = localStorage.getItem('conceptionDateEstimatorHistory');
    if (savedHistory) {
      try {
        const parsed = JSON.parse(savedHistory);
        setHistory(parsed.map((item: any) => ({
          ...item,
          dueDate: new Date(item.dueDate),
          conceptionDate: new Date(item.conceptionDate),
          lmpDate: new Date(item.lmpDate),
          timestamp: new Date(item.timestamp)
        })));
      } catch (error) {
        console.error('Failed to load history');
      }
    }
  }, []);

  useEffect(() => {
    if ((method === 'dueDate' && dueDate) || 
        (method === 'lmp' && lmpDate) || 
        (method === 'ultrasound' && ultrasoundDate)) {
      handleCalculate();
    }
  }, [dueDate, lmpDate, ultrasoundDate, gestationalAge, cycleLength, method]);

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('conceptionDateEstimatorHistory');
  };

  const copyToClipboard = (type: "conception" | "summary") => {
    if (!result) return;
    
    let text = '';
    if (type === "conception") {
      text = result.conceptionDate.toLocaleDateString();
    } else {
      text = `Conception Date Estimator Summary\n\nMethod: ${result.method}\nConception Date: ${result.conceptionDate.toLocaleDateString()}\nDue Date: ${result.dueDate.toLocaleDateString()}\nLMP Date: ${result.lmpDate.toLocaleDateString()}\nGestational Age: ${result.gestationalAge} weeks\nFetal Age: ${result.fetalAge} weeks\nTrimester: ${result.trimester}`;
    }
    
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  const quickExamples = [
    { dueDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], description: '3 months from now' },
    { dueDate: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], description: '6 months from now' },
    { lmpDate: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], description: '2 weeks ago' },
    { lmpDate: new Date(Date.now() - 28 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], description: '4 weeks ago' }
  ];

  const handleQuickExample = (example: typeof quickExamples[0]) => {
    if (example.dueDate) {
      setMethod('dueDate');
      setDueDate(example.dueDate);
    } else if (example.lmpDate) {
      setMethod('lmp');
      setLmpDate(example.lmpDate);
    }
  };

  const chartData = pregnancyTimeline.map(item => ({
    week: item.week,
    event: item.event,
    daysFromConception: item.week * 7
  }));

  const tool = getToolById("conception-date-estimator");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Conception Date Estimator
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Estimate conception date based on due date, last menstrual period, or ultrasound data
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Calculation Method</span>
                </label>
                <select
                  value={method}
                  onChange={(e) => setMethod(e.target.value as 'dueDate' | 'lmp' | 'ultrasound')}
                  className="select select-bordered w-full"
                >
                  <option value="dueDate">Due Date Method</option>
                  <option value="lmp">Last Menstrual Period (LMP)</option>
                  <option value="ultrasound">Ultrasound Method</option>
                </select>
              </div>

              {method === 'dueDate' && (
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Due Date</span>
                  </label>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="input input-bordered w-full"
                  />
                </div>
              )}

              {method === 'lmp' && (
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
              )}

              {method === 'lmp' && (
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Cycle Length (days)</span>
                  </label>
                  <input
                    type="number"
                    value={cycleLength}
                    onChange={(e) => setCycleLength(Number(e.target.value))}
                    placeholder="28"
                    className="input input-bordered w-full"
                    min="21"
                    max="35"
                  />
                </div>
              )}

              {method === 'ultrasound' && (
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Ultrasound Date</span>
                  </label>
                  <input
                    type="date"
                    value={ultrasoundDate}
                    onChange={(e) => setUltrasoundDate(e.target.value)}
                    className="input input-bordered w-full"
                  />
                </div>
              )}

              {method === 'ultrasound' && (
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Gestational Age (weeks)</span>
                  </label>
                  <input
                    type="number"
                    value={gestationalAge}
                    onChange={(e) => setGestationalAge(Number(e.target.value))}
                    placeholder="12"
                    className="input input-bordered w-full"
                    min="4"
                    max="42"
                    step="0.5"
                  />
                </div>
              )}
            </div>

            {error && (
              <div className="alert alert-error">
                <span>{error}</span>
              </div>
            )}
            
            <div className="divider"></div>
            
            {result && (
              <div className="space-y-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Estimated Conception Date</span>
                  </label>
                  <div className="bg-base-200 rounded-lg p-4">
                    <div className="text-2xl font-bold text-base-content">
                      {result.conceptionDate.toLocaleDateString()}
                    </div>
                    <div className="text-sm text-base-content/70 mt-1">
                      {result.conceptionDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                    </div>
                    <button
                      onClick={() => copyToClipboard("conception")}
                      className="btn btn-xs btn-ghost mt-2"
                    >
                      {copied === "conception" ? "Copied!" : "Copy Date"}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-base-200 p-3 rounded-lg">
                    <div className="text-sm font-medium text-base-content/70">Due Date</div>
                    <div className="text-lg font-semibold text-base-content">{result.dueDate.toLocaleDateString()}</div>
                  </div>
                  <div className="bg-base-200 p-3 rounded-lg">
                    <div className="text-sm font-medium text-base-content/70">LMP Date</div>
                    <div className="text-lg font-semibold text-base-content">{result.lmpDate.toLocaleDateString()}</div>
                  </div>
                  <div className="bg-base-200 p-3 rounded-lg">
                    <div className="text-sm font-medium text-base-content/70">Gestational Age</div>
                    <div className="text-lg font-semibold text-base-content">{result.gestationalAge} weeks</div>
                  </div>
                  <div className="bg-base-200 p-3 rounded-lg">
                    <div className="text-sm font-medium text-base-content/70">Trimester</div>
                    <div className="text-lg font-semibold text-base-content">{result.trimester}</div>
                  </div>
                </div>

                <button
                  onClick={() => copyToClipboard("summary")}
                  className="btn btn-outline btn-sm w-full"
                >
                  {copied === "summary" ? "Copied!" : "Copy Summary"}
                </button>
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
                <h3 className="card-title text-base">Pregnancy Timeline</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis 
                        dataKey="week" 
                        label={{ value: 'Week', position: 'insideBottom', offset: -5 }}
                      />
                      <YAxis 
                        label={{ value: 'Days from Conception', angle: -90, position: 'insideLeft' }}
                      />
                      <Tooltip 
                        formatter={(value: number) => [value, 'Days']}
                        labelFormatter={(label) => `Week ${label}`}
                      />
                      <Bar 
                        dataKey="daysFromConception" 
                        fill="#3b82f6" 
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {result && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Key Milestones</h3>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {pregnancyTimeline.slice(0, 8).map((item, index) => (
                    <div
                      key={index}
                      className="bg-base-200 p-3 rounded-lg text-sm"
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="font-medium text-base-content">
                            Week {item.week}: {item.event}
                          </div>
                          <div className="text-base-content/70 text-xs mt-1">
                            {item.description}
                          </div>
                          <div className="text-base-content/50 text-xs mt-1">
                            {item.date.toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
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
                      <div
                        key={index}
                        className="bg-base-200 p-3 rounded-lg text-sm"
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="font-medium">
                              {item.conceptionDate.toLocaleDateString()}
                            </div>
                            <div className="text-base-content/70 text-xs mt-1">
                              {item.method} • {item.timestamp.toLocaleString()}
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              setMethod(item.method.includes('Due') ? 'dueDate' : item.method.includes('LMP') ? 'lmp' : 'ultrasound');
                              if (item.method.includes('Due')) {
                                setDueDate(item.dueDate.toISOString().split('T')[0]);
                              } else if (item.method.includes('LMP')) {
                                setLmpDate(item.lmpDate.toISOString().split('T')[0]);
                              } else {
                                setUltrasoundDate(item.dueDate.toISOString().split('T')[0]);
                                setGestationalAge(item.gestationalAge);
                              }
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

      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About Conception Date Estimation</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Conception date estimation helps determine when fertilization likely occurred. This is useful for 
              pregnancy tracking, medical appointments, and understanding fetal development milestones.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Calculation Methods:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Due Date Method:</strong> Works backwards from expected delivery date</li>
                  <li>• <strong>LMP Method:</strong> Uses last menstrual period as reference point</li>
                  <li>• <strong>Ultrasound Method:</strong> Based on gestational age from ultrasound</li>
                  <li>• <strong>Standard Pregnancy:</strong> 40 weeks (280 days) from LMP</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Important Notes:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Conception:</strong> Typically occurs 14 days after LMP</li>
                  <li>• <strong>Gestational Age:</strong> Measured from LMP, not conception</li>
                  <li>• <strong>Fetal Age:</strong> Actual age from conception (2 weeks less)</li>
                  <li>• <strong>Accuracy:</strong> Estimates may vary by ±3-5 days</li>
                </ul>
              </div>
            </div>
            <div className="bg-base-200 p-3 rounded-lg">
              <h4 className="font-medium mb-2">Medical Disclaimer:</h4>
              <ul className="space-y-1 text-xs">
                <li>• This tool provides estimates for educational purposes only</li>
                <li>• Always consult healthcare providers for medical advice</li>
                <li>• Actual dates may vary based on individual circumstances</li>
                <li>• Ultrasound dating is most accurate in first trimester</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConceptionDateEstimator; 