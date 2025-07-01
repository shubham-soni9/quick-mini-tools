"use client";

import React, { useState, useEffect } from 'react';
import { getToolById } from "../tools-categories";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

interface SugarSource {
  name: string;
  sugar: number;
  serving: string;
  count: number;
}

interface SugarResult {
  totalSugar: number;
  recommendedSugar: number;
  percentageOfRecommendation: number;
  status: 'low' | 'moderate' | 'high' | 'excessive';
  sources: SugarSource[];
  age: number;
  gender: string;
  timestamp: Date;
}

const SugarIntakeCalculator: React.FC = () => {
  const [age, setAge] = useState<number>(30);
  const [gender, setGender] = useState<string>('female');
  const [sources, setSources] = useState<SugarSource[]>([
    { name: 'Soda (12 oz)', sugar: 39, serving: '12 oz can', count: 0 },
    { name: 'Orange Juice', sugar: 21, serving: '8 oz glass', count: 0 },
    { name: 'Chocolate Bar', sugar: 24, serving: '1.5 oz bar', count: 0 },
    { name: 'Ice Cream', sugar: 21, serving: '1/2 cup', count: 0 },
    { name: 'Candy', sugar: 15, serving: '1 oz', count: 0 },
    { name: 'Cake', sugar: 30, serving: '1 slice', count: 0 },
    { name: 'Cookies', sugar: 12, serving: '2 cookies', count: 0 },
    { name: 'Yogurt (Flavored)', sugar: 17, serving: '6 oz cup', count: 0 },
    { name: 'Cereal', sugar: 12, serving: '1 cup', count: 0 },
    { name: 'Energy Drink', sugar: 27, serving: '8 oz can', count: 0 },
    { name: 'Sports Drink', sugar: 14, serving: '8 oz bottle', count: 0 },
    { name: 'Coffee (Sweetened)', sugar: 16, serving: '12 oz cup', count: 0 }
  ]);
  const [result, setResult] = useState<SugarResult | null>(null);
  const [history, setHistory] = useState<SugarResult[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  // Calculate recommended sugar intake
  const calculateRecommendedSugar = (): number => {
    // WHO recommendation: less than 10% of total calories, ideally less than 5%
    // For a 2000 calorie diet: 50g (10%) or 25g (5%)
    // For a 1500 calorie diet: 37.5g (10%) or 18.75g (5%)
    const baseCalories = gender === 'male' ? 2200 : 1800;
    return (baseCalories * 0.05) / 4; // 5% of calories, 4 calories per gram
  };

  // Calculate sugar intake
  const calculateSugar = (): SugarResult => {
    const totalSugar = sources.reduce((sum, source) => sum + (source.sugar * source.count), 0);
    const recommendedSugar = calculateRecommendedSugar();
    const percentageOfRecommendation = (totalSugar / recommendedSugar) * 100;
    
    let status: 'low' | 'moderate' | 'high' | 'excessive';
    if (percentageOfRecommendation < 50) status = 'low';
    else if (percentageOfRecommendation < 100) status = 'moderate';
    else if (percentageOfRecommendation < 200) status = 'high';
    else status = 'excessive';

    return {
      totalSugar,
      recommendedSugar,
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
    const calculatedResult = calculateSugar();
    setResult(calculatedResult);
    
    const newHistory = [calculatedResult, ...history.slice(0, 9)];
    setHistory(newHistory);
    localStorage.setItem('sugarIntakeCalculatorHistory', JSON.stringify(newHistory));
  };

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('sugarIntakeCalculatorHistory');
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
    localStorage.removeItem('sugarIntakeCalculatorHistory');
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    if (!result) return;
    
    const text = `Sugar Intake Analysis:
Total Sugar: ${result.totalSugar.toFixed(1)}g
Recommended: ${result.recommendedSugar.toFixed(1)}g
Percentage: ${result.percentageOfRecommendation.toFixed(1)}%
Status: ${result.status.toUpperCase()}

Sugar Sources:
${result.sources.map(s => `- ${s.name}: ${s.count} x ${s.sugar}g = ${(s.count * s.sugar).toFixed(1)}g`).join('\n')}`;
    
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };

  // Quick examples
  const quickExamples = [
    { 
      sources: [
        { name: 'Orange Juice', count: 1 },
        { name: 'Yogurt (Flavored)', count: 1 }
      ],
      description: 'Light Sugar Day' 
    },
    { 
      sources: [
        { name: 'Soda (12 oz)', count: 1 },
        { name: 'Chocolate Bar', count: 1 },
        { name: 'Cookies', count: 2 }
      ],
      description: 'Moderate Sugar' 
    },
    { 
      sources: [
        { name: 'Soda (12 oz)', count: 2 },
        { name: 'Ice Cream', count: 1 },
        { name: 'Cake', count: 1 },
        { name: 'Candy', count: 2 }
      ],
      description: 'High Sugar Day' 
    },
    { 
      sources: [
        { name: 'Soda (12 oz)', count: 3 },
        { name: 'Energy Drink', count: 1 },
        { name: 'Ice Cream', count: 2 },
        { name: 'Chocolate Bar', count: 2 }
      ],
      description: 'Excessive Sugar' 
    }
  ];

  const handleQuickExample = (example: typeof quickExamples[0]) => {
    const newSources = sources.map(source => {
      const exampleSource = example.sources.find(s => s.name === source.name);
      return { ...source, count: exampleSource?.count || 0 };
    });
    setSources(newSources);
  };

  // Chart data for sugar breakdown
  const sugarBreakdownData = result ? result.sources.map(source => ({
    name: source.name,
    sugar: source.sugar * source.count
  })) : [];

  // Chart data for sugar vs recommendation
  const sugarComparisonData = result ? [
    { category: 'Consumed', sugar: result.totalSugar, fill: '#ef4444' },
    { category: 'Recommended', sugar: result.recommendedSugar, fill: '#10b981' }
  ] : [];

  // Chart data for sugar sources comparison
  const sourceComparisonData = sources.filter(s => s.count > 0).map(source => ({
    name: source.name,
    total: source.sugar * source.count,
    perServing: source.sugar
  }));

  const tool = getToolById("sugar-intake-calculator");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Sugar Intake Calculator
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Track and estimate daily sugar consumption from foods and beverages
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

            {/* Sugar Sources */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Sugar Sources</span>
              </label>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {sources.map((source, index) => (
                  <div key={index} className="flex items-center gap-2 p-2 bg-base-200 rounded-lg">
                    <div className="flex-1">
                      <div className="font-medium text-sm">{source.name}</div>
                      <div className="text-xs text-base-content/70">
                        {source.sugar}g sugar per {source.serving}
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
                <h3 className="card-title text-base">Sugar Analysis</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="stat bg-base-200 rounded-lg p-4">
                    <div className="stat-title text-xs">Total Sugar</div>
                    <div className="stat-value text-lg">{result.totalSugar.toFixed(1)}g</div>
                  </div>
                  <div className="stat bg-base-200 rounded-lg p-4">
                    <div className="stat-title text-xs">Recommended</div>
                    <div className="stat-value text-lg">{result.recommendedSugar.toFixed(1)}g</div>
                  </div>
                  <div className="stat bg-base-200 rounded-lg p-4">
                    <div className="stat-title text-xs">Percentage</div>
                    <div className="stat-value text-lg">{result.percentageOfRecommendation.toFixed(1)}%</div>
                  </div>
                  <div className={`stat rounded-lg p-4 ${
                    result.status === 'low' ? 'bg-success/10' :
                    result.status === 'moderate' ? 'bg-warning/10' :
                    result.status === 'high' ? 'bg-error/10' : 'bg-error/20'
                  }`}>
                    <div className="stat-title text-xs">Status</div>
                    <div className={`stat-value text-lg ${
                      result.status === 'low' ? 'text-success' :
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

          {/* Sugar Breakdown Chart */}
          {result && sugarBreakdownData.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Sugar Breakdown</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={sugarBreakdownData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                      <YAxis />
                      <Tooltip formatter={(value: number) => [`${value.toFixed(1)}g`, 'Sugar']} />
                      <Bar dataKey="sugar" fill="#ef4444" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {/* Sugar vs Recommendation Chart */}
          {result && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Sugar vs Recommendation</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={sugarComparisonData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="category" />
                      <YAxis />
                      <Tooltip formatter={(value: number) => [`${value.toFixed(1)}g`, 'Sugar']} />
                      <Bar dataKey="sugar" fill="#ef4444" />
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
                              {item.totalSugar.toFixed(1)}g sugar ({item.percentageOfRecommendation.toFixed(1)}%)
                            </div>
                            <div className="text-base-content/70 text-xs mt-1">
                              {item.age}y {item.gender}, Recommended: {item.recommendedSugar.toFixed(1)}g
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
          <h3 className="card-title text-base">About Sugar Intake Calculator</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              This calculator helps you track your daily sugar consumption and compare it with recommended limits. 
              Excessive sugar intake is linked to various health issues including obesity, diabetes, and heart disease.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Recommended Daily Sugar:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>WHO Guideline:</strong> Less than 10% of total calories</li>
                  <li>• <strong>Ideal Target:</strong> Less than 5% of total calories</li>
                  <li>• <strong>Women:</strong> ~22g (5% of 1800 calories)</li>
                  <li>• <strong>Men:</strong> ~28g (5% of 2200 calories)</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Common Sugar Sources:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Beverages:</strong> Soda, juice, energy drinks</li>
                  <li>• <strong>Desserts:</strong> Ice cream, cake, cookies</li>
                  <li>• <strong>Snacks:</strong> Candy, chocolate, cereal</li>
                  <li>• <strong>Hidden Sources:</strong> Yogurt, bread, sauces</li>
                </ul>
              </div>
            </div>
            <div className="bg-base-200 p-3 rounded-lg">
              <h4 className="font-medium mb-2">Health Risks of Excess Sugar:</h4>
              <ul className="space-y-1 text-xs">
                <li>• Increased risk of obesity and weight gain</li>
                <li>• Higher risk of type 2 diabetes and insulin resistance</li>
                <li>• Elevated risk of heart disease and high blood pressure</li>
                <li>• Dental cavities and poor oral health</li>
                <li>• Inflammation and chronic disease risk</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SugarIntakeCalculator; 