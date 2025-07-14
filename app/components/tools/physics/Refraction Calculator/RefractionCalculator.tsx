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

interface RefractionData {
  incidentAngle: number;
  refractiveIndex1: number;
  refractiveIndex2: number;
  refractedAngle: number;
  criticalAngle: number;
  totalInternalReflection: boolean;
  deviationAngle: number;
  medium1: string;
  medium2: string;
}

interface CalculationHistory {
  id: number;
  incidentAngle: number;
  refractiveIndex1: number;
  refractiveIndex2: number;
  refractedAngle: number;
  timestamp: Date;
}

const COMMON_MEDIA = {
  'Air': 1.0003,
  'Water': 1.333,
  'Glass (Crown)': 1.52,
  'Glass (Flint)': 1.66,
  'Diamond': 2.42,
  'Ice': 1.31,
  'Ethanol': 1.36,
  'Glycerin': 1.47,
  'Quartz': 1.54,
  'Zircon': 1.92
};

export default function RefractionCalculator() {
  const [refractionData, setRefractionData] = useState<RefractionData>({
    incidentAngle: 30,
    refractiveIndex1: 1.0003,
    refractiveIndex2: 1.333,
    refractedAngle: 0,
    criticalAngle: 0,
    totalInternalReflection: false,
    deviationAngle: 0,
    medium1: 'Air',
    medium2: 'Water'
  });

  const [isCalculated, setIsCalculated] = useState(false);
  const [copied, setCopied] = useState<null | 'summary' | 'history'>(null);
  const [activeChart, setActiveChart] = useState<'snells' | 'critical' | 'deviation' | 'comparison'>('snells');
  const [calculationHistory, setCalculationHistory] = useState<CalculationHistory[]>([]);
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Calculate refracted angle using Snell's law: n1 * sin(θ1) = n2 * sin(θ2)
  const calculateRefractedAngle = (incidentAngle: number, n1: number, n2: number): number => {
    const incidentRadians = (incidentAngle * Math.PI) / 180;
    const sinIncident = Math.sin(incidentRadians);
    const sinRefracted = (n1 * sinIncident) / n2;
    
    // Check for total internal reflection
    if (Math.abs(sinRefracted) > 1) {
      return 0; // Total internal reflection
    }
    
    const refractedRadians = Math.asin(sinRefracted);
    return Math.round((refractedRadians * 180) / Math.PI * 1000) / 1000;
  };

  // Calculate critical angle: θc = arcsin(n2/n1)
  const calculateCriticalAngle = (n1: number, n2: number): number => {
    if (n1 <= n2) return 0; // No critical angle when n1 ≤ n2
    
    const criticalRadians = Math.asin(n2 / n1);
    return Math.round((criticalRadians * 180) / Math.PI * 1000) / 1000;
  };

  // Calculate deviation angle: δ = θ1 - θ2
  const calculateDeviationAngle = (incidentAngle: number, refractedAngle: number): number => {
    return Math.round((incidentAngle - refractedAngle) * 1000) / 1000;
  };

  // Check for total internal reflection
  const checkTotalInternalReflection = (incidentAngle: number, criticalAngle: number): boolean => {
    return incidentAngle > criticalAngle && criticalAngle > 0;
  };

  // Process calculation
  const calculateRefraction = () => {
    const refractedAngle = calculateRefractedAngle(
      refractionData.incidentAngle,
      refractionData.refractiveIndex1,
      refractionData.refractiveIndex2
    );
    
    const criticalAngle = calculateCriticalAngle(
      refractionData.refractiveIndex1,
      refractionData.refractiveIndex2
    );
    
    const deviationAngle = calculateDeviationAngle(refractionData.incidentAngle, refractedAngle);
    const totalInternalReflection = checkTotalInternalReflection(refractionData.incidentAngle, criticalAngle);

    const newCalculation: CalculationHistory = {
      id: Date.now(),
      incidentAngle: refractionData.incidentAngle,
      refractiveIndex1: refractionData.refractiveIndex1,
      refractiveIndex2: refractionData.refractiveIndex2,
      refractedAngle,
      timestamp: new Date()
    };

    setRefractionData(prev => ({
      ...prev,
      refractedAngle,
      criticalAngle,
      totalInternalReflection,
      deviationAngle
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
    setRefractionData({
      incidentAngle: 0,
      refractiveIndex1: 1.0003,
      refractiveIndex2: 1.333,
      refractedAngle: 0,
      criticalAngle: 0,
      totalInternalReflection: false,
      deviationAngle: 0,
      medium1: 'Air',
      medium2: 'Water'
    });
    setIsCalculated(false);
  };

  // Update refractive indices when media change
  const updateRefractiveIndices = (medium1: string, medium2: string) => {
    setRefractionData(prev => ({
      ...prev,
      medium1,
      medium2,
      refractiveIndex1: COMMON_MEDIA[medium1 as keyof typeof COMMON_MEDIA] || 1.0003,
      refractiveIndex2: COMMON_MEDIA[medium2 as keyof typeof COMMON_MEDIA] || 1.333
    }));
  };

  // Prepare data for charts
  const snellsData = Array.from({ length: 18 }, (_, i) => {
    const angle = (i + 1) * 5;
    return {
      incident: angle,
      refracted: calculateRefractedAngle(angle, refractionData.refractiveIndex1, refractionData.refractiveIndex2)
    };
  });

  const criticalData = Object.entries(COMMON_MEDIA).map(([medium, n]) => ({
    medium,
    criticalAngle: calculateCriticalAngle(1.52, n) // Using glass as reference
  }));

  const deviationData = Array.from({ length: 18 }, (_, i) => {
    const angle = (i + 1) * 5;
    const refracted = calculateRefractedAngle(angle, refractionData.refractiveIndex1, refractionData.refractiveIndex2);
    return {
      incident: angle,
      deviation: calculateDeviationAngle(angle, refracted)
    };
  });

  const comparisonData = [
    { type: 'Normal Refraction', count: calculationHistory.filter(h => h.refractedAngle > 0).length },
    { type: 'Total Internal Reflection', count: calculationHistory.filter(h => h.refractedAngle === 0).length }
  ];

  const COLORS = ['#0088FE', '#FF8042', '#FFBB28', '#00C49F'];

  // Custom tooltips
  const SnellsTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Incident Angle: {label}°</p>
          <p className="text-sm">
            Refracted Angle: <span className="font-medium">{payload[0].value?.toFixed(2)}°</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const CriticalTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Medium: {label}</p>
          <p className="text-sm">
            Critical Angle: <span className="font-medium">{payload[0].value?.toFixed(2)}°</span>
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
            {/* Incident Angle */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Incident Angle (degrees)</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={refractionData.incidentAngle}
                onChange={(e) => setRefractionData({ ...refractionData, incidentAngle: Number(e.target.value) })}
                placeholder="Enter incident angle"
                className="input input-bordered w-full"
                min="0"
                max="90"
                step="0.1"
              />
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Angle of incidence (θ₁) in degrees
                </span>
              </div>
            </div>

            {/* Medium Selection */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Medium 1 */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Medium 1 (Incident)</span>
                  </label>
                  <select
                    value={refractionData.medium1}
                    onChange={(e) => updateRefractiveIndices(e.target.value, refractionData.medium2)}
                    className="select select-bordered w-full"
                  >
                    {Object.keys(COMMON_MEDIA).map(medium => (
                      <option key={medium} value={medium}>{medium}</option>
                    ))}
                  </select>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Refractive Index: {refractionData.refractiveIndex1}
                    </span>
                  </div>
                </div>
              </div>

              {/* Medium 2 */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Medium 2 (Refracted)</span>
                  </label>
                  <select
                    value={refractionData.medium2}
                    onChange={(e) => updateRefractiveIndices(refractionData.medium1, e.target.value)}
                    className="select select-bordered w-full"
                  >
                    {Object.keys(COMMON_MEDIA).map(medium => (
                      <option key={medium} value={medium}>{medium}</option>
                    ))}
                  </select>
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Refractive Index: {refractionData.refractiveIndex2}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Custom Refractive Indices */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Custom n₁</span>
                  </label>
                  <input
                    type="number"
                    value={refractionData.refractiveIndex1}
                    onChange={(e) => setRefractionData({ ...refractionData, refractiveIndex1: Number(e.target.value) })}
                    placeholder="Enter refractive index"
                    className="input input-bordered w-full"
                    min="1"
                    step="0.001"
                  />
                </div>
              </div>
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Custom n₂</span>
                  </label>
                  <input
                    type="number"
                    value={refractionData.refractiveIndex2}
                    onChange={(e) => setRefractionData({ ...refractionData, refractiveIndex2: Number(e.target.value) })}
                    placeholder="Enter refractive index"
                    className="input input-bordered w-full"
                    min="1"
                    step="0.001"
                  />
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Incident Angle: ${refractionData.incidentAngle}°\nMedium 1 (${refractionData.medium1}): n₁ = ${refractionData.refractiveIndex1}\nMedium 2 (${refractionData.medium2}): n₂ = ${refractionData.refractiveIndex2}\nRefracted Angle: ${refractionData.refractedAngle}°\nCritical Angle: ${refractionData.criticalAngle}°\nDeviation: ${refractionData.deviationAngle}°\nTotal Internal Reflection: ${refractionData.totalInternalReflection ? 'Yes' : 'No'}`,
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
                  <h4 className="font-semibold text-base-content">Snell's Law:</h4>
                  <p className="text-sm font-mono bg-base-300 p-2 rounded">n₁ × sin(θ₁) = n₂ × sin(θ₂)</p>
                  <p className="text-xs text-base-content/60">Where: n = refractive index, θ = angle</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-base-content">Critical Angle:</h4>
                  <p className="text-sm font-mono bg-base-300 p-2 rounded">θc = arcsin(n₂/n₁)</p>
                  <p className="text-xs text-base-content/60">Only when n₁ &gt; n₂</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-base-content">Deviation Angle:</h4>
                  <p className="text-sm font-mono bg-base-300 p-2 rounded">δ = θ₁ - θ₂</p>
                  <p className="text-xs text-base-content/60">Where: δ = deviation, θ₁ = incident, θ₂ = refracted</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-base-content">Total Internal Reflection:</h4>
                  <p className="text-xs text-base-content/60">Occurs when θ₁ &gt; θc and n₁ &gt; n₂</p>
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
                onClick={calculateRefraction}
                className="btn btn-primary w-full btn-lg"
                disabled={refractionData.incidentAngle <= 0 || refractionData.refractiveIndex1 <= 0 || refractionData.refractiveIndex2 <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Refraction
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter incident angle and select media to calculate refraction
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
                    <span className="text-base-content/70">Refracted Angle:</span>
                    <span className="font-bold text-lg text-primary">{refractionData.refractedAngle.toFixed(3)}°</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Critical Angle:</span>
                    <span className="font-semibold">{refractionData.criticalAngle.toFixed(3)}°</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Deviation Angle:</span>
                    <span className="font-semibold">{refractionData.deviationAngle.toFixed(3)}°</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Internal Reflection:</span>
                    <span className={`font-semibold ${refractionData.totalInternalReflection ? 'text-warning' : 'text-success'}`}>
                      {refractionData.totalInternalReflection ? 'Yes' : 'No'}
                    </span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Incident Angle:</span>
                    <span className="font-semibold">{refractionData.incidentAngle}°</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">n₁ ({refractionData.medium1}):</span>
                    <span className="font-semibold">{refractionData.refractiveIndex1}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">n₂ ({refractionData.medium2}):</span>
                    <span className="font-semibold">{refractionData.refractiveIndex2}</span>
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
                      onClick={() => setActiveChart('snells')}
                      className={`btn btn-xs ${activeChart === 'snells' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Snell's Law
                    </button>
                    <button
                      onClick={() => setActiveChart('critical')}
                      className={`btn btn-xs ${activeChart === 'critical' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Critical
                    </button>
                    <button
                      onClick={() => setActiveChart('deviation')}
                      className={`btn btn-xs ${activeChart === 'deviation' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Deviation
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
                  {activeChart === 'snells' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={snellsData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="incident" />
                        <YAxis />
                        <Tooltip content={<SnellsTooltip />} />
                        <Line type="monotone" dataKey="refracted" stroke="#0088FE" strokeWidth={2} />
                        <Legend />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'critical' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={criticalData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="medium" />
                        <YAxis />
                        <Tooltip content={<CriticalTooltip />} />
                        <Bar dataKey="criticalAngle" fill="#FF8042" />
                        <Legend />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'deviation' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={deviationData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="incident" />
                        <YAxis />
                        <Tooltip />
                        <Area type="monotone" dataKey="deviation" stroke="#00C49F" fill="#00C49F" />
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
                    `Incident: ${h.incidentAngle}°, n₁: ${h.refractiveIndex1}, n₂: ${h.refractiveIndex2}, Refracted: ${h.refractedAngle}°`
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
                    <th>Incident (°)</th>
                    <th>n₁</th>
                    <th>n₂</th>
                    <th>Refracted (°)</th>
                    <th>Time</th>
                  </tr>
                </thead>
                <tbody>
                  {calculationHistory.map((history) => (
                    <tr key={history.id}>
                      <td className="font-mono">{history.incidentAngle}</td>
                      <td className="font-mono">{history.refractiveIndex1}</td>
                      <td className="font-mono">{history.refractiveIndex2}</td>
                      <td className="font-mono">{history.refractedAngle.toFixed(3)}</td>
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