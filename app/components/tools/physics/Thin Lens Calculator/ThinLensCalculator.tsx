"use client";

import { useState } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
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

interface ThinLensData {
  objectDistance: number;
  focalLength: number;
  imageDistance: number;
  magnification: number;
  imageHeight: number;
  objectHeight: number;
  lensType: 'converging' | 'diverging';
  imageType: 'real' | 'virtual';
  imageOrientation: 'upright' | 'inverted';
  power: number;
}

interface CalculationHistory {
  id: number;
  objectDistance: number;
  focalLength: number;
  imageDistance: number;
  magnification: number;
  timestamp: Date;
}

interface TooltipProps {
  active?: boolean;
  payload?: Array<{
    value: number;
    dataKey: string;
  }>;
  label?: string;
}

export default function ThinLensCalculator() {
  const [lensData, setLensData] = useState<ThinLensData>({
    objectDistance: 30,
    focalLength: 20,
    imageDistance: 0,
    magnification: 0,
    imageHeight: 0,
    objectHeight: 5,
    lensType: 'converging',
    imageType: 'real',
    imageOrientation: 'inverted',
    power: 0
  });

  const [isCalculated, setIsCalculated] = useState(false);
  const [copied, setCopied] = useState<null | 'summary' | 'history'>(null);
  const [activeChart, setActiveChart] = useState<'lens' | 'magnification' | 'image' | 'comparison'>('lens');
  const [calculationHistory, setCalculationHistory] = useState<CalculationHistory[]>([]);
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Calculate image distance using thin lens formula: 1/f = 1/u + 1/v
  const calculateImageDistance = (objectDistance: number, focalLength: number): number => {
    if (objectDistance === 0 || focalLength === 0) return 0;
    
    const imageDistance = 1 / (1/focalLength - 1/objectDistance);
    return Math.round(imageDistance * 1000) / 1000;
  };

  // Calculate magnification: M = -v/u = h'/h
  const calculateMagnification = (objectDistance: number, imageDistance: number): number => {
    if (objectDistance === 0) return 0;
    return Math.round((-imageDistance / objectDistance) * 1000) / 1000;
  };

  // Calculate image height: h' = M × h
  const calculateImageHeight = (objectHeight: number, magnification: number): number => {
    return Math.round((objectHeight * magnification) * 1000) / 1000;
  };

  // Calculate lens power: P = 1/f (in diopters)
  const calculatePower = (focalLength: number): number => {
    if (focalLength === 0) return 0;
    return Math.round((1 / focalLength) * 1000) / 1000;
  };

  // Determine lens type based on focal length
  const determineLensType = (focalLength: number): 'converging' | 'diverging' => {
    return focalLength > 0 ? 'converging' : 'diverging';
  };

  // Determine image type based on image distance
  const determineImageType = (imageDistance: number): 'real' | 'virtual' => {
    return imageDistance > 0 ? 'real' : 'virtual';
  };

  // Determine image orientation based on magnification
  const determineImageOrientation = (magnification: number): 'upright' | 'inverted' => {
    return magnification > 0 ? 'upright' : 'inverted';
  };

  // Process calculation
  const calculateThinLens = () => {
    const imageDistance = calculateImageDistance(lensData.objectDistance, lensData.focalLength);
    const magnification = calculateMagnification(lensData.objectDistance, imageDistance);
    const imageHeight = calculateImageHeight(lensData.objectHeight, magnification);
    const power = calculatePower(lensData.focalLength);
    const lensType = determineLensType(lensData.focalLength);
    const imageType = determineImageType(imageDistance);
    const imageOrientation = determineImageOrientation(magnification);

    const newCalculation: CalculationHistory = {
      id: Date.now(),
      objectDistance: lensData.objectDistance,
      focalLength: lensData.focalLength,
      imageDistance,
      magnification,
      timestamp: new Date()
    };

    setLensData(prev => ({
      ...prev,
      imageDistance,
      magnification,
      imageHeight,
      power,
      lensType,
      imageType,
      imageOrientation
    }));

    setCalculationHistory(prev => [newCalculation, ...prev.slice(0, 9)]); // Keep last 10 calculations
    setIsCalculated(true);
  };

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'history') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Clear all
  const clearAll = () => {
    setLensData({
      objectDistance: 0,
      focalLength: 0,
      imageDistance: 0,
      magnification: 0,
      imageHeight: 0,
      objectHeight: 0,
      lensType: 'converging',
      imageType: 'real',
      imageOrientation: 'inverted',
      power: 0
    });
    setIsCalculated(false);
  };

  // Prepare data for charts
  const chartData = Array.from({ length: 20 }, (_, i) => {
    const objectDistance = (i + 1) * 5;
    const imageDistance = calculateImageDistance(objectDistance, lensData.focalLength);
    return {
      objectDistance,
      imageDistance: Math.abs(imageDistance),
      magnification: Math.abs(calculateMagnification(objectDistance, imageDistance))
    };
  });

  const magnificationData = Array.from({ length: 20 }, (_, i) => {
    const objectDistance = (i + 1) * 5;
    const imageDistance = calculateImageDistance(objectDistance, lensData.focalLength);
    return {
      objectDistance,
      magnification: calculateMagnification(objectDistance, imageDistance)
    };
  });

  const imageData = Array.from({ length: 10 }, (_, i) => {
    const objectHeight = (i + 1) * 2;
    const magnification = calculateMagnification(lensData.objectDistance, lensData.imageDistance);
    return {
      objectHeight,
      imageHeight: calculateImageHeight(objectHeight, magnification)
    };
  });

  const comparisonData = [
    { type: 'Converging Lenses', count: calculationHistory.filter(h => h.focalLength > 0).length },
    { type: 'Diverging Lenses', count: calculationHistory.filter(h => h.focalLength < 0).length }
  ];

  const COLORS = ['#0088FE', '#FF8042', '#FFBB28', '#00C49F'];

  // Custom tooltips
  const LensTooltip = ({ active, payload, label }: TooltipProps) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Object Distance: {label} cm</p>
          <p className="text-sm">
            Image Distance: <span className="font-medium">{payload[0].value?.toFixed(2)} cm</span>
          </p>
          <p className="text-sm">
            Magnification: <span className="font-medium">{payload[1].value?.toFixed(3)}x</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const MagnificationTooltip = ({ active, payload, label }: TooltipProps) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Object Distance: {label} cm</p>
          <p className="text-sm">
            Magnification: <span className="font-medium">{payload[0].value?.toFixed(3)}x</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-3">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            {/* Object Distance and Focal Length - Side by side on larger screens */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Object Distance */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Object Distance (cm)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={lensData.objectDistance}
                    onChange={(e) => setLensData({ ...lensData, objectDistance: Number(e.target.value) })}
                    placeholder="Enter object distance"
                    className="input input-bordered w-full"
                    min="0.1"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Distance from object to lens (u)
                    </span>
                  </div>
                </div>
              </div>

              {/* Focal Length */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Focal Length (cm)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={lensData.focalLength}
                    onChange={(e) => setLensData({ ...lensData, focalLength: Number(e.target.value) })}
                    placeholder="Enter focal length"
                    className="input input-bordered w-full"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Focal length of the lens (f)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Object Height */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Object Height (cm)</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={lensData.objectHeight}
                onChange={(e) => setLensData({ ...lensData, objectHeight: Number(e.target.value) })}
                placeholder="Enter object height"
                className="input input-bordered w-full"
                min="0.1"
                step="0.1"
              />
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Height of the object (h)
                </span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Object Distance: ${lensData.objectDistance} cm\nFocal Length: ${lensData.focalLength} cm\nObject Height: ${lensData.objectHeight} cm\nImage Distance: ${lensData.imageDistance} cm\nImage Height: ${lensData.imageHeight} cm\nMagnification: ${lensData.magnification}x\nLens Type: ${lensData.lensType}\nImage Type: ${lensData.imageType}\nImage Orientation: ${lensData.imageOrientation}\nLens Power: ${lensData.power} D`,
                  'summary'
                )}
                disabled={!isCalculated}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>Copy Summary</span>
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

            {/* Advanced Options */}
            <div className="form-control">
              <button
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="btn btn-ghost btn-sm justify-start"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
                Physics Formulas
              </button>
            </div>

            {showAdvanced && (
              <div className="space-y-4 p-4 bg-base-200/50 rounded-lg">
                <div className="space-y-2">
                  <h4 className="font-semibold text-base-content">Thin Lens Formula:</h4>
                  <p className="text-sm font-mono bg-base-300 p-2 rounded">1/f = 1/u + 1/v</p>
                  <p className="text-xs text-base-content/60">Where: f = focal length, u = object distance, v = image distance</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-base-content">Magnification:</h4>
                  <p className="text-sm font-mono bg-base-300 p-2 rounded">M = -v/u = h'/h</p>
                  <p className="text-xs text-base-content/60">Where: M = magnification, v = image distance, u = object distance, h' = image height, h = object height</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-base-content">Lens Power:</h4>
                  <p className="text-sm font-mono bg-base-300 p-2 rounded">P = 1/f</p>
                  <p className="text-xs text-base-content/60">Where: P = power in diopters, f = focal length in meters</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-base-content">Image Characteristics:</h4>
                  <p className="text-xs text-base-content/60">• Converging lens (f &gt; 0): Can form real or virtual images</p>
                  <p className="text-xs text-base-content/60">• Diverging lens (f &lt; 0): Always forms virtual images</p>
                  <p className="text-xs text-base-content/60">• M &gt; 0: Upright image</p>
                  <p className="text-xs text-base-content/60">• M &lt; 0: Inverted image</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Results Section - Right Side */}
        <div className="space-y-3">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button
                onClick={calculateThinLens}
                className="btn btn-primary w-full btn-lg"
                disabled={lensData.objectDistance <= 0 || lensData.focalLength === 0 || lensData.objectHeight <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Image Properties
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter object distance, focal length, and object height to calculate image properties
                </p>
              )}
            </div>
          </div>

          {/* Results Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Calculation Results</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Image Distance:</span>
                    <span className="font-bold text-lg text-primary">{lensData.imageDistance.toFixed(3)} cm</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Image Height:</span>
                    <span className="font-semibold">{lensData.imageHeight.toFixed(3)} cm</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Magnification:</span>
                    <span className="font-semibold">{lensData.magnification.toFixed(3)}x</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Lens Type:</span>
                    <span className={`font-semibold ${lensData.lensType === 'converging' ? 'text-success' : 'text-warning'}`}>
                      {lensData.lensType.charAt(0).toUpperCase() + lensData.lensType.slice(1)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Image Type:</span>
                    <span className={`font-semibold ${lensData.imageType === 'real' ? 'text-success' : 'text-warning'}`}>
                      {lensData.imageType.charAt(0).toUpperCase() + lensData.imageType.slice(1)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Image Orientation:</span>
                    <span className={`font-semibold ${lensData.imageOrientation === 'upright' ? 'text-success' : 'text-warning'}`}>
                      {lensData.imageOrientation.charAt(0).toUpperCase() + lensData.imageOrientation.slice(1)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Lens Power:</span>
                    <span className="font-semibold">{lensData.power.toFixed(3)} D</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Object Distance:</span>
                    <span className="font-semibold">{lensData.objectDistance} cm</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Focal Length:</span>
                    <span className="font-semibold">{lensData.focalLength} cm</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Object Height:</span>
                    <span className="font-semibold">{lensData.objectHeight} cm</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="card-title text-base">Visual Analysis</h3>
                  <div className="flex gap-1">
                    <button
                      onClick={() => setActiveChart('lens')}
                      className={`btn btn-xs ${activeChart === 'lens' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Lens
                    </button>
                    <button
                      onClick={() => setActiveChart('magnification')}
                      className={`btn btn-xs ${activeChart === 'magnification' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Magnification
                    </button>
                    <button
                      onClick={() => setActiveChart('image')}
                      className={`btn btn-xs ${activeChart === 'image' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Image
                    </button>
                    <button
                      onClick={() => setActiveChart('comparison')}
                      className={`btn btn-xs ${activeChart === 'comparison' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Comparison
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {activeChart === 'lens' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="objectDistance" />
                        <YAxis />
                        <Tooltip content={<LensTooltip />} />
                        <Line type="monotone" dataKey="imageDistance" stroke="#0088FE" strokeWidth={2} name="Image Distance" />
                        <Line type="monotone" dataKey="magnification" stroke="#FF8042" strokeWidth={2} name="Magnification" />
                        <Legend />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'magnification' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={magnificationData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="objectDistance" />
                        <YAxis />
                        <Tooltip content={<MagnificationTooltip />} />
                        <Bar dataKey="magnification" fill="#FF8042" />
                        <Legend />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'image' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={imageData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="objectHeight" />
                        <YAxis />
                        <Tooltip />
                        <Area type="monotone" dataKey="imageHeight" stroke="#00C49F" fill="#00C49F" />
                        <Legend />
                      </AreaChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'comparison' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={comparisonData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="count"
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        >
                          {comparisonData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Calculation History */}
      {calculationHistory.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <div className="flex justify-between items-center mb-4">
              <h3 className="card-title text-base">Calculation History</h3>
              <button
                onClick={() => copyToClipboard(
                  calculationHistory.map(h => 
                    `Object: ${h.objectDistance}cm, Focal: ${h.focalLength}cm, Image: ${h.imageDistance}cm, Magnification: ${h.magnification}x`
                  ).join('\n'),
                  'history'
                )}
                className="btn btn-outline btn-sm"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Copy History
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Object (cm)</th>
                    <th>Focal (cm)</th>
                    <th>Image (cm)</th>
                    <th>Magnification</th>
                    <th>Time</th>
                  </tr>
                </thead>
                <tbody>
                  {calculationHistory.map((history) => (
                    <tr key={history.id}>
                      <td className="font-mono">{history.objectDistance}</td>
                      <td className="font-mono">{history.focalLength}</td>
                      <td className="font-mono">{history.imageDistance.toFixed(3)}</td>
                      <td className="font-mono">{history.magnification.toFixed(3)}x</td>
                      <td className="text-sm">{history.timestamp.toLocaleTimeString()}</td>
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