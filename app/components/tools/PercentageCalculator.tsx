'use client';

import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { Calculator, History, Info, Zap, Percent } from 'lucide-react';

interface CalculationHistory {
  id: string;
  type: string;
  inputs: any;
  result: number;
  timestamp: Date;
}

type CalculationType = 'percentage-of-number' | 'number-from-percentage' | 'percentage-change' | 'percentage-difference' | 'compound-percentage';

export default function PercentageCalculator() {
  const [calculationType, setCalculationType] = useState<CalculationType>('percentage-of-number');
  const [inputs, setInputs] = useState({
    number: '',
    percentage: '',
    originalValue: '',
    newValue: '',
    value1: '',
    value2: '',
    principal: '',
    rate: '',
    time: '',
  });
  const [result, setResult] = useState<number | null>(null);
  const [history, setHistory] = useState<CalculationHistory[]>([]);

  // Sample data for charts
  const percentageExamples = [
    { category: 'Sales Tax', percentage: 8.5, color: '#3b82f6' },
    { category: 'Discount', percentage: 15, color: '#10b981' },
    { category: 'Tip', percentage: 18, color: '#f59e0b' },
    { category: 'Commission', percentage: 5, color: '#ef4444' },
    { category: 'Interest Rate', percentage: 3.5, color: '#8b5cf6' },
  ];

  const percentageTrends = [
    { value: 10, percentage: 10, result: 11 },
    { value: 20, percentage: 15, result: 23 },
    { value: 30, percentage: 20, result: 36 },
    { value: 40, percentage: 25, result: 50 },
    { value: 50, percentage: 30, result: 65 },
    { value: 60, percentage: 35, result: 81 },
    { value: 70, percentage: 40, result: 98 },
    { value: 80, percentage: 45, result: 116 },
    { value: 90, percentage: 50, result: 135 },
    { value: 100, percentage: 55, result: 155 },
  ];

  useEffect(() => {
    const savedHistory = localStorage.getItem('percentageCalculatorHistory');
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  const saveToHistory = (type: string, inputs: any, result: number) => {
    const newEntry: CalculationHistory = {
      id: Date.now().toString(),
      type,
      inputs,
      result,
      timestamp: new Date(),
    };
    const updatedHistory = [newEntry, ...history.slice(0, 9)];
    setHistory(updatedHistory);
    localStorage.setItem('percentageCalculatorHistory', JSON.stringify(updatedHistory));
  };

  const calculatePercentage = () => {
    let calculatedResult = 0;
    let calculationInputs = {};

    switch (calculationType) {
      case 'percentage-of-number':
        const number = parseFloat(inputs.number);
        const percentage = parseFloat(inputs.percentage);
        if (!isNaN(number) && !isNaN(percentage)) {
          calculatedResult = (number * percentage) / 100;
          calculationInputs = { number, percentage };
        }
        break;

      case 'number-from-percentage':
        const resultValue = parseFloat(inputs.number);
        const resultPercentage = parseFloat(inputs.percentage);
        if (!isNaN(resultValue) && !isNaN(resultPercentage) && resultPercentage !== 0) {
          calculatedResult = (resultValue * 100) / resultPercentage;
          calculationInputs = { resultValue, resultPercentage };
        }
        break;

      case 'percentage-change':
        const original = parseFloat(inputs.originalValue);
        const newVal = parseFloat(inputs.newValue);
        if (!isNaN(original) && !isNaN(newVal) && original !== 0) {
          calculatedResult = ((newVal - original) / original) * 100;
          calculationInputs = { original, newVal };
        }
        break;

      case 'percentage-difference':
        const val1 = parseFloat(inputs.value1);
        const val2 = parseFloat(inputs.value2);
        if (!isNaN(val1) && !isNaN(val2)) {
          const average = (val1 + val2) / 2;
          calculatedResult = Math.abs((val1 - val2) / average) * 100;
          calculationInputs = { val1, val2 };
        }
        break;

      case 'compound-percentage':
        const principal = parseFloat(inputs.principal);
        const rate = parseFloat(inputs.rate);
        const time = parseFloat(inputs.time);
        if (!isNaN(principal) && !isNaN(rate) && !isNaN(time)) {
          calculatedResult = principal * Math.pow(1 + rate / 100, time);
          calculationInputs = { principal, rate, time };
        }
        break;
    }

    if (calculatedResult !== 0) {
      setResult(calculatedResult);
      saveToHistory(calculationType, calculationInputs, calculatedResult);
    }
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('percentageCalculatorHistory');
  };

  const getCalculationDescription = () => {
    switch (calculationType) {
      case 'percentage-of-number':
        return 'Calculate what percentage of a number is';
      case 'number-from-percentage':
        return 'Find the original number from a percentage result';
      case 'percentage-change':
        return 'Calculate percentage increase or decrease';
      case 'percentage-difference':
        return 'Find percentage difference between two values';
      case 'compound-percentage':
        return 'Calculate compound interest or growth';
      default:
        return '';
    }
  };

  const getResultDescription = () => {
    if (result === null) return '';
    
    switch (calculationType) {
      case 'percentage-of-number':
        return `${inputs.percentage}% of ${inputs.number} = ${result.toFixed(2)}`;
      case 'number-from-percentage':
        return `${inputs.number} is ${inputs.percentage}% of ${result.toFixed(2)}`;
      case 'percentage-change':
        const change = result >= 0 ? 'increase' : 'decrease';
        return `${Math.abs(result).toFixed(2)}% ${change}`;
      case 'percentage-difference':
        return `${result.toFixed(2)}% difference`;
      case 'compound-percentage':
        return `Final amount: ${result.toFixed(2)}`;
      default:
        return result.toFixed(2);
    }
  };

  const quickExamples = [
    { type: 'percentage-of-number', inputs: { number: '100', percentage: '15' }, result: '15% of 100 = 15' },
    { type: 'number-from-percentage', inputs: { number: '25', percentage: '20' }, result: '25 is 20% of 125' },
    { type: 'percentage-change', inputs: { originalValue: '50', newValue: '65' }, result: '30% increase' },
    { type: 'percentage-difference', inputs: { value1: '80', value2: '100' }, result: '22.22% difference' },
    { type: 'compound-percentage', inputs: { principal: '1000', rate: '5', time: '3' }, result: 'Final: 1,157.63' },
  ];

  const handleQuickExample = (example: any) => {
    setCalculationType(example.type as CalculationType);
    setInputs(example.inputs);
    // Trigger calculation after state update
    setTimeout(() => calculatePercentage(), 0);
  };

  return (
    <div className="space-y-6">
      {/* Main Calculator */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            <Percent className="h-5 w-5" />
            Percentage Calculator
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            {getCalculationDescription()}
          </p>
        </div>
        <div className="p-6">
          {/* Calculation Type Tabs */}
          <div className="mb-6">
            <div className="flex flex-wrap gap-2">
              {[
                { value: 'percentage-of-number', label: 'Percentage of Number' },
                { value: 'number-from-percentage', label: 'Number from Percentage' },
                { value: 'percentage-change', label: 'Percentage Change' },
                { value: 'percentage-difference', label: 'Percentage Difference' },
                { value: 'compound-percentage', label: 'Compound Percentage' },
              ].map((tab) => (
                <button
                  key={tab.value}
                  onClick={() => setCalculationType(tab.value as CalculationType)}
                  className={`px-3 py-2 text-sm rounded-md transition-colors ${
                    calculationType === tab.value
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Input Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {calculationType === 'percentage-of-number' && (
              <>
                <div className="space-y-2">
                  <label htmlFor="number" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Number
                  </label>
                  <input
                    id="number"
                    type="text"
                    placeholder="e.g., 100"
                    value={inputs.number}
                    onChange={(e) => setInputs({ ...inputs, number: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="percentage" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Percentage (%)
                  </label>
                  <input
                    id="percentage"
                    type="text"
                    placeholder="e.g., 15"
                    value={inputs.percentage}
                    onChange={(e) => setInputs({ ...inputs, percentage: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                  />
                </div>
              </>
            )}

            {calculationType === 'number-from-percentage' && (
              <>
                <div className="space-y-2">
                  <label htmlFor="number" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Result Value
                  </label>
                  <input
                    id="number"
                    type="text"
                    placeholder="e.g., 25"
                    value={inputs.number}
                    onChange={(e) => setInputs({ ...inputs, number: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="percentage" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Percentage (%)
                  </label>
                  <input
                    id="percentage"
                    type="text"
                    placeholder="e.g., 20"
                    value={inputs.percentage}
                    onChange={(e) => setInputs({ ...inputs, percentage: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                  />
                </div>
              </>
            )}

            {calculationType === 'percentage-change' && (
              <>
                <div className="space-y-2">
                  <label htmlFor="originalValue" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Original Value
                  </label>
                  <input
                    id="originalValue"
                    type="text"
                    placeholder="e.g., 50"
                    value={inputs.originalValue}
                    onChange={(e) => setInputs({ ...inputs, originalValue: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="newValue" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    New Value
                  </label>
                  <input
                    id="newValue"
                    type="text"
                    placeholder="e.g., 65"
                    value={inputs.newValue}
                    onChange={(e) => setInputs({ ...inputs, newValue: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                  />
                </div>
              </>
            )}

            {calculationType === 'percentage-difference' && (
              <>
                <div className="space-y-2">
                  <label htmlFor="value1" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Value 1
                  </label>
                  <input
                    id="value1"
                    type="text"
                    placeholder="e.g., 80"
                    value={inputs.value1}
                    onChange={(e) => setInputs({ ...inputs, value1: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="value2" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Value 2
                  </label>
                  <input
                    id="value2"
                    type="text"
                    placeholder="e.g., 100"
                    value={inputs.value2}
                    onChange={(e) => setInputs({ ...inputs, value2: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                  />
                </div>
              </>
            )}

            {calculationType === 'compound-percentage' && (
              <>
                <div className="space-y-2">
                  <label htmlFor="principal" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Principal Amount
                  </label>
                  <input
                    id="principal"
                    type="text"
                    placeholder="e.g., 1000"
                    value={inputs.principal}
                    onChange={(e) => setInputs({ ...inputs, principal: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="rate" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Rate (%)
                  </label>
                  <input
                    id="rate"
                    type="text"
                    placeholder="e.g., 5"
                    value={inputs.rate}
                    onChange={(e) => setInputs({ ...inputs, rate: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="time" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Time Periods
                  </label>
                  <input
                    id="time"
                    type="text"
                    placeholder="e.g., 3"
                    value={inputs.time}
                    onChange={(e) => setInputs({ ...inputs, time: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                  />
                </div>
              </>
            )}
          </div>
          
          <button
            onClick={calculatePercentage}
            className="w-full mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Calculate
          </button>
          
          {result !== null && (
            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg mt-4">
              <div className="text-sm text-green-600 dark:text-green-400 mb-1">Result:</div>
              <div className="text-2xl font-mono text-green-800 dark:text-green-200">
                {getResultDescription()}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Quick Examples */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            <Zap className="h-5 w-5" />
            Quick Examples
          </h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {quickExamples.map((example, index) => (
              <div
                key={index}
                className="p-3 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer"
                onClick={() => handleQuickExample(example)}
              >
                <div className="text-sm text-gray-500 mb-1">
                  {example.result}
                </div>
                <div className="font-mono text-lg font-semibold">{example.result}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Common Percentages</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Everyday percentage examples</p>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={percentageExamples}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ category, percentage }) => `${category}: ${percentage}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="percentage"
                >
                  {percentageExamples.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Percentage Trends</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">How percentages affect values</p>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={percentageTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="value" />
                <YAxis />
                <Tooltip formatter={(value) => [value, 'Value']} />
                <Line type="monotone" dataKey="result" stroke="#3b82f6" strokeWidth={2} name="Result" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Conversion History */}
      {history.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <History className="h-5 w-5" />
                Recent Calculations
              </h3>
              <button
                onClick={clearHistory}
                className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                Clear History
              </button>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-2">
              {history.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-1 text-xs border border-gray-300 dark:border-gray-600 rounded-md">
                      {entry.type.replace('-', ' ')}
                    </span>
                    <div>
                      <div className="font-mono">{Object.values(entry.inputs).join(', ')}</div>
                      <div className="text-sm text-gray-500">
                        {entry.timestamp.toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <div className="font-mono font-semibold">
                    {entry.result.toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Information */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            <Info className="h-5 w-5" />
            Percentage Calculator Information
          </h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3">Calculation Types:</h4>
              <div className="space-y-2 text-sm">
                <div><strong>Percentage of Number:</strong> Find what X% of a number is</div>
                <div><strong>Number from Percentage:</strong> Find original number from percentage result</div>
                <div><strong>Percentage Change:</strong> Calculate increase/decrease between values</div>
                <div><strong>Percentage Difference:</strong> Find relative difference between two values</div>
                <div><strong>Compound Percentage:</strong> Calculate compound growth or interest</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Common Uses:</h4>
              <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                <div>• Sales tax calculations</div>
                <div>• Discount and markup calculations</div>
                <div>• Investment returns and growth</div>
                <div>• Statistical analysis</div>
                <div>• Financial planning</div>
              </div>
            </div>
          </div>
          <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg mt-4">
            <h4 className="font-semibold mb-2">Tips:</h4>
            <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
              <li>• Use percentage change for comparing before/after values</li>
              <li>• Percentage difference is useful for comparing two independent values</li>
              <li>• Compound percentage is essential for long-term financial planning</li>
              <li>• The tool automatically handles all calculation types with high precision</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
} 