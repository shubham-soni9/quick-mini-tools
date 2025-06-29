"use client";

import { useState, useEffect } from "react";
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
} from 'recharts';

interface ConversionResult {
  roman: string;
  arabic: number;
  isValid: boolean;
  error?: string;
  breakdown: { symbol: string; value: number; description: string }[];
}

const ROMAN_VALUES: { [key: string]: number } = {
  'I': 1, 'V': 5, 'X': 10, 'L': 50, 'C': 100, 'D': 500, 'M': 1000
};

const SUBTRACTIVE_PAIRS = ['IV', 'IX', 'XL', 'XC', 'CD', 'CM'];

export default function RomanNumeralConverter() {
  const [inputValue, setInputValue] = useState<string>("");
  const [inputType, setInputType] = useState<"roman" | "arabic">("roman");
  const [result, setResult] = useState<ConversionResult>({
    roman: "",
    arabic: 0,
    isValid: false,
    breakdown: []
  });
  const [copied, setCopied] = useState<null | "roman" | "arabic">(null);
  const [showHistory, setShowHistory] = useState(false);
  const [conversionHistory, setConversionHistory] = useState<ConversionResult[]>([]);

  const validateRomanNumeral = (roman: string): { isValid: boolean; error?: string } => {
    const upperRoman = roman.toUpperCase();
    
    // Check for invalid characters
    if (!/^[IVXLCDM]+$/.test(upperRoman)) {
      return { isValid: false, error: "Invalid characters. Only I, V, X, L, C, D, M are allowed." };
    }

    // Check for more than 3 consecutive same letters
    if (/(.)\1{3,}/.test(upperRoman)) {
      return { isValid: false, error: "No letter can be repeated more than 3 times consecutively." };
    }

    // Check for invalid subtractive combinations
    const invalidSubtractives = ['IL', 'IC', 'ID', 'IM', 'VX', 'VL', 'VC', 'VD', 'VM', 'XD', 'XM', 'LC', 'LD', 'LM'];
    for (const invalid of invalidSubtractives) {
      if (upperRoman.includes(invalid)) {
        return { isValid: false, error: `Invalid subtractive combination: ${invalid}` };
      }
    }

    // Check for invalid order (smaller values before larger ones that aren't valid subtractive pairs)
    for (let i = 0; i < upperRoman.length - 1; i++) {
      const current = ROMAN_VALUES[upperRoman[i]];
      const next = ROMAN_VALUES[upperRoman[i + 1]];
      const pair = upperRoman[i] + upperRoman[i + 1];
      
      if (current < next && !SUBTRACTIVE_PAIRS.includes(pair)) {
        return { isValid: false, error: `Invalid order: ${pair} is not a valid subtractive combination.` };
      }
    }

    return { isValid: true };
  };

  const romanToArabic = (roman: string): ConversionResult => {
    const upperRoman = roman.toUpperCase();
    const validation = validateRomanNumeral(upperRoman);
    
    if (!validation.isValid) {
      return {
        roman: upperRoman,
        arabic: 0,
        isValid: false,
        error: validation.error,
        breakdown: []
      };
    }

    let total = 0;
    const breakdown: { symbol: string; value: number; description: string }[] = [];
    
    for (let i = 0; i < upperRoman.length; i++) {
      const current = ROMAN_VALUES[upperRoman[i]];
      const next = i < upperRoman.length - 1 ? ROMAN_VALUES[upperRoman[i + 1]] : 0;
      
      if (current < next) {
        // Subtractive combination
        const pair = upperRoman[i] + upperRoman[i + 1];
        const value = next - current;
        total += value;
        breakdown.push({
          symbol: pair,
          value: value,
          description: `${next} - ${current} = ${value}`
        });
        i++; // Skip next character
      } else {
        // Additive
        total += current;
        breakdown.push({
          symbol: upperRoman[i],
          value: current,
          description: `Add ${current}`
        });
      }
    }

    return {
      roman: upperRoman,
      arabic: total,
      isValid: true,
      breakdown
    };
  };

  const arabicToRoman = (arabic: number): ConversionResult => {
    if (arabic < 1 || arabic > 3999) {
      return {
        roman: "",
        arabic: arabic,
        isValid: false,
        error: "Number must be between 1 and 3999 for standard Roman numerals.",
        breakdown: []
      };
    }

    const breakdown: { symbol: string; value: number; description: string }[] = [];
    let remaining = arabic;
    let roman = "";

    const conversions = [
      { value: 1000, symbol: 'M' },
      { value: 900, symbol: 'CM' },
      { value: 500, symbol: 'D' },
      { value: 400, symbol: 'CD' },
      { value: 100, symbol: 'C' },
      { value: 90, symbol: 'XC' },
      { value: 50, symbol: 'L' },
      { value: 40, symbol: 'XL' },
      { value: 10, symbol: 'X' },
      { value: 9, symbol: 'IX' },
      { value: 5, symbol: 'V' },
      { value: 4, symbol: 'IV' },
      { value: 1, symbol: 'I' }
    ];

    for (const conv of conversions) {
      while (remaining >= conv.value) {
        roman += conv.symbol;
        breakdown.push({
          symbol: conv.symbol,
          value: conv.value,
          description: `Subtract ${conv.value} (${conv.symbol})`
        });
        remaining -= conv.value;
      }
    }

    return {
      roman,
      arabic: arabic,
      isValid: true,
      breakdown
    };
  };

  const handleConvert = () => {
    if (!inputValue.trim()) {
      setResult({
        roman: "",
        arabic: 0,
        isValid: false,
        breakdown: []
      });
      return;
    }

    let conversionResult: ConversionResult;

    if (inputType === "roman") {
      conversionResult = romanToArabic(inputValue);
    } else {
      const arabic = parseInt(inputValue);
      if (isNaN(arabic)) {
        conversionResult = {
          roman: "",
          arabic: 0,
          isValid: false,
          error: "Please enter a valid number.",
          breakdown: []
        };
      } else {
        conversionResult = arabicToRoman(arabic);
      }
    }

    setResult(conversionResult);
    
    // Add to history if valid
    if (conversionResult.isValid) {
      setConversionHistory(prev => [conversionResult, ...prev.slice(0, 9)]);
    }
  };

  useEffect(() => {
    if (inputValue) {
      handleConvert();
    } else {
      setResult({
        roman: "",
        arabic: 0,
        isValid: false,
        breakdown: []
      });
    }
  }, [inputValue, inputType]);

  const copyToClipboard = (type: "roman" | "arabic") => {
    const text = type === "roman" ? result.roman : result.arabic.toString();
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  const chartData = result.breakdown.map(item => ({
    name: item.symbol,
    value: item.value,
    description: item.description
  }));

  const pieChartData = result.breakdown.map((item, index) => ({
    name: item.symbol,
    value: item.value,
    fill: `hsl(${index * 30}, 70%, 60%)`
  }));

  const tool = getToolById("roman-numeral-converter");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Roman Numeral Converter
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Convert between Roman numerals and Arabic numbers with validation
            </p>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Conversion Type</span>
              </label>
              <select
                value={inputType}
                onChange={(e) => setInputType(e.target.value as "roman" | "arabic")}
                className="select select-bordered w-full"
              >
                <option value="roman">Roman to Arabic</option>
                <option value="arabic">Arabic to Roman</option>
              </select>
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">
                  {inputType === "roman" ? "Roman Numeral Input" : "Arabic Number Input"}
                </span>
              </label>
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="input input-bordered w-full"
                placeholder={inputType === "roman" ? "e.g. MMXXIV" : "e.g. 2024"}
              />
              {result.error && <p className="text-error text-sm mt-1">{result.error}</p>}
            </div>
            
            <div className="divider"></div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">
                  {inputType === "roman" ? "Arabic Result" : "Roman Result"}
                </span>
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={inputType === "roman" ? result.arabic : result.roman}
                  className="input input-bordered w-full"
                />
                <button
                  onClick={() => copyToClipboard(inputType === "roman" ? "arabic" : "roman")}
                  className="btn btn-primary btn-sm gap-1 shadow-sm hover:shadow-md transition-all duration-200"
                >
                  {copied === (inputType === "roman" ? "arabic" : "roman") ? "Copied!" : "Copy"}
                </button>
              </div>
            </div>

            {/* Quick Examples */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Quick Examples</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {inputType === "roman" ? (
                  <>
                    <button onClick={() => setInputValue("MMXXIV")} className="btn btn-outline btn-xs">MMXXIV</button>
                    <button onClick={() => setInputValue("MCMXCIV")} className="btn btn-outline btn-xs">MCMXCIV</button>
                    <button onClick={() => setInputValue("DCCLXXVII")} className="btn btn-outline btn-xs">DCCLXXVII</button>
                    <button onClick={() => setInputValue("CDXLIV")} className="btn btn-outline btn-xs">CDXLIV</button>
                  </>
                ) : (
                  <>
                    <button onClick={() => setInputValue("2024")} className="btn btn-outline btn-xs">2024</button>
                    <button onClick={() => setInputValue("1994")} className="btn btn-outline btn-xs">1994</button>
                    <button onClick={() => setInputValue("777")} className="btn btn-outline btn-xs">777</button>
                    <button onClick={() => setInputValue("444")} className="btn btn-outline btn-xs">444</button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          {/* Conversion Details */}
          {result.isValid && result.breakdown.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Conversion Breakdown</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Step-by-step Process:</h4>
                    <ul className="space-y-1 text-sm">
                      {result.breakdown.map((step, index) => (
                        <li key={index} className="text-base-content/80">
                          {index + 1}. {step.description} → {step.symbol}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-2">Symbol Values:</h4>
                    <div className="overflow-x-auto">
                      <table className="table table-zebra table-xs">
                        <thead>
                          <tr>
                            <th>Symbol</th>
                            <th>Value</th>
                            <th>Description</th>
                          </tr>
                        </thead>
                        <tbody>
                          {result.breakdown.map((step, index) => (
                            <tr key={index}>
                              <td className="font-mono">{step.symbol}</td>
                              <td className="font-mono">{step.value}</td>
                              <td className="text-xs">{step.description}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {/* Charts Section */}
          {result.isValid && result.breakdown.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Visual Breakdown</h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {/* Bar Chart */}
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip formatter={(value) => [value, 'Value']} />
                        <Bar dataKey="value" fill="#8884d8" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  
                  {/* Pie Chart */}
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={pieChartData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, value }) => `${name}: ${value}`}
                        >
                          {pieChartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value) => [value, 'Value']} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Conversion History */}
      {conversionHistory.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <div className="flex justify-between items-center mb-4">
              <h3 className="card-title text-base">Recent Conversions</h3>
              <button
                onClick={() => setShowHistory(!showHistory)}
                className="btn btn-ghost btn-sm"
              >
                {showHistory ? "Hide" : "Show"} History
              </button>
            </div>
            {showHistory && (
              <div className="overflow-x-auto">
                <table className="table table-zebra w-full">
                  <thead>
                    <tr>
                      <th>Roman</th>
                      <th>Arabic</th>
                      <th>Type</th>
                    </tr>
                  </thead>
                  <tbody>
                    {conversionHistory.map((item, index) => (
                      <tr key={index}>
                        <td className="font-mono">{item.roman}</td>
                        <td className="font-mono">{item.arabic}</td>
                        <td className="text-xs">
                          {item.roman && item.arabic ? "Both" : item.roman ? "Roman" : "Arabic"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
      
      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">Roman Numeral System</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Roman numerals are a numeral system that originated in ancient Rome and remained the usual way of writing numbers throughout Europe well into the Late Middle Ages.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Basic Symbols:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• I = 1</li>
                  <li>• V = 5</li>
                  <li>• X = 10</li>
                  <li>• L = 50</li>
                  <li>• C = 100</li>
                  <li>• D = 500</li>
                  <li>• M = 1000</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Subtractive Combinations:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• IV = 4 (5-1)</li>
                  <li>• IX = 9 (10-1)</li>
                  <li>• XL = 40 (50-10)</li>
                  <li>• XC = 90 (100-10)</li>
                  <li>• CD = 400 (500-100)</li>
                  <li>• CM = 900 (1000-100)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* FAQ Section */}
    </div>
  );
} 