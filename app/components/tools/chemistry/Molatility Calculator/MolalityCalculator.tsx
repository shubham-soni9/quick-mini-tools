"use client";

import { useState } from 'react';
import { getToolById } from "@/app/components/tools-categories";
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
  Pie
} from 'recharts';

interface MolalityData {
  molesOfSolute: number;
  massOfSolvent: number;
  molality: number;
  molarity: number;
  density: number;
  massPercent: number;
  moleFraction: number;
}

export default function MolalityCalculator() {
  const [molalityData, setMolalityData] = useState<MolalityData>({
    molesOfSolute: 0,
    massOfSolvent: 0,
    molality: 0,
    molarity: 0,
    density: 1,
    massPercent: 0,
    moleFraction: 0
  });

  const [isCalculated, setIsCalculated] = useState(false);
  const [copied, setCopied] = useState(false);

  // Calculate molality
  const calculateMolality = () => {
    if (molalityData.molesOfSolute > 0 && molalityData.massOfSolvent > 0) {
      const molality = molalityData.molesOfSolute / (molalityData.massOfSolvent / 1000); // Convert kg to g
      const totalMass = molalityData.massOfSolvent + (molalityData.molesOfSolute * 58.44); // Assuming NaCl for density calc
      const volume = totalMass / molalityData.density; // L
      const molarity = molalityData.molesOfSolute / volume;
      const massPercent = (molalityData.molesOfSolute * 58.44 / totalMass) * 100;
      const moleFraction = molalityData.molesOfSolute / (molalityData.molesOfSolute + (molalityData.massOfSolvent / 18.015)); // Assuming water

      setMolalityData(prev => ({
        ...prev,
        molality,
        molarity,
        massPercent,
        moleFraction
      }));
      setIsCalculated(true);
    }
  };

  // Clear all data
  const clearAll = () => {
    setMolalityData({
      molesOfSolute: 0,
      massOfSolvent: 0,
      molality: 0,
      molarity: 0,
      density: 1,
      massPercent: 0,
      moleFraction: 0
    });
    setIsCalculated(false);
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    const content = `Moles of Solute: ${molalityData.molesOfSolute} mol
Mass of Solvent: ${molalityData.massOfSolvent} g
Molality: ${molalityData.molality.toFixed(4)} mol/kg
Molarity: ${molalityData.molarity.toFixed(4)} mol/L
Mass Percent: ${molalityData.massPercent.toFixed(2)}%
Mole Fraction: ${molalityData.moleFraction.toFixed(4)}`;
    
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };

  // Chart data for concentration comparison
  const concentrationData = [
    { 
      type: 'Molality', 
      value: molalityData.molality, 
      unit: 'mol/kg',
      color: '#FF6B6B' 
    },
    { 
      type: 'Molarity', 
      value: molalityData.molarity, 
      unit: 'mol/L',
      color: '#4ECDC4' 
    }
  ];

  // Chart data for composition
  const compositionData = [
    { 
      component: 'Solute', 
      mass: molalityData.molesOfSolute * 58.44, 
      color: '#FF6B6B' 
    },
    { 
      component: 'Solvent', 
      mass: molalityData.massOfSolvent, 
      color: '#4ECDC4' 
    }
  ];

  const tool = getToolById("molality-calculator");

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
              <h3 className="card-title text-base">Calculate Molality</h3>
              
              {/* Moles of Solute */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Moles of Solute (mol)</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="number"
                  value={molalityData.molesOfSolute || ''}
                  onChange={(e) => setMolalityData({ ...molalityData, molesOfSolute: Number(e.target.value) })}
                  placeholder="Enter moles of solute"
                  className="input input-bordered w-full"
                  min="0"
                  step="0.001"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Number of moles of solute dissolved
                  </span>
                </div>
              </div>

              {/* Mass of Solvent */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Mass of Solvent (g)</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="number"
                  value={molalityData.massOfSolvent || ''}
                  onChange={(e) => setMolalityData({ ...molalityData, massOfSolvent: Number(e.target.value) })}
                  placeholder="Enter mass of solvent in grams"
                  className="input input-bordered w-full"
                  min="0"
                  step="0.1"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Mass of solvent in grams (typically water)
                  </span>
                </div>
              </div>

              {/* Solution Density */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Solution Density (g/mL)</span>
                  <span className="label-text-alt text-base-content/60">Optional</span>
                </label>
                <input
                  type="number"
                  value={molalityData.density}
                  onChange={(e) => setMolalityData({ ...molalityData, density: Number(e.target.value) })}
                  placeholder="Enter solution density"
                  className="input input-bordered w-full"
                  min="0.5"
                  max="3"
                  step="0.01"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Density of the solution (default: 1.00 g/mL for dilute solutions)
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
                    { moles: 1, mass: 1000, label: '1M in 1kg' },
                    { moles: 0.5, mass: 500, label: '0.5M in 500g' },
                    { moles: 2, mass: 2000, label: '2M in 2kg' }
                  ].map((example, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setMolalityData(prev => ({
                          ...prev,
                          molesOfSolute: example.moles,
                          massOfSolvent: example.mass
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
                onClick={calculateMolality}
                className="btn btn-primary w-full btn-lg"
                disabled={molalityData.molesOfSolute <= 0 || molalityData.massOfSolvent <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Molality
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter moles of solute and mass of solvent to see results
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
                    <span className="text-base-content/70">Molality:</span>
                    <span className="font-bold text-lg text-primary">{molalityData.molality.toFixed(4)} mol/kg</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Molarity:</span>
                    <span className="font-semibold">{molalityData.molarity.toFixed(4)} mol/L</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Mass Percent:</span>
                    <span className="font-semibold">{molalityData.massPercent.toFixed(2)}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Mole Fraction:</span>
                    <span className="font-semibold">{molalityData.moleFraction.toFixed(4)}</span>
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
                  <h3 className="card-title text-base">Concentration Comparison</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={concentrationData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="type" />
                        <YAxis />
                        <Tooltip formatter={(value, name) => [typeof value === 'number' ? value.toFixed(4) : String(value), name]} />
                        <Bar dataKey="value" fill="#8884d8">
                          {concentrationData.map((entry, index) => (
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
                  <h3 className="card-title text-base">Solution Composition</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={compositionData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="mass"
                          label={({ component, mass }) => `${component}: ${mass.toFixed(1)}g`}
                        >
                          {compositionData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value) => [typeof value === 'number' ? value.toFixed(1) + ' g' : String(value), 'Mass']} />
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

      {/* About Molality Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">
            About Molality
          </h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Molality is a measure of solute concentration that expresses the number of moles of solute per kilogram of solvent. 
              Unlike molarity, molality is temperature-independent and is particularly useful for colligative properties.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Formula:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Molality = moles solute / kg solvent</li>
                  <li>• Units: mol/kg or m</li>
                  <li>• Temperature independent</li>
                  <li>• Used for colligative properties</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Advantages:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Independent of temperature</li>
                  <li>• Independent of pressure</li>
                  <li>• Useful for colligative properties</li>
                  <li>• Precise for dilute solutions</li>
                </ul>
              </div>
            </div>
            <div className="mt-4 p-3 bg-base-200/50 rounded-lg">
              <h4 className="font-medium mb-2">Applications:</h4>
              <ul className="space-y-1 text-xs">
                <li>• Boiling point elevation calculations</li>
                <li>• Freezing point depression studies</li>
                <li>• Osmotic pressure measurements</li>
                <li>• Vapor pressure lowering</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 