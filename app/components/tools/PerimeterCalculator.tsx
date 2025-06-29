"use client";

import React, { useState, useEffect } from 'react';
import { getToolById } from "../tools-categories";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

interface CalculationHistory {
  shape: string;
  dimensions: Record<string, number>;
  perimeter: number;
  timestamp: Date;
}

interface Shape {
  id: string;
  name: string;
  formula: string;
  inputs: Array<{
    id: string;
    label: string;
    placeholder: string;
    unit: string;
  }>;
}

const PerimeterCalculator: React.FC = () => {
  const [selectedShape, setSelectedShape] = useState<string>('rectangle');
  const [dimensions, setDimensions] = useState<Record<string, string>>({});
  const [perimeter, setPerimeter] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [history, setHistory] = useState<CalculationHistory[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [copied, setCopied] = useState<null | "result" | "dimensions">(null);

  const shapes: Shape[] = [
    {
      id: 'rectangle',
      name: 'Rectangle',
      formula: 'P = 2(l + w)',
      inputs: [
        { id: 'length', label: 'Length', placeholder: 'Enter length', unit: 'units' },
        { id: 'width', label: 'Width', placeholder: 'Enter width', unit: 'units' }
      ]
    },
    {
      id: 'square',
      name: 'Square',
      formula: 'P = 4s',
      inputs: [
        { id: 'side', label: 'Side Length', placeholder: 'Enter side length', unit: 'units' }
      ]
    },
    {
      id: 'circle',
      name: 'Circle',
      formula: 'P = 2πr',
      inputs: [
        { id: 'radius', label: 'Radius', placeholder: 'Enter radius', unit: 'units' }
      ]
    },
    {
      id: 'triangle',
      name: 'Triangle',
      formula: 'P = a + b + c',
      inputs: [
        { id: 'side1', label: 'Side 1', placeholder: 'Enter first side', unit: 'units' },
        { id: 'side2', label: 'Side 2', placeholder: 'Enter second side', unit: 'units' },
        { id: 'side3', label: 'Side 3', placeholder: 'Enter third side', unit: 'units' }
      ]
    },
    {
      id: 'parallelogram',
      name: 'Parallelogram',
      formula: 'P = 2(a + b)',
      inputs: [
        { id: 'base', label: 'Base', placeholder: 'Enter base length', unit: 'units' },
        { id: 'side', label: 'Side', placeholder: 'Enter side length', unit: 'units' }
      ]
    },
    {
      id: 'rhombus',
      name: 'Rhombus',
      formula: 'P = 4s',
      inputs: [
        { id: 'side', label: 'Side Length', placeholder: 'Enter side length', unit: 'units' }
      ]
    },
    {
      id: 'trapezoid',
      name: 'Trapezoid',
      formula: 'P = a + b + c + d',
      inputs: [
        { id: 'base1', label: 'Base 1', placeholder: 'Enter first base', unit: 'units' },
        { id: 'base2', label: 'Base 2', placeholder: 'Enter second base', unit: 'units' },
        { id: 'side1', label: 'Side 1', placeholder: 'Enter first side', unit: 'units' },
        { id: 'side2', label: 'Side 2', placeholder: 'Enter second side', unit: 'units' }
      ]
    },
    {
      id: 'regular-polygon',
      name: 'Regular Polygon',
      formula: 'P = n × s',
      inputs: [
        { id: 'sides', label: 'Number of Sides', placeholder: 'Enter number of sides', unit: '' },
        { id: 'side', label: 'Side Length', placeholder: 'Enter side length', unit: 'units' }
      ]
    }
  ];

  // Calculate perimeter based on shape and dimensions
  const calculatePerimeter = (shape: string, dims: Record<string, number>): number => {
    switch (shape) {
      case 'rectangle':
        return 2 * (dims.length + dims.width);
      case 'square':
        return 4 * dims.side;
      case 'circle':
        return 2 * Math.PI * dims.radius;
      case 'triangle':
        return dims.side1 + dims.side2 + dims.side3;
      case 'parallelogram':
        return 2 * (dims.base + dims.side);
      case 'rhombus':
        return 4 * dims.side;
      case 'trapezoid':
        return dims.base1 + dims.base2 + dims.side1 + dims.side2;
      case 'regular-polygon':
        return dims.sides * dims.side;
      default:
        return 0;
    }
  };

  // Handle calculation
  const handleCalculate = () => {
    setError('');
    
    const currentShape = shapes.find(s => s.id === selectedShape);
    if (!currentShape) return;

    // Validate inputs
    const dims: Record<string, number> = {};
    for (const input of currentShape.inputs) {
      const value = parseFloat(dimensions[input.id] || '0');
      if (isNaN(value) || value <= 0) {
        setError(`Please enter a valid positive number for ${input.label.toLowerCase()}`);
        setPerimeter('');
        return;
      }
      dims[input.id] = value;
    }

    // Additional validation for specific shapes
    if (selectedShape === 'triangle') {
      const { side1, side2, side3 } = dims;
      if (side1 + side2 <= side3 || side1 + side3 <= side2 || side2 + side3 <= side1) {
        setError('Invalid triangle: sum of any two sides must be greater than the third side');
        setPerimeter('');
        return;
      }
    }

    if (selectedShape === 'regular-polygon') {
      if (dims.sides < 3) {
        setError('A polygon must have at least 3 sides');
        setPerimeter('');
        return;
      }
    }

    try {
      const result = calculatePerimeter(selectedShape, dims);
      setPerimeter(result.toFixed(6));
      
      // Add to history
      const newHistory = [
        {
          shape: currentShape.name,
          dimensions: dims,
          perimeter: result,
          timestamp: new Date()
        },
        ...history.slice(0, 9)
      ];
      setHistory(newHistory);
      localStorage.setItem('perimeterCalculatorHistory', JSON.stringify(newHistory));
    } catch (error) {
      setError('Calculation failed. Please check your input.');
      setPerimeter('');
    }
  };

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('perimeterCalculatorHistory');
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

  // Auto-calculate when inputs change
  useEffect(() => {
    handleCalculate();
  }, [selectedShape, dimensions]);

  // Clear history
  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('perimeterCalculatorHistory');
  };

  // Copy to clipboard
  const copyToClipboard = (type: "result" | "dimensions") => {
    const text = type === "result" ? perimeter : JSON.stringify(dimensions, null, 2);
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Quick examples
  const quickExamples = [
    { shape: 'rectangle', dimensions: { length: 10, width: 5 }, description: 'Rectangle 10×5' },
    { shape: 'square', dimensions: { side: 8 }, description: 'Square 8×8' },
    { shape: 'circle', dimensions: { radius: 5 }, description: 'Circle r=5' },
    { shape: 'triangle', dimensions: { side1: 3, side2: 4, side3: 5 }, description: 'Triangle 3-4-5' }
  ];

  const handleQuickExample = (example: typeof quickExamples[0]) => {
    setSelectedShape(example.shape);
    // Convert all values to strings
    const stringDims = Object.fromEntries(
      Object.entries(example.dimensions).map(([k, v]) => [k, String(v)])
    );
    setDimensions(stringDims);
  };

  // Chart data for perimeter comparison
  const chartData = shapes.slice(0, 6).map(shape => {
    const sampleDims = shape.inputs.reduce((acc, input) => {
      acc[input.id] = 5; // Use 5 as sample value
      return acc;
    }, {} as Record<string, number>);
    
    return {
      shape: shape.name,
      perimeter: calculatePerimeter(shape.id, sampleDims),
      sides: shape.inputs.length
    };
  });

  // Pie chart data for shape distribution
  const pieData = shapes.map(shape => ({
    name: shape.name,
    value: 1,
    color: `hsl(${Math.random() * 360}, 70%, 50%)`
  }));

  const tool = getToolById("perimeter-calculator-rectangles-circles");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Perimeter Calculator
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Calculate perimeter of various geometric shapes with precise formulas
            </p>
            
            {/* Shape Selection */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Select Shape</span>
              </label>
              <select
                value={selectedShape}
                onChange={(e) => {
                  setSelectedShape(e.target.value);
                  setDimensions({});
                }}
                className="select select-bordered w-full"
              >
                {shapes.map(shape => (
                  <option key={shape.id} value={shape.id}>
                    {shape.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Formula Display */}
            <div className="bg-base-200 p-3 rounded-lg">
              <div className="text-sm text-base-content/70 mb-1">Formula:</div>
              <div className="font-mono text-base-content">
                {shapes.find(s => s.id === selectedShape)?.formula}
              </div>
            </div>

            {/* Dynamic Input Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {shapes.find(s => s.id === selectedShape)?.inputs.map(input => (
                <div key={input.id} className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">{input.label}</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={dimensions[input.id] || ''}
                      onChange={(e) => setDimensions({
                        ...dimensions,
                        [input.id]: e.target.value
                      })}
                      placeholder={input.placeholder}
                      className="input input-bordered w-full pr-12"
                    />
                    <span className="absolute right-3 top-3 text-base-content/50 text-sm">
                      {input.unit}
                    </span>
                  </div>
                </div>
              ))}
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
                <span className="label-text font-medium text-base-content">Perimeter</span>
              </label>
              <div className="bg-base-200 rounded-lg p-4">
                <div className="text-2xl font-mono text-base-content break-all">
                  {perimeter ? `${perimeter} units` : 'Enter dimensions to calculate'}
                </div>
                {perimeter && (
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
          {/* Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Perimeter Comparison (Sample: 5 units)</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="shape" />
                    <YAxis />
                    <Tooltip 
                      formatter={(value: number) => [value.toFixed(2), 'Perimeter']}
                      labelFormatter={(label) => label}
                    />
                    <Bar dataKey="perimeter" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Shape Distribution */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Available Shapes</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="value"
                      label={({ name }) => name}
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Calculation History */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <div className="flex justify-between items-center mb-4">
                <h3 className="card-title text-base">Calculation History</h3>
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
                      No calculation history yet.
                    </p>
                  ) : (
                    history.map((item, index) => (
                      <div
                        key={index}
                        className="bg-base-200 p-3 rounded-lg text-sm"
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="font-medium">
                              {item.shape}: {item.perimeter.toFixed(6)} units
                            </div>
                            <div className="text-base-content/50 text-xs mt-1">
                              {Object.entries(item.dimensions).map(([key, value]) => 
                                `${key}: ${value}`
                              ).join(', ')}
                            </div>
                            <div className="text-base-content/50 text-xs mt-1">
                              {item.timestamp.toLocaleString()}
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              setSelectedShape(shapes.find(s => s.name === item.shape)?.id || 'rectangle');
                              // Convert all values to strings
                              const stringDims = Object.fromEntries(
                                Object.entries(item.dimensions).map(([k, v]) => [k, String(v)])
                              );
                              setDimensions(stringDims);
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
          <h3 className="card-title text-base">About Perimeter Calculations</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Perimeter is the total distance around the boundary of a two-dimensional shape. 
              It's calculated by adding up the lengths of all sides of the shape.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Common Shapes:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Rectangle:</strong> P = 2(l + w) where l = length, w = width</li>
                  <li>• <strong>Square:</strong> P = 4s where s = side length</li>
                  <li>• <strong>Circle:</strong> P = 2πr where r = radius</li>
                  <li>• <strong>Triangle:</strong> P = a + b + c where a, b, c = sides</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Advanced Shapes:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Parallelogram:</strong> P = 2(a + b) where a, b = adjacent sides</li>
                  <li>• <strong>Rhombus:</strong> P = 4s where s = side length</li>
                  <li>• <strong>Trapezoid:</strong> P = a + b + c + d where a, b = bases, c, d = sides</li>
                  <li>• <strong>Regular Polygon:</strong> P = n × s where n = sides, s = side length</li>
                </ul>
              </div>
            </div>
            <div className="bg-base-200 p-3 rounded-lg">
              <h4 className="font-medium mb-2">Applications:</h4>
              <ul className="space-y-1 text-xs">
                <li>• Fencing and boundary calculations</li>
                <li>• Construction and architecture planning</li>
                <li>• Land surveying and property measurements</li>
                <li>• Manufacturing and material estimation</li>
                <li>• Mathematical education and problem solving</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerimeterCalculator; 