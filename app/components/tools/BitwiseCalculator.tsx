"use client";

import { useState, useEffect } from 'react';
import { getToolById } from '../tools-categories';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

interface BitwiseOperation {
  id: string;
  name: string;
  symbol: string;
  description: string;
  result: number;
  binaryResult: string;
  hexResult: string;
  octalResult: string;
}

interface BitwiseInput {
  id: string;
  name: string;
  value: number;
  binary: string;
  hex: string;
  octal: string;
}

export default function BitwiseCalculator() {
  const [inputs, setInputs] = useState<BitwiseInput[]>([
    {
      id: '1',
      name: 'Number A',
      value: 42,
      binary: '101010',
      hex: '2A',
      octal: '52'
    },
    {
      id: '2',
      name: 'Number B',
      value: 23,
      binary: '10111',
      hex: '17',
      octal: '27'
    }
  ]);

  const [operations, setOperations] = useState<BitwiseOperation[]>([]);
  const [copied, setCopied] = useState<null | 'summary' | 'operations'>(null);
  const [activeChart, setActiveChart] = useState<'comparison' | 'distribution' | 'operations'>('comparison');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);
  const [selectedBase, setSelectedBase] = useState<'decimal' | 'binary' | 'hex' | 'octal'>('decimal');

  // Convert decimal to different bases
  const decimalToBinary = (num: number): string => {
    return Math.abs(num).toString(2);
  };

  const decimalToHex = (num: number): string => {
    return Math.abs(num).toString(16).toUpperCase();
  };

  const decimalToOctal = (num: number): string => {
    return Math.abs(num).toString(8);
  };

  // Convert different bases to decimal
  const binaryToDecimal = (binary: string): number => {
    return parseInt(binary, 2);
  };

  const hexToDecimal = (hex: string): number => {
    return parseInt(hex, 16);
  };

  const octalToDecimal = (octal: string): number => {
    return parseInt(octal, 8);
  };

  // Update input value and recalculate all bases
  const updateInput = (id: string, value: string, base: 'decimal' | 'binary' | 'hex' | 'octal') => {
    let decimalValue: number;
    
    try {
      switch (base) {
        case 'decimal':
          decimalValue = parseInt(value) || 0;
          break;
        case 'binary':
          decimalValue = binaryToDecimal(value);
          break;
        case 'hex':
          decimalValue = hexToDecimal(value);
          break;
        case 'octal':
          decimalValue = octalToDecimal(value);
          break;
        default:
          decimalValue = 0;
      }
    } catch {
      decimalValue = 0;
    }

    setInputs(inputs.map(input => 
      input.id === id ? {
        ...input,
        value: decimalValue,
        binary: decimalToBinary(decimalValue),
        hex: decimalToHex(decimalValue),
        octal: decimalToOctal(decimalValue)
      } : input
    ));
  };

  // Perform bitwise operations
  const performBitwiseOperations = () => {
    if (inputs.length < 2) return;

    const numA = inputs[0].value;
    const numB = inputs[1].value;

    const operationsList: BitwiseOperation[] = [
      {
        id: 'and',
        name: 'AND',
        symbol: '&',
        description: 'Bitwise AND - returns 1 if both bits are 1',
        result: numA & numB,
        binaryResult: decimalToBinary(numA & numB),
        hexResult: decimalToHex(numA & numB),
        octalResult: decimalToOctal(numA & numB)
      },
      {
        id: 'or',
        name: 'OR',
        symbol: '|',
        description: 'Bitwise OR - returns 1 if either bit is 1',
        result: numA | numB,
        binaryResult: decimalToBinary(numA | numB),
        hexResult: decimalToHex(numA | numB),
        octalResult: decimalToOctal(numA | numB)
      },
      {
        id: 'xor',
        name: 'XOR',
        symbol: '^',
        description: 'Bitwise XOR - returns 1 if bits are different',
        result: numA ^ numB,
        binaryResult: decimalToBinary(numA ^ numB),
        hexResult: decimalToHex(numA ^ numB),
        octalResult: decimalToOctal(numA ^ numB)
      },
      {
        id: 'not_a',
        name: 'NOT A',
        symbol: '~',
        description: 'Bitwise NOT - inverts all bits',
        result: ~numA,
        binaryResult: decimalToBinary(~numA),
        hexResult: decimalToHex(~numA),
        octalResult: decimalToOctal(~numA)
      },
      {
        id: 'not_b',
        name: 'NOT B',
        symbol: '~',
        description: 'Bitwise NOT - inverts all bits',
        result: ~numB,
        binaryResult: decimalToBinary(~numB),
        hexResult: decimalToHex(~numB),
        octalResult: decimalToOctal(~numB)
      },
      {
        id: 'left_shift_a',
        name: 'Left Shift A',
        symbol: '<<',
        description: 'Shift A left by B positions',
        result: numA << numB,
        binaryResult: decimalToBinary(numA << numB),
        hexResult: decimalToHex(numA << numB),
        octalResult: decimalToOctal(numA << numB)
      },
      {
        id: 'right_shift_a',
        name: 'Right Shift A',
        symbol: '>>',
        description: 'Shift A right by B positions',
        result: numA >> numB,
        binaryResult: decimalToBinary(numA >> numB),
        hexResult: decimalToHex(numA >> numB),
        octalResult: decimalToOctal(numA >> numB)
      },
      {
        id: 'unsigned_right_shift_a',
        name: 'Unsigned Right Shift A',
        symbol: '>>>',
        description: 'Unsigned right shift A by B positions',
        result: numA >>> numB,
        binaryResult: decimalToBinary(numA >>> numB),
        hexResult: decimalToHex(numA >>> numB),
        octalResult: decimalToOctal(numA >>> numB)
      }
    ];

    setOperations(operationsList);
    setIsCalculated(true);
  };

  // Auto-calculate when inputs change
  useEffect(() => {
    if (inputs.length >= 2) {
      performBitwiseOperations();
    }
  }, [inputs]);

  // Add new input
  const addInput = () => {
    const newInput: BitwiseInput = {
      id: Date.now().toString(),
      name: `Number ${String.fromCharCode(65 + inputs.length)}`,
      value: 0,
      binary: '0',
      hex: '0',
      octal: '0'
    };
    setInputs([...inputs, newInput]);
  };

  // Remove input
  const removeInput = (id: string) => {
    if (inputs.length > 2) {
      setInputs(inputs.filter(input => input.id !== id));
    }
  };

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'operations') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Clear all
  const clearAll = () => {
    setInputs([
      {
        id: '1',
        name: 'Number A',
        value: 0,
        binary: '0',
        hex: '0',
        octal: '0'
      },
      {
        id: '2',
        name: 'Number B',
        value: 0,
        binary: '0',
        hex: '0',
        octal: '0'
      }
    ]);
    setOperations([]);
    setIsCalculated(false);
  };

  // Generate summary text
  const generateSummary = () => {
    return `Bitwise Calculator Summary

INPUT VALUES:
${inputs.map(input => `${input.name}: ${input.value} (Binary: ${input.binary}, Hex: ${input.hex}, Octal: ${input.octal})`).join('\n')}

BITWISE OPERATIONS:
${operations.map(op => `${op.name} (${op.symbol}): ${op.result} (Binary: ${op.binaryResult}, Hex: ${op.hexResult}, Octal: ${op.octalResult})`).join('\n')}`;
  };

  // Chart data
  const comparisonChartData = inputs.map(input => ({
    name: input.name,
    decimal: input.value,
    binary: parseInt(input.binary, 2),
    hex: parseInt(input.hex, 16),
    octal: parseInt(input.octal, 8)
  }));

  const distributionChartData = operations.map(op => ({
    name: op.name,
    result: op.result,
    binary: op.binaryResult.length,
    hex: op.hexResult.length,
    octal: op.octalResult.length
  }));

  const operationsChartData = operations.map(op => ({
    name: op.name,
    result: Math.abs(op.result),
    type: op.result >= 0 ? 'Positive' : 'Negative'
  }));

  const tool = getToolById('bitwise-calculator-network-tool');

  const getBaseColor = (base: string) => {
    switch (base) {
      case 'decimal': return '#3b82f6';
      case 'binary': return '#ef4444';
      case 'hex': return '#10b981';
      case 'octal': return '#f59e0b';
      default: return '#6b7280';
    }
  };

  return (
    <div className="space-y-3 mx-auto">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            {/* Number Inputs */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Input Numbers</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              
              <div className="space-y-3">
                {inputs.map((input, index) => (
                  <div key={input.id} className="card bg-base-200/50 shadow-xs">
                    <div className="card-body p-4">
                      <div className="flex justify-between items-center mb-3">
                        <h3 className="font-medium text-base-content">{input.name}</h3>
                        {inputs.length > 2 && (
                          <button
                            onClick={() => removeInput(input.id)}
                            className="btn btn-ghost btn-xs text-error"
                          >
                            ✕
                          </button>
                        )}
                      </div>
                      
                      <div className="space-y-3">
                        <input
                          type="text"
                          value={input.name}
                          onChange={(e) => setInputs(inputs.map(inp => 
                            inp.id === input.id ? { ...inp, name: e.target.value } : inp
                          ))}
                          className="input input-bordered w-full"
                          placeholder="Number name"
                        />
                        
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="label">
                              <span className="label-text text-xs">Decimal</span>
                            </label>
                            <input
                              type="number"
                              value={input.value}
                              onChange={(e) => updateInput(input.id, e.target.value, 'decimal')}
                              className="input input-bordered w-full input-sm"
                              placeholder="0"
                            />
                          </div>
                          <div>
                            <label className="label">
                              <span className="label-text text-xs">Binary</span>
                            </label>
                            <input
                              type="text"
                              value={input.binary}
                              onChange={(e) => updateInput(input.id, e.target.value, 'binary')}
                              className="input input-bordered w-full input-sm"
                              placeholder="0"
                            />
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="label">
                              <span className="label-text text-xs">Hexadecimal</span>
                            </label>
                            <input
                              type="text"
                              value={input.hex}
                              onChange={(e) => updateInput(input.id, e.target.value, 'hex')}
                              className="input input-bordered w-full input-sm"
                              placeholder="0"
                            />
                          </div>
                          <div>
                            <label className="label">
                              <span className="label-text text-xs">Octal</span>
                            </label>
                            <input
                              type="text"
                              value={input.octal}
                              onChange={(e) => updateInput(input.id, e.target.value, 'octal')}
                              className="input input-bordered w-full input-sm"
                              placeholder="0"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                
                <button
                  onClick={addInput}
                  className="btn btn-outline btn-sm w-full"
                >
                  + Add Number
                </button>
              </div>
            </div>

            {/* Base Selector */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Display Base</span>
              </label>
              <select
                value={selectedBase}
                onChange={(e) => setSelectedBase(e.target.value as any)}
                className="select select-bordered w-full"
              >
                <option value="decimal">Decimal</option>
                <option value="binary">Binary</option>
                <option value="hex">Hexadecimal</option>
                <option value="octal">Octal</option>
              </select>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(generateSummary(), 'summary')}
                disabled={!isCalculated}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>Copy Summary</span>
              </button>
              <button
                onClick={clearAll}
                className="btn btn-outline btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                <span className="hidden sm:inline">Clear</span>
              </button>
            </div>

            {/* Advanced Options */}
            <div className="form-control">
              <button
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="btn btn-ghost btn-sm justify-start"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
                Advanced Options
              </button>
            </div>
          </div>
        </div>

        {/* Results Section - Right Side */}
        <div className="space-y-3">
          {/* Calculate Button */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <button
                onClick={performBitwiseOperations}
                className="btn btn-primary w-full btn-lg"
                disabled={inputs.length < 2}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Bitwise Operations
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter at least 2 numbers to perform bitwise operations
                </p>
              )}
            </div>
          </div>

          {/* Operations Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Bitwise Operations</h3>
                <div className="space-y-3">
                  {operations.slice(0, 4).map((op) => (
                    <div key={op.id} className="flex justify-between items-center p-2 bg-base-200/50 rounded">
                      <div>
                        <span className="font-medium">{op.name}</span>
                        <span className="text-sm text-base-content/60 ml-2">({op.symbol})</span>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold">
                          {selectedBase === 'decimal' && op.result}
                          {selectedBase === 'binary' && op.binaryResult}
                          {selectedBase === 'hex' && op.hexResult}
                          {selectedBase === 'octal' && op.octalResult}
                        </div>
                        <div className="text-xs text-base-content/60">
                          {op.description}
                        </div>
                      </div>
                    </div>
                  ))}
                  {operations.length > 4 && (
                    <div className="text-center text-sm text-base-content/60">
                      ... and {operations.length - 4} more operations
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Charts - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Visual Analysis</h3>
                
                {/* Chart Tabs */}
                <div className="tabs tabs-boxed mb-4">
                  <button
                    onClick={() => setActiveChart('comparison')}
                    className={`tab ${activeChart === 'comparison' ? 'tab-active' : ''}`}
                  >
                    Comparison
                  </button>
                  <button
                    onClick={() => setActiveChart('distribution')}
                    className={`tab ${activeChart === 'distribution' ? 'tab-active' : ''}`}
                  >
                    Distribution
                  </button>
                  <button
                    onClick={() => setActiveChart('operations')}
                    className={`tab ${activeChart === 'operations' ? 'tab-active' : ''}`}
                  >
                    Operations
                  </button>
                </div>

                {/* Charts */}
                <div className="h-80">
                  {activeChart === 'comparison' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={comparisonChartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip formatter={(value: number) => [value.toString(), 'Value']} />
                        <Legend />
                        <Bar dataKey="decimal" fill="#3b82f6" name="Decimal" />
                        <Bar dataKey="binary" fill="#ef4444" name="Binary" />
                        <Bar dataKey="hex" fill="#10b981" name="Hex" />
                        <Bar dataKey="octal" fill="#f59e0b" name="Octal" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'distribution' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={distributionChartData}
                          cx="50%"
                          cy="50%"
                          outerRadius={80}
                          dataKey="result"
                          label={({ name, result }) => `${name}: ${result}`}
                        >
                          {distributionChartData.map((entry, index) => {
                            const colors = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#06b6d4', '#84cc16', '#f97316'];
                            return (
                              <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                            );
                          })}
                        </Pie>
                        <Tooltip formatter={(value: number) => [value.toString(), 'Result']} />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'operations' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={operationsChartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip formatter={(value: number) => [value.toString(), 'Result']} />
                        <Legend />
                        <Bar dataKey="result" fill="#8884d8" name="Result" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Detailed Operations Table */}
      {isCalculated && operations.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Detailed Operations</h3>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Operation</th>
                    <th>Symbol</th>
                    <th>Decimal</th>
                    <th>Binary</th>
                    <th>Hexadecimal</th>
                    <th>Octal</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  {operations.map((op) => (
                    <tr key={op.id}>
                      <td className="font-medium">{op.name}</td>
                      <td className="font-mono">{op.symbol}</td>
                      <td className="font-mono">{op.result}</td>
                      <td className="font-mono">{op.binaryResult}</td>
                      <td className="font-mono">{op.hexResult}</td>
                      <td className="font-mono">{op.octalResult}</td>
                      <td className="text-sm text-base-content/70">{op.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Advanced Analysis - Only show when calculated and advanced is enabled */}
      {isCalculated && showAdvanced && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Advanced Analysis</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Bitwise Operation Types */}
              <div>
                <h4 className="font-medium mb-3">Bitwise Operation Types</h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center p-2 bg-success/10 rounded">
                    <span className="text-sm">AND (&)</span>
                    <span className="text-sm font-medium text-success">Logical AND</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-info/10 rounded">
                    <span className="text-sm">OR (|)</span>
                    <span className="text-sm font-medium text-info">Logical OR</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-warning/10 rounded">
                    <span className="text-sm">XOR (^)</span>
                    <span className="text-sm font-medium text-warning">Exclusive OR</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-error/10 rounded">
                    <span className="text-sm">NOT (~)</span>
                    <span className="text-sm font-medium text-error">Bitwise NOT</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-base-200 rounded">
                    <span className="text-sm">Shift (&lt;&lt;, &gt;&gt;, &gt;&gt;&gt;)</span>
                    <span className="text-sm font-medium">Bit Shifting</span>
                  </div>
                </div>
              </div>

              {/* Number System Analysis */}
              <div>
                <h4 className="font-medium mb-3">Number System Analysis</h4>
                <div className="space-y-3">
                  {inputs.map((input) => (
                    <div key={input.id} className="p-2 bg-base-200 rounded">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">{input.name}:</span>
                        <span className="text-sm">{input.value}</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 mt-1 text-xs">
                        <div>Bin: {input.binary}</div>
                        <div>Hex: {input.hex}</div>
                        <div>Oct: {input.octal}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* About Bitwise Operations Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">
            About Bitwise Operations
          </h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Bitwise operations manipulate individual bits in binary numbers. They are fundamental in computer science, 
              cryptography, network programming, and low-level system programming. These operations are performed at the 
              bit level, making them very efficient for certain computational tasks.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Common Uses:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Network address calculations</li>
                  <li>• Flag and permission systems</li>
                  <li>• Data compression algorithms</li>
                  <li>• Cryptography and hashing</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Key Concepts:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Binary number representation</li>
                  <li>• Bit manipulation techniques</li>
                  <li>• Number system conversions</li>
                  <li>• Performance optimization</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 