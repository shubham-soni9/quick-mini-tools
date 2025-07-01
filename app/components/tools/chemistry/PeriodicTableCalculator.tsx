"use client";

import { useState } from 'react';
import { getToolById } from '../tools-categories';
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

interface ElementData {
  symbol: string;
  name: string;
  atomicNumber: number;
  atomicMass: number;
  period: number;
  group: number;
  block: string;
  category: string;
  electronConfiguration: string;
  electronegativity: number;
  ionizationEnergy: number;
  atomicRadius: number;
  meltingPoint: number;
  boilingPoint: number;
  density: number;
}

export default function PeriodicTableCalculator() {
  const [elementData, setElementData] = useState<ElementData>({
    symbol: '',
    name: '',
    atomicNumber: 0,
    atomicMass: 0,
    period: 0,
    group: 0,
    block: '',
    category: '',
    electronConfiguration: '',
    electronegativity: 0,
    ionizationEnergy: 0,
    atomicRadius: 0,
    meltingPoint: 0,
    boilingPoint: 0,
    density: 0
  });

  const [searchMethod, setSearchMethod] = useState<'symbol' | 'name' | 'number'>('symbol');
  const [isCalculated, setIsCalculated] = useState(false);
  const [copied, setCopied] = useState(false);

  // Periodic table data (simplified for common elements)
  const periodicTable: { [key: string]: ElementData } = {
    'H': {
      symbol: 'H', name: 'Hydrogen', atomicNumber: 1, atomicMass: 1.008,
      period: 1, group: 1, block: 's', category: 'Nonmetal',
      electronConfiguration: '1s¹', electronegativity: 2.20, ionizationEnergy: 13.598,
      atomicRadius: 120, meltingPoint: -259.16, boilingPoint: -252.87, density: 0.08988
    },
    'He': {
      symbol: 'He', name: 'Helium', atomicNumber: 2, atomicMass: 4.003,
      period: 1, group: 18, block: 's', category: 'Noble Gas',
      electronConfiguration: '1s²', electronegativity: 0, ionizationEnergy: 24.587,
      atomicRadius: 140, meltingPoint: -272.20, boilingPoint: -268.93, density: 0.1786
    },
    'Li': {
      symbol: 'Li', name: 'Lithium', atomicNumber: 3, atomicMass: 6.941,
      period: 2, group: 1, block: 's', category: 'Alkali Metal',
      electronConfiguration: '[He] 2s¹', electronegativity: 0.98, ionizationEnergy: 5.392,
      atomicRadius: 182, meltingPoint: 180.54, boilingPoint: 1342, density: 0.534
    },
    'Be': {
      symbol: 'Be', name: 'Beryllium', atomicNumber: 4, atomicMass: 9.012,
      period: 2, group: 2, block: 's', category: 'Alkaline Earth Metal',
      electronConfiguration: '[He] 2s²', electronegativity: 1.57, ionizationEnergy: 9.323,
      atomicRadius: 153, meltingPoint: 1287, boilingPoint: 2470, density: 1.85
    },
    'B': {
      symbol: 'B', name: 'Boron', atomicNumber: 5, atomicMass: 10.811,
      period: 2, group: 13, block: 'p', category: 'Metalloid',
      electronConfiguration: '[He] 2s² 2p¹', electronegativity: 2.04, ionizationEnergy: 8.298,
      atomicRadius: 192, meltingPoint: 2075, boilingPoint: 4000, density: 2.34
    },
    'C': {
      symbol: 'C', name: 'Carbon', atomicNumber: 6, atomicMass: 12.011,
      period: 2, group: 14, block: 'p', category: 'Nonmetal',
      electronConfiguration: '[He] 2s² 2p²', electronegativity: 2.55, ionizationEnergy: 11.260,
      atomicRadius: 170, meltingPoint: 3550, boilingPoint: 4027, density: 2.267
    },
    'N': {
      symbol: 'N', name: 'Nitrogen', atomicNumber: 7, atomicMass: 14.007,
      period: 2, group: 15, block: 'p', category: 'Nonmetal',
      electronConfiguration: '[He] 2s² 2p³', electronegativity: 3.04, ionizationEnergy: 14.534,
      atomicRadius: 155, meltingPoint: -210.1, boilingPoint: -195.79, density: 1.251
    },
    'O': {
      symbol: 'O', name: 'Oxygen', atomicNumber: 8, atomicMass: 15.999,
      period: 2, group: 16, block: 'p', category: 'Nonmetal',
      electronConfiguration: '[He] 2s² 2p⁴', electronegativity: 3.44, ionizationEnergy: 13.618,
      atomicRadius: 152, meltingPoint: -218.79, boilingPoint: -182.95, density: 1.429
    },
    'F': {
      symbol: 'F', name: 'Fluorine', atomicNumber: 9, atomicMass: 18.998,
      period: 2, group: 17, block: 'p', category: 'Halogen',
      electronConfiguration: '[He] 2s² 2p⁵', electronegativity: 3.98, ionizationEnergy: 17.423,
      atomicRadius: 135, meltingPoint: -219.62, boilingPoint: -188.12, density: 1.696
    },
    'Ne': {
      symbol: 'Ne', name: 'Neon', atomicNumber: 10, atomicMass: 20.180,
      period: 2, group: 18, block: 'p', category: 'Noble Gas',
      electronConfiguration: '[He] 2s² 2p⁶', electronegativity: 0, ionizationEnergy: 21.565,
      atomicRadius: 154, meltingPoint: -248.59, boilingPoint: -246.08, density: 0.9002
    },
    'Na': {
      symbol: 'Na', name: 'Sodium', atomicNumber: 11, atomicMass: 22.990,
      period: 3, group: 1, block: 's', category: 'Alkali Metal',
      electronConfiguration: '[Ne] 3s¹', electronegativity: 0.93, ionizationEnergy: 5.139,
      atomicRadius: 227, meltingPoint: 97.72, boilingPoint: 883, density: 0.971
    },
    'Mg': {
      symbol: 'Mg', name: 'Magnesium', atomicNumber: 12, atomicMass: 24.305,
      period: 3, group: 2, block: 's', category: 'Alkaline Earth Metal',
      electronConfiguration: '[Ne] 3s²', electronegativity: 1.31, ionizationEnergy: 7.646,
      atomicRadius: 173, meltingPoint: 650, boilingPoint: 1090, density: 1.738
    },
    'Al': {
      symbol: 'Al', name: 'Aluminum', atomicNumber: 13, atomicMass: 26.982,
      period: 3, group: 13, block: 'p', category: 'Post-Transition Metal',
      electronConfiguration: '[Ne] 3s² 3p¹', electronegativity: 1.61, ionizationEnergy: 5.986,
      atomicRadius: 184, meltingPoint: 660.32, boilingPoint: 2519, density: 2.70
    },
    'Si': {
      symbol: 'Si', name: 'Silicon', atomicNumber: 14, atomicMass: 28.086,
      period: 3, group: 14, block: 'p', category: 'Metalloid',
      electronConfiguration: '[Ne] 3s² 3p²', electronegativity: 1.90, ionizationEnergy: 8.152,
      atomicRadius: 210, meltingPoint: 1414, boilingPoint: 3265, density: 2.3296
    },
    'P': {
      symbol: 'P', name: 'Phosphorus', atomicNumber: 15, atomicMass: 30.974,
      period: 3, group: 15, block: 'p', category: 'Nonmetal',
      electronConfiguration: '[Ne] 3s² 3p³', electronegativity: 2.19, ionizationEnergy: 10.487,
      atomicRadius: 180, meltingPoint: 44.15, boilingPoint: 280.5, density: 1.82
    },
    'S': {
      symbol: 'S', name: 'Sulfur', atomicNumber: 16, atomicMass: 32.065,
      period: 3, group: 16, block: 'p', category: 'Nonmetal',
      electronConfiguration: '[Ne] 3s² 3p⁴', electronegativity: 2.58, ionizationEnergy: 10.360,
      atomicRadius: 180, meltingPoint: 115.21, boilingPoint: 444.72, density: 2.067
    },
    'Cl': {
      symbol: 'Cl', name: 'Chlorine', atomicNumber: 17, atomicMass: 35.453,
      period: 3, group: 17, block: 'p', category: 'Halogen',
      electronConfiguration: '[Ne] 3s² 3p⁵', electronegativity: 3.16, ionizationEnergy: 12.968,
      atomicRadius: 175, meltingPoint: -101.5, boilingPoint: -34.04, density: 3.214
    },
    'Ar': {
      symbol: 'Ar', name: 'Argon', atomicNumber: 18, atomicMass: 39.948,
      period: 3, group: 18, block: 'p', category: 'Noble Gas',
      electronConfiguration: '[Ne] 3s² 3p⁶', electronegativity: 0, ionizationEnergy: 15.760,
      atomicRadius: 188, meltingPoint: -189.35, boilingPoint: -185.85, density: 1.784
    },
    'K': {
      symbol: 'K', name: 'Potassium', atomicNumber: 19, atomicMass: 39.098,
      period: 4, group: 1, block: 's', category: 'Alkali Metal',
      electronConfiguration: '[Ar] 4s¹', electronegativity: 0.82, ionizationEnergy: 4.341,
      atomicRadius: 275, meltingPoint: 63.38, boilingPoint: 759, density: 0.862
    },
    'Ca': {
      symbol: 'Ca', name: 'Calcium', atomicNumber: 20, atomicMass: 40.078,
      period: 4, group: 2, block: 's', category: 'Alkaline Earth Metal',
      electronConfiguration: '[Ar] 4s²', electronegativity: 1.00, ionizationEnergy: 6.113,
      atomicRadius: 231, meltingPoint: 842, boilingPoint: 1484, density: 1.54
    },
    'Fe': {
      symbol: 'Fe', name: 'Iron', atomicNumber: 26, atomicMass: 55.845,
      period: 4, group: 8, block: 'd', category: 'Transition Metal',
      electronConfiguration: '[Ar] 3d⁶ 4s²', electronegativity: 1.83, ionizationEnergy: 7.902,
      atomicRadius: 172, meltingPoint: 1538, boilingPoint: 2862, density: 7.874
    },
    'Cu': {
      symbol: 'Cu', name: 'Copper', atomicNumber: 29, atomicMass: 63.546,
      period: 4, group: 11, block: 'd', category: 'Transition Metal',
      electronConfiguration: '[Ar] 3d¹⁰ 4s¹', electronegativity: 1.90, ionizationEnergy: 7.726,
      atomicRadius: 145, meltingPoint: 1084.62, boilingPoint: 2562, density: 8.96
    },
    'Zn': {
      symbol: 'Zn', name: 'Zinc', atomicNumber: 30, atomicMass: 65.380,
      period: 4, group: 12, block: 'd', category: 'Transition Metal',
      electronConfiguration: '[Ar] 3d¹⁰ 4s²', electronegativity: 1.65, ionizationEnergy: 9.394,
      atomicRadius: 142, meltingPoint: 419.53, boilingPoint: 907, density: 7.134
    },
    'Ag': {
      symbol: 'Ag', name: 'Silver', atomicNumber: 47, atomicMass: 107.868,
      period: 5, group: 11, block: 'd', category: 'Transition Metal',
      electronConfiguration: '[Kr] 4d¹⁰ 5s¹', electronegativity: 1.93, ionizationEnergy: 7.576,
      atomicRadius: 165, meltingPoint: 961.78, boilingPoint: 2162, density: 10.49
    },
    'Au': {
      symbol: 'Au', name: 'Gold', atomicNumber: 79, atomicMass: 196.967,
      period: 6, group: 11, block: 'd', category: 'Transition Metal',
      electronConfiguration: '[Xe] 4f¹⁴ 5d¹⁰ 6s¹', electronegativity: 2.54, ionizationEnergy: 9.226,
      atomicRadius: 174, meltingPoint: 1064.18, boilingPoint: 2856, density: 19.32
    }
  };

  // Search for element
  const searchElement = () => {
    let foundElement: ElementData | null = null;

    if (searchMethod === 'symbol') {
      foundElement = periodicTable[elementData.symbol.toUpperCase()] || null;
    } else if (searchMethod === 'name') {
      foundElement = Object.values(periodicTable).find(
        el => el.name.toLowerCase() === elementData.name.toLowerCase()
      ) || null;
    } else if (searchMethod === 'number') {
      foundElement = Object.values(periodicTable).find(
        el => el.atomicNumber === elementData.atomicNumber
      ) || null;
    }

    if (foundElement) {
      setElementData(foundElement);
      setIsCalculated(true);
    } else {
      setIsCalculated(false);
    }
  };

  // Clear all data
  const clearAll = () => {
    setElementData({
      symbol: '',
      name: '',
      atomicNumber: 0,
      atomicMass: 0,
      period: 0,
      group: 0,
      block: '',
      category: '',
      electronConfiguration: '',
      electronegativity: 0,
      ionizationEnergy: 0,
      atomicRadius: 0,
      meltingPoint: 0,
      boilingPoint: 0,
      density: 0
    });
    setIsCalculated(false);
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    const content = `Element: ${elementData.name} (${elementData.symbol})
Atomic Number: ${elementData.atomicNumber}
Atomic Mass: ${elementData.atomicMass} u
Period: ${elementData.period}, Group: ${elementData.group}
Block: ${elementData.block}, Category: ${elementData.category}
Electron Configuration: ${elementData.electronConfiguration}
Electronegativity: ${elementData.electronegativity}
Ionization Energy: ${elementData.ionizationEnergy} eV
Atomic Radius: ${elementData.atomicRadius} pm
Melting Point: ${elementData.meltingPoint}°C
Boiling Point: ${elementData.boilingPoint}°C
Density: ${elementData.density} g/cm³`;
    
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };

  // Chart data for physical properties
  const physicalPropertiesData = [
    { property: 'Melting Point (°C)', value: elementData.meltingPoint, color: '#FF6B6B' },
    { property: 'Boiling Point (°C)', value: elementData.boilingPoint, color: '#4ECDC4' },
    { property: 'Density (g/cm³)', value: elementData.density * 100, color: '#45B7D1' }
  ];

  // Chart data for atomic properties
  const atomicPropertiesData = [
    { property: 'Atomic Radius (pm)', value: elementData.atomicRadius, color: '#FF6B6B' },
    { property: 'Ionization Energy (eV)', value: elementData.ionizationEnergy, color: '#4ECDC4' },
    { property: 'Electronegativity', value: elementData.electronegativity * 10, color: '#45B7D1' }
  ];

  const tool = getToolById("periodic-table-calculator");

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
              <h3 className="card-title text-base">Element Search</h3>
              
              {/* Search Method */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Search Method</span>
                </label>
                <div className="flex gap-2">
                  <label className="label cursor-pointer">
                    <input
                      type="radio"
                      name="searchMethod"
                      className="radio radio-primary"
                      checked={searchMethod === 'symbol'}
                      onChange={() => setSearchMethod('symbol')}
                    />
                    <span className="label-text ml-2">Symbol</span>
                  </label>
                  <label className="label cursor-pointer">
                    <input
                      type="radio"
                      name="searchMethod"
                      className="radio radio-primary"
                      checked={searchMethod === 'name'}
                      onChange={() => setSearchMethod('name')}
                    />
                    <span className="label-text ml-2">Name</span>
                  </label>
                  <label className="label cursor-pointer">
                    <input
                      type="radio"
                      name="searchMethod"
                      className="radio radio-primary"
                      checked={searchMethod === 'number'}
                      onChange={() => setSearchMethod('number')}
                    />
                    <span className="label-text ml-2">Number</span>
                  </label>
                </div>
              </div>

              {/* Search Input */}
              {searchMethod === 'symbol' && (
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Element Symbol</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="text"
                    value={elementData.symbol}
                    onChange={(e) => setElementData({ ...elementData, symbol: e.target.value })}
                    placeholder="e.g., H, He, Li, C, O"
                    className="input input-bordered w-full"
                    maxLength={2}
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Chemical symbol of the element
                    </span>
                  </div>
                </div>
              )}

              {searchMethod === 'name' && (
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Element Name</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="text"
                    value={elementData.name}
                    onChange={(e) => setElementData({ ...elementData, name: e.target.value })}
                    placeholder="e.g., Hydrogen, Carbon, Oxygen"
                    className="input input-bordered w-full"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Full name of the element
                    </span>
                  </div>
                </div>
              )}

              {searchMethod === 'number' && (
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-base-content">Atomic Number</span>
                    <span className="label-text-alt text-base-content/60">Required</span>
                  </label>
                  <input
                    type="number"
                    value={elementData.atomicNumber || ''}
                    onChange={(e) => setElementData({ ...elementData, atomicNumber: Number(e.target.value) })}
                    placeholder="e.g., 1, 6, 8, 11"
                    className="input input-bordered w-full"
                    min="1"
                    max="118"
                  />
                  <div className="mt-2 text-sm text-base-content/50">
                    <span className="block sm:inline">
                      Atomic number of the element
                    </span>
                  </div>
                </div>
              )}

              {/* Common Examples */}
              <div className="space-y-2">
                <h4 className="font-medium text-sm">Common Elements:</h4>
                <div className="flex flex-wrap gap-2">
                  {['H', 'He', 'C', 'N', 'O', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'K', 'Ca', 'Fe', 'Cu', 'Ag', 'Au'].map((symbol) => (
                    <button
                      key={symbol}
                      onClick={() => {
                        setSearchMethod('symbol');
                        setElementData({ ...elementData, symbol });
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
        <div className="space-y-3">
          {/* Search Button */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <button
                onClick={searchElement}
                className="btn btn-primary w-full btn-lg"
                disabled={
                  (searchMethod === 'symbol' && !elementData.symbol) ||
                  (searchMethod === 'name' && !elementData.name) ||
                  (searchMethod === 'number' && elementData.atomicNumber <= 0)
                }
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                Search Element
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter element details and click Search to see results
                </p>
              )}
            </div>
          </div>

          {/* Element Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Element Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Element:</span>
                    <span className="font-bold text-lg text-primary">{elementData.name} ({elementData.symbol})</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Atomic Number:</span>
                    <span className="font-semibold">{elementData.atomicNumber}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Atomic Mass:</span>
                    <span className="font-semibold text-warning">{elementData.atomicMass} u</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Period:</span>
                    <span className="font-semibold text-info">{elementData.period}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Group:</span>
                    <span className="font-semibold text-success">{elementData.group}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Block:</span>
                    <span className="font-semibold">{elementData.block}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Category:</span>
                    <span className="font-semibold">{elementData.category}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Element Properties Table */}
      {isCalculated && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Element Properties</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h4 className="font-medium">Atomic Properties</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Electron Configuration:</span>
                    <span className="font-mono">{elementData.electronConfiguration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Electronegativity:</span>
                    <span>{elementData.electronegativity}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Ionization Energy:</span>
                    <span>{elementData.ionizationEnergy} eV</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Atomic Radius:</span>
                    <span>{elementData.atomicRadius} pm</span>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="font-medium">Physical Properties</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Melting Point:</span>
                    <span>{elementData.meltingPoint}°C</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Boiling Point:</span>
                    <span>{elementData.boilingPoint}°C</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Density:</span>
                    <span>{elementData.density} g/cm³</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Charts Section */}
      {isCalculated && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Physical Properties Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Physical Properties</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={physicalPropertiesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="property" />
                    <YAxis />
                    <Tooltip formatter={(value, name) => [name === 'Density (g/cm³)' ? (typeof value === 'number' ? (value / 100).toFixed(2) : String(value)) : value, name]} />
                    <Bar dataKey="value" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Atomic Properties Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Atomic Properties</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={atomicPropertiesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="property" />
                    <YAxis />
                    <Tooltip formatter={(value, name) => [name === 'Electronegativity' ? (typeof value === 'number' ? (value / 10).toFixed(2) : String(value)) : value, name]} />
                    <Bar dataKey="value" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* About Periodic Table Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">
            About the Periodic Table
          </h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              The periodic table is a tabular arrangement of chemical elements, organized by atomic number, electron 
              configuration, and recurring chemical properties. Elements are arranged in periods (rows) and groups 
              (columns), with similar properties appearing in the same group.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Element Categories:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Metals:</strong> Good conductors, malleable, ductile</li>
                  <li>• <strong>Nonmetals:</strong> Poor conductors, brittle</li>
                  <li>• <strong>Metalloids:</strong> Properties between metals and nonmetals</li>
                  <li>• <strong>Noble Gases:</strong> Inert, stable electron configurations</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Periodic Trends:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Atomic Radius:</strong> Decreases across periods, increases down groups</li>
                  <li>• <strong>Electronegativity:</strong> Increases across periods, decreases down groups</li>
                  <li>• <strong>Ionization Energy:</strong> Increases across periods, decreases down groups</li>
                  <li>• <strong>Metallic Character:</strong> Decreases across periods, increases down groups</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 