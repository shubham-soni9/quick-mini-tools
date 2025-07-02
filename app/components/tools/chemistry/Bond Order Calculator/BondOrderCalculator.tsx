"use client";

import { useState, useEffect } from 'react';
import { getToolById } from '@/app/components/tools-categories';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

interface BondOrderResult {
  bondOrder: number;
  bondType: string;
  bondStrength: string;
  bondLength: number;
  bondEnergy: number;
  isStable: boolean;
  explanation: string;
}

interface LewisStructure {
  element: string;
  valenceElectrons: number;
  sharedElectrons: number;
  lonePairs: number;
}

export default function BondOrderCalculator() {
  const [calculationMethod, setCalculationMethod] = useState<'lewis' | 'molecular-orbital'>('lewis');
  const [lewisData, setLewisData] = useState<LewisStructure[]>([
    { element: '', valenceElectrons: 0, sharedElectrons: 0, lonePairs: 0 },
    { element: '', valenceElectrons: 0, sharedElectrons: 0, lonePairs: 0 }
  ]);
  const [molecularOrbitalData, setMolecularOrbitalData] = useState({
    bondingElectrons: 0,
    antibondingElectrons: 0
  });
  const [result, setResult] = useState<BondOrderResult | null>(null);
  const [copied, setCopied] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);

  // Periodic table data for valence electrons
  const periodicTable = {
    'H': 1, 'He': 2, 'Li': 1, 'Be': 2, 'B': 3, 'C': 4, 'N': 5, 'O': 6, 'F': 7, 'Ne': 8,
    'Na': 1, 'Mg': 2, 'Al': 3, 'Si': 4, 'P': 5, 'S': 6, 'Cl': 7, 'Ar': 8,
    'K': 1, 'Ca': 2, 'Sc': 3, 'Ti': 4, 'V': 5, 'Cr': 6, 'Mn': 7, 'Fe': 8, 'Co': 9, 'Ni': 10, 'Cu': 11, 'Zn': 12
  };

  const calculateBondOrder = () => {
    let bondOrder = 0;
    let explanation = '';

    if (calculationMethod === 'lewis') {
      // Calculate bond order using Lewis structure method
      const totalSharedElectrons = lewisData.reduce((sum, atom) => sum + atom.sharedElectrons, 0);
      bondOrder = totalSharedElectrons / 2;
      
      explanation = `Using Lewis structure method: Total shared electrons = ${totalSharedElectrons}, Bond order = ${totalSharedElectrons} ÷ 2 = ${bondOrder}`;
    } else {
      // Calculate bond order using molecular orbital method
      const { bondingElectrons, antibondingElectrons } = molecularOrbitalData;
      bondOrder = (bondingElectrons - antibondingElectrons) / 2;
      
      explanation = `Using molecular orbital method: Bond order = (${bondingElectrons} - ${antibondingElectrons}) ÷ 2 = ${bondOrder}`;
    }

    // Determine bond type and properties
    let bondType = '';
    let bondStrength = '';
    let bondLength = 0;
    let bondEnergy = 0;
    let isStable = false;

    if (bondOrder === 0) {
      bondType = 'No Bond';
      bondStrength = 'No bond formed';
      bondLength = 0;
      bondEnergy = 0;
      isStable = false;
    } else if (bondOrder === 1) {
      bondType = 'Single Bond';
      bondStrength = 'Weak';
      bondLength = 1.54; // Average C-C single bond length in Å
      bondEnergy = 347; // kJ/mol
      isStable = true;
    } else if (bondOrder === 1.5) {
      bondType = 'Resonance Bond';
      bondStrength = 'Intermediate';
      bondLength = 1.40;
      bondEnergy = 523;
      isStable = true;
    } else if (bondOrder === 2) {
      bondType = 'Double Bond';
      bondStrength = 'Strong';
      bondLength = 1.34;
      bondEnergy = 614;
      isStable = true;
    } else if (bondOrder === 3) {
      bondType = 'Triple Bond';
      bondStrength = 'Very Strong';
      bondLength = 1.20;
      bondEnergy = 839;
      isStable = true;
    } else {
      bondType = 'Complex Bond';
      bondStrength = 'Variable';
      bondLength = 1.50;
      bondEnergy = 400;
      isStable = bondOrder > 0;
    }

    setResult({
      bondOrder: Math.round(bondOrder * 100) / 100,
      bondType,
      bondStrength,
      bondLength,
      bondEnergy,
      isStable,
      explanation
    });
    setIsCalculated(true);
  };

  const updateValenceElectrons = (index: number, element: string) => {
    const newLewisData = [...lewisData];
    newLewisData[index].element = element;
    newLewisData[index].valenceElectrons = periodicTable[element as keyof typeof periodicTable] || 0;
    setLewisData(newLewisData);
  };

  const clearAll = () => {
    setLewisData([
      { element: '', valenceElectrons: 0, sharedElectrons: 0, lonePairs: 0 },
      { element: '', valenceElectrons: 0, sharedElectrons: 0, lonePairs: 0 }
    ]);
    setMolecularOrbitalData({ bondingElectrons: 0, antibondingElectrons: 0 });
    setResult(null);
    setIsCalculated(false);
  };

  const copyToClipboard = () => {
    if (!result) return;
    
    const content = `Bond Order: ${result.bondOrder}
Bond Type: ${result.bondType}
Bond Strength: ${result.bondStrength}
Bond Length: ${result.bondLength} Å
Bond Energy: ${result.bondEnergy} kJ/mol
Stability: ${result.isStable ? 'Stable' : 'Unstable'}
${result.explanation}`;
    
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };

  // Chart data for bond properties comparison
  const bondPropertiesData = [
    { bondType: 'Single', energy: 347, length: 1.54, strength: 1 },
    { bondType: 'Double', energy: 614, length: 1.34, strength: 2 },
    { bondType: 'Triple', energy: 839, length: 1.20, strength: 3 }
  ];

  const bondEnergyData = bondPropertiesData.map(item => ({
    bondType: item.bondType,
    energy: item.energy,
    length: item.length
  }));

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  return (
    <div className="space-y-3 mx-auto">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            {/* Calculation Method Selection */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Calculation Method</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <select
                value={calculationMethod}
                onChange={(e) => setCalculationMethod(e.target.value as 'lewis' | 'molecular-orbital')}
                className="select select-bordered w-full"
              >
                <option value="lewis">Lewis Structure Method</option>
                <option value="molecular-orbital">Molecular Orbital Method</option>
              </select>
              <div className="mt-2 text-sm text-base-content/50">
                Choose the method to calculate bond order
              </div>
            </div>

            {/* Lewis Structure Method */}
            {calculationMethod === 'lewis' && (
              <div className="space-y-4">
                <h4 className="font-medium text-base">Lewis Structure Data</h4>
                {lewisData.map((atom, index) => (
                  <div key={index} className="p-4 bg-base-200/50 rounded-lg space-y-3">
                    <h5 className="font-medium">Atom {index + 1}</h5>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="form-control">
                        <label className="label">
                          <span className="label-text text-sm">Element</span>
                        </label>
                        <input
                          type="text"
                          value={atom.element}
                          onChange={(e) => updateValenceElectrons(index, e.target.value)}
                          placeholder="e.g., C, N, O"
                          className="input input-bordered input-sm"
                          maxLength={2}
                        />
                      </div>
                      <div className="form-control">
                        <label className="label">
                          <span className="label-text text-sm">Valence Electrons</span>
                        </label>
                        <input
                          type="number"
                          value={atom.valenceElectrons}
                          readOnly
                          className="input input-bordered input-sm bg-base-200"
                        />
                      </div>
                      <div className="form-control">
                        <label className="label">
                          <span className="label-text text-sm">Shared Electrons</span>
                        </label>
                        <input
                          type="number"
                          value={atom.sharedElectrons}
                          onChange={(e) => {
                            const newData = [...lewisData];
                            newData[index].sharedElectrons = Number(e.target.value);
                            setLewisData(newData);
                          }}
                          placeholder="0"
                          className="input input-bordered input-sm"
                          min="0"
                          max="8"
                        />
                      </div>
                      <div className="form-control">
                        <label className="label">
                          <span className="label-text text-sm">Lone Pairs</span>
                        </label>
                        <input
                          type="number"
                          value={atom.lonePairs}
                          onChange={(e) => {
                            const newData = [...lewisData];
                            newData[index].lonePairs = Number(e.target.value);
                            setLewisData(newData);
                          }}
                          placeholder="0"
                          className="input input-bordered input-sm"
                          min="0"
                          max="4"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Molecular Orbital Method */}
            {calculationMethod === 'molecular-orbital' && (
              <div className="space-y-4">
                <h4 className="font-medium text-base">Molecular Orbital Data</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Bonding Electrons</span>
                      <span className="label-text-alt text-base-content/60">Required</span>
                    </label>
                    <input
                      type="number"
                      value={molecularOrbitalData.bondingElectrons}
                      onChange={(e) => setMolecularOrbitalData({
                        ...molecularOrbitalData,
                        bondingElectrons: Number(e.target.value)
                      })}
                      placeholder="Enter number of bonding electrons"
                      className="input input-bordered w-full"
                      min="0"
                    />
                    <div className="mt-2 text-sm text-base-content/50">
                      Number of electrons in bonding orbitals
                    </div>
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base-content">Antibonding Electrons</span>
                      <span className="label-text-alt text-base-content/60">Required</span>
                    </label>
                    <input
                      type="number"
                      value={molecularOrbitalData.antibondingElectrons}
                      onChange={(e) => setMolecularOrbitalData({
                        ...molecularOrbitalData,
                        antibondingElectrons: Number(e.target.value)
                      })}
                      placeholder="Enter number of antibonding electrons"
                      className="input input-bordered w-full"
                      min="0"
                    />
                    <div className="mt-2 text-sm text-base-content/50">
                      Number of electrons in antibonding orbitals
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Action buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={copyToClipboard}
                disabled={!result}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>{copied ? 'Copied!' : 'Copy Result'}</span>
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

        {/* Results Section - Right Side */}
        <div className="space-y-3">
          {/* Calculate Button */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <button
                onClick={calculateBondOrder}
                className="btn btn-primary w-full btn-lg"
                disabled={
                  (calculationMethod === 'lewis' && lewisData.some(atom => atom.element === '' || atom.sharedElectrons === 0)) ||
                  (calculationMethod === 'molecular-orbital' && (molecularOrbitalData.bondingElectrons === 0))
                }
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Bond Order
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter bond data and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Bond Order Results - Only show when calculated */}
          {isCalculated && result && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Bond Order Results</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Bond Order:</span>
                    <span className="font-bold text-lg text-primary">{result.bondOrder}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Bond Type:</span>
                    <span className="font-semibold">{result.bondType}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Bond Strength:</span>
                    <span className="font-semibold">{result.bondStrength}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Bond Length:</span>
                    <span className="font-semibold">{result.bondLength} Å</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Bond Energy:</span>
                    <span className="font-semibold">{result.bondEnergy} kJ/mol</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Stability:</span>
                    <span className={`font-semibold ${result.isStable ? 'text-success' : 'text-error'}`}>
                      {result.isStable ? 'Stable' : 'Unstable'}
                    </span>
                  </div>
                  <div className="divider"></div>
                  <div className="text-sm text-base-content/80">
                    <p className="font-medium mb-2">Explanation:</p>
                    <p>{result.explanation}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Charts Section - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Bond Properties Comparison</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={bondEnergyData}
                      margin={{
                        top: 10,
                        right: 30,
                        left: 0,
                        bottom: 0,
                      }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="bondType" />
                      <YAxis yAxisId="left" tickFormatter={(value) => `${value} kJ/mol`} />
                      <YAxis yAxisId="right" orientation="right" tickFormatter={(value) => `${value} Å`} />
                      <Tooltip 
                        formatter={(value, name) => [
                          name === 'energy' ? `${value} kJ/mol` : `${value} Å`,
                          name === 'energy' ? 'Bond Energy' : 'Bond Length'
                        ]}
                      />
                      <Legend />
                      <Bar yAxisId="left" dataKey="energy" fill="#0088FE" name="Bond Energy" />
                      <Bar yAxisId="right" dataKey="length" fill="#00C49F" name="Bond Length" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* About Bond Order Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">
            About Bond Order
          </h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Bond order is a measure of the number of chemical bonds between a pair of atoms. It indicates the strength 
              and stability of a chemical bond, with higher bond orders generally corresponding to stronger, shorter bonds.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Calculation Methods:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Lewis Structure: Count shared electron pairs</li>
                  <li>• Molecular Orbital: (Bonding - Antibonding) ÷ 2</li>
                  <li>• Resonance: Average of contributing structures</li>
                  <li>• Experimental: Based on bond length measurements</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Bond Order Values:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• 0: No bond (unstable)</li>
                  <li>• 1: Single bond (σ bond)</li>
                  <li>• 1.5: Resonance bond (delocalized)</li>
                  <li>• 2: Double bond (σ + π bond)</li>
                  <li>• 3: Triple bond (σ + 2π bonds)</li>
                </ul>
              </div>
            </div>
            <div className="mt-4 p-3 bg-base-200/50 rounded-lg">
              <h4 className="font-medium mb-2">Key Applications:</h4>
              <ul className="space-y-1 text-xs">
                <li>• Predicting molecular stability and reactivity</li>
                <li>• Understanding bond strength and length relationships</li>
                <li>• Analyzing resonance structures in organic chemistry</li>
                <li>• Determining molecular geometry and properties</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 