"use client";

import { useState } from 'react';
import { getToolById } from "@/app/components/tools-categories";
import chemistryData, { getElementData } from "@/app/components/tools/helper/chemistryData";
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

interface EffectiveNuclearChargeData {
  element: string;
  atomicNumber: number;
  electronConfiguration: string;
  valenceElectrons: number;
  coreElectrons: number;
  effectiveNuclearCharge: number;
  shieldingConstant: number;
}

export default function EffectiveNuclearChargeCalculator() {
  const [encData, setEncData] = useState<EffectiveNuclearChargeData>({
    element: '',
    atomicNumber: 0,
    electronConfiguration: '',
    valenceElectrons: 0,
    coreElectrons: 0,
    effectiveNuclearCharge: 0,
    shieldingConstant: 0
  });

  const [isCalculated, setIsCalculated] = useState(false);
  const [copied, setCopied] = useState(false);

  // Calculate effective nuclear charge using Slater's rules
  const calculateEffectiveNuclearCharge = () => {
    const elementData = getElementData(encData.element);
    if (!elementData) return;

    const atomicNumber = elementData.atomicNumber;
    const electronConfig = elementData.electronConfiguration;
    const valenceElectrons = elementData.valenceElectrons;
    const coreElectrons = atomicNumber - valenceElectrons;

    // Simplified Slater's rules calculation
    let shieldingConstant = 0;
    
    // Core electrons contribute to shielding
    if (coreElectrons > 0) {
      // Each core electron contributes approximately 1.0 to shielding
      shieldingConstant = coreElectrons * 0.85;
    }
    
    // Valence electrons contribute less to shielding
    if (valenceElectrons > 1) {
      shieldingConstant += (valenceElectrons - 1) * 0.35;
    }

    const effectiveNuclearCharge = atomicNumber - shieldingConstant;

    setEncData(prev => ({
      ...prev,
      atomicNumber,
      electronConfiguration: electronConfig,
      valenceElectrons,
      coreElectrons,
      effectiveNuclearCharge: Math.round(effectiveNuclearCharge * 100) / 100,
      shieldingConstant: Math.round(shieldingConstant * 100) / 100
    }));
    setIsCalculated(true);
  };

  // Get element data by symbol
  const getElementBySymbol = (symbol: string) => {
    return getElementData(symbol);
  };

  // Clear all data
  const clearAll = () => {
    setEncData({
      element: '',
      atomicNumber: 0,
      electronConfiguration: '',
      valenceElectrons: 0,
      coreElectrons: 0,
      effectiveNuclearCharge: 0,
      shieldingConstant: 0
    });
    setIsCalculated(false);
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    const content = `Element: ${encData.element}
Atomic Number: ${encData.atomicNumber}
Electron Configuration: ${encData.electronConfiguration}
Valence Electrons: ${encData.valenceElectrons}
Core Electrons: ${encData.coreElectrons}
Shielding Constant: ${encData.shieldingConstant}
Effective Nuclear Charge: ${encData.effectiveNuclearCharge}`;
    
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };

  // Chart data for electron distribution
  const electronData = [
    { type: 'Core Electrons', count: encData.coreElectrons, color: '#FF6B6B' },
    { type: 'Valence Electrons', count: encData.valenceElectrons, color: '#4ECDC4' }
  ];

  // Chart data for nuclear charge comparison
  const nuclearChargeData = [
    { type: 'Actual Nuclear Charge', value: encData.atomicNumber, color: '#FF6B6B' },
    { type: 'Shielding Constant', value: encData.shieldingConstant, color: '#4ECDC4' },
    { type: 'Effective Nuclear Charge', value: encData.effectiveNuclearCharge, color: '#45B7D1' }
  ];

  const tool = getToolById("effective-nuclear-charge-calculator");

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
              <h3 className="card-title text-base">Element Properties</h3>
              
              {/* Element Symbol */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Element Symbol</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="text"
                  value={encData.element}
                  onChange={(e) => {
                    const symbol = e.target.value.toUpperCase();
                    setEncData({ ...encData, element: symbol });
                  }}
                  placeholder="e.g., C, H, O, Fe"
                  className="input input-bordered w-full"
                  maxLength={2}
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Chemical symbol of the element
                  </span>
                </div>
              </div>

              {/* Calculate Button */}
              <div className="form-control">
                <button
                  onClick={calculateEffectiveNuclearCharge}
                  disabled={!encData.element}
                  className="btn btn-primary w-full"
                >
                  Calculate Effective Nuclear Charge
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
                    <div className="stat-title text-sm">Atomic Number</div>
                    <div className="stat-value text-2xl">{encData.atomicNumber}</div>
                  </div>
                  
                  <div className="stat bg-base-200 rounded-lg p-4">
                    <div className="stat-title text-sm">Electron Configuration</div>
                    <div className="stat-value text-lg">{encData.electronConfiguration}</div>
                  </div>
                  
                  <div className="stat bg-base-200 rounded-lg p-4">
                    <div className="stat-title text-sm">Valence Electrons</div>
                    <div className="stat-value text-2xl">{encData.valenceElectrons}</div>
                  </div>
                  
                  <div className="stat bg-base-200 rounded-lg p-4">
                    <div className="stat-title text-sm">Core Electrons</div>
                    <div className="stat-value text-2xl">{encData.coreElectrons}</div>
                  </div>
                  
                  <div className="stat bg-base-200 rounded-lg p-4">
                    <div className="stat-title text-sm">Shielding Constant</div>
                    <div className="stat-value text-2xl">{encData.shieldingConstant}</div>
                  </div>
                  
                  <div className="stat bg-primary/10 rounded-lg p-4 border border-primary/20">
                    <div className="stat-title text-sm text-primary">Effective Nuclear Charge</div>
                    <div className="stat-value text-2xl text-primary">{encData.effectiveNuclearCharge}</div>
                  </div>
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
              <h3 className="card-title text-base">About Effective Nuclear Charge</h3>
              <div className="space-y-3 text-sm text-base-content/70">
                <p>
                  Effective nuclear charge (Z<sub>eff</sub>) is the net positive charge experienced by valence electrons in an atom.
                </p>
                <p>
                  It's calculated as: Z<sub>eff</sub> = Z - S, where Z is the atomic number and S is the shielding constant.
                </p>
                <p>
                  Core electrons shield valence electrons from the full nuclear charge, reducing the effective charge they experience.
                </p>
                <p>
                  This concept explains trends in atomic size, ionization energy, and electronegativity across the periodic table.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      {isCalculated && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Electron Distribution Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Electron Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={electronData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="type" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#8884d8" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Nuclear Charge Comparison Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Nuclear Charge Comparison</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={nuclearChargeData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="type" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#82ca9d" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 