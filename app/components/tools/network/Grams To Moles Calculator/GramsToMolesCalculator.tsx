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

interface GramsToMolesData {
  calculationType: string;
  grams: number;
  moles: number;
  molarMass: number;
  particles: number;
  volume: number;
  concentration: number;
  density: number;
  molecularWeight: number;
}

export default function GramsToMolesCalculator() {
  const [gtmData, setGtmData] = useState<GramsToMolesData>({
    calculationType: 'grams-to-moles',
    grams: 0,
    moles: 0,
    molarMass: 0,
    particles: 0,
    volume: 0,
    concentration: 0,
    density: 0,
    molecularWeight: 0
  });

  const [isCalculated, setIsCalculated] = useState(false);
  const [copied, setCopied] = useState(false);

  // Calculate conversions
  const calculateConversion = () => {
    const avogadroNumber = 6.02214076e23;
    let grams = 0;
    let moles = 0;
    let particles = 0;
    let volume = 0;
    let concentration = 0;

    switch (gtmData.calculationType) {
      case 'grams-to-moles':
        grams = gtmData.grams;
        moles = grams / gtmData.molarMass;
        particles = moles * avogadroNumber;
        break;

      case 'moles-to-grams':
        moles = gtmData.moles;
        grams = moles * gtmData.molarMass;
        particles = moles * avogadroNumber;
        break;

      case 'grams-to-particles':
        grams = gtmData.grams;
        moles = grams / gtmData.molarMass;
        particles = moles * avogadroNumber;
        break;

      case 'concentration-to-moles':
        concentration = gtmData.concentration;
        volume = gtmData.volume;
        moles = concentration * volume;
        grams = moles * gtmData.molarMass;
        particles = moles * avogadroNumber;
        break;

      case 'density-to-moles':
        const mass = gtmData.density * gtmData.volume;
        moles = mass / gtmData.molarMass;
        grams = mass;
        particles = moles * avogadroNumber;
        break;
    }

    setGtmData(prev => ({
      ...prev,
      grams: Math.round(grams * 1000) / 1000,
      moles: Math.round(moles * 10000) / 10000,
      particles: Math.round(particles * 1e10) / 1e10
    }));
    setIsCalculated(true);
  };

  // Clear all data
  const clearAll = () => {
    setGtmData({
      calculationType: 'grams-to-moles',
      grams: 0,
      moles: 0,
      molarMass: 0,
      particles: 0,
      volume: 0,
      concentration: 0,
      density: 0,
      molecularWeight: 0
    });
    setIsCalculated(false);
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    const content = `Calculation Type: ${gtmData.calculationType}
Molar Mass: ${gtmData.molarMass} g/mol
Grams: ${gtmData.grams} g
Moles: ${gtmData.moles} mol
Particles: ${gtmData.particles.toExponential(2)}`;
    
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };

  // Chart data for mass comparison
  const massData = [
    { type: 'Grams', value: gtmData.grams, color: '#FF6B6B' },
    { type: 'Moles', value: gtmData.moles, color: '#4ECDC4' }
  ];

  // Chart data for particle scale
  const particleData = [
    { scale: 'Moles', value: gtmData.moles, color: '#FF6B6B' },
    { scale: 'Particles (×10²⁰)', value: gtmData.particles / 1e20, color: '#4ECDC4' }
  ];

  const tool = getToolById("grams-to-moles-calculator");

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
              <h3 className="card-title text-base">Conversion Parameters</h3>
              
              {/* Calculation Type */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Conversion Type</span>
                </label>
                <select
                  value={gtmData.calculationType}
                  onChange={(e) => setGtmData({ ...gtmData, calculationType: e.target.value })}
                  className="select select-bordered w-full"
                >
                  <option value="grams-to-moles">Grams to Moles</option>
                  <option value="moles-to-grams">Moles to Grams</option>
                  <option value="grams-to-particles">Grams to Particles</option>
                  <option value="concentration-to-moles">Concentration to Moles</option>
                  <option value="density-to-moles">Density to Moles</option>
                </select>
              </div>

              {/* Molar Mass */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Molar Mass (g/mol)</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="number"
                  value={gtmData.molarMass || ''}
                  onChange={(e) => setGtmData({ ...gtmData, molarMass: Number(e.target.value) })}
                  placeholder="Enter molar mass"
                  className="input input-bordered w-full"
                  step="0.001"
                  min="0"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Molar mass of the substance in g/mol
                  </span>
                </div>
              </div>

              {/* Grams */}
              {(gtmData.calculationType === 'grams-to-moles' || gtmData.calculationType === 'grams-to-particles') && (
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Grams</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={gtmData.grams || ''}
                    onChange={(e) => setGtmData({ ...gtmData, grams: Number(e.target.value) })}
                    placeholder="Enter mass in grams"
                    className="input input-bordered w-full"
                    step="0.001"
                    min="0"
                  />
                </div>
              )}

              {/* Moles */}
              {gtmData.calculationType === 'moles-to-grams' && (
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Moles</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={gtmData.moles || ''}
                    onChange={(e) => setGtmData({ ...gtmData, moles: Number(e.target.value) })}
                    placeholder="Enter number of moles"
                    className="input input-bordered w-full"
                    step="0.001"
                    min="0"
                  />
                </div>
              )}

              {/* Concentration and Volume */}
              {gtmData.calculationType === 'concentration-to-moles' && (
                <>
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Concentration (M)</span>
                      <span className="label-text-alt text-base-content/60">Required</span>
                    </label>
                    <input
                      type="number"
                      value={gtmData.concentration || ''}
                      onChange={(e) => setGtmData({ ...gtmData, concentration: Number(e.target.value) })}
                      placeholder="Enter concentration in mol/L"
                      className="input input-bordered w-full"
                      step="0.001"
                      min="0"
                    />
                  </div>
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Volume (L)</span>
                      <span className="label-text-alt text-base-content/60">Required</span>
                    </label>
                    <input
                      type="number"
                      value={gtmData.volume || ''}
                      onChange={(e) => setGtmData({ ...gtmData, volume: Number(e.target.value) })}
                      placeholder="Enter volume in liters"
                      className="input input-bordered w-full"
                      step="0.001"
                      min="0"
                    />
                  </div>
                </>
              )}

              {/* Density and Volume */}
              {gtmData.calculationType === 'density-to-moles' && (
                <>
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Density (g/mL)</span>
                      <span className="label-text-alt text-base-content/60">Required</span>
                    </label>
                    <input
                      type="number"
                      value={gtmData.density || ''}
                      onChange={(e) => setGtmData({ ...gtmData, density: Number(e.target.value) })}
                      placeholder="Enter density in g/mL"
                      className="input input-bordered w-full"
                      step="0.001"
                      min="0"
                    />
                  </div>
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Volume (mL)</span>
                      <span className="label-text-alt text-base-content/60">Required</span>
                    </label>
                    <input
                      type="number"
                      value={gtmData.volume || ''}
                      onChange={(e) => setGtmData({ ...gtmData, volume: Number(e.target.value) })}
                      placeholder="Enter volume in milliliters"
                      className="input input-bordered w-full"
                      step="0.001"
                      min="0"
                    />
                  </div>
                </>
              )}

              {/* Calculate Button */}
              <div className="form-control">
                <button
                  onClick={calculateConversion}
                  disabled={
                    !gtmData.molarMass ||
                    ((gtmData.calculationType === 'grams-to-moles' || gtmData.calculationType === 'grams-to-particles') && !gtmData.grams) ||
                    (gtmData.calculationType === 'moles-to-grams' && !gtmData.moles) ||
                    (gtmData.calculationType === 'concentration-to-moles' && (!gtmData.concentration || !gtmData.volume)) ||
                    (gtmData.calculationType === 'density-to-moles' && (!gtmData.density || !gtmData.volume))
                  }
                  className="btn btn-primary w-full"
                >
                  Calculate Conversion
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
                    <div className="stat-title text-sm">Molar Mass</div>
                    <div className="stat-value text-2xl">{gtmData.molarMass} g/mol</div>
                  </div>
                  
                  <div className="stat bg-primary/10 rounded-lg p-4 border border-primary/20">
                    <div className="stat-title text-sm text-primary">Grams</div>
                    <div className="stat-value text-2xl text-primary">{gtmData.grams} g</div>
                  </div>
                  
                  <div className="stat bg-secondary/10 rounded-lg p-4 border border-secondary/20">
                    <div className="stat-title text-sm text-secondary">Moles</div>
                    <div className="stat-value text-2xl text-secondary">{gtmData.moles} mol</div>
                  </div>
                  
                  <div className="stat bg-accent/10 rounded-lg p-4 border border-accent/20">
                    <div className="stat-title text-sm text-accent">Particles</div>
                    <div className="stat-value text-lg text-accent">{gtmData.particles.toExponential(2)}</div>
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
              <h3 className="card-title text-base">About Grams to Moles</h3>
              <div className="space-y-3 text-sm text-base-content/70">
                <p>
                  Converting between grams and moles is fundamental in stoichiometry calculations.
                </p>
                <p>
                  <strong>Moles = Grams / Molar Mass</strong>
                </p>
                <p>
                  <strong>Grams = Moles × Molar Mass</strong>
                </p>
                <p>
                  <strong>Particles = Moles × Avogadro's Number</strong>
                </p>
                <p>
                  Molar mass is the mass of one mole of a substance, expressed in g/mol.
                </p>
                <p>
                  This conversion is essential for balancing chemical equations and calculating reaction yields.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      {isCalculated && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Mass Comparison Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Mass Comparison</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={massData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="type" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#8884d8" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Particle Scale Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Particle Scale</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={particleData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="scale" />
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