'use client';

import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Calculator, History, Info, Zap, Divide } from 'lucide-react';

interface ConversionHistory {
  id: string;
  originalRatio: string;
  simplifiedRatio: string;
  decimalValue: number;
  percentage: string;
  timestamp: Date;
}

export default function RatioSimplifierConverter() {
  const [ratio1, setRatio1] = useState('');
  const [ratio2, setRatio2] = useState('');
  const [simplifiedRatio, setSimplifiedRatio] = useState('');
  const [decimalValue, setDecimalValue] = useState<number | null>(null);
  const [percentage, setPercentage] = useState<string>('');
  const [error, setError] = useState('');
  const [history, setHistory] = useState<ConversionHistory[]>([]);

  // Sample data for charts
  const commonRatios = [
    { ratio: '1:1', decimal: 1, percentage: '100%', simplified: '1:1' },
    { ratio: '1:2', decimal: 0.5, percentage: '50%', simplified: '1:2' },
    { ratio: '2:3', decimal: 0.667, percentage: '66.7%', simplified: '2:3' },
    { ratio: '3:4', decimal: 0.75, percentage: '75%', simplified: '3:4' },
    { ratio: '4:5', decimal: 0.8, percentage: '80%', simplified: '4:5' },
    { ratio: '1:3', decimal: 0.333, percentage: '33.3%', simplified: '1:3' },
    { ratio: '2:5', decimal: 0.4, percentage: '40%', simplified: '2:5' },
    { ratio: '3:5', decimal: 0.6, percentage: '60%', simplified: '3:5' },
  ];

  const ratioTrends = [
    { ratio: '1:1', decimal: 1, percentage: 100 },
    { ratio: '1:2', decimal: 0.5, percentage: 50 },
    { ratio: '1:3', decimal: 0.333, percentage: 33.3 },
    { ratio: '1:4', decimal: 0.25, percentage: 25 },
    { ratio: '1:5', decimal: 0.2, percentage: 20 },
    { ratio: '2:3', decimal: 0.667, percentage: 66.7 },
    { ratio: '3:4', decimal: 0.75, percentage: 75 },
    { ratio: '4:5', decimal: 0.8, percentage: 80 },
  ];

  useEffect(() => {
    const savedHistory = localStorage.getItem('ratioConverterHistory');
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  const saveToHistory = (originalRatio: string, simplifiedRatio: string, decimalValue: number, percentage: string) => {
    const newEntry: ConversionHistory = {
      id: Date.now().toString(),
      originalRatio,
      simplifiedRatio,
      decimalValue,
      percentage,
      timestamp: new Date(),
    };
    const updatedHistory = [newEntry, ...history.slice(0, 9)];
    setHistory(updatedHistory);
    localStorage.setItem('ratioConverterHistory', JSON.stringify(updatedHistory));
  };

  const findGCD = (a: number, b: number): number => {
    return b === 0 ? a : findGCD(b, a % b);
  };

  const simplifyRatio = () => {
    const num1 = parseFloat(ratio1);
    const num2 = parseFloat(ratio2);

    if (isNaN(num1) || isNaN(num2)) {
      setError('Please enter valid numbers for both parts of the ratio');
      return;
    }

    if (num1 === 0 && num2 === 0) {
      setError('Both parts of the ratio cannot be zero');
      return;
    }

    if (num2 === 0) {
      setError('Second part of the ratio cannot be zero');
      return;
    }

    const gcd = findGCD(Math.abs(num1), Math.abs(num2));
    const simplified1 = num1 / gcd;
    const simplified2 = num2 / gcd;

    const simplified = `${simplified1}:${simplified2}`;
    const decimal = num1 / num2;
    const percentageValue = (decimal * 100).toFixed(1);

    setSimplifiedRatio(simplified);
    setDecimalValue(decimal);
    setPercentage(`${percentageValue}%`);
    setError('');
    saveToHistory(`${num1}:${num2}`, simplified, decimal, `${percentageValue}%`);
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('ratioConverterHistory');
  };

  const quickExamples = [
    { ratio1: '8', ratio2: '12', result: '2:3 (66.7%)' },
    { ratio1: '15', ratio2: '25', result: '3:5 (60%)' },
    { ratio1: '24', ratio2: '36', result: '2:3 (66.7%)' },
    { ratio1: '10', ratio2: '30', result: '1:3 (33.3%)' },
    { ratio1: '16', ratio2: '20', result: '4:5 (80%)' },
    { ratio1: '9', ratio2: '12', result: '3:4 (75%)' },
  ];

  const handleQuickExample = (example: any) => {
    setRatio1(example.ratio1);
    setRatio2(example.ratio2);
    // Trigger calculation after state update
    setTimeout(() => simplifyRatio(), 0);
  };

  return (
    <div className="space-y-6">
      {/* Main Converter */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            <Divide className="h-5 w-5" />
            Ratio Simplifier and Converter
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Simplify ratios to their lowest terms and convert to decimal and percentage
          </p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="ratio1" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                First Number
              </label>
              <input
                id="ratio1"
                type="text"
                placeholder="e.g., 8"
                value={ratio1}
                onChange={(e) => setRatio1(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="ratio2" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Second Number
              </label>
              <input
                id="ratio2"
                type="text"
                placeholder="e.g., 12"
                value={ratio2}
                onChange={(e) => setRatio2(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              />
            </div>
          </div>
          
          <button
            onClick={simplifyRatio}
            className="w-full mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Simplify Ratio
          </button>
          
          {error && (
            <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg mt-4">
              <div className="text-sm text-red-600 dark:text-red-400">{error}</div>
            </div>
          )}
          
          {(simplifiedRatio || decimalValue !== null) && !error && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <div className="text-sm text-green-600 dark:text-green-400 mb-1">Simplified Ratio:</div>
                <div className="text-2xl font-mono text-green-800 dark:text-green-200">
                  {simplifiedRatio}
                </div>
              </div>
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <div className="text-sm text-blue-600 dark:text-blue-400 mb-1">Decimal Value:</div>
                <div className="text-2xl font-mono text-blue-800 dark:text-blue-200">
                  {decimalValue?.toFixed(4)}
                </div>
              </div>
              <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <div className="text-sm text-purple-600 dark:text-purple-400 mb-1">Percentage:</div>
                <div className="text-2xl font-mono text-purple-800 dark:text-purple-200">
                  {percentage}
                </div>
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
                  {example.ratio1}:{example.ratio2}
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
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Common Ratios</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Everyday ratios and their simplified forms</p>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={commonRatios}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="ratio" />
                <YAxis />
                <Tooltip formatter={(value) => [value, 'Decimal']} />
                <Bar dataKey="decimal" fill="#3b82f6" name="Decimal" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Ratio Trends</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">How ratios convert to decimals and percentages</p>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={ratioTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="ratio" />
                <YAxis />
                <Tooltip formatter={(value) => [value, 'Value']} />
                <Line type="monotone" dataKey="decimal" stroke="#3b82f6" strokeWidth={2} name="Decimal" />
                <Line type="monotone" dataKey="percentage" stroke="#10b981" strokeWidth={2} name="Percentage" />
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
                Recent Conversions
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
                      {entry.originalRatio} → {entry.simplifiedRatio}
                    </span>
                    <div>
                      <div className="font-mono">{entry.originalRatio}</div>
                      <div className="text-sm text-gray-500">
                        {entry.timestamp.toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono font-semibold">
                      {entry.simplifiedRatio}
                    </div>
                    <div className="text-sm text-gray-500">
                      {entry.percentage}
                    </div>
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
            Ratio Converter Information
          </h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3">How Ratios Work:</h4>
              <div className="space-y-2 text-sm">
                <div><strong>Simplification:</strong> Divide both numbers by their greatest common divisor (GCD)</div>
                <div><strong>Decimal Conversion:</strong> Divide the first number by the second number</div>
                <div><strong>Percentage:</strong> Multiply the decimal by 100</div>
                <div><strong>Examples:</strong> 8:12 simplifies to 2:3 (0.667 or 66.7%)</div>
                <div><strong>Golden Ratio:</strong> Approximately 1.618:1 (1.618 or 161.8%)</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Common Uses:</h4>
              <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                <div>• Aspect ratios in photography and design</div>
                <div>• Financial ratios and proportions</div>
                <div>• Recipe scaling and cooking</div>
                <div>• Architectural and engineering plans</div>
                <div>• Statistical analysis and probability</div>
              </div>
            </div>
          </div>
          <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg mt-4">
            <h4 className="font-semibold mb-2">Tips:</h4>
            <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
              <li>• Ratios are always simplified to their lowest terms</li>
              <li>• The order matters: 2:3 is different from 3:2</li>
              <li>• Use the tool to verify your manual calculations</li>
              <li>• Perfect for comparing proportions and scaling</li>
              <li>• All conversions are saved in history for easy reference</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
} 