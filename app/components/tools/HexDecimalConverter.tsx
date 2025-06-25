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
} from 'recharts';

interface ConversionResult {
  hex: string;
  decimal: number;
  calculationSteps: string[];
  digits: { position: number; digit: string; decimalValue: number }[];
}

export default function HexDecimalConverter() {
  const [inputValue, setInputValue] = useState<string>("");
  const [inputType, setInputType] = useState<"hex" | "decimal">("hex");
  const [result, setResult] = useState<ConversionResult>({
    hex: "",
    decimal: 0,
    calculationSteps: [],
    digits: [],
  });
  const [copied, setCopied] = useState<null | "hex" | "decimal">(null);
  const [error, setError] = useState<string>("");

  const validateHex = (hex: string): boolean => {
    return /^[0-9A-Fa-f]+$/.test(hex);
  };

  const validateDecimal = (decimal: string): boolean => {
    return /^\d+$/.test(decimal);
  };

  const convertHexToDecimal = (hex: string) => {
    const digits = hex.toUpperCase().split('').reverse().map((digit, index) => ({
      position: index,
      digit: digit,
      decimalValue: parseInt(digit, 16) * Math.pow(16, index)
    }));

    const decimal = digits.reduce((sum, digit) => sum + digit.decimalValue, 0);
    
    const calculationSteps = digits.map(digit => 
      `${digit.digit} × 16^${digit.position} = ${digit.decimalValue}`
    ).reverse();

    return {
      hex: hex.toUpperCase(),
      decimal,
      calculationSteps,
      digits: digits.reverse()
    };
  };

  const convertDecimalToHex = (decimal: number) => {
    if (decimal === 0) return {
      hex: "0",
      decimal: 0,
      calculationSteps: ["0 ÷ 16 = 0 with remainder 0"],
      digits: [{ position: 0, digit: "0", decimalValue: 0 }]
    };

    let num = decimal;
    const steps = [];
    const digits = [];
    let hex = "";

    while (num > 0) {
      const remainder = num % 16;
      const hexDigit = remainder.toString(16).toUpperCase();
      steps.push(`${num} ÷ 16 = ${Math.floor(num / 16)} with remainder ${hexDigit}`);
      hex = hexDigit + hex;
      digits.unshift({
        position: Math.floor(num / 16) > 0 ? Math.floor(Math.log(num) / Math.log(16)) : 0,
        digit: hexDigit,
        decimalValue: remainder
      });
      num = Math.floor(num / 16);
    }

    // Recalculate decimal values for each digit with proper position
    const updatedDigits = hex.split('').map((digit, index) => ({
      position: hex.length - 1 - index,
      digit: digit,
      decimalValue: parseInt(digit, 16) * Math.pow(16, hex.length - 1 - index)
    }));

    return {
      hex,
      decimal,
      calculationSteps: steps,
      digits: updatedDigits
    };
  };

  const handleConvert = () => {
    setError("");
    
    if (inputType === "hex") {
      if (!validateHex(inputValue)) {
        setError("Invalid hex input. Only 0-9 and A-F are allowed.");
        return;
      }
      setResult(convertHexToDecimal(inputValue));
    } else {
      if (!validateDecimal(inputValue)) {
        setError("Invalid decimal input. Only numbers are allowed.");
        return;
      }
      const decimal = parseInt(inputValue, 10);
      if (decimal > 1000000) {
        setError("For visualization purposes, please enter a number less than 1,000,000.");
        return;
      }
      setResult(convertDecimalToHex(decimal));
    }
  };

  useEffect(() => {
    if (inputValue) {
      handleConvert();
    } else {
      setResult({
        hex: "",
        decimal: 0,
        calculationSteps: [],
        digits: [],
      });
    }
  }, [inputValue, inputType]);

  const copyToClipboard = (type: "hex" | "decimal") => {
    const text = type === "hex" ? result.hex : result.decimal.toString();
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  const chartData = result.digits.map(digit => ({
    name: `16^${digit.position}`,
    digit: digit.digit,
    decimalValue: digit.decimalValue
  }));

  const tool = getToolById("hex-decimal-converter");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Hex ↔ Decimal Converter
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Convert between hexadecimal and decimal number systems
            </p>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Conversion Type</span>
              </label>
              <select
                value={inputType}
                onChange={(e) => setInputType(e.target.value as "hex" | "decimal")}
                className="select select-bordered w-full"
              >
                <option value="hex">Hexadecimal to Decimal</option>
                <option value="decimal">Decimal to Hexadecimal</option>
              </select>
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">
                  {inputType === "hex" ? "Hexadecimal Input" : "Decimal Input"}
                </span>
              </label>
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="input input-bordered w-full"
                placeholder={inputType === "hex" ? "e.g. 1A3" : "e.g. 419"}
              />
              {error && <p className="text-error text-sm mt-1">{error}</p>}
            </div>
            
            <div className="divider"></div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">
                  {inputType === "hex" ? "Decimal Result" : "Hexadecimal Result"}
                </span>
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={inputType === "hex" ? result.decimal : result.hex}
                  className="input input-bordered w-full"
                />
                <button
                  onClick={() => copyToClipboard(inputType === "hex" ? "decimal" : "hex")}
                  className="btn btn-primary btn-sm gap-1 shadow-sm hover:shadow-md transition-all duration-200"
                >
                  {copied === (inputType === "hex" ? "decimal" : "hex") ? "Copied!" : "Copy"}
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Conversion Details</h3>
              <div className="space-y-4">
                {result.calculationSteps.length > 0 && (
                  <>
                    <div>
                      <h4 className="font-medium mb-2">Calculation Steps:</h4>
                      <ul className="space-y-1 text-sm">
                        {result.calculationSteps.map((step, index) => (
                          <li key={index} className="text-base-content/80">• {step}</li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-medium mb-2">Digit Position Values:</h4>
                      <div className="overflow-x-auto">
                        <table className="table table-zebra table-xs">
                          <thead>
                            <tr>
                              <th>Digit Position (16^n)</th>
                              <th>Hex Digit</th>
                              <th>Decimal Value</th>
                            </tr>
                          </thead>
                          <tbody>
                            {result.digits.map((digit, index) => (
                              <tr key={index}>
                                <td>16<sup>{digit.position}</sup></td>
                                <td>{digit.digit}</td>
                                <td>{digit.decimalValue}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
          
          {/* Chart Section */}
          {result.digits.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Digit Value Visualization</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={chartData}
                      layout="vertical"
                      margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" />
                      <YAxis dataKey="name" type="category" width={80} />
                      <Tooltip 
                        formatter={(value, name) => 
                          name === 'digit' 
                            ? [`Hex Digit: ${value}`, ''] 
                            : [`Decimal: ${value}`, '']
                        }
                      />
                      <Legend />
                      <Bar dataKey="digit" name="Hex Digit" fill="#8884d8" />
                      <Bar dataKey="decimalValue" name="Decimal Value" fill="#82ca9d" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About Hexadecimal and Decimal Systems</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              The hexadecimal (base-16) and decimal (base-10) are numeral systems used in computing and mathematics. 
              Hexadecimal is commonly used in programming and digital systems because it's more compact than binary and 
              can represent large numbers with fewer digits.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Hexadecimal System (Base-16):</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Uses 16 digits: 0-9 and A-F (where A=10, B=11, ..., F=15)</li>
                  <li>• Each digit represents a power of 16</li>
                  <li>• Widely used in computing and programming</li>
                  <li>• Example: 1A3<sub>16</sub> = 1×16² + 10×16¹ + 3×16⁰ = 419<sub>10</sub></li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Decimal System (Base-10):</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Uses 10 digits: 0 through 9</li>
                  <li>• Each digit represents a power of 10</li>
                  <li>• Most common number system for human use</li>
                  <li>• Example: 419<sub>10</sub> = 1×256 + 10×16 + 3×1 = 1A3<sub>16</sub></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* FAQ Section */}
      <ToolFAQ faqs={tool?.faqs || []} />
    </div>
  );
}