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
  binary: string;
  decimal: number;
  calculationSteps: string[];
  bits: { position: number; value: number; decimalValue: number }[];
}

export default function BinaryDecimalConverter() {
  const [inputValue, setInputValue] = useState<string>("");
  const [inputType, setInputType] = useState<"binary" | "decimal">("binary");
  const [result, setResult] = useState<ConversionResult>({
    binary: "",
    decimal: 0,
    calculationSteps: [],
    bits: [],
  });
  const [copied, setCopied] = useState<null | "binary" | "decimal">(null);
  const [error, setError] = useState<string>("");

  const validateBinary = (binary: string): boolean => {
    return /^[01]+$/.test(binary);
  };

  const validateDecimal = (decimal: string): boolean => {
    return /^\d+$/.test(decimal);
  };

  const convertBinaryToDecimal = (binary: string) => {
    const bits = binary.split('').reverse().map((bit, index) => ({
      position: index,
      value: parseInt(bit),
      decimalValue: parseInt(bit) * Math.pow(2, index)
    }));

    const decimal = bits.reduce((sum, bit) => sum + bit.decimalValue, 0);
    
    const calculationSteps = bits.map(bit => 
      `${bit.value} × 2^${bit.position} = ${bit.decimalValue}`
    ).reverse();

    return {
      binary,
      decimal,
      calculationSteps,
      bits: bits.reverse()
    };
  };

  const convertDecimalToBinary = (decimal: number) => {
    if (decimal === 0) return {
      binary: "0",
      decimal: 0,
      calculationSteps: ["0 ÷ 2 = 0 with remainder 0"],
      bits: [{ position: 0, value: 0, decimalValue: 0 }]
    };

    let num = decimal;
    const steps = [];
    const bits = [];
    let binary = "";

    while (num > 0) {
      const remainder = num % 2;
      steps.push(`${num} ÷ 2 = ${Math.floor(num / 2)} with remainder ${remainder}`);
      binary = remainder + binary;
      num = Math.floor(num / 2);
    }

    // Create bits array similar to binary conversion
    const bitPositions = binary.split('').reverse().map((bit, index) => ({
      position: index,
      value: parseInt(bit),
      decimalValue: parseInt(bit) * Math.pow(2, index)
    })).reverse();

    return {
      binary,
      decimal,
      calculationSteps: steps,
      bits: bitPositions
    };
  };

  const handleConvert = () => {
    setError("");
    
    if (inputType === "binary") {
      if (!validateBinary(inputValue)) {
        setError("Invalid binary input. Only 0 and 1 are allowed.");
        return;
      }
      setResult(convertBinaryToDecimal(inputValue));
    } else {
      if (!validateDecimal(inputValue)) {
        setError("Invalid decimal input. Only numbers are allowed.");
        return;
      }
      const decimal = parseInt(inputValue, 10);
      if (decimal > 1024) {
        setError("For visualization purposes, please enter a number less than 1024.");
        return;
      }
      setResult(convertDecimalToBinary(decimal));
    }
  };

  useEffect(() => {
    if (inputValue) {
      handleConvert();
    } else {
      setResult({
        binary: "",
        decimal: 0,
        calculationSteps: [],
        bits: [],
      });
    }
  }, [inputValue, inputType]);

  const copyToClipboard = (type: "binary" | "decimal") => {
    const text = type === "binary" ? result.binary : result.decimal.toString();
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  const chartData = result.bits.map(bit => ({
    name: `2^${bit.position}`,
    value: bit.value,
    decimalValue: bit.decimalValue
  }));

  const tool = getToolById("binary-decimal-converter");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Binary ↔ Decimal Converter
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Convert between binary and decimal number systems
            </p>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Conversion Type</span>
              </label>
              <select
                value={inputType}
                onChange={(e) => setInputType(e.target.value as "binary" | "decimal")}
                className="select select-bordered w-full"
              >
                <option value="binary">Binary to Decimal</option>
                <option value="decimal">Decimal to Binary</option>
              </select>
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">
                  {inputType === "binary" ? "Binary Input" : "Decimal Input"}
                </span>
              </label>
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="input input-bordered w-full"
                placeholder={inputType === "binary" ? "e.g. 1010" : "e.g. 42"}
              />
              {error && <p className="text-error text-sm mt-1">{error}</p>}
            </div>
            
            <div className="divider"></div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">
                  {inputType === "binary" ? "Decimal Result" : "Binary Result"}
                </span>
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={inputType === "binary" ? result.decimal : result.binary}
                  className="input input-bordered w-full"
                />
                <button
                  onClick={() => copyToClipboard(inputType === "binary" ? "decimal" : "binary")}
                  className="btn btn-primary btn-sm gap-1 shadow-sm hover:shadow-md transition-all duration-200"
                >
                  {copied === (inputType === "binary" ? "decimal" : "binary") ? "Copied!" : "Copy"}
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
                      <h4 className="font-medium mb-2">Bit Position Values:</h4>
                      <div className="overflow-x-auto">
                        <table className="table table-zebra table-xs">
                          <thead>
                            <tr>
                              <th>Bit Position (2^n)</th>
                              <th>Bit Value</th>
                              <th>Decimal Value</th>
                            </tr>
                          </thead>
                          <tbody>
                            {result.bits.map((bit, index) => (
                              <tr key={index}>
                                <td>2<sup>{bit.position}</sup></td>
                                <td>{bit.value}</td>
                                <td>{bit.decimalValue}</td>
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
          {result.bits.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Bit Value Visualization</h3>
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
                          name === 'value' 
                            ? [`Bit: ${value}`, ''] 
                            : [`Decimal: ${value}`, '']
                        }
                      />
                      <Legend />
                      <Bar dataKey="value" name="Bit Value" fill="#8884d8" />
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
          <h3 className="card-title text-base">About Binary and Decimal Systems</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              The binary (base-2) and decimal (base-10) are numeral systems used to represent numbers. 
              Computers use binary to store and process data, while humans typically use decimal in everyday life.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Binary System (Base-2):</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Uses only two digits: 0 and 1</li>
                  <li>• Each digit represents a power of 2</li>
                  <li>• Fundamental to computer operations</li>
                  <li>• Example: 1010<sub>2</sub> = 1×2³ + 0×2² + 1×2¹ + 0×2⁰ = 10<sub>10</sub></li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Decimal System (Base-10):</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Uses ten digits: 0 through 9</li>
                  <li>• Each digit represents a power of 10</li>
                  <li>• Most common number system for human use</li>
                  <li>• Example: 42<sub>10</sub> = 4×10¹ + 2×10⁰ = 101010<sub>2</sub></li>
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