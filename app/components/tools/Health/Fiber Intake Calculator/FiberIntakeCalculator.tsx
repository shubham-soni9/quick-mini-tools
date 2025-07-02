"use client";

import React, { useState, useEffect } from 'react';
import { getToolById } from "@/app/components/tools-categories";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

interface FiberSource {
  name: string;
  fiber: number;
  serving: string;
  count: number;
}

interface FiberResult {
  totalFiber: number;
  recommendedFiber: number;
  percentageOfRecommendation: number;
  status: 'low' | 'adequate' | 'good' | 'excellent';
  sources: FiberSource[];
  age: number;
  gender: string;
  timestamp: Date;
}

const FiberIntakeCalculator: React.FC = () => {
  const [age, setAge] = useState<number>(30);
  const [gender, setGender] = useState<string>('female');
  const [sources, setSources] = useState<FiberSource[]>([
    { name: 'Oatmeal', fiber: 4, serving: '1 cup cooked', count: 0 },
    { name: 'Whole Wheat Bread', fiber: 2, serving: '1 slice', count: 0 },
    { name: 'Brown Rice', fiber: 3.5, serving: '1 cup cooked', count: 0 },
    { name: 'Broccoli', fiber: 5, serving: '1 cup cooked', count: 0 },
    { name: 'Carrots', fiber: 3.6, serving: '1 cup raw', count: 0 },
    { name: 'Apple', fiber: 4.4, serving: '1 medium', count: 0 },
    { name: 'Banana', fiber: 3.1, serving: '1 medium', count: 0 },
    { name: 'Black Beans', fiber: 15, serving: '1 cup cooked', count: 0 },
    { name: 'Lentils', fiber: 15.6, serving: '1 cup cooked', count: 0 },
    { name: 'Chia Seeds', fiber: 10.6, serving: '2 tbsp', count: 0 },
    { name: 'Almonds', fiber: 3.5, serving: '1 oz (23 nuts)', count: 0 },
    { name: 'Avocado', fiber: 6.7, serving: '1/2 medium', count: 0 }
  ]);
  const [result, setResult] = useState<FiberResult | null>(null);
  const [history, setHistory] = useState<FiberResult[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  // Calculate recommended fiber intake
  const calculateRecommendedFiber = (): number => {
    // General recommendation: 14g per 1000 calories, minimum 25g for women, 38g for men
    if (age < 50) {
      return gender === 'male' ? 38 : 25;
    } else {
      return gender === 'male' ? 30 : 21;
    }
  };

  // Calculate fiber intake
  const calculateFiber = (): FiberResult => {
    const totalFiber = sources.reduce((sum, source) => sum + (source.fiber * source.count), 0);
    const recommendedFiber = calculateRecommendedFiber();
    const percentageOfRecommendation = (totalFiber / recommendedFiber) * 100;
    
    let status: 'low' | 'adequate' | 'good' | 'excellent';
    if (percentageOfRecommendation < 50) status = 'low';
    else if (percentageOfRecommendation < 80) status = 'adequate';
    else if (percentageOfRecommendation < 120) status = 'good';
    else status = 'excellent';

    return {
      totalFiber,
      recommendedFiber,
      percentageOfRecommendation,
      status,
      sources: sources.filter(s => s.count > 0),
      age,
      gender,
      timestamp: new Date()
    };
  };

  // Handle calculation
  const handleCalculate = () => {
    const calculatedResult = calculateFiber();
    setResult(calculatedResult);
    
    const newHistory = [calculatedResult, ...history.slice(0, 9)];
    setHistory(newHistory);
    localStorage.setItem('fiberIntakeCalculatorHistory', JSON.stringify(newHistory));
  };

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('fiberIntakeCalculatorHistory');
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
  }, [sources, age, gender]);

  // Update source count
  const updateSourceCount = (index: number, count: number) => {
    const newSources = [...sources];
    newSources[index].count = Math.max(0, count);
    setSources(newSources);
  };

  // Clear history
  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('fiberIntakeCalculatorHistory');
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    if (!result) return;
    
    const text = `Fiber Intake Analysis:
Total Fiber: ${result.totalFiber.toFixed(1)}g
Recommended: ${result.recommendedFiber}g
Percentage: ${result.percentageOfRecommendation.toFixed(1)}%
Status: ${result.status.toUpperCase()}

Fiber Sources:
${result.sources.map(s => `- ${s.name}: ${s.count} x ${s.fiber}g = ${(s.count * s.fiber).toFixed(1)}g`).join('\n')}`;
    
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };

  // Quick examples
  const quickExamples = [
    { 
      sources: [
        { name: 'Oatmeal', count: 1 },
        { name: 'Apple', count: 1 },
        { name: 'Broccoli', count: 1 }
      ],
      description: 'Light Fiber Day' 
    },
    { 
      sources: [
        { name: 'Black Beans', count: 1 },
        { name: 'Brown Rice', count: 1 },
        { name: 'Avocado', count: 1 },
        { name: 'Carrots', count: 1 }
      ],
      description: 'High Fiber Meal' 
    },
    { 
      sources: [
        { name: 'Oatmeal', count: 2 },
        { name: 'Whole Wheat Bread', count: 2 },
        { name: 'Lentils', count: 1 },
        { name: 'Chia Seeds', count: 1 }
      ],
      description: 'Fiber-Rich Diet' 
    },
    { 
      sources: [
        { name: 'Black Beans', count: 2 },
        { name: 'Lentils', count: 1 },
        { name: 'Chia Seeds', count: 2 },
        { name: 'Almonds', count: 2 }
      ],
      description: 'Maximum Fiber' 
    }
  ];

  const handleQuickExample = (example: typeof quickExamples[0]) => {
    const newSources = sources.map(source => {
      const exampleSource = example.sources.find(s => s.name === source.name);
      return { ...source, count: exampleSource?.count || 0 };
    });
    setSources(newSources);
  };

  // Chart data for fiber breakdown
  const fiberBreakdownData = result ? result.sources.map(source => ({
    name: source.name,
    fiber: source.fiber * source.count
  })) : [];

  // Chart data for fiber vs recommendation
  const fiberComparisonData = result ? [
    { category: 'Consumed', fiber: result.totalFiber, fill: '#3b82f6' },
    { category: 'Recommended', fiber: result.recommendedFiber, fill: '#10b981' }
  ] : [];

  // Chart data for fiber sources comparison
  const sourceComparisonData = sources.filter(s => s.count > 0).map(source => ({
    name: source.name,
    total: source.fiber * source.count,
    perServing: source.fiber
  }));

  const tool = getToolById("fiber-intake-calculator");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Fiber Intake Calculator
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Calculate recommended daily fiber intake based on age, gender, and health goals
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
                  max="100"
                  className="input input-bordered w-full"
                />
              </div>

              {/* Gender */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Gender</span>
                </label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="select select-bordered w-full"
                >
                  <option value="female">Female</option>
                  <option value="male">Male</option>
                </select>
              </div>
            </div>

            {/* Fiber Sources */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Fiber Sources</span>
              </label>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {sources.map((source, index) => (
                  <div key={index} className="flex items-center gap-2 p-2 bg-base-200 rounded-lg">
                    <div className="flex-1">
                      <div className="font-medium text-sm">{source.name}</div>
                      <div className="text-xs text-base-content/70">
                        {source.fiber}g fiber per {source.serving}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateSourceCount(index, source.count - 0.5)}
                        className="btn btn-xs btn-circle btn-outline"
                        disabled={source.count <= 0}
                      >
                        -
                      </button>
                      <span className="w-12 text-center font-medium">{source.count}</span>
                      <button
                        onClick={() => updateSourceCount(index, source.count + 0.5)}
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
                <h3 className="card-title text-base">Fiber Analysis</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="stat bg-base-200 rounded-lg p-4">
                    <div className="stat-title text-xs">Total Fiber</div>
                    <div className="stat-value text-lg">{result.totalFiber.toFixed(1)}g</div>
                  </div>
                  <div className="stat bg-base-200 rounded-lg p-4">
                    <div className="stat-title text-xs">Recommended</div>
                    <div className="stat-value text-lg">{result.recommendedFiber}g</div>
                  </div>
                  <div className="stat bg-base-200 rounded-lg p-4">
                    <div className="stat-title text-xs">Percentage</div>
                    <div className="stat-value text-lg">{result.percentageOfRecommendation.toFixed(1)}%</div>
                  </div>
                  <div className={`stat rounded-lg p-4 ${
                    result.status === 'low' ? 'bg-error/10' :
                    result.status === 'adequate' ? 'bg-warning/10' :
                    result.status === 'good' ? 'bg-success/10' : 'bg-primary/10'
                  }`}>
                    <div className="stat-title text-xs">Status</div>
                    <div className={`stat-value text-lg ${
                      result.status === 'low' ? 'text-error' :
                      result.status === 'adequate' ? 'text-warning' :
                      result.status === 'good' ? 'text-success' : 'text-primary'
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

          {/* Fiber Breakdown Chart */}
          {result && fiberBreakdownData.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Fiber Breakdown</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={fiberBreakdownData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                      <YAxis />
                      <Tooltip formatter={(value: number) => [`${value.toFixed(1)}g`, 'Fiber']} />
                      <Bar dataKey="fiber" fill="#10b981" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {/* Fiber vs Recommendation Chart */}
          {result && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Fiber vs Recommendation</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={fiberComparisonData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="category" />
                      <YAxis />
                      <Tooltip formatter={(value: number) => [`${value.toFixed(1)}g`, 'Fiber']} />
                      <Bar dataKey="fiber" fill="#3b82f6" />
                    </BarChart>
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
                              {item.totalFiber.toFixed(1)}g fiber ({item.percentageOfRecommendation.toFixed(1)}%)
                            </div>
                            <div className="text-base-content/70 text-xs mt-1">
                              {item.age}y {item.gender}, Recommended: {item.recommendedFiber}g
                            </div>
                            <div className="text-base-content/50 text-xs mt-1">
                              {item.timestamp.toLocaleString()}
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              setAge(item.age);
                              setGender(item.gender);
                              setSources(sources.map(source => {
                                const historySource = item.sources.find(s => s.name === source.name);
                                return { ...source, count: historySource?.count || 0 };
                              }));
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
          <h3 className="card-title text-base">About Fiber Intake Calculator</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              This calculator helps you track your daily fiber intake and compare it with recommended amounts based on 
              age and gender. Adequate fiber intake is essential for digestive health and overall wellness.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Recommended Daily Fiber:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Men 19-50:</strong> 38g per day</li>
                  <li>• <strong>Men 51+:</strong> 30g per day</li>
                  <li>• <strong>Women 19-50:</strong> 25g per day</li>
                  <li>• <strong>Women 51+:</strong> 21g per day</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">High Fiber Foods:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Legumes:</strong> Beans, lentils, chickpeas</li>
                  <li>• <strong>Whole Grains:</strong> Oats, brown rice, quinoa</li>
                  <li>• <strong>Vegetables:</strong> Broccoli, carrots, Brussels sprouts</li>
                  <li>• <strong>Fruits:</strong> Apples, pears, berries</li>
                </ul>
              </div>
            </div>
            <div className="bg-base-200 p-3 rounded-lg">
              <h4 className="font-medium mb-2">Health Benefits of Fiber:</h4>
              <ul className="space-y-1 text-xs">
                <li>• Promotes regular bowel movements and prevents constipation</li>
                <li>• Helps maintain healthy cholesterol levels</li>
                <li>• Supports blood sugar control and diabetes management</li>
                <li>• Aids in weight management by promoting satiety</li>
                <li>• Reduces risk of heart disease and certain cancers</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FiberIntakeCalculator; 