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

interface LengthUnit {
  name: string;
  symbol: string;
  category: string;
  toMeters: number;
}

interface ConversionResult {
  fromValue: number;
  toValue: number;
  fromUnit: string;
  toUnit: string;
  isValid: boolean;
  error?: string;
  allConversions: { unit: string; value: number; symbol: string }[];
}

const LENGTH_UNITS: LengthUnit[] = [
  // Metric units
  { name: 'Kilometer', symbol: 'km', category: 'metric', toMeters: 1000 },
  { name: 'Meter', symbol: 'm', category: 'metric', toMeters: 1 },
  { name: 'Centimeter', symbol: 'cm', category: 'metric', toMeters: 0.01 },
  { name: 'Millimeter', symbol: 'mm', category: 'metric', toMeters: 0.001 },
  { name: 'Micrometer', symbol: 'μm', category: 'metric', toMeters: 0.000001 },
  { name: 'Nanometer', symbol: 'nm', category: 'metric', toMeters: 0.000000001 },
  
  // Imperial units
  { name: 'Mile', symbol: 'mi', category: 'imperial', toMeters: 1609.344 },
  { name: 'Yard', symbol: 'yd', category: 'imperial', toMeters: 0.9144 },
  { name: 'Foot', symbol: 'ft', category: 'imperial', toMeters: 0.3048 },
  { name: 'Inch', symbol: 'in', category: 'imperial', toMeters: 0.0254 },
  { name: 'Thou', symbol: 'thou', category: 'imperial', toMeters: 0.0000254 },
  
  // Nautical units
  { name: 'Nautical Mile', symbol: 'nmi', category: 'nautical', toMeters: 1852 },
  
  // Astronomical units
  { name: 'Light Year', symbol: 'ly', category: 'astronomical', toMeters: 9460730472580800 },
  { name: 'Astronomical Unit', symbol: 'AU', category: 'astronomical', toMeters: 149597870700 },
  { name: 'Parsec', symbol: 'pc', category: 'astronomical', toMeters: 30856775814913673 }
];

