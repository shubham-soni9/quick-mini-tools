"use client";

import { useState, useEffect } from "react";
import ToolFAQ from "./ToolFAQ";
import { getToolById } from "../tools-categories";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from 'recharts';

interface ConversionResult {
  octal: string;
  decimal: number;
  binary: string;
  hexadecimal: string;
  calculationSteps: string[];
  digits: { position: number; digit: string; decimalValue: number }[];
}

interface NumberSystemData {
  name: string;
  value: number;
  color: string;
}

export default function OctalConverter() {
  const [inputValue, setInputValue] = useState<string>("");
  const [inputType, setInputType] = useState<"octal" | "decimal" | "binary" | "hex">("octal");
  const [result, setResult] = useState<ConversionResult>({
    octal: "",
    decimal: 0,
    binary: "",
    hexadecimal: "",
    calculationSteps: [],
    digits: [],
  });
  const [copied, setCopied] = useState<null | "octal" | "decimal" | "binary" | "hex">(null);
  const [error, setError] = useState<string>("");
  const [activeChart, setActiveChart] = useState<'pie' | 'bar' | 'line'>('pie');

  const validateOctal = (octal: string): boolean => {
    return /^[0-7]+$/.test(octal);
  };

  const validateDecimal = (decimal: string): boolean => {
    return /^\d+$/.test(decimal);
  };

  const validateBinary = (binary: string): boolean => {
    return /^[01]+$/.test(binary);
  };

  const validateHex = (hex: string): boolean => {
    return /^[0-9A-Fa-f]+$/.test(hex);
  };

  const convertOctalToAll = (octal: string) => {
    const decimal = parseInt(octal, 8);
    const binary = decimal.toString(2);
    const hexadecimal = decimal.toString(16).toUpperCase();
    
    const digits = octal.split('').reverse().map((digit, index) => ({
      position: index,
      digit: digit,
      decimalValue: parseInt(digit) * Math.pow(8, index)
    }));

    const calculationSteps = digits.map(digit => 
      `${digit.digit} × 8^${digit.position} = ${digit.decimalValue}`
    ).reverse();

    return {
      octal: octal,
      decimal,
      binary,
      hexadecimal,
      calculationSteps,
      digits: digits.reverse()
    };
  };

  const convertDecimalToAll = (decimal: number) => {
    const octal = decimal.toString(8);
    const binary = decimal.toString(2);
    const hexadecimal = decimal.toString(16).toUpperCase();
    
    const digits = octal.split('').reverse().map((digit, index) => ({
      position: index,
      digit: digit,
      decimalValue: parseInt(digit) * Math.pow(8, index)
    }));

    const calculationSteps = [`Decimal ${decimal} converted to octal: ${octal}`];

    return {
      octal,
      decimal,
      binary,
      hexadecimal,
      calculationSteps,
      digits: digits.reverse()
    };
  };

  const convertBinaryToAll = (binary: string) => {
    const decimal = parseInt(binary, 2);
    const octal = decimal.toString(8);
    const hexadecimal = decimal.toString(16).toUpperCase();
    
    const digits = octal.split('').reverse().map((digit, index) => ({
      position: index,
      digit: digit,
      decimalValue: parseInt(digit) * Math.pow(8, index)
    }));

    const calculationSteps = [`Binary ${binary} converted to decimal: ${decimal}`];

    return {
      octal,
      decimal,
      binary,
      hexadecimal,
      calculationSteps,
      digits: digits.reverse()
    };
  };

  const convertHexToAll = (hex: string) => {
    const decimal = parseInt(hex, 16);
    const octal = decimal.toString(8);
    const binary = decimal.toString(2);
    
    const digits = octal.split('').reverse().map((digit, index) => ({
      position: index,
      digit: digit,
      decimalValue: parseInt(digit) * Math.pow(8, index)
    }));

    const calculationSteps = [`Hexadecimal ${hex} converted to decimal: ${decimal}`];

    return {
      octal,
      decimal,
      binary,
      hexadecimal: hex.toUpperCase(),
      calculationSteps,
      digits: digits.reverse()
    };
  };

  const handleConvert = () => {
    setError("");
    
    if (!inputValue.trim()) {
      setResult({
        octal: "",
        decimal: 0,
        binary: "",
        hexadecimal: "",
        calculationSteps: [],
        digits: [],
      });
      return;
    }

    try {
      switch (inputType) {
        case "octal":
          if (!validateOctal(inputValue)) {
            setError("Invalid octal input. Only digits 0-7 are allowed.");
            return;
          }
          setResult(convertOctalToAll(inputValue));
          break;
        case "decimal":
          if (!validateDecimal(inputValue)) {
            setError("Invalid decimal input. Only numbers are allowed.");
            return;
          }
          const decimal = parseInt(inputValue, 10);
          if (decimal > 1000000) {
            setError("For visualization purposes, please enter a number less than 1,000,000.");
            return;
          }
          setResult(convertDecimalToAll(decimal));
          break;
        case "binary":
          if (!validateBinary(inputValue)) {
            setError("Invalid binary input. Only 0 and 1 are allowed.");
            return;
          }
          setResult(convertBinaryToAll(inputValue));
          break;
        case "hex":
          if (!validateHex(inputValue)) {
            setError("Invalid hex input. Only 0-9 and A-F are allowed.");
            return;
          }
          setResult(convertHexToAll(inputValue));
          break;
      }
    } catch (error) {
      setError("Conversion error. Please check your input.");
    }
  };

  useEffect(() => {
    handleConvert();
  }, [inputValue, inputType]);

  const copyToClipboard = (type: "octal" | "decimal" | "binary" | "hex") => {
    let text = "";
    switch (type) {
      case "octal":
        text = result.octal;
        break;
      case "decimal":
        text = result.decimal.toString();
        break;
      case "binary":
        text = result.binary;
        break;
      case "hex":
        text = result.hexadecimal;
        break;
    }
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  const pieChartData: NumberSystemData[] = [
    { name: 'Octal', value: result.decimal, color: '#8884d8' },
    { name: 'Binary', value: result.decimal, color: '#82ca9d' },
    { name: 'Hexadecimal', value: result.decimal, color: '#ffc658' },
  ];

  const barChartData = result.digits.map(digit => ({
    name: `8^${digit.position}`,
    digit: digit.digit,
    decimalValue: digit.decimalValue
  }));

  const lineChartData = [
    { name: 'Octal', value: result.decimal },
    { name: 'Binary', value: result.decimal },
    { name: 'Hexadecimal', value: result.decimal },
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  const tool = getToolById("octal-converter");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Octal Converter
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Convert between octal, decimal, binary, and hexadecimal number systems
            </p>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Input Type</span>
              </label>
              <select
                value={inputType}
                onChange={(e) => setInputType(e.target.value as "octal" | "decimal" | "binary" | "hex")}
                className="select select-bordered w-full"
              >
                <option value="octal">Octal</option>
                <option value="decimal">Decimal</option>
                <option value="binary">Binary</option>
                <option value="hex">Hexadecimal</option>
              </select>
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">
                  {inputType === "octal" ? "Octal Input" : 
                   inputType === "decimal" ? "Decimal Input" :
                   inputType === "binary" ? "Binary Input" : "Hexadecimal Input"}
                </span>
              </label>
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="input input-bordered w-full"
                placeholder={
                  inputType === "octal" ? "e.g. 123" :
                  inputType === "decimal" ? "e.g. 83" :
                  inputType === "binary" ? "e.g. 1010011" : "e.g. 53"
                }
              />
              {error && <p className="text-error text-sm mt-1">{error}</p>}
            </div>
            
            <div className="divider"></div>
            
            <div className="space-y-2">
              <h4 className="font-medium text-sm">Quick Examples:</h4>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <button
                  onClick={() => {
                    setInputType("octal");
                    setInputValue("123");
                  }}
                  className="btn btn-xs btn-outline"
                >
                  Octal: 123
                </button>
                <button
                  onClick={() => {
                    setInputType("decimal");
                    setInputValue("83");
                  }}
                  className="btn btn-xs btn-outline"
                >
                  Decimal: 83
                </button>
                <button
                  onClick={() => {
                    setInputType("binary");
                    setInputValue("1010011");
                  }}
                  className="btn btn-xs btn-outline"
                >
                  Binary: 1010011
                </button>
                <button
                  onClick={() => {
                    setInputType("hex");
                    setInputValue("53");
                  }}
                  className="btn btn-xs btn-outline"
                >
                  Hex: 53
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Conversion Results</h3>
              {result.decimal > 0 ? (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Octal:</span>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-primary">{result.octal}</span>
                        <button
                          onClick={() => copyToClipboard("octal")}
                          className="btn btn-xs btn-ghost"
                        >
                          {copied === "octal" ? "✓" : "📋"}
                        </button>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Decimal:</span>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-success">{result.decimal.toLocaleString()}</span>
                        <button
                          onClick={() => copyToClipboard("decimal")}
                          className="btn btn-xs btn-ghost"
                        >
                          {copied === "decimal" ? "✓" : "📋"}
                        </button>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Binary:</span>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-warning">{result.binary}</span>
                        <button
                          onClick={() => copyToClipboard("binary")}
                          className="btn btn-xs btn-ghost"
                        >
                          {copied === "binary" ? "✓" : "📋"}
                        </button>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Hexadecimal:</span>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-info">{result.hexadecimal}</span>
                        <button
                          onClick={() => copyToClipboard("hex")}
                          className="btn btn-xs btn-ghost"
                        >
                          {copied === "hex" ? "✓" : "📋"}
                        </button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="divider"></div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-base-200 p-3 rounded-lg">
                      <div className="text-sm text-base-content/70">Octal Digits</div>
                      <div className="font-semibold">{result.octal.length}</div>
                    </div>
                    <div className="bg-base-200 p-3 rounded-lg">
                      <div className="text-sm text-base-content/70">Binary Bits</div>
                      <div className="font-semibold">{result.binary.length}</div>
                    </div>
                    <div className="bg-base-200 p-3 rounded-lg">
                      <div className="text-sm text-base-content/70">Hex Digits</div>
                      <div className="font-semibold">{result.hexadecimal.length}</div>
                    </div>
                    <div className="bg-base-200 p-3 rounded-lg">
                      <div className="text-sm text-base-content/70">Decimal Digits</div>
                      <div className="font-semibold">{result.decimal.toString().length}</div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center text-base-content/50 py-8">
                  Enter a value to see conversion results
                </div>
              )}
            </div>
          </div>
          
          {/* Charts Section */}
          {result.decimal > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="card-title text-base">Visual Analysis</h3>
                  <div className="flex gap-1">
                    <button
                      onClick={() => setActiveChart('pie')}
                      className={`btn btn-xs ${activeChart === 'pie' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Pie
                    </button>
                    <button
                      onClick={() => setActiveChart('bar')}
                      className={`btn btn-xs ${activeChart === 'bar' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Bar
                    </button>
                    <button
                      onClick={() => setActiveChart('line')}
                      className={`btn btn-xs ${activeChart === 'line' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Line
                    </button>
                  </div>
                </div>
                <div className="h-64">
                  {activeChart === 'pie' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={pieChartData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {pieChartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                  {activeChart === 'bar' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={barChartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="decimalValue" fill="#8884d8" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  {activeChart === 'line' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={lineChartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="value" stroke="#8884d8" />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            </div>
          )}
          
          {/* Calculation Steps */}
          {result.calculationSteps.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Steps</h3>
                <div className="space-y-2">
                  {result.calculationSteps.map((step, index) => (
                    <div key={index} className="bg-base-200 p-2 rounded text-sm">
                      {step}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About Octal Number System</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              The octal (base-8) numeral system uses eight distinct symbols (0-7) to represent numbers. 
              It's commonly used in computing and programming, especially in Unix file permissions and 
              some programming languages. Octal is useful because it can represent three binary digits 
              with a single octal digit.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Octal System (Base-8):</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Uses 8 digits: 0 through 7</li>
                  <li>• Each digit represents a power of 8</li>
                  <li>• Common in Unix file permissions</li>
                  <li>• Example: 123<sub>8</sub> = 1×8² + 2×8¹ + 3×8⁰ = 83<sub>10</sub></li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Conversion Methods:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Octal to Decimal: Multiply each digit by 8^position</li>
                  <li>• Decimal to Octal: Divide by 8, record remainders</li>
                  <li>• Octal to Binary: Convert each digit to 3 binary bits</li>
                  <li>• Binary to Octal: Group binary digits in sets of 3</li>
                </ul>
              </div>
            </div>
            <div className="bg-base-200 p-3 rounded-lg">
              <h4 className="font-medium mb-2">Common Uses:</h4>
              <ul className="space-y-1 text-xs">
                <li>• Unix file permissions (e.g., 755, 644)</li>
                <li>• Some programming languages (C, C++)</li>
                <li>• Digital electronics and computer architecture</li>
                <li>• Compact representation of binary data</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      
      {/* FAQ Section */}
      <ToolFAQ faqs={tool?.faqs || []} />
    </div>
  );
} 