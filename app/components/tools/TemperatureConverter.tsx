"use client";

import { useState, useEffect } from "react";
import { getToolById } from "../tools-categories";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

interface TemperatureResult {
  celsius: number;
  fahrenheit: number;
  kelvin: number;
  isValid: boolean;
  error?: string;
  description: string;
}

export default function TemperatureConverter() {
  const [inputValue, setInputValue] = useState<string>("");
  const [inputUnit, setInputUnit] = useState<"celsius" | "fahrenheit" | "kelvin">("celsius");
  const [result, setResult] = useState<TemperatureResult>({
    celsius: 0,
    fahrenheit: 32,
    kelvin: 273.15,
    isValid: false,
    description: ""
  });
  const [copied, setCopied] = useState<null | "celsius" | "fahrenheit" | "kelvin">(null);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [conversionHistory, setConversionHistory] = useState<TemperatureResult[]>([]);

  const convertTemperature = (value: number, fromUnit: string): TemperatureResult => {
    let celsius: number, fahrenheit: number, kelvin: number;
    let description = "";

    switch (fromUnit) {
      case "celsius":
        celsius = value;
        fahrenheit = (value * 9/5) + 32;
        kelvin = value + 273.15;
        description = `${value}°C = ${fahrenheit.toFixed(2)}°F = ${kelvin.toFixed(2)}K`;
        break;
      case "fahrenheit":
        celsius = (value - 32) * 5/9;
        fahrenheit = value;
        kelvin = celsius + 273.15;
        description = `${value}°F = ${celsius.toFixed(2)}°C = ${kelvin.toFixed(2)}K`;
        break;
      case "kelvin":
        celsius = value - 273.15;
        fahrenheit = celsius * 9/5 + 32;
        kelvin = value;
        description = `${value}K = ${celsius.toFixed(2)}°C = ${fahrenheit.toFixed(2)}°F`;
        break;
      default:
        return {
          celsius: 0,
          fahrenheit: 32,
          kelvin: 273.15,
          isValid: false,
          error: "Invalid unit",
          description: ""
        };
    }

    // Validate Kelvin (can't be negative)
    if (kelvin < 0) {
      return {
        celsius,
        fahrenheit,
        kelvin,
        isValid: false,
        error: "Temperature cannot be below absolute zero (0K)",
        description
      };
    }

    return {
      celsius: Math.round(celsius * 100) / 100,
      fahrenheit: Math.round(fahrenheit * 100) / 100,
      kelvin: Math.round(kelvin * 100) / 100,
      isValid: true,
      description
    };
  };

  const handleConvert = () => {
    if (!inputValue.trim()) {
      setResult({
        celsius: 0,
        fahrenheit: 32,
        kelvin: 273.15,
        isValid: false,
        description: ""
      });
      return;
    }

    const value = parseFloat(inputValue);
    if (isNaN(value)) {
      setResult({
        celsius: 0,
        fahrenheit: 32,
        kelvin: 273.15,
        isValid: false,
        error: "Please enter a valid number",
        description: ""
      });
      return;
    }

    const conversionResult = convertTemperature(value, inputUnit);
    setResult(conversionResult);
    
    if (conversionResult.isValid) {
      setConversionHistory(prev => [conversionResult, ...prev.slice(0, 9)]);
    }
  };

  useEffect(() => {
    if (inputValue) {
      handleConvert();
    } else {
      setResult({
        celsius: 0,
        fahrenheit: 32,
        kelvin: 273.15,
        isValid: false,
        description: ""
      });
    }
  }, [inputValue, inputUnit]);

  const copyToClipboard = (unit: "celsius" | "fahrenheit" | "kelvin") => {
    const value = result[unit];
    const symbol = unit === "celsius" ? "°C" : unit === "fahrenheit" ? "°F" : "K";
    navigator.clipboard.writeText(`${value}${symbol}`);
    setCopied(unit);
    setTimeout(() => setCopied(null), 1000);
  };

  const getTemperatureDescription = (celsius: number): string => {
    if (celsius < -273.15) return "Below absolute zero (impossible)";
    if (celsius < -100) return "Extremely cold";
    if (celsius < -50) return "Very cold";
    if (celsius < 0) return "Cold";
    if (celsius < 10) return "Cool";
    if (celsius < 20) return "Mild";
    if (celsius < 25) return "Room temperature";
    if (celsius < 30) return "Warm";
    if (celsius < 40) return "Hot";
    if (celsius < 60) return "Very hot";
    if (celsius < 100) return "Extremely hot";
    return "Above water boiling point";
  };

  const getTemperatureColor = (celsius: number): string => {
    if (celsius < -50) return "#4A90E2"; // Blue
    if (celsius < 0) return "#87CEEB"; // Light blue
    if (celsius < 20) return "#90EE90"; // Light green
    if (celsius < 30) return "#FFD700"; // Gold
    if (celsius < 50) return "#FFA500"; // Orange
    if (celsius < 80) return "#FF6347"; // Tomato
    return "#DC143C"; // Crimson
  };

  // Chart data
  const temperatureComparisonData = [
    { scale: "Celsius", value: result.celsius, color: getTemperatureColor(result.celsius) },
    { scale: "Fahrenheit", value: result.fahrenheit, color: getTemperatureColor(result.celsius) },
    { scale: "Kelvin", value: result.kelvin, color: getTemperatureColor(result.celsius) }
  ];

  const referenceTemperatures = [
    { name: "Absolute Zero", celsius: -273.15, fahrenheit: -459.67, kelvin: 0 },
    { name: "Dry Ice", celsius: -78.5, fahrenheit: -109.3, kelvin: 194.65 },
    { name: "Water Freezes", celsius: 0, fahrenheit: 32, kelvin: 273.15 },
    { name: "Room Temp", celsius: 22, fahrenheit: 71.6, kelvin: 295.15 },
    { name: "Body Temp", celsius: 37, fahrenheit: 98.6, kelvin: 310.15 },
    { name: "Water Boils", celsius: 100, fahrenheit: 212, kelvin: 373.15 }
  ];

  const tool = getToolById("temperature-converter-celsius-fahrenheit-kelvin");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Temperature Converter
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Convert between Celsius, Fahrenheit, and Kelvin temperature scales
            </p>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Input Temperature</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  className="input input-bordered flex-1"
                  placeholder="Enter temperature"
                  step="0.01"
                />
                <select
                  value={inputUnit}
                  onChange={(e) => setInputUnit(e.target.value as "celsius" | "fahrenheit" | "kelvin")}
                  className="select select-bordered"
                >
                  <option value="celsius">°C</option>
                  <option value="fahrenheit">°F</option>
                  <option value="kelvin">K</option>
                </select>
              </div>
              {result.error && <p className="text-error text-sm mt-1">{result.error}</p>}
            </div>
            
            <div className="divider"></div>
            
            {/* Results */}
            {result.isValid && (
              <div className="space-y-3">
                <div className="text-center p-4 rounded-lg" style={{ backgroundColor: getTemperatureColor(result.celsius) + '20' }}>
                  <div className="text-2xl font-bold" style={{ color: getTemperatureColor(result.celsius) }}>
                    {result.description}
                  </div>
                  <div className="text-sm text-base-content/70 mt-1">
                    {getTemperatureDescription(result.celsius)}
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-2">
                  <div className="text-center p-2 bg-base-200 rounded">
                    <div className="text-lg font-bold">{result.celsius}°C</div>
                    <button
                      onClick={() => copyToClipboard("celsius")}
                      className="btn btn-xs btn-ghost mt-1"
                    >
                      {copied === "celsius" ? "Copied!" : "Copy"}
                    </button>
                  </div>
                  <div className="text-center p-2 bg-base-200 rounded">
                    <div className="text-lg font-bold">{result.fahrenheit}°F</div>
                    <button
                      onClick={() => copyToClipboard("fahrenheit")}
                      className="btn btn-xs btn-ghost mt-1"
                    >
                      {copied === "fahrenheit" ? "Copied!" : "Copy"}
                    </button>
                  </div>
                  <div className="text-center p-2 bg-base-200 rounded">
                    <div className="text-lg font-bold">{result.kelvin}K</div>
                    <button
                      onClick={() => copyToClipboard("kelvin")}
                      className="btn btn-xs btn-ghost mt-1"
                    >
                      {copied === "kelvin" ? "Copied!" : "Copy"}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Quick Examples */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Quick Examples</span>
              </label>
              <div className="flex flex-wrap gap-2">
                <button onClick={() => { setInputValue("0"); setInputUnit("celsius"); }} className="btn btn-outline btn-xs">0°C</button>
                <button onClick={() => { setInputValue("32"); setInputUnit("fahrenheit"); }} className="btn btn-outline btn-xs">32°F</button>
                <button onClick={() => { setInputValue("100"); setInputUnit("celsius"); }} className="btn btn-outline btn-xs">100°C</button>
                <button onClick={() => { setInputValue("212"); setInputUnit("fahrenheit"); }} className="btn btn-outline btn-xs">212°F</button>
                <button onClick={() => { setInputValue("273.15"); setInputUnit("kelvin"); }} className="btn btn-outline btn-xs">273.15K</button>
                <button onClick={() => { setInputValue("37"); setInputUnit("celsius"); }} className="btn btn-outline btn-xs">37°C</button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          {/* Temperature Comparison Chart */}
          {result.isValid && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Temperature Comparison</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={temperatureComparisonData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="scale" />
                      <YAxis />
                      <Tooltip formatter={(value, name) => [value, name]} />
                      <Bar dataKey="value" fill="#8884d8">
                        {temperatureComparisonData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {/* Reference Temperatures */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Reference Temperatures</h3>
              <div className="overflow-x-auto">
                <table className="table table-zebra w-full">
                  <thead>
                    <tr>
                      <th>Reference</th>
                      <th>Celsius</th>
                      <th>Fahrenheit</th>
                      <th>Kelvin</th>
                    </tr>
                  </thead>
                  <tbody>
                    {referenceTemperatures.map((ref, index) => (
                      <tr key={index}>
                        <td className="font-medium">{ref.name}</td>
                        <td className="font-mono">{ref.celsius}°C</td>
                        <td className="font-mono">{ref.fahrenheit}°F</td>
                        <td className="font-mono">{ref.kelvin}K</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Conversion History */}
      {conversionHistory.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Recent Conversions</h3>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Input</th>
                    <th>Celsius</th>
                    <th>Fahrenheit</th>
                    <th>Kelvin</th>
                  </tr>
                </thead>
                <tbody>
                  {conversionHistory.map((item, index) => (
                    <tr key={index}>
                      <td className="font-mono">{item.description.split(" = ")[0]}</td>
                      <td className="font-mono">{item.celsius}°C</td>
                      <td className="font-mono">{item.fahrenheit}°F</td>
                      <td className="font-mono">{item.kelvin}K</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
      
      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">Temperature Scales</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Temperature is a measure of the average kinetic energy of particles in a substance. Different temperature scales are used for different purposes and in different regions of the world.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <h4 className="font-medium mb-2">Celsius (°C)</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Based on water's freezing (0°C) and boiling (100°C) points</li>
                  <li>• Used in most countries worldwide</li>
                  <li>• SI unit for temperature</li>
                  <li>• Formula: °F = (°C × 9/5) + 32</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Fahrenheit (°F)</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Water freezes at 32°F, boils at 212°F</li>
                  <li>• Primarily used in the United States</li>
                  <li>• Developed by Daniel Gabriel Fahrenheit</li>
                  <li>• Formula: °C = (°F - 32) × 5/9</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Kelvin (K)</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Absolute temperature scale starting at 0K</li>
                  <li>• Used in scientific research and physics</li>
                  <li>• No negative values possible</li>
                  <li>• Formula: K = °C + 273.15</li>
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