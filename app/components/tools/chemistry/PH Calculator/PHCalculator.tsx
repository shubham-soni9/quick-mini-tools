"use client";

import { useState } from 'react';
import { getToolById } from "@/app/components/tools-categories";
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
  ResponsiveContainer
} from 'recharts';

interface PHData {
  hConcentration: number;
  ka: number;
  concentration: number;
  ph: number;
  poh: number;
  ohConcentration: number;
  isAcidic: boolean;
  isBasic: boolean;
  isNeutral: boolean;
}

export default function PHCalculator() {
  const [phData, setPhData] = useState<PHData>({
    hConcentration: 0,
    ka: 0,
    concentration: 0,
    ph: 0,
    poh: 0,
    ohConcentration: 0,
    isAcidic: false,
    isBasic: false,
    isNeutral: false
  });

  const [calculationMethod, setCalculationMethod] = useState<'hconcentration' | 'ka'>('hconcentration');
  const [isCalculated, setIsCalculated] = useState(false);
  const [copied, setCopied] = useState(false);

  // Calculate pH from H+ concentration
  const calculatePHFromHConcentration = (hConcentration: number): number => {
    return -Math.log10(hConcentration);
  };

  // Calculate pH from Ka and concentration (weak acid)
  const calculatePHFromKa = (ka: number, concentration: number): number => {
    const hConcentration = Math.sqrt(ka * concentration);
    return -Math.log10(hConcentration);
  };

  // Calculate pH
  const calculatePH = () => {
    let ph = 0;
    let hConcentration = phData.hConcentration;

    if (calculationMethod === 'hconcentration') {
      if (phData.hConcentration <= 0) return;
      ph = calculatePHFromHConcentration(phData.hConcentration);
    } else {
      if (phData.ka <= 0 || phData.concentration <= 0) return;
      ph = calculatePHFromKa(phData.ka, phData.concentration);
      hConcentration = Math.pow(10, -ph);
    }

    const poh = 14 - ph;
    const ohConcentration = Math.pow(10, -poh);
    const isAcidic = ph < 7;
    const isBasic = ph > 7;
    const isNeutral = Math.abs(ph - 7) < 0.01;

    setPhData(prev => ({
      ...prev,
      ph: Math.round(ph * 1000) / 1000, // 3 decimal places
      poh: Math.round(poh * 1000) / 1000,
      ohConcentration: Math.round(ohConcentration * 1e15) / 1e15, // Scientific notation precision
      hConcentration: Math.round(hConcentration * 1e15) / 1e15,
      isAcidic,
      isBasic,
      isNeutral
    }));
    setIsCalculated(true);
  };

  // Clear all data
  const clearAll = () => {
    setPhData({
      hConcentration: 0,
      ka: 0,
      concentration: 0,
      ph: 0,
      poh: 0,
      ohConcentration: 0,
      isAcidic: false,
      isBasic: false,
      isNeutral: false
    });
    setIsCalculated(false);
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    const content = `pH: ${phData.ph}
pOH: ${phData.poh}
[H⁺]: ${phData.hConcentration.toExponential(3)} M
[OH⁻]: ${phData.ohConcentration.toExponential(3)} M
Solution: ${phData.isAcidic ? 'Acidic' : phData.isBasic ? 'Basic' : 'Neutral'}`;
    
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };

  // Chart data for pH scale
  const phScaleData = [
    { ph: 0, type: 'Strong Acid', color: '#FF0000' },
    { ph: 3, type: 'Weak Acid', color: '#FF6666' },
    { ph: 6, type: 'Very Weak Acid', color: '#FFCCCC' },
    { ph: 7, type: 'Neutral', color: '#FFFFFF' },
    { ph: 8, type: 'Very Weak Base', color: '#CCCCFF' },
    { ph: 11, type: 'Weak Base', color: '#6666FF' },
    { ph: 14, type: 'Strong Base', color: '#0000FF' }
  ];

  // Chart data for concentration comparison
  const concentrationData = [
    { ion: 'H⁺', concentration: phData.hConcentration, color: '#FF6B6B' },
    { ion: 'OH⁻', concentration: phData.ohConcentration, color: '#4ECDC4' }
  ];

  const tool = getToolById("ph-calculator");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-base-content">{tool?.name}</h1>
        <p className="text-base-content/60 max-w-2xl mx-auto">
          {tool?.description}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Input Section - Left Side */}
        <div className="lg:col-span-2">
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body space-y-4">
              <h3 className="card-title text-base">pH Calculation</h3>
              
              {/* Calculation Method */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Calculation Method</span>
                </label>
                <div className="flex gap-2">
                  <label className="label cursor-pointer">
                    <input
                      type="radio"
                      name="method"
                      className="radio radio-primary"
                      checked={calculationMethod === 'hconcentration'}
                      onChange={() => setCalculationMethod('hconcentration')}
                    />
                    <span className="label-text ml-2">H⁺ Concentration</span>
                  </label>
                  <label className="label cursor-pointer">
                    <input
                      type="radio"
                      name="method"
                      className="radio radio-primary"
                      checked={calculationMethod === 'ka'}
                      onChange={() => setCalculationMethod('ka')}
                    />
                    <span className="label-text ml-2">Ka & Concentration</span>
                  </label>
                </div>
              </div>

              {/* H+ Concentration Input */}
              {calculationMethod === 'hconcentration' && (
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">H⁺ Concentration (M)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={phData.hConcentration || ''}
                    onChange={(e) => setPhData({ ...phData, hConcentration: Number(e.target.value) })}
                    placeholder="e.g., 0.001"
                    className="input input-bordered w-full"
                    min="0"
                    step="0.000001"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Hydrogen ion concentration in moles per liter
                    </span>
                  </div>
                </div>
              )}

              {/* Ka and Concentration Inputs */}
              {calculationMethod === 'ka' && (
                <div className="space-y-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Acid Dissociation Constant (Ka)</span>
                      <span className="label-text-alt text-base-content/60">Required</span>
                    </label>
                    <input
                      type="number"
                      value={phData.ka || ''}
                      onChange={(e) => setPhData({ ...phData, ka: Number(e.target.value) })}
                      placeholder="e.g., 1.8e-5"
                      className="input input-bordered w-full"
                      min="0"
                      step="0.000001"
                    />
                    <div className="mt-2 text-sm text-base-content/50">
                      <span className="block sm:inline">
                        Acid dissociation constant
                      </span>
                    </div>
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Initial Concentration (M)</span>
                      <span className="label-text-alt text-base-content/60">Required</span>
                    </label>
                    <input
                      type="number"
                      value={phData.concentration || ''}
                      onChange={(e) => setPhData({ ...phData, concentration: Number(e.target.value) })}
                      placeholder="e.g., 0.1"
                      className="input input-bordered w-full"
                      min="0"
                      step="0.001"
                    />
                    <div className="mt-2 text-sm text-base-content/50">
                      <span className="block sm:inline">
                        Initial concentration of the weak acid
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Common Examples */}
              <div className="space-y-2">
                <h4 className="font-medium text-sm">Common Examples:</h4>
                <div className="flex flex-wrap gap-2">
                  {calculationMethod === 'hconcentration' ? (
                    <>
                      <button
                        onClick={() => setPhData({ ...phData, hConcentration: 0.001 })}
                        className="btn btn-outline btn-xs"
                      >
                        [H⁺] = 0.001 M
                      </button>
                      <button
                        onClick={() => setPhData({ ...phData, hConcentration: 0.0001 })}
                        className="btn btn-outline btn-xs"
                      >
                        [H⁺] = 0.0001 M
                      </button>
                      <button
                        onClick={() => setPhData({ ...phData, hConcentration: 0.00001 })}
                        className="btn btn-outline btn-xs"
                      >
                        [H⁺] = 0.00001 M
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => setPhData({ ...phData, ka: 1.8e-5, concentration: 0.1 })}
                        className="btn btn-outline btn-xs"
                      >
                        Acetic Acid
                      </button>
                      <button
                        onClick={() => setPhData({ ...phData, ka: 6.3e-5, concentration: 0.05 })}
                        className="btn btn-outline btn-xs"
                      >
                        Nitrous Acid
                      </button>
                      <button
                        onClick={() => setPhData({ ...phData, ka: 4.5e-4, concentration: 0.2 })}
                        className="btn btn-outline btn-xs"
                      >
                        Formic Acid
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex justify-end gap-2">
                <button
                  onClick={copyToClipboard}
                  disabled={!isCalculated}
                  className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  <span>{copied ? 'Copied!' : 'Copy Results'}</span>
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
        </div>

        {/* Results Section - Right Side */}
        <div className="space-y-3">
          {/* Calculate Button */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <button
                onClick={calculatePH}
                className="btn btn-primary w-full btn-lg"
                disabled={
                  (calculationMethod === 'hconcentration' && phData.hConcentration <= 0) ||
                  (calculationMethod === 'ka' && (phData.ka <= 0 || phData.concentration <= 0))
                }
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate pH
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter values and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* pH Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">pH Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">pH:</span>
                    <span className="font-bold text-lg text-primary">{phData.ph}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">pOH:</span>
                    <span className="font-semibold text-info">{phData.poh}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">[H⁺]:</span>
                    <span className="font-semibold text-error">{phData.hConcentration.toExponential(3)} M</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">[OH⁻]:</span>
                    <span className="font-semibold text-success">{phData.ohConcentration.toExponential(3)} M</span>
                  </div>
                  <div className="divider"></div>
                  <div className="text-center">
                    <span className={`badge badge-lg ${phData.isAcidic ? 'badge-error' : phData.isBasic ? 'badge-info' : 'badge-neutral'}`}>
                      {phData.isAcidic ? 'Acidic' : phData.isBasic ? 'Basic' : 'Neutral'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Charts Section */}
      {isCalculated && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* pH Scale Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">pH Scale</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={phScaleData} layout="horizontal">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" domain={[0, 14]} />
                    <YAxis dataKey="type" type="category" width={100} />
                    <Tooltip formatter={(value) => [`pH ${value}`, 'pH']} />
                    <Bar dataKey="ph" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              {/* Current pH indicator */}
              <div className="mt-4 text-center">
                <div className="text-sm text-base-content/70">Your solution:</div>
                <div className="text-lg font-bold" style={{ color: phData.isAcidic ? '#FF6B6B' : phData.isBasic ? '#4ECDC4' : '#666' }}>
                  pH {phData.ph}
                </div>
              </div>
            </div>
          </div>

          {/* Concentration Comparison Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Ion Concentrations</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={concentrationData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="ion" />
                    <YAxis />
                    <Tooltip formatter={(value) => [typeof value === 'number' ? `${value.toExponential(3)} M` : String(value), 'Concentration']} />
                    <Bar dataKey="concentration" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* About pH Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">
            About pH
          </h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              pH is a measure of the acidity or basicity of an aqueous solution. It is defined as the negative logarithm 
              of the hydrogen ion concentration. The pH scale ranges from 0 to 14, with 7 being neutral, values below 7 
              being acidic, and values above 7 being basic.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">pH Scale:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>0-3:</strong> Strong acid</li>
                  <li>• <strong>3-6:</strong> Weak acid</li>
                  <li>• <strong>6-8:</strong> Very weak acid/base</li>
                  <li>• <strong>8-11:</strong> Weak base</li>
                  <li>• <strong>11-14:</strong> Strong base</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Key Relationships:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>pH + pOH = 14</strong></li>
                  <li>• <strong>[H⁺] × [OH⁻] = 10⁻¹⁴</strong></li>
                  <li>• <strong>pH = -log[H⁺]</strong></li>
                  <li>• <strong>pOH = -log[OH⁻]</strong></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 