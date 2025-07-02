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

interface Isotope {
  massNumber: number;
  isotopicMass: number;
  naturalAbundance: number;
  contribution: number;
}

interface AverageAtomicMassData {
  element: string;
  isotopes: Isotope[];
  averageAtomicMass: number;
  totalAbundance: number;
}

export default function AverageAtomicMassCalculator() {
  const [atomicMassData, setAtomicMassData] = useState<AverageAtomicMassData>({
    element: '',
    isotopes: [],
    averageAtomicMass: 0,
    totalAbundance: 0
  });

  const [currentIsotope, setCurrentIsotope] = useState<Isotope>({
    massNumber: 0,
    isotopicMass: 0,
    naturalAbundance: 0,
    contribution: 0
  });

  const [isCalculated, setIsCalculated] = useState(false);
  const [copied, setCopied] = useState(false);

  // Add isotope to the list
  const addIsotope = () => {
    if (currentIsotope.massNumber > 0 && currentIsotope.isotopicMass > 0 && currentIsotope.naturalAbundance > 0) {
      const contribution = (currentIsotope.isotopicMass * currentIsotope.naturalAbundance) / 100;
      const newIsotope = { ...currentIsotope, contribution };
      
      setAtomicMassData(prev => ({
        ...prev,
        isotopes: [...prev.isotopes, newIsotope]
      }));
      
      setCurrentIsotope({
        massNumber: 0,
        isotopicMass: 0,
        naturalAbundance: 0,
        contribution: 0
      });
    }
  };

  // Remove isotope from the list
  const removeIsotope = (index: number) => {
    setAtomicMassData(prev => ({
      ...prev,
      isotopes: prev.isotopes.filter((_, i) => i !== index)
    }));
  };

  // Calculate average atomic mass
  const calculateAverageAtomicMass = () => {
    if (atomicMassData.isotopes.length === 0) return;

    const totalContribution = atomicMassData.isotopes.reduce((sum, isotope) => sum + isotope.contribution, 0);
    const totalAbundance = atomicMassData.isotopes.reduce((sum, isotope) => sum + isotope.naturalAbundance, 0);

    setAtomicMassData(prev => ({
      ...prev,
      averageAtomicMass: Math.round(totalContribution * 1000000) / 1000000, // 6 decimal places
      totalAbundance
    }));
    setIsCalculated(true);
  };

  // Clear all data
  const clearAll = () => {
    setAtomicMassData({
      element: '',
      isotopes: [],
      averageAtomicMass: 0,
      totalAbundance: 0
    });
    setCurrentIsotope({
      massNumber: 0,
      isotopicMass: 0,
      naturalAbundance: 0,
      contribution: 0
    });
    setIsCalculated(false);
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    const content = `Element: ${atomicMassData.element}
Average Atomic Mass: ${atomicMassData.averageAtomicMass} u
Total Abundance: ${atomicMassData.totalAbundance}%

Isotopes:
${atomicMassData.isotopes.map((isotope, index) => 
  `${index + 1}. Mass Number: ${isotope.massNumber}, Isotopic Mass: ${isotope.isotopicMass} u, Abundance: ${isotope.naturalAbundance}%`
).join('\n')}`;
    
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };

  // Chart data for isotope abundance
  const abundanceData = atomicMassData.isotopes.map((isotope, index) => ({
    name: `A=${isotope.massNumber}`,
    abundance: isotope.naturalAbundance,
    mass: isotope.isotopicMass,
    color: `hsl(${index * 60}, 70%, 60%)`
  }));

  // Chart data for mass contribution
  const contributionData = atomicMassData.isotopes.map((isotope, index) => ({
    isotope: `A=${isotope.massNumber}`,
    contribution: isotope.contribution,
    color: `hsl(${index * 60}, 70%, 60%)`
  }));

  const tool = getToolById("average-atomic-mass-calculator");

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
              <h3 className="card-title text-base">Element and Isotopes</h3>
              
              {/* Element Name */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Element Name</span>
                  <span className="label-text-alt text-base-content/60">Optional</span>
                </label>
                <input
                  type="text"
                  value={atomicMassData.element}
                  onChange={(e) => setAtomicMassData({ ...atomicMassData, element: e.target.value })}
                  placeholder="e.g., Carbon, Hydrogen, Oxygen"
                  className="input input-bordered w-full"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Name of the chemical element
                  </span>
                </div>
              </div>

              {/* Add Isotope Section */}
              <div className="space-y-3 p-4 bg-base-200/50 rounded-lg">
                <h4 className="font-medium">Add Isotope</h4>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {/* Mass Number */}
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text text-sm">Mass Number (A)</span>
                    </label>
                    <input
                      type="number"
                      value={currentIsotope.massNumber || ''}
                      onChange={(e) => setCurrentIsotope({ ...currentIsotope, massNumber: Number(e.target.value) })}
                      placeholder="e.g., 12"
                      className="input input-bordered input-sm"
                      min="1"
                    />
                  </div>

                  {/* Isotopic Mass */}
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text text-sm">Isotopic Mass (u)</span>
                    </label>
                    <input
                      type="number"
                      value={currentIsotope.isotopicMass || ''}
                      onChange={(e) => setCurrentIsotope({ ...currentIsotope, isotopicMass: Number(e.target.value) })}
                      placeholder="e.g., 12.0000"
                      className="input input-bordered input-sm"
                      min="0"
                      step="0.0001"
                    />
                  </div>

                  {/* Natural Abundance */}
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text text-sm">Abundance (%)</span>
                    </label>
                    <input
                      type="number"
                      value={currentIsotope.naturalAbundance || ''}
                      onChange={(e) => setCurrentIsotope({ ...currentIsotope, naturalAbundance: Number(e.target.value) })}
                      placeholder="e.g., 98.93"
                      className="input input-bordered input-sm"
                      min="0"
                      max="100"
                      step="0.01"
                    />
                  </div>
                </div>

                <button
                  onClick={addIsotope}
                  disabled={currentIsotope.massNumber <= 0 || currentIsotope.isotopicMass <= 0 || currentIsotope.naturalAbundance <= 0}
                  className="btn btn-primary btn-sm"
                >
                  Add Isotope
                </button>
              </div>

              {/* Isotopes List */}
              {atomicMassData.isotopes.length > 0 && (
                <div className="space-y-2">
                  <h4 className="font-medium">Added Isotopes</h4>
                  <div className="overflow-x-auto">
                    <table className="table table-zebra w-full">
                      <thead>
                        <tr>
                          <th>Mass Number</th>
                          <th>Isotopic Mass (u)</th>
                          <th>Abundance (%)</th>
                          <th>Contribution</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {atomicMassData.isotopes.map((isotope, index) => (
                          <tr key={index}>
                            <td>{isotope.massNumber}</td>
                            <td>{isotope.isotopicMass}</td>
                            <td>{isotope.naturalAbundance}%</td>
                            <td>{isotope.contribution.toFixed(6)}</td>
                            <td>
                              <button
                                onClick={() => removeIsotope(index)}
                                className="btn btn-error btn-xs"
                              >
                                Remove
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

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
                onClick={calculateAverageAtomicMass}
                className="btn btn-primary w-full btn-lg"
                disabled={atomicMassData.isotopes.length === 0}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Average Mass
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Add isotopes and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Average Atomic Mass Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Average Atomic Mass</h3>
                <div className="space-y-3">
                  {atomicMassData.element && (
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Element:</span>
                      <span className="font-bold text-lg text-primary">{atomicMassData.element}</span>
                    </div>
                  )}
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Average Mass:</span>
                    <span className="font-bold text-lg text-warning">{atomicMassData.averageAtomicMass} u</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Abundance:</span>
                    <span className="font-semibold text-info">{atomicMassData.totalAbundance}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Isotopes Count:</span>
                    <span className="font-semibold text-success">{atomicMassData.isotopes.length}</span>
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
          {/* Isotope Abundance Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Isotope Abundance</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={abundanceData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, abundance }) => `${name}: ${abundance}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="abundance"
                    >
                      {abundanceData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [`${value}%`, 'Abundance']} />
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
                  <BarChart data={contributionData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="isotope" />
                    <YAxis />
                    <Tooltip formatter={(value) => [typeof value === 'number' ? `${value.toFixed(6)} u` : String(value), 'Contribution']} />
                    <Bar dataKey="contribution" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* About Average Atomic Mass Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">
            About Average Atomic Mass
          </h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              The average atomic mass of an element is the weighted average of the masses of all naturally occurring 
              isotopes of that element, taking into account their relative abundances. This value appears on the 
              periodic table and is used in chemical calculations.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Calculation Method:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Multiply each isotopic mass by its abundance</li>
                  <li>• Sum all contributions</li>
                  <li>• Divide by total abundance (usually 100%)</li>
                  <li>• Result is the weighted average mass</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Key Concepts:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Isotopes:</strong> Same element, different neutron count</li>
                  <li>• <strong>Natural Abundance:</strong> Percentage of each isotope</li>
                  <li>• <strong>Weighted Average:</strong> Accounts for abundance</li>
                  <li>• <strong>Periodic Table Value:</strong> Shows average mass</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 