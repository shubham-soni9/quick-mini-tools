"use client";

import { useState, useEffect } from 'react';
import { getToolById } from '../tools-categories';
import chemistryData from "@/app/components/tools/helper/chemistryData";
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

interface ChemicalFormula {
  formula: string;
  name: string;
  type: 'ionic' | 'covalent' | 'acid' | 'base' | 'salt';
  elements: ElementInfo[];
  molarMass: number;
  charge: number;
}

interface ElementInfo {
  symbol: string;
  count: number;
  charge: number;
  name: string;
}

interface NamingResult {
  systematicName: string;
  commonName: string;
  iupacName: string;
  formula: string;
  type: string;
  explanation: string;
  elements: ElementInfo[];
  molarMass: number;
  charge: number;
}

export default function ChemicalNameCalculator() {
  const [inputType, setInputType] = useState<'formula' | 'name'>('formula');
  const [chemicalInput, setChemicalInput] = useState('');
  const [result, setResult] = useState<NamingResult | null>(null);
  const [copied, setCopied] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);
  const [recentCalculations, setRecentCalculations] = useState<ChemicalFormula[]>([]);

  const determineCompoundType = (elements: ElementInfo[]): string => {
    if (elements.length === 1) return 'element';
    
    const hasMetal = elements.some(el => 
      ['Li', 'Na', 'K', 'Be', 'Mg', 'Ca', 'Fe', 'Cu', 'Zn', 'Ag', 'Au', 'Hg', 'Pb'].includes(el.symbol)
    );
    
    if (hasMetal) {
      if (elements.some(el => el.symbol === 'O' && el.count === 1)) return 'oxide';
      if (elements.some(el => el.symbol === 'H' && el.count === 1)) return 'hydride';
      return 'ionic';
    }
    
    if (elements.some(el => el.symbol === 'H' && el.count === 1)) {
      if (elements.some(el => el.symbol === 'O' && el.count >= 1)) return 'acid';
      return 'covalent';
    }
    
    return 'covalent';
  };

  const generateSystematicName = (elements: ElementInfo[], type: string): string => {
    if (type === 'element') {
      return elements[0].name;
    }

    if (type === 'ionic') {
      const metal = elements.find(el => 
        ['Li', 'Na', 'K', 'Be', 'Mg', 'Ca', 'Fe', 'Cu', 'Zn', 'Ag', 'Au', 'Hg', 'Pb'].includes(el.symbol)
      );
      const nonmetal = elements.find(el => 
        !['Li', 'Na', 'K', 'Be', 'Mg', 'Ca', 'Fe', 'Cu', 'Zn', 'Ag', 'Au', 'Hg', 'Pb'].includes(el.symbol)
      );

      if (metal && nonmetal) {
        const nonmetalName = nonmetal.name.toLowerCase();
        const suffix = nonmetal.symbol === 'O' ? 'oxide' : 
                      nonmetal.symbol === 'S' ? 'sulfide' :
                      nonmetal.symbol === 'N' ? 'nitride' :
                      nonmetal.symbol === 'F' ? 'fluoride' :
                      nonmetal.symbol === 'Cl' ? 'chloride' :
                      nonmetal.symbol === 'Br' ? 'bromide' :
                      nonmetal.symbol === 'I' ? 'iodide' : `${nonmetalName}ide`;
        
        return `${metal.name} ${suffix}`;
      }
    }

    if (type === 'acid') {
      const anion = elements.find(el => el.symbol !== 'H');
      if (anion) {
        const anionName = anion.name.toLowerCase();
        const suffix = anion.symbol === 'S' ? 'sulfuric acid' :
                      anion.symbol === 'N' ? 'nitric acid' :
                      anion.symbol === 'C' ? 'carbonic acid' :
                      anion.symbol === 'P' ? 'phosphoric acid' :
                      anion.symbol === 'Cl' ? 'hydrochloric acid' : `${anionName}ic acid`;
        return suffix;
      }
    }

    // Covalent compounds
    const prefixes = ['', 'mono', 'di', 'tri', 'tetra', 'penta', 'hexa', 'hepta', 'octa', 'nona', 'deca'];
    
    if (elements.length === 2) {
      const first = elements[0];
      const second = elements[1];
      
      const firstPrefix = first.count > 1 ? prefixes[first.count] : '';
      const secondPrefix = second.count > 1 ? prefixes[second.count] : '';
      
      const secondName = second.name.toLowerCase();
      const suffix = second.symbol === 'O' ? 'oxide' :
                    second.symbol === 'S' ? 'sulfide' :
                    second.symbol === 'N' ? 'nitride' :
                    second.symbol === 'F' ? 'fluoride' :
                    second.symbol === 'Cl' ? 'chloride' :
                    second.symbol === 'Br' ? 'bromide' :
                    second.symbol === 'I' ? 'iodide' : `${secondName}ide`;
      
      return `${firstPrefix}${first.name.toLowerCase()} ${secondPrefix}${suffix}`;
    }

    return 'Complex compound';
  };

  const generateCommonName = (systematicName: string, type: string): string => {
    const commonCompound = chemistryData.COMMON_COMPOUNDS[chemicalInput as keyof typeof chemistryData.COMMON_COMPOUNDS];
    return commonCompound?.name || systematicName;
  };

  const calculateChemicalName = () => {
    if (!chemicalInput.trim()) return;

    const parsedElements = chemistryData.parseFormula(chemicalInput);
    if (parsedElements.length === 0) return;

    const elements: ElementInfo[] = parsedElements.map(el => {
      const elementData = chemistryData.periodicTable[el.symbol];
      return {
        symbol: el.symbol,
        count: el.count,
        charge: elementData?.charge || 0,
        name: elementData?.name || el.symbol
      };
    });

    const type = determineCompoundType(elements);
    const systematicName = generateSystematicName(elements, type);
    const commonName = generateCommonName(systematicName, type);
    const molarMass = chemistryData.calculateMolarMass(chemicalInput);
    const totalCharge = elements.reduce((sum, el) => sum + (el.charge * el.count), 0);

    const explanation = `Formula ${chemicalInput} contains: ${elements.map(el => 
      `${el.count} ${el.name} atom${el.count > 1 ? 's' : ''}`
    ).join(', ')}. This forms a ${type} compound with molar mass ${molarMass.toFixed(2)} g/mol.`;

    const result: NamingResult = {
      systematicName,
      commonName,
      iupacName: systematicName, // For simple compounds, IUPAC name is same as systematic
      formula: chemicalInput,
      type,
      explanation,
      elements,
      molarMass,
      charge: totalCharge
    };

    setResult(result);
    setIsCalculated(true);

    // Add to recent calculations
    const newCalculation: ChemicalFormula = {
      formula: chemicalInput,
      name: systematicName,
      type: type as any,
      elements,
      molarMass,
      charge: totalCharge
    };

    setRecentCalculations(prev => [newCalculation, ...prev.slice(0, 4)]);
  };

  const clearAll = () => {
    setChemicalInput('');
    setResult(null);
    setIsCalculated(false);
  };

  const copyToClipboard = () => {
    if (!result) return;
    
    const content = `Formula: ${result.formula}
Systematic Name: ${result.systematicName}
Common Name: ${result.commonName}
IUPAC Name: ${result.iupacName}
Type: ${result.type}
Molar Mass: ${result.molarMass.toFixed(2)} g/mol
Charge: ${result.charge}
${result.explanation}`;
    
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };

  // Chart data for element composition
  const elementCompositionData = result?.elements.map(element => ({
    element: element.symbol,
    count: element.count,
    mass: (chemistryData.periodicTable[element.symbol]?.mass || 0) * element.count
  })) || [];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];

  return (
    <div className="space-y-3 mx-auto">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            {/* Input Type Selection */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Input Type</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <select
                value={inputType}
                onChange={(e) => setInputType(e.target.value as 'formula' | 'name')}
                className="select select-bordered w-full"
              >
                <option value="formula">Chemical Formula</option>
                <option value="name">Chemical Name</option>
              </select>
              <div className="mt-2 text-sm text-base-content/50">
                Choose whether to input a formula or name
              </div>
            </div>

            {/* Chemical Input */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">
                  {inputType === 'formula' ? 'Chemical Formula' : 'Chemical Name'}
                </span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="text"
                value={chemicalInput}
                onChange={(e) => setChemicalInput(e.target.value)}
                placeholder={inputType === 'formula' ? 'e.g., H2O, NaCl, CaCO3' : 'e.g., Water, Sodium Chloride'}
                className="input input-bordered w-full"
              />
              <div className="mt-2 text-sm text-base-content/50">
                {inputType === 'formula' 
                  ? 'Enter the chemical formula (e.g., H2O for water)'
                  : 'Enter the chemical name (e.g., Water for H2O)'
                }
              </div>
            </div>

            {/* Quick Examples */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Quick Examples</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {['H2O', 'NaCl', 'CO2', 'NH3', 'CaCO3'].map((example) => (
                  <button
                    key={example}
                    onClick={() => {
                      setChemicalInput(example);
                      setInputType('formula');
                    }}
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
                onClick={calculateChemicalName}
                className="btn btn-primary w-full btn-lg"
                disabled={!chemicalInput.trim()}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Generate Chemical Name
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter chemical formula and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Chemical Name Results - Only show when calculated */}
          {isCalculated && result && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Chemical Naming Results</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Formula:</span>
                    <span className="font-bold text-lg text-primary">{result.formula}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Systematic Name:</span>
                    <span className="font-semibold">{result.systematicName}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Common Name:</span>
                    <span className="font-semibold">{result.commonName}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">IUPAC Name:</span>
                    <span className="font-semibold">{result.iupacName}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Compound Type:</span>
                    <span className="font-semibold capitalize">{result.type}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Molar Mass:</span>
                    <span className="font-semibold">{result.molarMass.toFixed(2)} g/mol</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Net Charge:</span>
                    <span className="font-semibold">{result.charge}</span>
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
          {isCalculated && elementCompositionData.length > 0 && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Element Composition</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={elementCompositionData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="mass"
                        label={({ element, count }) => `${element} (${count})`}
                      >
                        {elementCompositionData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip 
                        formatter={(value) => [`${Number(value).toFixed(2)} g/mol`, 'Mass']}
                      />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Recent Calculations */}
      {recentCalculations.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Recent Calculations</h3>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Formula</th>
                    <th>Name</th>
                    <th>Type</th>
                    <th>Molar Mass</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {recentCalculations.map((calc, index) => (
                    <tr key={index}>
                      <td className="font-mono">{calc.formula}</td>
                      <td>{calc.name}</td>
                      <td className="capitalize">{calc.type}</td>
                      <td>{calc.molarMass.toFixed(2)} g/mol</td>
                      <td>
                        <button
                          onClick={() => {
                            setChemicalInput(calc.formula);
                            setInputType('formula');
                          }}
                          className="btn btn-xs btn-outline"
                        >
                          Use
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* About Chemical Naming Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">
            About Chemical Naming
          </h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Chemical naming follows systematic rules established by IUPAC (International Union of Pure and Applied Chemistry). 
              The naming system allows chemists to write and understand chemical formulas and names consistently worldwide.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Naming Systems:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• IUPAC: International standard naming</li>
                  <li>• Systematic: Based on composition</li>
                  <li>• Common: Traditional names (e.g., water)</li>
                  <li>• Stock: For compounds with variable oxidation</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Compound Types:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Ionic: Metal + nonmetal</li>
                  <li>• Covalent: Nonmetal + nonmetal</li>
                  <li>• Acids: H+ + anion</li>
                  <li>• Bases: Metal + OH-</li>
                  <li>• Salts: Metal + anion</li>
                </ul>
              </div>
            </div>
            <div className="mt-4 p-3 bg-base-200/50 rounded-lg">
              <h4 className="font-medium mb-2">Naming Rules:</h4>
              <ul className="space-y-1 text-xs">
                <li>• Ionic compounds: Metal name + nonmetal name with -ide suffix</li>
                <li>• Covalent compounds: Use prefixes (mono-, di-, tri-, etc.)</li>
                <li>• Acids: Add "acid" suffix to anion name</li>
                <li>• Polyatomic ions: Use specific names (e.g., sulfate, nitrate)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 