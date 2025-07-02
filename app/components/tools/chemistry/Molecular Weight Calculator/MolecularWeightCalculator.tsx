"use client";

import { useState } from 'react';
import { getToolById } from "@/app/components/tools-categories";
import { periodicTable, parseFormula, calculateMolarMass } from "@/app/components/tools/helper/chemistryData";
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

interface MolecularWeightData {
  formula: string;
  molecularWeight: number;
  elements: Array<{symbol: string, count: number, atomicMass: number, contribution: number}>;
  totalAtoms: number;
  percentComposition: Array<{element: string, percentage: number}>;
}

export default function MolecularWeightCalculator() {
  const [molecularWeightData, setMolecularWeightData] = useState<MolecularWeightData>({
    formula: '',
    molecularWeight: 0,
    elements: [],
    totalAtoms: 0,
    percentComposition: []
  });

  const [isCalculated, setIsCalculated] = useState(false);
  const [copied, setCopied] = useState(false);

  // Calculate molecular weight
  const calculateMolecularWeight = () => {
    if (molecularWeightData.formula.trim()) {
      try {
        const elements = parseFormula(molecularWeightData.formula);
        let totalWeight = 0;
        let totalAtoms = 0;
        const elementContributions: Array<{symbol: string, count: number, atomicMass: number, contribution: number}> = [];
        const percentComposition: Array<{element: string, percentage: number}> = [];

        for (const element of elements) {
          const elementData = periodicTable[element.symbol];
          if (elementData) {
            const contribution = elementData.mass * element.count;
            totalWeight += contribution;
            totalAtoms += element.count;
            
            elementContributions.push({
              symbol: element.symbol,
              count: element.count,
              atomicMass: elementData.mass,
              contribution
            });
          }
        }

        // Calculate percent composition
        for (const element of elementContributions) {
          const percentage = (element.contribution / totalWeight) * 100;
          percentComposition.push({
            element: element.symbol,
            percentage
          });
        }

        setMolecularWeightData(prev => ({
          ...prev,
          molecularWeight: totalWeight,
          elements: elementContributions,
          totalAtoms,
          percentComposition
        }));
        setIsCalculated(true);
      } catch (error) {
        console.error('Error calculating molecular weight:', error);
      }
    }
  };

  // Clear all data
  const clearAll = () => {
    setMolecularWeightData({
      formula: '',
      molecularWeight: 0,
      elements: [],
      totalAtoms: 0,
      percentComposition: []
    });
    setIsCalculated(false);
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    const content = `Formula: ${molecularWeightData.formula}
Molecular Weight: ${molecularWeightData.molecularWeight.toFixed(2)} g/mol
Total Atoms: ${molecularWeightData.totalAtoms}
Elements: ${molecularWeightData.elements.map(e => `${e.symbol}${e.count > 1 ? e.count : ''}`).join('')}`;
    
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };

  // Chart data for element contributions
  const elementData = molecularWeightData.elements.map(element => ({
    element: element.symbol,
    contribution: element.contribution,
    color: `hsl(${Math.random() * 360}, 70%, 50%)`
  }));

  // Chart data for percent composition
  const compositionData = molecularWeightData.percentComposition.map(comp => ({
    element: comp.element,
    percentage: comp.percentage,
    color: `hsl(${Math.random() * 360}, 70%, 50%)`
  }));

  const tool = getToolById("molecular-weight-calculator");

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
              <h3 className="card-title text-base">Calculate Molecular Weight</h3>
              
              {/* Chemical Formula Input */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Chemical Formula</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="text"
                  value={molecularWeightData.formula}
                  onChange={(e) => setMolecularWeightData({ ...molecularWeightData, formula: e.target.value })}
                  placeholder="e.g., H2O, NaCl, C6H12O6"
                  className="input input-bordered w-full"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Enter the chemical formula (use subscripts for numbers)
                  </span>
                </div>
              </div>

              {/* Quick Examples */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Quick Examples</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {['H2O', 'NaCl', 'C6H12O6', 'H2SO4', 'CaCO3'].map((formula) => (
                    <button
                      key={formula}
                      onClick={() => {
                        setMolecularWeightData(prev => ({ ...prev, formula }));
                      }}
                      className="btn btn-outline btn-xs"
                    >
                      {formula}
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
                onClick={calculateMolecularWeight}
                className="btn btn-primary w-full btn-lg"
                disabled={!molecularWeightData.formula.trim()}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Molecular Weight
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter a chemical formula to see results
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
                    <span className="text-base-content/70">Formula:</span>
                    <span className="font-bold text-lg text-primary">{molecularWeightData.formula}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Molecular Weight:</span>
                    <span className="font-bold text-lg text-primary">{molecularWeightData.molecularWeight.toFixed(2)} g/mol</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Atoms:</span>
                    <span className="font-semibold">{molecularWeightData.totalAtoms}</span>
                  </div>
                </div>
                
                {/* Element Breakdown */}
                <div className="mt-4">
                  <h4 className="font-medium mb-2">Element Breakdown:</h4>
                  <div className="space-y-2">
                    {molecularWeightData.elements.map((element, index) => (
                      <div key={index} className="flex justify-between items-center text-sm">
                        <span>{element.symbol} × {element.count}</span>
                        <span>{element.contribution.toFixed(2)} g/mol</span>
                      </div>
                    ))}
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
                  <h3 className="card-title text-base">Element Contributions</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={elementData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="element" />
                        <YAxis />
                        <Tooltip formatter={(value) => [typeof value === 'number' ? value.toFixed(2) + ' g/mol' : String(value), 'Contribution']} />
                        <Bar dataKey="contribution" fill="#8884d8">
                          {elementData.map((entry, index) => (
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
                  <h3 className="card-title text-base">Percent Composition</h3>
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
                          dataKey="percentage"
                          label={({ element, percentage }) => `${element}: ${percentage.toFixed(1)}%`}
                        >
                          {compositionData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value) => [typeof value === 'number' ? value.toFixed(2) + '%' : String(value), 'Percentage']} />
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

      {/* About Molecular Weight Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">
            About Molecular Weight
          </h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Molecular weight (or molecular mass) is the sum of the atomic weights of all atoms in a molecule. 
              It's expressed in atomic mass units (amu) or grams per mole (g/mol) and is essential for stoichiometric calculations.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Calculation:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Sum of atomic weights</li>
                  <li>• Units: g/mol or amu</li>
                  <li>• Based on periodic table</li>
                  <li>• Accounts for isotopes</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Applications:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Stoichiometric calculations</li>
                  <li>• Solution preparation</li>
                  <li>• Gas law calculations</li>
                  <li>• Analytical chemistry</li>
                </ul>
              </div>
            </div>
            <div className="mt-4 p-3 bg-base-200/50 rounded-lg">
              <h4 className="font-medium mb-2">Examples:</h4>
              <ul className="space-y-1 text-xs">
                <li>• H₂O: 2(1.008) + 15.999 = 18.015 g/mol</li>
                <li>• NaCl: 22.990 + 35.453 = 58.443 g/mol</li>
                <li>• C₆H₁₂O₆: 6(12.011) + 12(1.008) + 6(15.999) = 180.156 g/mol</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 