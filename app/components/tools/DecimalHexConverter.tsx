"use client";

import { useState, useEffect } from "react";
import ToolFAQ from "./ToolFAQ";
import { getToolById } from "../tools-categories";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  BarElement,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  BarElement
);

interface ConversionStep {
  decimal: number;
  remainder: number;
  hexDigit: string;
}

interface HexResult {
  hex: string;
  steps: ConversionStep[];
  digitCount: number;
}

export default function DecimalToHexConverter() {
  const [decimalInput, setDecimalInput] = useState<string>("");
  const [result, setResult] = useState<HexResult>({
    hex: "",
    steps: [],
    digitCount: 0,
  });
  const [copied, setCopied] = useState<null | "hex">(null);
  const [showSteps, setShowSteps] = useState<boolean>(true);
  const [activeChart, setActiveChart] = useState<'steps' | 'value'>('steps');

  const convertToHex = (decimal: number): HexResult => {
    if (isNaN(decimal)) {
      return { hex: "", steps: [], digitCount: 0 };
    }

    let num = Math.abs(Math.floor(decimal));
    const steps: ConversionStep[] = [];
    let hexStr = "";

    if (num === 0) {
      hexStr = "0";
      steps.push({
        decimal: 0,
        remainder: 0,
        hexDigit: "0",
      });
    } else {
      while (num > 0) {
        const remainder = num % 16;
        const hexDigit = remainder.toString(16).toUpperCase();
        steps.push({
          decimal: num,
          remainder: remainder,
          hexDigit: hexDigit,
        });
        hexStr = hexDigit + hexStr;
        num = Math.floor(num / 16);
      }
    }

    return {
      hex: hexStr || "0",
      steps,
      digitCount: hexStr.length,
    };
  };

  useEffect(() => {
    const num = parseInt(decimalInput, 10);
    if (!isNaN(num)) {
      setResult(convertToHex(num));
    } else if (decimalInput === "") {
      setResult({
        hex: "",
        steps: [],
        digitCount: 0,
      });
    }
  }, [decimalInput]);

  const copyHex = () => {
    if (result.hex) {
      navigator.clipboard.writeText(result.hex);
      setCopied("hex");
      setTimeout(() => setCopied(null), 1000);
    }
  };

  const stepsChartData = {
    labels: result.steps.map((_, index) => `Step ${result.steps.length - index}`).reverse(),
    datasets: [
      {
        label: "Decimal Value",
        data: result.steps.map(step => step.decimal).reverse(),
        backgroundColor: "rgba(54, 162, 235, 0.8)",
        borderColor: "rgba(54, 162, 235, 1)",
        borderWidth: 1,
      },
      {
        label: "Remainder",
        data: result.steps.map(step => step.remainder).reverse(),
        backgroundColor: "rgba(255, 99, 132, 0.8)",
        borderColor: "rgba(255, 99, 132, 1)",
        borderWidth: 1,
      }
    ]
  };

  const valueChartData = {
    labels: ["Decimal", "Hexadecimal"],
    datasets: [
      {
        label: "Numeric Value",
        data: [
          parseInt(decimalInput) || 0,
          parseInt(result.hex || "0", 16)
        ],
        backgroundColor: [
          "rgba(75, 192, 192, 0.8)",
          "rgba(153, 102, 255, 0.8)"
        ],
        borderColor: [
          "rgba(75, 192, 192, 1)",
          "rgba(153, 102, 255, 1)"
        ],
        borderWidth: 1,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: "bottom" as const },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            let label = context.dataset.label || '';
            if (label) {
              label += ': ';
            }
            if (context.dataset.label === "Numeric Value") {
              label += context.raw.toLocaleString();
            } else {
              label += context.raw;
            }
            return label;
          }
        }
      },
    },
    scales: {
      y: {
        beginAtZero: true
      }
    }
  };

  const tool = getToolById("decimal-to-hex-converter");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Decimal to Hex Converter
              </h2>
              <button
                onClick={copyHex}
                disabled={!result.hex}
                className={`btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200 ${!result.hex ? 'btn-disabled' : ''}`}
              >
                {copied === "hex" ? "Copied!" : "Copy Hex"}
              </button>
            </div>
            <p className="text-sm text-base-content/70">
              Convert decimal numbers to hexadecimal (base-16) representation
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
                {decimalInput && !isNaN(parseInt(decimalInput)) ? (
                  <>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Decimal Input:</span>
                      <span className="font-bold text-lg text-primary">{parseInt(decimalInput).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Hexadecimal:</span>
                      <span className="font-semibold text-success">0x{result.hex || "0"}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Number of Digits:</span>
                      <span className="font-semibold">{result.digitCount}</span>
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
                                <th>Divide by 16</th>
                                <th>Remainder</th>
                                <th>Hex Digit</th>
                              </tr>
                            </thead>
                            <tbody>
                              {result.steps.map((step, index) => (
                                <tr key={index}>
                                  <td>{result.steps.length - index}</td>
                                  <td>{step.decimal}</td>
                                  <td>{Math.floor(step.decimal / 16)}</td>
                                  <td>{step.remainder}</td>
                                  <td className="font-bold">{step.hexDigit}</td>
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
                      ? "Enter a decimal number to see the hexadecimal conversion" 
                      : "Please enter a valid decimal number"}
                  </div>
                )}
              </div>
            </div>
          </div>
          
          {/* Chart Section */}
          {decimalInput && !isNaN(parseInt(decimalInput)) && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="card-title text-base">Visualization</h3>
                  <div className="flex gap-1">
                    <button
                      onClick={() => setActiveChart('steps')}
                      className={`btn btn-xs ${activeChart === 'steps' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Steps
                    </button>
                    <button
                      onClick={() => setActiveChart('value')}
                      className={`btn btn-xs ${activeChart === 'value' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Values
                    </button>
                  </div>
                </div>
                <div className="h-64">
                  {activeChart === 'steps' && result.steps.length > 0 ? (
                    <Bar 
                      data={stepsChartData} 
                      options={{
                        ...chartOptions,
                        plugins: {
                          ...chartOptions.plugins,
                          tooltip: {
                            callbacks: {
                              label: function(context: any) {
                                let label = context.dataset.label || '';
                                if (label) {
                                  label += ': ';
                                }
                                if (context.datasetIndex === 1) {
                                  label += `0x${(context.raw as number).toString(16).toUpperCase()}`;
                                } else {
                                  label += (context.raw as number).toLocaleString();
                                }
                                return label;
                              }
                            }
                          }
                        }
                      }} 
                    />
                  ) : (
                    <Bar 
                      data={valueChartData} 
                      options={chartOptions} 
                    />
                  )}
                </div>
                <p className="text-xs text-base-content/70 mt-2">
                  {activeChart === 'steps' 
                    ? "This chart shows the decimal value decreasing through each division step, with the remainder becoming the hexadecimal digits."
                    : "This chart compares the decimal input value with its hexadecimal equivalent."}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About Decimal to Hexadecimal Conversion</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              The hexadecimal (base-16) numeral system uses sixteen distinct symbols (0-9 and A-F) to represent numbers. 
              It's widely used in computing and programming because it's more compact than binary and can represent 
              every byte (8 bits) as two consecutive hexadecimal digits.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Conversion Method:</h4>
                <ol className="space-y-1 text-xs list-decimal pl-5">
                  <li>Divide the decimal number by 16</li>
                  <li>Record the remainder (0-15)</li>
                  <li>Convert remainder to hex digit (0-9, A-F)</li>
                  <li>Divide the quotient by 16 again</li>
                  <li>Repeat until the quotient is 0</li>
                  <li>The hex number is the remainders read from bottom to top</li>
                </ol>
              </div>
              <div>
                <h4 className="font-medium mb-2">Example Conversion:</h4>
                <div className="text-xs space-y-1">
                  <p className="font-semibold">Convert decimal 255 to hex:</p>
                  <p>255 ÷ 16 = 15 remainder 15 (F)</p>
                  <p>15 ÷ 16 = 0 remainder 15 (F)</p>
                  <p className="font-bold">Hexadecimal: FF</p>
                  <p className="mt-2">Hex digits: 0-9 = 0-9, 10 = A, 11 = B, ..., 15 = F</p>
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