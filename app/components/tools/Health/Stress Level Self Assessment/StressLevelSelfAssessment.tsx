"use client";

import React, { useState, useEffect } from 'react';
import { getToolById } from "@/app/components/tools-categories";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

interface Question {
  id: number;
  category: string;
  text: string;
  options: { value: number; label: string }[];
}

interface AssessmentResult {
  totalScore: number;
  stressLevel: string;
  categoryScores: { [key: string]: number };
  recommendations: string[];
  timestamp: Date;
}

const StressLevelSelfAssessment: React.FC = () => {
  const [answers, setAnswers] = useState<{ [key: number]: number }>({});
  const [currentQuestion, setCurrentQuestion] = useState<number>(0);
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [history, setHistory] = useState<AssessmentResult[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  // Assessment questions
  const questions: Question[] = [
    // Physical Symptoms
    { id: 1, category: 'Physical', text: 'How often do you experience headaches or muscle tension?', options: [{ value: 0, label: 'Never' }, { value: 1, label: 'Rarely' }, { value: 2, label: 'Sometimes' }, { value: 3, label: 'Often' }, { value: 4, label: 'Very Often' }] },
    { id: 2, category: 'Physical', text: 'How is your sleep quality?', options: [{ value: 0, label: 'Excellent' }, { value: 1, label: 'Good' }, { value: 2, label: 'Fair' }, { value: 3, label: 'Poor' }, { value: 4, label: 'Very Poor' }] },
    { id: 3, category: 'Physical', text: 'How often do you feel fatigued or tired?', options: [{ value: 0, label: 'Never' }, { value: 1, label: 'Rarely' }, { value: 2, label: 'Sometimes' }, { value: 3, label: 'Often' }, { value: 4, label: 'Very Often' }] },
    
    // Emotional Symptoms
    { id: 4, category: 'Emotional', text: 'How often do you feel anxious or worried?', options: [{ value: 0, label: 'Never' }, { value: 1, label: 'Rarely' }, { value: 2, label: 'Sometimes' }, { value: 3, label: 'Often' }, { value: 4, label: 'Very Often' }] },
    { id: 5, category: 'Emotional', text: 'How often do you feel irritable or easily frustrated?', options: [{ value: 0, label: 'Never' }, { value: 1, label: 'Rarely' }, { value: 2, label: 'Sometimes' }, { value: 3, label: 'Often' }, { value: 4, label: 'Very Often' }] },
    { id: 6, category: 'Emotional', text: 'How often do you feel overwhelmed?', options: [{ value: 0, label: 'Never' }, { value: 1, label: 'Rarely' }, { value: 2, label: 'Sometimes' }, { value: 3, label: 'Often' }, { value: 4, label: 'Very Often' }] },
    
    // Behavioral Symptoms
    { id: 7, category: 'Behavioral', text: 'How often do you procrastinate on important tasks?', options: [{ value: 0, label: 'Never' }, { value: 1, label: 'Rarely' }, { value: 2, label: 'Sometimes' }, { value: 3, label: 'Often' }, { value: 4, label: 'Very Often' }] },
    { id: 8, category: 'Behavioral', text: 'How often do you withdraw from social activities?', options: [{ value: 0, label: 'Never' }, { value: 1, label: 'Rarely' }, { value: 2, label: 'Sometimes' }, { value: 3, label: 'Often' }, { value: 4, label: 'Very Often' }] },
    { id: 9, category: 'Behavioral', text: 'How often do you use unhealthy coping mechanisms (alcohol, overeating, etc.)?', options: [{ value: 0, label: 'Never' }, { value: 1, label: 'Rarely' }, { value: 2, label: 'Sometimes' }, { value: 3, label: 'Often' }, { value: 4, label: 'Very Often' }] },
    
    // Cognitive Symptoms
    { id: 10, category: 'Cognitive', text: 'How often do you have difficulty concentrating?', options: [{ value: 0, label: 'Never' }, { value: 1, label: 'Rarely' }, { value: 2, label: 'Sometimes' }, { value: 3, label: 'Often' }, { value: 4, label: 'Very Often' }] },
    { id: 11, category: 'Cognitive', text: 'How often do you have racing thoughts?', options: [{ value: 0, label: 'Never' }, { value: 1, label: 'Rarely' }, { value: 2, label: 'Sometimes' }, { value: 3, label: 'Often' }, { value: 4, label: 'Very Often' }] },
    { id: 12, category: 'Cognitive', text: 'How often do you forget things or have memory problems?', options: [{ value: 0, label: 'Never' }, { value: 1, label: 'Rarely' }, { value: 2, label: 'Sometimes' }, { value: 3, label: 'Often' }, { value: 4, label: 'Very Often' }] }
  ];

  // Answer question
  const answerQuestion = (questionId: number, value: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculateResults();
    }
  };

  // Calculate assessment results
  const calculateResults = () => {
    const totalScore = Object.values(answers).reduce((sum, score) => sum + score, 0);
    
    // Calculate category scores
    const categoryScores: { [key: string]: number } = {};
    questions.forEach(q => {
      if (!categoryScores[q.category]) categoryScores[q.category] = 0;
      categoryScores[q.category] += answers[q.id] || 0;
    });

    // Determine stress level
    let stressLevel = '';
    let recommendations: string[] = [];
    
    if (totalScore <= 12) {
      stressLevel = 'Low Stress';
      recommendations = [
        'Maintain your current healthy lifestyle',
        'Continue stress management practices',
        'Regular exercise and good sleep habits'
      ];
    } else if (totalScore <= 24) {
      stressLevel = 'Moderate Stress';
      recommendations = [
        'Practice relaxation techniques (deep breathing, meditation)',
        'Improve time management skills',
        'Consider talking to a friend or family member'
      ];
    } else if (totalScore <= 36) {
      stressLevel = 'High Stress';
      recommendations = [
        'Seek professional help or counseling',
        'Practice stress reduction techniques daily',
        'Consider lifestyle changes to reduce stressors',
        'Prioritize self-care activities'
      ];
    } else {
      stressLevel = 'Very High Stress';
      recommendations = [
        'Seek immediate professional help',
        'Consider medical evaluation',
        'Implement stress management strategies',
        'Reduce workload and responsibilities where possible'
      ];
    }

    const newResult: AssessmentResult = {
      totalScore,
      stressLevel,
      categoryScores,
      recommendations,
      timestamp: new Date()
    };

    setResult(newResult);
    
    // Add to history
    const newHistory = [newResult, ...history.slice(0, 9)];
    setHistory(newHistory);
    localStorage.setItem('stressAssessmentHistory', JSON.stringify(newHistory));
  };

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('stressAssessmentHistory');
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

  // Reset assessment
  const resetAssessment = () => {
    setAnswers({});
    setCurrentQuestion(0);
    setResult(null);
  };

  // Clear history
  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('stressAssessmentHistory');
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    if (result) {
      const text = `Stress Assessment Results:\nTotal Score: ${result.totalScore}\nStress Level: ${result.stressLevel}\nRecommendations: ${result.recommendations.join(', ')}`;
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1000);
    }
  };

  // Chart data for category breakdown
  const chartData = result ? Object.entries(result.categoryScores).map(([category, score]) => ({
    category,
    score,
    maxScore: 12 // 3 questions per category, max 4 points each
  })) : [];

  const tool = getToolById("stress-level-self-assessment");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Assessment Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Stress Level Self-Assessment
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Assess your stress levels across physical, emotional, behavioral, and cognitive domains
            </p>
            
            {!result ? (
              <div className="space-y-4">
                {/* Progress Bar */}
                <div className="w-full bg-base-200 rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full transition-all duration-300"
                    style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                  ></div>
                </div>
                <div className="text-sm text-base-content/70">
                  Question {currentQuestion + 1} of {questions.length}
                </div>

                {/* Current Question */}
                <div className="space-y-4">
                  <h3 className="font-medium text-base-content">
                    {questions[currentQuestion].text}
                  </h3>
                  <div className="space-y-2">
                    {questions[currentQuestion].options.map((option, index) => (
                      <button
                        key={index}
                        onClick={() => answerQuestion(questions[currentQuestion].id, option.value)}
                        className="btn btn-outline w-full justify-start"
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Navigation */}
                <div className="flex justify-between">
                  <button
                    onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
                    disabled={currentQuestion === 0}
                    className="btn btn-sm btn-outline"
                  >
                    Previous
                  </button>
                  <button
                    onClick={resetAssessment}
                    className="btn btn-sm btn-outline"
                  >
                    Reset
                  </button>
                </div>
              </div>
            ) : (
              /* Results Display */
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="bg-base-200 rounded-lg p-3 text-center">
                    <div className="text-sm text-base-content/70">Total Score</div>
                    <div className="text-lg font-bold text-primary">
                      {result.totalScore}/48
                    </div>
                  </div>
                  <div className="bg-base-200 rounded-lg p-3 text-center">
                    <div className="text-sm text-base-content/70">Stress Level</div>
                    <div className={`text-lg font-bold ${
                      result.stressLevel === 'Low Stress' ? 'text-success' :
                      result.stressLevel === 'Moderate Stress' ? 'text-warning' :
                      result.stressLevel === 'High Stress' ? 'text-error' : 'text-error'
                    }`}>
                      {result.stressLevel}
                    </div>
                  </div>
                </div>

                {/* Recommendations */}
                <div className="bg-base-200 rounded-lg p-3">
                  <h4 className="font-medium mb-2">Recommendations:</h4>
                  <ul className="space-y-1 text-sm">
                    {result.recommendations.map((rec, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-primary">•</span>
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={resetAssessment}
                    className="btn btn-sm btn-outline flex-1"
                  >
                    Take Assessment Again
                  </button>
                  <button
                    onClick={copyToClipboard}
                    className="btn btn-sm btn-outline flex-1"
                  >
                    {copied ? "Copied!" : "Copy Results"}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          {/* Category Breakdown Chart */}
          {result && chartData.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Category Breakdown</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={chartData}>
                      <PolarGrid />
                      <PolarAngleAxis dataKey="category" />
                      <PolarRadiusAxis angle={90} domain={[0, 12]} />
                      <Radar
                        name="Stress Score"
                        dataKey="score"
                        stroke="#3b82f6"
                        fill="#3b82f6"
                        fillOpacity={0.3}
                      />
                      <Tooltip formatter={(value: number) => [value, 'Score']} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {/* Assessment History */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <div className="flex justify-between items-center mb-4">
                <h3 className="card-title text-base">Assessment History</h3>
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
                      No assessment history yet.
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
                              {item.totalScore}/48 - {item.stressLevel}
                            </div>
                            <div className="text-base-content/70 text-xs mt-1">
                              {item.timestamp.toLocaleString()}
                            </div>
                          </div>
                          <button
                            onClick={() => setResult(item)}
                            className="ml-2 btn btn-xs btn-ghost"
                          >
                            View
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
          <h3 className="card-title text-base">About Stress Assessment</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              This assessment evaluates stress levels across four key domains: physical symptoms, emotional responses, 
              behavioral changes, and cognitive function.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Assessment Domains:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Physical:</strong> Headaches, sleep, fatigue</li>
                  <li>• <strong>Emotional:</strong> Anxiety, irritability, overwhelm</li>
                  <li>• <strong>Behavioral:</strong> Procrastination, social withdrawal</li>
                  <li>• <strong>Cognitive:</strong> Concentration, racing thoughts</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Stress Levels:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Low Stress:</strong> 0-12 points</li>
                  <li>• <strong>Moderate Stress:</strong> 13-24 points</li>
                  <li>• <strong>High Stress:</strong> 25-36 points</li>
                  <li>• <strong>Very High Stress:</strong> 37-48 points</li>
                </ul>
              </div>
            </div>
            <div className="bg-base-200 p-3 rounded-lg">
              <h4 className="font-medium mb-2">Important Notes:</h4>
              <ul className="space-y-1 text-xs">
                <li>• This is a self-assessment tool, not a medical diagnosis</li>
                <li>• High stress levels may require professional help</li>
                <li>• Regular assessment helps track stress management progress</li>
                <li>• Consult healthcare provider for persistent stress symptoms</li>
                <li>• Individual responses to stress vary significantly</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StressLevelSelfAssessment; 