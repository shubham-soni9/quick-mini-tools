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
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Main Converter */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                <Divide className="h-5 w-5" />
                Ratio Simplifier and Converter
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Simplify ratios to their lowest terms and convert to decimal and percentage
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">First Number</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g., 8"
                  value={ratio1}
                  onChange={(e) => setRatio1(e.target.value)}
                  className="input input-bordered w-full"
                />
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Second Number</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g., 12"
                  value={ratio2}
                  onChange={(e) => setRatio2(e.target.value)}
                  className="input input-bordered w-full"
                />
              </div>
            </div>
            
            <button
              onClick={simplifyRatio}
              className="btn btn-primary w-full"
            >
              Simplify Ratio
            </button>
            
            {error && (
              <div className="alert alert-error">
                <span>{error}</span>
              </div>
            )}
            
            {(simplifiedRatio || decimalValue !== null) && !error && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="alert alert-success">
                  <div>
                    <div className="text-sm">Simplified Ratio:</div>
                    <div className="text-2xl font-mono">
                      {simplifiedRatio}
                    </div>
                  </div>
                </div>
                <div className="alert alert-info">
                  <div>
                    <div className="text-sm">Decimal Value:</div>
                    <div className="text-2xl font-mono">
                      {decimalValue?.toFixed(4)}
                    </div>
                  </div>
                </div>
                <div className="alert alert-warning">
                  <div>
                    <div className="text-sm">Percentage:</div>
                    <div className="text-2xl font-mono">
                      {percentage}
                    </div>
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
                        {example.ratio1}:{example.ratio2}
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
                <h3 className="card-title text-base">Common Ratios</h3>
                <p className="text-sm text-base-content/70">Everyday ratios and their simplified forms</p>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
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
            </div>

            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Ratio Trends</h3>
                <p className="text-sm text-base-content/70">How ratios convert to decimals and percentages</p>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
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
                Recent Conversions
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
                      {entry.originalRatio} → {entry.simplifiedRatio}
                    </span>
                    <div>
                      <div className="font-mono">{entry.originalRatio}</div>
                      <div className="text-sm text-base-content/50">
                        {entry.timestamp.toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono font-semibold">
                      {entry.simplifiedRatio}
                    </div>
                    <div className="text-sm text-base-content/50">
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
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">
            <Info className="h-5 w-5" />
            Ratio Converter Information
          </h3>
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
              <div className="space-y-1 text-sm text-base-content/70">
                <div>• Aspect ratios in photography and design</div>
                <div>• Financial ratios and proportions</div>
                <div>• Recipe scaling and cooking</div>
                <div>• Architectural and engineering plans</div>
                <div>• Statistical analysis and probability</div>
              </div>
            </div>
          </div>
          <div className="bg-base-200 p-4 rounded-lg mt-4">
            <h4 className="font-semibold mb-2">Tips:</h4>
            <ul className="space-y-1 text-sm text-base-content/70">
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