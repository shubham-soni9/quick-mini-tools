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

interface FocalLengthData {
  objectDistance: number;
  imageDistance: number;
  focalLength: number;
  magnification: number;
  lensType: 'converging' | 'diverging';
  power: number;
}

interface CalculationHistory {
  id: number;
  objectDistance: number;
  imageDistance: number;
  focalLength: number;
  magnification: number;
  timestamp: Date;
}

export default function FocalLengthCalculator() {
  const [focalData, setFocalData] = useState<FocalLengthData>({
    objectDistance: 20,
    imageDistance: 30,
    focalLength: 0,
    magnification: 0,
    lensType: 'converging',
    power: 0
  });

  const [isCalculated, setIsCalculated] = useState(false);
  const [copied, setCopied] = useState<null | 'summary' | 'history'>(null);
  const [activeChart, setActiveChart] = useState<'relationship' | 'magnification' | 'power' | 'comparison'>('relationship');
  const [calculationHistory, setCalculationHistory] = useState<CalculationHistory[]>([]);
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Calculate focal length using the lens formula: 1/f = 1/u + 1/v
  const calculateFocalLength = (objectDistance: number, imageDistance: number): number => {
    if (objectDistance === 0 || imageDistance === 0) return 0;
    
    const focalLength = 1 / (1/objectDistance + 1/imageDistance);
    return Math.round(focalLength * 1000) / 1000; // Round to 3 decimal places
  };

  // Calculate magnification: M = -v/u
  const calculateMagnification = (objectDistance: number, imageDistance: number): number => {
    if (objectDistance === 0) return 0;
    return Math.round((-imageDistance / objectDistance) * 1000) / 1000;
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

  // Process calculation
  const calculateFocal = () => {
    const focalLength = calculateFocalLength(focalData.objectDistance, focalData.imageDistance);
    const magnification = calculateMagnification(focalData.objectDistance, focalData.imageDistance);
    const power = calculatePower(focalLength);
    const lensType = determineLensType(focalLength);

    const newCalculation: CalculationHistory = {
      id: Date.now(),
      objectDistance: focalData.objectDistance,
      imageDistance: focalData.imageDistance,
      focalLength,
      magnification,
      timestamp: new Date()
    };

    setFocalData(prev => ({
      ...prev,
      focalLength,
      magnification,
      power,
      lensType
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
    setFocalData({
      objectDistance: 0,
      imageDistance: 0,
      focalLength: 0,
      magnification: 0,
      lensType: 'converging',
      power: 0
    });
    setIsCalculated(false);
  };

  // Prepare data for charts
  const relationshipData = [
    { distance: 5, focal: calculateFocalLength(5, focalData.imageDistance) },
    { distance: 10, focal: calculateFocalLength(10, focalData.imageDistance) },
    { distance: 15, focal: calculateFocalLength(15, focalData.imageDistance) },
    { distance: 20, focal: calculateFocalLength(20, focalData.imageDistance) },
    { distance: 25, focal: calculateFocalLength(25, focalData.imageDistance) },
    { distance: 30, focal: calculateFocalLength(30, focalData.imageDistance) }
  ];

  const magnificationData = [
    { distance: 5, magnification: calculateMagnification(5, focalData.imageDistance) },
    { distance: 10, magnification: calculateMagnification(10, focalData.imageDistance) },
    { distance: 15, magnification: calculateMagnification(15, focalData.imageDistance) },
    { distance: 20, magnification: calculateMagnification(20, focalData.imageDistance) },
    { distance: 25, magnification: calculateMagnification(25, focalData.imageDistance) },
    { distance: 30, magnification: calculateMagnification(30, focalData.imageDistance) }
  ];

  const powerData = [
    { focal: 0.1, power: calculatePower(0.1) },
    { focal: 0.2, power: calculatePower(0.2) },
    { focal: 0.3, power: calculatePower(0.3) },
    { focal: 0.4, power: calculatePower(0.4) },
    { focal: 0.5, power: calculatePower(0.5) }
  ];

  const comparisonData = [
    { type: 'Converging', count: calculationHistory.filter(h => h.focalLength > 0).length },
    { type: 'Diverging', count: calculationHistory.filter(h => h.focalLength < 0).length }
  ];

  const COLORS = ['#0088FE', '#FF8042', '#FFBB28', '#00C49F'];

  // Custom tooltips
  const RelationshipTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Object Distance: {label} cm</p>
          <p className="text-sm">
            Focal Length: <span className="font-medium">{payload[0].value?.toFixed(3)} cm</span>
          </p>
        </div>
      );
    }
    return null;
  };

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

  return (
    <div className="space-y-3">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            {/* Object and Image Distance - Side by side on larger screens */}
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
                    value={focalData.objectDistance}
                    onChange={(e) => setFocalData({ ...focalData, objectDistance: Number(e.target.value) })}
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
                    value={focalData.imageDistance}
                    onChange={(e) => setFocalData({ ...focalData, imageDistance: Number(e.target.value) })}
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
                  `Object Distance: ${focalData.objectDistance} cm\nImage Distance: ${focalData.imageDistance} cm\nFocal Length: ${focalData.focalLength} cm\nMagnification: ${focalData.magnification}x\nLens Power: ${focalData.power} D`,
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
                  <h4 className="font-semibold text-base-content">Lens Formula:</h4>
                  <p className="text-sm font-mono bg-base-300 p-2 rounded">1/f = 1/u + 1/v</p>
                  <p className="text-xs text-base-content/60">Where: f = focal length, u = object distance, v = image distance</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-base-content">Magnification:</h4>
                  <p className="text-sm font-mono bg-base-300 p-2 rounded">M = -v/u</p>
                  <p className="text-xs text-base-content/60">Where: M = magnification, v = image distance, u = object distance</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-base-content">Lens Power:</h4>
                  <p className="text-sm font-mono bg-base-300 p-2 rounded">P = 1/f</p>
                  <p className="text-xs text-base-content/60">Where: P = power in diopters, f = focal length in meters</p>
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
                onClick={calculateFocal}
                className="btn btn-primary w-full btn-lg"
                disabled={focalData.objectDistance <= 0 || focalData.imageDistance === 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Focal Length
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter object and image distances to calculate focal length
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
                    <span className="text-base-content/70">Focal Length:</span>
                    <span className="font-bold text-lg text-primary">{focalData.focalLength.toFixed(3)} cm</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Magnification:</span>
                    <span className="font-semibold">{focalData.magnification.toFixed(3)}x</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Lens Power:</span>
                    <span className="font-semibold">{focalData.power.toFixed(3)} D</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Lens Type:</span>
                    <span className={`font-semibold ${focalData.lensType === 'converging' ? 'text-success' : 'text-warning'}`}>
                      {focalData.lensType.charAt(0).toUpperCase() + focalData.lensType.slice(1)}
                    </span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Object Distance:</span>
                    <span className="font-semibold">{focalData.objectDistance} cm</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Image Distance:</span>
                    <span className="font-semibold">{focalData.imageDistance} cm</span>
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
                      onClick={() => setActiveChart('relationship')}
                      className={`btn btn-xs ${activeChart === 'relationship' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Relationship
                    </button>
                    <button
                      onClick={() => setActiveChart('magnification')}
                      className={`btn btn-xs ${activeChart === 'magnification' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Magnification
                    </button>
                    <button
                      onClick={() => setActiveChart('power')}
                      className={`btn btn-xs ${activeChart === 'power' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Power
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
                  {activeChart === 'relationship' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={relationshipData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="distance" />
                        <YAxis />
                        <Tooltip content={<RelationshipTooltip />} />
                        <Line type="monotone" dataKey="focal" stroke="#0088FE" strokeWidth={2} />
                        <Legend />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'magnification' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={magnificationData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="distance" />
                        <YAxis />
                        <Tooltip content={<MagnificationTooltip />} />
                        <Bar dataKey="magnification" fill="#FF8042" />
                        <Legend />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'power' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={powerData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="focal" />
                        <YAxis />
                        <Tooltip />
                        <Area type="monotone" dataKey="power" stroke="#00C49F" fill="#00C49F" />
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
                    `Object: ${h.objectDistance}cm, Image: ${h.imageDistance}cm, Focal: ${h.focalLength}cm, Magnification: ${h.magnification}x`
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
                    <th>Focal (cm)</th>
                    <th>Magnification</th>
                    <th>Time</th>
                  </tr>
                </thead>
                <tbody>
                  {calculationHistory.map((history) => (
                    <tr key={history.id}>
                      <td className="font-mono">{history.objectDistance}</td>
                      <td className="font-mono">{history.imageDistance}</td>
                      <td className="font-mono">{history.focalLength.toFixed(3)}</td>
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