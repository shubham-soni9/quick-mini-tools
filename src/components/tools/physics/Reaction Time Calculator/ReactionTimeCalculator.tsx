"use client";

import { useState, useEffect, useRef } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

interface ReactionTest {
  id: number;
  reactionTime: number;
  timestamp: Date;
  testType: 'visual' | 'auditory';
  accuracy: 'hit' | 'miss' | 'false_start';
}

interface Statistics {
  average: number;
  best: number;
  worst: number;
  median: number;
  standardDeviation: number;
  totalTests: number;
}

export default function ReactionTimeCalculator() {
  const [testState, setTestState] = useState<'waiting' | 'ready' | 'testing' | 'complete'>('waiting');
  const [reactionTests, setReactionTests] = useState<ReactionTest[]>([]);
  const [currentTest, setCurrentTest] = useState<Partial<ReactionTest> | null>(null);
  const [statistics, setStatistics] = useState<Statistics>({
    average: 0,
    best: 0,
    worst: 0,
    median: 0,
    standardDeviation: 0,
    totalTests: 0
  });
  const [testType, setTestType] = useState<'visual' | 'auditory'>('visual');
  const [countdown, setCountdown] = useState(3);
  const [showResults, setShowResults] = useState(false);
  const [copied, setCopied] = useState(false);
  
  const startTimeRef = useRef<number>(0);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const countdownRef = useRef<NodeJS.Timeout | null>(null);

  // Calculate statistics from test results
  const calculateStatistics = (tests: ReactionTest[]): Statistics => {
    if (tests.length === 0) {
      return {
        average: 0,
        best: 0,
        worst: 0,
        median: 0,
        standardDeviation: 0,
        totalTests: 0
      };
    }

    const validTests = tests.filter(test => test.accuracy === 'hit');
    if (validTests.length === 0) {
      return {
        average: 0,
        best: 0,
        worst: 0,
        median: 0,
        standardDeviation: 0,
        totalTests: tests.length
      };
    }

    const times = validTests.map(test => test.reactionTime);
    const average = times.reduce((sum, time) => sum + time, 0) / times.length;
    const best = Math.min(...times);
    const worst = Math.max(...times);
    
    // Calculate median
    const sortedTimes = [...times].sort((a, b) => a - b);
    const median = sortedTimes.length % 2 === 0 
      ? (sortedTimes[sortedTimes.length / 2 - 1] + sortedTimes[sortedTimes.length / 2]) / 2
      : sortedTimes[Math.floor(sortedTimes.length / 2)];

    // Calculate standard deviation
    const variance = times.reduce((sum, time) => sum + Math.pow(time - average, 2), 0) / times.length;
    const standardDeviation = Math.sqrt(variance);

    return {
      average: Number(average.toFixed(2)),
      best: Number(best.toFixed(2)),
      worst: Number(worst.toFixed(2)),
      median: Number(median.toFixed(2)),
      standardDeviation: Number(standardDeviation.toFixed(2)),
      totalTests: tests.length
    };
  };

  // Start a new test
  const startTest = () => {
    setTestState('ready');
    setCountdown(3);
    
    // Start countdown
    countdownRef.current = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(countdownRef.current!);
          // Random delay between 1-5 seconds
          const delay = 1000 + Math.random() * 4000;
          timeoutRef.current = setTimeout(() => {
            setTestState('testing');
            startTimeRef.current = Date.now();
          }, delay);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // Handle reaction
  const handleReaction = () => {
    if (testState === 'testing') {
      const reactionTime = Date.now() - startTimeRef.current;
      const newTest: ReactionTest = {
        id: Date.now(),
        reactionTime: Number((reactionTime / 1000).toFixed(3)),
        timestamp: new Date(),
        testType,
        accuracy: 'hit'
      };
      
      setReactionTests(prev => [...prev, newTest]);
      setCurrentTest(newTest);
      setTestState('waiting');
      setShowResults(true);
      
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    } else if (testState === 'ready') {
      // False start
      const newTest: ReactionTest = {
        id: Date.now(),
        reactionTime: 0,
        timestamp: new Date(),
        testType,
        accuracy: 'false_start'
      };
      
      setReactionTests(prev => [...prev, newTest]);
      setCurrentTest(newTest);
      setTestState('waiting');
      setShowResults(true);
      
      if (countdownRef.current) {
        clearInterval(countdownRef.current);
      }
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    }
  };

  // Reset test
  const resetTest = () => {
    setTestState('waiting');
    setCurrentTest(null);
    setShowResults(false);
    setCountdown(3);
    
    if (countdownRef.current) {
      clearInterval(countdownRef.current);
    }
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  // Clear all results
  const clearResults = () => {
    setReactionTests([]);
    setStatistics({
      average: 0,
      best: 0,
      worst: 0,
      median: 0,
      standardDeviation: 0,
      totalTests: 0
    });
    setShowResults(false);
  };

  // Copy results to clipboard
  const copyResults = () => {
    const text = `Reaction Time Results:
Average: ${statistics.average.toFixed(2)}s
Best: ${statistics.best.toFixed(2)}s
Worst: ${statistics.worst.toFixed(2)}s
Median: ${statistics.median.toFixed(2)}s
Standard Deviation: ${statistics.standardDeviation.toFixed(2)}s
Total Tests: ${statistics.totalTests}`;
    
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };

  // Update statistics when tests change
  useEffect(() => {
    setStatistics(calculateStatistics(reactionTests));
  }, [reactionTests]);

  // Cleanup timeouts on unmount
  useEffect(() => {
    return () => {
      if (countdownRef.current) {
        clearInterval(countdownRef.current);
      }
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  // Helper to format reaction time in s, ms, ns
  function formatReactionTime(time: number): string {
    const ms = time * 1000;
    const ns = ms * 1000000;
    return `${time.toFixed(3)} s / ${ms.toFixed(1)} ms / ${ns.toFixed(0)} ns`;
  }

  // Prepare chart data
  const chartData = reactionTests
    .filter(test => test.accuracy === 'hit')
    .map((test, index) => ({
      test: index + 1,
      time: Number(test.reactionTime.toFixed(3)),
      type: test.testType
    }));

  const accuracyData = [
    { type: 'Hit', count: reactionTests.filter(t => t.accuracy === 'hit').length },
    { type: 'Miss', count: reactionTests.filter(t => t.accuracy === 'miss').length },
    { type: 'False Start', count: reactionTests.filter(t => t.accuracy === 'false_start').length }
  ];

  return (
    <div className="space-y-3">
      {/* Main Test Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Test Controls */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            <h3 className="card-title">Reaction Time Test</h3>
            
            {/* Test Type Selection */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Test Type</span>
              </label>
              <select
                value={testType}
                onChange={(e) => setTestType(e.target.value as 'visual' | 'auditory')}
                className="select select-bordered w-full"
                disabled={testState !== 'waiting'}
              >
                <option value="visual">Visual Test</option>
                <option value="auditory">Auditory Test</option>
              </select>
            </div>

            {/* Test Status Display */}
            <div className="text-center">
              {testState === 'waiting' && (
                <div className="space-y-2">
                  <p className="text-base-content/70">Click &quot;Start Test&quot; to begin</p>
                  <button
                    onClick={startTest}
                    className="btn btn-primary btn-lg"
                  >
                    Start Test
                  </button>
                </div>
              )}
              
              {testState === 'ready' && (
                <div className="space-y-2">
                  <p className="text-lg font-bold">Get Ready!</p>
                  <p className="text-3xl font-bold text-primary">{countdown}</p>
                  <p className="text-sm text-base-content/70">Wait for the signal...</p>
                </div>
              )}
              
              {testState === 'testing' && (
                <div className="space-y-2">
                  <div className="w-32 h-32 mx-auto bg-primary rounded-full flex items-center justify-center animate-pulse">
                    <span className="text-white text-2xl font-bold">
                      {testType === 'visual' ? '👁️' : '🔊'}
                    </span>
                  </div>
                  <p className="text-lg font-bold text-primary">REACT NOW!</p>
                  <button
                    onClick={handleReaction}
                    className="btn btn-success btn-lg w-full"
                  >
                    Click Here!
                  </button>
                </div>
              )}
              
              {testState === 'complete' && currentTest && (
                <div className="space-y-2">
                  <div className="text-center">
                    <p className="text-lg font-bold">
                      {currentTest.accuracy === 'hit' 
                        ? `Reaction Time: ${formatReactionTime(currentTest.reactionTime ?? 0)}`
                        : 'False Start!'
                      }
                    </p>
                    {currentTest.accuracy === 'hit' && (
                      <div className="mt-2">
                        <span className={`badge ${
                          currentTest.reactionTime! < 0.2 ? 'badge-success' :
                          currentTest.reactionTime! < 0.3 ? 'badge-warning' : 'badge-error'
                        }`}>
                          {currentTest.reactionTime! < 0.2 ? 'Excellent' :
                           currentTest.reactionTime! < 0.3 ? 'Good' : 'Slow'}
                        </span>
                      </div>
                    )}
                  </div>
                  <button
                    onClick={resetTest}
                    className="btn btn-outline w-full"
                  >
                    Try Again
                  </button>
                </div>
              )}
            </div>

            {/* Instructions */}
            <div className="bg-base-200 p-3 rounded-lg">
              <h4 className="font-medium mb-2">Instructions:</h4>
              <ul className="text-sm space-y-1">
                <li>• Click &quot;Start Test&quot; to begin</li>
                <li>• Wait for the countdown to finish</li>
                <li>• When you see/hear the signal, click immediately</li>
                <li>• Don&apos;t click before the signal (false start)</li>
                <li>• Try multiple tests for better accuracy</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Results Section */}
        <div className="space-y-3 flex-1">
          {/* Statistics Card */}
          {showResults && (
            <div className="card bg-base-100">
              <div className="card-body">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="card-title text-base">Statistics</h3>
                  <div className="flex gap-2">
                    <button
                      onClick={copyResults}
                      className="btn btn-sm btn-outline"
                    >
                      {copied ? 'Copied!' : 'Copy'}
                    </button>
                    <button
                      onClick={clearResults}
                      className="btn btn-sm btn-error"
                    >
                      Clear All
                    </button>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">{statistics.average.toFixed(2)}s</div>
                    <div className="text-sm text-base-content/70">Average</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-success">{statistics.best.toFixed(2)}s</div>
                    <div className="text-sm text-base-content/70">Best</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-warning">{statistics.worst.toFixed(2)}s</div>
                    <div className="text-sm text-base-content/70">Worst</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-info">{statistics.median.toFixed(2)}s</div>
                    <div className="text-sm text-base-content/70">Median</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-secondary">{statistics.standardDeviation.toFixed(2)}s</div>
                    <div className="text-sm text-base-content/70">Std Dev</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">{statistics.totalTests}</div>
                    <div className="text-sm text-base-content/70">Total Tests</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts */}
          {showResults && (
            <>
              {/* Reaction Time Chart */}
              <div className="card bg-base-100">
                <div className="card-body">
                  <h3 className="card-title text-base mb-4">Reaction Time History</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="test" />
                        <YAxis />
                        <Tooltip formatter={(value: number) => `${value.toFixed(3)} s`} />
                        <Line 
                          type="monotone" 
                          dataKey="time" 
                          stroke="#3b82f6" 
                          strokeWidth={2}
                          dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* Accuracy Chart */}
              <div className="card bg-base-100">
                <div className="card-body">
                  <h3 className="card-title text-base mb-4">Test Accuracy</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={accuracyData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="type" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="count" fill="#10b981" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Test History Table */}
      {reactionTests.length > 0 && (
        <div className="card bg-base-100">
          <div className="card-body">
            <h3 className="card-title text-base mb-4">Test History</h3>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Test #</th>
                    <th>Type</th>
                    <th>Reaction Time</th>
                    <th>Accuracy</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {reactionTests.map((test, index) => (
                    <tr key={test.id}>
                      <td>{index + 1}</td>
                      <td className="capitalize">{test.testType}</td>
                      <td className="font-mono">
                        {test.accuracy === 'hit' ? formatReactionTime(test.reactionTime) : '-'}
                      </td>
                      <td>
                        <span className={`badge ${
                          test.accuracy === 'hit' ? 'badge-success' :
                          test.accuracy === 'false_start' ? 'badge-error' : 'badge-warning'
                        }`}>
                          {test.accuracy === 'hit' ? 'Hit' :
                           test.accuracy === 'false_start' ? 'False Start' : 'Miss'}
                        </span>
                      </td>
                      <td className="text-sm">
                        {test.timestamp.toLocaleTimeString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* About Section */}
      <div className="card bg-base-100">
        <div className="card-body">
          <h3 className="card-title text-base">About Reaction Time</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80">
              Reaction time is the time taken between a stimulus and the response to it. 
              This calculator measures your visual and auditory reaction times.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Typical Reaction Times:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Excellent:</strong> &lt; 0.2 seconds</li>
                  <li>• <strong>Good:</strong> 0.2 - 0.3 seconds</li>
                  <li>• <strong>Average:</strong> 0.3 - 0.4 seconds</li>
                  <li>• <strong>Slow:</strong> &gt; 0.4 seconds</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Factors Affecting Reaction Time:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Age and physical condition</li>
                  <li>• Fatigue and alertness</li>
                  <li>• Stimulus type (visual vs auditory)</li>
                  <li>• Practice and experience</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}