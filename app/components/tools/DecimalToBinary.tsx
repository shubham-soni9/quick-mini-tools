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

interface ConversionStep {
  decimal: number;
  remainder: number;
  binaryDigit: number;
}

interface BinaryResult {
  binary: string;
  steps: ConversionStep[];
  bitCount: number;
}

export default function DecimalToBinaryConverter() {
  const [decimalInput, setDecimalInput] = useState<string>("");
  const [result, setResult] = useState<BinaryResult>({
    binary: "",
    steps: [],
    bitCount: 0,
  });
  const [copied, setCopied] = useState<null | "binary">(null);
  const [showSteps, setShowSteps] = useState<boolean>(true);

  const convertToBinary = (decimal: number): BinaryResult => {
    if (isNaN(decimal)) {
      return { binary: "", steps: [], bitCount: 0 };
    }

    let num = Math.abs(Math.floor(decimal));
    const steps: ConversionStep[] = [];
    let binaryStr = "";

    if (num === 0) {
      binaryStr = "0";
      steps.push({
        decimal: 0,
        remainder: 0,
        binaryDigit: 0,
      });
    } else {
      while (num > 0) {
        const remainder = num % 2;
        steps.push({
          decimal: num,
          remainder: remainder,
          binaryDigit: remainder,
        });
        binaryStr = remainder + binaryStr;
        num = Math.floor(num / 2);
      }
    }

    return {
      binary: binaryStr || "0",
      steps,
      bitCount: binaryStr.length,
    };
  };

  useEffect(() => {
    const num = parseInt(decimalInput, 10);
    if (!isNaN(num)) {
      setResult(convertToBinary(num));
    } else if (decimalInput === "") {
      setResult({
        binary: "",
        steps: [],
        bitCount: 0,
      });
    }
  }, [decimalInput]);

  const copyBinary = () => {
    if (result.binary) {
      navigator.clipboard.writeText(result.binary);
      setCopied("binary");
      setTimeout(() => setCopied(null), 1000);
    }
  };

  const chartData = result.steps.map((step, index) => ({
    name: `Step ${result.steps.length - index}`,
    decimal: step.decimal,
    remainder: step.remainder,
  })).reverse();

  const tool = getToolById("decimal-to-binary-converter");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Decimal to Binary Converter
              </h2>
              <button
                onClick={copyBinary}
                disabled={!result.binary}
                className={`btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200 ${!result.binary ? 'btn-disabled' : ''}`}
              >
                {copied === "binary" ? "Copied!" : "Copy Binary"}
              </button>
            </div>
            <p className="text-sm text-base-content/70">
              Convert decimal numbers to binary representation
            </p>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Decimal Number</span>
              </label>
              <input
                type="number"
                value={decimalInput}
                onChange={(e) => setDecimalInput(e.target.value)}
                className="input input-bordered w-full"
                placeholder="Enter a decimal number"
                min="0"
              />
            </div>

            <div className="form-control">
              <label className="label cursor-pointer justify-start gap-2">
                <input
                  type="checkbox"
                  checked={showSteps}
                  onChange={() => setShowSteps(!showSteps)}
                  className="checkbox checkbox-primary"
                />
                <span className="label-text">Show conversion steps</span>
              </label>
            </div>
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Conversion Results</h3>
              <div className="space-y-3">
                {decimalInput && !isNaN(parseInt(decimalInput, 10)) ? (
                  <>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Decimal Input:</span>
                      <span className="font-bold text-lg text-primary">{decimalInput}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Binary Representation:</span>
                      <span className="font-semibold text-success">{result.binary || "0"}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Number of Bits:</span>
                      <span className="font-semibold">{result.bitCount}</span>
                    </div>
                    <div className="divider"></div>
                    
                    {showSteps && result.steps.length > 0 && (
                      <div className="space-y-2">
                        <h4 className="font-medium">Conversion Steps:</h4>
                        <div className="overflow-x-auto">
                          <table className="table table-zebra table-sm">
                            <thead>
                              <tr>
                                <th>Step</th>
                                <th>Decimal</th>
                                <th>Divide by 2</th>
                                <th>Remainder</th>
                                <th>Binary Digit</th>
                              </tr>
                            </thead>
                            <tbody>
                              {result.steps.map((step, index) => (
                                <tr key={index}>
                                  <td>{result.steps.length - index}</td>
                                  <td>{step.decimal}</td>
                                  <td>{Math.floor(step.decimal / 2)}</td>
                                  <td>{step.remainder}</td>
                                  <td className="font-bold">{step.binaryDigit}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="text-center py-4 text-base-content/70">
                    {decimalInput === "" 
                      ? "Enter a decimal number to see the binary conversion" 
                      : "Please enter a valid decimal number"}
                  </div>
                )}
              </div>
            </div>
          </div>
          
          {/* Chart Section */}
          {decimalInput && !isNaN(parseInt(decimalInput, 10)) && result.steps.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Conversion Visualization</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={chartData}
                      margin={{
                        top: 5,
                        right: 30,
                        left: 20,
                        bottom: 5,
                      }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip 
                        formatter={(value) => [value, value === 1 ? "Remainder" : "Decimal"]}
                        labelFormatter={(label) => `Step ${label.split(' ')[1]}`}
                      />
                      <Legend />
                      <Bar dataKey="decimal" name="Decimal" fill="#3b82f6" />
                      <Bar dataKey="remainder" name="Remainder" fill="#ef4444" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <p className="text-xs text-base-content/70 mt-2">
                  This chart shows how the decimal number decreases through each division step, 
                  with the remainder (0 or 1) becoming the binary digits from least to most significant bit.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About Decimal to Binary Conversion</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              The binary numeral system uses base-2 (0 and 1) to represent numbers, 
              which is fundamental in digital electronics and computing. Each digit in 
              a binary number is called a bit (binary digit).
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Conversion Method:</h4>
                <ol className="space-y-1 text-xs list-decimal pl-5">
                  <li>Divide the decimal number by 2</li>
                  <li>Record the remainder (0 or 1)</li>
                  <li>Divide the quotient by 2 again</li>
                  <li>Repeat until the quotient is 0</li>
                  <li>The binary number is the remainders read from bottom to top</li>
                </ol>
              </div>
              <div>
                <h4 className="font-medium mb-2">Example Conversion:</h4>
                <div className="text-xs space-y-1">
                  <p className="font-semibold">Convert decimal 13 to binary:</p>
                  <p>13 ÷ 2 = 6 remainder 1</p>
                  <p>6 ÷ 2 = 3 remainder 0</p>
                  <p>3 ÷ 2 = 1 remainder 1</p>
                  <p>1 ÷ 2 = 0 remainder 1</p>
                  <p className="font-bold">Binary: 1101 (read remainders upwards)</p>
                </div>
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