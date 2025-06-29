"use client";

import React, { useState, useEffect } from 'react';
import { getToolById } from "../tools-categories";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ConversionHistory {
  fromValue: string;
  fromBase: number;
  toBase: number;
  result: string;
  timestamp: Date;
}

const NumberBaseConverter: React.FC = () => {
  const [fromValue, setFromValue] = useState<string>('');
  const [fromBase, setFromBase] = useState<number>(10);
  const [toBase, setToBase] = useState<number>(2);
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [history, setHistory] = useState<ConversionHistory[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [copied, setCopied] = useState<null | "result" | "fromValue">(null);

  // Common bases with their names
  const commonBases = [
    { value: 2, name: 'Binary (Base 2)' },
    { value: 8, name: 'Octal (Base 8)' },
    { value: 10, name: 'Decimal (Base 10)' },
    { value: 16, name: 'Hexadecimal (Base 16)' },
    { value: 32, name: 'Base 32' },
    { value: 36, name: 'Base 36' }
  ];

  // Custom bases for dropdown
  const customBases = Array.from({ length: 35 }, (_, i) => i + 2).filter(base => 
    ![2, 8, 10, 16, 32, 36].includes(base)
  );

  // Convert number from one base to another
  const convertBase = (value: string, fromBase: number, toBase: number): string => {
    try {
      // Convert to decimal first
      const decimal = parseInt(value, fromBase);
      if (isNaN(decimal)) {
        throw new Error('Invalid input for the specified base');
      }
      
      // Convert from decimal to target base
      return decimal.toString(toBase).toUpperCase();
    } catch (error) {
      throw new Error('Conversion failed');
    }
  };

  // Validate input for a given base
  const validateInput = (value: string, base: number): boolean => {
    if (!value) return true;
    
    const validChars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'.slice(0, base);
    const regex = new RegExp(`^[${validChars}]+$`, 'i');
    return regex.test(value);
  };

  // Handle conversion
  const handleConvert = () => {
    setError('');
    
    if (!fromValue.trim()) {
      setResult('');
      return;
    }

    if (!validateInput(fromValue, fromBase)) {
      setError(`Invalid input for base ${fromBase}. Valid characters: ${'0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'.slice(0, fromBase)}`);
      setResult('');
      return;
    }

    try {
      const converted = convertBase(fromValue, fromBase, toBase);
      setResult(converted);
      
      // Add to history
      const newHistory = [
        {
          fromValue,
          fromBase,
          toBase,
          result: converted,
          timestamp: new Date()
        },
        ...history.slice(0, 9)
      ];
      setHistory(newHistory);
      localStorage.setItem('numberBaseConverterHistory', JSON.stringify(newHistory));
    } catch (error) {
      setError('Conversion failed. Please check your input.');
      setResult('');
    }
  };

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('numberBaseConverterHistory');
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

  // Auto-convert when inputs change
  useEffect(() => {
    handleConvert();
  }, [fromValue, fromBase, toBase]);

  // Clear history
  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('numberBaseConverterHistory');
  };

  // Copy to clipboard
  const copyToClipboard = (type: "result" | "fromValue") => {
    const text = type === "result" ? result : fromValue;
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Quick examples
  const quickExamples = [
    { fromValue: '255', fromBase: 10, toBase: 16, description: 'Decimal to Hex' },
    { fromValue: '1010', fromBase: 2, toBase: 10, description: 'Binary to Decimal' },
    { fromValue: 'FF', fromBase: 16, toBase: 2, description: 'Hex to Binary' },
    { fromValue: '123', fromBase: 8, toBase: 10, description: 'Octal to Decimal' }
  ];

  const handleQuickExample = (example: typeof quickExamples[0]) => {
    setFromValue(example.fromValue);
    setFromBase(example.fromBase);
    setToBase(example.toBase);
  };

  // Chart data for base conversion visualization
  const chartData = commonBases.map(base => ({
    base: base.value,
    name: base.name,
    maxValue: Math.pow(base.value, 3) - 1,
    efficiency: Math.log2(base.value)
  }));

  const tool = getToolById("number-base-converter");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Number Base Converter
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Convert numbers between any base from 2 to 36 with comprehensive base conversion
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* From Base */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">From Base</span>
                </label>
                <select
                  value={fromBase}
                  onChange={(e) => setFromBase(Number(e.target.value))}
                  className="select select-bordered w-full"
                >
                  {commonBases.map(base => (
                    <option key={base.value} value={base.value}>
                      {base.name}
                    </option>
                  ))}
                  {customBases.map(base => (
                    <option key={base} value={base}>
                      Base {base}
                    </option>
                  ))}
                </select>
              </div>

              {/* Input Value */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Input Value</span>
                </label>
                <input
                  type="text"
                  value={fromValue}
                  onChange={(e) => setFromValue(e.target.value.toUpperCase())}
                  placeholder={`Enter number in base ${fromBase}`}
                  className="input input-bordered w-full"
                />
              </div>

              {/* To Base */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">To Base</span>
                </label>
                <select
                  value={toBase}
                  onChange={(e) => setToBase(Number(e.target.value))}
                  className="select select-bordered w-full"
                >
                  {commonBases.map(base => (
                    <option key={base.value} value={base.value}>
                      {base.name}
                    </option>
                  ))}
                  {customBases.map(base => (
                    <option key={base} value={base}>
                      Base {base}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {error && (
              <div className="alert alert-error">
                <span>{error}</span>
              </div>
            )}
            
            <div className="divider"></div>
            
            {/* Result */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Result</span>
              </label>
              <div className="bg-base-200 rounded-lg p-4">
                <div className="text-2xl font-mono text-base-content break-all">
                  {result || 'Enter a value to convert'}
                </div>
                {result && (
                  <button
                    onClick={() => copyToClipboard("result")}
                    className="btn btn-xs btn-ghost mt-2"
                  >
                    {copied === "result" ? "Copied!" : "Copy Result"}
                  </button>
                )}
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
          {/* Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Base Conversion Efficiency</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis 
                      dataKey="base" 
                      label={{ value: 'Base', position: 'insideBottom', offset: -5 }}
                    />
                    <YAxis 
                      label={{ value: 'Efficiency (log₂)', angle: -90, position: 'insideLeft' }}
                    />
                    <Tooltip 
                      formatter={(value: number) => [value.toFixed(2), 'Efficiency']}
                      labelFormatter={(label) => `Base ${label}`}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="efficiency" 
                      stroke="#3b82f6" 
                      strokeWidth={2}
                      dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Conversion History */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <div className="flex justify-between items-center mb-4">
                <h3 className="card-title text-base">Conversion History</h3>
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
                      No conversion history yet.
                    </p>
                  ) : (
                    history.map((item, index) => (
                      <div
                        key={index}
                        className="bg-base-200 p-3 rounded-lg text-sm"
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="font-mono">
                              {item.fromValue} (base {item.fromBase}) → {item.result} (base {item.toBase})
                            </div>
                            <div className="text-base-content/50 text-xs mt-1">
                              {item.timestamp.toLocaleString()}
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              setFromValue(item.fromValue);
                              setFromBase(item.fromBase);
                              setToBase(item.toBase);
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
          <h3 className="card-title text-base">About Number Base Conversion</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Number base conversion is the process of changing a number from one base (radix) to another. 
              The most common bases are:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Common Number Systems:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Binary (Base 2):</strong> Uses only 0 and 1, fundamental in computer science</li>
                  <li>• <strong>Octal (Base 8):</strong> Uses digits 0-7, useful in Unix file permissions</li>
                  <li>• <strong>Decimal (Base 10):</strong> Standard number system using digits 0-9</li>
                  <li>• <strong>Hexadecimal (Base 16):</strong> Uses digits 0-9 and letters A-F, common in programming</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Extended Bases:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Base 32:</strong> Uses digits 0-9 and letters A-V, used in some encoding schemes</li>
                  <li>• <strong>Base 36:</strong> Uses digits 0-9 and letters A-Z, maximum base for alphanumeric representation</li>
                  <li>• <strong>Custom Bases:</strong> Any base from 2 to 36 is supported</li>
                  <li>• <strong>Conversion:</strong> All conversions go through decimal as an intermediate step</li>
                </ul>
              </div>
            </div>
            <div className="bg-base-200 p-3 rounded-lg">
              <h4 className="font-medium mb-2">Applications:</h4>
              <ul className="space-y-1 text-xs">
                <li>• Computer programming and software development</li>
                <li>• Digital electronics and computer architecture</li>
                <li>• Cryptography and data encoding</li>
                <li>• Mathematical research and education</li>
                <li>• Network protocols and data transmission</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NumberBaseConverter; 