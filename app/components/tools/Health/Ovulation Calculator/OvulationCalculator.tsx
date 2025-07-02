"use client";

import React, { useState, useEffect } from 'react';
import { getToolById } from "@/app/components/tools-categories";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface OvulationResult {
  lmpDate: Date;
  cycleLength: number;
  ovulationDate: Date;
  fertileWindow: { start: Date; end: Date };
  nextPeriod: Date;
  pregnancyTestDate: Date;
  trimesterDates: { first: Date; second: Date; third: Date };
  recommendations: string[];
  timestamp: Date;
}

const OvulationCalculator: React.FC = () => {
  const [lmpDate, setLmpDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [cycleLength, setCycleLength] = useState<number>(28);
  const [result, setResult] = useState<OvulationResult | null>(null);
  const [history, setHistory] = useState<OvulationResult[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [copied, setCopied] = useState<null | "summary" | "dates">(null);

  const calculateOvulation = (): OvulationResult => {
    const lmp = new Date(lmpDate);
    const ovulationDay = new Date(lmp.getTime() + (cycleLength - 14) * 24 * 60 * 60 * 1000);
    const fertileStart = new Date(ovulationDay.getTime() - 5 * 24 * 60 * 60 * 1000);
    const fertileEnd = new Date(ovulationDay.getTime() + 1 * 24 * 60 * 60 * 1000);
    const nextPeriod = new Date(lmp.getTime() + cycleLength * 24 * 60 * 60 * 1000);
    const pregnancyTestDate = new Date(nextPeriod.getTime() + 7 * 24 * 60 * 60 * 1000);
    
    const firstTrimester = new Date(lmp.getTime() + 12 * 7 * 24 * 60 * 60 * 1000);
    const secondTrimester = new Date(lmp.getTime() + 26 * 7 * 24 * 60 * 60 * 1000);
    const thirdTrimester = new Date(lmp.getTime() + 40 * 7 * 24 * 60 * 60 * 1000);

    let recommendations: string[] = [];
    
    if (cycleLength < 21) {
      recommendations.push('Short cycles may indicate hormonal imbalances');
      recommendations.push('Consider consulting a healthcare provider');
    } else if (cycleLength > 35) {
      recommendations.push('Long cycles may affect fertility tracking');
      recommendations.push('Monitor for irregular patterns');
    } else {
      recommendations.push('Cycle length appears normal');
    }
    
    recommendations.push('Track basal body temperature for accuracy');
    recommendations.push('Monitor cervical mucus changes');
    recommendations.push('Use ovulation predictor kits if needed');

    return {
      lmpDate: lmp,
      cycleLength,
      ovulationDate: ovulationDay,
      fertileWindow: { start: fertileStart, end: fertileEnd },
      nextPeriod,
      pregnancyTestDate,
      trimesterDates: { first: firstTrimester, second: secondTrimester, third: thirdTrimester },
      recommendations,
      timestamp: new Date()
    };
  };

  useEffect(() => {
    const newResult = calculateOvulation();
    setResult(newResult);
  }, [lmpDate, cycleLength]);

  useEffect(() => {
    const savedHistory = localStorage.getItem('ovulationCalculatorHistory');
    if (savedHistory) {
      try {
        const parsed = JSON.parse(savedHistory);
        setHistory(parsed.map((item: any) => ({
          ...item,
          lmpDate: new Date(item.lmpDate),
          ovulationDate: new Date(item.ovulationDate),
          fertileWindow: { start: new Date(item.fertileWindow.start), end: new Date(item.fertileWindow.end) },
          nextPeriod: new Date(item.nextPeriod),
          pregnancyTestDate: new Date(item.pregnancyTestDate),
          trimesterDates: {
            first: new Date(item.trimesterDates.first),
            second: new Date(item.trimesterDates.second),
            third: new Date(item.trimesterDates.third)
          },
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
      localStorage.setItem('ovulationCalculatorHistory', JSON.stringify(newHistory));
    }
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('ovulationCalculatorHistory');
  };

  const copyToClipboard = (type: "summary" | "dates") => {
    if (!result) return;
    
    let text = '';
    if (type === "summary") {
      text = `Ovulation Calculator Summary\n\nLMP Date: ${result.lmpDate.toLocaleDateString()}\nCycle Length: ${result.cycleLength} days\nOvulation Date: ${result.ovulationDate.toLocaleDateString()}\nFertile Window: ${result.fertileWindow.start.toLocaleDateString()} - ${result.fertileWindow.end.toLocaleDateString()}\nNext Period: ${result.nextPeriod.toLocaleDateString()}\nPregnancy Test Date: ${result.pregnancyTestDate.toLocaleDateString()}`;
    } else {
      text = `Ovulation: ${result.ovulationDate.toLocaleDateString()}\nFertile: ${result.fertileWindow.start.toLocaleDateString()}-${result.fertileWindow.end.toLocaleDateString()}\nNext Period: ${result.nextPeriod.toLocaleDateString()}`;
    }
    
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  const quickExamples = [
    { lmp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], cycle: 28, description: '7 days ago' },
    { lmp: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], cycle: 30, description: '14 days ago' },
    { lmp: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], cycle: 26, description: '21 days ago' }
  ];

  const handleQuickExample = (example: typeof quickExamples[0]) => {
    setLmpDate(example.lmp);
    setCycleLength(example.cycle);
  };

  const chartData = result ? [
    { day: 'LMP', date: result.lmpDate.toLocaleDateString(), type: 'Period' },
    { day: 'Ovulation', date: result.ovulationDate.toLocaleDateString(), type: 'Ovulation' },
    { day: 'Next Period', date: result.nextPeriod.toLocaleDateString(), type: 'Period' }
  ] : [];

  const tool = getToolById("ovulation-calculator");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Ovulation Calculator
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Estimate ovulation dates and fertility window for family planning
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
                  <div className="text-sm font-medium text-base-content/70">Estimated Ovulation Date</div>
                  <div className="text-3xl font-bold text-base-content">{result.ovulationDate.toLocaleDateString()}</div>
                  <div className="text-sm text-base-content/70 mt-1">
                    {result.ovulationDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-base-200 p-3 rounded-lg">
                    <div className="text-sm font-medium text-base-content/70">Fertile Window</div>
                    <div className="text-lg font-semibold text-base-content">
                      {result.fertileWindow.start.toLocaleDateString()} - {result.fertileWindow.end.toLocaleDateString()}
                    </div>
                  </div>
                  <div className="bg-base-200 p-3 rounded-lg">
                    <div className="text-sm font-medium text-base-content/70">Next Period</div>
                    <div className="text-lg font-semibold text-base-content">{result.nextPeriod.toLocaleDateString()}</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-medium text-base-content">Important Dates:</h4>
                  <div className="grid grid-cols-1 gap-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-base-content/70">Pregnancy Test Date:</span>
                      <span className="font-medium">{result.pregnancyTestDate.toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-base-content/70">First Trimester Ends:</span>
                      <span className="font-medium">{result.trimesterDates.first.toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-base-content/70">Second Trimester Ends:</span>
                      <span className="font-medium">{result.trimesterDates.second.toLocaleDateString()}</span>
                    </div>
                  </div>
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
                    onClick={() => copyToClipboard("dates")}
                    className="btn btn-outline btn-sm flex-1"
                  >
                    {copied === "dates" ? "Copied!" : "Copy Dates"}
                  </button>
                </div>
              </div>
            )}

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Quick Examples</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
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
                <h3 className="card-title text-base">Cycle Timeline</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="day" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="day" fill="#3b82f6" radius={[4, 4, 0, 0]} />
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
                            <div className="font-medium">Ovulation: {item.ovulationDate.toLocaleDateString()}</div>
                            <div className="text-base-content/70 text-xs mt-1">
                              LMP: {item.lmpDate.toLocaleDateString()} • Cycle: {item.cycleLength} days • {item.timestamp.toLocaleString()}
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

      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About Ovulation Calculation</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Ovulation typically occurs 14 days before the next menstrual period. This calculator helps 
              estimate fertility windows for family planning purposes.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Fertility Window:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Ovulation:</strong> 14 days before next period</li>
                  <li>• <strong>Fertile Window:</strong> 5 days before + 1 day after</li>
                  <li>• <strong>Peak Fertility:</strong> Day of ovulation</li>
                  <li>• <strong>Sperm Survival:</strong> Up to 5 days</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Cycle Variations:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Normal Cycles:</strong> 21-35 days</li>
                  <li>• <strong>Average Cycle:</strong> 28 days</li>
                  <li>• <strong>Irregular Cycles:</strong> May affect accuracy</li>
                  <li>• <strong>Tracking Methods:</strong> BBT, CM, OPKs</li>
                </ul>
              </div>
            </div>
            <div className="bg-base-200 p-3 rounded-lg">
              <h4 className="font-medium mb-2">Medical Disclaimer:</h4>
              <ul className="space-y-1 text-xs">
                <li>• This calculator provides estimates for educational purposes only</li>
                <li>• Always consult healthcare providers for medical advice</li>
                <li>• Individual cycles may vary significantly</li>
                <li>• Not a substitute for medical fertility assessment</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OvulationCalculator; 