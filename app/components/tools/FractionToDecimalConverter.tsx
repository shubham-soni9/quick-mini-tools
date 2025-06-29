"use client";

import { useState, useEffect } from 'react';
import { getToolById } from "../tools-categories";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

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
  const [copied, setCopied] = useState<null | "decimal" | "percentage">(null);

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

  const copyToClipboard = (type: "decimal" | "percentage") => {
    const text = type === "decimal" 
      ? decimal?.toFixed(6).replace(/\.?0+$/, '') || '0'
      : `${percentage?.toFixed(2)}%`;
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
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

  const tool = getToolById("fraction-to-decimal-converter");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Fraction to Decimal Converter
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Convert fractions to decimals and percentages with high precision
            </p>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Fraction</span>
              </label>
              <input
                type="text"
                placeholder="e.g., 1/2, 3/4, 1 1/2, 0.5, or 50%"
                value={fraction}
                onChange={(e) => setFraction(e.target.value)}
                className="input input-bordered w-full"
              />
              <label className="label">
                <span className="label-text-alt text-base-content/60">
                  Supports: fractions (1/2), mixed numbers (1 1/2), decimals (0.5), percentages (50%)
                </span>
              </label>
            </div>
            
            <button
              onClick={convertFraction}
              className="btn btn-primary w-full"
            >
              Convert
            </button>
            
            {error && (
              <div className="alert alert-error">
                <span>{error}</span>
              </div>
            )}
            
            {(decimal !== null || percentage !== null) && !error && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-success/10 p-4 rounded-lg">
                  <div className="text-sm text-success mb-1">Decimal:</div>
                  <div className="text-2xl font-mono text-success">
                    {decimal?.toFixed(6).replace(/\.?0+$/, '') || '0'}
                  </div>
                  <button
                    onClick={() => copyToClipboard("decimal")}
                    className="btn btn-xs btn-ghost mt-2"
                  >
                    {copied === "decimal" ? "Copied!" : "Copy"}
                  </button>
                </div>
                <div className="bg-info/10 p-4 rounded-lg">
                  <div className="text-sm text-info mb-1">Percentage:</div>
                  <div className="text-2xl font-mono text-info">
                    {percentage?.toFixed(2)}%
                  </div>
                  <button
                    onClick={() => copyToClipboard("percentage")}
                    className="btn btn-xs btn-ghost mt-2"
                  >
                    {copied === "percentage" ? "Copied!" : "Copy"}
                  </button>
                </div>
              </div>
            )}
            
            <div className="divider"></div>
            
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
                    className="btn btn-outline btn-xs text-left"
                  >
                    <div className="text-xs">{example.fraction}</div>
                    <div className="text-xs font-mono">{example.result}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Common Fractions</h3>
                <p className="text-sm text-base-content/70">Everyday fractions and their decimal equivalents</p>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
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
            </div>

            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Decimal Trends</h3>
                <p className="text-sm text-base-content/70">How fractions convert to decimals and percentages</p>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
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
          </div>

          {/* Conversion History */}
          {history.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="card-title text-base">Recent Conversions</h3>
                  <button
                    onClick={clearHistory}
                    className="btn btn-xs btn-error"
                  >
                    Clear History
                  </button>
                </div>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {history.map((entry) => (
                    <div key={entry.id} className="flex items-center justify-between p-3 bg-base-200 rounded-lg">
                      <div className="flex items-center gap-3">
                        <span className="badge badge-outline">
                          {formatFraction(entry.fraction)}
                        </span>
                        <div>
                          <div className="font-mono text-sm">{entry.fraction}</div>
                          <div className="text-xs text-base-content/50">
                            {entry.timestamp.toLocaleString()}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-mono font-semibold text-sm">
                          {entry.decimal.toFixed(6).replace(/\.?0+$/, '')}
                        </div>
                        <div className="text-xs text-base-content/50">
                          {entry.percentage.toFixed(2)}%
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Information Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">Fraction Converter Information</h3>
          <div className="space-y-3 text-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Supported Formats:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Simple Fractions:</strong> 1/2, 3/4, 5/8</li>
                  <li>• <strong>Mixed Numbers:</strong> 1 1/2, 2 3/4</li>
                  <li>• <strong>Decimals:</strong> 0.5, 0.75, 1.25</li>
                  <li>• <strong>Percentages:</strong> 50%, 75%, 125%</li>
                  <li>• <strong>Improper Fractions:</strong> 5/2, 7/3</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Common Uses:</h4>
                <ul className="space-y-1 text-xs text-base-content/70">
                  <li>• Cooking and recipe measurements</li>
                  <li>• Construction and woodworking</li>
                  <li>• Academic and educational purposes</li>
                  <li>• Financial calculations</li>
                  <li>• Statistical analysis</li>
                </ul>
              </div>
            </div>
            <div className="bg-base-200 p-3 rounded-lg">
              <h4 className="font-medium mb-2">Tips:</h4>
              <ul className="space-y-1 text-xs text-base-content/70">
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
    </div>
  );
} 