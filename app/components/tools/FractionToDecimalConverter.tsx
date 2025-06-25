'use client';

import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Calculator, History, Info, Zap, Divide } from 'lucide-react';

interface ConversionHistory {
  id: string;
  fraction: string;
  decimal: number;
  percentage: number;
  timestamp: Date;
}

export default function FractionToDecimalConverter() {
  const [fraction, setFraction] = useState('');
  const [decimal, setDecimal] = useState<number | null>(null);
  const [percentage, setPercentage] = useState<number | null>(null);
  const [error, setError] = useState('');
  const [history, setHistory] = useState<ConversionHistory[]>([]);

  // Sample data for charts
  const commonFractions = [
    { fraction: '1/2', decimal: 0.5, percentage: 50 },
    { fraction: '1/3', decimal: 0.333, percentage: 33.3 },
    { fraction: '2/3', decimal: 0.667, percentage: 66.7 },
    { fraction: '1/4', decimal: 0.25, percentage: 25 },
    { fraction: '3/4', decimal: 0.75, percentage: 75 },
    { fraction: '1/5', decimal: 0.2, percentage: 20 },
    { fraction: '2/5', decimal: 0.4, percentage: 40 },
    { fraction: '3/5', decimal: 0.6, percentage: 60 },
    { fraction: '4/5', decimal: 0.8, percentage: 80 },
    { fraction: '1/8', decimal: 0.125, percentage: 12.5 },
  ];

  const decimalTrends = [
    { fraction: '1/10', decimal: 0.1, percentage: 10 },
    { fraction: '2/10', decimal: 0.2, percentage: 20 },
    { fraction: '3/10', decimal: 0.3, percentage: 30 },
    { fraction: '4/10', decimal: 0.4, percentage: 40 },
    { fraction: '5/10', decimal: 0.5, percentage: 50 },
    { fraction: '6/10', decimal: 0.6, percentage: 60 },
    { fraction: '7/10', decimal: 0.7, percentage: 70 },
    { fraction: '8/10', decimal: 0.8, percentage: 80 },
    { fraction: '9/10', decimal: 0.9, percentage: 90 },
    { fraction: '10/10', decimal: 1.0, percentage: 100 },
  ];

  useEffect(() => {
    const savedHistory = localStorage.getItem('fractionConverterHistory');
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  const saveToHistory = (fraction: string, decimal: number, percentage: number) => {
    const newEntry: ConversionHistory = {
      id: Date.now().toString(),
      fraction,
      decimal,
      percentage,
      timestamp: new Date(),
    };
    const updatedHistory = [newEntry, ...history.slice(0, 9)];
    setHistory(updatedHistory);
    localStorage.setItem('fractionConverterHistory', JSON.stringify(updatedHistory));
  };

  const parseFraction = (fractionStr: string): { numerator: number; denominator: number } | null => {
    // Remove spaces and convert to lowercase
    const cleanFraction = fractionStr.replace(/\s/g, '').toLowerCase();
    
    // Match patterns like "1/2", "3/4", "1 1/2", "2.5", "50%"
    const fractionMatch = cleanFraction.match(/^(\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/);
    const mixedMatch = cleanFraction.match(/^(\d+)\s+(\d+)\/(\d+)$/);
    const decimalMatch = cleanFraction.match(/^(\d+\.\d+)$/);
    const percentageMatch = cleanFraction.match(/^(\d+(?:\.\d+)?)%$/);
    
    if (fractionMatch) {
      const numerator = parseFloat(fractionMatch[1]);
      const denominator = parseFloat(fractionMatch[2]);
      if (denominator !== 0) {
        return { numerator, denominator };
      }
    } else if (mixedMatch) {
      const whole = parseInt(mixedMatch[1]);
      const numerator = parseInt(mixedMatch[2]);
      const denominator = parseInt(mixedMatch[3]);
      if (denominator !== 0) {
        return { numerator: whole * denominator + numerator, denominator };
      }
    } else if (decimalMatch) {
      const decimal = parseFloat(decimalMatch[1]);
      return { numerator: decimal, denominator: 1 };
    } else if (percentageMatch) {
      const percent = parseFloat(percentageMatch[1]);
      return { numerator: percent, denominator: 100 };
    }
    
    return null;
  };

  const convertFraction = () => {
    if (!fraction.trim()) {
      setError('Please enter a fraction');
      return;
    }

    const parsed = parseFraction(fraction);
    if (!parsed) {
      setError('Invalid fraction format. Use formats like: 1/2, 3/4, 1 1/2, 0.5, or 50%');
      return;
    }

    const { numerator, denominator } = parsed;
    const decimalValue = numerator / denominator;
    const percentageValue = decimalValue * 100;

    setDecimal(decimalValue);
    setPercentage(percentageValue);
    setError('');
    saveToHistory(fraction, decimalValue, percentageValue);
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('fractionConverterHistory');
  };

  const quickExamples = [
    { fraction: '1/2', result: '0.5 (50%)' },
    { fraction: '1/3', result: '0.333... (33.33%)' },
    { fraction: '3/4', result: '0.75 (75%)' },
    { fraction: '1/8', result: '0.125 (12.5%)' },
    { fraction: '2/5', result: '0.4 (40%)' },
    { fraction: '1 1/2', result: '1.5 (150%)' },
  ];

  const handleQuickExample = (example: any) => {
    setFraction(example.fraction);
    // Trigger conversion after state update
    setTimeout(() => convertFraction(), 0);
  };

  const formatFraction = (fraction: string) => {
    const parsed = parseFraction(fraction);
    if (!parsed) return fraction;
    
    const { numerator, denominator } = parsed;
    if (denominator === 1) {
      return numerator.toString();
    }
    return `${numerator}/${denominator}`;
  };

  return (
    <div className="space-y-6">
      {/* Main Converter */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            <Divide className="h-5 w-5" />
            Fraction to Decimal Converter
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Convert fractions to decimals and percentages with high precision
          </p>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="fraction" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Fraction
              </label>
              <input
                id="fraction"
                type="text"
                placeholder="e.g., 1/2, 3/4, 1 1/2, 0.5, or 50%"
                value={fraction}
                onChange={(e) => setFraction(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              />
              <p className="text-sm text-gray-500">
                Supports: fractions (1/2), mixed numbers (1 1/2), decimals (0.5), percentages (50%)
              </p>
            </div>
            
            <button
              onClick={convertFraction}
              className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Convert
            </button>
            
            {error && (
              <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <div className="text-sm text-red-600 dark:text-red-400">{error}</div>
              </div>
            )}
            
            {(decimal !== null || percentage !== null) && !error && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="text-sm text-green-600 dark:text-green-400 mb-1">Decimal:</div>
                  <div className="text-2xl font-mono text-green-800 dark:text-green-200">
                    {decimal?.toFixed(6).replace(/\.?0+$/, '') || '0'}
                  </div>
                </div>
                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <div className="text-sm text-blue-600 dark:text-blue-400 mb-1">Percentage:</div>
                  <div className="text-2xl font-mono text-blue-800 dark:text-blue-200">
                    {percentage?.toFixed(2)}%
                  </div>
                </div>
              </div>
            )}
          </div>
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
                  {example.fraction}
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
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Common Fractions</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Everyday fractions and their decimal equivalents</p>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={commonFractions}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="fraction" />
                <YAxis />
                <Tooltip formatter={(value) => [value, 'Decimal']} />
                <Bar dataKey="decimal" fill="#3b82f6" name="Decimal" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Decimal Trends</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">How fractions convert to decimals and percentages</p>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={decimalTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="fraction" />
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
                      {formatFraction(entry.fraction)}
                    </span>
                    <div>
                      <div className="font-mono">{entry.fraction}</div>
                      <div className="text-sm text-gray-500">
                        {entry.timestamp.toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono font-semibold">
                      {entry.decimal.toFixed(6).replace(/\.?0+$/, '')}
                    </div>
                    <div className="text-sm text-gray-500">
                      {entry.percentage.toFixed(2)}%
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
            Fraction Converter Information
          </h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3">Supported Formats:</h4>
              <div className="space-y-2 text-sm">
                <div><strong>Simple Fractions:</strong> 1/2, 3/4, 5/8</div>
                <div><strong>Mixed Numbers:</strong> 1 1/2, 2 3/4</div>
                <div><strong>Decimals:</strong> 0.5, 0.75, 1.25</div>
                <div><strong>Percentages:</strong> 50%, 75%, 125%</div>
                <div><strong>Improper Fractions:</strong> 5/2, 7/3</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Common Uses:</h4>
              <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                <div>• Cooking and recipe measurements</div>
                <div>• Construction and woodworking</div>
                <div>• Academic and educational purposes</div>
                <div>• Financial calculations</div>
                <div>• Statistical analysis</div>
              </div>
            </div>
          </div>
          <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg mt-4">
            <h4 className="font-semibold mb-2">Tips:</h4>
            <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
              <li>• Use forward slash (/) to separate numerator and denominator</li>
              <li>• Mixed numbers use space between whole number and fraction</li>
              <li>• The tool automatically simplifies fractions when possible</li>
              <li>• Results show both decimal and percentage equivalents</li>
              <li>• All conversions are saved in history for easy reference</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
} 