export default function LengthDistanceConverter() {
  const [fromValue, setFromValue] = useState<string>("1");
  const [fromUnit, setFromUnit] = useState<string>("m");
  const [toUnit, setToUnit] = useState<string>("ft");
  const [result, setResult] = useState<ConversionResult>({
    fromValue: 1,
    toValue: 3.28084,
    fromUnit: "m",
    toUnit: "ft",
    isValid: true,
    allConversions: []
  });
  const [copied, setCopied] = useState<null | "from" | "to">(null);
  const [showAllConversions, setShowAllConversions] = useState(false);
  const [conversionHistory, setConversionHistory] = useState<ConversionResult[]>([]);

  const convertLength = (value: number, fromUnitSymbol: string, toUnitSymbol: string): ConversionResult => {
    if (value < 0) {
      return {
        fromValue: value,
        toValue: 0,
        fromUnit: fromUnitSymbol,
        toUnit: toUnitSymbol,
        isValid: false,
        error: "Length cannot be negative",
        allConversions: []
      };
    }

    const fromUnit = LENGTH_UNITS.find(u => u.symbol === fromUnitSymbol);
    const toUnit = LENGTH_UNITS.find(u => u.symbol === toUnitSymbol);

    if (!fromUnit || !toUnit) {
      return {
        fromValue: value,
        toValue: 0,
        fromUnit: fromUnitSymbol,
        toUnit: toUnitSymbol,
        isValid: false,
        error: "Invalid unit selected",
        allConversions: []
      };
    }

    // Convert to meters first, then to target unit
    const meters = value * fromUnit.toMeters;
    const convertedValue = meters / toUnit.toMeters;

    // Generate all conversions
    const allConversions = LENGTH_UNITS.map(unit => ({
      unit: unit.name,
      value: meters / unit.toMeters,
      symbol: unit.symbol
    }));

    return {
      fromValue: value,
      toValue: Math.round(convertedValue * 1000000) / 1000000,
      fromUnit: fromUnitSymbol,
      toUnit: toUnitSymbol,
      isValid: true,
      allConversions
    };
  };

  const handleConvert = () => {
    const value = parseFloat(fromValue);
    if (isNaN(value)) {
      setResult({
        fromValue: 0,
        toValue: 0,
        fromUnit,
        toUnit,
        isValid: false,
        error: "Please enter a valid number",
        allConversions: []
      });
      return;
    }

    const conversionResult = convertLength(value, fromUnit, toUnit);
    setResult(conversionResult);
    
    if (conversionResult.isValid) {
      setConversionHistory(prev => [conversionResult, ...prev.slice(0, 9)]);
    }
  };

  useEffect(() => {
    if (fromValue) {
      handleConvert();
    }
  }, [fromValue, fromUnit, toUnit]);

  const copyToClipboard = (type: "from" | "to") => {
    const value = type === "from" ? result.fromValue : result.toValue;
    const unit = type === "from" ? result.fromUnit : result.toUnit;
    const unitInfo = LENGTH_UNITS.find(u => u.symbol === unit);
    const text = `${value} ${unitInfo?.symbol || unit}`;
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  const swapUnits = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

  const getUnitInfo = (symbol: string) => {
    return LENGTH_UNITS.find(u => u.symbol === symbol);
  };

  const getUnitCategory = (symbol: string) => {
    const unit = LENGTH_UNITS.find(u => u.symbol === symbol);
    return unit?.category || 'unknown';
  };

  // Chart data
  const conversionComparison = result.allConversions.slice(0, 10).map(conv => ({
    unit: conv.symbol,
    value: conv.value,
    category: getUnitCategory(conv.symbol)
  }));

  const categoryBreakdown = result.allConversions.reduce((acc, conv) => {
    const category = getUnitCategory(conv.symbol);
    if (!acc[category]) acc[category] = 0;
    acc[category]++;
    return acc;
  }, {} as { [key: string]: number });

  const pieChartData = Object.entries(categoryBreakdown).map(([category, count]) => ({
    name: category.charAt(0).toUpperCase() + category.slice(1),
    value: count,
    fill: category === 'metric' ? '#8884d8' : category === 'imperial' ? '#82ca9d' : '#ffc658'
  }));

  const tool = getToolById("length-distance-converter-m-cm-inch-feet-km-miles");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Length/Distance Converter
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Convert between different units of length and distance
            </p>
            
            {/* From Unit */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">From</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={fromValue}
                  onChange={(e) => setFromValue(e.target.value)}
                  className="input input-bordered flex-1"
                  placeholder="Enter length"
                  min="0"
                  step="0.001"
                />
                <select
                  value={fromUnit}
                  onChange={(e) => setFromUnit(e.target.value)}
                  className="select select-bordered"
                >
                  {LENGTH_UNITS.map(unit => (
                    <option key={unit.symbol} value={unit.symbol}>
                      {unit.symbol} ({unit.name})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Swap Button */}
            <div className="flex justify-center">
              <button
                onClick={swapUnits}
                className="btn btn-circle btn-sm btn-ghost"
              >
                ⇅
              </button>
            </div>

            {/* To Unit */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">To</span>
              </label>
              <select
                value={toUnit}
                onChange={(e) => setToUnit(e.target.value)}
                className="select select-bordered w-full"
              >
                {LENGTH_UNITS.map(unit => (
                  <option key={unit.symbol} value={unit.symbol}>
                    {unit.symbol} ({unit.name})
                  </option>
                ))}
              </select>
            </div>
            
            <div className="divider"></div>
            
            {/* Results */}
            {result.isValid && (
              <div className="space-y-3">
                <div className="text-center p-4 bg-primary/10 rounded-lg">
                  <div className="text-2xl font-bold text-primary">
                    {result.fromValue} {getUnitInfo(result.fromUnit)?.symbol} = {result.toValue} {getUnitInfo(result.toUnit)?.symbol}
                  </div>
                  <div className="text-sm text-base-content/70 mt-1">
                    {getUnitInfo(result.fromUnit)?.name} to {getUnitInfo(result.toUnit)?.name}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-2">
                  <div className="text-center p-2 bg-base-200 rounded">
                    <div className="text-sm text-base-content/70">From</div>
                    <div className="text-lg font-bold">
                      {result.fromValue} {getUnitInfo(result.fromUnit)?.symbol}
                    </div>
                    <button
                      onClick={() => copyToClipboard("from")}
                      className="btn btn-xs btn-ghost mt-1"
                    >
                      {copied === "from" ? "Copied!" : "Copy"}
                    </button>
                  </div>
                  <div className="text-center p-2 bg-base-200 rounded">
                    <div className="text-sm text-base-content/70">To</div>
                    <div className="text-lg font-bold">
                      {result.toValue} {getUnitInfo(result.toUnit)?.symbol}
                    </div>
                    <button
                      onClick={() => copyToClipboard("to")}
                      className="btn btn-xs btn-ghost mt-1"
                    >
                      {copied === "to" ? "Copied!" : "Copy"}
                    </button>
                  </div>
                </div>

                {/* Show All Conversions Button */}
                <button
                  onClick={() => setShowAllConversions(!showAllConversions)}
                  className="btn btn-outline btn-sm w-full"
                >
                  {showAllConversions ? "Hide" : "Show"} All Unit Conversions
                </button>
              </div>
            )}

            {result.error && (
              <div className="alert alert-error">
                <span>{result.error}</span>
              </div>
            )}

            {/* Quick Examples */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Quick Examples</span>
              </label>
              <div className="flex flex-wrap gap-2">
                <button onClick={() => { setFromValue("1"); setFromUnit("m"); setToUnit("ft"); }} className="btn btn-outline btn-xs">1m → ft</button>
                <button onClick={() => { setFromValue("1"); setFromUnit("km"); setToUnit("mi"); }} className="btn btn-outline btn-xs">1km → mi</button>
                <button onClick={() => { setFromValue("12"); setFromUnit("in"); setToUnit("cm"); }} className="btn btn-outline btn-xs">12in → cm</button>
                <button onClick={() => { setFromValue("100"); setFromUnit("cm"); setToUnit("in"); }} className="btn btn-outline btn-xs">100cm → in</button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          {/* All Conversions Table */}
          {result.isValid && showAllConversions && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">All Unit Conversions</h3>
                <div className="overflow-x-auto">
                  <table className="table table-zebra w-full">
                    <thead>
                      <tr>
                        <th>Unit</th>
                        <th>Value</th>
                        <th>Category</th>
                      </tr>
                    </thead>
                    <tbody>
                      {result.allConversions.map((conv, index) => (
                        <tr key={index}>
                          <td className="font-medium">{conv.unit} ({conv.symbol})</td>
                          <td className="font-mono">{conv.value.toExponential(6)}</td>
                          <td className="text-xs capitalize">{getUnitCategory(conv.symbol)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Conversion Chart */}
          {result.isValid && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Unit Comparison</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={conversionComparison}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="unit" />
                      <YAxis />
                      <Tooltip formatter={(value) => [typeof value === 'number' ? value.toExponential(6) : String(value), 'Value']} />
                      <Bar dataKey="value" fill="#8884d8" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {/* Unit Categories */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Unit Categories</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium mb-2">Metric Units</h4>
                  <ul className="space-y-1 text-xs">
                    <li>• Kilometer (km) - 1,000 meters</li>
                    <li>• Meter (m) - Base unit</li>
                    <li>• Centimeter (cm) - 0.01 meters</li>
                    <li>• Millimeter (mm) - 0.001 meters</li>
                    <li>• Micrometer (μm) - 0.000001 meters</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Imperial Units</h4>
                  <ul className="space-y-1 text-xs">
                    <li>• Mile (mi) - 1,609.344 meters</li>
                    <li>• Yard (yd) - 0.9144 meters</li>
                    <li>• Foot (ft) - 0.3048 meters</li>
                    <li>• Inch (in) - 0.0254 meters</li>
                    <li>• Thou (thou) - 0.0000254 meters</li>
                  </ul>
                </div>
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
                    <th>From</th>
                    <th>To</th>
                    <th>Result</th>
                  </tr>
                </thead>
                <tbody>
                  {conversionHistory.map((item, index) => (
                    <tr key={index}>
                      <td className="font-mono">{item.fromValue} {getUnitInfo(item.fromUnit)?.symbol}</td>
                      <td className="font-mono">{item.toValue} {getUnitInfo(item.toUnit)?.symbol}</td>
                      <td className="font-mono">{item.fromUnit} → {item.toUnit}</td>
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
          <h3 className="card-title text-base">Length and Distance Measurement</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Length and distance are fundamental measurements used in science, engineering, construction, and everyday life. Different units are used in different contexts and regions of the world.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Metric System:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Based on the meter as the base unit</li>
                  <li>• Uses decimal prefixes (kilo, centi, milli)</li>
                  <li>• Used worldwide in science and most countries</li>
                  <li>• Easier for calculations and conversions</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Imperial System:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Based on historical measurements</li>
                  <li>• Primarily used in the United States</li>
                  <li>• Units like feet, inches, yards, miles</li>
                  <li>• Less systematic but culturally significant</li>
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