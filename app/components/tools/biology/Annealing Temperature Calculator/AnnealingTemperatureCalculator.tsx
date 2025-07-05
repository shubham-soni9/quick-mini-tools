"use client";

import { useState, useEffect } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  ZAxis
} from 'recharts';

interface AnnealingParams {
  primerLength: number;
  gcContent: number;
  saltConcentration: number;
  primerConcentration: number;
  calculatedTemperature: number;
  optimalRange: {
    min: number;
    max: number;
  };
  meltingTemperature: number;
}

interface OptimizationData {
  length: number;
  temperature: number;
  efficiency: number;
}

export default function AnnealingTemperatureCalculator() {
  const [params, setParams] = useState<AnnealingParams>({
    primerLength: 20,
    gcContent: 50,
    saltConcentration: 50,
    primerConcentration: 0.5,
    calculatedTemperature: 0,
    optimalRange: { min: 0, max: 0 },
    meltingTemperature: 0
  });

  const [optimizationData, setOptimizationData] = useState<OptimizationData[]>([]);
  const [isCalculated, setIsCalculated] = useState(false);
  const [activeChart, setActiveChart] = useState<'optimization' | 'gcEffect' | 'saltEffect' | 'lengthEffect'>('optimization');
  const [copied, setCopied] = useState<null | 'summary' | 'optimization'>(null);

  // Calculate melting temperature using Wallace rule
  const calculateMeltingTemp = (length: number, gcContent: number): number => {
    return 2 * (length) + 4 * (gcContent);
  };

  // Calculate optimal annealing temperature
  const calculateAnnealingTemp = (meltingTemp: number, saltConc: number, primerConc: number): number => {
    // Salt correction: +0.41°C per 1% increase in monovalent cation concentration
    const saltCorrection = (saltConc - 50) * 0.41;
    
    // Primer concentration correction: -1°C per 10-fold increase in concentration
    const concCorrection = Math.log10(primerConc / 0.5) * -1;
    
    // Optimal annealing temperature is typically 3-5°C below melting temperature
    const baseAnnealing = meltingTemp - 4;
    
    return Math.round((baseAnnealing + saltCorrection + concCorrection) * 10) / 10;
  };

  // Calculate optimal range
  const calculateOptimalRange = (annealingTemp: number): { min: number; max: number } => {
    return {
      min: Math.round((annealingTemp - 2) * 10) / 10,
      max: Math.round((annealingTemp + 2) * 10) / 10
    };
  };

  // Generate optimization data
  const generateOptimizationData = (): OptimizationData[] => {
    const data: OptimizationData[] = [];
    
    // Generate data for different primer lengths
    for (let length = 15; length <= 30; length++) {
      const meltingTemp = calculateMeltingTemp(length, params.gcContent);
      const annealingTemp = calculateAnnealingTemp(meltingTemp, params.saltConcentration, params.primerConcentration);
      
      // Calculate efficiency based on optimal conditions
      const optimalTemp = 60; // Optimal annealing temperature
      const efficiency = Math.max(0, 100 - Math.abs(annealingTemp - optimalTemp) * 2);
      
      data.push({
        length,
        temperature: Math.round(annealingTemp * 10) / 10,
        efficiency: Math.round(efficiency * 10) / 10
      });
    }
    
    return data;
  };

  // Generate GC content effect data
  const generateGCEffectData = () => {
    const data = [];
    for (let gc = 30; gc <= 70; gc += 5) {
      const meltingTemp = calculateMeltingTemp(params.primerLength, gc);
      const annealingTemp = calculateAnnealingTemp(meltingTemp, params.saltConcentration, params.primerConcentration);
      data.push({
        gcContent: gc,
        meltingTemp: Math.round(meltingTemp * 10) / 10,
        annealingTemp: Math.round(annealingTemp * 10) / 10
      });
    }
    return data;
  };

  // Generate salt concentration effect data
  const generateSaltEffectData = () => {
    const data = [];
    for (let salt = 0; salt <= 100; salt += 5) {
      const meltingTemp = calculateMeltingTemp(params.primerLength, params.gcContent);
      const annealingTemp = calculateAnnealingTemp(meltingTemp, salt, params.primerConcentration);
      data.push({
        saltConcentration: salt,
        annealingTemp: Math.round(annealingTemp * 10) / 10
      });
    }
    return data;
  };

  // Generate primer length effect data
  const generateLengthEffectData = () => {
    const data = [];
    for (let length = 15; length <= 35; length++) {
      const meltingTemp = calculateMeltingTemp(length, params.gcContent);
      const annealingTemp = calculateAnnealingTemp(meltingTemp, params.saltConcentration, params.primerConcentration);
      data.push({
        length,
        meltingTemp: Math.round(meltingTemp * 10) / 10,
        annealingTemp: Math.round(annealingTemp * 10) / 10
      });
    }
    return data;
  };

  // Calculate annealing temperature
  const calculateAnnealing = () => {
    const meltingTemp = calculateMeltingTemp(params.primerLength, params.gcContent);
    const annealingTemp = calculateAnnealingTemp(meltingTemp, params.saltConcentration, params.primerConcentration);
    const optimalRange = calculateOptimalRange(annealingTemp);
    const optimizationData = generateOptimizationData();

    setParams(prev => ({
      ...prev,
      calculatedTemperature: annealingTemp,
      optimalRange,
      meltingTemperature: meltingTemp
    }));

    setOptimizationData(optimizationData);
    setIsCalculated(true);
  };

  // Copy to clipboard
  const copyToClipboard = (content: string, type: 'summary' | 'optimization') => {
    navigator.clipboard.writeText(content);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  // Clear all
  const clearAll = () => {
    setParams({
      primerLength: 20,
      gcContent: 50,
      saltConcentration: 50,
      primerConcentration: 0.5,
      calculatedTemperature: 0,
      optimalRange: { min: 0, max: 0 },
      meltingTemperature: 0
    });
    setOptimizationData([]);
    setIsCalculated(false);
  };

  // Custom tooltips
  const OptimizationTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Primer Length: {label} bp</p>
          <p className="text-sm">
            Annealing Temp: <span className="font-medium">{payload[0].value}°C</span>
          </p>
          <p className="text-sm">
            Efficiency: <span className="font-medium">{payload[1].value}%</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const GCEffectTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">GC Content: {label}%</p>
          <p className="text-sm">
            Melting Temp: <span className="font-medium">{payload[0].value}°C</span>
          </p>
          <p className="text-sm">
            Annealing Temp: <span className="font-medium">{payload[1].value}°C</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const SaltEffectTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Salt Concentration: {label} mM</p>
          <p className="text-sm">
            Annealing Temp: <span className="font-medium">{payload[0].value}°C</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const LengthEffectTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Primer Length: {label} bp</p>
          <p className="text-sm">
            Melting Temp: <span className="font-medium">{payload[0].value}°C</span>
          </p>
          <p className="text-sm">
            Annealing Temp: <span className="font-medium">{payload[1].value}°C</span>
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
            {/* Primer Length and GC Content - Side by side */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Primer Length */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Primer Length (bp)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={params.primerLength}
                    onChange={(e) => setParams({ ...params, primerLength: Number(e.target.value) })}
                    placeholder="Enter primer length"
                    className="input input-bordered w-full"
                    min="15"
                    max="35"
                    step="1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Length of the primer in base pairs (15-35 bp)
                    </span>
                  </div>
                </div>
              </div>

              {/* GC Content */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">GC Content (%)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={params.gcContent}
                    onChange={(e) => setParams({ ...params, gcContent: Number(e.target.value) })}
                    placeholder="Enter GC content"
                    className="input input-bordered w-full"
                    min="20"
                    max="80"
                    step="1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Percentage of G+C bases in the primer
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Salt Concentration and Primer Concentration */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Salt Concentration */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Salt Concentration (mM)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={params.saltConcentration}
                    onChange={(e) => setParams({ ...params, saltConcentration: Number(e.target.value) })}
                    placeholder="Enter salt concentration"
                    className="input input-bordered w-full"
                    min="0"
                    max="200"
                    step="5"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Monovalent cation concentration in mM
                    </span>
                  </div>
                </div>
              </div>

              {/* Primer Concentration */}
              <div className="w-full lg:w-1/2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Primer Concentration (μM)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={params.primerConcentration}
                    onChange={(e) => setParams({ ...params, primerConcentration: Number(e.target.value) })}
                    placeholder="Enter primer concentration"
                    className="input input-bordered w-full"
                    min="0.1"
                    max="2.0"
                    step="0.1"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Concentration of each primer in μM
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => copyToClipboard(
                  `Primer Length: ${params.primerLength} bp\nGC Content: ${params.gcContent}%\nAnnealing Temperature: ${params.calculatedTemperature}°C\nOptimal Range: ${params.optimalRange.min}°C - ${params.optimalRange.max}°C\nMelting Temperature: ${params.meltingTemperature}°C`,
                  'summary'
                )}
                disabled={params.calculatedTemperature === 0}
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
          </div>
        </div>

        {/* Results Section - Right Side */}
        <div className="space-y-3">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button
                onClick={calculateAnnealing}
                className="btn btn-primary w-full btn-lg"
                disabled={params.primerLength < 15 || params.primerLength > 35 || params.gcContent < 20 || params.gcContent > 80}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Annealing Temperature
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter primer parameters and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Results Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Annealing Temperature Results</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Optimal Annealing Temperature:</span>
                    <span className="font-bold text-lg text-primary">{params.calculatedTemperature}°C</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Optimal Range:</span>
                    <span className="font-semibold">{params.optimalRange.min}°C - {params.optimalRange.max}°C</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Melting Temperature:</span>
                    <span className="font-semibold">{params.meltingTemperature}°C</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Primer Length:</span>
                    <span className="font-semibold">{params.primerLength} bp</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">GC Content:</span>
                    <span className="font-semibold">{params.gcContent}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Salt Concentration:</span>
                    <span className="font-semibold">{params.saltConcentration} mM</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Primer Concentration:</span>
                    <span className="font-semibold">{params.primerConcentration} μM</span>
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
                      onClick={() => setActiveChart('optimization')}
                      className={`btn btn-xs ${activeChart === 'optimization' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Optimization
                    </button>
                    <button
                      onClick={() => setActiveChart('gcEffect')}
                      className={`btn btn-xs ${activeChart === 'gcEffect' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      GC Effect
                    </button>
                    <button
                      onClick={() => setActiveChart('saltEffect')}
                      className={`btn btn-xs ${activeChart === 'saltEffect' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Salt Effect
                    </button>
                    <button
                      onClick={() => setActiveChart('lengthEffect')}
                      className={`btn btn-xs ${activeChart === 'lengthEffect' ? 'btn-primary' : 'btn-ghost'}`}
                    >
                      Length Effect
                    </button>
                  </div>
                </div>
                
                <div className="h-64">
                  {activeChart === 'optimization' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <ScatterChart
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="length" name="Primer Length" unit="bp" />
                        <YAxis dataKey="temperature" name="Annealing Temperature" unit="°C" />
                        <ZAxis dataKey="efficiency" range={[60, 400]} />
                        <Tooltip content={<OptimizationTooltip />} />
                        <Legend />
                        <Scatter name="Optimization" data={optimizationData} fill="#8884d8" />
                      </ScatterChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'gcEffect' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={generateGCEffectData()}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="gcContent" />
                        <YAxis />
                        <Tooltip content={<GCEffectTooltip />} />
                        <Legend />
                        <Line type="monotone" dataKey="meltingTemp" stroke="#8884d8" name="Melting Temperature" />
                        <Line type="monotone" dataKey="annealingTemp" stroke="#82ca9d" name="Annealing Temperature" />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'saltEffect' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={generateSaltEffectData()}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="saltConcentration" />
                        <YAxis />
                        <Tooltip content={<SaltEffectTooltip />} />
                        <Legend />
                        <Line type="monotone" dataKey="annealingTemp" stroke="#8884d8" strokeWidth={2} />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                  
                  {activeChart === 'lengthEffect' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={generateLengthEffectData()}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="length" />
                        <YAxis />
                        <Tooltip content={<LengthEffectTooltip />} />
                        <Legend />
                        <Line type="monotone" dataKey="meltingTemp" stroke="#8884d8" name="Melting Temperature" />
                        <Line type="monotone" dataKey="annealingTemp" stroke="#82ca9d" name="Annealing Temperature" />
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Quick Actions - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Quick Actions</h3>
                <div className="space-y-2">
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => copyToClipboard(
                        optimizationData.map(row => 
                          `Length ${row.length}bp: ${row.temperature}°C (Efficiency: ${row.efficiency}%)`
                        ).join('\n'),
                        'optimization'
                      )}
                      disabled={optimizationData.length === 0}
                      className="btn btn-outline btn-sm"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      Copy Optimization Data
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Optimization Table */}
      {isCalculated && optimizationData.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Primer Length Optimization</h3>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Primer Length (bp)</th>
                    <th>Annealing Temperature (°C)</th>
                    <th>Efficiency (%)</th>
                    <th>Recommendation</th>
                  </tr>
                </thead>
                <tbody>
                  {optimizationData.map((row) => (
                    <tr key={row.length}>
                      <td className="font-mono">{row.length}</td>
                      <td className="font-mono">{row.temperature}</td>
                      <td className="font-mono">{row.efficiency}</td>
                      <td>
                        {row.efficiency >= 90 ? (
                          <span className="badge badge-success">Excellent</span>
                        ) : row.efficiency >= 80 ? (
                          <span className="badge badge-warning">Good</span>
                        ) : (
                          <span className="badge badge-error">Poor</span>
                        )}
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
