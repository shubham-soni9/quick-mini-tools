"use client";

import React, { useState, useEffect } from 'react';
import { getToolById } from "@/app/components/tools-categories";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

interface CaffeineSource {
  name: string;
  caffeine: number;
  serving: string;
  count: number;
}

interface CaffeineResult {
  totalCaffeine: number;
  dailyLimit: number;
  percentageOfLimit: number;
  status: 'safe' | 'moderate' | 'high' | 'excessive';
  sources: CaffeineSource[];
  timestamp: Date;
}

const CaffeineIntakeCalculator: React.FC = () => {
  const [age, setAge] = useState<number>(30);
  const [weight, setWeight] = useState<number>(70);
  const [pregnancy, setPregnancy] = useState<boolean>(false);
  const [breastfeeding, setBreastfeeding] = useState<boolean>(false);
  const [sources, setSources] = useState<CaffeineSource[]>([
    { name: 'Coffee (8 oz)', caffeine: 95, serving: '8 oz cup', count: 0 },
    { name: 'Espresso (1 oz)', caffeine: 64, serving: '1 oz shot', count: 0 },
    { name: 'Tea (8 oz)', caffeine: 26, serving: '8 oz cup', count: 0 },
    { name: 'Energy Drink (8 oz)', caffeine: 80, serving: '8 oz can', count: 0 },
    { name: 'Soda (12 oz)', caffeine: 22, serving: '12 oz can', count: 0 },
    { name: 'Dark Chocolate (1 oz)', caffeine: 12, serving: '1 oz', count: 0 }
  ]);
  const [result, setResult] = useState<CaffeineResult | null>(null);
  const [history, setHistory] = useState<CaffeineResult[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  // Calculate daily caffeine limit
  const calculateDailyLimit = (): number => {
    if (pregnancy) return 200;
    if (breastfeeding) return 300;
    
    // General guidelines: 400mg for adults, less for teens
    if (age < 18) return 100;
    if (age < 25) return 300;
    return 400;
  };

  // Calculate caffeine intake
  const calculateIntake = (): CaffeineResult => {
    const totalCaffeine = sources.reduce((sum, source) => sum + (source.caffeine * source.count), 0);
    const dailyLimit = calculateDailyLimit();
    const percentageOfLimit = (totalCaffeine / dailyLimit) * 100;
    
    let status: 'safe' | 'moderate' | 'high' | 'excessive';
    if (percentageOfLimit <= 80) status = 'safe';
    else if (percentageOfLimit <= 100) status = 'moderate';
    else if (percentageOfLimit <= 150) status = 'high';
    else status = 'excessive';

    return {
      totalCaffeine,
      dailyLimit,
      percentageOfLimit,
      status,
      sources: sources.filter(s => s.count > 0),
      timestamp: new Date()
    };
  };

  // Handle calculation
  const handleCalculate = () => {
    const calculatedResult = calculateIntake();
    setResult(calculatedResult);
    
    // Add to history
    const newHistory = [calculatedResult, ...history.slice(0, 9)];
    setHistory(newHistory);
    localStorage.setItem('caffeineIntakeCalculatorHistory', JSON.stringify(newHistory));
  };

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('caffeineIntakeCalculatorHistory');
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

  // Auto-calculate when inputs change
  useEffect(() => {
    handleCalculate();
  }, [sources, age, weight, pregnancy, breastfeeding]);

  // Update source count
  const updateSourceCount = (index: number, count: number) => {
    const newSources = [...sources];
    newSources[index].count = Math.max(0, count);
    setSources(newSources);
  };

  // Clear history
  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('caffeineIntakeCalculatorHistory');
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    if (!result) return;
    
    const text = `Caffeine Intake Analysis:
Total Caffeine: ${result.totalCaffeine}mg
Daily Limit: ${result.dailyLimit}mg
Percentage of Limit: ${result.percentageOfLimit.toFixed(1)}%
Status: ${result.status.toUpperCase()}

Sources:
${result.sources.map(s => `- ${s.name}: ${s.count} x ${s.caffeine}mg = ${s.count * s.caffeine}mg`).join('\n')}`;
    
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };

  // Quick examples
  const quickExamples = [
    { 
      sources: [
        { name: 'Coffee (8 oz)', caffeine: 95, serving: '8 oz cup', count: 2 },
        { name: 'Tea (8 oz)', caffeine: 26, serving: '8 oz cup', count: 1 }
      ],
      description: 'Typical Morning' 
    },
    { 
      sources: [
        { name: 'Coffee (8 oz)', caffeine: 95, serving: '8 oz cup', count: 3 },
        { name: 'Energy Drink (8 oz)', caffeine: 80, serving: '8 oz can', count: 1 }
      ],
      description: 'High Caffeine Day' 
    },
    { 
      sources: [
        { name: 'Tea (8 oz)', caffeine: 26, serving: '8 oz cup', count: 2 },
        { name: 'Dark Chocolate (1 oz)', caffeine: 12, serving: '1 oz', count: 3 }
      ],
      description: 'Low Caffeine Day' 
    },
    { 
      sources: [
        { name: 'Coffee (8 oz)', caffeine: 95, serving: '8 oz cup', count: 5 },
        { name: 'Energy Drink (8 oz)', caffeine: 80, serving: '8 oz can', count: 2 }
      ],
      description: 'Excessive Intake' 
    }
  ];

  const handleQuickExample = (example: typeof quickExamples[0]) => {
    const newSources = sources.map(source => {
      const exampleSource = example.sources.find(s => s.name === source.name);
      return { ...source, count: exampleSource?.count || 0 };
    });
    setSources(newSources);
  };

  // Chart data for caffeine breakdown
  const caffeineBreakdownData = result ? result.sources.map(source => ({
    name: source.name,
    caffeine: source.caffeine * source.count
  })) : [];

  // Chart data for status comparison
  const statusData = result ? [
    { name: 'Consumed', value: result.totalCaffeine, fill: '#ef4444' },
    { name: 'Remaining', value: Math.max(0, result.dailyLimit - result.totalCaffeine), fill: '#10b981' }
  ] : [];

  // Chart data for source comparison
  const sourceComparisonData = sources.filter(s => s.count > 0).map(source => ({
    name: source.name,
    total: source.caffeine * source.count,
    perServing: source.caffeine
  }));

  const tool = getToolById("caffeine-intake-calculator");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Caffeine Intake Calculator
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Track your daily caffeine consumption and compare with recommended limits
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Age */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Age</span>
                </label>
                <input
                  type="number"
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  placeholder="30"
                  min="1"
                  max="120"
                  className="input input-bordered w-full"
                />
              </div>

              {/* Weight */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Weight (kg)</span>
                </label>
                <input
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                  placeholder="70"
                  min="20"
                  max="300"
                  className="input input-bordered w-full"
                />
              </div>

              {/* Pregnancy */}
              <div className="form-control">
                <label className="label cursor-pointer">
                  <span className="label-text font-medium text-base-content">Pregnant</span>
                  <input
                    type="checkbox"
                    checked={pregnancy}
                    onChange={(e) => {
                      setPregnancy(e.target.checked);
                      if (e.target.checked) setBreastfeeding(false);
                    }}
                    className="checkbox checkbox-primary"
                  />
                </label>
              </div>

              {/* Breastfeeding */}
              <div className="form-control">
                <label className="label cursor-pointer">
                  <span className="label-text font-medium text-base-content">Breastfeeding</span>
                  <input
                    type="checkbox"
                    checked={breastfeeding}
                    onChange={(e) => {
                      setBreastfeeding(e.target.checked);
                      if (e.target.checked) setPregnancy(false);
                    }}
                    className="checkbox checkbox-primary"
                  />
                </label>
              </div>
            </div>

            {/* Caffeine Sources */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Caffeine Sources</span>
              </label>
              <div className="space-y-2">
                {sources.map((source, index) => (
                  <div key={index} className="flex items-center gap-2 p-2 bg-base-200 rounded-lg">
                    <div className="flex-1">
                      <div className="font-medium text-sm">{source.name}</div>
                      <div className="text-xs text-base-content/70">{source.caffeine}mg per {source.serving}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateSourceCount(index, source.count - 1)}
                        className="btn btn-xs btn-circle btn-outline"
                        disabled={source.count <= 0}
                      >
                        -
                      </button>
                      <span className="w-8 text-center font-medium">{source.count}</span>
                      <button
                        onClick={() => updateSourceCount(index, source.count + 1)}
                        className="btn btn-xs btn-circle btn-outline"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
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
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          {/* Results */}
          {result && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Caffeine Analysis</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="stat bg-base-200 rounded-lg p-4">
                    <div className="stat-title text-xs">Total Caffeine</div>
                    <div className="stat-value text-lg">{result.totalCaffeine}mg</div>
                  </div>
                  <div className="stat bg-base-200 rounded-lg p-4">
                    <div className="stat-title text-xs">Daily Limit</div>
                    <div className="stat-value text-lg">{result.dailyLimit}mg</div>
                  </div>
                  <div className="stat bg-base-200 rounded-lg p-4">
                    <div className="stat-title text-xs">Percentage</div>
                    <div className="stat-value text-lg">{result.percentageOfLimit.toFixed(1)}%</div>
                  </div>
                  <div className={`stat rounded-lg p-4 ${
                    result.status === 'safe' ? 'bg-success/10' :
                    result.status === 'moderate' ? 'bg-warning/10' :
                    result.status === 'high' ? 'bg-error/10' : 'bg-error/20'
                  }`}>
                    <div className="stat-title text-xs">Status</div>
                    <div className={`stat-value text-lg ${
                      result.status === 'safe' ? 'text-success' :
                      result.status === 'moderate' ? 'text-warning' :
                      result.status === 'high' ? 'text-error' : 'text-error'
                    }`}>
                      {result.status.toUpperCase()}
                    </div>
                  </div>
                </div>
                <button
                  onClick={copyToClipboard}
                  className="btn btn-sm btn-outline mt-4"
                >
                  {copied ? "Copied!" : "Copy Results"}
                </button>
              </div>
            </div>
          )}

          {/* Caffeine Breakdown Chart */}
          {result && caffeineBreakdownData.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Caffeine Breakdown</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={caffeineBreakdownData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                      <YAxis />
                      <Tooltip formatter={(value: number) => [`${value}mg`, 'Caffeine']} />
                      <Bar dataKey="caffeine" fill="#ef4444" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {/* Daily Limit Pie Chart */}
          {result && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Daily Limit Usage</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={statusData}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}mg`}
                      >
                        {statusData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value: number) => [`${value}mg`, 'Caffeine']} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {/* History */}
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
                              {item.totalCaffeine}mg ({item.percentageOfLimit.toFixed(1)}% of limit)
                            </div>
                            <div className="text-base-content/70 text-xs mt-1">
                              Status: {item.status.toUpperCase()} | Limit: {item.dailyLimit}mg
                            </div>
                            <div className="text-base-content/50 text-xs mt-1">
                              {item.timestamp.toLocaleString()}
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              setAge(30); // Reset to defaults
                              setWeight(70);
                              setPregnancy(false);
                              setBreastfeeding(false);
                              setSources(sources.map(s => ({ ...s, count: 0 })));
                            }}
                            className="ml-2 btn btn-xs btn-ghost"
                          >
                            Reset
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
          <h3 className="card-title text-base">About Caffeine Intake Calculator</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              This calculator helps you track your daily caffeine consumption and compare it with recommended safety limits. 
              Caffeine affects everyone differently, so it's important to monitor your intake.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Recommended Daily Limits:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Adults:</strong> 400mg per day (about 4 cups of coffee)</li>
                  <li>• <strong>Pregnant Women:</strong> 200mg per day</li>
                  <li>• <strong>Breastfeeding:</strong> 300mg per day</li>
                  <li>• <strong>Teens (13-18):</strong> 100mg per day</li>
                  <li>• <strong>Children:</strong> Avoid caffeine</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Common Caffeine Sources:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Coffee:</strong> 95mg per 8oz cup</li>
                  <li>• <strong>Espresso:</strong> 64mg per 1oz shot</li>
                  <li>• <strong>Tea:</strong> 26mg per 8oz cup</li>
                  <li>• <strong>Energy Drinks:</strong> 80mg per 8oz</li>
                  <li>• <strong>Soda:</strong> 22mg per 12oz can</li>
                </ul>
              </div>
            </div>
            <div className="bg-base-200 p-3 rounded-lg">
              <h4 className="font-medium mb-2">Health Considerations:</h4>
              <ul className="space-y-1 text-xs">
                <li>• Caffeine sensitivity varies by individual</li>
                <li>• Effects can include increased heart rate, anxiety, and sleep disruption</li>
                <li>• Withdrawal symptoms may occur when reducing intake</li>
                <li>• Consult healthcare provider for personalized advice</li>
                <li>• Consider timing - avoid caffeine 6+ hours before bedtime</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaffeineIntakeCalculator; 