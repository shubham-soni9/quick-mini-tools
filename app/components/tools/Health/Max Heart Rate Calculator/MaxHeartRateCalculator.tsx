"use client";

import React, { useState, useEffect } from 'react';
import { getToolById } from "@/app/components/tools-categories";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface MaxHRFormula {
  name: string;
  formula: string;
  description: string;
  color: string;
}

interface MaxHRResult {
  age: number;
  formulas: { name: string; result: number }[];
  timestamp: Date;
}

const MaxHeartRateCalculator: React.FC = () => {
  const [age, setAge] = useState<number>(30);
  const [results, setResults] = useState<MaxHRResult[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const formulas: MaxHRFormula[] = [
    {
      name: 'Standard (Fox)',
      formula: '220 - Age',
      description: 'Most commonly used formula',
      color: '#3b82f6'
    },
    {
      name: 'Tanaka',
      formula: '208 - (0.7 × Age)',
      description: 'More accurate for older adults',
      color: '#10b981'
    },
    {
      name: 'Gellish',
      formula: '207 - (0.7 × Age)',
      description: 'Alternative formula for general population',
      color: '#f59e0b'
    },
    {
      name: 'HUNT',
      formula: '211 - (0.64 × Age)',
      description: 'Based on large Norwegian study',
      color: '#ef4444'
    }
  ];

  // Calculate max heart rate using different formulas
  const calculateMaxHR = (age: number, formula: string): number => {
    switch (formula) {
      case 'Standard (Fox)':
        return 220 - age;
      case 'Tanaka':
        return Math.round(208 - (0.7 * age));
      case 'Gellish':
        return Math.round(207 - (0.7 * age));
      case 'HUNT':
        return Math.round(211 - (0.64 * age));
      default:
        return 220 - age;
    }
  };

  // Handle calculation
  const handleCalculate = () => {
    if (age > 0) {
      const formulaResults = formulas.map(formula => ({
        name: formula.name,
        result: calculateMaxHR(age, formula.name)
      }));
      
      const result: MaxHRResult = {
        age,
        formulas: formulaResults,
        timestamp: new Date()
      };
      
      const newResults = [result, ...results.slice(0, 4)];
      setResults(newResults);
      localStorage.setItem('maxHeartRateHistory', JSON.stringify(newResults));
    }
  };

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('maxHeartRateHistory');
    if (savedHistory) {
      try {
        const parsed = JSON.parse(savedHistory);
        setResults(parsed.map((item: any) => ({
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
    if (age > 0) {
      handleCalculate();
    }
  }, [age]);

  // Clear history
  const clearHistory = () => {
    setResults([]);
    localStorage.removeItem('maxHeartRateHistory');
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    const currentResult = results[0];
    if (currentResult) {
      const text = `Max HR at age ${currentResult.age}: ${currentResult.formulas.map(f => `${f.name} ${f.result} BPM`).join(', ')}`;
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1000);
    }
  };

  // Chart data for formula comparison
  const chartData = results.length > 0 ? results[0].formulas.map(formula => ({
    formula: formula.name,
    bpm: formula.result,
    age: age
  })) : [];

  // Line chart data for age trends
  const ageTrendData = Array.from({ length: 81 }, (_, i) => i + 20).map(ageValue => ({
    age: ageValue,
    'Standard (Fox)': calculateMaxHR(ageValue, 'Standard (Fox)'),
    'Tanaka': calculateMaxHR(ageValue, 'Tanaka'),
    'Gellish': calculateMaxHR(ageValue, 'Gellish'),
    'HUNT': calculateMaxHR(ageValue, 'HUNT')
  }));

  const tool = getToolById("max-heart-rate-calculator");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Max Heart Rate Calculator
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Estimate maximum heart rate using age-based formulas for exercise planning
            </p>
            
            <div className="grid grid-cols-1 gap-4">
              {/* Age */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Age (years)</span>
                </label>
                <input
                  type="number"
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  placeholder="30"
                  className="input input-bordered w-full"
                  min="1"
                  max="120"
                />
              </div>
            </div>
            
            <div className="divider"></div>
            
            {/* Results */}
            {results.length > 0 && (
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Results</span>
                </label>
                <div className="space-y-2">
                  {results[0].formulas.map((formula, index) => (
                    <div key={index} className="bg-base-200 p-3 rounded-lg">
                      <div className="flex justify-between items-center">
                        <div>
                          <div className="font-medium text-base-content">
                            {formula.name}
                          </div>
                          <div className="text-sm text-base-content/70">
                            {formulas.find(f => f.name === formula.name)?.formula}
                          </div>
                        </div>
                        <div className="text-xl font-bold text-base-content">
                          {formula.result} BPM
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  onClick={copyToClipboard}
                  className="btn btn-xs btn-ghost mt-2"
                >
                  {copied ? "Copied!" : "Copy Results"}
                </button>
              </div>
            )}

            {/* Formula Information */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Formulas</span>
              </label>
              <div className="space-y-2">
                {formulas.map((formula, index) => (
                  <div key={index} className="bg-base-200 p-3 rounded-lg text-sm">
                    <div className="font-medium text-base-content">
                      {formula.name}
                    </div>
                    <div className="text-base-content/70">
                      {formula.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          {/* Formula Comparison Chart */}
          {results.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Formula Comparison</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="formula" />
                      <YAxis />
                      <Tooltip formatter={(value) => [`${value} BPM`, 'Heart Rate']} />
                      <Bar dataKey="bpm" fill="#3b82f6" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {/* Age Trends Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Age Trends</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={ageTrendData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis 
                      dataKey="age" 
                      label={{ value: 'Age (years)', position: 'insideBottom', offset: -5 }}
                    />
                    <YAxis 
                      label={{ value: 'Max HR (BPM)', angle: -90, position: 'insideLeft' }}
                    />
                    <Tooltip formatter={(value) => [`${value} BPM`, 'Heart Rate']} />
                    {formulas.map((formula, index) => (
                      <Line
                        key={index}
                        type="monotone"
                        dataKey={formula.name}
                        stroke={formula.color}
                        strokeWidth={2}
                        dot={false}
                      />
                    ))}
                  </LineChart>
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
                  {results.length > 0 && (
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
                  {results.length === 0 ? (
                    <p className="text-base-content/50 text-sm">
                      No calculation history yet.
                    </p>
                  ) : (
                    results.map((result, index) => (
                      <div
                        key={index}
                        className="bg-base-200 p-3 rounded-lg text-sm"
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="font-bold">
                              Age: {result.age}
                            </div>
                            <div className="text-base-content/50 text-xs mt-1">
                              {result.formulas.map(f => `${f.name}: ${f.result} BPM`).join(', ')}
                            </div>
                            <div className="text-base-content/40 text-xs">
                              {result.timestamp.toLocaleString()}
                            </div>
                          </div>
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
          <h3 className="card-title text-base">About Max Heart Rate</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Maximum heart rate is the highest number of beats per minute your heart can achieve during maximum physical exertion. 
              Different formulas have been developed to estimate this value based on age.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Formula Details:</h4>
                <ul className="space-y-1 text-xs">
                  {formulas.map((formula, index) => (
                    <li key={index}>• <strong>{formula.name}:</strong> {formula.formula} - {formula.description}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Important Considerations:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• These are estimates; individual variation exists</li>
                  <li>• Genetics, fitness level, and health conditions affect actual max HR</li>
                  <li>• The standard formula may overestimate for older adults</li>
                  <li>• Use for training zones, not as absolute limits</li>
                </ul>
              </div>
            </div>
            <div className="bg-base-200 p-3 rounded-lg">
              <h4 className="font-medium mb-2">Usage Guidelines:</h4>
              <ul className="space-y-1 text-xs">
                <li>• Use max HR to calculate target heart rate zones for exercise</li>
                <li>• Start with lower intensity and gradually increase</li>
                <li>• Listen to your body and adjust based on how you feel</li>
                <li>• Consult healthcare professionals before intense exercise</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MaxHeartRateCalculator; 