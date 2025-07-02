"use client";

import { useState } from 'react';
import { getToolById } from "@/app/components/tools-categories";
import {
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
  ResponsiveContainer
} from 'recharts';

interface AtomicMassData {
  protons: number;
  neutrons: number;
  atomicMass: number;
  atomicMassKg: number;
  totalNucleons: number;
}

export default function AtomicMassCalculator() {
  const [atomicMassData, setAtomicMassData] = useState<AtomicMassData>({
    protons: 0,
    neutrons: 0,
    atomicMass: 0,
    atomicMassKg: 0,
    totalNucleons: 0
  });

  const [isCalculated, setIsCalculated] = useState(false);
  const [copied, setCopied] = useState(false);

  // Constants
  const PROTON_MASS = 1.007825; // u
  const NEUTRON_MASS = 1.008665; // u
  const U_TO_KG = 1.66053907e-27; // kg per atomic mass unit

  // Calculate atomic mass
  const calculateAtomicMass = () => {
    const totalNucleons = atomicMassData.protons + atomicMassData.neutrons;
    const atomicMass = (atomicMassData.protons * PROTON_MASS) + (atomicMassData.neutrons * NEUTRON_MASS);
    const atomicMassKg = atomicMass * U_TO_KG;

    setAtomicMassData(prev => ({
      ...prev,
      atomicMass: Math.round(atomicMass * 1000000) / 1000000, // 6 decimal places
      atomicMassKg: Math.round(atomicMassKg * 1e30) / 1e30, // Scientific notation precision
      totalNucleons
    }));
    setIsCalculated(true);
  };

  // Clear all data
  const clearAll = () => {
    setAtomicMassData({
      protons: 0,
      neutrons: 0,
      atomicMass: 0,
      atomicMassKg: 0,
      totalNucleons: 0
    });
    setIsCalculated(false);
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    const content = `Protons: ${atomicMassData.protons}
Neutrons: ${atomicMassData.neutrons}
Total Nucleons: ${atomicMassData.totalNucleons}
Atomic Mass: ${atomicMassData.atomicMass} u
Atomic Mass: ${atomicMassData.atomicMassKg.toExponential(3)} kg`;
    
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };

  // Chart data for nucleon composition
  const nucleonData = [
    { name: 'Protons', value: atomicMassData.protons, color: '#FF6B6B' },
    { name: 'Neutrons', value: atomicMassData.neutrons, color: '#4ECDC4' }
  ];

  // Chart data for mass contribution
  const massContributionData = [
    { 
      particle: 'Protons', 
      mass: atomicMassData.protons * PROTON_MASS, 
      percentage: atomicMassData.atomicMass > 0 ? (atomicMassData.protons * PROTON_MASS / atomicMassData.atomicMass) * 100 : 0,
      color: '#FF6B6B' 
    },
    { 
      particle: 'Neutrons', 
      mass: atomicMassData.neutrons * NEUTRON_MASS, 
      percentage: atomicMassData.atomicMass > 0 ? (atomicMassData.neutrons * NEUTRON_MASS / atomicMassData.atomicMass) * 100 : 0,
      color: '#4ECDC4' 
    }
  ];

  const tool = getToolById("atomic-mass-calculator");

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
              <h3 className="card-title text-base">Nucleon Count</h3>
              
              {/* Number of Protons */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Number of Protons</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="number"
                  value={atomicMassData.protons || ''}
                  onChange={(e) => setAtomicMassData({ ...atomicMassData, protons: Number(e.target.value) })}
                  placeholder="Enter number of protons"
                  className="input input-bordered w-full"
                  min="0"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Number of protons in the nucleus
                  </span>
                </div>
              </div>

              {/* Number of Neutrons */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Number of Neutrons</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="number"
                  value={atomicMassData.neutrons || ''}
                  onChange={(e) => setAtomicMassData({ ...atomicMassData, neutrons: Number(e.target.value) })}
                  placeholder="Enter number of neutrons"
                  className="input input-bordered w-full"
                  min="0"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Number of neutrons in the nucleus
                  </span>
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
                onClick={calculateAtomicMass}
                className="btn btn-primary w-full btn-lg"
                disabled={atomicMassData.protons < 0 || atomicMassData.neutrons < 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Atomic Mass
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter number of protons and neutrons to see results
                </p>
              )}
            </div>
          </div>

          {/* Atomic Mass Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Atomic Mass Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Nucleons:</span>
                    <span className="font-bold text-lg text-primary">{atomicMassData.totalNucleons}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Protons:</span>
                    <span className="font-semibold text-error">{atomicMassData.protons}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Neutrons:</span>
                    <span className="font-semibold text-info">{atomicMassData.neutrons}</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Atomic Mass:</span>
                    <span className="font-semibold text-warning">{atomicMassData.atomicMass} u</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">In Kilograms:</span>
                    <span className="font-semibold text-success">{atomicMassData.atomicMassKg.toExponential(3)} kg</span>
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
          {/* Nucleon Composition Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Nucleon Composition</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={nucleonData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {nucleonData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Mass Contribution Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Mass Contribution</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={massContributionData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="particle" />
                    <YAxis />
                    <Tooltip formatter={(value, name) => {
                      if (typeof value === 'number') {
                        return [name === 'mass' ? `${value.toFixed(3)} u` : `${value.toFixed(1)}%`, name === 'mass' ? 'Mass' : 'Percentage'];
                      }
                      return [value, name];
                    }} />
                    <Bar dataKey="mass" fill="#8884d8" name="Mass" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* About Atomic Mass Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">
            About Atomic Mass
          </h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Atomic mass is the mass of an atom, typically expressed in atomic mass units (u) or unified atomic mass units. 
              It represents the weighted average mass of all naturally occurring isotopes of an element, taking into account 
              their relative abundances.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Key Concepts:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Atomic Mass Unit (u):</strong> 1/12th mass of carbon-12</li>
                  <li>• <strong>Proton Mass:</strong> 1.007825 u</li>
                  <li>• <strong>Neutron Mass:</strong> 1.008665 u</li>
                  <li>• <strong>Electron Mass:</strong> 0.000549 u (negligible)</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Important Notes:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Mass defect reduces actual mass</li>
                  <li>• Binding energy affects total mass</li>
                  <li>• Isotopes have different masses</li>
                  <li>• Natural abundance affects average</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 