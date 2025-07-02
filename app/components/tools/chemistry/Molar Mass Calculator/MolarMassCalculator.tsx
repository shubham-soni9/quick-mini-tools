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

interface Element {
  symbol: string;
  name: string;
  atomicMass: number;
  count: number;
  contribution: number;
}

interface MolarMassData {
  formula: string;
  elements: Element[];
  molarMass: number;
  totalAtoms: number;
}

export default function MolarMassCalculator() {
  const [molarMassData, setMolarMassData] = useState<MolarMassData>({
    formula: '',
    elements: [],
    molarMass: 0,
    totalAtoms: 0
  });

  const [isCalculated, setIsCalculated] = useState(false);
  const [copied, setCopied] = useState(false);

  // Common elements with their atomic masses
  const elementData: { [key: string]: { name: string; atomicMass: number } } = {
    'H': { name: 'Hydrogen', atomicMass: 1.008 },
    'He': { name: 'Helium', atomicMass: 4.003 },
    'Li': { name: 'Lithium', atomicMass: 6.941 },
    'Be': { name: 'Beryllium', atomicMass: 9.012 },
    'B': { name: 'Boron', atomicMass: 10.811 },
    'C': { name: 'Carbon', atomicMass: 12.011 },
    'N': { name: 'Nitrogen', atomicMass: 14.007 },
    'O': { name: 'Oxygen', atomicMass: 15.999 },
    'F': { name: 'Fluorine', atomicMass: 18.998 },
    'Ne': { name: 'Neon', atomicMass: 20.180 },
    'Na': { name: 'Sodium', atomicMass: 22.990 },
    'Mg': { name: 'Magnesium', atomicMass: 24.305 },
    'Al': { name: 'Aluminum', atomicMass: 26.982 },
    'Si': { name: 'Silicon', atomicMass: 28.086 },
    'P': { name: 'Phosphorus', atomicMass: 30.974 },
    'S': { name: 'Sulfur', atomicMass: 32.065 },
    'Cl': { name: 'Chlorine', atomicMass: 35.453 },
    'K': { name: 'Potassium', atomicMass: 39.098 },
    'Ca': { name: 'Calcium', atomicMass: 40.078 },
    'Fe': { name: 'Iron', atomicMass: 55.845 },
    'Cu': { name: 'Copper', atomicMass: 63.546 },
    'Zn': { name: 'Zinc', atomicMass: 65.380 },
    'Ag': { name: 'Silver', atomicMass: 107.868 },
    'Au': { name: 'Gold', atomicMass: 196.967 },
    'Hg': { name: 'Mercury', atomicMass: 200.590 },
    'Pb': { name: 'Lead', atomicMass: 207.2 }
  };

  // Parse chemical formula
  const parseFormula = (formula: string): Element[] => {
    const elements: Element[] = [];
    const regex = /([A-Z][a-z]?)(\d*)/g;
    let match;

    while ((match = regex.exec(formula)) !== null) {
      const symbol = match[1];
      const count = match[2] ? parseInt(match[2]) : 1;
      
      if (elementData[symbol]) {
        const existingElement = elements.find(el => el.symbol === symbol);
        if (existingElement) {
          existingElement.count += count;
          existingElement.contribution = existingElement.atomicMass * existingElement.count;
        } else {
          elements.push({
            symbol,
            name: elementData[symbol].name,
            atomicMass: elementData[symbol].atomicMass,
            count,
            contribution: elementData[symbol].atomicMass * count
          });
        }
      }
    }

    return elements;
  };

  // Calculate molar mass
  const calculateMolarMass = () => {
    if (!molarMassData.formula.trim()) return;

    const elements = parseFormula(molarMassData.formula);
    const molarMass = elements.reduce((sum, element) => sum + element.contribution, 0);
    const totalAtoms = elements.reduce((sum, element) => sum + element.count, 0);

    setMolarMassData(prev => ({
      ...prev,
      elements,
      molarMass: Math.round(molarMass * 1000) / 1000, // 3 decimal places
      totalAtoms
    }));
    setIsCalculated(true);
  };

  // Clear all data
  const clearAll = () => {
    setMolarMassData({
      formula: '',
      elements: [],
      molarMass: 0,
      totalAtoms: 0
    });
    setIsCalculated(false);
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    const content = `Formula: ${molarMassData.formula}
Molar Mass: ${molarMassData.molarMass} g/mol
Total Atoms: ${molarMassData.totalAtoms}

Element Breakdown:
${molarMassData.elements.map(element => 
  `${element.symbol} (${element.name}): ${element.count} × ${element.atomicMass} = ${element.contribution.toFixed(3)} g/mol`
).join('\n')}`;
    
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };

  // Chart data for element contribution
  const elementContributionData = molarMassData.elements.map((element, index) => ({
    element: element.symbol,
    contribution: element.contribution,
    percentage: molarMassData.molarMass > 0 ? (element.contribution / molarMassData.molarMass) * 100 : 0,
    color: `hsl(${index * 60}, 70%, 60%)`
  }));

  // Chart data for atom count
  const atomCountData = molarMassData.elements.map((element, index) => ({
    element: element.symbol,
    count: element.count,
    color: `hsl(${index * 60}, 70%, 60%)`
  }));

  const tool = getToolById("molar-mass-calculator");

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
              <h3 className="card-title text-base">Chemical Formula</h3>
              
              {/* Chemical Formula */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Chemical Formula</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="text"
                  value={molarMassData.formula}
                  onChange={(e) => setMolarMassData({ ...molarMassData, formula: e.target.value })}
                  placeholder="e.g., H2O, C6H12O6, NaCl"
                  className="input input-bordered w-full"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Enter the chemical formula (e.g., H2O for water)
                  </span>
                </div>
              </div>

              {/* Common Examples */}
              <div className="space-y-2">
                <h4 className="font-medium text-sm">Common Examples:</h4>
                <div className="flex flex-wrap gap-2">
                  {['H2O', 'CO2', 'NaCl', 'C6H12O6', 'H2SO4', 'CaCO3'].map((example) => (
                    <button
                      key={example}
                      onClick={() => setMolarMassData({ ...molarMassData, formula: example })}
                      className="btn btn-outline btn-xs"
                    >
                      {example}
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
        <div className="space-y-3">
          {/* Calculate Button */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <button
                onClick={calculateMolarMass}
                className="btn btn-primary w-full btn-lg"
                disabled={!molarMassData.formula.trim()}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Molar Mass
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter chemical formula and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Molar Mass Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Molar Mass Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Formula:</span>
                    <span className="font-bold text-lg text-primary">{molarMassData.formula}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Molar Mass:</span>
                    <span className="font-bold text-lg text-warning">{molarMassData.molarMass} g/mol</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Total Atoms:</span>
                    <span className="font-semibold text-info">{molarMassData.totalAtoms}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Elements:</span>
                    <span className="font-semibold text-success">{molarMassData.elements.length}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Element Breakdown Table */}
      {isCalculated && molarMassData.elements.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Element Breakdown</h3>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Element</th>
                    <th>Symbol</th>
                    <th>Atomic Mass (u)</th>
                    <th>Count</th>
                    <th>Contribution (g/mol)</th>
                  </tr>
                </thead>
                <tbody>
                  {molarMassData.elements.map((element, index) => (
                    <tr key={index}>
                      <td>{element.name}</td>
                      <td className="font-mono">{element.symbol}</td>
                      <td className="font-mono">{element.atomicMass}</td>
                      <td className="font-mono">{element.count}</td>
                      <td className="font-mono">{element.contribution.toFixed(3)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Charts Section */}
      {isCalculated && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Mass Contribution Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Mass Contribution</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={elementContributionData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ element, contribution }) => `${element}: ${contribution.toFixed(1)}`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="contribution"
                    >
                      {elementContributionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [typeof value === 'number' ? `${value.toFixed(3)} g/mol` : String(value), 'Contribution']} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Atom Count Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Atom Count</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={atomCountData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="element" />
                    <YAxis />
                    <Tooltip formatter={(value) => [value, 'Atoms']} />
                    <Bar dataKey="count" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* About Molar Mass Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">
            About Molar Mass
          </h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Molar mass is the mass of one mole of a substance, typically expressed in grams per mole (g/mol). 
              It is calculated by summing the atomic masses of all atoms in the chemical formula. This value is 
              essential for stoichiometric calculations and converting between mass and moles.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Calculation Method:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Identify each element in the formula</li>
                  <li>• Multiply atomic mass by atom count</li>
                  <li>• Sum all contributions</li>
                  <li>• Result is molar mass in g/mol</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Key Applications:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Stoichiometry:</strong> Mass-mole conversions</li>
                  <li>• <strong>Concentration:</strong> Molarity calculations</li>
                  <li>• <strong>Reactions:</strong> Limiting reactant problems</li>
                  <li>• <strong>Gas Laws:</strong> Ideal gas calculations</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 