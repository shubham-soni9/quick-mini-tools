"use client";

import { useState } from 'react';
import { getToolById } from "@/app/components/tools-categories";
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

interface AvogadroData {
  calculationType: string;
  moles: number;
  molecules: number;
  atoms: number;
  particles: number;
  avogadroNumber: number;
  mass: number;
  molarMass: number;
  volume: number;
  concentration: number;
}

export default function AvogadrosNumberCalculator() {
  const [avData, setAvData] = useState<AvogadroData>({
    calculationType: 'moles-to-particles',
    moles: 0,
    molecules: 0,
    atoms: 0,
    particles: 0,
    avogadroNumber: 6.02214076e23,
    mass: 0,
    molarMass: 0,
    volume: 0,
    concentration: 0
  });

  const [isCalculated, setIsCalculated] = useState(false);
  const [copied, setCopied] = useState(false);

  // Calculate using Avogadro's number
  const calculateAvogadro = () => {
    const avogadroNumber = 6.02214076e23;
    let moles = 0;
    let particles = 0;
    let molecules = 0;
    let atoms = 0;

    switch (avData.calculationType) {
      case 'moles-to-particles':
        moles = avData.moles;
        particles = moles * avogadroNumber;
        molecules = particles;
        atoms = particles;
        break;

      case 'particles-to-moles':
        particles = avData.particles;
        moles = particles / avogadroNumber;
        molecules = particles;
        atoms = particles;
        break;

      case 'mass-to-moles':
        moles = avData.mass / avData.molarMass;
        particles = moles * avogadroNumber;
        molecules = particles;
        atoms = particles;
        break;

      case 'concentration-to-particles':
        moles = avData.concentration * avData.volume;
        particles = moles * avogadroNumber;
        molecules = particles;
        atoms = particles;
        break;
    }

    setAvData(prev => ({
      ...prev,
      moles: Math.round(moles * 1e10) / 1e10,
      particles: Math.round(particles * 1e10) / 1e10,
      molecules: Math.round(molecules * 1e10) / 1e10,
      atoms: Math.round(atoms * 1e10) / 1e10
    }));
    setIsCalculated(true);
  };

  // Clear all data
  const clearAll = () => {
    setAvData({
      calculationType: 'moles-to-particles',
      moles: 0,
      molecules: 0,
      atoms: 0,
      particles: 0,
      avogadroNumber: 6.02214076e23,
      mass: 0,
      molarMass: 0,
      volume: 0,
      concentration: 0
    });
    setIsCalculated(false);
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    const content = `Calculation Type: ${avData.calculationType}
Avogadro's Number: ${avData.avogadroNumber.toExponential(2)}
Moles: ${avData.moles}
Particles: ${avData.particles.toExponential(2)}
Molecules: ${avData.molecules.toExponential(2)}
Atoms: ${avData.atoms.toExponential(2)}`;
    
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };

  // Chart data for particle comparison
  const particleData = [
    { type: 'Moles', value: avData.moles, color: '#FF6B6B' },
    { type: 'Particles', value: avData.particles / 1e20, color: '#4ECDC4' }
  ];

  // Chart data for scale comparison
  const scaleData = [
    { scale: 'Moles', value: avData.moles, color: '#FF6B6B' },
    { scale: 'Particles (×10²⁰)', value: avData.particles / 1e20, color: '#4ECDC4' }
  ];

  const tool = getToolById("avogadros-number-calculator");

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
                  <span className="label-text font-medium text-base-content">Calculation Type</span>
                </label>
                <select
                  value={avData.calculationType}
                  onChange={(e) => setAvData({ ...avData, calculationType: e.target.value })}
                  className="select select-bordered w-full"
                >
                  <option value="moles-to-particles">Moles to Particles</option>
                  <option value="particles-to-moles">Particles to Moles</option>
                  <option value="mass-to-moles">Mass to Moles</option>
                  <option value="concentration-to-particles">Concentration to Particles</option>
                </select>
              </div>

              {/* Moles */}
              {(avData.calculationType === 'moles-to-particles' || avData.calculationType === 'mass-to-moles') && (
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Moles</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={avData.moles || ''}
                    onChange={(e) => setAvData({ ...avData, moles: Number(e.target.value) })}
                    placeholder="Enter number of moles"
                    className="input input-bordered w-full"
                    step="0.001"
                    min="0"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Number of moles of substance
                    </span>
                  </div>
                </div>
              )}

              {/* Particles */}
              {avData.calculationType === 'particles-to-moles' && (
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Particles</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={avData.particles || ''}
                    onChange={(e) => setAvData({ ...avData, particles: Number(e.target.value) })}
                    placeholder="Enter number of particles"
                    className="input input-bordered w-full"
                    step="1e10"
                    min="0"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Number of particles (atoms, molecules, etc.)
                    </span>
                  </div>
                </div>
              )}

              {/* Mass and Molar Mass */}
              {avData.calculationType === 'mass-to-moles' && (
                <>
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Mass (g)</span>
                      <span className="label-text-alt text-base-content/60">Required</span>
                    </label>
                    <input
                      type="number"
                      value={avData.mass || ''}
                      onChange={(e) => setAvData({ ...avData, mass: Number(e.target.value) })}
                      placeholder="Enter mass in grams"
                      className="input input-bordered w-full"
                      step="0.001"
                      min="0"
                    />
                  </div>
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Molar Mass (g/mol)</span>
                      <span className="label-text-alt text-base-content/60">Required</span>
                    </label>
                    <input
                      type="number"
                      value={avData.molarMass || ''}
                      onChange={(e) => setAvData({ ...avData, molarMass: Number(e.target.value) })}
                      placeholder="Enter molar mass"
                      className="input input-bordered w-full"
                      step="0.001"
                      min="0"
                    />
                  </div>
                </>
              )}

              {/* Concentration and Volume */}
              {avData.calculationType === 'concentration-to-particles' && (
                <>
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Concentration (M)</span>
                      <span className="label-text-alt text-base-content/60">Required</span>
                    </label>
                    <input
                      type="number"
                      value={avData.concentration || ''}
                      onChange={(e) => setAvData({ ...avData, concentration: Number(e.target.value) })}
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
                      value={avData.volume || ''}
                      onChange={(e) => setAvData({ ...avData, volume: Number(e.target.value) })}
                      placeholder="Enter volume in liters"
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
                  onClick={calculateAvogadro}
                  disabled={
                    (avData.calculationType === 'moles-to-particles' && !avData.moles) ||
                    (avData.calculationType === 'particles-to-moles' && !avData.particles) ||
                    (avData.calculationType === 'mass-to-moles' && (!avData.mass || !avData.molarMass)) ||
                    (avData.calculationType === 'concentration-to-particles' && (!avData.concentration || !avData.volume))
                  }
                  className="btn btn-primary w-full"
                >
                  Calculate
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
                    <div className="stat-title text-sm">Avogadro's Number</div>
                    <div className="stat-value text-lg">{avData.avogadroNumber.toExponential(2)}</div>
                  </div>
                  
                  <div className="stat bg-primary/10 rounded-lg p-4 border border-primary/20">
                    <div className="stat-title text-sm text-primary">Moles</div>
                    <div className="stat-value text-2xl text-primary">{avData.moles}</div>
                  </div>
                  
                  <div className="stat bg-secondary/10 rounded-lg p-4 border border-secondary/20">
                    <div className="stat-title text-sm text-secondary">Particles</div>
                    <div className="stat-value text-lg text-secondary">{avData.particles.toExponential(2)}</div>
                  </div>
                  
                  <div className="stat bg-base-200 rounded-lg p-4">
                    <div className="stat-title text-sm">Molecules</div>
                    <div className="stat-value text-lg">{avData.molecules.toExponential(2)}</div>
                  </div>
                  
                  <div className="stat bg-base-200 rounded-lg p-4">
                    <div className="stat-title text-sm">Atoms</div>
                    <div className="stat-value text-lg">{avData.atoms.toExponential(2)}</div>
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
              <h3 className="card-title text-base">About Avogadro's Number</h3>
              <div className="space-y-3 text-sm text-base-content/70">
                <p>
                  Avogadro's number (N<sub>A</sub>) is the number of particles in one mole of a substance.
                </p>
                <p>
                  <strong>N<sub>A</sub> = 6.02214076 × 10²³ particles/mol</strong>
                </p>
                <p>
                  This fundamental constant relates macroscopic measurements to microscopic particle counts.
                </p>
                <p>
                  <strong>Moles = Particles / Avogadro's Number</strong>
                </p>
                <p>
                  <strong>Particles = Moles × Avogadro's Number</strong>
                </p>
                <p>
                  One mole of any substance contains exactly Avogadro's number of particles.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      {isCalculated && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Particle Comparison Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Particle Comparison</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={particleData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="type" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#8884d8" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Scale Comparison Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Scale Comparison</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={scaleData}>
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