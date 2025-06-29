"use client";

import React, { useState, useEffect } from 'react';
import { getToolById } from "../tools-categories";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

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
  const chartData = [
    { base: 2, name: 'Binary', maxDigits: 8, example: '1101', decimal: 13, commonUse: 'Computer data' },
    { base: 8, name: 'Octal', maxDigits: 3, example: '15', decimal: 13, commonUse: 'Unix permissions' },
    { base: 10, name: 'Decimal', maxDigits: 2, example: '13', decimal: 13, commonUse: 'Everyday numbers' },
    { base: 16, name: 'Hexadecimal', maxDigits: 2, example: 'D', decimal: 13, commonUse: 'Programming' },
    { base: 32, name: 'Base 32', maxDigits: 1, example: 'D', decimal: 13, commonUse: 'Encoding' },
    { base: 36, name: 'Base 36', maxDigits: 1, example: 'D', decimal: 13, commonUse: 'URL encoding' }
  ];

  // Base comparison data
  const baseComparison = [
    { base: 2, name: 'Binary', digits: '0-1', bitsPerDigit: 1, compactness: 1, readability: 1 },
    { base: 8, name: 'Octal', digits: '0-7', bitsPerDigit: 3, compactness: 3, readability: 4 },
    { base: 10, name: 'Decimal', digits: '0-9', bitsPerDigit: 3.32, compactness: 3.32, readability: 5 },
    { base: 16, name: 'Hexadecimal', digits: '0-9, A-F', bitsPerDigit: 4, compactness: 4, readability: 4 },
    { base: 32, name: 'Base 32', digits: '0-9, A-V', bitsPerDigit: 5, compactness: 5, readability: 3 },
    { base: 36, name: 'Base 36', digits: '0-9, A-Z', bitsPerDigit: 5.17, compactness: 5.17, readability: 2 }
  ];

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
          {/* Base Comparison Table */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Base Comparison</h3>
              <div className="overflow-x-auto">
                <table className="table table-xs">
                  <thead>
                    <tr>
                      <th>Base</th>
                      <th>Digits</th>
                      <th>Bits/Digit</th>
                      <th>Compactness</th>
                      <th>Readability</th>
                      <th>Common Use</th>
                    </tr>
                  </thead>
                  <tbody>
                    {baseComparison.map((item) => (
                      <tr key={item.base} className={fromBase === item.base || toBase === item.base ? 'bg-primary/10' : ''}>
                        <td className="font-mono font-bold">{item.base}</td>
                        <td className="text-xs">{item.digits}</td>
                        <td>{item.bitsPerDigit.toFixed(2)}</td>
                        <td>
                          <div className="flex items-center gap-1">
                            <div className="w-8 bg-base-300 rounded-full h-2">
                              <div 
                                className="bg-primary h-2 rounded-full" 
                                style={{ width: `${(item.compactness / 5.17) * 100}%` }}
                              ></div>
                            </div>
                            <span className="text-xs">{item.compactness.toFixed(1)}</span>
                          </div>
                        </td>
                        <td>
                          <div className="flex items-center gap-1">
                            <div className="w-8 bg-base-300 rounded-full h-2">
                              <div 
                                className="bg-secondary h-2 rounded-full" 
                                style={{ width: `${(item.readability / 5) * 100}%` }}
                              ></div>
                            </div>
                            <span className="text-xs">{item.readability}/5</span>
                          </div>
                        </td>
                        <td className="text-xs">{item.base === 2 ? 'Computer data' : 
                           item.base === 8 ? 'Unix permissions' : 
                           item.base === 10 ? 'Everyday numbers' : 
                           item.base === 16 ? 'Programming' : 
                           item.base === 32 ? 'Encoding' : 'URL encoding'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Conversion Examples */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Conversion Examples (Decimal 13)</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {chartData.map((item) => (
                  <div key={item.base} className="bg-base-200 p-3 rounded-lg text-center">
                    <div className="text-lg font-mono font-bold text-primary">{item.name}</div>
                    <div className="text-2xl font-mono">{item.example}</div>
                    <div className="text-xs text-base-content/70 mt-1">{item.commonUse}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Reference */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Quick Reference</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <h4 className="font-medium mb-2">Common Conversions:</h4>
                  <ul className="space-y-1 text-xs">
                    <li>• Binary to Hex: Group by 4 bits</li>
                    <li>• Binary to Octal: Group by 3 bits</li>
                    <li>• Hex to Binary: Each hex digit = 4 bits</li>
                    <li>• Octal to Binary: Each octal digit = 3 bits</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Programming Prefixes:</h4>
                  <ul className="space-y-1 text-xs">
                    <li>• Binary: 0b (e.g., 0b1101)</li>
                    <li>• Octal: 0o (e.g., 0o15)</li>
                    <li>• Hex: 0x (e.g., 0xD)</li>
                    <li>• Decimal: No prefix (e.g., 13)</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Digit Length Comparison Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Digit Length Comparison</h3>
              <p className="text-xs text-base-content/70 mb-4">Number of digits needed to represent different value ranges</p>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={[
                    { range: '0-255', binary: 8, octal: 3, decimal: 3, hex: 2, base32: 2, base36: 2 },
                    { range: '0-999', binary: 10, octal: 4, decimal: 3, hex: 3, base32: 2, base36: 2 },
                    { range: '0-9999', binary: 14, octal: 5, decimal: 4, hex: 4, base32: 3, base36: 3 },
                    { range: '0-99999', binary: 17, octal: 6, decimal: 5, hex: 5, base32: 4, base36: 3 }
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="range" />
                    <YAxis />
                    <Tooltip 
                      formatter={(value: number) => [value, 'Digits']}
                      labelFormatter={(label) => `Range: ${label}`}
                    />
                    <Bar dataKey="binary" fill="#ef4444" name="Binary" />
                    <Bar dataKey="octal" fill="#f97316" name="Octal" />
                    <Bar dataKey="decimal" fill="#eab308" name="Decimal" />
                    <Bar dataKey="hex" fill="#22c55e" name="Hex" />
                    <Bar dataKey="base32" fill="#3b82f6" name="Base 32" />
                    <Bar dataKey="base36" fill="#8b5cf6" name="Base 36" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Conversion Efficiency Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Information Density</h3>
              <p className="text-xs text-base-content/70 mb-4">Bits of information per digit for each base</p>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={baseComparison}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="base" />
                    <YAxis />
                    <Tooltip 
                      formatter={(value: number) => [value.toFixed(2), 'Bits per digit']}
                      labelFormatter={(label) => `Base ${label}`}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="bitsPerDigit" 
                      stroke="#3b82f6" 
                      strokeWidth={3}
                      dot={{ fill: '#3b82f6', strokeWidth: 2, r: 5 }}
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