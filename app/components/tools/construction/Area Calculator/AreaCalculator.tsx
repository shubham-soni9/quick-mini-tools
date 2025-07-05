"use client";

import { useState, useEffect } from 'react';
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

interface ShapeDimensions {
  length?: number;
  width?: number;
  height?: number;
  radius?: number;
  base?: number;
  side1?: number;
  side2?: number;
  side3?: number;
  diagonal1?: number;
  diagonal2?: number;
  apothem?: number;
  sides?: number;
}

interface CalculationResult {
  area: number;
  perimeter?: number;
  volume?: number;
  surfaceArea?: number;
  units: string;
}

export default function AreaCalculator() {
  const [selectedShape, setSelectedShape] = useState<string>('rectangle');
  const [dimensions, setDimensions] = useState<ShapeDimensions>({
    length: 10,
    width: 5,
    height: 3,
    radius: 5,
    base: 8,
    side1: 5,
    side2: 5,
    side3: 5,
    diagonal1: 6,
    diagonal2: 8,
    apothem: 4,
    sides: 6
  });
  const [units, setUnits] = useState<string>('meters');
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [copied, setCopied] = useState<boolean>(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [calculationHistory, setCalculationHistory] = useState<Array<{
    shape: string;
    dimensions: ShapeDimensions;
    result: CalculationResult;
    timestamp: Date;
  }>>([]);

  // Unit conversion factors
  const unitFactors = {
    'millimeters': 0.001,
    'centimeters': 0.01,
    'meters': 1,
    'kilometers': 1000,
    'inches': 0.0254,
    'feet': 0.3048,
    'yards': 0.9144,
    'miles': 1609.34
  };

  // Convert units
  const convertUnits = (value: number, fromUnit: string, toUnit: string): number => {
    const fromFactor = unitFactors[fromUnit as keyof typeof unitFactors] || 1;
    const toFactor = unitFactors[toUnit as keyof typeof unitFactors] || 1;
    return (value * fromFactor) / toFactor;
  };

  // Calculate area based on shape
  const calculateArea = (): CalculationResult => {
    const dims = dimensions;
    let area = 0;
    let perimeter = 0;
    let volume = 0;
    let surfaceArea = 0;

    switch (selectedShape) {
      case 'rectangle':
        area = (dims.length || 0) * (dims.width || 0);
        perimeter = 2 * ((dims.length || 0) + (dims.width || 0));
        break;
      
      case 'square':
        area = Math.pow(dims.length || 0, 2);
        perimeter = 4 * (dims.length || 0);
        break;
      
      case 'circle':
        area = Math.PI * Math.pow(dims.radius || 0, 2);
        perimeter = 2 * Math.PI * (dims.radius || 0);
        break;
      
      case 'triangle':
        const s = ((dims.side1 || 0) + (dims.side2 || 0) + (dims.side3 || 0)) / 2;
        area = Math.sqrt(s * (s - (dims.side1 || 0)) * (s - (dims.side2 || 0)) * (s - (dims.side3 || 0)));
        perimeter = (dims.side1 || 0) + (dims.side2 || 0) + (dims.side3 || 0);
        break;
      
      case 'parallelogram':
        area = (dims.base || 0) * (dims.height || 0);
        perimeter = 2 * ((dims.base || 0) + (dims.side1 || 0));
        break;
      
      case 'trapezoid':
        area = ((dims.base || 0) + (dims.side1 || 0)) * (dims.height || 0) / 2;
        perimeter = (dims.base || 0) + (dims.side1 || 0) + (dims.side2 || 0) + (dims.side3 || 0);
        break;
      
      case 'rhombus':
        area = (dims.diagonal1 || 0) * (dims.diagonal2 || 0) / 2;
        perimeter = 4 * Math.sqrt(Math.pow((dims.diagonal1 || 0) / 2, 2) + Math.pow((dims.diagonal2 || 0) / 2, 2));
        break;
      
      case 'ellipse':
        area = Math.PI * (dims.length || 0) * (dims.width || 0) / 4;
        // Approximation of perimeter
        const a = (dims.length || 0) / 2;
        const b = (dims.width || 0) / 2;
        perimeter = Math.PI * (3 * (a + b) - Math.sqrt((3 * a + b) * (a + 3 * b)));
        break;
      
      case 'regular-polygon':
        area = (dims.sides || 6) * (dims.side1 || 0) * (dims.apothem || 0) / 2;
        perimeter = (dims.sides || 6) * (dims.side1 || 0);
        break;
      
      case 'cube':
        area = 6 * Math.pow(dims.length || 0, 2);
        volume = Math.pow(dims.length || 0, 3);
        surfaceArea = 6 * Math.pow(dims.length || 0, 2);
        break;
      
      case 'cuboid':
        area = 2 * ((dims.length || 0) * (dims.width || 0) + (dims.length || 0) * (dims.height || 0) + (dims.width || 0) * (dims.height || 0));
        volume = (dims.length || 0) * (dims.width || 0) * (dims.height || 0);
        surfaceArea = 2 * ((dims.length || 0) * (dims.width || 0) + (dims.length || 0) * (dims.height || 0) + (dims.width || 0) * (dims.height || 0));
        break;
      
      case 'cylinder':
        area = 2 * Math.PI * (dims.radius || 0) * (dims.height || 0) + 2 * Math.PI * Math.pow(dims.radius || 0, 2);
        volume = Math.PI * Math.pow(dims.radius || 0, 2) * (dims.height || 0);
        surfaceArea = 2 * Math.PI * (dims.radius || 0) * (dims.height || 0) + 2 * Math.PI * Math.pow(dims.radius || 0, 2);
        break;
      
      case 'sphere':
        area = 4 * Math.PI * Math.pow(dims.radius || 0, 2);
        volume = (4 / 3) * Math.PI * Math.pow(dims.radius || 0, 3);
        surfaceArea = 4 * Math.PI * Math.pow(dims.radius || 0, 2);
        break;
      
      case 'cone':
        const slantHeight = Math.sqrt(Math.pow(dims.radius || 0, 2) + Math.pow(dims.height || 0, 2));
        area = Math.PI * (dims.radius || 0) * slantHeight + Math.PI * Math.pow(dims.radius || 0, 2);
        volume = (1 / 3) * Math.PI * Math.pow(dims.radius || 0, 2) * (dims.height || 0);
        surfaceArea = Math.PI * (dims.radius || 0) * slantHeight + Math.PI * Math.pow(dims.radius || 0, 2);
        break;
      
      default:
        area = 0;
    }

    return {
      area: Math.round(area * 1000000) / 1000000,
      perimeter: perimeter ? Math.round(perimeter * 1000000) / 1000000 : undefined,
      volume: volume ? Math.round(volume * 1000000) / 1000000 : undefined,
      surfaceArea: surfaceArea ? Math.round(surfaceArea * 1000000) / 1000000 : undefined,
      units
    };
  };

  // Handle calculation
  const handleCalculate = () => {
    const calculatedResult = calculateArea();
    setResult(calculatedResult);
    
    // Add to history
    setCalculationHistory(prev => [{
      shape: selectedShape,
      dimensions: { ...dimensions },
      result: calculatedResult,
      timestamp: new Date()
    }, ...prev.slice(0, 9)]); // Keep last 10 calculations
  };

  // Copy result to clipboard
  const copyToClipboard = () => {
    if (result) {
      const text = `${selectedShape.charAt(0).toUpperCase() + selectedShape.slice(1)} Calculation:\nArea: ${result.area} ${result.units}²${result.perimeter ? `\nPerimeter: ${result.perimeter} ${result.units}` : ''}${result.volume ? `\nVolume: ${result.volume} ${result.units}³` : ''}${result.surfaceArea ? `\nSurface Area: ${result.surfaceArea} ${result.units}²` : ''}`;
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Clear all
  const clearAll = () => {
    setDimensions({
      length: 0,
      width: 0,
      height: 0,
      radius: 0,
      base: 0,
      side1: 0,
      side2: 0,
      side3: 0,
      diagonal1: 0,
      diagonal2: 0,
      apothem: 0,
      sides: 6
    });
    setResult(null);
  };

  // Get shape-specific inputs
  const getShapeInputs = () => {
    switch (selectedShape) {
      case 'rectangle':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Length</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={dimensions.length || ''}
                onChange={(e) => setDimensions({ ...dimensions, length: Number(e.target.value) })}
                placeholder="Enter length"
                className="input input-bordered w-full"
                min="0"
                step="0.01"
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Width</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={dimensions.width || ''}
                onChange={(e) => setDimensions({ ...dimensions, width: Number(e.target.value) })}
                placeholder="Enter width"
                className="input input-bordered w-full"
                min="0"
                step="0.01"
              />
            </div>
          </div>
        );

      case 'square':
        return (
          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">Side Length</span>
              <span className="label-text-alt text-base-content/60">Required</span>
            </label>
            <input
              type="number"
              value={dimensions.length || ''}
              onChange={(e) => setDimensions({ ...dimensions, length: Number(e.target.value) })}
              placeholder="Enter side length"
              className="input input-bordered w-full"
              min="0"
              step="0.01"
            />
          </div>
        );

      case 'circle':
        return (
          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">Radius</span>
              <span className="label-text-alt text-base-content/60">Required</span>
            </label>
            <input
              type="number"
              value={dimensions.radius || ''}
              onChange={(e) => setDimensions({ ...dimensions, radius: Number(e.target.value) })}
              placeholder="Enter radius"
              className="input input-bordered w-full"
              min="0"
              step="0.01"
            />
          </div>
        );

      case 'triangle':
        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Side 1</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={dimensions.side1 || ''}
                onChange={(e) => setDimensions({ ...dimensions, side1: Number(e.target.value) })}
                placeholder="Enter side 1"
                className="input input-bordered w-full"
                min="0"
                step="0.01"
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Side 2</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={dimensions.side2 || ''}
                onChange={(e) => setDimensions({ ...dimensions, side2: Number(e.target.value) })}
                placeholder="Enter side 2"
                className="input input-bordered w-full"
                min="0"
                step="0.01"
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Side 3</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={dimensions.side3 || ''}
                onChange={(e) => setDimensions({ ...dimensions, side3: Number(e.target.value) })}
                placeholder="Enter side 3"
                className="input input-bordered w-full"
                min="0"
                step="0.01"
              />
            </div>
          </div>
        );

      case 'parallelogram':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Base</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={dimensions.base || ''}
                onChange={(e) => setDimensions({ ...dimensions, base: Number(e.target.value) })}
                placeholder="Enter base"
                className="input input-bordered w-full"
                min="0"
                step="0.01"
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Height</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={dimensions.height || ''}
                onChange={(e) => setDimensions({ ...dimensions, height: Number(e.target.value) })}
                placeholder="Enter height"
                className="input input-bordered w-full"
                min="0"
                step="0.01"
              />
            </div>
          </div>
        );

      case 'trapezoid':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Base 1</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={dimensions.base || ''}
                onChange={(e) => setDimensions({ ...dimensions, base: Number(e.target.value) })}
                placeholder="Enter base 1"
                className="input input-bordered w-full"
                min="0"
                step="0.01"
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Base 2</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={dimensions.side1 || ''}
                onChange={(e) => setDimensions({ ...dimensions, side1: Number(e.target.value) })}
                placeholder="Enter base 2"
                className="input input-bordered w-full"
                min="0"
                step="0.01"
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Height</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={dimensions.height || ''}
                onChange={(e) => setDimensions({ ...dimensions, height: Number(e.target.value) })}
                placeholder="Enter height"
                className="input input-bordered w-full"
                min="0"
                step="0.01"
              />
            </div>
          </div>
        );

      case 'rhombus':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Diagonal 1</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={dimensions.diagonal1 || ''}
                onChange={(e) => setDimensions({ ...dimensions, diagonal1: Number(e.target.value) })}
                placeholder="Enter diagonal 1"
                className="input input-bordered w-full"
                min="0"
                step="0.01"
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Diagonal 2</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={dimensions.diagonal2 || ''}
                onChange={(e) => setDimensions({ ...dimensions, diagonal2: Number(e.target.value) })}
                placeholder="Enter diagonal 2"
                className="input input-bordered w-full"
                min="0"
                step="0.01"
              />
            </div>
          </div>
        );

      case 'ellipse':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Major Axis</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={dimensions.length || ''}
                onChange={(e) => setDimensions({ ...dimensions, length: Number(e.target.value) })}
                placeholder="Enter major axis"
                className="input input-bordered w-full"
                min="0"
                step="0.01"
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Minor Axis</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={dimensions.width || ''}
                onChange={(e) => setDimensions({ ...dimensions, width: Number(e.target.value) })}
                placeholder="Enter minor axis"
                className="input input-bordered w-full"
                min="0"
                step="0.01"
              />
            </div>
          </div>
        );

      case 'regular-polygon':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Side Length</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={dimensions.side1 || ''}
                onChange={(e) => setDimensions({ ...dimensions, side1: Number(e.target.value) })}
                placeholder="Enter side length"
                className="input input-bordered w-full"
                min="0"
                step="0.01"
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Number of Sides</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={dimensions.sides || ''}
                onChange={(e) => setDimensions({ ...dimensions, sides: Number(e.target.value) })}
                placeholder="Enter number of sides"
                className="input input-bordered w-full"
                min="3"
                max="20"
                step="1"
              />
            </div>
          </div>
        );

      case 'cube':
        return (
          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">Side Length</span>
              <span className="label-text-alt text-base-content/60">Required</span>
            </label>
            <input
              type="number"
              value={dimensions.length || ''}
              onChange={(e) => setDimensions({ ...dimensions, length: Number(e.target.value) })}
              placeholder="Enter side length"
              className="input input-bordered w-full"
              min="0"
              step="0.01"
            />
          </div>
        );

      case 'cuboid':
        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Length</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={dimensions.length || ''}
                onChange={(e) => setDimensions({ ...dimensions, length: Number(e.target.value) })}
                placeholder="Enter length"
                className="input input-bordered w-full"
                min="0"
                step="0.01"
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Width</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={dimensions.width || ''}
                onChange={(e) => setDimensions({ ...dimensions, width: Number(e.target.value) })}
                placeholder="Enter width"
                className="input input-bordered w-full"
                min="0"
                step="0.01"
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Height</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={dimensions.height || ''}
                onChange={(e) => setDimensions({ ...dimensions, height: Number(e.target.value) })}
                placeholder="Enter height"
                className="input input-bordered w-full"
                min="0"
                step="0.01"
              />
            </div>
          </div>
        );

      case 'cylinder':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Radius</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={dimensions.radius || ''}
                onChange={(e) => setDimensions({ ...dimensions, radius: Number(e.target.value) })}
                placeholder="Enter radius"
                className="input input-bordered w-full"
                min="0"
                step="0.01"
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Height</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={dimensions.height || ''}
                onChange={(e) => setDimensions({ ...dimensions, height: Number(e.target.value) })}
                placeholder="Enter height"
                className="input input-bordered w-full"
                min="0"
                step="0.01"
              />
            </div>
          </div>
        );

      case 'sphere':
        return (
          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">Radius</span>
              <span className="label-text-alt text-base-content/60">Required</span>
            </label>
            <input
              type="number"
              value={dimensions.radius || ''}
              onChange={(e) => setDimensions({ ...dimensions, radius: Number(e.target.value) })}
              placeholder="Enter radius"
              className="input input-bordered w-full"
              min="0"
              step="0.01"
            />
          </div>
        );

      case 'cone':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Radius</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={dimensions.radius || ''}
                onChange={(e) => setDimensions({ ...dimensions, radius: Number(e.target.value) })}
                placeholder="Enter radius"
                className="input input-bordered w-full"
                min="0"
                step="0.01"
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Height</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={dimensions.height || ''}
                onChange={(e) => setDimensions({ ...dimensions, height: Number(e.target.value) })}
                placeholder="Enter height"
                className="input input-bordered w-full"
                min="0"
                step="0.01"
              />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  // Prepare data for charts
  const chartData = calculationHistory.map((calc, index) => ({
    name: `${calc.shape} ${index + 1}`,
    area: calc.result.area,
    perimeter: calc.result.perimeter || 0,
    volume: calc.result.volume || 0
  }));

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

  return (
    <div className="space-y-3">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            {/* Shape Selection */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Select Shape</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <select
                value={selectedShape}
                onChange={(e) => setSelectedShape(e.target.value)}
                className="select select-bordered w-full"
              >
                <optgroup label="2D Shapes">
                  <option value="rectangle">Rectangle</option>
                  <option value="square">Square</option>
                  <option value="circle">Circle</option>
                  <option value="triangle">Triangle</option>
                  <option value="parallelogram">Parallelogram</option>
                  <option value="trapezoid">Trapezoid</option>
                  <option value="rhombus">Rhombus</option>
                  <option value="ellipse">Ellipse</option>
                  <option value="regular-polygon">Regular Polygon</option>
                </optgroup>
                <optgroup label="3D Shapes">
                  <option value="cube">Cube</option>
                  <option value="cuboid">Cuboid</option>
                  <option value="cylinder">Cylinder</option>
                  <option value="sphere">Sphere</option>
                  <option value="cone">Cone</option>
                </optgroup>
              </select>
            </div>

            {/* Units Selection */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Units</span>
              </label>
              <select
                value={units}
                onChange={(e) => setUnits(e.target.value)}
                className="select select-bordered w-full"
              >
                <option value="millimeters">Millimeters</option>
                <option value="centimeters">Centimeters</option>
                <option value="meters">Meters</option>
                <option value="kilometers">Kilometers</option>
                <option value="inches">Inches</option>
                <option value="feet">Feet</option>
                <option value="yards">Yards</option>
                <option value="miles">Miles</option>
              </select>
            </div>

            {/* Shape-specific inputs */}
            {getShapeInputs()}

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={copyToClipboard}
                disabled={!result}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>{copied ? 'Copied!' : 'Copy Result'}</span>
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
          </div>
        </div>

        {/* Results Section - Right Side */}
        <div className="space-y-3">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button
                onClick={handleCalculate}
                className="btn btn-primary w-full btn-lg"
                disabled={!dimensions.length && !dimensions.width && !dimensions.radius && !dimensions.base && !dimensions.side1}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Area
              </button>
              {!result && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter dimensions and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Results - Only show when calculated */}
          {result && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Area:</span>
                    <span className="font-bold text-lg text-primary">{result.area.toLocaleString()} {result.units}²</span>
                  </div>
                  {result.perimeter && (
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Perimeter:</span>
                      <span className="font-semibold">{result.perimeter.toLocaleString()} {result.units}</span>
                    </div>
                  )}
                  {result.volume && (
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Volume:</span>
                      <span className="font-semibold">{result.volume.toLocaleString()} {result.units}³</span>
                    </div>
                  )}
                  {result.surfaceArea && (
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Surface Area:</span>
                      <span className="font-semibold">{result.surfaceArea.toLocaleString()} {result.units}²</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Charts Section - Only show when there's history */}
          {calculationHistory.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation History</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={chartData}
                      margin={{
                        top: 10,
                        right: 30,
                        left: 0,
                        bottom: 0,
                      }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip 
                        formatter={(value, name) => [value, name === 'area' ? 'Area' : name === 'perimeter' ? 'Perimeter' : 'Volume']}
                      />
                      <Legend />
                      <Bar dataKey="area" fill="#0088FE" name="Area" />
                      <Bar dataKey="perimeter" fill="#00C49F" name="Perimeter" />
                      <Bar dataKey="volume" fill="#FFBB28" name="Volume" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Calculation History Table */}
      {calculationHistory.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Recent Calculations</h3>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Shape</th>
                    <th>Dimensions</th>
                    <th>Area</th>
                    <th>Perimeter</th>
                    <th>Volume</th>
                    <th>Time</th>
                  </tr>
                </thead>
                <tbody>
                  {calculationHistory.map((calc, index) => (
                    <tr key={index}>
                      <td className="font-medium capitalize">{calc.shape.replace('-', ' ')}</td>
                      <td className="text-sm">
                        {Object.entries(calc.dimensions)
                          .filter(([key, value]) => value && value > 0)
                          .map(([key, value]) => `${key}: ${value}`)
                          .join(', ')}
                      </td>
                      <td className="font-mono">{calc.result.area.toLocaleString()} {calc.result.units}²</td>
                      <td className="font-mono">
                        {calc.result.perimeter ? `${calc.result.perimeter.toLocaleString()} ${calc.result.units}` : '-'}
                      </td>
                      <td className="font-mono">
                        {calc.result.volume ? `${calc.result.volume.toLocaleString()} ${calc.result.units}³` : '-'}
                      </td>
                      <td className="text-sm text-base-content/60">
                        {calc.timestamp.toLocaleTimeString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
