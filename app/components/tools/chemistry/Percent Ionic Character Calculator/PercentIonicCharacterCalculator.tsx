"use client";

import { useState } from 'react';
import { getToolById } from "@/tools-categories";
import { periodicTable, getElementData } from "@/helper/chemistryData";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

interface IonicCharacterData {
  element1: string;
  element2: string;
  electronegativity1: number;
  electronegativity2: number;
  difference: number;
  percentIonicCharacter: number;
  bondType: string;
  paulingFormula: number;
  hannaySmithFormula: number;
}

export default function PercentIonicCharacterCalculator() {
  const [icData, setIcData] = useState<IonicCharacterData>({
    element1: '',
    element2: '',
    electronegativity1: 0,
    electronegativity2: 0,
    difference: 0,
    percentIonicCharacter: 0,
    bondType: '',
    paulingFormula: 0,
    hannaySmithFormula: 0
  });

  const [isCalculated, setIsCalculated] = useState(false);
  const [copied, setCopied] = useState(false);

  // Calculate percent ionic character using multiple formulas
  const calculateIonicCharacter = () => {
    const element1Data = getElementData(icData.element1);
    const element2Data = getElementData(icData.element2);
    
    if (!element1Data || !element2Data) return;

    const en1 = element1Data.electronegativity;
    const en2 = element2Data.electronegativity;
    const difference = Math.abs(en1 - en2);
    
    // Pauling's formula: % Ionic = [1 - e^(-0.25 * (ΔEN)²)] × 100
    const paulingFormula = (1 - Math.exp(-0.25 * Math.pow(difference, 2))) * 100;
    
    // Hannay-Smith formula: % Ionic = 16 * ΔEN + 3.5 * (ΔEN)²
    const hannaySmithFormula = 16 * difference + 3.5 * Math.pow(difference, 2);
    
    // Use Pauling's formula as the primary result
    const percentIonic = Math.min(paulingFormula, 100);
    
    // Determine bond type
    let bondType = '';
    if (percentIonic < 5) {
      bondType = 'Nonpolar Covalent';
    } else if (percentIonic < 50) {
      bondType = 'Polar Covalent';
    } else {
      bondType = 'Ionic';
    }

    setIcData(prev => ({
      ...prev,
      electronegativity1: en1,
      electronegativity2: en2,
      difference: Math.round(difference * 100) / 100,
      percentIonicCharacter: Math.round(percentIonic * 100) / 100,
      bondType,
      paulingFormula: Math.round(paulingFormula * 100) / 100,
      hannaySmithFormula: Math.round(hannaySmithFormula * 100) / 100
    }));
    setIsCalculated(true);
  };

  // Clear all data
  const clearAll = () => {
    setIcData({
      element1: '',
      element2: '',
      electronegativity1: 0,
      electronegativity2: 0,
      difference: 0,
      percentIonicCharacter: 0,
      bondType: '',
      paulingFormula: 0,
      hannaySmithFormula: 0
    });
    setIsCalculated(false);
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    const content = `Element 1: ${icData.element1} (EN: ${icData.electronegativity1})
Element 2: ${icData.element2} (EN: ${icData.electronegativity2})
Electronegativity Difference: ${icData.difference}
Percent Ionic Character (Pauling): ${icData.paulingFormula}%
Percent Ionic Character (Hannay-Smith): ${icData.hannaySmithFormula}%
Bond Type: ${icData.bondType}`;
    
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };

  // Chart data for electronegativity comparison
  const electronegativityData = [
    { element: icData.element1, value: icData.electronegativity1, color: '#FF6B6B' },
    { element: icData.element2, value: icData.electronegativity2, color: '#4ECDC4' }
  ];

  // Chart data for bond character comparison
  const bondCharacterData = [
    { type: 'Covalent Character', value: 100 - icData.percentIonicCharacter, color: '#4ECDC4' },
    { type: 'Ionic Character', value: icData.percentIonicCharacter, color: '#FF6B6B' }
  ];

  // Chart data for formula comparison
  const formulaComparisonData = [
    { formula: 'Pauling', value: icData.paulingFormula, color: '#FF6B6B' },
    { formula: 'Hannay-Smith', value: icData.hannaySmithFormula, color: '#4ECDC4' }
  ];

  const tool = getToolById("percent-ionic-character-calculator");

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
              <h3 className="card-title text-base">Element Properties</h3>
              
              {/* Element 1 */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Element 1</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="text"
                  value={icData.element1}
                  onChange={(e) => {
                    const symbol = e.target.value.toUpperCase();
                    setIcData({ ...icData, element1: symbol });
                  }}
                  placeholder="e.g., H, O, N, C"
                  className="input input-bordered w-full"
                  maxLength={2}
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Chemical symbol of the first element
                  </span>
                </div>
              </div>

              {/* Element 2 */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Element 2</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="text"
                  value={icData.element2}
                  onChange={(e) => {
                    const symbol = e.target.value.toUpperCase();
                    setIcData({ ...icData, element2: symbol });
                  }}
                  placeholder="e.g., H, O, N, C"
                  className="input input-bordered w-full"
                  maxLength={2}
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Chemical symbol of the second element
                  </span>
                </div>
              </div>

              {/* Calculate Button */}
              <div className="form-control">
                <button
                  onClick={calculateIonicCharacter}
                  disabled={!icData.element1 || !icData.element2}
                  className="btn btn-primary w-full"
                >
                  Calculate Ionic Character
                </button>
              </div>

              {/* Clear Button */}
              <div className="form-control">
                <button
                  onClick={clearAll}
                  className="btn btn-outline w-full"
                >
                  Clear All
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Results Section - Right Side */}
        <div className="space-y-6">
          {/* Results Card */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body space-y-4">
                <h3 className="card-title text-base">Results</h3>
                
                <div className="space-y-3">
                  <div className="stat bg-base-200 rounded-lg p-4">
                    <div className="stat-title text-sm">{icData.element1} Electronegativity</div>
                    <div className="stat-value text-2xl">{icData.electronegativity1}</div>
                  </div>
                  
                  <div className="stat bg-base-200 rounded-lg p-4">
                    <div className="stat-title text-sm">{icData.element2} Electronegativity</div>
                    <div className="stat-value text-2xl">{icData.electronegativity2}</div>
                  </div>
                  
                  <div className="stat bg-base-200 rounded-lg p-4">
                    <div className="stat-title text-sm">Difference</div>
                    <div className="stat-value text-2xl">{icData.difference}</div>
                  </div>
                  
                  <div className="stat bg-primary/10 rounded-lg p-4 border border-primary/20">
                    <div className="stat-title text-sm text-primary">Ionic Character (Pauling)</div>
                    <div className="stat-value text-2xl text-primary">{icData.paulingFormula}%</div>
                  </div>
                  
                  <div className="stat bg-secondary/10 rounded-lg p-4 border border-secondary/20">
                    <div className="stat-title text-sm text-secondary">Ionic Character (Hannay-Smith)</div>
                    <div className="stat-value text-2xl text-secondary">{icData.hannaySmithFormula}%</div>
                  </div>
                  
                  <div className="stat bg-accent/10 rounded-lg p-4 border border-accent/20">
                    <div className="stat-title text-sm text-accent">Bond Type</div>
                    <div className="stat-value text-lg text-accent">{icData.bondType}</div>
                  </div>
                </div>

                {/* Copy Button */}
                <button
                  onClick={copyToClipboard}
                  className="btn btn-outline btn-sm w-full"
                >
                  {copied ? 'Copied!' : 'Copy Results'}
                </button>
              </div>
            </div>
          )}

          {/* About Section */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">About Ionic Character</h3>
              <div className="space-y-3 text-sm text-base-content/70">
                <p>
                  Percent ionic character measures how much a chemical bond behaves like an ionic bond.
                </p>
                <p>
                  <strong>Pauling's Formula:</strong> % Ionic = [1 - e^(-0.25 × (ΔEN)²)] × 100
                </p>
                <p>
                  <strong>Hannay-Smith Formula:</strong> % Ionic = 16 × ΔEN + 3.5 × (ΔEN)²
                </p>
                <p>
                  Bond classification:
                </p>
                <ul className="list-disc list-inside space-y-1">
                  <li>&lt; 5%: Nonpolar covalent</li>
                  <li>5-50%: Polar covalent</li>
                  <li>&gt; 50%: Ionic</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      {isCalculated && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Electronegativity Comparison Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Electronegativity Comparison</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={electronegativityData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="element" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#8884d8" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Bond Character Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Bond Character Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={bondCharacterData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="type" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#82ca9d" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Formula Comparison Chart */}
          <div className="card bg-base-100 shadow-xs lg:col-span-2">
            <div className="card-body">
              <h3 className="card-title text-base">Formula Comparison</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={formulaComparisonData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="formula" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#ffc658" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 