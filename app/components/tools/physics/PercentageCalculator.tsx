'use client';

import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { Calculator, History, Info, Zap, Percent, ChevronDown } from 'lucide-react';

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

  const calculationTypeOptions = [
    { value: 'percentage-of-number', label: 'Percentage of Number' },
    { value: 'number-from-percentage', label: 'Number from Percentage' },
    { value: 'percentage-change', label: 'Percentage Change' },
    { value: 'percentage-difference', label: 'Percentage Difference' },
    { value: 'compound-percentage', label: 'Compound Percentage' },
  ];

  // Clear result when calculation type changes
  const handleCalculationTypeChange = (newType: CalculationType) => {
    setCalculationType(newType);
    setResult(null); // Clear old result
  };

  // Clear result when inputs change
  const handleInputChange = (field: string, value: string) => {
    setInputs(prev => ({ ...prev, [field]: value }));
    setResult(null); // Clear old result when inputs change
  };

  const calculatePercentage = () => {
    let calculatedResult = 0;
    let calculationInputs = {};
    let isValid = false;

    switch (calculationType) {
      case 'percentage-of-number':
        const number = parseFloat(inputs.number);
        const percentage = parseFloat(inputs.percentage);
        if (!isNaN(number) && !isNaN(percentage)) {
          calculatedResult = (number * percentage) / 100;
          calculationInputs = { number, percentage };
          isValid = true;
        }
        break;

      case 'number-from-percentage':
        const resultValue = parseFloat(inputs.number);
        const resultPercentage = parseFloat(inputs.percentage);
        if (!isNaN(resultValue) && !isNaN(resultPercentage) && resultPercentage !== 0) {
          calculatedResult = (resultValue * 100) / resultPercentage;
          calculationInputs = { resultValue, resultPercentage };
          isValid = true;
        }
        break;

      case 'percentage-change':
        const original = parseFloat(inputs.originalValue);
        const newVal = parseFloat(inputs.newValue);
        if (!isNaN(original) && !isNaN(newVal) && original !== 0) {
          calculatedResult = ((newVal - original) / original) * 100;
          calculationInputs = { original, newVal };
          isValid = true;
        }
        break;

      case 'percentage-difference':
        const val1 = parseFloat(inputs.value1);
        const val2 = parseFloat(inputs.value2);
        if (!isNaN(val1) && !isNaN(val2)) {
          const average = (val1 + val2) / 2;
          calculatedResult = Math.abs((val1 - val2) / average) * 100;
          calculationInputs = { val1, val2 };
          isValid = true;
        }
        break;

      case 'compound-percentage':
        const principal = parseFloat(inputs.principal);
        const rate = parseFloat(inputs.rate);
        const time = parseFloat(inputs.time);
        if (!isNaN(principal) && !isNaN(rate) && !isNaN(time)) {
          calculatedResult = principal * Math.pow(1 + rate / 100, time);
          calculationInputs = { principal, rate, time };
          isValid = true;
        }
        break;
    }

    if (isValid) {
      setResult(calculatedResult);
      saveToHistory(calculationType, calculationInputs, calculatedResult);
    } else {
      setResult(null);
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
    setResult(null); // Clear old result
    // Trigger calculation after state update
    setTimeout(() => {
      // Re-trigger calculation with the new inputs
      const newInputs = example.inputs;
      let calculatedResult = 0;
      let calculationInputs = {};
      
      switch (example.type) {
        case 'percentage-of-number':
          const number = parseFloat(newInputs.number);
          const percentage = parseFloat(newInputs.percentage);
          if (!isNaN(number) && !isNaN(percentage)) {
            calculatedResult = (number * percentage) / 100;
            calculationInputs = { number, percentage };
          }
          break;
        case 'number-from-percentage':
          const resultValue = parseFloat(newInputs.number);
          const resultPercentage = parseFloat(newInputs.percentage);
          if (!isNaN(resultValue) && !isNaN(resultPercentage) && resultPercentage !== 0) {
            calculatedResult = (resultValue * 100) / resultPercentage;
            calculationInputs = { resultValue, resultPercentage };
          }
          break;
        case 'percentage-change':
          const original = parseFloat(newInputs.originalValue);
          const newVal = parseFloat(newInputs.newValue);
          if (!isNaN(original) && !isNaN(newVal) && original !== 0) {
            calculatedResult = ((newVal - original) / original) * 100;
            calculationInputs = { original, newVal };
          }
          break;
        case 'percentage-difference':
          const val1 = parseFloat(newInputs.value1);
          const val2 = parseFloat(newInputs.value2);
          if (!isNaN(val1) && !isNaN(val2)) {
            const average = (val1 + val2) / 2;
            calculatedResult = Math.abs((val1 - val2) / average) * 100;
            calculationInputs = { val1, val2 };
          }
          break;
        case 'compound-percentage':
          const principal = parseFloat(newInputs.principal);
          const rate = parseFloat(newInputs.rate);
          const time = parseFloat(newInputs.time);
          if (!isNaN(principal) && !isNaN(rate) && !isNaN(time)) {
            calculatedResult = principal * Math.pow(1 + rate / 100, time);
            calculationInputs = { principal, rate, time };
          }
          break;
      }
      
      if (calculatedResult !== 0) {
        setResult(calculatedResult);
        saveToHistory(example.type, calculationInputs, calculatedResult);
      }
    }, 100);
  };

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Main Calculator */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                <Percent className="h-5 w-5" />
                Percentage Calculator
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              {getCalculationDescription()}
            </p>
            
            {/* Calculation Type Dropdown */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Calculation Type</span>
              </label>
              <div className="relative">
                <select
                  value={calculationType}
                  onChange={(e) => handleCalculationTypeChange(e.target.value as CalculationType)}
                  className="select select-bordered w-full appearance-none pr-10"
                >
                  {calculationTypeOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-base-content/50 pointer-events-none" />
              </div>
            </div>

            {/* Input Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {calculationType === 'percentage-of-number' && (
                <>
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Number</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., 100"
                      value={inputs.number}
                      onChange={(e) => handleInputChange('number', e.target.value)}
                      className="input input-bordered w-full"
                    />
                  </div>
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Percentage (%)</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., 15"
                      value={inputs.percentage}
                      onChange={(e) => handleInputChange('percentage', e.target.value)}
                      className="input input-bordered w-full"
                    />
                  </div>
                </>
              )}

              {calculationType === 'number-from-percentage' && (
                <>
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Result Value</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., 25"
                      value={inputs.number}
                      onChange={(e) => handleInputChange('number', e.target.value)}
                      className="input input-bordered w-full"
                    />
                  </div>
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Percentage (%)</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., 20"
                      value={inputs.percentage}
                      onChange={(e) => handleInputChange('percentage', e.target.value)}
                      className="input input-bordered w-full"
                    />
                  </div>
                </>
              )}

              {calculationType === 'percentage-change' && (
                <>
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Original Value</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., 50"
                      value={inputs.originalValue}
                      onChange={(e) => handleInputChange('originalValue', e.target.value)}
                      className="input input-bordered w-full"
                    />
                  </div>
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">New Value</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., 65"
                      value={inputs.newValue}
                      onChange={(e) => handleInputChange('newValue', e.target.value)}
                      className="input input-bordered w-full"
                    />
                  </div>
                </>
              )}

              {calculationType === 'percentage-difference' && (
                <>
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Value 1</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., 80"
                      value={inputs.value1}
                      onChange={(e) => handleInputChange('value1', e.target.value)}
                      className="input input-bordered w-full"
                    />
                  </div>
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Value 2</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., 100"
                      value={inputs.value2}
                      onChange={(e) => handleInputChange('value2', e.target.value)}
                      className="input input-bordered w-full"
                    />
                  </div>
                </>
              )}

              {calculationType === 'compound-percentage' && (
                <>
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Principal Amount</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., 1000"
                      value={inputs.principal}
                      onChange={(e) => handleInputChange('principal', e.target.value)}
                      className="input input-bordered w-full"
                    />
                  </div>
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Rate (%)</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., 5"
                      value={inputs.rate}
                      onChange={(e) => handleInputChange('rate', e.target.value)}
                      className="input input-bordered w-full"
                    />
                  </div>
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Time Periods</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., 3"
                      value={inputs.time}
                      onChange={(e) => handleInputChange('time', e.target.value)}
                      className="input input-bordered w-full"
                    />
                  </div>
                </>
              )}
            </div>
            
            <button
              onClick={calculatePercentage}
              className="btn btn-primary w-full"
            >
              Calculate
            </button>
            
            {result !== null && (
              <div className="alert alert-success">
                <div>
                  <div className="text-sm">Result:</div>
                  <div className="text-2xl font-mono">
                    {getResultDescription()}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          {/* Quick Examples */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">
                <Zap className="h-5 w-5" />
                Quick Examples
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {quickExamples.map((example, index) => (
                  <div
                    key={index}
                    className="card bg-base-200 hover:bg-base-300 cursor-pointer transition-colors"
                    onClick={() => handleQuickExample(example)}
                  >
                    <div className="card-body p-4">
                      <div className="text-sm text-base-content/50 mb-1">
                        {example.result}
                      </div>
                      <div className="font-mono text-lg font-semibold">{example.result}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Common Percentages</h3>
                <p className="text-sm text-base-content/70">Everyday percentage examples</p>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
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
            </div>

            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Percentage Trends</h3>
                <p className="text-sm text-base-content/70">How percentages affect values</p>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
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
          </div>
        </div>
      </div>

      {/* Conversion History */}
      {history.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <div className="flex items-center justify-between mb-4">
              <h3 className="card-title text-base">
                <History className="h-5 w-5" />
                Recent Calculations
              </h3>
              <button
                onClick={clearHistory}
                className="btn btn-sm btn-outline"
              >
                Clear History
              </button>
            </div>
            <div className="space-y-2">
              {history.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 bg-base-200 rounded-lg">
                  <div className="flex items-center gap-3">
                    <span className="badge badge-outline">
                      {entry.type.replace('-', ' ')}
                    </span>
                    <div>
                      <div className="font-mono">{Object.values(entry.inputs).join(', ')}</div>
                      <div className="text-sm text-base-content/50">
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
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">
            <Info className="h-5 w-5" />
            Percentage Calculator Information
          </h3>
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
              <div className="space-y-1 text-sm text-base-content/70">
                <div>• Sales tax calculations</div>
                <div>• Discount and markup calculations</div>
                <div>• Investment returns and growth</div>
                <div>• Statistical analysis</div>
                <div>• Financial planning</div>
              </div>
            </div>
          </div>
          <div className="bg-base-200 p-4 rounded-lg mt-4">
            <h4 className="font-semibold mb-2">Tips:</h4>
            <ul className="space-y-1 text-sm text-base-content/70">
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