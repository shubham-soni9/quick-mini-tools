"use client";

import { useState } from 'react';
import { getToolById } from '@/app/components/tools-categories';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
  LineChart,
  Line
} from 'recharts';

interface MoleData {
  mass: number;
  molecularWeight: number;
  moles: number;
  molecules: number;
  atoms: number;
  volume: number;
  density: number;
  concentration: number;
}

export default function MoleCalculator() {
  const [moleData, setMoleData] = useState<MoleData>({
    mass: 0,
    molecularWeight: 0,
    moles: 0,
    molecules: 0,
    atoms: 0,
    volume: 0,
    density: 1,
    concentration: 0
  });

  const [isCalculated, setIsCalculated] = useState(false);
  const [copied, setCopied] = useState(false);

  // Calculate moles from mass
  const calculateFromMass = () => {
    if (moleData.mass > 0 && moleData.molecularWeight > 0) {
      const moles = moleData.mass / moleData.molecularWeight;
      const molecules = moles * 6.022e23;
      const atoms = molecules * 2; // Assuming diatomic molecule
      const volume = moleData.mass / moleData.density;
      const concentration = moles / (volume / 1000); // mol/L

      setMoleData(prev => ({
        ...prev,
        moles,
        molecules,
        atoms,
        volume,
        concentration
      }));
      setIsCalculated(true);
    }
  };

  // Calculate mass from moles
  const calculateFromMoles = () => {
    if (moleData.moles > 0 && moleData.molecularWeight > 0) {
      const mass = moleData.moles * moleData.molecularWeight;
      const molecules = moleData.moles * 6.022e23;
      const atoms = molecules * 2; // Assuming diatomic molecule
      const volume = mass / moleData.density;
      const concentration = moleData.moles / (volume / 1000); // mol/L

      setMoleData(prev => ({
        ...prev,
        mass,
        molecules,
        atoms,
        volume,
        concentration
      }));
      setIsCalculated(true);
    }
  };

  // Clear all data
  const clearAll = () => {
    setMoleData({
      mass: 0,
      molecularWeight: 0,
      moles: 0,
      molecules: 0,
      atoms: 0,
      volume: 0,
      density: 1,
      concentration: 0
    });
    setIsCalculated(false);
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    const content = `Mass: ${moleData.mass.toFixed(4)} g
Molecular Weight: ${moleData.molecularWeight} g/mol
Moles: ${moleData.moles.toFixed(6)} mol
Molecules: ${moleData.molecules.toExponential(2)}
Atoms: ${moleData.atoms.toExponential(2)}
Volume: ${moleData.volume.toFixed(2)} mL
Concentration: ${moleData.concentration.toFixed(4)} mol/L`;
    
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };

  // Chart data for mass vs moles
  const massMoleData = [
    { 
      property: 'Mass', 
      value: moleData.mass, 
      unit: 'g',
      color: '#FF6B6B' 
    },
    { 
      property: 'Moles', 
      value: moleData.moles, 
      unit: 'mol',
      color: '#4ECDC4' 
    }
  ];

  // Chart data for particle count
  const particleData = [
    { 
      particle: 'Molecules', 
      count: moleData.molecules, 
      color: '#FF6B6B' 
    },
    { 
      particle: 'Atoms', 
      count: moleData.atoms, 
      color: '#4ECDC4' 
    }
  ];

  const tool = getToolById("mole-calculator");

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
              <h3 className="card-title text-base">Calculate Moles</h3>
              
              {/* Mass Input */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Mass (g)</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="number"
                  value={moleData.mass || ''}
                  onChange={(e) => setMoleData({ ...moleData, mass: Number(e.target.value) })}
                  placeholder="Enter mass in grams"
                  className="input input-bordered w-full"
                  min="0"
                  step="0.001"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Mass of the substance in grams
                  </span>
                </div>
              </div>

              {/* Molecular Weight Input */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Molecular Weight (g/mol)</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="number"
                  value={moleData.molecularWeight || ''}
                  onChange={(e) => setMoleData({ ...moleData, molecularWeight: Number(e.target.value) })}
                  placeholder="Enter molecular weight"
                  className="input input-bordered w-full"
                  min="1"
                  step="0.01"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Molar mass of the substance in g/mol
                  </span>
                </div>
              </div>

              {/* Moles Input */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Moles (mol)</span>
                  <span className="label-text-alt text-base-content/60">Optional</span>
                </label>
                <input
                  type="number"
                  value={moleData.moles || ''}
                  onChange={(e) => setMoleData({ ...moleData, moles: Number(e.target.value) })}
                  placeholder="Enter moles"
                  className="input input-bordered w-full"
                  min="0"
                  step="0.001"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Number of moles (alternative to mass input)
                  </span>
                </div>
              </div>

              {/* Density Input */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Density (g/mL)</span>
                  <span className="label-text-alt text-base-content/60">Optional</span>
                </label>
                <input
                  type="number"
                  value={moleData.density}
                  onChange={(e) => setMoleData({ ...moleData, density: Number(e.target.value) })}
                  placeholder="Enter density"
                  className="input input-bordered w-full"
                  min="0.1"
                  max="20"
                  step="0.01"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Density of the substance (default: 1.00 g/mL)
                  </span>
                </div>
              </div>

              {/* Quick Examples */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Quick Examples</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {[
                    { mass: 58.44, mw: 58.44, label: '1 mol NaCl' },
                    { mass: 18.02, mw: 18.02, label: '1 mol H₂O' },
                    { mass: 32.00, mw: 32.00, label: '1 mol O₂' }
                  ].map((example, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setMoleData(prev => ({
                          ...prev,
                          mass: example.mass,
                          molecularWeight: example.mw
                        }));
                      }}
                      className="btn btn-outline btn-xs"
                    >
                      {example.label}
                    </button>
                  ))}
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
        <div className="space-y-6">
          {/* Calculate Button */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <button
                onClick={moleData.moles > 0 ? calculateFromMoles : calculateFromMass}
                className="btn btn-primary w-full btn-lg"
                disabled={(moleData.mass <= 0 || moleData.molecularWeight <= 0) && (moleData.moles <= 0 || moleData.molecularWeight <= 0)}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Moles
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter mass and molecular weight, or moles and molecular weight to see results
                </p>
              )}
            </div>
          </div>

          {/* Results - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Results</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Moles:</span>
                    <span className="font-bold text-lg text-primary">{moleData.moles.toFixed(6)} mol</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Mass:</span>
                    <span className="font-semibold">{moleData.mass.toFixed(4)} g</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Molecules:</span>
                    <span className="font-semibold">{moleData.molecules.toExponential(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Atoms:</span>
                    <span className="font-semibold">{moleData.atoms.toExponential(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Volume:</span>
                    <span className="font-semibold">{moleData.volume.toFixed(2)} mL</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Concentration:</span>
                    <span className="font-semibold">{moleData.concentration.toFixed(4)} mol/L</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section - Only show when calculated */}
          {isCalculated && (
            <>
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Mass vs Moles</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={massMoleData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="property" />
                        <YAxis />
                        <Tooltip formatter={(value, name) => [typeof value === 'number' ? value.toFixed(4) : String(value), name]} />
                        <Bar dataKey="value" fill="#8884d8">
                          {massMoleData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Particle Count</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={particleData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="count"
                          label={({ particle, count }) => `${particle}: ${count.toExponential(1)}`}
                        >
                          {particleData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value) => [typeof value === 'number' ? value.toExponential(2) : String(value), 'Count']} />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* About Moles Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">
            About Moles
          </h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              A mole is the SI unit for amount of substance, representing exactly 6.022×10²³ particles (Avogadro's number). 
              It's a fundamental concept in chemistry that allows us to relate mass, number of particles, and chemical reactions.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Key Relationships:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• 1 mole = 6.022×10²³ particles</li>
                  <li>• Moles = Mass / Molecular Weight</li>
                  <li>• Mass = Moles × Molecular Weight</li>
                  <li>• Particles = Moles × Avogadro's Number</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Common Uses:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Stoichiometric calculations</li>
                  <li>• Concentration measurements</li>
                  <li>• Chemical reaction balancing</li>
                  <li>• Gas law calculations</li>
                </ul>
              </div>
            </div>
            <div className="mt-4 p-3 bg-base-200/50 rounded-lg">
              <h4 className="font-medium mb-2">Applications:</h4>
              <ul className="space-y-1 text-xs">
                <li>• Chemical reaction stoichiometry and yield calculations</li>
                <li>• Solution preparation and concentration measurements</li>
                <li>• Gas law applications (PV = nRT)</li>
                <li>• Analytical chemistry and titration calculations</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 