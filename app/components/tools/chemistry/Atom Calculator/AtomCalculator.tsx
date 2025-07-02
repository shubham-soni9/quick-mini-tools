"use client";

import { useState } from 'react';
import { getToolById } from "@/app/components/tools-categories";
import chemistryData, { periodicTable, getElementData } from "@/app/components/tools/helper/chemistryData";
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

interface AtomData {
  element: string;
  atomicNumber: number;
  protons: number;
  neutrons: number;
  electrons: number;
  massNumber: number;
  atomicMass: number;
}

export default function AtomCalculator() {
  const [atomData, setAtomData] = useState<AtomData>({
    element: '',
    atomicNumber: 0,
    protons: 0,
    neutrons: 0,
    electrons: 0,
    massNumber: 0,
    atomicMass: 0
  });

  const [isCalculated, setIsCalculated] = useState(false);
  const [copied, setCopied] = useState(false);

  // Calculate atom properties
  const calculateAtom = () => {
    const protons = atomData.atomicNumber;
    const neutrons = atomData.massNumber - atomData.atomicNumber;
    const electrons = atomData.atomicNumber; // Neutral atom
    const atomicMass = atomData.massNumber;

    setAtomData(prev => ({
      ...prev,
      protons,
      neutrons,
      electrons,
      atomicMass
    }));
    setIsCalculated(true);
  };

  // Get element data by symbol
  const getElementBySymbol = (symbol: string) => {
    return getElementData(symbol);
  };

  // Clear all data
  const clearAll = () => {
    setAtomData({
      element: '',
      atomicNumber: 0,
      protons: 0,
      neutrons: 0,
      electrons: 0,
      massNumber: 0,
      atomicMass: 0
    });
    setIsCalculated(false);
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    const content = `Element: ${atomData.element}
Atomic Number: ${atomData.atomicNumber}
Protons: ${atomData.protons}
Neutrons: ${atomData.neutrons}
Electrons: ${atomData.electrons}
Mass Number: ${atomData.massNumber}
Atomic Mass: ${atomData.atomicMass} u`;
    
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };

  // Chart data for subatomic particles
  const particleData = [
    { name: 'Protons', value: atomData.protons, color: '#FF6B6B' },
    { name: 'Neutrons', value: atomData.neutrons, color: '#4ECDC4' },
    { name: 'Electrons', value: atomData.electrons, color: '#45B7D1' }
  ];

  // Chart data for mass comparison
  const massData = [
    { particle: 'Protons', mass: atomData.protons * 1.007825, color: '#FF6B6B' },
    { particle: 'Neutrons', mass: atomData.neutrons * 1.008665, color: '#4ECDC4' }
  ];

  const tool = getToolById("atom-calculator");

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
              <h3 className="card-title text-base">Atom Properties</h3>
              
              {/* Element Symbol */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Element Symbol</span>
                  <span className="label-text-alt text-base-content/60">Optional</span>
                </label>
                <input
                  type="text"
                  value={atomData.element}
                  onChange={(e) => {
                    const symbol = e.target.value.toUpperCase();
                    setAtomData({ ...atomData, element: symbol });
                    const elementData = getElementBySymbol(symbol);
                    if (elementData) {
                      setAtomData(prev => ({
                        ...prev,
                        element: symbol,
                        atomicNumber: elementData.atomicNumber
                      }));
                    }
                  }}
                  placeholder="e.g., C, H, O, Fe"
                  className="input input-bordered w-full"
                  maxLength={2}
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Chemical symbol of the element (auto-fills atomic number)
                  </span>
                </div>
              </div>

              {/* Atomic Number */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Atomic Number (Z)</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="number"
                  value={atomData.atomicNumber || ''}
                  onChange={(e) => setAtomData({ ...atomData, atomicNumber: Number(e.target.value) })}
                  placeholder="Enter atomic number"
                  className="input input-bordered w-full"
                  min="1"
                  max="118"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Number of protons in the nucleus (1-118)
                  </span>
                </div>
              </div>

              {/* Mass Number */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Mass Number (A)</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="number"
                  value={atomData.massNumber || ''}
                  onChange={(e) => setAtomData({ ...atomData, massNumber: Number(e.target.value) })}
                  placeholder="Enter mass number"
                  className="input input-bordered w-full"
                  min="1"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Sum of protons and neutrons in the nucleus
                  </span>
                </div>
              </div>

              {/* Quick Examples */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Quick Examples</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {['H', 'C', 'O', 'N', 'Fe'].map((symbol) => (
                    <button
                      key={symbol}
                      onClick={() => {
                        const elementData = getElementBySymbol(symbol);
                        if (elementData) {
                          setAtomData({
                            element: symbol,
                            atomicNumber: elementData.atomicNumber,
                            protons: elementData.atomicNumber,
                            neutrons: Math.round(elementData.mass) - elementData.atomicNumber,
                            electrons: elementData.atomicNumber,
                            massNumber: Math.round(elementData.mass),
                            atomicMass: elementData.mass
                          });
                          setIsCalculated(true);
                        }
                      }}
                      className="btn btn-outline btn-xs"
                    >
                      {symbol}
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
                onClick={calculateAtom}
                className="btn btn-primary w-full btn-lg"
                disabled={atomData.atomicNumber <= 0 || atomData.massNumber <= 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Atom Properties
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter atomic number and mass number to see results
                </p>
              )}
            </div>
          </div>

          {/* Atom Results - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Atom Results</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Element:</span>
                    <span className="font-bold text-lg text-primary">{atomData.element}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Atomic Number:</span>
                    <span className="font-semibold">{atomData.atomicNumber}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Protons:</span>
                    <span className="font-semibold">{atomData.protons}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Neutrons:</span>
                    <span className="font-semibold">{atomData.neutrons}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Electrons:</span>
                    <span className="font-semibold">{atomData.electrons}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Mass Number:</span>
                    <span className="font-semibold">{atomData.massNumber}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Atomic Mass:</span>
                    <span className="font-semibold">{atomData.atomicMass} u</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Subatomic Particles</h3>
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
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}`}
                      >
                        {particleData.map((entry, index) => (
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
          )}
        </div>
      </div>

      {/* About Atoms Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">
            About Atoms
          </h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              An atom is the smallest unit of matter that retains the properties of an element. It consists of a nucleus 
              containing protons and neutrons, surrounded by electrons in energy levels.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Subatomic Particles:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Protons: Positive charge, in nucleus</li>
                  <li>• Neutrons: No charge, in nucleus</li>
                  <li>• Electrons: Negative charge, in shells</li>
                  <li>• Atomic number = number of protons</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Key Properties:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Mass number = protons + neutrons</li>
                  <li>• Atomic mass ≈ mass number</li>
                  <li>• Neutral atom: protons = electrons</li>
                  <li>• Isotopes: same protons, different neutrons</li>
                </ul>
              </div>
            </div>
            <div className="mt-4 p-3 bg-base-200/50 rounded-lg">
              <h4 className="font-medium mb-2">Applications:</h4>
              <ul className="space-y-1 text-xs">
                <li>• Understanding chemical bonding and reactions</li>
                <li>• Nuclear physics and radioactivity</li>
                <li>• Mass spectrometry and isotopic analysis</li>
                <li>• Atomic structure and quantum mechanics</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 