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

interface AFRData {
  fuelType: string;
  airMass: number;
  fuelMass: number;
  afr: number;
  equivalenceRatio: number;
  lambda: number;
  stoichiometricAFR: number;
  excessAir: number;
  fuelConsumption: number;
}

export default function AFRCalculator() {
  const [afrData, setAfrData] = useState<AFRData>({
    fuelType: 'gasoline',
    airMass: 0,
    fuelMass: 0,
    afr: 0,
    equivalenceRatio: 0,
    lambda: 0,
    stoichiometricAFR: 0,
    excessAir: 0,
    fuelConsumption: 0
  });

  const [isCalculated, setIsCalculated] = useState(false);
  const [copied, setCopied] = useState(false);

  // Stoichiometric AFR values for different fuels
  const stoichiometricAFRValues = {
    gasoline: 14.7,
    diesel: 14.5,
    ethanol: 9.0,
    methanol: 6.4,
    propane: 15.6,
    natural_gas: 17.2,
    hydrogen: 34.3
  };

  // Calculate AFR and related parameters
  const calculateAFR = () => {
    if (afrData.airMass <= 0 || afrData.fuelMass <= 0) return;

    const stoichiometricAFR = stoichiometricAFRValues[afrData.fuelType as keyof typeof stoichiometricAFRValues] || 14.7;
    const afr = afrData.airMass / afrData.fuelMass;
    const equivalenceRatio = stoichiometricAFR / afr;
    const lambda = afr / stoichiometricAFR;
    const excessAir = ((afr - stoichiometricAFR) / stoichiometricAFR) * 100;
    const fuelConsumption = afrData.fuelMass / afrData.airMass;

    setAfrData(prev => ({
      ...prev,
      afr: Math.round(afr * 100) / 100,
      equivalenceRatio: Math.round(equivalenceRatio * 1000) / 1000,
      lambda: Math.round(lambda * 1000) / 1000,
      stoichiometricAFR,
      excessAir: Math.round(excessAir * 100) / 100,
      fuelConsumption: Math.round(fuelConsumption * 10000) / 10000
    }));
    setIsCalculated(true);
  };

  // Clear all data
  const clearAll = () => {
    setAfrData({
      fuelType: 'gasoline',
      airMass: 0,
      fuelMass: 0,
      afr: 0,
      equivalenceRatio: 0,
      lambda: 0,
      stoichiometricAFR: 0,
      excessAir: 0,
      fuelConsumption: 0
    });
    setIsCalculated(false);
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    const content = `Fuel Type: ${afrData.fuelType}
Air Mass: ${afrData.airMass} kg
Fuel Mass: ${afrData.fuelMass} kg
Air-Fuel Ratio: ${afrData.afr}:1
Stoichiometric AFR: ${afrData.stoichiometricAFR}:1
Equivalence Ratio (φ): ${afrData.equivalenceRatio}
Lambda (λ): ${afrData.lambda}
Excess Air: ${afrData.excessAir}%
Fuel Consumption Ratio: ${afrData.fuelConsumption}`;
    
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };

  // Chart data for AFR comparison
  const afrComparisonData = [
    { type: 'Actual AFR', value: afrData.afr, color: '#FF6B6B' },
    { type: 'Stoichiometric AFR', value: afrData.stoichiometricAFR, color: '#4ECDC4' }
  ];

  // Chart data for mixture analysis
  const mixtureData = [
    { parameter: 'Equivalence Ratio (φ)', value: afrData.equivalenceRatio, color: '#FF6B6B' },
    { parameter: 'Lambda (λ)', value: afrData.lambda, color: '#4ECDC4' }
  ];

  const tool = getToolById("afr-calculator-air-fuel-ratio");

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
              <h3 className="card-title text-base">Combustion Parameters</h3>
              
              {/* Fuel Type */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Fuel Type</span>
                </label>
                <select
                  value={afrData.fuelType}
                  onChange={(e) => setAfrData({ ...afrData, fuelType: e.target.value })}
                  className="select select-bordered w-full"
                >
                  <option value="gasoline">Gasoline</option>
                  <option value="diesel">Diesel</option>
                  <option value="ethanol">Ethanol</option>
                  <option value="methanol">Methanol</option>
                  <option value="propane">Propane</option>
                  <option value="natural_gas">Natural Gas</option>
                  <option value="hydrogen">Hydrogen</option>
                </select>
              </div>

              {/* Air Mass */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Air Mass (kg)</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="number"
                  value={afrData.airMass || ''}
                  onChange={(e) => setAfrData({ ...afrData, airMass: Number(e.target.value) })}
                  placeholder="Enter air mass"
                  className="input input-bordered w-full"
                  step="0.001"
                  min="0"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Mass of air in kilograms
                  </span>
                </div>
              </div>

              {/* Fuel Mass */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Fuel Mass (kg)</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="number"
                  value={afrData.fuelMass || ''}
                  onChange={(e) => setAfrData({ ...afrData, fuelMass: Number(e.target.value) })}
                  placeholder="Enter fuel mass"
                  className="input input-bordered w-full"
                  step="0.001"
                  min="0"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Mass of fuel in kilograms
                  </span>
                </div>
              </div>

              {/* Calculate Button */}
              <div className="form-control">
                <button
                  onClick={calculateAFR}
                  disabled={!afrData.airMass || !afrData.fuelMass}
                  className="btn btn-primary w-full"
                >
                  Calculate Air-Fuel Ratio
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
                    <div className="stat-title text-sm">Stoichiometric AFR</div>
                    <div className="stat-value text-2xl">{afrData.stoichiometricAFR}:1</div>
                  </div>
                  
                  <div className="stat bg-primary/10 rounded-lg p-4 border border-primary/20">
                    <div className="stat-title text-sm text-primary">Actual AFR</div>
                    <div className="stat-value text-2xl text-primary">{afrData.afr}:1</div>
                  </div>
                  
                  <div className="stat bg-base-200 rounded-lg p-4">
                    <div className="stat-title text-sm">Equivalence Ratio (φ)</div>
                    <div className="stat-value text-2xl">{afrData.equivalenceRatio}</div>
                  </div>
                  
                  <div className="stat bg-secondary/10 rounded-lg p-4 border border-secondary/20">
                    <div className="stat-title text-sm text-secondary">Lambda (λ)</div>
                    <div className="stat-value text-2xl text-secondary">{afrData.lambda}</div>
                  </div>
                  
                  <div className="stat bg-base-200 rounded-lg p-4">
                    <div className="stat-title text-sm">Excess Air</div>
                    <div className="stat-value text-2xl">{afrData.excessAir}%</div>
                  </div>
                  
                  <div className="stat bg-accent/10 rounded-lg p-4 border border-accent/20">
                    <div className="stat-title text-sm text-accent">Mixture Type</div>
                    <div className="stat-value text-lg text-accent">
                      {afrData.equivalenceRatio > 1 ? 'Rich' : afrData.equivalenceRatio < 1 ? 'Lean' : 'Stoichiometric'}
                    </div>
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
              <h3 className="card-title text-base">About Air-Fuel Ratio</h3>
              <div className="space-y-3 text-sm text-base-content/70">
                <p>
                  Air-Fuel Ratio (AFR) is the mass ratio of air to fuel in a combustion process.
                </p>
                <p>
                  <strong>AFR = Air Mass / Fuel Mass</strong>
                </p>
                <p>
                  <strong>Equivalence Ratio (φ) = Stoichiometric AFR / Actual AFR</strong>
                </p>
                <p>
                  <strong>Lambda (λ) = Actual AFR / Stoichiometric AFR</strong>
                </p>
                <p>
                  φ &gt; 1: Rich mixture (excess fuel)<br/>
                  φ &lt; 1: Lean mixture (excess air)<br/>
                  φ = 1: Stoichiometric mixture
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      {isCalculated && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* AFR Comparison Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">AFR Comparison</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={afrComparisonData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="type" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#8884d8" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Mixture Analysis Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Mixture Analysis</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={mixtureData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="parameter" />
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