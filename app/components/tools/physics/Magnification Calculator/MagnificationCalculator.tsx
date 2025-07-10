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

interface MagnificationData {
  objectHeight: number;
  imageHeight: number;
  objectDistance: number;
  imageDistance: number;
  magnification: number;
  magnificationType: 'linear' | 'angular';
  isReal: boolean;
  isUpright: boolean;
}

interface CalculationHistory {
  id: number;
  objectHeight: number;
  imageHeight: number;
  objectDistance: number;
  imageDistance: number;
  magnification: number;
  timestamp: Date;
}

export default function MagnificationCalculator() {
  const [magnificationData, setMagnificationData] = useState<MagnificationData>({
    objectHeight: 5,
    imageHeight: 0,
    objectDistance: 20,
    imageDistance: 30,
    magnification: 0,
    magnificationType: 'linear',
    isReal: true,
    isUpright: false
  });

  const [isCalculated, setIsCalculated] = useState(false);
  const [copied, setCopied] = useState<null | 'summary' | 'history'>(null);
  const [activeChart, setActiveChart] = useState<'magnification' | 'height' | 'distance' | 'comparison'>('magnification');
  const [calculationHistory, setCalculationHistory] = useState<CalculationHistory[]>([]);
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Calculate linear magnification: M = h'/h = -v/u
  const calculateLinearMagnification = (objectHeight: number, imageHeight: number, objectDistance: number, imageDistance: number): number => {
    if (objectHeight === 0) return 0;
    
    // Use image height if provided, otherwise calculate from distances
    if (imageHeight !== 0) {
      return Math.round((imageHeight / objectHeight) * 1000) / 1000;
    } else if (objectDistance !== 0 && imageDistance !== 0) {
      return Math.round((-imageDistance / objectDistance) * 1000) / 1000;
    }
    
    return 0;
  };

  // Calculate image height from magnification
  const calculateImageHeight = (objectHeight: number, magnification: number): number => {
    return Math.round((objectHeight * magnification) * 1000) / 1000;
  };

  // Determine if image is real or virtual
  const determineImageType = (imageDistance: number): boolean => {
    return imageDistance > 0; // Positive = real, negative = virtual
  };

  // Determine if image is upright or inverted
  const determineImageOrientation = (magnification: number): boolean => {
    return magnification > 0; // Positive = upright, negative = inverted
  };

  // Process calculation
  const calculateMagnification = () => {
    const magnification = calculateLinearMagnification(
      magnificationData.objectHeight,
      magnificationData.imageHeight,
      magnificationData.objectDistance,
      magnificationData.imageDistance
    );
    
    const imageHeight = calculateImageHeight(magnificationData.objectHeight, magnification);
    const isReal = determineImageType(magnificationData.imageDistance);
    const isUpright = determineImageOrientation(magnification);

    const newCalculation: CalculationHistory = {
      id: Date.now(),
      objectHeight: magnificationData.objectHeight,
      imageHeight: imageHeight,
      objectDistance: magnificationData.objectDistance,
      imageDistance: magnificationData.imageDistance,
      magnification,
      timestamp: new Date()
    };

    setMagnificationData(prev => ({
      ...prev,
      imageHeight,
      magnification,
      isReal,
      isUpright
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
    setMagnificationData({
      objectHeight: 0,
      imageHeight: 0,
      objectDistance: 0,
      imageDistance: 0,
      magnification: 0,
      magnificationType: 'linear',
      isReal: true,
      isUpright: false
    });
    setIsCalculated(false);
  };

  // Prepare data for charts
  const chartMagnificationData = [
    { distance: 10, magnification: calculateLinearMagnification(5, 0, 10, 15) },
    { distance: 15, magnification: calculateLinearMagnification(5, 0, 15, 20) },
    { distance: 20, magnification: calculateLinearMagnification(5, 0, 20, 25) },
    { distance: 25, magnification: calculateLinearMagnification(5, 0, 25, 30) },
    { distance: 30, magnification: calculateLinearMagnification(5, 0, 30, 35) }
  ];

  const heightData = [
    { objectHeight: 1, imageHeight: calculateImageHeight(1, 1.5) },
    { objectHeight: 2, imageHeight: calculateImageHeight(2, 1.5) },
    { objectHeight: 3, imageHeight: calculateImageHeight(3, 1.5) },
    { objectHeight: 4, imageHeight: calculateImageHeight(4, 1.5) },
    { objectHeight: 5, imageHeight: calculateImageHeight(5, 1.5) }
  ];

  const distanceData = [
    { objectDistance: 10, imageDistance: 15, magnification: calculateLinearMagnification(5, 0, 10, 15) },
    { objectDistance: 15, imageDistance: 20, magnification: calculateLinearMagnification(5, 0, 15, 20) },
    { objectDistance: 20, imageDistance: 25, magnification: calculateLinearMagnification(5, 0, 20, 25) },
    { objectDistance: 25, imageDistance: 30, magnification: calculateLinearMagnification(5, 0, 25, 30) },
    { objectDistance: 30, imageDistance: 35, magnification: calculateLinearMagnification(5, 0, 30, 35) }
  ];

  const comparisonData = [
    { type: 'Real Images', count: calculationHistory.filter(h => h.imageDistance > 0).length },
    { type: 'Virtual Images', count: calculationHistory.filter(h => h.imageDistance < 0).length }
  ];

  const COLORS = ['#0088FE', '#FF8042', '#FFBB28', '#00C49F'];

  // Custom tooltips
  const MagnificationTooltip = ({ active, payload, label }: any) => {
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

  const HeightTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Object Height: {label} cm</p>
          <p className="text-sm">
            Image Height: <span className="font-medium">{payload[0].value?.toFixed(2)} cm</span>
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
            {/* Object Height and Image Height - Side by side on larger screens */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Object Height */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Object Height (cm)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={magnificationData.objectHeight}
                    onChange={(e) => setMagnificationData({ ...magnificationData, objectHeight: Number(e.target.value) })}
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
              </div>

              {/* Image Height */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Image Height (cm)</span>
                    <span className="label-text-alt text-base-content/60">Optional</span>
                  </label>
                  <input
                    type="number"
                    value={magnificationData.imageHeight}
                    onChange={(e) => setMagnificationData({ ...magnificationData, imageHeight: Number(e.target.value) })}
                    placeholder="Enter image height (optional)"
                    className="input input-bordered w-full"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Height of the image (h') - leave empty to calculate
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Object Distance and Image Distance - Side by side on larger screens */}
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
                    value={magnificationData.objectDistance}
                    onChange={(e) => setMagnificationData({ ...magnificationData, objectDistance: Number(e.target.value) })}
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

              {/* Image Distance */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Image Distance (cm)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={magnificationData.imageDistance}
                    onChange={(e) => setMagnificationData({ ...magnificationData, imageDistance: Number(e.target.value) })}
                    placeholder="Enter image distance"
                    className="input input-bordered w-full"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Distance from lens to image (v)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Object Height: ${magnificationData.objectHeight} cm\nImage Height: ${magnificationData.imageHeight} cm\nObject Distance: ${magnificationData.objectDistance} cm\nImage Distance: ${magnificationData.imageDistance} cm\nMagnification: ${magnificationData.magnification}x\nImage Type: ${magnificationData.isReal ? 'Real' : 'Virtual'}\nOrientation: ${magnificationData.isUpright ? 'Upright' : 'Inverted'}`,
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
                  <h4 className="font-semibold text-base-content">Linear Magnification:</h4>
                  <p className="text-sm font-mono bg-base-300 p-2 rounded">M = h'/h = -v/u</p>
                  <p className="text-xs text-base-content/60">Where: M = magnification, h' = image height, h = object height, v = image distance, u = object distance</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-base-content">Image Height:</h4>
                  <p className="text-sm font-mono bg-base-300 p-2 rounded">h' = M × h</p>
                  <p className="text-xs text-base-content/60">Where: h' = image height, M = magnification, h = object height</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-base-content">Image Characteristics:</h4>
                  <p className="text-xs text-base-content/60">• M {'>'} 0: Upright image</p>
                  <p className="text-xs text-base-content/60">• M {'<'} 0: Inverted image</p>
                  <p className="text-xs text-base-content/60">• |M| {'>'} 1: Enlarged image</p>
                  <p className="text-xs text-base-content/60">• |M| {'<'} 1: Reduced image</p>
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
                onClick={calculateMagnification}
                className="btn btn-primary w-full btn-lg"
                disabled={magnificationData.objectHeight <= 0 || magnificationData.objectDistance <= 0 || magnificationData.imageDistance === 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Magnification
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter object and image details to calculate magnification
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
                    <span className="text-base-content/70">Magnification:</span>
                    <span className="font-bold text-lg text-primary">{magnificationData.magnification.toFixed(3)}x</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Image Height:</span>
                    <span className="font-semibold">{magnificationData.imageHeight.toFixed(2)} cm</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Image Type:</span>
                    <span className={`font-semibold ${magnificationData.isReal ? 'text-success' : 'text-warning'}`}>
                      {magnificationData.isReal ? 'Real' : 'Virtual'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Orientation:</span>
                    <span className={`font-semibold ${magnificationData.isUpright ? 'text-success' : 'text-warning'}`}>
                      {magnificationData.isUpright ? 'Upright' : 'Inverted'}
                    </span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Object Height:</span>
                    <span className="font-semibold">{magnificationData.objectHeight} cm</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Object Distance:</span>
                    <span className="font-semibold">{magnificationData.objectDistance} cm</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Image Distance:</span>
                    <span className="font-semibold">{magnificationData.imageDistance} cm</span>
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
                      onClick={() => setActiveChart('magnification')}
                      className={`btn btn-xs ${activeChart === 'magnification' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Magnification
                    </button>
                    <button
                      onClick={() => setActiveChart('height')}
                      className={`btn btn-xs ${activeChart === 'height' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Height
                    </button>
                    <button
                      onClick={() => setActiveChart('distance')}
                      className={`btn btn-xs ${activeChart === 'distance' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Distance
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
                  {activeChart === 'magnification' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartMagnificationData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="distance" />
                        <YAxis />
                        <Tooltip content={<MagnificationTooltip />} />
                        <Line type="monotone" dataKey="magnification" stroke="#0088FE" strokeWidth={2} />
                        <Legend />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'height' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={heightData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="objectHeight" />
                        <YAxis />
                        <Tooltip content={<HeightTooltip />} />
                        <Bar dataKey="imageHeight" fill="#FF8042" />
                        <Legend />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'distance' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={distanceData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="objectDistance" />
                        <YAxis />
                        <Tooltip />
                        <Area type="monotone" dataKey="magnification" stroke="#00C49F" fill="#00C49F" />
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
                    `Object: ${h.objectHeight}cm, Image: ${h.imageHeight}cm, Object Dist: ${h.objectDistance}cm, Image Dist: ${h.imageDistance}cm, Magnification: ${h.magnification}x`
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
                    <th>Image (cm)</th>
                    <th>Object Dist (cm)</th>
                    <th>Image Dist (cm)</th>
                    <th>Magnification</th>
                    <th>Time</th>
                  </tr>
                </thead>
                <tbody>
                  {calculationHistory.map((history) => (
                    <tr key={history.id}>
                      <td className="font-mono">{history.objectHeight}</td>
                      <td className="font-mono">{history.imageHeight.toFixed(2)}</td>
                      <td className="font-mono">{history.objectDistance}</td>
                      <td className="font-mono">{history.imageDistance}</td>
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