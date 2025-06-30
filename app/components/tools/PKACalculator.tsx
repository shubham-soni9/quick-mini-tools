"use client";

import { useState } from 'react';
import { getToolById } from '../tools-categories';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

interface PKAData {
  pH: number;
  pKa: number;
  ka: number;
  acidConcentration: number;
  conjugateBaseConcentration: number;
  ratio: number;
  percentDissociation: number;
  calculationMethod: string;
}

export default function PKACalculator() {
  const [pkaData, setPkaData] = useState<PKAData>({
    pH: 0,
    pKa: 0,
    ka: 0,
    acidConcentration: 0,
    conjugateBaseConcentration: 0,
    ratio: 0,
    percentDissociation: 0,
    calculationMethod: ''
  });

  const [isCalculated, setIsCalculated] = useState(false);
  const [copied, setCopied] = useState(false);
  const [calculationType, setCalculationType] = useState<'ph-to-pka' | 'ka-to-pka' | 'henderson-hasselbalch'>('ph-to-pka');

  // Calculate pKa using different methods
  const calculatePKA = () => {
    let pKa = 0;
    let ka = 0;
    let ratio = 0;
    let percentDissociation = 0;

    switch (calculationType) {
      case 'ph-to-pka':
        // Using pH and Ka relationship: pKa = pH + log([HA]/[A-])
        if (pkaData.acidConcentration > 0 && pkaData.conjugateBaseConcentration > 0) {
          ratio = pkaData.acidConcentration / pkaData.conjugateBaseConcentration;
          pKa = pkaData.pH + Math.log10(ratio);
          ka = Math.pow(10, -pKa);
          percentDissociation = (pkaData.conjugateBaseConcentration / (pkaData.acidConcentration + pkaData.conjugateBaseConcentration)) * 100;
        }
        break;

      case 'ka-to-pka':
        // Direct conversion: pKa = -log(Ka)
        if (pkaData.ka > 0) {
          pKa = -Math.log10(pkaData.ka);
          ka = pkaData.ka;
        }
        break;

      case 'henderson-hasselbalch':
        // Henderson-Hasselbalch equation: pH = pKa + log([A-]/[HA])
        if (pkaData.acidConcentration > 0 && pkaData.conjugateBaseConcentration > 0) {
          ratio = pkaData.conjugateBaseConcentration / pkaData.acidConcentration;
          pKa = pkaData.pH - Math.log10(ratio);
          ka = Math.pow(10, -pKa);
          percentDissociation = (pkaData.conjugateBaseConcentration / (pkaData.acidConcentration + pkaData.conjugateBaseConcentration)) * 100;
        }
        break;
    }

    setPkaData(prev => ({
      ...prev,
      pKa: Math.round(pKa * 1000) / 1000,
      ka: Math.round(ka * 1e10) / 1e10,
      ratio: Math.round(ratio * 1000) / 1000,
      percentDissociation: Math.round(percentDissociation * 100) / 100,
      calculationMethod: calculationType
    }));
    setIsCalculated(true);
  };

  // Clear all data
  const clearAll = () => {
    setPkaData({
      pH: 0,
      pKa: 0,
      ka: 0,
      acidConcentration: 0,
      conjugateBaseConcentration: 0,
      ratio: 0,
      percentDissociation: 0,
      calculationMethod: ''
    });
    setIsCalculated(false);
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    const content = `Calculation Method: ${pkaData.calculationMethod}
pH: ${pkaData.pH}
pKa: ${pkaData.pKa}
Ka: ${pkaData.ka}
Acid Concentration: ${pkaData.acidConcentration} M
Conjugate Base Concentration: ${pkaData.conjugateBaseConcentration} M
Ratio: ${pkaData.ratio}
Percent Dissociation: ${pkaData.percentDissociation}%`;
    
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };

  // Chart data for concentration comparison
  const concentrationData = [
    { species: 'Acid [HA]', concentration: pkaData.acidConcentration, color: '#FF6B6B' },
    { species: 'Conjugate Base [A⁻]', concentration: pkaData.conjugateBaseConcentration, color: '#4ECDC4' }
  ];

  // Chart data for pH vs pKa relationship
  const phPkaData = [
    { parameter: 'pH', value: pkaData.pH, color: '#FF6B6B' },
    { parameter: 'pKa', value: pkaData.pKa, color: '#4ECDC4' }
  ];

  const tool = getToolById("pka-calculator");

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
              <h3 className="card-title text-base">Calculation Parameters</h3>
              
              {/* Calculation Type */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Calculation Method</span>
                </label>
                <select
                  value={calculationType}
                  onChange={(e) => setCalculationType(e.target.value as any)}
                  className="select select-bordered w-full"
                >
                  <option value="ph-to-pka">pH to pKa (with concentrations)</option>
                  <option value="ka-to-pka">Ka to pKa</option>
                  <option value="henderson-hasselbalch">Henderson-Hasselbalch Equation</option>
                </select>
              </div>

              {/* pH */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">pH</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="number"
                  value={pkaData.pH || ''}
                  onChange={(e) => setPkaData({ ...pkaData, pH: Number(e.target.value) })}
                  placeholder="Enter pH value"
                  className="input input-bordered w-full"
                  step="0.01"
                  min="0"
                  max="14"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    pH value of the solution (0-14)
                  </span>
                </div>
              </div>

              {/* Ka (for ka-to-pka method) */}
              {calculationType === 'ka-to-pka' && (
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Ka (Acid Dissociation Constant)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={pkaData.ka || ''}
                    onChange={(e) => setPkaData({ ...pkaData, ka: Number(e.target.value) })}
                    placeholder="Enter Ka value"
                    className="input input-bordered w-full"
                    step="1e-10"
                    min="0"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Acid dissociation constant (e.g., 1.8e-5 for acetic acid)
                    </span>
                  </div>
                </div>
              )}

              {/* Acid Concentration */}
              {(calculationType === 'ph-to-pka' || calculationType === 'henderson-hasselbalch') && (
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Acid Concentration [HA] (M)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={pkaData.acidConcentration || ''}
                    onChange={(e) => setPkaData({ ...pkaData, acidConcentration: Number(e.target.value) })}
                    placeholder="Enter acid concentration"
                    className="input input-bordered w-full"
                    step="0.001"
                    min="0"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Concentration of the weak acid in mol/L
                    </span>
                  </div>
                </div>
              )}

              {/* Conjugate Base Concentration */}
              {(calculationType === 'ph-to-pka' || calculationType === 'henderson-hasselbalch') && (
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Conjugate Base Concentration [A⁻] (M)</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={pkaData.conjugateBaseConcentration || ''}
                    onChange={(e) => setPkaData({ ...pkaData, conjugateBaseConcentration: Number(e.target.value) })}
                    placeholder="Enter conjugate base concentration"
                    className="input input-bordered w-full"
                    step="0.001"
                    min="0"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Concentration of the conjugate base in mol/L
                    </span>
                  </div>
                </div>
              )}

              {/* Calculate Button */}
              <div className="form-control">
                <button
                  onClick={calculatePKA}
                  disabled={
                    !pkaData.pH || 
                    (calculationType === 'ka-to-pka' && !pkaData.ka) ||
                    ((calculationType === 'ph-to-pka' || calculationType === 'henderson-hasselbalch') && 
                     (!pkaData.acidConcentration || !pkaData.conjugateBaseConcentration))
                  }
                  className="btn btn-primary w-full"
                >
                  Calculate pKa
                </button>
              </div>

              {/* Clear Button */}
              <div className="form-control">
                <button
                  onClick={clearAll}
                  className="btn btn-outline w-full"
                >
                  Clear All
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Results Section - Right Side */}
        <div className="space-y-6">
          {/* Results Card */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body space-y-4">
                <h3 className="card-title text-base">Results</h3>
                
                <div className="space-y-3">
                  <div className="stat bg-base-200 rounded-lg p-4">
                    <div className="stat-title text-sm">pH</div>
                    <div className="stat-value text-2xl">{pkaData.pH}</div>
                  </div>
                  
                  <div className="stat bg-primary/10 rounded-lg p-4 border border-primary/20">
                    <div className="stat-title text-sm text-primary">pKa</div>
                    <div className="stat-value text-2xl text-primary">{pkaData.pKa}</div>
                  </div>
                  
                  <div className="stat bg-base-200 rounded-lg p-4">
                    <div className="stat-title text-sm">Ka</div>
                    <div className="stat-value text-lg">{pkaData.ka.toExponential(2)}</div>
                  </div>
                  
                  {(calculationType === 'ph-to-pka' || calculationType === 'henderson-hasselbalch') && (
                    <>
                      <div className="stat bg-base-200 rounded-lg p-4">
                        <div className="stat-title text-sm">[A⁻]/[HA] Ratio</div>
                        <div className="stat-value text-2xl">{pkaData.ratio}</div>
                      </div>
                      
                      <div className="stat bg-secondary/10 rounded-lg p-4 border border-secondary/20">
                        <div className="stat-title text-sm text-secondary">% Dissociation</div>
                        <div className="stat-value text-2xl text-secondary">{pkaData.percentDissociation}%</div>
                      </div>
                    </>
                  )}
                </div>

                {/* Copy Button */}
                <button
                  onClick={copyToClipboard}
                  className="btn btn-outline btn-sm w-full"
                >
                  {copied ? 'Copied!' : 'Copy Results'}
                </button>
              </div>
            </div>
          )}

          {/* About Section */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">About pKa</h3>
              <div className="space-y-3 text-sm text-base-content/70">
                <p>
                  pKa is the negative logarithm of the acid dissociation constant (Ka).
                </p>
                <p>
                  <strong>pKa = -log(Ka)</strong>
                </p>
                <p>
                  <strong>Henderson-Hasselbalch Equation:</strong> pH = pKa + log([A⁻]/[HA])
                </p>
                <p>
                  Lower pKa values indicate stronger acids, while higher pKa values indicate weaker acids.
                </p>
                <p>
                  At pH = pKa, the concentrations of acid and conjugate base are equal.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      {isCalculated && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* pH vs pKa Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">pH vs pKa Comparison</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={phPkaData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="parameter" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#8884d8" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Concentration Comparison Chart */}
          {(calculationType === 'ph-to-pka' || calculationType === 'henderson-hasselbalch') && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Concentration Comparison</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={concentrationData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="species" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="concentration" fill="#82ca9d" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
} 